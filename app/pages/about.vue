<script setup lang="ts">
const { t } = useI18n()

useHead({ title: () => `${t('about.title')} | 落地 On The Ground` })

const offerings = computed(() => [
  { icon: 'i-lucide-image', title: t('about.exhibitions'), desc: t('about.exhibitionsDesc') },
  { icon: 'i-lucide-wrench', title: t('about.workshops'), desc: t('about.workshopsDesc') },
  { icon: 'i-lucide-party-popper', title: t('about.privateEvents'), desc: t('about.privateEventsDesc') },
  { icon: 'i-lucide-store', title: t('about.popups'), desc: t('about.popupsDesc') },
])
</script>

<template>
  <div>
    <!-- Hero banner -->
    <section class="relative h-64 sm:h-80 flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0">
        <img
          src="https://picsum.photos/seed/otg-about/1920/600"
          alt=""
          class="w-full h-full object-cover"
        >
        <div class="bg-hero-gradient absolute inset-0" />
      </div>
      <div class="relative text-center">
        <h1 class="text-3xl sm:text-4xl font-bold text-white">{{ t('about.title') }}</h1>
      </div>
    </section>

    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <!-- Story -->
      <section>
        <h2 class="text-xl font-semibold text-white mb-4">{{ t('about.storyTitle') }}</h2>
        <p class="text-stone-300 leading-relaxed whitespace-pre-line">{{ t('about.story') }}</p>
      </section>

      <!-- What We Offer -->
      <section>
        <h2 class="text-xl font-semibold text-white mb-6">{{ t('about.whatWeOffer') }}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div
            v-for="item in offerings"
            :key="item.title"
            class="p-6 rounded-lg bg-stone-900 border border-stone-800/50"
          >
            <UIcon :name="item.icon" class="size-6 text-stone-400 mb-3" />
            <h3 class="font-semibold text-white mb-2">{{ item.title }}</h3>
            <p class="text-sm text-stone-400 leading-relaxed">{{ item.desc }}</p>
          </div>
        </div>
      </section>

      <!-- Studio Photos -->
      <section>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <img
            v-for="i in 3"
            :key="i"
            :src="`https://picsum.photos/seed/otg-studio-${i}/600/400`"
            :alt="`Studio photo ${i}`"
            class="w-full aspect-[3/2] object-cover rounded-lg"
          >
        </div>
      </section>

      <!-- Location & Contact -->
      <section class="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <h2 class="text-xl font-semibold text-white mb-4">{{ t('about.locationTitle') }}</h2>
          <div class="space-y-3 text-sm text-stone-400">
            <p class="flex items-start gap-2">
              <UIcon name="i-lucide-map-pin" class="size-4 shrink-0 mt-0.5" />
              {{ t('about.address') }}
            </p>
            <p class="flex items-start gap-2">
              <UIcon name="i-lucide-clock" class="size-4 shrink-0 mt-0.5" />
              {{ t('about.openingHours') }}
            </p>
          </div>
        </div>
        <div>
          <h2 class="text-xl font-semibold text-white mb-4">{{ t('about.contactTitle') }}</h2>
          <div class="space-y-3 text-sm text-stone-400">
            <p class="flex items-center gap-2">
              <UIcon name="i-lucide-mail" class="size-4 shrink-0" />
              <a href="mailto:info@ontheground.com" class="hover:text-white transition-colors">info@ontheground.com</a>
            </p>
            <p class="flex items-center gap-2">
              <UIcon name="i-simple-icons-whatsapp" class="size-4 shrink-0" />
              <a href="https://wa.me/85291234567" target="_blank" class="hover:text-white transition-colors">+852 9123 4567</a>
            </p>
            <p class="flex items-center gap-2">
              <UIcon name="i-simple-icons-instagram" class="size-4 shrink-0" />
              <a href="https://www.instagram.com/" target="_blank" class="hover:text-white transition-colors">@ontheground.hk</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
