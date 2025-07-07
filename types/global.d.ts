// 解决VSCode Vue语言服务的类型问题
// 明确声明为全局命名空间
declare global {
  namespace __VLS {
    interface __VLS_intrinsicElements {
      div: any
      h1: any
      h2: any
      h3: any
      p: any
      a: any
      img: any
      span: any
    }

    const __VLS_functionalComponentArgsRest: any
    const __VLS_pickFunctionalComponentCtx: any
    const __VLS_elementAsFunctionalComponent: any
    const __VLS_FunctionalComponentProps: any
    const __VLS_PickNotAny: any
  }
}

// 确保这个文件被视为一个模块
export {}
