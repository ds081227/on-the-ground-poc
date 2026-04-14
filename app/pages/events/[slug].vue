<script setup lang="ts">
import { formatDate } from '#shared/utils/date'

const { t, locale } = useI18n()
const route = useRoute()
const slug = computed(() => route.params.slug as string)
const { data: event, status } = useEvent(slug)

const title = computed(() => {
  if (!event.value) return ''
  return locale.value === 'zh-TW' ? event.value.titleZh : event.value.titleEn
})

const description = computed(() => {
  if (!event.value) return ''
  return locale.value === 'zh-TW' ? event.value.descriptionZh : event.value.descriptionEn
})

useHead({ title: () => `${title.value} | 落地 On The Ground` })
</script>

<template>
  <div>
    <div v-if="status === 'pending'" class="flex justify-center py-40">
      <UIcon name="i-lucide-loader-2" class="size-6 text-stone-500 animate-spin" />
    </div>

    <template v-else-if="event">
      <!-- Cover -->
      <section class="relative h-72 sm:h-96 overflow-hidden">
        <img
          :src="event.coverImage"
          :alt="title"
          class="w-full h-full object-cover"
        >
        <div class="bg-hero-gradient absolute inset-0" />
        <div class="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div class="max-w-4xl mx-auto">
            <UBadge v-if="event.status === 'upcoming'" color="primary" variant="solid" class="mb-3">
              {{ locale === 'zh-TW' ? '即將舉行' : 'Upcoming' }}
            </UBadge>
            <h1 class="text-3xl sm:text-4xl font-bold text-white">{{ title }}</h1>
          </div>
        </div>
      </section>

      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <!-- Back link -->
        <NuxtLink
          to="/events"
          class="inline-flex items-center gap-1 text-sm text-stone-400 hover:text-white transition-colors"
        >
          <UIcon name="i-lucide-arrow-left" class="size-4" />
          {{ t('events.backToEvents') }}
        </NuxtLink>

        <!-- Info -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div class="sm:col-span-2">
            <p class="text-stone-300 leading-relaxed whitespace-pre-line">{{ description }}</p>
          </div>
          <div class="space-y-4 text-sm">
            <div>
              <p class="text-stone-500 uppercase tracking-wider text-xs mb-1">{{ t('events.date') }}</p>
              <p class="text-white">{{ formatDate(event.date, locale) }}</p>
            </div>
            <div>
              <p class="text-stone-500 uppercase tracking-wider text-xs mb-1">{{ t('events.time') }}</p>
              <p class="text-white">{{ event.timeStart }} – {{ event.timeEnd }}</p>
            </div>
            <div v-if="event.participants.length">
              <p class="text-stone-500 uppercase tracking-wider text-xs mb-2">{{ t('events.participants') }}</p>
              <ul class="space-y-1">
                <li v-for="p in event.participants" :key="p.id" class="text-stone-300">
                  {{ p.name }}
                  <span v-if="p.role" class="text-stone-500 text-xs ml-1">({{ p.role }})</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Media Gallery -->
        <section v-if="event.media.length">
          <h2 class="text-lg font-semibold text-white mb-4">{{ t('events.media') }}</h2>
          <EventMediaGallery :media="event.media" />
        </section>
      </div>
    </template>

    <div v-else class="flex flex-col items-center justify-center py-40 text-stone-500">
      <p>Event not found</p>
      <NuxtLink to="/events" class="mt-4 text-sm text-stone-400 hover:text-white">
        {{ t('events.backToEvents') }}
      </NuxtLink>
    </div>
  </div>
</template>
