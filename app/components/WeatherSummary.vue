<template>
  <article class="weather-summary">
    <div class="weather-summary__content">
      <span class="weather-summary__temp">{{ weather.temperature }}°</span>
      <h2 class="weather-summary__today">Сегодня</h2>
      <p class="weather-summary__meta">Время: {{ currentTime }}</p>
      <p class="weather-summary__meta">Город: {{ weather.city }}</p>
    </div>
    <div class="weather-summary__icon-wrap">
      <img
        :src="iconUrl"
        :alt="weather.description"
        class="weather-summary__icon"
        width="120"
        height="120"
      />
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { CurrentWeather } from '~/types/weather'
import { formatTime } from '~/utils/weatherHelpers'
import { mapIconToAsset } from '~/utils/weatherCodes'
import sunIcon from '~/assets/images/sun.svg'
import mostlyCloudyIcon from '~/assets/images/mainly_cloudy.svg'
import smallRainIcon from '~/assets/images/small_rain.svg'
import rainIcon from '~/assets/images/rain.svg'
import rainSunIcon from '~/assets/images/small_rain_sun.svg'

const props = defineProps<{
  weather: CurrentWeather
}>()

const currentTime = ref(formatTime(new Date()))
let timer: ReturnType<typeof setInterval>

const iconMap: Record<string, string> = {
  sun: sunIcon,
  mainly_cloudy: mostlyCloudyIcon,
  small_rain: smallRainIcon,
  rain: rainIcon,
  small_rain_sun: rainSunIcon,
}

const iconUrl = computed(() => iconMap[mapIconToAsset(props.weather.icon)] || mostlyCloudyIcon)

onMounted(() => {
  timer = setInterval(() => {
    currentTime.value = formatTime(new Date())
  }, 60000)
})

onUnmounted(() => clearInterval(timer))
</script>

<style lang="scss" scoped>
.weather-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 28px 32px;
  border-radius: $border-radius;
  background: $card-white;
  box-shadow: $shadow-card;
  min-height: 220px;

  :global(body.theme-dark) & {
    background: $dark-card-bg;
    box-shadow: $dark-shadow;
  }

  @include mobile {
    padding: 24px;
    min-height: auto;
  }

  &__content {
    flex: 1;
  }

  &__temp {
    display: block;
    font-size: 3.5rem;
    font-weight: 600;
    line-height: 1;
    color: $primary-blue;
    margin-bottom: 8px;

    :global(body.theme-dark) & {
      color: $dark-accent;
    }

    @include mobile {
      font-size: 2.75rem;
    }
  }

  &__today {
    font-size: 1.75rem;
    font-weight: 700;
    margin-bottom: 16px;

    @include mobile {
      font-size: 1.4rem;
    }
  }

  &__meta {
    font-size: 0.875rem;
    color: $text-secondary;
    line-height: 1.6;

    :global(body.theme-dark) & {
      color: $dark-text-secondary;
    }
  }

  &__icon-wrap {
    flex-shrink: 0;
    margin-left: 16px;
  }

  &__icon {
    width: 120px;
    height: 120px;

    @include mobile {
      width: 90px;
      height: 90px;
    }
  }
}
</style>
