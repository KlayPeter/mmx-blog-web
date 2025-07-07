<template>
  <div class="category-detail">
    <div
      v-if="category"
      class="category-header"
      :style="{ backgroundColor: category.color }"
    >
      <div class="category-info">
        <h1 class="category-name">{{ category.name }}</h1>
        <div class="category-meta">
          <div class="category-count">{{ category.num }}篇文章</div>
          <div class="category-date">
            创建于 {{ formatDate(category.date) }}
          </div>
        </div>
      </div>
    </div>

    <h2 class="articles-title">文章列表</h2>

    <div class="articles-list" v-if="articles.length > 0">
      <div v-for="article in articles" :key="article.id" class="article-card">
        <NuxtLink :to="`/articles/${article.id}`" class="article-card-inner">
          <div class="article-image">
            <img :src="getArticleImage(article)" :alt="article.title" />
          </div>

          <div class="article-content">
            <h3 class="article-title">{{ article.title }}</h3>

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

            <p class="article-excerpt">
              {{ getArticleExcerpt(article) }}
            </p>

            <div class="article-tags" v-if="article.tagId">
              <NuxtLink
                v-for="tagId in parseTagIds(article.tagId)"
                :key="tagId"
                :to="`/tags/${tagId}`"
                class="tag-badge"
              >
                {{ getTagName(tagId) }}
              </NuxtLink>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>

    <div class="no-articles" v-else-if="!isLoading">
      <div class="no-data-icon">📝</div>
      <p>该分类下暂无文章</p>
      <NuxtLink to="/categories" class="back-btn">返回分类列表</NuxtLink>
    </div>

    <div class="loading-state" v-if="isLoading">
      <div class="loading-spinner"></div>
      <span>加载中...</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useApi } from '~/composables/useApi'
import { formatDate, truncateText, parseTagIds } from '~/utils/helpers'

const route = useRoute()
const categoryId = computed(() => route.params.id as string)

const { getArticles, getCategories, getTags } = useApi()

// 状态变量
const articles = ref([])
const category = ref(null)
const tags = ref([])
const isLoading = ref(true)

// 获取分类详情和文章列表
const fetchCategoryData = async () => {
  isLoading.value = true

  try {
    // 获取分类信息
    const categoriesRes = await getCategories()
    if (categoriesRes.code === 200) {
      const categoryData = categoriesRes.data.find(
        (c) => c.id.toString() === categoryId.value
      )
      if (categoryData) {
        category.value = categoryData
      }
    }

    // 获取文章列表
    const articlesRes = await getArticles({
      page: 1,
      pageSize: 100,
      category: categoryId.value,
    })

    if (articlesRes.code === 200) {
      articles.value = articlesRes.data.list
    }

    // 获取标签列表
    const tagsRes = await getTags()
    if (tagsRes.code === 200) {
      tags.value = tagsRes.data
    }
  } catch (error) {
    console.error('获取分类数据失败:', error)
  } finally {
    isLoading.value = false
  }
}

// 获取文章摘要
const getArticleExcerpt = (article: any) => {
  return truncateText(article.content || '', 120)
}

// 获取文章封面图
const getArticleImage = (article: any) => {
  return article.imgList && article.imgList.length > 0
    ? article.imgList[0]
    : '/article_pic.jpg'
}

// 根据ID获取标签名
const getTagName = (tagId: number) => {
  const tag = tags.value.find((t) => t.id === tagId)
  return tag ? tag.name : ''
}

onMounted(() => {
  fetchCategoryData()
})
</script>

<style lang="scss" scoped>
.category-detail {
  padding-bottom: 3rem;
}

.category-header {
  padding: 3rem 2rem;
  margin-bottom: 2rem;
  border-radius: var(--border-radius);
  color: white;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.2) 0%,
      rgba(255, 255, 255, 0) 100%
    );
  }

  &::after {
    content: '🗂️';
    position: absolute;
    bottom: -2rem;
    right: 1rem;
    font-size: 10rem;
    opacity: 0.1;
  }

  .category-info {
    position: relative;
    z-index: 2;
  }

  .category-name {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  .category-meta {
    display: flex;
    gap: 1.5rem;
    font-size: 1rem;
    opacity: 0.8;

    .category-count {
      font-weight: 600;
    }

    .category-date {
      font-style: italic;
    }
  }
}

.articles-title {
  margin-bottom: 2rem;
  position: relative;
  font-size: 1.8rem;
  padding-left: 1rem;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    width: 4px;
    background: linear-gradient(
      to bottom,
      var(--primary-color),
      var(--secondary-color)
    );
    border-radius: 4px;
  }
}

.articles-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.article-card {
  background-color: var(--card-bg);
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: var(--card-shadow);
  transition: all var(--transition-speed);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
  }

  .article-card-inner {
    display: flex;
    height: 100%;
    color: var(--text-color);
  }

  .article-image {
    width: 250px;
    flex-shrink: 0;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 0;
    }
  }

  .article-content {
    padding: 1.5rem;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .article-title {
    font-size: 1.5rem;
    margin-bottom: 1rem;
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

  .article-excerpt {
    margin-bottom: 1.5rem;
    color: var(--text-light);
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
      background-color: #f0f0f0;
      color: var(--text-light);
      font-size: 0.8rem;
      transition: all var(--transition-speed);

      &:hover {
        background-color: var(--primary-color);
        color: white;
      }
    }
  }
}

.loading-state,
.no-articles {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  padding: 3rem;
  text-align: center;
}

.loading-state {
  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 3px solid var(--primary-color);
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 1rem;
  }
}

.no-articles {
  .no-data-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
  }

  p {
    font-size: 1.2rem;
    color: var(--text-light);
    margin-bottom: 1.5rem;
  }

  .back-btn {
    padding: 0.8rem 1.5rem;
    background-color: var(--primary-color);
    color: white;
    border-radius: 5px;
    transition: all var(--transition-speed);

    &:hover {
      background-color: var(--secondary-color);
      transform: translateY(-3px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 768px) {
  .category-header {
    padding: 2rem 1.5rem;

    .category-name {
      font-size: 2rem;
    }

    .category-meta {
      flex-direction: column;
      gap: 0.5rem;
    }
  }

  .article-card {
    .article-card-inner {
      flex-direction: column;
    }

    .article-image {
      width: 100%;
      height: 200px;
    }
  }
}
</style>
