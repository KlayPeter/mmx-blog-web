<template>
  <div class="tags-page">
    <div class="tags-header">
      <h1 class="tags-title">标签云</h1>
      <p class="tags-subtitle">探索各种分类的博客文章</p>
    </div>

    <div class="tags-container" v-if="tags.length > 0">
      <div 
        v-for="tag in tags" 
        :key="tag.id" 
        class="tag-card"
      >
        <NuxtLink :to="`/tags/${tag.id}`" class="tag-card-inner">
          <div class="tag-color" :style="{ backgroundColor: tag.color }"></div>
          <div class="tag-content">
            <h3 class="tag-name">{{ tag.name }}</h3>
            <div class="tag-meta">
              <div class="tag-count">
                <span class="icon">📃</span>
                <span>{{ tag.num }}篇文章</span>
              </div>
              <div class="tag-date">
                <span class="icon">📅</span>
                <span>{{ formatDate(tag.date) }}</span>
              </div>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>

    <div class="loading-state" v-if="isLoading">
      <div class="loading-spinner"></div>
      <span>加载中...</span>
    </div>

    <div class="no-data" v-if="!isLoading && tags.length === 0">
      <div class="no-data-icon">🏷️</div>
      <p>暂无标签</p>
      <NuxtLink to="/" class="back-btn">返回首页</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useApi } from '~/composables/useApi'
import { formatDate } from '~/utils/helpers'

const { getTags } = useApi()

const tags = ref([])
const isLoading = ref(true)

const fetchTags = async () => {
  isLoading.value = true

  try {
    const res = await getTags()
    if (res.code === 200) {
      tags.value = res.data
    }
  } catch (error) {
    console.error('获取标签列表失败:', error)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchTags()
})
</script>

<style lang="scss" scoped>
.tags-page {
  padding-bottom: 3rem;
}

.tags-header {
  margin-bottom: 3rem;
  text-align: center;

  .tags-title {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    position: relative;
    display: inline-block;

    &::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 50%;
      transform: translateX(-50%);
      width: 80px;
      height: 3px;
      background: linear-gradient(
        to right,
        var(--primary-color),
        var(--secondary-color)
      );
      border-radius: 3px;
    }
  }

  .tags-subtitle {
    font-size: 1.2rem;
    color: var(--text-light);
  }
}

.tags-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.tag-card {
  background-color: var(--card-bg);
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: var(--card-shadow);
  transition: all var(--transition-speed);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);

    .tag-card-inner {
      .tag-color {
        height: 12px;
      }
    }
  }

  .tag-card-inner {
    display: flex;
    flex-direction: column;
    height: 100%;
    color: var(--text-color);
  }

  .tag-color {
    height: 8px;
    width: 100%;
    transition: height var(--transition-speed);
  }

  .tag-content {
    padding: 1.5rem;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .tag-name {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: var(--text-color);
  }

  .tag-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    font-size: 0.9rem;
    color: var(--text-light);

    .tag-count,
    .tag-date {
      display: flex;
      align-items: center;

      .icon {
        margin-right: 0.5rem;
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

.no-data {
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
  .tags-header {
    margin-bottom: 2rem;

    .tags-title {
      font-size: 2rem;
    }

    .tags-subtitle {
      font-size: 1rem;
    }
  }
}
</style> 