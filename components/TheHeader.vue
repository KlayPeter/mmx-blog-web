<template>
  <header class="header">
    <div class="container">
      <div class="header-inner">
        <div class="logo">
          <NuxtLink to="/">
            <img
              v-if="websiteInfo?.logo"
              :src="websiteInfo.logo"
              alt="网站Logo"
            />
            <h1>{{ websiteInfo?.title || 'MMX博客' }}</h1>
          </NuxtLink>
        </div>

        <nav class="nav-menu">
          <ul>
            <li>
              <NuxtLink to="/" :class="{ active: route.path === '/' }">
                <span class="nav-icon">📚</span>
                <span>文章</span>
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/categories"
                :class="{ active: route.path.startsWith('/categories') }"
              >
                <span class="nav-icon">🗂️</span>
                <span>分类</span>
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/tags"
                :class="{ active: route.path.startsWith('/tags') }"
              >
                <span class="nav-icon">🏷️</span>
                <span>标签</span>
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/about"
                :class="{ active: route.path === '/about' }"
              >
                <span class="nav-icon">👤</span>
                <span>关于</span>
              </NuxtLink>
            </li>

            <div class="header-actions">
              <button class="theme-toggle" @click="toggleTheme">
                <span v-if="isDarkTheme">☀️</span>
                <span v-else>🌙</span>
              </button>

              <button class="mobile-menu-toggle" @click="toggleMobileMenu">
                <span class="menu-line"></span>
                <span class="menu-line"></span>
                <span class="menu-line"></span>
              </button>
            </div>
          </ul>
        </nav>
      </div>
    </div>

    <div class="mobile-menu" v-if="isMobileMenuOpen">
      <ul>
        <li>
          <NuxtLink to="/" @click="closeMobileMenu">
            <span class="nav-icon">📚</span>
            <span>文章</span>
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="/categories" @click="closeMobileMenu">
            <span class="nav-icon">🗂️</span>
            <span>分类</span>
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="/tags" @click="closeMobileMenu">
            <span class="nav-icon">🏷️</span>
            <span>标签</span>
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="/about" @click="closeMobileMenu">
            <span class="nav-icon">👤</span>
            <span>关于</span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import type { Ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useApi } from '~/composables/useApi'

// 定义websiteInfo类型
interface WebsiteInfo {
  title?: string
  logo?: string
  description?: string
  contactEmail?: string
  contactQQ?: string
  contactWechat?: string
  contactGithub?: string
  recordNumber?: string
  [key: string]: any
}

const route = useRoute()
const { getWebsiteInfo } = useApi()

const websiteInfo = inject<Ref<WebsiteInfo | null>>('websiteInfo', ref(null))
const isMobileMenuOpen = ref(false)
const isDarkTheme = ref(false)
const router = useRouter()

const toggleTheme = () => {
  isDarkTheme.value = !isDarkTheme.value
  document.documentElement.classList.toggle('dark-theme', isDarkTheme.value)
  localStorage.setItem('dark-theme', isDarkTheme.value ? 'true' : 'false')
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value

  if (isMobileMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  document.body.style.overflow = ''
}
</script>

<style lang="scss" scoped>
.header {
  position: sticky;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--header-height);
  background-color: var(--card-bg);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  z-index: 100;

  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;
  }

  .logo {
    a {
      display: flex;
      align-items: center;

      img {
        height: 40px;
        border-radius: 0;
      }

      h1 {
        margin: 0;
        font-size: 1.5rem;
        font-weight: 700;
        background: linear-gradient(
          135deg,
          var(--primary-color),
          var(--secondary-color)
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
    }
  }

  .nav-menu {
    ul {
      display: flex;
      list-style: none;
      gap: 1.5rem;

      li {
        a {
          display: flex;
          align-items: center;
          font-size: 1rem;
          color: var(--text-color);
          font-weight: 500;
          padding: 0.5rem 0;
          position: relative;

          &::after {
            content: '';
            position: absolute;
            left: 0;
            bottom: 0;
            width: 0;
            height: 2px;
            background: linear-gradient(
              to right,
              var(--primary-color),
              var(--secondary-color)
            );
            transition: width 0.3s ease;
          }

          &:hover,
          &.active {
            color: var(--primary-color);

            &::after {
              width: 100%;
            }
          }

          .nav-icon {
            margin-right: 0.3rem;
          }
        }
      }
    }
  }

  .mobile-toggle {
    display: none;
    cursor: pointer;
  }

  .mobile-menu {
    display: none;
    position: fixed;
    top: var(--header-height);
    left: 0;
    width: 100%;
    height: calc(100vh - var(--header-height));
    background-color: var(--card-bg);
    padding: 1rem;
    z-index: 99;
    animation: fadeIn 0.3s ease;

    ul {
      list-style: none;

      li {
        margin-bottom: 1rem;

        a {
          display: flex;
          align-items: center;
          font-size: 1.2rem;
          color: var(--text-color);
          padding: 0.8rem 0;

          .nav-icon {
            margin-right: 0.5rem;
            font-size: 1.4rem;
          }

          &:hover,
          &.active {
            color: var(--primary-color);
          }
        }
      }
    }
  }
}

.hamburger {
  width: 30px;
  height: 20px;
  position: relative;

  span {
    display: block;
    position: absolute;
    height: 2px;
    width: 100%;
    background: var(--text-color);
    border-radius: 4px;
    transition: all 0.3s ease;

    &:nth-child(1) {
      top: 0;
    }

    &:nth-child(2) {
      top: 9px;
    }

    &:nth-child(3) {
      top: 18px;
    }
  }

  &.is-active {
    span {
      &:nth-child(1) {
        transform: rotate(45deg);
        top: 9px;
      }

      &:nth-child(2) {
        opacity: 0;
      }

      &:nth-child(3) {
        transform: rotate(-45deg);
        top: 9px;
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

@media (max-width: 768px) {
  .header {
    .nav-menu {
      display: none;
    }

    .mobile-toggle {
      display: block;
    }

    .mobile-menu {
      display: block;
    }
  }
}
</style>
