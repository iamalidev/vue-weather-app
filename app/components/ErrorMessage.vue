<template>
  <div class="error-message" role="alert">
    <svg class="error-message__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
    <p class="error-message__text">{{ message }}</p>
    <button class="error-message__retry" @click="$emit('retry')">
      Попробовать снова
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  message: string
}>()

defineEmits<{
  retry: []
}>()
</script>

<style lang="scss" scoped>
.error-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 32px;
  border-radius: $border-radius;
  background: $light-card-bg;
  border: 1px solid rgba(#e74c3c, 0.3);
  text-align: center;

  :global(body.theme-dark) & {
    background: $dark-card-bg;
  }

  &__icon {
    width: 40px;
    height: 40px;
    color: #e74c3c;
  }

  &__text {
    font-size: 0.95rem;
    color: $light-text-secondary;
    max-width: 400px;

    :global(body.theme-dark) & {
      color: $dark-text-secondary;
    }
  }

  &__retry {
    margin-top: 8px;
    padding: 10px 24px;
    border-radius: $border-radius-sm;
    font-weight: 600;
    color: #fff;
    background: $light-accent;

    :global(body.theme-dark) & {
      background: $dark-accent;
    }

    &:hover {
      opacity: 0.9;
    }
  }
}
</style>
