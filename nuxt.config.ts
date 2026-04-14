export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/ui',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
  ],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: '落地 On The Ground',
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@400;600;700&family=Inter:wght@300;400;500;600;700&display=swap',
        },
      ],
    },
  },

  i18n: {
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'zh-TW', language: 'zh-TW', name: '繁體中文', file: 'zh-TW.json' },
    ],
    defaultLocale: 'en',
    strategy: 'no_prefix',
  },

  runtimeConfig: {
    adminEmail: 'admin@ontheground.com',
    adminPassword: 'admin123',
    sessionSecret: 'otg-secret-key-change-in-production',
  },

  colorMode: {
    preference: 'dark',
  },

  components: [
    { path: '~/components', pathPrefix: false },
  ],
})
