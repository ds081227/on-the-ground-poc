<script setup lang="ts">
import { formatDateShort } from '#shared/utils/date'

const { locale } = useI18n()

const props = defineProps<{
  slug: string
  titleEn: string
  titleZh: string
  date: string
  timeStart: string
  timeEnd: string
  coverImage: string
  status: string
}>()

const title = computed(() => locale.value === 'zh-TW' ? props.titleZh : props.titleEn)
</script>

<template>
  <NuxtLink
    :to="`/events/${slug}`"
    class="group block rounded-lg overflow-hidden bg-stone-900 border border-stone-800/50 hover:border-stone-700 transition-all duration-300"
  >
    <div class="relative aspect-[4/3] overflow-hidden">
      <img
        :src="coverImage"
        :alt="title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      >
      <div class="bg-card-overlay absolute inset-0" />
      <div class="absolute bottom-0 left-0 right-0 p-4">
        <p class="text-xs font-medium text-stone-400 tracking-wider uppercase">
          {{ formatDateShort(date) }}
        </p>
        <h3 class="mt-1 text-lg font-semibold text-white line-clamp-2">
          {{ title }}
        </h3>
        <p class="mt-1 text-sm text-stone-400">
          {{ timeStart }} – {{ timeEnd }}
        </p>
      </div>
      <UBadge
        v-if="status === 'upcoming'"
        color="primary"
        variant="solid"
        class="absolute top-3 right-3"
      >
        {{ status === 'upcoming' ? (locale === 'zh-TW' ? '即將舉行' : 'Upcoming') : '' }}
      </UBadge>
    </div>
  </NuxtLink>
</template>
