declare module 'vue-router' {
  import { RouteRecordRaw } from 'vue-router'
  import { DefineComponent } from 'vue'

  export function useRouter(): {
    push: (to: string | { path: string; query?: Record<string, string> }) => Promise<void>
    replace: (to: string | { path: string; query?: Record<string, string> }) => Promise<void>
    go: (delta: number) => void
    back: () => void
    forward: () => void
    beforeEach: (guard: any) => void
    afterEach: (guard: any) => void
    getRoutes: () => RouteRecordRaw[]
    addRoute: (parentName: string, route: RouteRecordRaw) => void
    removeRoute: (name: string) => void
    hasRoute: (name: string) => boolean
    resolve: (to: string) => { href: string }
  }

  export function useRoute(): {
    path: string
    name: string | null
    params: Record<string, string | string[]>
    query: Record<string, string | string[]>
    hash: string
    fullPath: string
    matched: RouteRecordRaw[]
    meta: Record<string, any>
  }
}

declare module '#app' {
  interface PageMeta {
    title?: string
    description?: string
  }
} 