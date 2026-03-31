// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: false },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@vueuse/nuxt',
  ],

  runtimeConfig: {
    // Server-only secrets (never exposed to client)
    stripeSecretKey: process.env.STRIPE_SECRET_KEY ?? '',
    // Public runtime config (exposed to client)
    public: {
      stripePublishableKey: process.env.STRIPE_PUBLISHABLE_KEY ?? '',
      siteUrl: process.env.SITE_URL ?? 'http://localhost:3000',
    },
  },

  app: {
    head: {
      title: 'GreenHaven — Premium Houseplants & Botanicals',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'We are your online houseplant destination. We offer a wide range of houseplants and accessories shipped directly from our greenhouse to yours.',
        },
        { name: 'theme-color', content: '#0f2f2f' },
        // Open Graph
        { property: 'og:title', content: 'GreenHaven — Premium Houseplants & Botanicals' },
        {
          property: 'og:description',
          content: 'Premium houseplants delivered to your door.',
        },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com',
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap',
        },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  typescript: {
    strict: true,
    shim: false,
  },

  nitro: {
    preset: 'node-server',
  },

  compatibilityDate: '2024-01-01',
})
