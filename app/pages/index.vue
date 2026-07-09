<template>
  <NuxtLayout>
    <AppLoader v-if="loading && !hasWeather" />

    <ErrorMessage
      v-else-if="error"
      :message="error"
      @retry="fetchWeather"
    />

    <template v-else-if="currentWeather">
      <div class="weather-grid">
        <WeatherSummary :weather="currentWeather" />
        <WeatherDetails :weather="currentWeather" />
      </div>
      <WeeklyForecast :forecast="forecast" @reset="resetCity" />
    </template>

    <Transition name="fade">
      <div v-if="loading && hasWeather" class="page__overlay">
        <AppLoader />
      </div>
    </Transition>
  </NuxtLayout>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'

const store = useWeatherStore()

const loading = computed(() => store.state.loading)
const error = computed(() => store.state.error)
const currentWeather = computed(() => store.state.currentWeather)
const forecast = computed(() => store.state.forecast)
const hasWeather = computed(() => store.getters.hasWeather)

function fetchWeather() {
  store.dispatch('fetchWeather')
}

function resetCity() {
  store.dispatch('fetchWeather', 'Tashkent')
}

onMounted(() => {
  fetchWeather()
})
</script>

<style lang="scss" scoped>
.weather-grid {
  display: grid;
  grid-template-columns: 1fr 1.6fr;
  gap: 16px;

  @include mobile {
    grid-template-columns: 1fr;
  }
}

.page__overlay {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(4px);
  z-index: 100;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
