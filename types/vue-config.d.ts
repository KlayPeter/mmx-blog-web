declare module 'vue' {
  // 解决"找不到模块'vue'"错误
  export * from '@vue/runtime-core'
  export * from '@vue/runtime-dom'
}

// 声明NuxtLink组件
declare module 'vue' {
  export interface GlobalComponents {
    NuxtLink: {
      new (): {
        $props: {
          to: string | Record<string, any>
          href?: string
          target?: string
          rel?: string
          noRel?: boolean
          activeClass?: string
          exactActiveClass?: string
          replace?: boolean
          ariaCurrentValue?: string
          external?: boolean
          custom?: boolean
        }
        $slots: {
          default: () => any
        }
      }
    }
  }
} 