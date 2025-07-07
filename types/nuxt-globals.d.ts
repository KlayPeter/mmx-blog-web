// Nuxt 3全局函数类型定义
interface NuxtConfigObject {
  app?: any
  css?: string[]
  modules?: string[]
  plugins?: any[]
  components?: boolean | any
  buildModules?: string[]
  build?: any
  runtimeConfig?: any
  vite?: any
  devtools?: { enabled?: boolean }
  compatibilityDate?: string
  [key: string]: any
}

interface RuntimeConfig {
  public: {
    apiBase: string
    [key: string]: any
  }
  [key: string]: any
}

declare global {
  const defineNuxtConfig: (config: NuxtConfigObject) => NuxtConfigObject
  const useRuntimeConfig: () => RuntimeConfig
}
