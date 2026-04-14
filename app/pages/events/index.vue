<script setup lang="ts">
const { t } = useI18n()
const { upcomingEvents, pastEvents, status } = useEvents()

useHead({ title: () => `${t('events.title')} | 落地 On The Ground` })
</script>

<template>
  <div>
    <section class="relative h-48 sm:h-64 flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0">
        <img src="https://picsum.photos/seed/otg-events-banner/1920/600" alt="" class="w-full h-full object-cover">
        <div class="bg-hero-gradient absolute inset-0" />
      </div>
      <h1 class="relative text-3xl sm:text-4xl font-bold text-white">{{ t('events.title') }}</h1>
    </section>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div v-if="status === 'pending'" class="flex justify-center py-20">
        <UIcon name="i-lucide-loader-2" class="size-6 text-stone-500 animate-spin" />
      </div>

      <template v-else>
        <!-- Upcoming -->
        <section class="mb-16">
          <h2 class="text-xl sm:text-2xl font-bold text-white mb-6">{{ t('events.upcoming') }}</h2>
          <div v-if="upcomingEvents.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <EventCard v-for="event in upcomingEvents" :key="event.id" v-bind="event" />
          </div>
          <p v-else class="text-stone-500 py-8">{{ t('events.noUpcoming') }}</p>
        </section>

        <!-- Past -->
        <section>
          <h2 class="text-xl sm:text-2xl font-bold text-white mb-6">{{ t('events.past') }}</h2>
          <div v-if="pastEvents.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 opacity-80">
            <EventCard v-for="event in pastEvents" :key="event.id" v-bind="event" />
          </div>
          <p v-else class="text-stone-500 py-8">{{ t('events.noPast') }}</p>
        </section>
      </template>
    </div>
  </div>
</template>
