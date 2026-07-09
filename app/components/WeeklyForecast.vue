<template>
  <section v-if="forecast.length" class="weekly-forecast">
    <div class="weekly-forecast__toolbar">
      <button class="weekly-forecast__tab weekly-forecast__tab--active">
        На неделю
      </button>
      <button class="weekly-forecast__cancel" @click="$emit('reset')">
        Отменить
      </button>
    </div>

    <div class="weekly-forecast__container">
      <ForecastDay
        v-for="day in forecast"
        :key="day.date"
        :day="day"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ForecastDay } from '~/types/weather'

defineProps<{
  forecast: ForecastDay[]
}>()

defineEmits<{
  reset: []
}>()
</script>

<style lang="scss" scoped>
.weekly-forecast {
  &__toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }

  &__tab {
    padding: 10px 24px;
    border-radius: 20px;
    font-size: 0.875rem;
    font-weight: 600;
    color: $text-secondary;
    background: transparent;
    transition: all $transition;

    &--active {
      color: #fff;
      background: $primary-blue;
      box-shadow: $shadow-btn;
    }
  }

  &__cancel {
    padding: 10px 24px;
    border-radius: 20px;
    font-size: 0.875rem;
    font-weight: 500;
    color: $text-primary;
    background: $card-white;
    box-shadow: $shadow-btn;

    :global(body.theme-dark) & {
      background: $dark-card-bg;
      color: $dark-text-primary;
    }

    &:hover {
      opacity: 0.85;
    }
  }

  &__container {
    display: flex;
    gap: 10px;
    padding: 20px;
    border-radius: $border-radius;
    background: $card-white;
    box-shadow: $shadow-card;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;

    :global(body.theme-dark) & {
      background: $dark-card-bg;
      box-shadow: $dark-shadow;
    }

    @include tablet-up {
      overflow-x: visible;
    }
  }
}
</style>
