// 在此定义关于页的接口
export interface AboutPage {
  title?: string
  subtitle?: string
  updateTime?: string
  content?: string
  authorInfo?: {
    name: string
    avatar?: string
    bio?: string
    social?: Array<{
      name: string
      url: string
      icon: string
    }>
  }
  sections?: Array<{
    title: string
    content: string
  }>
}

// 文章接口
export interface Article {
  id: number | string
  title: string
  author: string
  date: string
  readNum: number
  likes?: number
  categoryId?: number | string
  categoryName?: string
  categoryColor?: string
  tagId?: string
  imgList?: string[]
  htmlContent: string
}

// 评论接口
export interface Comment {
  id: number | string
  froms: string
  email?: string
  content: string
  date: string
  avatar?: string
  articleId: number | string
  parentId?: number | string | null
  toId?: number | string | null
  tos?: string
}

// API响应接口
export interface ApiResponse<T> {
  code: number
  data: T
  message?: string
}
