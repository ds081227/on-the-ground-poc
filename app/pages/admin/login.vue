<script setup lang="ts">
const { t } = useI18n()
const authStore = useAuthStore()
const router = useRouter()

definePageMeta({ layout: false })

const form = reactive({ email: '', password: '' })
const error = ref('')
const loading = ref(false)

async function handleLogin() {
  error.value = ''
  loading.value = true
  try {
    await authStore.login(form.email, form.password)
    router.push('/admin')
  }
  catch {
    error.value = t('admin.loginError')
  }
  finally {
    loading.value = false
  }
}

onMounted(async () => {
  await authStore.checkSession()
  if (authStore.isAuthenticated) {
    router.push('/admin')
  }
})
</script>

<template>
  <div class="min-h-screen bg-stone-950 flex items-center justify-center p-4">
    <div class="w-full max-w-sm">
      <div class="text-center mb-8">
        <AppLogo size="lg" />
        <p class="mt-4 text-sm text-stone-500">{{ t('admin.login') }}</p>
      </div>

      <form class="space-y-4" @submit.prevent="handleLogin">
        <div>
          <label class="block text-sm text-stone-400 mb-1.5">{{ t('admin.email') }}</label>
          <UInput
            v-model="form.email"
            type="email"
            :placeholder="t('admin.email')"
            size="lg"
            required
          />
        </div>
        <div>
          <label class="block text-sm text-stone-400 mb-1.5">{{ t('admin.password') }}</label>
          <UInput
            v-model="form.password"
            type="password"
            :placeholder="t('admin.password')"
            size="lg"
            required
          />
        </div>

        <p v-if="error" class="text-sm text-red-400">{{ error }}</p>

        <UButton
          type="submit"
          size="lg"
          block
          :loading="loading"
        >
          {{ t('admin.loginButton') }}
        </UButton>
      </form>

      <NuxtLink to="/" class="block mt-6 text-center text-xs text-stone-600 hover:text-stone-400 transition-colors">
        ← Back to website
      </NuxtLink>
    </div>
  </div>
</template>
