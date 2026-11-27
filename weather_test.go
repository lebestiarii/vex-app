package main

import (
	"errors"
	"io"
	"math"
	"net/http"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"
)

func TestWMOWeatherLabel(t *testing.T) {
	cases := []struct {
		code int
		want string
	}{
		{0, "Clear"},
		{1, "Partly Cloudy"},
		{2, "Partly Cloudy"},
		{3, "Partly Cloudy"},
		{45, "Foggy"},
		{48, "Foggy"},
		{51, "Rain"},
		{61, "Rain"},
		{67, "Rain"},
		{71, "Snow"},
		{77, "Snow"},
		{80, "Showers"},
		{82, "Showers"},
		{95, "Thunderstorm"},
		{99, "Thunderstorm"},
		{20, "Cloudy"},
		{50, "Cloudy"},
		{85, "Cloudy"},
	}
	for _, tc := range cases {
		if got := wmoWeatherLabel(tc.code); got != tc.want {
			t.Errorf("wmoWeatherLabel(%d) = %q, want %q", tc.code, got, tc.want)
		}
	}
}

func TestFetchWeather_SuccessCacheAndExpiry(t *testing.T) {
	var calls atomic.Int32
	var lastURL string
	var lastMethod string

	now := time.Date(2026, 11, 26, 12, 0, 0, 0, time.UTC)
	svc := &AppService{
		weatherNow: func() time.Time { return now },
		weatherClient: &http.Client{
			Transport: testRoundTripper(func(r *http.Request) (*http.Response, error) {
				n := calls.Add(1)
				lastMethod = r.Method
				lastURL = r.URL.String()
				body := `{"current":{"temperature_2m":20.0,"weather_code":0}}`
				if n >= 2 {
					body = `{"current":{"temperature_2m":15.5,"weather_code":61}}`
				}
				return &http.Response{
					StatusCode: http.StatusOK,
					Header:     http.Header{"Content-Type": []string{"application/json"}},
					Body:       io.NopCloser(strings.NewReader(body)),
				}, nil
			}),
		},
	}

	// 1. Initial fetch hits Open-Meteo and converts C -> F
	info, err := svc.FetchWeather(33.7405, -118.2720)
	if err != nil {
		t.Fatalf("FetchWeather initial: %v", err)
	}
	if lastMethod != http.MethodGet {
		t.Fatalf("expected GET, got %q", lastMethod)
	}
	wantURL := "https://api.open-meteo.com/v1/forecast?latitude=33.7405&longitude=-118.2720&current=temperature_2m,weather_code"
	if lastURL != wantURL {
		t.Fatalf("unexpected URL:\n got: %s\nwant: %s", lastURL, wantURL)
	}
	if info.TempC != 20.0 || math.Abs(info.TempF-68.0) > 1e-6 || info.Condition != "Clear" {
		t.Fatalf("unexpected WeatherInfo: %+v", info)
	}
	if info.CachedAt != "2026-11-26T12:00:00Z" {
		t.Fatalf("unexpected CachedAt: %q", info.CachedAt)
	}
	if calls.Load() != 1 {
		t.Fatalf("expected 1 HTTP call, got %d", calls.Load())
	}

	// 2. Second fetch within 10m in same %.2f,%.2f bucket hits cache (0 additional HTTP calls)
	now = now.Add(9*time.Minute + 59*time.Second)
	cached, err := svc.FetchWeather(33.7410, -118.2710)
	if err != nil {
		t.Fatalf("FetchWeather cached: %v", err)
	}
	if calls.Load() != 1 {
		t.Fatalf("expected cache hit with 1 total HTTP call, got %d", calls.Load())
	}
	if cached.TempC != 20.0 || cached.Condition != "Clear" {
		t.Fatalf("unexpected cached WeatherInfo: %+v", cached)
	}

	// 3. Advancing past 10-minute TTL triggers fresh HTTP fetch
	now = now.Add(2 * time.Second)
	refreshed, err := svc.FetchWeather(33.7405, -118.2720)
	if err != nil {
		t.Fatalf("FetchWeather refreshed: %v", err)
	}
	if calls.Load() != 2 {
		t.Fatalf("expected 2 HTTP calls after TTL expiry, got %d", calls.Load())
	}
	if refreshed.TempC != 15.5 || math.Abs(refreshed.TempF-59.9) > 1e-6 || refreshed.Condition != "Rain" {
		t.Fatalf("unexpected refreshed WeatherInfo: %+v", refreshed)
	}

	// 4. Distinct coordinate bucket misses cache and fetches
	if _, err := svc.FetchWeather(51.9244, 4.4777); err != nil {
		t.Fatalf("FetchWeather distinct coords: %v", err)
	}
	if calls.Load() != 3 {
		t.Fatalf("expected 3 HTTP calls for distinct coords, got %d", calls.Load())
	}
}

