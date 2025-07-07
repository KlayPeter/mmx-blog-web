<template>
  <div class="about-page">
    <div v-if="about" class="about-content">
      <div class="about-header">
        <h1 class="about-title">关于我</h1>
        <div class="about-subtitle" v-if="about.subtitle">
          {{ about.subtitle }}
        </div>
        <div class="last-updated" v-if="about.updateTime">
          最后更新：{{ formatDate(about.updateTime) }}
        </div>
      </div>

      <div class="about-body">
        <div class="author-info" v-if="about.authorInfo">
          <div class="author-avatar">
            <img
              :src="about.authorInfo.avatar || '/avatar.jpg'"
              alt="作者头像"
            />
          </div>
          <div class="author-details">
            <h2 class="author-name">{{ about.authorInfo.name }}</h2>
            <p class="author-bio">{{ about.authorInfo.bio }}</p>
            <div class="author-social" v-if="about.authorInfo.social">
              <a
                v-for="(link, index) in about.authorInfo.social"
                :key="index"
                :href="link.url"
                target="_blank"
                class="social-link"
              >
                <span class="social-icon">{{ link.icon }}</span>
                <span class="social-name">{{ link.name }}</span>
              </a>
            </div>
          </div>
        </div>

        <div class="about-text" v-if="about.content">
          <div v-html="about.content"></div>
        </div>

        <div
          class="about-sections"
          v-if="about.sections && about.sections.length"
        >
          <div
            v-for="(section, index) in about.sections"
            :key="index"
            class="about-section"
          >
            <h3 class="section-title">{{ section.title }}</h3>
            <div class="section-content" v-html="section.content"></div>
          </div>
        </div>

        <!-- 添加技能展示部分 -->
        <div class="skills-section">
          <h3 class="section-title">我的技能</h3>
          <div class="skills-container">
            <div class="skill-category">
              <h4 class="category-title">前端开发</h4>
              <div class="skills-list">
                <div class="skill-item">
                  <div class="skill-name">HTML5 / CSS3</div>
                  <div class="skill-bar">
                    <div class="skill-progress" style="width: 95%"></div>
                  </div>
                </div>
                <div class="skill-item">
                  <div class="skill-name">JavaScript / TypeScript</div>
                  <div class="skill-bar">
                    <div class="skill-progress" style="width: 90%"></div>
                  </div>
                </div>
                <div class="skill-item">
                  <div class="skill-name">Vue.js / Nuxt.js</div>
                  <div class="skill-bar">
                    <div class="skill-progress" style="width: 88%"></div>
                  </div>
                </div>
                <div class="skill-item">
                  <div class="skill-name">React / Next.js</div>
                  <div class="skill-bar">
                    <div class="skill-progress" style="width: 85%"></div>
                  </div>
                </div>
                <div class="skill-item">
                  <div class="skill-name">SCSS / TailwindCSS</div>
                  <div class="skill-bar">
                    <div class="skill-progress" style="width: 92%"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="skill-category">
              <h4 class="category-title">后端开发</h4>
              <div class="skills-list">
                <div class="skill-item">
                  <div class="skill-name">Node.js / Express</div>
                  <div class="skill-bar">
                    <div class="skill-progress" style="width: 80%"></div>
                  </div>
                </div>
                <div class="skill-item">
                  <div class="skill-name">MongoDB / MySQL</div>
                  <div class="skill-bar">
                    <div class="skill-progress" style="width: 75%"></div>
                  </div>
                </div>
                <div class="skill-item">
                  <div class="skill-name">RESTful API设计</div>
                  <div class="skill-bar">
                    <div class="skill-progress" style="width: 85%"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="skill-category">
              <h4 class="category-title">工具 & 其他</h4>
              <div class="skills-list">
                <div class="skill-item">
                  <div class="skill-name">Git / GitHub</div>
                  <div class="skill-bar">
                    <div class="skill-progress" style="width: 90%"></div>
                  </div>
                </div>
                <div class="skill-item">
                  <div class="skill-name">Webpack / Vite</div>
                  <div class="skill-bar">
                    <div class="skill-progress" style="width: 82%"></div>
                  </div>
                </div>
                <div class="skill-item">
                  <div class="skill-name">Docker基础</div>
                  <div class="skill-bar">
                    <div class="skill-progress" style="width: 70%"></div>
                  </div>
                </div>
                <div class="skill-item">
                  <div class="skill-name">UI/UX设计</div>
                  <div class="skill-bar">
                    <div class="skill-progress" style="width: 75%"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 添加个人经历时间线 -->
        <div class="timeline-section">
          <h3 class="section-title">我的经历</h3>
          <div class="timeline">
            <div class="timeline-item">
              <div class="timeline-marker"></div>
              <div class="timeline-content">
                <div class="timeline-date">2022 - 至今</div>
                <h4 class="timeline-title">高级前端开发工程师</h4>
                <p class="timeline-company">某科技有限公司</p>
                <p class="timeline-description">
                  负责公司核心产品的前端架构设计和开发工作，主导了多个重要项目，
                  优化了开发流程，提高了团队工作效率。使用Vue.js和Nuxt.js构建高性能、
                  可扩展的Web应用，引入现代化的开发工具和最佳实践。
                </p>
              </div>
            </div>

            <div class="timeline-item">
              <div class="timeline-marker"></div>
              <div class="timeline-content">
                <div class="timeline-date">2020 - 2022</div>
                <h4 class="timeline-title">前端开发工程师</h4>
                <p class="timeline-company">某网络科技公司</p>
                <p class="timeline-description">
                  参与多个大型Web应用的开发，负责UI组件库的设计和实现，
                  优化前端性能，提升用户体验。使用React和相关技术栈进行开发，
                  同时负责前端团队的技术分享和新人培训工作。
                </p>
              </div>
            </div>

            <div class="timeline-item">
              <div class="timeline-marker"></div>
              <div class="timeline-content">
                <div class="timeline-date">2018 - 2020</div>
                <h4 class="timeline-title">初级前端开发</h4>
                <p class="timeline-company">某创业公司</p>
                <p class="timeline-description">
                  主要负责公司产品的前端页面开发和维护，参与需求分析和产品设计，
                  使用HTML5、CSS3和JavaScript构建用户界面，与后端团队协作完成功能开发。
                </p>
              </div>
            </div>

            <div class="timeline-item">
              <div class="timeline-marker"></div>
              <div class="timeline-content">
                <div class="timeline-date">2014 - 2018</div>
                <h4 class="timeline-title">计算机科学与技术专业</h4>
                <p class="timeline-company">某知名大学</p>
                <p class="timeline-description">
                  学习计算机基础理论和实践技能，参与多个校园项目和比赛，获得优秀毕业生称号。
                  在校期间自学前端开发技术，并参与开源项目贡献代码。
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- 联系方式部分 -->
        <div class="contact-section">
          <h3 class="section-title">联系我</h3>
          <div class="contact-cards">
            <div class="contact-card">
              <div class="contact-icon">📧</div>
              <h4 class="contact-type">邮箱</h4>
              <p class="contact-value">kt_mmxyy2377@qq.com</p>
            </div>

            <div class="contact-card">
              <div class="contact-icon">🌐</div>
              <h4 class="contact-type">GitHub</h4>
              <p class="contact-value">
                <a href="https://github.com/klaypeter" target="_blank"
                  >klaypeter</a
                >
              </p>
            </div>

            <div class="contact-card">
              <div class="contact-icon">💬</div>
              <h4 class="contact-type">微信</h4>
              <p class="contact-value">mmxblog</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="loading-state" v-if="isLoading">
      <div class="loading-spinner"></div>
      <span>加载中...</span>
    </div>

    <div class="no-data" v-if="!isLoading && !about">
      <div class="no-data-icon">📄</div>
      <p>暂无关于页面内容</p>
      <NuxtLink to="/" class="back-btn">返回首页</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useApi } from '~/composables/useApi'
