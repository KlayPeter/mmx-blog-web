import axios from 'axios'

export const useApi = () => {
  // 使用运行时配置
  // @ts-ignore
  const config = useRuntimeConfig?.() ?? { public: { apiBase: '/api' } }
  const baseURL = config.public.apiBase

  const api = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
  })

  // 获取网站信息
  const getWebsiteInfo = async () => {
    try {
      const response = await api.post('/website/getWebsiteInfo', {})
      return response.data
    } catch (error) {
      console.error('获取网站信息失败:', error)
      return { code: 500, msg: '获取网站信息失败', data: null }
    }
  }

  // 获取文章列表
  const getArticles = async (params: any = { page: 1, pageSize: 10 }) => {
    try {
      const response = await api.post('/articles/getArticleAllContent', params)
      return response.data
    } catch (error) {
      console.error('获取文章列表失败:', error)
      return {
        code: 500,
        msg: '获取文章列表失败',
        data: { list: [], total: 0 },
      }
    }
  }

  // 获取文章详情
  const getArticleById = async (id: string | number) => {
    try {
      const response = await api.post('/articles/getArticleById', { id })
      return response.data
    } catch (error) {
      console.error('获取文章详情失败:', error)
      return {
        code: 500,
        msg: '获取文章详情失败',
        data: null,
      }
    }
  }

  // 获取分类列表
  const getCategories = async () => {
    try {
      const response = await api.post('/categories/getCategories', {})
      return response.data
    } catch (error) {
      console.error('获取分类列表失败:', error)
      return { code: 500, msg: '获取分类列表失败', data: [] }
    }
  }

  // 获取标签列表
  const getTags = async () => {
    try {
      const response = await api.post('/tags/getTags', {})
      return response.data
    } catch (error) {
      console.error('获取标签列表失败:', error)
      return { code: 500, msg: '获取标签列表失败', data: [] }
    }
  }

  // 获取关于页面内容
  const getAbout = async () => {
    try {
      const response = await api.post('/about/getAbout', {})
      return response.data
    } catch (error) {
      console.error('获取关于页面内容失败:', error)
      return { code: 500, msg: '获取关于页面内容失败', data: null }
    }
  }

  // 提交评论
  const submitComment = async (comment: any) => {
    try {
      const response = await api.post('/comment/submitComment', comment)
      return response.data
    } catch (error) {
      console.error('提交评论失败:', error)
      return { code: 500, msg: '提交评论失败', data: null }
    }
  }

  // 获取评论列表
  const getComments = async (params: any = {}) => {
    try {
      const response = await api.post('/comment/getAllComment', params)
      return response.data
    } catch (error) {
      console.error('获取评论列表失败:', error)
      return { code: 500, msg: '获取评论列表失败', data: [] }
    }
  }

  // 获取友链列表
  const getFriendLinks = async (params: any = {}) => {
    try {
      const response = await api.post('/friendLink/list', params)
      return response.data
    } catch (error) {
      console.error('获取友链列表失败:', error)
      return { code: 500, msg: '获取友链列表失败', data: [] }
    }
  }

  // 获取友链详情
  const getFriendLinkDetail = async (id: number) => {
    try {
      const response = await api.post('/friendLink/detail', { id })
      return response.data
    } catch (error) {
      console.error('获取友链详情失败:', error)
      return { code: 500, msg: '获取友链详情失败', data: null }
    }
  }

  return {
    getWebsiteInfo,
    getArticles,
    getArticleById,
    getCategories,
    getTags,
    getAbout,
    submitComment,
    getComments,
    getFriendLinks,
    getFriendLinkDetail,
  }
}
