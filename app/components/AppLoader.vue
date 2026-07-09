<template>
  <div class="loader" role="status" aria-label="Loading weather data">
    <div class="loader__spinner" />
    <p class="loader__text">Загрузка погоды...</p>
  </div>
</template>

<style lang="scss" scoped>
.loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 48px;

  &__spinner {
    width: 48px;
    height: 48px;
    border: 3px solid var(--color-spinner-track);
    border-top-color: var(--color-accent);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  &__text {
    font-size: 0.95rem;
    color: var(--color-text-secondary);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
