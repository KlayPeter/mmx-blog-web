<template>
  <div class="sidebar">
    <div class="sidebar-content">
      <div class="avatar-section">
        <div class="avatar-container">
          <img src="/avatar.jpg" alt="博主头像" class="avatar-img" />
        </div>
        <h2 class="user-name" v-if="userInfo">{{ userInfo.name }}</h2>
        <p class="user-title" v-if="userInfo">{{ userInfo.title }}</p>
        <p class="user-motto" v-if="userInfo">{{ userInfo.motto }}</p>
      </div>

      <div class="user-info" v-if="userInfo && !isLoading">
        <div class="info-item" v-if="userInfo.email">
          <div class="icon">📧</div>
          <a :href="`mailto:${userInfo.email}`" class="info-link">{{
            userInfo.email
          }}</a>
        </div>

        <div class="info-item" v-if="userInfo.github">
          <div class="icon">
            <svg viewBox="0 0 24 24" width="18" height="18" class="social-icon">
              <path
                fill="currentColor"
                d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
              />
            </svg>
          </div>
          <a :href="userInfo.github" target="_blank" class="info-link"
            >GitHub</a
          >
        </div>

        <div class="info-item" v-if="userInfo.csdn">
          <div class="icon">
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              class="social-icon"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="currentColor"
                d="M3 12c0-5.25 3.75-9 9-9 2.18 0 4.07.69 5.57 2.01.39.34.43.92.09 1.31l-.73.86c-.34.4-.94.45-1.34.1-1.01-.88-2.15-1.34-3.59-1.34-3.06 0-5.4 2.34-5.4 6s2.34 6 5.4 6c1.44 0 2.58-.46 3.59-1.34.4-.35 1-.3 1.34.1l.73.86c.34.39.3.97-.09 1.31C16.07 20.31 14.18 21 12 21c-5.25 0-9-3.75-9-9zm11.78-4.91c.29-.34.8-.39 1.14-.1l1.02.85c.34.29.39.8.1 1.14l-6.54 7.89c-.29.34-.8.39-1.14.1l-1.02-.85a.8.8 0 0 1-.1-1.14l6.54-7.89z"
              />
            </svg>
          </div>
          <a :href="userInfo.csdn" target="_blank" class="info-link"
            >CSDN</a
          >
        </div>

        <div class="info-item" v-if="userInfo.juejin">
          <div class="icon">
            <svg viewBox="0 0 24 24" width="18" height="18" class="social-icon">
              <path
                fill="currentColor"
                d="M12 14.316l7.454-5.88L21 9.496l-9 7.106-9-7.106 1.546-1.06L12 14.316zm0 5.5l7.454-5.88L21 14.996l-9 7.106-9-7.106 1.546-1.06L12 19.816z"
              />
            </svg>
          </div>
          <a :href="userInfo.juejin" target="_blank" class="info-link">掘金</a>
        </div>

        <div class="info-item" v-if="userInfo.zhihu">
          <div class="icon">
            <svg viewBox="0 0 24 24" width="18" height="18" class="social-icon">
              <path
                fill="currentColor"
                d="M5.721 0C2.251 0 0 2.25 0 5.719V18.28C0 21.751 2.252 24 5.721 24h12.56C21.751 24 24 21.75 24 18.281V5.72C24 2.249 21.75 0 18.281 0zm6.55 4.209c.24.011 2.85.06 4.551 1.57.2.19.302.3.39.93-.63.69-.121 1.421-.242 2.19-.93.601-.18 1.2-.27 1.651-.12.39-.18.811-1.2.721-.9-.091-.78-.63-.78-1.5v-.33c0-.27.09-.54.09-.811v-.66c0-.12-.03-.27-.09-.36a1.501 1.501 0 0 0-.78-.33c-.81-.03-1.74-.03-2.31-.03h-.33c-.211 1.86-.271 3.42-.271 4.71v.33c0 .12.03.24.091.33.06.12.18.18.33.18h.149c.36-.03 1.171-.09 1.35.3.091.18.091.33.091.54v.24c0 .3-.09.54-.301.66-.3.18-.689.24-1.14.33.06.54.15.99.301 1.411.15.329.39.689.75.959.301.25.66.391 1.05.48.15.3.33.12.42.27.3.06.3.181.3.301 0 .269-.3.51-.899.54-.9.06-1.68-.239-2.221-.66-.39-.3-.72-.689-.99-1.14a4.202 4.202 0 0 1-.45-1.352c-.209.043-.383.094-.54.121-.99.15-1.59.27-1.83.569-.15.18-.24.391-.301.601-.03.09-.03.18-.03.33 0 .27.12.54.391.721.179.12.39.18.63.239.15.03.27.15.3.3v.09c0 .21-.15.391-.391.391-.689.06-1.29-.09-1.74-.391a1.966 1.966 0 0 1-.69-.81 1.805 1.805 0 0 1-.21-.99c0-.96.451-1.71 1.351-2.31a5.66 5.66 0 0 1 1.74-.811c-.06-.3-.06-.569-.09-1.2 0-.27-.03-.54-.03-.87v-.87c0-.54 0-1.17.03-1.92.03-.9.06-1.8.09-2.729 0-.12-.06-.24-.15-.301-.12-.09-.3-.12-.48-.15-.36-.09-.78-.15-1.26-.27-.21-.06-.36-.12-.36-.301 0-.06 0-.09.03-.15.03-.119.15-.179.33-.179h6.241zm4.902 1.372c.109.007.211.06.211.181.0.12-.06.21-.181.239-.329.091-.749.181-1.229.45a.373.373 0 0 0-.15.48c0 .12.6.18.15.21.361.03.721.091 1.021.15.15.03.239.15.239.301 0 .329-.06 1.139-.03 2.309.3.9.03 1.92.03 2.94v.42c0 .51-.301.93-.75 1.17-.361.18-.75.33-1.171.45-.15.03-.271 0-.361-.089a.464.464 0 0 1-.09-.301c0-.149.09-.269.21-.329.24-.091.511-.151.721-.24.24-.09.359-.359.359-.66v-.33c0-.93-.06-1.89-.149-2.88-.06-.87-.15-1.68-.211-2.369 0-.12-.09-.239-.21-.239h-.06c-.6.03-1.261.03-1.951-.03-.119 0-.21-.091-.21-.181 0-.09.091-.18.181-.18h3.989z"
              />
            </svg>
          </div>
          <a :href="userInfo.zhihu" target="_blank" class="info-link">知乎</a>
        </div>
      </div>

      <div class="loading-state" v-if="isLoading">
        <div class="loading-spinner"></div>
      </div>

      <div class="error-state" v-if="error">
        <p>加载用户信息失败</p>
      </div>

      <div class="user-description" v-if="userInfo && userInfo.description">
        <p>{{ userInfo.description }}</p>
      </div>
    </div>

    <div class="sidebar-section categories-section">
      <h3 class="section-title">分类</h3>
      <ul class="category-list" v-if="categories && categories.length">
        <li
          v-for="category in categories"
          :key="category.id"
          class="category-item"
        >
          <NuxtLink :to="`/categories/${category.id}`" class="category-link">
            <span class="category-name">{{ category.name }}</span>
            <span
              class="category-count"
              :style="{
                backgroundColor: category.color
                  ? `${category.color}40`
                  : 'rgba(var(--primary-rgb), 0.2)',
                color: category.color || 'var(--primary-color)',
              }"
              >{{ category.num || 0 }}</span
            >
          </NuxtLink>
        </li>
      </ul>
      <div class="empty-state" v-else>暂无分类</div>
    </div>

    <div class="sidebar-section tags-section">
      <h3 class="section-title">标签云</h3>
      <div class="tags-cloud" v-if="tags && tags.length">
        <NuxtLink
          v-for="tag in tags"
          :key="tag.id"
          :to="`/tags/${tag.id}`"
          class="tag-item"
          :style="{
            fontSize: `${Math.max(
              0.8,
              Math.min(1.6, 0.8 + tag.num / 10)
            )}rem`,
            opacity: Math.max(0.6, Math.min(1, 0.6 + tag.num / 20)),
            backgroundColor: tag.color || `rgba(var(--primary-rgb), 0.1)`,
            color: tag.color ? '#fff' : 'var(--primary-color)',
          }"
        >
          {{ tag.name }}
        </NuxtLink>
      </div>
      <div class="empty-state" v-else>暂无标签</div>
    </div>

    <!-- 热门文章 -->
    <div class="sidebar-section hot-posts-section">
      <h3 class="section-title">热门文章</h3>
      <ul class="hot-post-list" v-if="hotPosts && hotPosts.length">
        <li v-for="post in hotPosts" :key="post.id" class="hot-post-item">
          <NuxtLink :to="`/articles/${post.id}`" class="hot-post-link">
            <div class="hot-post-image">
              <img :src="getArticleImage(post)" :alt="post.title" />
            </div>
            <div class="hot-post-info">
              <h4 class="hot-post-title">{{ post.title }}</h4>
              <div class="hot-post-meta">
                <span class="hot-post-date">
                  <span class="icon">📅</span>
                  {{ formatDate(post.date) }}
                </span>
                <span class="hot-post-views">
                  <span class="icon">👁️</span>
                  {{ post.readNum }}
                </span>
              </div>
              <div class="hot-post-category" v-if="post.categoryName">
                <span
                  class="category-label"
                  :style="{
                    backgroundColor:
                      post.categoryColor || 'var(--primary-color)',
                  }"
                >
                  {{ post.categoryName }}
                </span>
              </div>
            </div>
          </NuxtLink>
        </li>
      </ul>
      <div class="empty-state" v-else>暂无热门文章</div>
    </div>

    <div class="sidebar-section recent-posts-section">
      <h3 class="section-title">最近文章</h3>
      <ul class="recent-post-list" v-if="recentPosts && recentPosts.length">
        <li v-for="post in recentPosts" :key="post.id" class="recent-post-item">
          <NuxtLink :to="`/articles/${post.id}`" class="recent-post-link">
            <div class="recent-post-content">
              <span class="recent-post-title">{{ post.title }}</span>
              <div class="recent-post-date">
                <span class="icon">📅</span>
                {{ formatDate(post.date) }}
              </div>
            </div>
          </NuxtLink>
        </li>
      </ul>
      <div class="empty-state" v-else>暂无文章</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useUserInfo } from '~/composables/useUserInfo'
