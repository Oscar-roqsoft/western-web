export default defineNuxtRouteMiddleware((to, from) => {
    const pinia = useStore()
  
    if (!pinia.state.user?.canTradeGold) {
      return navigateTo('/dashboard')
    }
})