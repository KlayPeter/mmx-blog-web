declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

// 为VSCode的Vue Language Service提供全局类型
declare global {
  namespace __VLS {
    interface GlobalComponents {
      [key: string]: DefineComponent<{}, {}, any>
    }

    interface __VLS_intrinsicElements {
      [key: string]: any
    }

    // 为其他VLS相关错误提供全局定义
    const __VLS_functionalComponentArgsRest: any
    const __VLS_pickFunctionalComponentCtx: any
    const __VLS_elementAsFunctionalComponent: any
    const __VLS_FunctionalComponentProps: any
    const __VLS_PickNotAny: any

    // 添加其他可能需要的VLS类型
    function __VLS_normalizeSlot(slotName: string, scope: any): any
    function __VLS_withScope(scope: any, fn: Function): any
    function __VLS_componentProps<T>(component: T): any
    function __VLS_templateComponents<T>(components: T): any
    interface __VLS_IntrinsicElementAttributes {
      [key: string]: any
    }
  }
}

// 为Nuxt提供类型支持
declare module '#app' {
  interface PageMeta {
    title?: string
    description?: string
  }
}
