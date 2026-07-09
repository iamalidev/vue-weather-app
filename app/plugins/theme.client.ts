import { store } from '~/store'

export default defineNuxtPlugin(() => {
  store.dispatch('initTheme')

  store.watch(
    (state) => state.theme,
    (theme) => {
      document.body.className = `theme-${theme}`
    },
    { immediate: true },
  )
})
