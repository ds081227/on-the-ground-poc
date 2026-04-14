export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false)
  const isLoading = ref(true)

  async function checkSession() {
    try {
      const data = await $fetch('/api/auth/session')
      isAuthenticated.value = data.authenticated
    }
    catch {
      isAuthenticated.value = false
    }
    finally {
      isLoading.value = false
    }
  }

  async function login(email: string, password: string) {
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    })
    isAuthenticated.value = true
  }

  async function logout() {
    try {
      await $fetch('/api/auth/logout', { method: 'POST' })
    }
    finally {
      isAuthenticated.value = false
    }
  }

  return { isAuthenticated, isLoading, checkSession, login, logout }
})
