<script setup lang="ts">
const { t } = useI18n()

useHead({ title: () => `${t('calendar.title')} | 落地 On The Ground` })
</script>

<template>
  <div>
    <section class="relative h-48 sm:h-64 flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0">
        <img src="https://picsum.photos/seed/otg-calendar-banner/1920/600" alt="" class="w-full h-full object-cover">
        <div class="bg-hero-gradient absolute inset-0" />
      </div>
      <div class="relative text-center">
        <h1 class="text-3xl sm:text-4xl font-bold text-white">{{ t('calendar.title') }}</h1>
        <p class="mt-2 text-stone-400 max-w-lg mx-auto text-sm sm:text-base">
          {{ t('calendar.subtitle') }}
        </p>
      </div>
    </section>

    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <BookingCalendar />

      <!-- CTA -->
      <div class="mt-12 p-6 sm:p-8 rounded-lg bg-stone-900 border border-stone-800/50 text-center">
        <h3 class="text-lg font-semibold text-white mb-2">{{ t('calendar.inquiryTitle') }}</h3>
        <p class="text-sm text-stone-400 mb-6 max-w-md mx-auto">{{ t('calendar.inquiryDesc') }}</p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="https://wa.me/85291234567" target="_blank">
            <UButton size="lg" variant="solid" class="w-full sm:w-auto">
              <UIcon name="i-simple-icons-whatsapp" class="size-5" />
              {{ t('calendar.whatsapp') }}
            </UButton>
          </a>
          <a href="mailto:info@ontheground.com">
            <UButton size="lg" variant="outline" class="w-full sm:w-auto">
              <UIcon name="i-lucide-mail" class="size-5" />
              {{ t('calendar.email') }}
            </UButton>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
