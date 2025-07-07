<template>
  <div class="home-page">
    <!-- 页面内容布局，移除两栏设计 -->
    <div class="page-container">
      <!-- 页面顶部搜索框 -->
      <div class="search-section">
        <div class="search-container">
          <input
            v-model="searchQuery"
            type="text"
            class="search-input"
            placeholder="搜索文章..."
            @keyup.enter="handleSearch"
          />
          <button class="search-btn" @click="handleSearch">
            <span class="icon">🔍</span>
          </button>
        </div>
      </div>

      <!-- 文章列表 -->
      <div class="articles-section">
        <h1 class="section-title" v-if="!searchQuery">最新文章</h1>
        <h1 class="section-title" v-else>搜索结果: "{{ searchQuery }}"</h1>

        <div class="articles-grid">
          <div
            v-for="article in articles"
            :key="article.id"
            class="article-card"
          >
            <NuxtLink
              :to="`/articles/${article.id}`"
              class="article-card-inner"
            >
              <div class="article-image">
                <img :src="getArticleImage(article)" :alt="article.title" />
              </div>

              <div class="article-content">
                <h2 class="article-title">{{ article.title }}</h2>

                <div class="article-meta">
                  <div class="meta-item">
                    <span class="icon">👤</span>
                    <span>{{ article.author }}</span>
                  </div>
                  <div class="meta-item">
                    <span class="icon">📅</span>
                    <span>{{ formatDate(article.date) }}</span>
                  </div>
                  <div class="meta-item">
                    <span class="icon">👁️</span>
                    <span>{{ article.readNum }}</span>
                  </div>
                </div>

                <div class="article-category">
                  <NuxtLink
                    :to="`/categories/${article.categoryId}`"
                    class="category-badge"
                    :style="{ backgroundColor: article.categoryColor }"
                  >
                    {{ article.categoryName }}
                  </NuxtLink>
                </div>

                <p class="article-excerpt">
                  {{ getArticleExcerpt(article) }}
                </p>

                <div class="article-tags" v-if="article.tagId">
                  <NuxtLink
                    v-for="tagId in parseTagIds(article.tagId)"
                    :key="tagId"
                    :to="`/tags/${tagId}`"
                    class="tag-badge"
                    :style="{ backgroundColor: getTagColor(tagId) }"
                  >
                    {{ getTagName(tagId) }}
                  </NuxtLink>
                </div>
              </div>
            </NuxtLink>
          </div>
        </div>

        <!-- 加载状态 -->
        <div class="loading-state" v-if="isLoading">
          <div class="loading-spinner"></div>
          <span>加载中...</span>
        </div>

        <!-- 无数据状态 -->
        <div class="no-data" v-if="!isLoading && articles.length === 0">
          <div class="no-data-icon">📭</div>
          <p>暂无文章</p>
        </div>

        <!-- 全部加载完毕 -->
        <div
          class="all-loaded"
          v-if="!isLoading && !hasMore && articles.length > 0"
        >
          <span>- 已经到底啦 -</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch, onBeforeUnmount } from 'vue'
import { useApi } from '~/composables/useApi'
import { useStore } from '~/composables/useStore'
import { formatDate, truncateText, parseTagIds } from '~/utils/helpers'

const { getArticles } = useApi()
const { loadTags, getTagName, getTagColor } = useStore()

// 状态变量
const articles = ref<any[]>([])
const isLoading = ref(false)
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)
const searchQuery = ref('')
let observer: IntersectionObserver | null = null

// 计算属性
const hasMore = computed(() => {
  return articles.value.length < total.value
})

// 获取文章列表
const fetchArticles = async (isReset = false) => {
  if (isLoading.value) return

  isLoading.value = true

  try {
    // 如果是重置，则重置页码
    if (isReset) {
      page.value = 1
      articles.value = []
    }

    const params: any = {
      page: page.value,
      pageSize: pageSize.value,
    }

    // 如果有搜索关键词，则添加到参数中
    if (searchQuery.value) {
      params.search = searchQuery.value
    }

    const res = await getArticles(params)

    if (res.code === 200) {
      const { list, total: totalCount } = res.data

      // 如果是重置，则替换列表，否则追加
      if (isReset) {
        articles.value = list
      } else {
        articles.value = [...articles.value, ...list]
      }

      total.value = totalCount
      page.value++
    }
  } catch (error) {
    console.error('获取文章列表失败:', error)
  } finally {
    isLoading.value = false
  }
}

// 获取标签列表
const fetchTags = async () => {
  await loadTags()
}

// 获取文章摘要
const getArticleExcerpt = (article: any) => {
  // 优先使用文章内容的纯文本作为摘要
  return truncateText(article.content || '', 120)
}

// 获取文章封面图
const getArticleImage = (article: any) => {
  if (article.imgList && article.imgList.length > 0 && article.imgList[0]) {
    // 检查图片URL是否有效
    try {
      const url = new URL(article.imgList[0])
      return article.imgList[0]
    } catch (e) {
      // URL无效，使用默认图片
      return '/article_pic.jpg'
    }
  }
  return '/article_pic.jpg'
}

