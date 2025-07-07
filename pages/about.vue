<template>
  <div class="about-page">
    <div class="page-header">
      <h1 class="page-title animate-pop">关于我</h1>
      <div class="title-separator">
        <div class="line"></div>
        <div class="icon animate-pulse">✨</div>
        <div class="line"></div>
      </div>
    </div>

    <div class="about-content">
      <!-- 主要内容区 -->
      <div class="main-content" v-if="aboutContent && aboutContent.content">
        <div
          class="article-content markdown-body"
          v-html="aboutContent.content"
        ></div>
      </div>
      <div v-else-if="isLoading" class="loading-container">
        <div class="loading-spinner"></div>
        <p>加载中...</p>
      </div>
      <div v-else class="error-container">
        <div class="error-icon">❌</div>
        <p>内容加载失败</p>
      </div>

      <!-- 友链区域 -->
      <div class="friend-links-card">
        <h3 class="section-title">友情链接</h3>

        <!-- 友链列表 -->
        <div v-if="friendLinks.length > 0" class="friend-links-container">
          <div
            v-for="(link, index) in friendLinks"
            :key="link.id || index"
            class="friend-link-item"
            @mouseenter="animateFriendLink($event)"
          >
            <div class="friend-link-avatar">
              <img :src="getLinkAvatar(link)" :alt="link.name" />
            </div>
            <div class="friend-link-info">
              <div class="friend-link-name">{{ link.name }}</div>
              <div class="friend-link-desc">{{ link.description }}</div>
            </div>
            <a :href="link.link" target="_blank" class="friend-link-button"
              >访问</a
            >
          </div>
        </div>

        <!-- 加载中状态 -->
        <div v-else-if="friendLinksLoading" class="friend-links-loading">
          <div class="loading-spinner"></div>
          <p>加载友链中...</p>
        </div>

        <!-- 空状态 -->
        <div v-else class="friend-links-empty">
          <div class="empty-icon">🔍</div>
          <p>暂无友链数据</p>
        </div>

        <!-- 添加友链信息 -->
        <div class="add-friend-link">
          <h4 class="add-friend-title">欢迎交换友链</h4>
          <div class="site-info">
            <div class="site-info-item">
              <span class="site-info-label">站点名称：</span>
              <span class="site-info-value">MMX博客</span>
            </div>
            <div class="site-info-item">
              <span class="site-info-label">站点链接：</span>
              <span class="site-info-value">https://www.mmx123.cn/blog</span>
            </div>
            <div class="site-info-item">
              <span class="site-info-label">站点描述：</span>
              <span class="site-info-value">一个前端小白的博客，记录学习和生活</span>
            </div>
            <div class="site-info-item">
              <span class="site-info-label">站点图标：</span>
              <img src="/avatar.jpg" alt="站点图标" class="site-avatar" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { useApi } from '~/composables/useApi'

const { getAbout, getFriendLinks } = useApi()

interface AboutContent {
  content?: string
  [key: string]: any
}

interface FriendLink {
  id: number
  name: string
  link: string
  picUrl: string
  description: string
}

const aboutContent = ref<AboutContent | null>(null)
const isLoading = ref(true)
const error = ref<string | null>(null)
const friendLinks = ref<FriendLink[]>([])
const friendLinksLoading = ref(true)

// 获取友链头像
const getLinkAvatar = (link: FriendLink) => {
  if (link.picUrl) {
    return link.picUrl
  }
  // 默认头像
  return '/avatar.jpg'
}

// 友链动画效果
const animateFriendLink = (event: MouseEvent) => {
  const target = event.currentTarget as HTMLElement
  target.classList.add('friend-link-hover')

  setTimeout(() => {
    target.classList.remove('friend-link-hover')
  }, 300)
}

// 获取关于页面内容
const fetchAboutContent = async () => {
  isLoading.value = true
  error.value = null

  try {
    const response = await getAbout()
    if (response.code === 200) {
      aboutContent.value = response.data
    } else {
      error.value = response.msg || '获取内容失败'
    }
  } catch (err) {
    console.error('获取关于页面失败:', err)
    error.value = '数据加载出错'
  } finally {
    isLoading.value = false
  }
}

