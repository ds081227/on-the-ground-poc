<script setup lang="ts">
const { t } = useI18n()
const { upcomingEvents, status } = useEvents()

useHead({
  title: '落地 On The Ground',
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative h-screen flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0">
        <img
          src="https://picsum.photos/seed/otg-hero/1920/1080"
          alt=""
          class="w-full h-full object-cover"
        >
        <div class="bg-hero-gradient absolute inset-0" />
      </div>

      <div class="relative text-center px-4">
        <h1 class="font-serif text-6xl sm:text-7xl md:text-8xl font-bold text-white mb-4 tracking-wide">
          落地
        </h1>
        <p class="text-lg sm:text-xl tracking-[0.3em] uppercase text-stone-300 font-light">
          On The Ground
        </p>
        <p class="mt-6 text-stone-400 max-w-md mx-auto">
          {{ t('landing.subtitle') }}
        </p>
      </div>

      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <UIcon name="i-lucide-chevron-down" class="size-6 text-stone-500" />
      </div>
    </section>

    <!-- Featured Events -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div class="flex items-end justify-between mb-10">
        <h2 class="text-2xl sm:text-3xl font-bold text-white">
          {{ t('landing.featuredEvents') }}
        </h2>
        <NuxtLink
          to="/events"
          class="text-sm text-stone-400 hover:text-white transition-colors flex items-center gap-1"
        >
          {{ t('landing.viewAllEvents') }}
          <UIcon name="i-lucide-arrow-right" class="size-4" />
        </NuxtLink>
      </div>

      <div v-if="status === 'pending'" class="flex justify-center py-12">
        <UIcon name="i-lucide-loader-2" class="size-6 text-stone-500 animate-spin" />
      </div>

      <div v-else-if="upcomingEvents.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <EventCard
          v-for="event in upcomingEvents.slice(0, 3)"
          :key="event.id"
          v-bind="event"
        />
      </div>

      <p v-else class="text-stone-500 text-center py-12">
        {{ t('events.noUpcoming') }}
      </p>
    </section>

    <!-- CTA -->
    <section class="border-t border-stone-800/50">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 class="text-2xl sm:text-3xl font-bold text-white mb-4">
          {{ t('landing.bookOurSpace') }}
        </h2>
        <p class="text-stone-400 mb-8 max-w-lg mx-auto">
          {{ t('landing.bookOurSpaceDesc') }}
        </p>
        <NuxtLink to="/calendar">
          <UButton size="lg" variant="solid" class="px-8">
            <UIcon name="i-lucide-calendar" class="size-5" />
            {{ t('landing.viewCalendar') }}
          </UButton>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
