<template>
  <div class="comment-item" :class="{ 'deleted-parent': comment.parentDelete }">
    <div
      class="comment-content"
      :class="{ deleted: comment.isdelArticle && isArticleDeleted }"
    >
      <div class="avatar-container">
        <img
          :src="comment.avatar || '/default-avatar.jpg'"
          alt="头像"
          class="avatar-img"
        />
      </div>

      <div class="comment-body">
        <div class="comment-header">
          <div class="comment-info">
            <h4 class="commenter-name">{{ comment.froms }}</h4>
            <div class="comment-meta">
              <time
                :datetime="formatISODate(comment.date)"
                class="comment-time"
              >
                {{ formatReadableDate(comment.date) }}
              </time>
            </div>
          </div>
        </div>

        <div v-if="comment.tos && comment.toId" class="replied-to">
          回复 <span class="reply-name">@{{ comment.tos }}</span>
        </div>

        <div
          class="comment-text"
          v-if="!comment.isdelArticle || !isArticleDeleted"
        >
          {{ comment.content }}
        </div>
        <div class="comment-text deleted-text" v-else>文章已删除</div>

        <div class="comment-actions">
          <button
            @click="replyToComment"
            class="reply-btn"
            v-if="!comment.isdelArticle || !isArticleDeleted"
          >
            <span class="icon">↩️</span> 回复
          </button>
        </div>
      </div>
    </div>

    <!-- 评论回复 -->
    <div v-if="replies && replies.length > 0" class="comment-replies">
      <div v-for="reply in replies" :key="reply.id" class="reply-item">
        <CommentItem
          :comment="reply"
          :onReply="onReply"
          :isArticleDeleted="isArticleDeleted"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

const props = defineProps({
  comment: {
    type: Object,
    required: true,
  },
  replies: {
    type: Array,
    default: () => [],
  },
  onReply: {
    type: Function,
    default: () => {},
  },
  isArticleDeleted: {
    type: Boolean,
    default: false,
  },
})

// 格式化日期为ISO格式
const formatISODate = (timestamp: number): string => {
  if (!timestamp) return ''
  return new Date(timestamp).toISOString()
}

// 格式化日期为可读格式
const formatReadableDate = (timestamp: number): string => {
  if (!timestamp) return ''

  const date = new Date(timestamp)
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  // 一分钟内
  if (diffInSeconds < 60) {
    return '刚刚'
  }

  // 一小时内
  if (diffInSeconds < 3600) {
    return `${Math.floor(diffInSeconds / 60)}分钟前`
  }

  // 今天内
  if (
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()
  ) {
    return `今天 ${date.getHours().toString().padStart(2, '0')}:${date
      .getMinutes()
      .toString()
      .padStart(2, '0')}`
  }

  // 一周内
  const dayDiff = Math.floor(
    (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
  )
  if (dayDiff < 7) {
    return `${dayDiff}天前`
  }

  // 其他
  return `${date.getFullYear()}-${(date.getMonth() + 1)
    .toString()
    .padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`
}

// 回复评论
const replyToComment = () => {
  props.onReply(props.comment)
}
</script>

<style lang="scss" scoped>
.comment-item {
  position: relative;

  &.deleted-parent {
    opacity: 0.8;

    &::before {
      content: '';
      position: absolute;
      left: 25px;
      top: 0;
      bottom: 0;
      width: 2px;
      background-color: rgba(255, 0, 0, 0.2);
    }
  }
}

.comment-content {
  display: flex;
  gap: 1rem;
  padding: 1.5rem;
  background-color: var(--card-bg);
  border-radius: var(--border-radius);
  box-shadow: var(--card-shadow);

  &.deleted {
    opacity: 0.7;
  }

  .avatar-container {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    overflow: hidden;
    flex-shrink: 0;

    .avatar-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .comment-body {
    flex: 1;
    min-width: 0;
  }

  .comment-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.5rem;

    .comment-info {
      display: flex;
      flex-direction: column;
    }

    .commenter-name {
      font-size: 1rem;
      font-weight: 600;
      color: var(--primary-color);
      margin: 0;
    }

    .comment-meta {
      display: flex;
      align-items: center;
      margin-top: 0.2rem;

      .comment-time {
        font-size: 0.8rem;
        color: var(--text-lighter);
      }
    }
  }

  .replied-to {
    font-size: 0.9rem;
    color: var(--text-light);
    margin-bottom: 0.5rem;

    .reply-name {
      color: var(--primary-color);
      font-weight: 500;
    }
  }

  .comment-text {
    font-size: 0.95rem;
    line-height: 1.6;
    margin-bottom: 0.8rem;
    word-break: break-word;

    &.deleted-text {
      color: var(--text-lighter);
      font-style: italic;
    }
  }

  .comment-actions {
    display: flex;
    justify-content: flex-end;

    .reply-btn {
      background: transparent;
      border: none;
      color: var(--text-light);
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      cursor: pointer;
      padding: 0.3rem 0.6rem;
      border-radius: 4px;
      transition: all 0.2s ease;

      .icon {
        margin-right: 0.3rem;
        font-size: 0.9rem;
      }

      &:hover {
        background-color: rgba(var(--primary-rgb), 0.05);
        color: var(--primary-color);
      }
    }
  }
}

.comment-replies {
  margin-left: 2.5rem;
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: -1.25rem;
    top: 0;
    bottom: 1rem;
    width: 2px;
    background-color: rgba(var(--primary-rgb), 0.1);
    border-radius: 1px;
  }
}

@media (max-width: 576px) {
  .comment-content {
    padding: 1rem;

    .avatar-container {
      width: 40px;
      height: 40px;
    }
  }

  .comment-replies {
    margin-left: 1.5rem;
  }
}
</style>
