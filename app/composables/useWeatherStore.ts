import type { Store } from 'vuex'
import type { WeatherState } from '~/store'

export function useWeatherStore(): Store<WeatherState> {
  const { $store } = useNuxtApp()
  return $store as Store<WeatherState>
}