import { useApi } from '~/composables/useApi'
import { useStore } from '~/composables/useStore'
import { formatDate } from '~/utils/helpers'

const { userInfo, isLoading, error } = useUserInfo()
const { getCategories, getTags, getArticles } = useApi()
const { loadTags, getTagName, getTagColor } = useStore()

const categories = ref([])
const tags = ref([])
const recentPosts = ref([])
const hotPosts = ref([])
const isLoadingData = ref(true)

const fetchSidebarData = async () => {
  isLoadingData.value = true

  try {
    // 获取分类
    const categoriesRes = await getCategories()
    if (categoriesRes.code === 200) {
      categories.value = categoriesRes.data
    }

    // 获取标签
    const tagsRes = await getTags()
    if (tagsRes.code === 200) {
      tags.value = tagsRes.data
    }

    // 获取最近文章
    const articlesRes = await getArticles({ page: 1, pageSize: 5 })
    if (articlesRes.code === 200) {
      recentPosts.value = articlesRes.data.list.slice(0, 3)
    }

    // 获取热门文章
    const hotArticlesRes = await getArticles({
      page: 1,
      pageSize: 5,
      sort: 'readNum',
    })
    if (hotArticlesRes.code === 200) {
      hotPosts.value = hotArticlesRes.data.list.slice(0, 3)
    }
  } catch (err) {
    console.error('获取侧边栏数据失败:', err)
  } finally {
    isLoadingData.value = false
  }
}

