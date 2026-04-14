<script setup lang="ts">
const { locale, setLocale } = useI18n()

function toggleLocale() {
  setLocale(locale.value === 'en' ? 'zh-TW' : 'en')
}
</script>

<template>
  <button
    class="flex items-center gap-1.5 px-2 py-1 rounded text-sm text-stone-300 hover:text-white transition-colors"
    @click="toggleLocale"
  >
    <UIcon name="i-lucide-globe" class="size-4" />
    <span>{{ locale === 'en' ? '繁' : 'EN' }}</span>
  </button>
</template>
