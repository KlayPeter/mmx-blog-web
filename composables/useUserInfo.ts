import { ref, onMounted } from 'vue'

export const useUserInfo = () => {
  const userInfo = ref(null)
  const isLoading = ref(true)
  const error = ref(null)

  const fetchUserInfo = async () => {
    isLoading.value = true
    error.value = null

    try {
      const response = await fetch('/user-info.json')
      if (!response.ok) {
        throw new Error('无法加载用户信息')
      }
      userInfo.value = await response.json()
    } catch (err) {
      console.error('获取用户信息失败:', err)
      error.value = err
    } finally {
      isLoading.value = false
    }
  }

  onMounted(() => {
    fetchUserInfo()
  })

  return {
    userInfo,
    isLoading,
    error,
    fetchUserInfo,
  }
}
