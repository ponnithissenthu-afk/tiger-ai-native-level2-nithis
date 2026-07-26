import { GeocodingResponse, GeocodingResult, LocationInfo, WeatherForecastResponse } from '../types';

const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_BASE_URL = 'https://api.open-meteo.com/v1/forecast';

/**
 * Search cities by query string
 */
export async function searchCities(query: string): Promise<GeocodingResult[]> {
  const trimmed = query.trim();
  if (!trimmed || trimmed.length < 2) return [];

  const url = `${GEOCODING_BASE_URL}?name=${encodeURIComponent(trimmed)}&count=10&language=en&format=json`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Geocoding server responded with status: ${response.status}`);
    }
    const data: GeocodingResponse = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error in searchCities:', error);
    throw new Error('City search failed. Please check your internet connection and try again.');
  }
}

/**
 * Fetch detailed forecast data for given latitude & longitude
 */
export async function fetchWeatherForecast(lat: number, lon: number): Promise<WeatherForecastResponse> {
  const params = new URLSearchParams({
    latitude: lat.toString(),
    longitude: lon.toString(),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'rain',
      'showers',
      'snowfall',
      'weather_code',
      'cloud_cover',
      'pressure_msl',
      'surface_pressure',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
      'uv_index'
    ].join(','),
    hourly: [
      'temperature_2m',
      'relative_humidity_2m',
      'dew_point_2m',
      'apparent_temperature',
      'precipitation_probability',
      'precipitation',
      'weather_code',
      'pressure_msl',
      'cloud_cover',
      'visibility',
      'wind_speed_10m',
      'uv_index'
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'apparent_temperature_max',
      'apparent_temperature_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_sum',
      'rain_sum',
      'showers_sum',
      'snowfall_sum',
      'precipitation_hours',
      'precipitation_probability_max',
      'wind_speed_10m_max',
      'wind_gusts_10m_max'
    ].join(','),
    timezone: 'auto'
  });

  const url = `${FORECAST_BASE_URL}?${params.toString()}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Weather service returned HTTP ${response.status}`);
    }
    const data: WeatherForecastResponse = await response.json();
    if (!data.current || !data.daily || !data.hourly) {
      throw new Error('Incomplete weather data returned from weather service.');
    }
    return data;
  } catch (error) {
    console.error('Error fetching weather forecast:', error);
    throw new Error('City not found or network error. Please try again or search for another location.');
  }
}

/**
 * Fallback to reverse geocode lat/lon into location name
 */
export async function getLocationFromCoords(lat: number, lon: number): Promise<LocationInfo> {
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&count=1&language=en&format=json`;
    const response = await fetch(url);
    if (response.ok) {
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        const item = data.results[0];
        return {
          name: item.name,
          country: item.country,
          region: item.admin1 || item.admin2,
          countryCode: item.country_code,
          latitude: lat,
          longitude: lon,
          timezone: item.timezone
        };
      }
    }
  } catch (err) {
    console.warn('Reverse geocoding failed, using generic fallback:', err);
  }

  return {
    name: 'Your Location',
    country: '',
    latitude: lat,
    longitude: lon
  };
}

export const DEFAULT_CITIES: LocationInfo[] = [
  { name: 'London', country: 'United Kingdom', region: 'England', countryCode: 'GB', latitude: 51.5074, longitude: -0.1278 },
  { name: 'Tokyo', country: 'Japan', region: 'Tokyo', countryCode: 'JP', latitude: 35.6762, longitude: 139.6503 },
  { name: 'New York', country: 'United States', region: 'New York', countryCode: 'US', latitude: 40.7128, longitude: -74.006 },
  { name: 'Paris', country: 'France', region: 'Île-de-France', countryCode: 'FR', latitude: 48.8566, longitude: 2.3522 },
  { name: 'Sydney', country: 'Australia', region: 'New South Wales', countryCode: 'AU', latitude: -33.8688, longitude: 151.2093 },
  { name: 'Dubai', country: 'United Arab Emirates', region: 'Dubai', countryCode: 'AE', latitude: 25.2048, longitude: 55.2708 },
  { name: 'Singapore', country: 'Singapore', countryCode: 'SG', latitude: 1.3521, longitude: 103.8198 }
];
