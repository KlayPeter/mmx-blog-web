<template>
  <div class="categories-page">
    <h1 class="page-title">分类</h1>

    <div class="categories-grid" v-if="categories.length > 0">
      <div
        v-for="category in categories"
        :key="category.id"
        class="category-card"
      >
        <NuxtLink
          :to="`/categories/${category.id}`"
          :style="{ backgroundColor: category.color }"
          class="category-card-inner"
        >
          <h2 class="category-name">{{ category.name }}</h2>
          <div class="category-meta">
            <div class="category-count">{{ category.num }}篇文章</div>
            <div class="category-date">{{ formatDate(category.date) }}</div>
          </div>
        </NuxtLink>
      </div>
    </div>

    <div class="no-categories" v-else-if="!isLoading">
      <div class="no-data-icon">🗃️</div>
      <p>暂无分类</p>
    </div>

    <div class="loading-state" v-if="isLoading">
      <div class="loading-spinner"></div>
      <span>加载分类中...</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useApi } from '~/composables/useApi'
import { formatDate } from '~/utils/helpers'

const { getCategories } = useApi()
const categories = ref([])
const isLoading = ref(true)

// 获取分类列表
const fetchCategories = async () => {
  isLoading.value = true

  try {
    const res = await getCategories()

    if (res.code === 200) {
      categories.value = res.data
    }
  } catch (error) {
    console.error('获取分类列表失败:', error)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchCategories()
})
</script>

<style lang="scss" scoped>
.categories-page {
  padding-bottom: 3rem;
}

.page-title {
  margin-bottom: 2rem;
  position: relative;
  display: inline-block;
  font-size: 2rem;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -10px;
    width: 100%;
    height: 4px;
    background: linear-gradient(
      to right,
      var(--primary-color),
      var(--secondary-color)
    );
    border-radius: 4px;
  }
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
}

.category-card {
  height: 100%;

  .category-card-inner {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    color: white;
    padding: 2rem;
    border-radius: var(--border-radius);
    transition: all var(--transition-speed);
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
      z-index: 1;
    }

    &:hover {
      transform: translateY(-10px);
      box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);

      &::after {
        transform: translate(-50%, -50%) scale(1);
        opacity: 0.05;
      }
    }

    &::after {
      content: '🗂️';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0.5);
      font-size: 10rem;
      opacity: 0;
      transition: all 0.8s ease;
      z-index: 0;
    }
  }

  .category-name {
    font-size: 1.8rem;
    margin-bottom: 1rem;
    position: relative;
    z-index: 2;
  }

  .category-meta {
    font-size: 0.9rem;
    opacity: 0.8;
    position: relative;
    z-index: 2;

    .category-count {
      font-weight: 600;
      margin-bottom: 0.3rem;
    }

    .category-date {
      font-style: italic;
    }
  }
}

.loading-state,
.no-categories {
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

.no-categories {
  .no-data-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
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

@media (max-width: 768px) {
  .categories-grid {
    grid-template-columns: 1fr;
  }
}
</style>
