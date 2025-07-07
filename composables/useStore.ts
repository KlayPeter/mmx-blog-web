import { ref, reactive } from 'vue'
import { useApi } from './useApi'

// 定义单例store
const tagsState = ref<any[]>([])
const categoriesState = ref<any[]>([])
const tagsLoaded = ref(false)
const categoriesLoaded = ref(false)

export function useStore() {
  const { getTags, getCategories } = useApi()

  // 加载标签
  const loadTags = async () => {
    if (tagsLoaded.value) return tagsState.value
    
    try {
      const res = await getTags()
      if (res.code === 200) {
        tagsState.value = res.data
        tagsLoaded.value = true
      }
    } catch (error) {
      console.error('加载标签失败:', error)
    }
    
    return tagsState.value
  }

  // 加载分类
  const loadCategories = async () => {
    if (categoriesLoaded.value) return categoriesState.value
    
    try {
      const res = await getCategories()
      if (res.code === 200) {
        categoriesState.value = res.data
        categoriesLoaded.value = true
      }
    } catch (error) {
      console.error('加载分类失败:', error)
    }
    
    return categoriesState.value
  }

  // 根据ID获取标签
  const getTagById = (id: number) => {
    return tagsState.value.find(tag => tag.id === id)
  }

  // 根据ID获取标签名称
  const getTagName = (id: number) => {
    const tag = getTagById(id)
    return tag ? tag.name : ''
  }

  // 根据ID获取标签颜色
  const getTagColor = (id: number) => {
    const tag = getTagById(id)
    return tag && tag.color ? tag.color : '#f0f0f0'
  }

  // 根据ID获取分类
  const getCategoryById = (id: number) => {
    return categoriesState.value.find(category => category.id === id)
  }

  return {
    tags: tagsState,
    categories: categoriesState,
    loadTags,
    loadCategories,
    getTagById,
    getTagName,
    getTagColor,
    getCategoryById,
    tagsLoaded,
    categoriesLoaded
  }
} 