// 搜索处理
const handleSearch = () => {
  fetchArticles(true)
}

// 监听搜索关键词变化
watch(searchQuery, (newVal, oldVal) => {
  if (newVal === '' && oldVal !== '') {
    fetchArticles(true)
  }
})

// 设置无限滚动
const setupInfiniteScroll = () => {
  const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1,
  }

  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && hasMore.value && !isLoading.value) {
        fetchArticles()
      }
    })
  }, options)

  // 监听页面底部元素
  const target = document.querySelector('.all-loaded, .no-data, .loading-state')
  if (target) {
    observer.observe(target)
  }
}

onMounted(async () => {
  await Promise.all([fetchArticles(), fetchTags()])
  setupInfiniteScroll()
})

// 组件卸载时清除监听
onBeforeUnmount(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
})
</script>

<style lang="scss" scoped>
.home-page {
  padding-bottom: 2rem;
}

.page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
}

.search-section {
  margin: 0 0 2rem;

  .search-container {
    display: flex;
    max-width: 600px;
    margin: 0 auto;
    position: relative;
  }

  .search-input {
    width: 100%;
    height: 50px;
    padding: 0 50px 0 20px;
    border: 2px solid var(--primary-color);
    border-radius: 25px;
    background-color: var(--card-bg);
    font-size: 1rem;
    font-family: var(--font-serif);

    &:focus {
      outline: none;
      box-shadow: 0 0 0 3px rgba(106, 90, 205, 0.2);
    }
  }

  .search-btn {
    position: absolute;
    right: 5px;
    top: 5px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: var(--primary-color);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all var(--transition-speed);

    &:hover {
      background-color: var(--secondary-color);
      transform: scale(1.05);
    }

    .icon {
      font-size: 1.2rem;
    }
  }
}

.articles-section {
  .section-title {
    margin-bottom: 2rem;
    position: relative;
    display: inline-block;
    font-size: 1.8rem;

    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -5px;
      width: 100%;
      height: 3px;
      background: linear-gradient(
        to right,
        var(--primary-color),
        var(--secondary-color)
      );
      border-radius: 3px;
    }
  }
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.article-card {
  border-radius: var(--border-radius);
  overflow: hidden;
  transition: all var(--transition-speed);
  height: 100%;

  .article-card-inner {
    display: flex;
    flex-direction: column;
    height: 100%;
    background-color: var(--card-bg);
    box-shadow: var(--card-shadow);
    border-radius: var(--border-radius);
    overflow: hidden;
    transition: transform var(--transition-speed),
      box-shadow var(--transition-speed);

    &:hover {
      transform: translateY(-10px);
      box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);

      .article-image img {
        transform: scale(1.1);
      }
    }
  }

  .article-image {
    height: 200px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
    }
  }

  .article-content {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .article-title {
    font-size: 1.4rem;
    margin-bottom: 1rem;
    line-height: 1.4;
    font-weight: 600;
    color: var(--text-color);
  }

  .article-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-bottom: 1rem;
    font-size: 0.85rem;
    color: var(--text-light);

    .meta-item {
      display: flex;
      align-items: center;

      .icon {
        margin-right: 0.3rem;
      }
    }
  }

  .article-category {
    margin-bottom: 1rem;

    .category-badge {
      display: inline-block;
      padding: 0.3rem 0.8rem;
      border-radius: 4px;
      color: white;
      font-size: 0.85rem;
      font-weight: 500;
    }
  }

  .article-excerpt {
    margin-bottom: 1.5rem;
    color: var(--text-light);
    font-size: 0.95rem;
    line-height: 1.6;
    flex: 1;
  }

  .article-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;

    .tag-badge {
      display: inline-block;
      padding: 0.2rem 0.6rem;
      border-radius: 3px;
      color: white;
      font-size: 0.8rem;
      transition: all var(--transition-speed);

      &:hover {
        opacity: 0.9;
        transform: translateY(-2px);
      }
    }
  }
}

.loading-state,
.no-data,
.all-loaded {
  margin: 3rem 0;
  text-align: center;
  padding: 1rem;
}

.loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  .loading-spinner {
    width: 20px;
    height: 20px;
    border: 2px solid var(--primary-color);
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
}

.no-data {
  .no-data-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
  }

  p {
    font-size: 1.2rem;
    color: var(--text-light);
  }
}

.all-loaded {
  color: var(--text-lighter);
  position: relative;

  span {
    display: inline-block;
    padding: 0 1rem;
    background-color: var(--background-color);
    position: relative;
    z-index: 1;
  }

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    width: 100%;
    height: 1px;
    background-color: var(--text-lighter);
    opacity: 0.3;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 768px) {
  .articles-grid {
    grid-template-columns: 1fr;
  }

  .article-card {
    .article-image {
      height: 180px;
    }

    .article-title {
      font-size: 1.3rem;
    }
  }
}
</style>
