export default defineNuxtRouteMiddleware(() => {
    const pinia = useStore()
  
    if (!pinia.state.user?.canTradeGold) {
      return navigateTo('/dashboard')
    }
})