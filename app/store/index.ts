import { createStore } from 'vuex'
import type { CurrentWeather, ForecastDay } from '~/types/weather'

export interface WeatherState {
  city: string
  currentWeather: CurrentWeather | null
  forecast: ForecastDay[]
  loading: boolean
  error: string | null
  theme: 'light' | 'dark'
}

const DEFAULT_CITY = 'Tashkent'

export const store = createStore<WeatherState>({
  state: () => ({
    city: DEFAULT_CITY,
    currentWeather: null,
    forecast: [],
    loading: false,
    error: null,
    theme: 'light',
  }),

  getters: {
    isDark: (state) => state.theme === 'dark',
    hasWeather: (state) => state.currentWeather !== null,
  },

  mutations: {
    SET_CITY(state, city: string) {
      state.city = city
    },
    SET_CURRENT_WEATHER(state, weather: CurrentWeather) {
      state.currentWeather = weather
    },
    SET_FORECAST(state, forecast: ForecastDay[]) {
      state.forecast = forecast
    },
    SET_LOADING(state, loading: boolean) {
      state.loading = loading
    },
    SET_ERROR(state, error: string | null) {
      state.error = error
    },
    SET_THEME(state, theme: 'light' | 'dark') {
      state.theme = theme
    },
  },

  actions: {
    initTheme({ commit }) {
      if (import.meta.client) {
        const saved = localStorage.getItem('weather-theme') as 'light' | 'dark' | null
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        commit('SET_THEME', saved || (prefersDark ? 'dark' : 'light'))
      }
    },

    toggleTheme({ commit, state }) {
      const next = state.theme === 'light' ? 'dark' : 'light'
      commit('SET_THEME', next)
      if (import.meta.client) {
        localStorage.setItem('weather-theme', next)
      }
    },

    async fetchWeather({ commit, state }, city?: string) {
      const targetCity = city || state.city
      commit('SET_LOADING', true)
      commit('SET_ERROR', null)

      try {
        const { fetchCurrentWeather, fetchForecast } = await import('~/services/weatherApi')
        const [current, forecast] = await Promise.all([
          fetchCurrentWeather(targetCity),
          fetchForecast(targetCity),
        ])

        commit('SET_CITY', targetCity)
        commit('SET_CURRENT_WEATHER', current)
        commit('SET_FORECAST', forecast)
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch weather data'
        commit('SET_ERROR', message)
      } finally {
        commit('SET_LOADING', false)
      }
    },

    async searchCity({ dispatch }, city: string) {
      if (!city.trim()) return
      await dispatch('fetchWeather', city.trim())
    },
  },
})
