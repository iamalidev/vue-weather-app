import type {
  CurrentWeather,
  ForecastDay,
  GeoResult,
  GeocodingResponse,
  OpenMeteoResponse,
} from '~/types/weather'
import { formatForecastDate, getDayName } from '~/utils/weatherHelpers'
import { wmoToDescription, wmoToIcon } from '~/utils/weatherCodes'

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

async function geocodeCity(city: string): Promise<GeoResult> {
  const data = await $fetch<GeocodingResponse>(GEO_URL, {
    params: { name: city, count: 1, language: 'ru', format: 'json' },
  })

  if (!data.results?.length) {
    throw new Error(`Город «${city}» не найден`)
  }

  return data.results[0]
}

async function fetchMeteoData(lat: number, lon: number): Promise<OpenMeteoResponse> {
  return $fetch<OpenMeteoResponse>(FORECAST_URL, {
    params: {
      latitude: lat,
      longitude: lon,
      current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,wind_direction_10m,surface_pressure,weather_code,precipitation,snowfall',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum',
      timezone: 'auto',
      forecast_days: 7,
    },
  })
}

export async function fetchCurrentWeather(city: string): Promise<CurrentWeather> {
  const geo = await geocodeCity(city)
  const data = await fetchMeteoData(geo.latitude, geo.longitude)
  const { current } = data

  return {
    city: geo.name,
    country: geo.country,
    temperature: Math.round(current.temperature_2m),
    feelsLike: Math.round(current.apparent_temperature),
    description: wmoToDescription(current.weather_code),
    icon: wmoToIcon(current.weather_code),
    humidity: current.relative_humidity_2m,
    windSpeed: Math.round(current.wind_speed_10m / 3.6),
    windDeg: current.wind_direction_10m,
    pressure: Math.round(current.surface_pressure),
    visibility: 10,
    rain: current.precipitation > 0 ? current.precipitation : undefined,
    snow: current.snowfall > 0 ? current.snowfall : undefined,
  }
}

export async function fetchForecast(city: string): Promise<ForecastDay[]> {
  const geo = await geocodeCity(city)
  const data = await fetchMeteoData(geo.latitude, geo.longitude)

  return data.daily.time.map((date, index) => ({
    date,
    dayName: getDayName(date, index),
    dateLabel: formatForecastDate(date),
    tempMin: Math.round(data.daily.temperature_2m_min[index]),
    tempMax: Math.round(data.daily.temperature_2m_max[index]),
    description: wmoToDescription(data.daily.weather_code[index]),
    icon: wmoToIcon(data.daily.weather_code[index]),
  }))
}
