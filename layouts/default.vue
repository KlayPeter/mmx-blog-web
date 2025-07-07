<template>
  <div class="app-container">
    <TheHeader />

    <main class="app-main">
      <div class="main-container">
        <div class="content-container">
          <slot />
        </div>

        <aside class="sidebar-container">
          <Sidebar />
        </aside>
      </div>
    </main>

    <!-- <footer class="app-footer">
      <div class="footer-container">
        <div class="footer-content">
          <p>© {{ new Date().getFullYear() }} MMX博客 版权所有</p>
          <p>🖥️ 使用 Vue.js 和 Nuxt 构建</p>
        </div>
      </div>
    </footer> -->
    <TheFooter />

    <!-- 加载鼠标特效组件 -->
    <SimpleMouseEffect />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch,provide } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useApi } from '~/composables/useApi'
const { getWebsiteInfo } = useApi()
const isDarkTheme = ref(false)
const isMobileMenuOpen = ref(false)
const router = useRouter()
const route = useRoute()
const websiteInfo = ref(null)
// const toggleTheme = () => {
//   isDarkTheme.value = !isDarkTheme.value
//   document.documentElement.classList.toggle('dark-theme', isDarkTheme.value)
//   localStorage.setItem('dark-theme', isDarkTheme.value ? 'true' : 'false')
// }

// const toggleMobileMenu = () => {
//   isMobileMenuOpen.value = !isMobileMenuOpen.value
//   document.body.classList.toggle('mobile-menu-open', isMobileMenuOpen.value)
// }

// const closeMobileMenu = () => {
//   isMobileMenuOpen.value = false
//   document.body.classList.remove('mobile-menu-open')
// }

const handleRouteChange = () => {
  isMobileMenuOpen.value = false
  window.scrollTo(0, 0)
}

watch(() => route.path, handleRouteChange)

onMounted(async() => {
  const res = await getWebsiteInfo()
  if (res.code === 200) {
    websiteInfo.value = res.data
  }
  // 检查本地存储中的主题设置
  const darkThemeStored = localStorage.getItem('dark-theme')
  if (darkThemeStored) {
    isDarkTheme.value = darkThemeStored === 'true'
    document.documentElement.classList.toggle('dark-theme', isDarkTheme.value)
  } else {
    // 检查系统偏好
    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches
    isDarkTheme.value = prefersDark
    document.documentElement.classList.toggle('dark-theme', prefersDark)
  }
})
// 提供数据给子组件
provide('websiteInfo', websiteInfo)
</script>

<style lang="scss">
:root {
  // 主要颜色 - 艺术感的紫色
  --primary-color: #6a5acd;
  --primary-rgb: 106, 90, 205;

  // 次要颜色 - 紫罗兰色
  --secondary-color: #9370db;
  --secondary-rgb: 147, 112, 219;

  // 强调颜色 - 薰衣草色
  --accent-color: #8a2be2;

  // 文本颜色
  --text-color: #333;
  --text-light: #666;
  --text-lighter: #999;

  // 背景颜色
  --bg-color: #f9f9f9;
  --card-bg: #fff;

  // 边框和阴影
  --border-color: rgba(0, 0, 0, 0.1);
  --border-radius: 8px;
  --card-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);

  // 其他
  --transition-speed: 0.3s ease;
  --font-serif: 'Noto Serif SC', serif;
}

.dark-theme {
  // 暗色模式颜色
  --primary-color: #9785ff;
  --primary-rgb: 151, 133, 255;

  --secondary-color: #b29dff;
  --secondary-rgb: 178, 157, 255;

  --accent-color: #c8b6ff;

  --text-color: #e0e0e0;
  --text-light: #b0b0b0;
  --text-lighter: #808080;

  --bg-color: #121212;
  --card-bg: #1e1e1e;

  --border-color: rgba(255, 255, 255, 0.1);
  --card-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html,
body {
  font-family: var(--font-serif);
  font-size: 16px;
  line-height: 1.6;
  color: var(--text-color);
  background-color: var(--bg-color);
  transition: background-color var(--transition-speed),
    color var(--transition-speed);
}

body.mobile-menu-open {
  overflow: hidden;
}

a {
  text-decoration: none;
  color: var(--primary-color);
}

button {
  border: none;
  background: none;
  cursor: pointer;
  font-family: inherit;
}

.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-header {
  background-color: var(--card-bg);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
  transition: background-color var(--transition-speed),
    box-shadow var(--transition-speed);

  .header-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .logo-container {
    .logo-link {
      display: flex;
      align-items: center;
      color: var(--primary-color);
      font-weight: 700;
      font-size: 1.5rem;
      transition: color var(--transition-speed);

      &:hover {
        color: var(--secondary-color);
      }
    }
  }

  .navigation {
    .nav-list {
      display: flex;
      list-style: none;

      .nav-item {
        margin-left: 1.5rem;

        .nav-link {
          position: relative;
          color: var(--text-color);
          font-weight: 500;
          padding: 0.5rem 0;
          transition: color var(--transition-speed);

          &:hover,
          &.router-link-active {
            color: var(--primary-color);
          }

          &.router-link-active::after {
            content: '';
            position: absolute;
            left: 0;
            bottom: 0;
            width: 100%;
            height: 2px;
            background-color: var(--primary-color);
            border-radius: 2px;
          }
        }
      }
    }
  }

  .header-actions {
    display: flex;
    align-items: center;

    .theme-toggle {
      font-size: 1.2rem;
      margin-right: 1rem;
      opacity: 0.8;
      transition: opacity var(--transition-speed);

      &:hover {
        opacity: 1;
      }
    }

    .mobile-menu-toggle {
      display: none;
      flex-direction: column;
      justify-content: space-between;
      width: 1.5rem;
      height: 1.2rem;

      .menu-line {
        height: 2px;
        width: 100%;
        background-color: var(--text-color);
        transition: transform var(--transition-speed),
          opacity var(--transition-speed);
      }
    }
  }
}

.mobile-nav {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: var(--card-bg);
  z-index: 99;
  transform: translateX(100%);
  transition: transform var(--transition-speed);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  &.is-active {
    transform: translateX(0);
  }

  .mobile-nav-list {
    list-style: none;
    text-align: center;
    width: 100%;

    .mobile-nav-item {
      margin-bottom: 1.5rem;

      .mobile-nav-link {
        font-size: 1.5rem;
        font-weight: 600;
        color: var(--text-color);
        display: block;
        padding: 0.8rem;
        transition: color var(--transition-speed);

        &:hover,
        &.router-link-active {
          color: var(--primary-color);
        }
      }
    }
  }
}

.app-main {
  flex: 1;
  padding: 2rem 1rem;

  .main-container {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    gap: 2rem;
  }

  .content-container {
    flex: 1;
    min-width: 0; // 确保内容不会超出容器
  }

  .sidebar-container {
    width: 320px;
    flex-shrink: 0;
  }
}

.app-footer {
  background-color: var(--card-bg);
  border-top: 1px solid var(--border-color);
  margin-top: 3rem;
  padding: 2rem 0;

  .footer-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  .footer-content {
    text-align: center;
    color: var(--text-light);

    p {
      margin-bottom: 0.5rem;
    }
  }
}

@media (max-width: 992px) {
  .app-main {
    .main-container {
      flex-direction: column;
    }

    .sidebar-container {
      width: 100%;
      order: -1; // 移动端将侧边栏显示在内容上方
    }
  }
}

@media (max-width: 768px) {
  .app-header {
    .navigation {
      display: none;
    }

    .header-actions {
      .mobile-menu-toggle {
        display: flex;
      }
    }
  }
}
</style>
