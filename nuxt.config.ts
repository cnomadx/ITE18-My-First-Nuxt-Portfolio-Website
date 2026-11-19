import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-17',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Eric Ranch — Personal Profile',
      meta: [{ name: 'description', content: 'Meet Eric Ranch: a curious student, aspiring web developer, and creative thinker. An editable example profile built with Nuxt and Tailwind CSS.' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }]
    }
  },
  nitro: { prerender: { routes: ['/', '/profile'] } }
})
