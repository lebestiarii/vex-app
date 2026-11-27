package main

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"time"
)

const weatherCacheTTL = 10 * time.Minute

// WeatherInfo holds lightweight live weather data for location/port cards.
type WeatherInfo struct {
	TempC     float64 `json:"tempC"`
	TempF     float64 `json:"tempF"`
	Condition string  `json:"condition"`
	CachedAt  string  `json:"cachedAt"`
}

type weatherCacheEntry struct {
	info      WeatherInfo
	fetchedAt time.Time
}

func (s *AppService) weatherHTTPClient() *http.Client {
	s.mu.RLock()
	client := s.weatherClient
	s.mu.RUnlock()
	if client != nil {
		return client
	}
	return http.DefaultClient
}

func (s *AppService) currentWeatherTime() time.Time {
	s.mu.RLock()
	nowFn := s.weatherNow
	s.mu.RUnlock()
	if nowFn != nil {
		return nowFn()
	}
	return time.Now()
}

// FetchWeather fetches lightweight current weather from Open-Meteo (no API key required)
// with a 10-minute in-memory cache and 2.5s timeout.
func (s *AppService) FetchWeather(lat, lon float64) (*WeatherInfo, error) {
	cacheKey := fmt.Sprintf("%.2f,%.2f", lat, lon)
	now := s.currentWeatherTime()

	s.mu.RLock()
	if s.weatherCache != nil {
		if entry, ok := s.weatherCache[cacheKey]; ok && now.Sub(entry.fetchedAt) < weatherCacheTTL {
			info := entry.info
			s.mu.RUnlock()
			return &info, nil
		}
	}
	s.mu.RUnlock()

	ctx, cancel := context.WithTimeout(context.Background(), 2500*time.Millisecond)
	defer cancel()

	url := fmt.Sprintf(
		"https://api.open-meteo.com/v1/forecast?latitude=%.4f&longitude=%.4f&current=temperature_2m,weather_code",
		lat, lon,
	)
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)
	if err != nil {
		return nil, err
	}
	resp, err := s.weatherHTTPClient().Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("weather service status %d", resp.StatusCode)
	}

	var payload struct {
		Current struct {
			Temperature2m float64 `json:"temperature_2m"`
			WeatherCode   int     `json:"weather_code"`
		} `json:"current"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&payload); err != nil {
		return nil, err
	}

	fetchedAt := s.currentWeatherTime()
	tempC := payload.Current.Temperature2m
	info := WeatherInfo{
		TempC:     tempC,
		TempF:     tempC*9.0/5.0 + 32.0,
		Condition: wmoWeatherLabel(payload.Current.WeatherCode),
		CachedAt:  fetchedAt.UTC().Format(time.RFC3339),
	}

	s.mu.Lock()
	if s.weatherCache == nil {
		s.weatherCache = make(map[string]weatherCacheEntry)
	}
	s.weatherCache[cacheKey] = weatherCacheEntry{info: info, fetchedAt: fetchedAt}
	s.mu.Unlock()

	return &info, nil
}

func wmoWeatherLabel(code int) string {
	switch {
	case code == 0:
		return "Clear"
	case code <= 3:
		return "Partly Cloudy"
	case code == 45 || code == 48:
		return "Foggy"
	case code >= 51 && code <= 67:
		return "Rain"
	case code >= 71 && code <= 77:
		return "Snow"
	case code >= 80 && code <= 82:
		return "Showers"
	case code >= 95:
		return "Thunderstorm"
	default:
		return "Cloudy"
	}
}
