<script setup lang="ts">
const { t } = useI18n()
const authStore = useAuthStore()
const router = useRouter()

const navItems = [
  { to: '/admin', icon: 'i-lucide-layout-dashboard', label: 'admin.dashboard' },
  { to: '/admin/bookings', icon: 'i-lucide-calendar-days', label: 'admin.bookings' },
  { to: '/admin/events', icon: 'i-lucide-book-open', label: 'admin.events' },
]

const isSidebarOpen = ref(false)

async function handleLogout() {
  await authStore.logout()
  router.push('/admin/login')
}
</script>

<template>
  <div class="min-h-screen bg-stone-950 text-stone-100">
    <button
      class="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-stone-800 text-stone-300 hover:text-white"
      @click="isSidebarOpen = !isSidebarOpen"
    >
      <UIcon :name="isSidebarOpen ? 'i-lucide-x' : 'i-lucide-menu'" class="size-5" />
    </button>

    <aside
      class="fixed left-0 top-0 bottom-0 w-64 bg-stone-900 border-r border-stone-800 flex flex-col z-40 transition-transform duration-200"
      :class="isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
    >
      <div class="p-6 border-b border-stone-800">
        <NuxtLink to="/admin">
          <AppLogo size="sm" />
        </NuxtLink>
        <p class="text-xs text-stone-500 mt-1">Admin Panel</p>
      </div>

      <nav class="flex-1 p-4 space-y-1">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-stone-400 hover:text-white hover:bg-stone-800/50 transition-colors"
          active-class="!text-white !bg-stone-800"
          @click="isSidebarOpen = false"
        >
          <UIcon :name="item.icon" class="size-5" />
          {{ t(item.label) }}
        </NuxtLink>
      </nav>

      <div class="p-4 border-t border-stone-800 space-y-2">
        <NuxtLink
          to="/"
          target="_blank"
          class="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-stone-500 hover:text-stone-300 transition-colors"
        >
          <UIcon name="i-lucide-external-link" class="size-4" />
          View Site
        </NuxtLink>
        <button
          class="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-stone-500 hover:text-red-400 transition-colors w-full"
          @click="handleLogout"
        >
          <UIcon name="i-lucide-log-out" class="size-4" />
          {{ t('admin.logout') }}
        </button>
      </div>
    </aside>

    <div
      v-if="isSidebarOpen"
      class="fixed inset-0 bg-black/50 z-30 lg:hidden"
      @click="isSidebarOpen = false"
    />

    <main class="lg:ml-64 min-h-screen p-6 lg:p-8">
      <slot />
    </main>
  </div>
</template>