func TestFetchWeather_ErrorsAreNotCached(t *testing.T) {
	t.Run("non-200 status", func(t *testing.T) {
		var calls atomic.Int32
		svc := &AppService{
			weatherClient: &http.Client{
				Transport: testRoundTripper(func(_ *http.Request) (*http.Response, error) {
					if calls.Add(1) == 1 {
						return &http.Response{
							StatusCode: http.StatusServiceUnavailable,
							Body:       io.NopCloser(strings.NewReader("unavailable")),
						}, nil
					}
					return &http.Response{
						StatusCode: http.StatusOK,
						Body:       io.NopCloser(strings.NewReader(`{"current":{"temperature_2m":10.0,"weather_code":45}}`)),
					}, nil
				}),
			},
		}
		if _, err := svc.FetchWeather(1.29, 103.85); err == nil || !strings.Contains(err.Error(), "status 503") {
			t.Fatalf("expected status 503 error, got %v", err)
		}
		info, err := svc.FetchWeather(1.29, 103.85)
		if err != nil || info.Condition != "Foggy" {
			t.Fatalf("expected retry to succeed after non-cached error, got info=%+v err=%v", info, err)
		}
	})

	t.Run("invalid JSON", func(t *testing.T) {
		svc := &AppService{
			weatherClient: &http.Client{
				Transport: testRoundTripper(func(_ *http.Request) (*http.Response, error) {
					return &http.Response{
						StatusCode: http.StatusOK,
						Body:       io.NopCloser(strings.NewReader("{bad json")),
					}, nil
				}),
			},
		}
		if _, err := svc.FetchWeather(35.68, 139.65); err == nil {
			t.Fatal("expected JSON decode error")
		}
	})

	t.Run("transport error", func(t *testing.T) {
		svc := &AppService{
			weatherClient: &http.Client{
				Transport: testRoundTripper(func(_ *http.Request) (*http.Response, error) {
					return nil, errors.New("offline")
				}),
			},
		}
		if _, err := svc.FetchWeather(35.68, 139.65); err == nil || !strings.Contains(err.Error(), "offline") {
			t.Fatalf("expected offline transport error, got %v", err)
		}
	})
}

func TestFetchWeather_ConcurrentAccess(t *testing.T) {
	svc := &AppService{
		weatherClient: &http.Client{
			Transport: testRoundTripper(func(_ *http.Request) (*http.Response, error) {
				return &http.Response{
					StatusCode: http.StatusOK,
					Body:       io.NopCloser(strings.NewReader(`{"current":{"temperature_2m":22.0,"weather_code":2}}`)),
				}, nil
			}),
		},
	}

	var wg sync.WaitGroup
	for i := 0; i < 12; i++ {
		wg.Add(1)
		go func(idx int) {
			defer wg.Done()
			info, err := svc.FetchWeather(33.74+float64(idx%3)*0.5, -118.27)
			if err != nil || info == nil || info.Condition != "Partly Cloudy" {
				t.Errorf("concurrent FetchWeather failed: info=%+v err=%v", info, err)
			}
		}(i)
	}
	wg.Wait()
}