// 获取文章封面图
const getArticleImage = (article: any) => {
  if (article.imgList && article.imgList.length > 0 && article.imgList[0]) {
    return article.imgList[0]
  }
  return '/article_pic.jpg'
}

onMounted(() => {
  fetchSidebarData()
})
</script>

<style lang="scss" scoped>
.sidebar {
  background-color: var(--card-bg);
  border-radius: var(--border-radius);
  box-shadow: var(--card-shadow);
  overflow: hidden;

  .sidebar-content {
    padding: 1.5rem;
  }

  .avatar-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 1.5rem;
    text-align: center;

    .avatar-container {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      overflow: hidden;
      box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
      margin-bottom: 1rem;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 30%;
        background: linear-gradient(
          to top,
          rgba(var(--primary-rgb), 0.7),
          transparent
        );
      }

      .avatar-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;

        &:hover {
          transform: scale(1.05);
        }
      }
    }

    .user-name {
      font-size: 1.6rem;
      font-weight: 600;
      margin: 0.5rem 0;
      color: var(--text-color);
    }

    .user-title {
      font-size: 1rem;
      color: var(--text-light);
      margin: 0 0 0.5rem;
    }

    .user-motto {
      font-style: italic;
      color: var(--primary-color);
      font-weight: 500;
      margin: 0;
    }
  }

  .user-info {
    margin-bottom: 1.5rem;

    .info-item {
      display: flex;
      align-items: center;
      margin-bottom: 0.8rem;

      .icon {
        margin-right: 0.8rem;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--primary-color);
      }

      .info-link {
        color: var(--text-color);
        text-decoration: none;
        transition: color 0.3s ease;

        &:hover {
          color: var(--primary-color);
          text-decoration: underline;
        }
      }
    }
  }

  .loading-state {
    display: flex;
    justify-content: center;
    padding: 1rem 0;

    .loading-spinner {
      width: 30px;
      height: 30px;
      border: 3px solid var(--card-bg);
      border-top-color: var(--primary-color);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
  }

  .error-state {
    color: #e53935;
    text-align: center;
    padding: 1rem 0;
  }

  .user-description {
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid rgba(0, 0, 0, 0.05);

    p {
      margin: 0;
      line-height: 1.6;
      color: var(--text-light);
      font-size: 0.95rem;
    }
  }

  .sidebar-section {
    padding: 1.5rem;
    border-top: 1px solid rgba(0, 0, 0, 0.05);

    .section-title {
      font-size: 1.2rem;
      margin-top: 0;
      margin-bottom: 1.2rem;
      color: var(--text-color);
      position: relative;
      padding-left: 1rem;

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0.25rem;
        height: 70%;
        width: 4px;
        background-color: var(--primary-color);
        border-radius: 2px;
      }
    }

    .empty-state {
      color: var(--text-light);
      font-style: italic;
      text-align: center;
      padding: 0.5rem 0;
    }
  }

  .category-list {
    list-style: none;
    padding: 0;
    margin: 0;

    .category-item {
      margin-bottom: 0.6rem;

      .category-link {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.5rem 0.8rem;
        background-color: rgba(0, 0, 0, 0.02);
        border-radius: 4px;
        text-decoration: none;
        color: var(--text-color);
        transition: all 0.3s ease;

        &:hover {
          background-color: rgba(var(--primary-rgb), 0.1);
          color: var(--primary-color);
          transform: translateX(5px);
        }

        .category-name {
          font-weight: 500;
        }

        .category-count {
          background-color: rgba(var(--primary-rgb), 0.2);
          color: var(--primary-color);
          border-radius: 12px;
          padding: 0.1rem 0.6rem;
          font-size: 0.8rem;
          font-weight: 600;
        }
      }
    }
  }

  .tags-cloud {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;

    .tag-item {
      padding: 0.3rem 0.8rem;
      background-color: rgba(var(--primary-rgb), 0.1);
      color: var(--primary-color);
      border-radius: 15px;
      text-decoration: none;
      transition: all 0.3s ease;

      &:hover {
        background-color: var(--primary-color);
        color: white;
        transform: translateY(-3px);
        box-shadow: 0 4px 8px rgba(var(--primary-rgb), 0.2);
      }
    }
  }

  .hot-post-list {
    list-style: none;
    padding: 0;
    margin: 0;

    .hot-post-item {
      margin-bottom: 1rem;

      .hot-post-link {
        display: flex;
        text-decoration: none;
        color: var(--text-color);
        background-color: rgba(0, 0, 0, 0.02);
        border-radius: var(--border-radius);
        overflow: hidden;
        transition: all 0.3s ease;

        &:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);

          .hot-post-image img {
            transform: scale(1.1);
          }

          .hot-post-title {
            color: var(--primary-color);
          }
        }
      }

      .hot-post-image {
        width: 80px;
        height: 80px;
        flex-shrink: 0;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
      }

      .hot-post-info {
        flex: 1;
        padding: 0.5rem 0.8rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      .hot-post-title {
        font-size: 0.9rem;
        font-weight: 500;
        margin: 0 0 0.3rem;
        line-height: 1.4;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        transition: color 0.3s ease;
      }

      .hot-post-meta {
        display: flex;
        gap: 0.8rem;
        font-size: 0.75rem;
        color: var(--text-lighter);
        margin-bottom: 0.3rem;

        .icon {
          margin-right: 0.2rem;
        }
      }

      .hot-post-category {
        .category-label {
          display: inline-block;
          font-size: 0.7rem;
          padding: 0.1rem 0.5rem;
          border-radius: 3px;
          color: white;
        }
      }
    }
  }

  .recent-post-list {
    list-style: none;
    padding: 0;
    margin: 0;

    .recent-post-item {
      margin-bottom: 0.8rem;

      .recent-post-link {
        display: block;
        padding: 0.6rem;
        text-decoration: none;
        color: var(--text-color);
        border-left: 3px solid transparent;
        border-radius: 0 4px 4px 0;
        transition: all 0.3s ease;

        &:hover {
          background-color: rgba(var(--primary-rgb), 0.05);
          border-left-color: var(--primary-color);
          color: var(--primary-color);
          transform: translateX(5px);
        }

        .recent-post-content {
          display: flex;
          flex-direction: column;

          .recent-post-title {
            font-weight: 500;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            margin-bottom: 0.3rem;
          }

          .recent-post-date {
            font-size: 0.75rem;
            color: var(--text-lighter);

            .icon {
              margin-right: 0.2rem;
            }
          }
        }
      }
    }
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 768px) {
  .sidebar {
    margin-bottom: 1.5rem;

    .avatar-container {
      width: 100px;
      height: 100px;
    }
  }
}
</style>
