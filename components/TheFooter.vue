<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-logo">
          <NuxtLink to="/">
            <img
              v-if="websiteInfo?.logo"
              :src="websiteInfo.logo"
              alt="网站Logo"
            />
            <h2 v-else>{{ websiteInfo?.title || 'MMX博客' }}</h2>
          </NuxtLink>
          <p v-if="websiteInfo?.description">{{ websiteInfo?.description }}</p>
        </div>

        <div class="footer-links">
          <div class="footer-section">
            <h3>导航</h3>
            <ul>
              <li><NuxtLink to="/">首页</NuxtLink></li>
              <li><NuxtLink to="/categories">分类</NuxtLink></li>
              <li><NuxtLink to="/tags">标签</NuxtLink></li>
              <li><NuxtLink to="/about">关于</NuxtLink></li>
            </ul>
          </div>

          <div class="footer-section">
            <h3>联系方式</h3>
            <ul>
              <li v-if="websiteInfo?.contactEmail">
                <a :href="`mailto:${websiteInfo.contactEmail}`" target="_blank">
                  <span class="icon">✉️</span> {{ websiteInfo.contactEmail }}
                </a>
              </li>
              <li v-if="websiteInfo?.contactQQ">
                <span class="icon">🐧</span> {{ websiteInfo.contactQQ }}
              </li>
              <li v-if="websiteInfo?.contactWechat">
                <span class="icon">💬</span> {{ websiteInfo.contactWechat }}
              </li>
              <li v-if="websiteInfo?.contactGithub">
                <a :href="websiteInfo.contactGithub" target="_blank">
                  <span class="icon">🐱</span> GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p v-if="websiteInfo?.recordNumber" class="record-number">
          {{ websiteInfo.recordNumber }}
        </p>
        <p class="copyright">
          © {{ new Date().getFullYear() }}
          {{ websiteInfo?.title || 'MMX博客' }}. All Rights Reserved.
        </p>
      </div>
    </div>

    <div class="footer-wave">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path
          fill="var(--card-bg)"
          fill-opacity="1"
          d="M0,96L48,128C96,160,192,224,288,224C384,224,480,160,576,149.3C672,139,768,181,864,181.3C960,181,1056,139,1152,117.3C1248,96,1344,96,1392,96L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
        ></path>
      </svg>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref, onMounted,inject } from 'vue'
import type { Ref } from 'vue'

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

// 注入站点信息
const websiteInfo = inject<Ref<WebsiteInfo | null>>('websiteInfo', ref(null))
</script>

<style lang="scss" scoped>
.footer {
  position: relative;
  background-color: var(--primary-color);
  color: white;
  padding-top: 6rem;
  padding-bottom: 2rem;
  margin-top: 4rem;

  a {
    color: rgba(255, 255, 255, 0.8);

    &:hover {
      color: white;
    }
  }

  .footer-wave {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    transform: translateY(-99%);
    z-index: -1;
  }

  .footer-content {
    display: flex;
    flex-wrap: wrap;
    gap: 3rem;
    margin-bottom: 3rem;
  }

  .footer-logo {
    flex: 1;
    min-width: 300px;

    a {
      display: inline-flex;
      align-items: center;
      margin-bottom: 1rem;

      img {
        height: 40px;
        border-radius: 0;
      }

      h2 {
        margin: 0;
        font-size: 1.5rem;
        color: white;
      }
    }

    p {
      opacity: 0.8;
      line-height: 1.6;
    }
  }

  .footer-links {
    flex: 2;
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
  }

  .footer-section {
    flex: 1;
    min-width: 200px;

    h3 {
      margin-bottom: 1.2rem;
      font-size: 1.2rem;
      position: relative;
      padding-bottom: 0.5rem;

      &::after {
        content: '';
        position: absolute;
        left: 0;
        bottom: 0;
        width: 30px;
        height: 2px;
        background-color: white;
      }
    }

    ul {
      list-style: none;

      li {
        margin-bottom: 0.8rem;

        a,
        span {
          display: inline-flex;
          align-items: center;

          .icon {
            margin-right: 0.5rem;
          }
        }
      }
    }
  }

  .footer-bottom {
    text-align: center;
    padding-top: 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.1);

    .record-number {
      margin-bottom: 0.5rem;
      opacity: 0.7;
    }

    .copyright {
      opacity: 0.7;
      font-size: 0.9rem;
    }
  }
}

@media (max-width: 768px) {
  .footer {
    padding-top: 4rem;

    .footer-content {
      flex-direction: column;
      gap: 2rem;
    }

    .footer-logo,
    .footer-links,
    .footer-section {
      min-width: 100%;
    }
  }
}
</style>
