export default defineNuxtRouteMiddleware(async () => {
  const authStore = useAuthStore()

  if (authStore.isLoading) {
    await authStore.checkSession()
  }

  if (!authStore.isAuthenticated) {
    return navigateTo('/admin/login')
  }
})
