import { useQuery } from '@tanstack/react-query';

const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';
const AIR_QUALITY_API = 'https://air-quality-api.open-meteo.com/v1/air-quality';

export interface City {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
}

export const fetchCities = async (query: string): Promise<City[]> => {
  if (!query || query.length < 2) return [];
  const res = await fetch(`${GEOCODING_API}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`);
  if (!res.ok) throw new Error('Failed to fetch cities');
  const data = await res.json();
  return data.results || [];
};

export const fetchReverseGeocoding = async (lat: number, lon: number): Promise<any> => {
  const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
  if (!res.ok) throw new Error('Failed to reverse geocode');
  return res.json();
};

export const fetchWeather = async (lat: number, lon: number) => {
  // 1. Fetch Core Weather
  const weatherUrl = `${WEATHER_API}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=temperature_2m,relative_humidity_2m,weather_code,precipitation_probability,precipitation,wind_speed_10m,wind_direction_10m,uv_index,visibility,dew_point_2m,pressure_msl&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset,daylight_duration&timezone=auto`;
  
  // 2. Fetch Air Quality
  const aqUrl = `${AIR_QUALITY_API}?latitude=${lat}&longitude=${lon}&current=us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&hourly=us_aqi&timezone=auto`;

  const [weatherRes, aqRes] = await Promise.all([
    fetch(weatherUrl),
    fetch(aqUrl)
  ]);

  if (!weatherRes.ok || !aqRes.ok) throw new Error('Failed to fetch synchronized weather data');
  
  const weatherData = await weatherRes.json();
  const aqData = await aqRes.json();

  return {
    ...weatherData,
    air_quality: aqData
  };
};

export function useCitySearch(query: string) {
  return useQuery({
    queryKey: ['cities', query],
    queryFn: () => fetchCities(query),
    enabled: query.length >= 2,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}

export function useWeather(lat?: number, lon?: number) {
  return useQuery({
    queryKey: ['weather', lat, lon],
    queryFn: () => fetchWeather(lat!, lon!),
    enabled: !!lat && !!lon,
    staleTime: 1000 * 60 * 5, // 5 mins
  });
}
