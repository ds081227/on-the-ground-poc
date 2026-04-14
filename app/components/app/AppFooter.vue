<script setup lang="ts">
const { t } = useI18n()

const currentYear = new Date().getFullYear()

const navLinks = [
  { to: '/', label: 'nav.home' },
  { to: '/about', label: 'nav.about' },
  { to: '/events', label: 'nav.events' },
  { to: '/calendar', label: 'nav.calendar' },
  { to: '/faq', label: 'nav.faq' },
]

const socialLinks = [
  { href: 'https://www.instagram.com/', icon: 'i-simple-icons-instagram', label: 'Instagram' },
  { href: 'https://www.facebook.com/', icon: 'i-simple-icons-facebook', label: 'Facebook' },
]
</script>

<template>
  <footer class="bg-stone-950 border-t border-stone-800/50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div class="md:col-span-1">
          <AppLogo size="md" />
          <p class="mt-4 text-sm text-stone-400 leading-relaxed">
            {{ t('footer.tagline') }}
          </p>
        </div>

        <div>
          <h3 class="text-sm font-semibold text-stone-200 uppercase tracking-wider mb-4">
            {{ t('footer.navigation') }}
          </h3>
          <ul class="space-y-2">
            <li v-for="link in navLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="text-sm text-stone-400 hover:text-white transition-colors"
              >
                {{ t(link.label) }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-semibold text-stone-200 uppercase tracking-wider mb-4">
            {{ t('footer.contact') }}
          </h3>
          <ul class="space-y-2 text-sm text-stone-400">
            <li class="flex items-center gap-2">
              <UIcon name="i-lucide-mail" class="size-4 shrink-0" />
              <a href="mailto:info@ontheground.com" class="hover:text-white transition-colors">
                info@ontheground.com
              </a>
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-simple-icons-whatsapp" class="size-4 shrink-0" />
              <a href="https://wa.me/85291234567" target="_blank" class="hover:text-white transition-colors">
                +852 9123 4567
              </a>
            </li>
            <li class="flex items-start gap-2">
              <UIcon name="i-lucide-map-pin" class="size-4 shrink-0 mt-0.5" />
              <span>{{ t('about.address') }}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-semibold text-stone-200 uppercase tracking-wider mb-4">
            {{ t('footer.followUs') }}
          </h3>
          <div class="flex gap-3">
            <a
              v-for="social in socialLinks"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="p-2 rounded-md bg-stone-800/50 text-stone-400 hover:text-white hover:bg-stone-700/50 transition-colors"
              :aria-label="social.label"
            >
              <UIcon :name="social.icon" class="size-5" />
            </a>
          </div>
        </div>
      </div>

      <div class="mt-12 pt-8 border-t border-stone-800/50 text-center">
        <p class="text-sm text-stone-500">
          {{ t('footer.rights', { year: currentYear }) }}
        </p>
      </div>
    </div>
  </footer>
</template>
