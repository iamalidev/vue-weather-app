<template>
  <div class="city-selector">
    <button class="city-selector__btn" @click="open = true">
      Выбрать город
    </button>

    <Teleport to="body">
      <Transition name="modal">
        <div v-if="open" class="city-selector__overlay" @click.self="open = false">
          <div class="city-selector__modal">
            <h3 class="city-selector__title">Выберите город</h3>
            <form class="city-selector__form" @submit.prevent="handleSearch">
              <input
                v-model="query"
                type="text"
                class="city-selector__input"
                placeholder="Введите название города..."
                autofocus
              />
              <button type="submit" class="city-selector__submit" :disabled="!query.trim() || loading">
                {{ loading ? 'Загрузка...' : 'Найти' }}
              </button>
            </form>
            <button class="city-selector__close" @click="open = false">Отменить</button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const store = useWeatherStore()
const open = ref(false)
const query = ref('')
const loading = computed(() => store.state.loading)

async function handleSearch() {
  if (!query.value.trim()) return
  await store.dispatch('searchCity', query.value)
  open.value = false
  query.value = ''
}
</script>

<style lang="scss" scoped>
.city-selector {
  &__btn {
    padding: 10px 20px;
    border-radius: 20px;
    font-size: 0.875rem;
    font-weight: 500;
    color: $text-primary;
    background: $btn-city-bg;
    transition: opacity $transition;

    :global(body.theme-dark) & {
      background: rgba($dark-accent, 0.15);
      color: $dark-text-primary;
    }

    &:hover {
      opacity: 0.85;
    }
  }

  &__overlay {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.4);
    z-index: 200;
    padding: 16px;
  }

  &__modal {
    width: 100%;
    max-width: 420px;
    padding: 32px;
    border-radius: $border-radius;
    background: $card-white;
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.15);

    :global(body.theme-dark) & {
      background: $dark-card-bg;
    }
  }

  &__title {
    font-size: 1.125rem;
    font-weight: 600;
    margin-bottom: 20px;
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }

  &__input {
    padding: 14px 16px;
    border-radius: $border-radius-sm;
    font-size: 0.95rem;
    background: $bg-page;
    color: $text-primary;

    :global(body.theme-dark) & {
      background: $dark-bg;
      color: $dark-text-primary;
    }

    &::placeholder {
      color: $text-secondary;
    }
  }

  &__submit {
    padding: 14px;
    border-radius: $border-radius-sm;
    font-size: 0.95rem;
    font-weight: 600;
    color: #fff;
    background: $primary-blue;

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  &__close {
    width: 100%;
    padding: 12px;
    font-size: 0.875rem;
    color: $text-secondary;
    text-align: center;

    &:hover {
      color: $text-primary;
    }
  }
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;

  .city-selector__modal {
    transition: transform 0.25s ease;
  }
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;

  .city-selector__modal {
    transform: scale(0.95);
  }
}
</style>