import { formatDate } from '~/utils/helpers'
import type { AboutPage } from '~/types/models'

const { getAbout } = useApi()

const about = ref<AboutPage | null>(null)
const isLoading = ref(true)

const fetchAboutPage = async () => {
  isLoading.value = true

  try {
    const res = await getAbout()
    if (res.code === 200) {
      about.value = res.data
    } else {
      // 如果API没有返回数据，使用默认数据（方便开发调试）
      about.value = {
        title: '关于我',
        subtitle: '一名热爱艺术与技术的前端开发工程师',
        updateTime: new Date().toISOString(),
        authorInfo: {
          name: 'MMX',
          avatar: '/avatar.jpg',
          bio: '热爱前端开发和设计，致力于创造美观且实用的Web应用，拥有多年开发经验。',
          social: [
            {
              name: 'GitHub',
              url: 'https://github.com/klaypeter',
              icon: '🔗',
            },
            {
              name: '掘金',
              url: 'https://juejin.cn/user/12345678',
              icon: '✍️',
            },
          ],
        },
        content: `
          <p>欢迎来到我的个人博客！我是一名专注于前端开发的工程师，热爱技术与艺术的结合。</p>
          <p>我相信优秀的用户界面不仅仅是漂亮的外表，更是流畅的交互和优质的用户体验。在我的职业生涯中，我一直致力于提升自己在这方面的能力，不断学习新的技术和设计理念。</p>
          <p>这个博客是我分享技术心得、设计灵感以及个人成长的地方。希望我的文章能够帮助到同样热爱前端开发的你！</p>
        `,
      }
    }
  } catch (error) {
    console.error('获取关于页面失败:', error)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchAboutPage()
})
</script>

