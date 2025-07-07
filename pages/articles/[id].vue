<template>
  <div class="article-detail">
    <div v-if="article" class="article-content">
      <!-- 文章头部信息 -->
      <div class="article-header">
        <h1 class="article-title">{{ article?.title }}</h1>

        <div class="article-meta">
          <div class="meta-item">
            <span class="icon">👤</span>
            <span>{{ article?.author }}</span>
          </div>
          <div class="meta-item">
            <span class="icon">📅</span>
            <span>{{ formatDate(article?.date || '') }}</span>
          </div>
          <div class="meta-item">
            <span class="icon">👁️</span>
            <span>{{ article?.readNum }}</span>
          </div>
          <div class="meta-item">
            <span class="icon">❤️</span>
            <span>{{ article?.likes || 0 }}</span>
          </div>
        </div>

        <div class="article-categories-tags">
          <div class="article-category" v-if="article?.categoryName">
            <NuxtLink
              :to="`/categories/${article?.categoryId}`"
              class="category-badge"
              :style="{ backgroundColor: article?.categoryColor }"
            >
              {{ article?.categoryName }}
            </NuxtLink>
          </div>

          <div class="article-tags" v-if="article?.tagId">
            <NuxtLink
              v-for="tagId in parseTagIds(article?.tagId || '')"
              :key="tagId"
              :to="`/tags/${tagId}`"
              class="tag-badge"
              :style="{ backgroundColor: getTagColor(tagId) }"
            >
              {{ getTagName(tagId) }}
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- 文章图片展示 -->
      <div
        class="article-images"
        v-if="article?.imgList && article.imgList.length > 0"
      >
        <div
          class="image-wrapper"
          v-for="(img, index) in article.imgList"
          :key="index"
        >
          <img
            :src="getValidImageUrl(img)"
            :alt="`${article?.title} - 图片${index + 1}`"
          />
        </div>
      </div>

      <!-- 文章主体内容 -->
      <div class="article-body">
        <div class="markdown-content" v-html="article?.htmlContent || ''"></div>
      </div>

      <!-- 文章底部 -->
      <div class="article-footer">
        <div class="article-actions">
          <button class="action-btn like-btn" @click="handleLike">
            <span class="icon">❤️</span>
            <span>喜欢</span>
          </button>

          <button class="action-btn share-btn" @click="handleShare">
            <span class="icon">🔗</span>
            <span>分享</span>
          </button>
        </div>
        <!-- 上一篇/下一篇导航 -->
        <div class="article-navigation">
          <div class="prev-article" v-if="prevArticleData">
            <NuxtLink :to="`/articles/${prevArticleData.id}`">
              <span class="nav-label">上一篇</span>
              <span class="nav-title">{{ prevArticleData.title }}</span>
            </NuxtLink>
          </div>
          <div v-else class="prev-article disabled">
            <div class="empty-nav">
              <span class="nav-label">上一篇</span>
              <span class="nav-title">没有更多文章</span>
            </div>
          </div>

          <div class="next-article" v-if="nextArticleData">
            <NuxtLink :to="`/articles/${nextArticleData.id}`">
              <span class="nav-label">下一篇</span>
              <span class="nav-title">{{ nextArticleData.title }}</span>
            </NuxtLink>
          </div>
          <div v-else class="next-article disabled">
            <div class="empty-nav">
              <span class="nav-label">下一篇</span>
              <span class="nav-title">没有更多文章</span>
            </div>
          </div>
        </div>
        <!-- 点赞弹窗 -->
        <div
          class="like-popup"
          v-if="showLikePopup"
          @click="showLikePopup = false"
        >
          <div class="popup-content" @click.stop>
            <div class="popup-message">
              谢谢你的喜欢<br />
              {{ currentLoveMessage }}
            </div>
            <button class="popup-close" @click="showLikePopup = false">
              关闭
            </button>
          </div>
        </div>

        <!-- 分享提示 -->
        <div class="share-toast" :class="{ show: showShareToast }">
          链接已复制到剪贴板
        </div>
      </div>

      <!-- 评论区 -->
      <!-- <div class="article-comments">
        <h2 class="comments-title">
          <span class="icon">💬</span>
          评论区
        </h2>

        <div class="comment-form">
          <div class="form-header">
            <div class="form-group">
              <input
                v-model="commentForm.froms"
                type="text"
                class="form-input"
                placeholder="你的昵称"
              />
            </div>
            <div class="form-group">
              <input
                v-model="commentForm.email"
                type="email"
                class="form-input"
                placeholder="你的邮箱（不会公开）"
              />
            </div>
          </div>

          <div class="form-group">
            <textarea
              v-model="commentForm.content"
              class="form-textarea"
              placeholder="发表你的看法..."
              rows="4"
            ></textarea>
          </div>

          <div class="form-actions">
            <button
              class="submit-btn"
              @click="submitComment"
              :disabled="isSubmitting"
            >
              {{ isSubmitting ? '提交中...' : '发表评论' }}
            </button>
          </div>
        </div>

        <div class="comments-list" v-if="comments.length > 0">
          <div
            v-for="comment in comments"
            :key="comment.id"
            class="comment-item"
            :class="{ 'is-reply': comment.parentId }"
          >
            <div class="comment-avatar">
              <img :src="getValidAvatarUrl(comment)" :alt="comment.froms" />
            </div>

            <div class="comment-content">
              <div class="comment-info">
                <span class="comment-author">{{ comment.froms }}</span>
                <span v-if="comment.tos" class="comment-reply-to">
                  回复 <span class="reply-name">@{{ comment.tos }}</span>
                </span>
                <span class="comment-date">{{
                  formatDateTime(comment.date)
                }}</span>
              </div>

              <div class="comment-text">{{ comment.content }}</div>

              <div class="comment-actions">
                <button class="reply-btn" @click="replyToComment(comment)">
                  回复
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="no-comments" v-else>
          <p>暂无评论，快来抢沙发吧！</p>
        </div>
      </div> -->
    </div>

    <!-- 加载中状态 -->
    <div v-else-if="isLoading" class="loading-state">
      <div class="loading-spinner"></div>
      <span>文章加载中...</span>
    </div>

    <!-- 文章不存在 -->
    <div v-else class="article-not-found">
      <div class="not-found-icon">📝</div>
      <h2>文章不存在或已被删除</h2>
      <NuxtLink to="/" class="back-home">返回首页</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useApi } from '~/composables/useApi'
