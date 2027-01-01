
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',

  devtools: {
    enabled: false
  },

  ssr: true,
  debug: false,

  srcDir: 'src',

  modules: [
    'nuxtjs-naive-ui',
    '@pinia/nuxt',
    '@pinia-plugin-persistedstate/nuxt'
  ],

  css: ['~/assets/css/main.css'],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {}
    }
  },

  build: {
    transpile: ['naive-ui', 'vueuc']
  },

  app: {
    head: {
      title: 'Quantum Systems Web3',
      titleTemplate: '%s',

      htmlAttrs: {
        lang: 'en'
      },

      meta: [
        {
          name: 'description',
          content:
            'Quantum Systems Web3 official website. Discover our digital platform, blockchain technology and available services.'
        },
        {
          name: 'robots',
          content: 'index, follow'
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1'
        },
        {
          property: 'og:site_name',
          content: 'Quantum Systems Web3'
        },
        {
          property: 'og:type',
          content: 'website'
        },
        {
          name: 'twitter:card',
          content: 'summary_large_image'
        }
      ],

      link: [
        {
          rel: 'icon',
          type: 'image/png',
          href: '/q.png'
        }
      ]
    }
  },

  runtimeConfig: {
    public: {
      // Public runtime configuration
    }
  }
})

  