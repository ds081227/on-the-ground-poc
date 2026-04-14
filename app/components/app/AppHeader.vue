<script setup lang="ts">
const { t } = useI18n()

const navItems = [
  { to: '/', label: 'nav.home' },
  { to: '/about', label: 'nav.about' },
  { to: '/events', label: 'nav.events' },
  { to: '/calendar', label: 'nav.calendar' },
  { to: '/faq', label: 'nav.faq' },
]

const isMenuOpen = ref(false)
const route = useRoute()

watch(() => route.path, () => {
  isMenuOpen.value = false
})
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-stone-950/80 backdrop-blur-md border-b border-stone-800/50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <NuxtLink to="/" class="shrink-0">
          <AppLogo />
        </NuxtLink>

        <nav class="hidden md:flex items-center gap-1">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="px-3 py-2 text-sm text-stone-300 hover:text-white transition-colors rounded-md"
            active-class="!text-white bg-stone-800/50"
          >
            {{ t(item.label) }}
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            class="md:hidden p-2 text-stone-300 hover:text-white transition-colors"
            @click="isMenuOpen = !isMenuOpen"
          >
            <UIcon :name="isMenuOpen ? 'i-lucide-x' : 'i-lucide-menu'" class="size-5" />
          </button>
        </div>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="isMenuOpen" class="md:hidden bg-stone-950/95 backdrop-blur-md border-b border-stone-800/50">
        <nav class="flex flex-col px-4 py-4 gap-1">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="px-4 py-3 text-stone-300 hover:text-white hover:bg-stone-800/50 rounded-md transition-colors"
            active-class="!text-white bg-stone-800/50"
          >
            {{ t(item.label) }}
          </NuxtLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>