<style lang="scss" scoped>
.about-page {
  padding-bottom: 3rem;
}

.about-content {
  background-color: var(--card-bg);
  border-radius: var(--border-radius);
  box-shadow: var(--card-shadow);
  overflow: hidden;
}

.about-header {
  padding: 3rem 2rem;
  background: linear-gradient(
    135deg,
    var(--primary-color) 0%,
    var(--secondary-color) 100%
  );
  color: white;
  position: relative;
  text-align: center;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.1) 0%,
      rgba(255, 255, 255, 0) 100%
    );
  }

  .about-title {
    font-size: 3rem;
    margin-bottom: 1rem;
    position: relative;
    z-index: 2;
  }

  .about-subtitle {
    font-size: 1.2rem;
    opacity: 0.9;
    margin-bottom: 1rem;
    position: relative;
    z-index: 2;
  }

  .last-updated {
    font-size: 0.9rem;
    opacity: 0.7;
    font-style: italic;
    position: relative;
    z-index: 2;
  }
}

.about-body {
  padding: 2rem;
}

.author-info {
  display: flex;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border-color);

  .author-avatar {
    width: 150px;
    height: 150px;
    flex-shrink: 0;
    margin-right: 2rem;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
  }

  .author-details {
    flex: 1;
  }

  .author-name {
    font-size: 1.8rem;
    margin-bottom: 0.8rem;
    color: var(--text-color);
  }

  .author-bio {
    font-size: 1.1rem;
    color: var(--text-light);
    margin-bottom: 1.5rem;
    line-height: 1.6;
  }

  .author-social {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;

    .social-link {
      display: flex;
      align-items: center;
      padding: 0.5rem 1rem;
      background-color: #f5f5f5;
      border-radius: 20px;
      color: var(--text-color);
      transition: all var(--transition-speed);

      &:hover {
        background-color: var(--primary-color);
        color: white;
        transform: translateY(-3px);
      }

      .social-icon {
        margin-right: 0.5rem;
        font-size: 1.2rem;
      }
    }
  }
}

.about-text {
  margin-bottom: 2rem;
  line-height: 1.8;
  font-size: 1.1rem;
  color: var(--text-color);

  p {
    margin-bottom: 1.5rem;
  }

  h2,
  h3,
  h4 {
    margin: 2rem 0 1rem;
  }

  ul,
  ol {
    margin-bottom: 1.5rem;
    padding-left: 2rem;
  }

  a {
    color: var(--primary-color);
    text-decoration: underline;
    transition: color var(--transition-speed);

    &:hover {
      color: var(--secondary-color);
    }
  }

  blockquote {
    border-left: 4px solid var(--primary-color);
    padding-left: 1rem;
    margin-left: 0;
    margin-right: 0;
    font-style: italic;
    color: var(--text-light);
  }

  code {
    background-color: #f5f5f5;
    padding: 0.2rem 0.4rem;
    border-radius: 3px;
    font-family: monospace;
  }

  pre {
    background-color: #2d2d2d;
    color: #f8f8f2;
    padding: 1rem;
    border-radius: 5px;
    overflow-x: auto;
    margin-bottom: 1.5rem;

    code {
      background-color: transparent;
      padding: 0;
      color: inherit;
    }
  }
}

