// 为.vue文件提供类型声明
declare module '*.vue' {
  import { defineComponent } from 'vue'
  const component: ReturnType<typeof defineComponent>
  export default component
}

// 声明全局Vue类型
declare module 'vue' {
  import { DefineComponent } from 'vue'

  // 扩展全局组件类型
  global {
    interface ComponentCustomProperties {
      // 在此处添加全局属性
    }
  }
}
