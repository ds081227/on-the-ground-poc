<script setup lang="ts">
import type { FaqItem } from '#shared/types'

const { t, locale } = useI18n()
const { data: faqItems } = await useFetch<FaqItem[]>('/api/faq')

useHead({ title: () => `${t('faq.title')} | 落地 On The Ground` })

const accordionItems = computed(() =>
  (faqItems.value ?? []).map(item => ({
    label: locale.value === 'zh-TW' ? item.questionZh : item.questionEn,
    content: locale.value === 'zh-TW' ? item.answerZh : item.answerEn,
  })),
)
</script>

<template>
  <div>
    <section class="relative h-48 sm:h-64 flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0">
        <img src="https://picsum.photos/seed/otg-faq-banner/1920/600" alt="" class="w-full h-full object-cover">
        <div class="bg-hero-gradient absolute inset-0" />
      </div>
      <div class="relative text-center">
        <h1 class="text-3xl sm:text-4xl font-bold text-white">{{ t('faq.title') }}</h1>
        <p class="mt-2 text-stone-400 max-w-lg mx-auto text-sm sm:text-base">{{ t('faq.subtitle') }}</p>
      </div>
    </section>

    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <UAccordion :items="accordionItems" class="space-y-2" />
    </div>
  </div>
</template>
