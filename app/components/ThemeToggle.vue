<template>
  <button
    class="theme-toggle"
    :aria-label="isDark ? 'Светлая тема' : 'Тёмная тема'"
    @click="toggleTheme"
  >
    <img src="~/assets/images/theme-toggle.svg" alt="" class="theme-toggle__icon" />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const store = useWeatherStore()
const isDark = computed(() => store.getters.isDark)

function toggleTheme() {
  store.dispatch('toggleTheme')
}
</script>

<style lang="scss" scoped>
.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.08);
  }

  &__icon {
    width: 28px;
    height: 28px;
  }
}
</style>
