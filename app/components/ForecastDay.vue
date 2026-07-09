<template>
  <div class="forecast-day">
    <div class="forecast-day__header">
      <span class="forecast-day__name">{{ day.dayName }}</span>
      <span class="forecast-day__date">{{ day.dateLabel }}</span>
    </div>
    <img
      :src="iconUrl"
      :alt="day.description"
      class="forecast-day__icon"
      width="48"
      height="48"
    />
    <div class="forecast-day__temps">
      <span class="forecast-day__temp-max">{{ formatTemp(day.tempMax) }}</span>
      <span class="forecast-day__temp-min">{{ formatTemp(day.tempMin) }}</span>
    </div>
    <span class="forecast-day__desc">{{ day.description }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ForecastDay } from '~/types/weather'
import { mapIconToAsset } from '~/utils/weatherCodes'
import sunIcon from '~/assets/images/sun.svg'
import mostlyCloudyIcon from '~/assets/images/mainly_cloudy.svg'
import smallRainIcon from '~/assets/images/small_rain.svg'
import rainIcon from '~/assets/images/rain.svg'
import rainSunIcon from '~/assets/images/small_rain_sun.svg'

const props = defineProps<{
  day: ForecastDay
}>()

const iconMap: Record<string, string> = {
  sun: sunIcon,
  mainly_cloudy: mostlyCloudyIcon,
  small_rain: smallRainIcon,
  rain: rainIcon,
  small_rain_sun: rainSunIcon,
}

const iconUrl = computed(() => iconMap[mapIconToAsset(props.day.icon)] || mostlyCloudyIcon)

function formatTemp(temp: number): string {
  return `${temp > 0 ? '+' : ''}${temp}°`
}
</script>

<style lang="scss" scoped>
.forecast-day {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 16px 12px;
  border-radius: $border-radius-sm;
  background: $forecast-card-bg;
  min-width: 110px;
  flex: 1;

  :global(body.theme-dark) & {
    background: $dark-forecast-card-bg;
  }

  &__header {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }

  &__name {
    font-size: 0.875rem;
    font-weight: 600;
    color: $text-primary;

    :global(body.theme-dark) & {
      color: $dark-text-primary;
    }
  }

  &__date {
    font-size: 0.75rem;
    color: $text-muted;

    :global(body.theme-dark) & {
      color: $dark-text-secondary;
    }
  }

  &__icon {
    width: 48px;
    height: 48px;
    margin: 4px 0;
  }

  &__temps {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }

  &__temp-max {
    font-size: 1rem;
    font-weight: 700;
    color: $text-primary;

    :global(body.theme-dark) & {
      color: $dark-text-primary;
    }
  }

  &__temp-min {
    font-size: 0.8rem;
    color: $text-muted;

    :global(body.theme-dark) & {
      color: $dark-text-secondary;
    }
  }

  &__desc {
    font-size: 0.7rem;
    color: $text-secondary;
    text-align: center;
    line-height: 1.3;
    margin-top: 2px;

    :global(body.theme-dark) & {
      color: $dark-text-secondary;
    }
  }
}
</style>
