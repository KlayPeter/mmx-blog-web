/// <reference types="vue/macros-global" />

// 声明全局Vue类型
declare module 'vue' {
  export * from '@vue/runtime-dom'
}

// 声明Nuxt相关类型
declare module '#app' {
  interface NuxtApp {
    $api: any
  }
}

// 解决模块导入路径问题
declare module '~/*' {
  const value: any
  export default value
  export * from value
}

declare module '@/*' {
  const value: any
  export default value
  export * from value
} 