import { useStore } from '~/composables/useStore'
import { formatDate, formatDateTime, parseTagIds } from '~/utils/helpers'
import { marked } from 'marked'
import type { Article, Comment } from '~/types/models'

const route = useRoute()
const router = useRouter()
const articleId = computed(() => route.params.id as string)

const {
  getArticles,
  getArticleById,
  submitComment: apiSubmitComment,
  getComments,
} = useApi()

const { loadTags, getTagName, getTagColor } = useStore()

// 状态变量
const article = ref<Article | null>(null)
const allArticles = ref<Article[]>([])
const comments = ref<Comment[]>([])
const isLoading = ref(true)
const isSubmitting = ref(false)

// 评论表单
const commentForm = ref<Comment>({
  froms: '',
  email: '',
  content: '',
  date: '',
  articleId: '',
  avatar: '/images/avatar.jpg',
  parentId: null,
  toId: null,
  tos: '',
  id: '',
})

// 点赞相关状态
const showLikePopup = ref(false)
const currentLoveMessage = ref('')

// 分享相关状态
const showShareToast = ref(false)

// 土味情话列表
const loveMessages = [
  '愿你所有的期待都不负时光，愿你所遇到的每一个人都温暖如春。',
  '愿你以后的日子，满载幸福和光明，心想事成，梦想成真。',
  '每一份努力都不曾辜负，愿你永远拥有坚定与勇气。',
  '阳光灿烂的日子里，愿你生活如诗，心情如画。',
  '生活不必太多挣扎，顺其自然，愿你安然无恙。',
  '愿你的人生，像一朵盛开的花，经历过风雨，依然芬芳。',
  '无论生活多么忙碌，愿你内心依旧清澈，永远保持温柔。',
  '愿你走得再远，心底始终温暖如初，永远有爱的力量。',
  '每一个清晨，都是新的开始，愿你拥有无尽的动力去追寻梦想。',
  '愿你一生拥有不灭的希望，坚定的信念，向着明亮的未来走去。',
  '不管风雨如何，愿你心中永远有阳光。',
  '愿你勇敢做自己，拥有幸福，得到世界上最美好的爱。',
  '只愿你此生能够安好，内心坚定而柔软，像一棵在风中摇曳的树。',
  '愿你的人生，如诗般温暖，步伐轻盈，如梦如幻。',
  '愿你的每一天都比昨天更好，愿你每天醒来都笑得更灿烂。',
  '岁月不待人，时光从不慷慨，但你总能拥有属于你的美好。',
  '无论前路如何，愿你始终拥有与生俱来的光彩，照亮自己，也照亮别人。',
  '愿你带着勇气，背负梦想，去追寻属于你的远方。',
  '即使道路坎坷，也要相信，终有一天你会迎来属于你的春天。',
  '愿你拥有星光不问赶路人，时光不负有心人的人生。',
  '人生没有一条路是白走的，每一步都会成为你未来的力量，愿你坚强前行。',
]

