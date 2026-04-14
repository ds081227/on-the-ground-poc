<script setup lang="ts">
import type { EventMedia } from '#shared/types'

const { locale } = useI18n()

defineProps<{
  media: EventMedia[]
}>()

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/)
  return match?.[1] ?? null
}

function getCaption(item: EventMedia): string {
  const caption = locale.value === 'zh-TW' ? item.captionZh : item.captionEn
  return caption ?? ''
}
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <template v-for="item in media" :key="item.id">
      <div
        v-if="item.type === 'image'"
        class="group relative rounded-lg overflow-hidden bg-stone-800"
      >
        <img
          :src="item.url"
          :alt="getCaption(item)"
          class="w-full aspect-[4/3] object-cover"
          loading="lazy"
        >
        <p v-if="getCaption(item)" class="absolute bottom-0 left-0 right-0 p-3 text-xs text-stone-300 bg-gradient-to-t from-black/60 to-transparent">
          {{ getCaption(item) }}
        </p>
      </div>

      <div
        v-else-if="item.type === 'youtube' && getYouTubeId(item.url)"
        class="rounded-lg overflow-hidden bg-stone-800"
      >
        <div class="relative aspect-video">
          <iframe
            :src="`https://www.youtube.com/embed/${getYouTubeId(item.url)}`"
            class="absolute inset-0 w-full h-full"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          />
        </div>
        <p v-if="getCaption(item)" class="p-3 text-xs text-stone-400">
          {{ getCaption(item) }}
        </p>
      </div>

      <div
        v-else-if="item.type === 'instagram'"
        class="rounded-lg overflow-hidden bg-stone-800"
      >
        <a
          :href="item.url"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-center aspect-[4/3] text-stone-400 hover:text-white transition-colors"
        >
          <div class="text-center">
            <UIcon name="i-simple-icons-instagram" class="size-8 mb-2" />
            <p class="text-sm">View on Instagram</p>
          </div>
        </a>
      </div>
    </template>
  </div>
</template>
