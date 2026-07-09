export interface CurrentWeather {
  city: string
  country: string
  temperature: number
  feelsLike: number
  description: string
  icon: string
  humidity: number
  windSpeed: number
  windDeg: number
  pressure: number
  visibility: number
  rain?: number
  snow?: number
}

export interface ForecastDay {
  date: string
  dayName: string
  dateLabel: string
  tempMin: number
  tempMax: number
  description: string
  icon: string
}

export interface GeoResult {
  name: string
  country: string
  country_code: string
  latitude: number
  longitude: number
}

export interface GeocodingResponse {
  results?: GeoResult[]
}

export interface OpenMeteoResponse {
  current: {
    temperature_2m: number
    apparent_temperature: number
    relative_humidity_2m: number
    wind_speed_10m: number
    wind_direction_10m: number
    surface_pressure: number
    weather_code: number
    precipitation: number
    snowfall: number
  }
  daily: {
    time: string[]
    weather_code: number[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
    precipitation_sum: number[]
  }
}