// 点赞按钮点击处理
const handleLike = () => {
  // 随机选择一条土味情话
  const randomIndex = Math.floor(Math.random() * loveMessages.length)
  currentLoveMessage.value = loveMessages[randomIndex]
  showLikePopup.value = true
}

// 分享按钮点击处理
const handleShare = async () => {
  try {
    // 获取当前页面URL
    const currentUrl = window.location.href

    // 复制到剪贴板
    await navigator.clipboard.writeText(currentUrl)

    // 显示提示
    showShareToast.value = true

    // 3秒后隐藏提示
    setTimeout(() => {
      showShareToast.value = false
    }, 3000)
  } catch (err) {
    console.error('复制失败：', err)
    alert('复制链接失败，请手动复制')
  }
}

// 获取文章详情
const fetchArticleDetail = async () => {
  isLoading.value = true

  try {
    const res = await getArticleById(articleId.value)

    if (res.code === 200 && res.data) {
      article.value = res.data
      commentForm.value.articleId = article.value?.id || ''

      // 获取所有文章用于上一篇/下一篇导航
      const allRes = await getArticles({ page: 1, pageSize: 100 })
      if (allRes.code === 200) {
        allArticles.value = allRes.data.list
      }

      // 获取文章评论
      // await fetchComments()
    } else {
      article.value = null
    }
  } catch (error) {
    console.error('获取文章详情失败:', error)
    article.value = null
  } finally {
    isLoading.value = false
  }
}

// 获取评论列表
const fetchComments = async () => {
  try {
    const res = await getComments({
      articleId: articleId.value,
      type: 'article',
    })

    if (res.code === 200) {
      comments.value = res.data
    }
  } catch (error) {
    console.error('获取评论失败:', error)
  }
}

// 获取标签列表
const fetchTags = async () => {
  await loadTags()
}

// 提交评论
// const submitComment = async () => {
//   if (
//     !commentForm.value.froms ||
//     !commentForm.value.email ||
//     !commentForm.value.content
//   ) {
//     alert('请填写昵称、邮箱和评论内容')
//     return
//   }

//   isSubmitting.value = true

//   try {
//     commentForm.value.date = new Date().toISOString()

//     const res = await apiSubmitComment(commentForm.value)

//     if (res.code === 200) {
//       alert('评论提交成功')