// 获取友链数据
const fetchFriendLinks = async () => {
  friendLinksLoading.value = true

  try {
    const response = await getFriendLinks({ status: 'active' })
    if (response.code === 200) {
      friendLinks.value = response.data || []
    } else {
      console.error('获取友链失败:', response.msg)
    }
  } catch (err) {
    console.error('获取友链异常:', err)
  } finally {
    friendLinksLoading.value = false
  }
}

onMounted(() => {
  fetchAboutContent()
  fetchFriendLinks()
})
</script>

<style lang="scss" scoped>
.about-page {
  padding-bottom: 3rem;
}

.page-header {
  text-align: center;
  margin-bottom: 3rem;

  .page-title {
    font-size: 3rem;
    font-weight: 800;
    margin-bottom: 1rem;
    background: linear-gradient(
      to right,
      var(--primary-color),
      var(--accent-color)
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    letter-spacing: 2px;
    position: relative;
    display: inline-block;
  }

  .title-separator {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    margin: 0 auto;
    max-width: 400px;

    .line {
      height: 1px;
      flex: 1;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(var(--primary-rgb), 0.5),
        transparent
      );
    }

    .icon {
      font-size: 1.5rem;
      opacity: 0.8;
    }
  }
}

// 动画定义
.animate-pulse {
  animation: pulse 2s infinite;
}

.animate-pop {
  animation: pop 0.5s ease-out;
}

