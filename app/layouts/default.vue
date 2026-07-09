<template>
  <div class="layout">
    <header class="layout__header">
      <div class="layout__brand">
        <img src="~/assets/images/logo.svg" alt="Vue Weather logo" class="layout__logo" />
        <span class="layout__title">VUE WEATHER</span>
      </div>
      <div class="layout__actions">
        <ThemeToggle />
        <CitySelector />
      </div>
    </header>
    <main class="layout__main">
      <slot />
    </main>
  </div>
</template>

<style lang="scss" scoped>
.layout {
  min-height: 100vh;
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 40px;

  @include mobile {
    padding: 20px 16px;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 28px;
  }

  &__brand {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__logo {
    width: 40px;
    height: 32px;
    flex-shrink: 0;
  }

  &__title {
    font-size: 1.125rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: $primary-blue;

    :global(body.theme-dark) & {
      color: $dark-accent;
    }
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  &__main {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
}
</style>
