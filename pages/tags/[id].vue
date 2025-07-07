<template>
  <div class="tag-detail">
    <div v-if="tag" class="tag-header" :style="{ backgroundColor: tag.color }">
      <div class="tag-info">
        <h1 class="tag-name">{{ tag.name }}</h1>
        <div class="tag-meta">
          <div class="tag-count">{{ tag.num }}篇文章</div>
          <div class="tag-date">创建于 {{ formatDate(tag.date) }}</div>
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

            <div class="article-category" v-if="article.categoryName">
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
                :class="{ active: tagId === parseInt(tagIdValue) }"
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
      <p>该标签下暂无文章</p>
      <NuxtLink to="/" class="back-btn">返回首页</NuxtLink>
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
const tagIdValue = computed(() => route.params.id as string)

const { getArticles, getCategories, getTags } = useApi()

// 状态变量
const articles = ref([])
const tag = ref(null)
const tags = ref([])
const isLoading = ref(true)

// 获取标签详情和文章列表
const fetchTagData = async () => {
  isLoading.value = true

  try {
    // 获取标签信息
    const tagsRes = await getTags()
    if (tagsRes.code === 200) {
      const tagData = tagsRes.data.find(
        (t) => t.id.toString() === tagIdValue.value
      )
      if (tagData) {
        tag.value = tagData
      }
    }

    // 获取文章列表
    const articlesRes = await getArticles({
      page: 1,
      pageSize: 100,
    })

    if (articlesRes.code === 200) {
      // 筛选包含当前标签的文章
      articles.value = articlesRes.data.list.filter((article) => {
        if (!article.tagId) return false

        const tagIds = parseTagIds(article.tagId)
        return tagIds.includes(parseInt(tagIdValue.value))
      })
    }

    // 获取标签列表（用于显示其他标签）
    const allTagsRes = await getTags()
    if (allTagsRes.code === 200) {
      tags.value = allTagsRes.data
    }
  } catch (error) {
    console.error('获取标签数据失败:', error)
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
  fetchTagData()
})
</script>

<style lang="scss" scoped>
.tag-detail {
  padding-bottom: 3rem;
}

.tag-header {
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
    content: '🏷️';
    position: absolute;
    bottom: -2rem;
    right: 1rem;
    font-size: 10rem;
    opacity: 0.1;
  }

  .tag-info {
    position: relative;
    z-index: 2;
  }

  .tag-name {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  .tag-meta {
    display: flex;
    gap: 1.5rem;
    font-size: 1rem;
    opacity: 0.8;

    .tag-count {
      font-weight: 600;
    }

    .tag-date {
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

  .article-category {
    margin-bottom: 1rem;

    .category-badge {
      display: inline-block;
      padding: 0.3rem 0.8rem;
      border-radius: 4px;
      color: white;
      font-size: 0.85rem;
      font-weight: 500;
      transition: all var(--transition-speed);

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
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

      &.active {
        background-color: var(--primary-color);
        color: white;
        font-weight: 600;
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
  .tag-header {
    padding: 2rem 1.5rem;

    .tag-name {
      font-size: 2rem;
    }

    .tag-meta {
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
