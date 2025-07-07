// https://nuxt.com/docs/api/configuration/nuxt-config
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  css: ['~/assets/css/main.scss'],
  modules: ['@nuxt/icon'],
  app: {
    head: {
      title: 'MMX博客',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: '一个富有艺术感的个人博客',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@300;400;500;600;700&display=swap',
        },
      ],
    },
  },
  runtimeConfig: {
    // 暴露给客户端的公共密钥，访问地址
    public: {
      apiBase:
        process.env.NUXT_PUBLIC_API_BASE || 'http://82.156.103.216:4000/api',
    },
  },
  // 暂时注释掉所有插件，确保网站能正常加载
  // plugins: [
  //   '~/plugins/mouse-effects.client.js',
  //   '~/plugins/particle-background.client.js',
  //   '~/plugins/animation-on-scroll.client.js',
  //   '~/plugins/easter-egg.client.js'
  // ]
})
