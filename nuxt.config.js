export default defineNuxtConfig({
  srcDir: '.',
  serverDir: './server',
  compatibilityDate: '2026-12-02',
  devtools: { enabled: false },
  telemetry: false,
  app: {
    head: {
      title: 'mt-app',
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    }
  },
  css: ['element-plus/dist/index.css', '@/assets/css/main.css'],
  nitro: {
    prerender: {
      ignore: [/^\/(?:my|app|center|site|userCenter|coop|wap|kai)$/]
    }
  }
})
