/**
 * 格式化日期
 * @param dateString 日期字符串
 * @returns 格式化后的日期字符串，如：2023年10月15日
 */
export const formatDate = (dateString: string): string => {
  if (!dateString) return ''

  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()

  return `${year}年${month}月${day}日`
}

/**
 * 格式化日期时间
 * @param dateString 日期字符串
 * @returns 格式化后的日期时间字符串，如：2023年10月15日 08:30
 */
export const formatDateTime = (dateString: string): string => {
  if (!dateString) return ''

  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')

  return `${year}年${month}月${day}日 ${hours}:${minutes}`
}

/**
 * 截取文本
 * @param text 文本内容
 * @param length 截取长度
 * @returns 截取后的文本，如超出长度会在末尾添加"..."
 */
export const truncateText = (text: string, length: number = 100): string => {
  if (!text) return ''

  if (text.length <= length) return text

  return text.substring(0, length) + '...'
}

/**
 * 获取默认图片
 * 当图片列表为空时返回默认图片
 */
export const getDefaultImage = (
  imgList: string[] | null | undefined
): string => {
  if (!imgList || !imgList.length) {
    return '/images/default-cover.jpg'
  }

  return imgList[0]
}

/**
 * 将数字转换为带k的格式
 * 例如：1500 -> 1.5k
 */
export const formatNumber = (num: number): string => {
  if (num < 1000) return num.toString()

  return (num / 1000).toFixed(1) + 'k'
}

/**
 * 解析分类ID字符串为数组
 */
export const parseCategoryId = (categoryId: number | string): number => {
  if (typeof categoryId === 'number') return categoryId
  return parseInt(categoryId)
}

/**
 * 解析标签ID字符串为数组
 */
export const parseTagIds = (tagIds: string): number[] => {
  if (!tagIds) return []

  return tagIds
    .split(',')
    .map((id) => parseInt(id.trim()))
    .filter((id) => !isNaN(id))
}

/**
 * 从HTML内容中移除HTML标签
 */
export const stripHtml = (html: string): string => {
  if (!html) return ''

  return html.replace(/<[^>]*>/g, '')
}

/**
 * 从HTML内容中提取第一张图片URL
 */
export const extractFirstImageFromHtml = (html: string): string | null => {
  if (!html) return null

  const imgReg = /<img.*?src="(.*?)".*?>/
  const match = html.match(imgReg)

  return match ? match[1] : null
}

/**
 * 获取随机渐变背景
 */
export const getRandomGradient = (): string => {
  const gradients = [
    'linear-gradient(135deg, #6a5acd 10%, #8a2be2 100%)',
    'linear-gradient(135deg, #3494e6 10%, #ec6ead 100%)',
    'linear-gradient(135deg, #11998e 10%, #38ef7d 100%)',
    'linear-gradient(135deg, #f857a6 10%, #ff5858 100%)',
    'linear-gradient(135deg, #fc5c7d 10%, #6a82fb 100%)',
    'linear-gradient(135deg, #c471f5 10%, #fa71cd 100%)',
    'linear-gradient(135deg, #43cea2 10%, #185a9d 100%)',
    'linear-gradient(135deg, #ba5370 10%, #f4e2d8 100%)',
  ]

  return gradients[Math.floor(Math.random() * gradients.length)]
}