.about-sections {
  .about-section {
    margin-bottom: 3rem;

    &:last-child {
      margin-bottom: 0;
    }

    .section-title {
      font-size: 1.8rem;
      margin-bottom: 1.5rem;
      position: relative;
      padding-left: 1.5rem;

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0.5rem;
        width: 4px;
        height: 70%;
        background-color: var(--primary-color);
        border-radius: 2px;
      }
    }

    .section-content {
      line-height: 1.8;
      color: var(--text-color);
    }
  }
}

// 技能部分的样式
.skills-section {
  margin-bottom: 3rem;

  .skills-container {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .skill-category {
    .category-title {
      font-size: 1.3rem;
      margin-bottom: 1rem;
      color: var(--text-color);
      padding-bottom: 0.5rem;
      border-bottom: 1px dashed var(--border-color);
    }
  }

  .skills-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .skill-item {
    .skill-name {
      font-weight: 500;
      margin-bottom: 0.4rem;
      color: var(--text-color);
    }

    .skill-bar {
      height: 8px;
      background-color: rgba(0, 0, 0, 0.05);
      border-radius: 4px;
      overflow: hidden;

      .skill-progress {
        height: 100%;
        background: linear-gradient(
          90deg,
          var(--primary-color) 0%,
          var(--secondary-color) 100%
        );
        border-radius: 4px;
      }
    }
  }
}

// 时间线样式
.timeline-section {
  margin-bottom: 3rem;

  .timeline {
    position: relative;
    padding-left: 2rem;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 2px;
      background-color: rgba(var(--primary-rgb), 0.2);
    }
  }

  .timeline-item {
    position: relative;
    padding-bottom: 2.5rem;

    &:last-child {
      padding-bottom: 0;
    }

    .timeline-marker {
      position: absolute;
      left: -2rem;
      top: 0;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background-color: var(--primary-color);
      border: 3px solid var(--card-bg);
      box-shadow: 0 0 0 3px rgba(var(--primary-rgb), 0.2);
      z-index: 2;
    }

    .timeline-content {
      position: relative;
      padding: 1.5rem;
      background-color: rgba(var(--primary-rgb), 0.05);
      border-radius: var(--border-radius);
      transition: transform var(--transition-speed);

      &:hover {
        transform: translateX(5px);
      }

      .timeline-date {
        display: inline-block;
        padding: 0.3rem 0.8rem;
        background-color: var(--primary-color);
        color: white;
        border-radius: 4px;
        font-size: 0.9rem;
        font-weight: 500;
        margin-bottom: 1rem;
      }

      .timeline-title {
        font-size: 1.3rem;
        margin-bottom: 0.3rem;
        color: var(--text-color);
      }

      .timeline-company {
        color: var(--text-light);
        font-style: italic;
        margin-bottom: 1rem;
      }

      .timeline-description {
        line-height: 1.6;
        color: var(--text-color);
      }
    }
  }
}

// 联系方式样式
.contact-section {
  .contact-cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1.5rem;
    margin-top: 2rem;
  }

  .contact-card {
    padding: 1.5rem;
    background-color: var(--card-bg);
    border-radius: var(--border-radius);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
    text-align: center;
    transition: transform var(--transition-speed),
      box-shadow var(--transition-speed);

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
    }

    .contact-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .contact-type {
      font-size: 1.2rem;
      color: var(--text-color);
      margin-bottom: 0.5rem;
    }

    .contact-value {
      color: var(--primary-color);
      font-weight: 500;

      a {
        color: inherit;
        text-decoration: none;
        border-bottom: 1px dashed currentColor;

        &:hover {
          border-bottom-style: solid;
        }
      }
    }
  }
}

.loading-state,
.no-data {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  padding: 3rem;
  text-align: center;
}

.loading-state {
  .loading-spinner {
    width: 50px;
    height: 50px;
    border: 4px solid var(--primary-color);
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 1rem;
  }
}

.no-data {
  .no-data-icon {
    font-size: 5rem;
    margin-bottom: 1.5rem;
    opacity: 0.5;
  }

  p {
    font-size: 1.5rem;
    color: var(--text-light);
    margin-bottom: 2rem;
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
  .about-header {
    padding: 2rem 1.5rem;

    .about-title {
      font-size: 2.5rem;
    }
  }

  .author-info {
    flex-direction: column;
    text-align: center;

    .author-avatar {
      margin-right: 0;
      margin-bottom: 1.5rem;
    }

    .author-social {
      justify-content: center;
    }
  }

  .contact-cards {
    grid-template-columns: 1fr;
  }
}
</style>
