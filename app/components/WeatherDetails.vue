<template>
  <article class="weather-details">
    <img
      src="~/assets/images/bg-fon-cloud.png"
      alt=""
      class="weather-details__cloud-bg"
      aria-hidden="true"
    />

    <ul class="weather-details__list">
      <li class="weather-details__item">
        <div class="weather-details__icon-circle">
          <img src="~/assets/images/temp.svg" alt="" class="weather-details__icon" />
        </div>
        <div class="weather-details__text">
          <span class="weather-details__label">Температура</span>
          <span class="weather-details__value">
            {{ weather.temperature }}° - ощущается как {{ weather.feelsLike }}°
          </span>
        </div>
      </li>

      <li class="weather-details__item">
        <div class="weather-details__icon-circle">
          <img src="~/assets/images/pressure.svg" alt="" class="weather-details__icon" />
        </div>
        <div class="weather-details__text">
          <span class="weather-details__label">Давление</span>
          <span class="weather-details__value">
            {{ pressureMmHg }} мм ртутного столба - {{ pressureLabel }}
          </span>
        </div>
      </li>

      <li class="weather-details__item">
        <div class="weather-details__icon-circle">
          <img src="~/assets/images/precipitation.svg" alt="" class="weather-details__icon" />
        </div>
        <div class="weather-details__text">
          <span class="weather-details__label">Осадки</span>
          <span class="weather-details__value">{{ precipitationLabel }}</span>
        </div>
      </li>

      <li class="weather-details__item">
        <div class="weather-details__icon-circle">
          <img src="~/assets/images/wind.svg" alt="" class="weather-details__icon" />
        </div>
        <div class="weather-details__text">
          <span class="weather-details__label">Ветер</span>
          <span class="weather-details__value">
            {{ weather.windSpeed }} м/с {{ windDirection }} - {{ windLabel }}
          </span>
        </div>
      </li>
    </ul>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { CurrentWeather } from '~/types/weather'
import {
  getPrecipitationLabel,
  getPressureLabel,
  getWindDirection,
  getWindLabel,
  hPaToMmHg,
} from '~/utils/weatherHelpers'

const props = defineProps<{
  weather: CurrentWeather
}>()

const pressureMmHg = computed(() => hPaToMmHg(props.weather.pressure))
const pressureLabel = computed(() => getPressureLabel(pressureMmHg.value))
const windDirection = computed(() => getWindDirection(props.weather.windDeg))
const windLabel = computed(() => getWindLabel(props.weather.windSpeed))
const precipitationLabel = computed(() =>
  getPrecipitationLabel(props.weather.rain, props.weather.snow),
)
</script>

<style lang="scss" scoped>
.weather-details {
  position: relative;
  padding: 28px 32px;
  border-radius: $border-radius;
  background: var(--color-card-bg);
  box-shadow: var(--shadow-card);
  overflow: hidden;

  @include mobile {
    padding: 24px;
  }

  &__cloud-bg {
    position: absolute;
    top: -35px;
    right: -70px;
    width: 360px;
    max-width: 62%;
    object-fit: contain;
    opacity: var(--color-cloud-bg-opacity);
    pointer-events: none;
  }

  &__list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 20px;
    position: relative;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  &__icon-circle {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: var(--color-icon-circle-bg);
    flex-shrink: 0;

    .weather-details__icon {
      width: 20px;
      height: 20px;
    }
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  &__label {
    font-size: 0.8rem;
    color: var(--color-text-secondary);
  }

  &__value {
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--color-text-primary);
  }
}
</style>