//       // 重置表单
//       commentForm.value = {
//         froms: '',
//         email: '',
//         content: '',
//         date: '',
//         articleId: article.value?.id || '',
//         avatar: '/images/avatar.jpg',
//         parentId: null,
//         toId: null,
//         tos: '',
//         id: '',
//       }

//       // 重新获取评论列表
//       // await fetchComments()
//     } else {
//       alert('评论提交失败: ' + res.msg)
//     }
//   } catch (error) {
//     console.error('提交评论失败:', error)
//     alert('评论提交失败，请稍后再试')
//   } finally {
//     isSubmitting.value = false
//   }
// }

// 回复评论
const replyToComment = (comment: Comment) => {
  commentForm.value.parentId = comment.id
  commentForm.value.toId = comment.id
  commentForm.value.tos = comment.froms

  // 滚动到评论表单
  document
    .querySelector('.comment-form')
    ?.scrollIntoView({ behavior: 'smooth' })
}

// 上一篇文章
const prevArticleData = computed(() => {
  if (!article.value || allArticles.value.length === 0) return null

  const currentIndex = allArticles.value.findIndex(
    (a: Article) => a.id === article.value?.id
  )
  if (currentIndex === -1 || currentIndex === 0) return null

  return allArticles.value[currentIndex - 1]
})

// 下一篇文章
const nextArticleData = computed(() => {
  if (!article.value || allArticles.value.length === 0) return null

  const currentIndex = allArticles.value.findIndex(
    (a: Article) => a.id === article.value?.id
  )
  if (currentIndex === -1 || currentIndex === allArticles.value.length - 1)
    return null

  return allArticles.value[currentIndex + 1]
})

// 获取有效的图片URL
const getValidImageUrl = (url: string) => {
  if (!url || url.trim() === '') return '/article_pic.jpg'

  // 检查URL是否是绝对路径（包含http或https前缀）
  if (url.startsWith('http://') || url.startsWith('https://')) {
    try {
      new URL(url)
      return url
    } catch (e) {
      return '/article_pic.jpg'
    }
  }

  // 检查是否是相对路径（以/开头）
  if (url.startsWith('/')) {
    return url
  }

  // 否则返回默认图片
  return '/article_pic.jpg'
}

// 获取有效的头像URL
const getValidAvatarUrl = (comment: Comment) => {
  if (!comment || !comment.avatar) return '/article_pic.jpg'
  return getValidImageUrl(comment.avatar)
}

// 页面加载时获取数据
onMounted(async () => {
  await Promise.all([fetchArticleDetail(), fetchTags()])
})
</script>

<style lang="scss" scoped>
.article-detail {
  padding-bottom: 3rem;
}

.article-content {
  background-color: var(--card-bg);
  border-radius: var(--border-radius);
  box-shadow: var(--card-shadow);
  padding: 2rem;
  margin-bottom: 2rem;
  overflow: hidden;
}

.article-header {
  margin-bottom: 2rem;

  .article-title {
    font-size: 2.2rem;
    margin-bottom: 1rem;
    line-height: 1.3;
    color: var(--text-color);
    font-weight: 700;
  }

  .article-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    margin-bottom: 1.5rem;
    color: var(--text-light);

    .meta-item {
      display: flex;
      align-items: center;

      .icon {
        margin-right: 0.4rem;
      }
    }
  }

  .article-categories-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-bottom: 1rem;

    .article-category {
      .category-badge {
        display: inline-block;
        padding: 0.4rem 1rem;
        border-radius: 4px;
        color: white;
        font-size: 0.9rem;
        font-weight: 500;
        transition: all var(--transition-speed);

        &:hover {
          transform: translateY(-3px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }
      }
    }

    .article-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;

      .tag-badge {
        display: inline-block;
        padding: 0.4rem 0.8rem;
        border-radius: 3px;
        color: white;
        font-size: 0.85rem;
        transition: all var(--transition-speed);

        &:hover {
          opacity: 0.9;
          transform: translateY(-3px);
        }
      }
    }
  }
}

