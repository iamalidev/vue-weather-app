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
    border: 3px solid rgba($light-accent, 0.2);
    border-top-color: $light-accent;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;

    :global(body.theme-dark) & {
      border-color: rgba($dark-accent, 0.2);
      border-top-color: $dark-accent;
    }
  }

  &__text {
    font-size: 0.95rem;
    color: $light-text-secondary;

    :global(body.theme-dark) & {
      color: $dark-text-secondary;
    }
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