.animate-gradient {
  background-image: linear-gradient(
    90deg,
    var(--primary-color),
    var(--accent-color),
    var(--primary-color)
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientFlow 3s linear infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.8;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes pop {
  0% {
    transform: scale(0.8);
    opacity: 0;
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes gradientFlow {
  0% {
    background-position: 0% center;
  }
  100% {
    background-position: 200% center;
  }
}

.about-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.main-content {
  background-color: var(--card-bg);
  border-radius: var(--border-radius);
  box-shadow: var(--card-shadow);
  padding: 2rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--card-shadow), 0 15px 30px rgba(var(--primary-rgb), 0.1);
  }

  .article-content {
    font-size: 1.05rem;
    line-height: 1.8;
    color: var(--text-color);

    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
      color: var(--text-color);
      margin-top: 1.5em;
      margin-bottom: 0.8em;
      position: relative;

      &::before {
        content: '';
        position: absolute;
        left: -0.8rem;
        top: 0.2em;
        bottom: 0.2em;
        width: 3px;
        background-color: var(--primary-color);
        border-radius: 3px;
      }
    }

    p {
      margin-bottom: 1.2em;
    }

    a {
      color: var(--primary-color);
      text-decoration: none;
      border-bottom: 1px dashed rgba(var(--primary-rgb), 0.3);
      transition: all 0.2s ease;

      &:hover {
        border-bottom-style: solid;
        background-color: rgba(var(--primary-rgb), 0.05);
      }
    }
  }
}

.friend-links-card {
  background-color: var(--card-bg);
  border-radius: var(--border-radius);
  box-shadow: var(--card-shadow);
  padding: 2rem;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 10px 25px rgba(var(--primary-rgb), 0.15);
  }

  .section-title {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    position: relative;
    color: var(--text-color);
    text-align: center;

    &::after {
      content: '';
      position: absolute;
      bottom: -0.5rem;
      left: 50%;
      transform: translateX(-50%);
      width: 50px;
      height: 3px;
      background: linear-gradient(
        to right,
        var(--primary-color),
        var(--accent-color)
      );
      border-radius: 3px;
    }
  }

  .friend-links-container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 2rem;

    .friend-link-item {
      display: flex;
      align-items: center;
      padding: 1rem;
      border-radius: var(--border-radius);
      background-color: rgba(var(--primary-rgb), 0.03);
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        width: 4px;
        height: 100%;
        background-color: var(--primary-color);
        opacity: 0;
        transition: all 0.3s ease;
      }

      &:hover,
      &.friend-link-hover {
        transform: translateX(5px);
        background-color: rgba(var(--primary-rgb), 0.08);

        &::before {
          opacity: 1;
        }

        .friend-link-avatar img {
          transform: scale(1.1) rotate(5deg);
        }
      }

      .friend-link-avatar {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        overflow: hidden;
        margin-right: 1rem;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: all 0.3s ease;
        }
      }

      .friend-link-info {
        flex: 1;

        .friend-link-name {
          font-weight: 600;
          font-size: 1.1rem;
          margin-bottom: 0.2rem;
          color: var(--text-color);
        }

        .friend-link-desc {
          font-size: 0.9rem;
          color: var(--text-light);
        }
      }

      .friend-link-button {
        padding: 0.5rem 1rem;
        background-color: var(--primary-color);
        color: white;
        border-radius: 20px;
        font-size: 0.9rem;
        font-weight: 500;
        transition: all 0.3s ease;

        &:hover {
          background-color: var(--accent-color);
          transform: scale(1.05);
          box-shadow: 0 5px 15px rgba(var(--primary-rgb), 0.3);
        }
      }
    }
  }

  .add-friend-link {
    background-color: rgba(var(--primary-rgb), 0.05);
    border-radius: var(--border-radius);
    padding: 1.5rem;
    border: 1px dashed rgba(var(--primary-rgb), 0.3);

    .add-friend-title {
      text-align: center;
      font-size: 1.2rem;
      margin-bottom: 1rem;
      color: var(--primary-color);
      font-weight: 600;
      position: relative;

      &::before,
      &::after {
        content: '✨';
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        font-size: 1rem;
      }

      &::before {
        left: 20%;
      }

      &::after {
        right: 20%;
      }
    }

    .site-info {
      margin-bottom: 1.5rem;

      .site-info-item {
        display: flex;
        align-items: center;
        margin-bottom: 0.8rem;

        &:last-child {
          margin-bottom: 0;
        }

        .site-info-label {
          min-width: 80px;
          font-weight: 600;
          color: var(--text-color);
        }

        .site-info-value {
          color: var(--text-light);
        }

        .site-avatar {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          object-fit: cover;
        }
      }
    }

    .view-all-friends {
      display: block;
      text-align: center;
      padding: 0.8rem;
      background-color: var(--primary-color);
      color: white;
      border-radius: var(--border-radius);
      font-weight: 500;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(
          90deg,
          transparent,
          rgba(255, 255, 255, 0.2),
          transparent
        );
        transition: all 0.6s ease;
      }

      &:hover {
        background-color: var(--accent-color);
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(var(--primary-rgb), 0.3);

        &::before {
          left: 100%;
        }

        .arrow {
          transform: translateX(5px);
        }
      }

      .arrow {
        display: inline-block;
        margin-left: 0.5rem;
        transition: all 0.3s ease;
      }
    }
  }
}

.loading-container,
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  background-color: var(--card-bg);
  border-radius: var(--border-radius);
  box-shadow: var(--card-shadow);

  .loading-spinner {
    width: 50px;
    height: 50px;
    border: 4px solid rgba(var(--primary-rgb), 0.1);
    border-top-color: var(--primary-color);
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 1.5rem;
  }

  .error-icon {
    font-size: 3rem;
    margin-bottom: 1.5rem;
    opacity: 0.7;
  }

  p {
    font-size: 1.2rem;
    color: var(--text-light);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes fillBar {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

.friend-links-loading,
.friend-links-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background-color: rgba(var(--primary-rgb), 0.03);
  border-radius: var(--border-radius);
  margin-bottom: 2rem;

  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 3px solid rgba(var(--primary-rgb), 0.1);
    border-top-color: var(--primary-color);
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 1rem;
  }

  .empty-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    opacity: 0.7;
  }

  p {
    font-size: 1rem;
    color: var(--text-light);
  }
}
</style>