.article-images {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;

  .image-wrapper {
    flex: 1;
    min-width: 250px;
    border-radius: var(--border-radius);
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

    img {
      width: 100%;
      height: auto;
      display: block;
      transition: transform 0.6s ease;

      &:hover {
        transform: scale(1.05);
      }
    }
  }
}

.article-body {
  margin-bottom: 3rem;

  .markdown-content {
    line-height: 1.8;
    font-size: 1.05rem;
    color: var(--text-color);
  }
}

.article-footer {
  padding-top: 2rem;
  border-top: 1px solid rgba(0, 0, 0, 0.05);

  .article-actions {
    display: flex;
    justify-content: center;
    gap: 2rem;
    margin-bottom: 2rem;

    .action-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0.8rem 1.5rem;
      border-radius: 30px;
      background-color: var(--card-bg);
      border: 1px solid var(--primary-color);
      color: var(--primary-color);
      font-size: 1rem;
      transition: all var(--transition-speed);
      cursor: pointer;

      .icon {
        margin-right: 0.5rem;
        font-size: 1.2rem;
      }

      &:hover {
        background-color: var(--primary-color);
        color: white;
        transform: translateY(-3px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        
      }
    }
  }

  .article-navigation {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    margin-top: 2rem;

    .prev-article,
    .next-article {
      flex: 1;

      &.disabled {
        .empty-nav {
          display: block;
          padding: 1rem;
          background-color: #f9f9f9;
          border-radius: var(--border-radius);
          opacity: 0.6;

          .nav-label {
            display: block;
            font-size: 0.85rem;
            margin-bottom: 0.3rem;
            color: var(--text-lighter);
          }

          .nav-title {
            font-weight: 500;
            color: var(--text-color);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 100%;
          }
        }
      }

      a {
        display: block;
        padding: 1rem;
        background-color: #f9f9f9;
        border-radius: var(--border-radius);
        transition: all var(--transition-speed);

        &:hover {
          background-color: #f0f0f0;
          transform: translateY(-3px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .nav-label {
          display: block;
          font-size: 0.85rem;
          margin-bottom: 0.3rem;
          color: var(--text-lighter);
        }

        .nav-title {
          font-weight: 500;
          color: var(--text-color);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }
  }

  // 点赞弹窗样式
  .like-popup {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;

    .popup-content {
      width: 80%;
      max-width: 400px;
      background: #fff;
      padding: 2rem;
      border-radius: 10px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      text-align: center;

      .popup-message {
        font-size: 1.2rem;
        margin-bottom: 1.5rem;
        color: var(--primary-color, #3498db);
        line-height: 1.6;
      }

      .popup-close {
        padding: 0.5rem 1.5rem;
        background: var(--primary-color, #3498db);
        color: white;
        border: none;
        border-radius: 30px;
        cursor: pointer;
        font-size: 1rem;
        transition: all 0.3s;

        &:hover {
          background: darken(#3498db, 10%);
          transform: translateY(-2px);
        }
      }
    }
  }

  // 分享提示样式
  .share-toast {
    position: fixed;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%) translateY(100px);
    background: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 0.8rem 1.5rem;
    border-radius: 30px;
    font-size: 0.9rem;
    opacity: 0;
    transition: all 0.3s;
    z-index: 900;

    &.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  }
}

.article-comments {
  background-color: var(--card-bg);
  border-radius: var(--border-radius);
  box-shadow: var(--card-shadow);
  padding: 2rem;

  .comments-title {
    display: flex;
    align-items: center;
    margin-bottom: 2rem;
    font-size: 1.5rem;
    position: relative;
    padding-bottom: 0.8rem;
    color: var(--text-color);

    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 50px;
      height: 3px;
      background: linear-gradient(
        to right,
        var(--primary-color),
        var(--secondary-color)
      );
      border-radius: 3px;
    }

    .icon {
      margin-right: 0.5rem;
    }
  }

  .comment-form {
    margin-bottom: 3rem;

    .form-header {
      display: flex;
      gap: 1rem;
      margin-bottom: 1rem;

      .form-group {
        flex: 1;
      }
    }

    .form-group {
      margin-bottom: 1rem;
    }

    .form-input,
    .form-textarea {
      width: 100%;
      padding: 0.8rem 1rem;
      border: 1px solid #e0e0e0;
      border-radius: var(--border-radius);
      font-family: var(--font-serif);
      font-size: 0.95rem;
      transition: all var(--transition-speed);

      &:focus {
        outline: none;
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px rgba(106, 90, 205, 0.1);
      }
    }

    .form-actions {
      text-align: right;

      .submit-btn {
        padding: 0.8rem 1.5rem;
        background-color: var(--primary-color);
        color: white;
        border-radius: 5px;
        cursor: pointer;
        font-size: 1rem;
        transition: all var(--transition-speed);

        &:hover {
          background-color: var(--secondary-color);
          transform: translateY(-3px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        &:disabled {
          background-color: #ccc;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }
      }
    }
  }

  .comments-list {
    .comment-item {
      display: flex;
      gap: 1rem;
      padding: 1.5rem 0;
      border-bottom: 1px solid #f0f0f0;

      &:last-child {
        border-bottom: none;
      }

      &.is-reply {
        margin-left: 3rem;

        .comment-avatar {
          width: 40px;
          height: 40px;
        }
      }
    }

    .comment-avatar {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      overflow: hidden;
      flex-shrink: 0;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .comment-content {
      flex: 1;
    }

    .comment-info {
      margin-bottom: 0.5rem;

      .comment-author {
        font-weight: 600;
        margin-right: 0.5rem;
      }

      .comment-reply-to {
        color: var(--text-light);
        margin-right: 0.5rem;

        .reply-name {
          color: var(--primary-color);
        }
      }

      .comment-date {
        color: var(--text-lighter);
        font-size: 0.85rem;
      }
    }

    .comment-text {
      margin-bottom: 0.8rem;
      line-height: 1.6;
    }

    .comment-actions {
      .reply-btn {
        padding: 0.3rem 0.8rem;
        background-color: #f0f0f0;
        border-radius: 3px;
        font-size: 0.85rem;
        color: var(--text-light);
        cursor: pointer;
        transition: all var(--transition-speed);

        &:hover {
          background-color: var(--primary-color);
          color: white;
        }
      }
    }
  }

  .no-comments {
    text-align: center;
    padding: 2rem 0;
    color: var(--text-lighter);
    font-size: 1.1rem;
  }
}

.loading-state,
.article-not-found {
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

.article-not-found {
  .not-found-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
  }

  h2 {
    margin-bottom: 1.5rem;
    color: var(--text-color);
  }

  .back-home {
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
  .article-content,
  .article-comments {
    padding: 1.5rem;
  }

  .article-header {
    .article-title {
      font-size: 1.8rem;
    }
  }

  .article-footer {
    .article-navigation {
      flex-direction: column;
    }
  }

  .comment-form {
    .form-header {
      flex-direction: column;
    }
  }
}
</style>

<!-- 为Markdown内容添加全局样式 -->
<style>
.markdown-content {
  line-height: 1.8;
  font-size: 1.05rem;
  color: var(--text-color);
}

.markdown-content h1,
.markdown-content h2,
.markdown-content h3,
.markdown-content h4,
.markdown-content h5,
.markdown-content h6 {
  margin-top: 1.5rem;
  margin-bottom: 1rem;
  color: var(--text-color);
  position: relative;
  padding-left: 1rem;
}

.markdown-content h1::before,
.markdown-content h2::before,
.markdown-content h3::before,
.markdown-content h4::before,
.markdown-content h5::before,
.markdown-content h6::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.25rem;
  height: 70%;
  width: 4px;
  background-color: var(--primary-color);
  border-radius: 2px;
}

.markdown-content h1 {
  font-size: 2rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  margin-top: 0;
}

.markdown-content h2 {
  font-size: 1.7rem;
}

.markdown-content h3 {
  font-size: 1.4rem;
}

.markdown-content p {
  margin-bottom: 1.2rem;
  line-height: 1.8;
}

.markdown-content a {
  color: var(--primary-color);
  text-decoration: none;
  border-bottom: 1px dotted currentColor;
  transition: color var(--transition-speed),
    border-bottom var(--transition-speed);
}

.markdown-content a:hover {
  color: var(--secondary-color);
  border-bottom: 1px solid currentColor;
}

.markdown-content blockquote {
  padding: 1rem 1.5rem;
  border-left: 4px solid var(--primary-color);
  background-color: rgba(var(--primary-rgb), 0.05);
  margin: 1.5rem 0;
  color: var(--text-light);
  border-radius: 0 var(--border-radius) var(--border-radius) 0;
}

.markdown-content blockquote p:last-child {
  margin-bottom: 0;
}

.markdown-content ul,
.markdown-content ol {
  margin: 1.2rem 0;
  padding-left: 2rem;
}

.markdown-content li {
  margin-bottom: 0.5rem;
}

.markdown-content code {
  background-color: rgba(var(--primary-rgb), 0.05);
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-size: 0.9em;
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier,
    monospace;
}

.markdown-content pre {
  background-color: #282c34;
  color: #abb2bf;
  padding: 1rem;
  border-radius: 8px;
  overflow-x: auto;
  margin: 1.5rem 0;
  position: relative;
}

/* Mac风格的代码块 */
.markdown-content pre::before {
  content: '';
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  width: 0.75rem;
  height: 0.75rem;
  background-color: #ff5f56;
  border-radius: 50%;
  box-shadow: 1.25rem 0 0 #ffbd2e, 2.5rem 0 0 #27c93f;
  z-index: 1;
}

.markdown-content pre code {
  background-color: transparent;
  color: inherit;
  padding: 0;
  display: block;
  padding-top: 0.5rem;
  line-height: 1.5;
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier,
    monospace;
}

.markdown-content img {
  max-width: 100%;
  margin: 1.5rem auto;
  display: block;
  border-radius: var(--border-radius);
  box-shadow: var(--card-shadow);
}

.markdown-content table {
  width: 100%;
  border-collapse: collapse;
  margin: 1.5rem 0;
  overflow: hidden;
  border-radius: var(--border-radius);
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
}

.markdown-content table th,
.markdown-content table td {
  border: 1px solid #e0e0e0;
  padding: 0.75rem 1rem;
  text-align: left;
}

.markdown-content table th {
  background-color: rgba(var(--primary-rgb), 0.05);
  font-weight: 600;
}

.markdown-content table tr:nth-child(even) {
  background-color: rgba(0, 0, 0, 0.02);
}

/* 添加代码高亮颜色 */
.markdown-content .hljs-keyword {
  color: #c678dd;
}

.markdown-content .hljs-string {
  color: #98c379;
}

.markdown-content .hljs-number {
  color: #d19a66;
}

.markdown-content .hljs-comment {
  color: #5c6370;
  font-style: italic;
}

.markdown-content .hljs-function {
  color: #61afef;
}

.markdown-content .hljs-tag {
  color: #e06c75;
}

.markdown-content .hljs-attr {
  color: #d19a66;
}

.markdown-content .hljs-title {
  color: #61afef;
}

/* 重点标记 */
.markdown-content mark {
  background-color: rgba(var(--primary-rgb), 0.2);
  color: var(--text-color);
  padding: 0 0.2rem;
  border-radius: 2px;
}

/* 行内代码强调 */
.markdown-content strong code {
  color: var(--primary-color);
  background-color: rgba(var(--primary-rgb), 0.1);
}
</style>
