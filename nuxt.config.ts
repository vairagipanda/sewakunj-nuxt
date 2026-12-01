export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],

  ssr: true,
  nitro: {
    preset: 'static',
    prerender: {
      routes: ['/', '/rooms', '/gallery', '/contact', '/admin', '/sitemap.xml', '/robots.txt'],
    },
  },

  runtimeConfig: {
    public: {
      scriptUrl:
        'https://script.google.com/macros/s/AKfycbw18Eo6gFWkqHm4413TTbAjBSotnLwaG-3iNfq0vcD_ZgwQKOwn7qx2zVa-4aF8_T0Z/exec',
      siteUrl: 'https://sewakunj.netlify.app',
      whatsappNumber: '919051441326',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      titleTemplate: '%s | Sewakunj Eco Stay',
      link: [
        { rel: 'icon', type: 'image/png', href: 'https://i.ibb.co/5gpdRf88/lg.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
        },
      ],
    },
  },

  css: ['~/assets/css/main.css'],
})
