<template>
  <div class="comment-system">
    <h3 class="comment-title">
      <span class="icon">💬</span> 评论区
      <small v-if="comments.length">{{ comments.length }}条评论</small>
    </h3>

    <!-- 评论表单 -->
    <div class="comment-form-container">
      <div class="avatar-container">
        <img
          :src="commentForm.avatar || '/default-avatar.jpg'"
          alt="头像"
          class="avatar-img"
        />
      </div>
      <div class="form-container">
        <div class="form-header">
          <input
            type="text"
            v-model="commentForm.froms"
            placeholder="您的昵称"
            class="name-input"
            required
          />
          <input
            type="email"
            v-model="commentForm.email"
            placeholder="您的邮箱 (选填)"
            class="email-input"
          />
        </div>
        <textarea
          v-model="commentForm.content"
          placeholder="说点什么吧..."
          class="content-textarea"
          required
        ></textarea>
        <div class="form-actions">
          <button v-if="replyTo" @click="cancelReply" class="cancel-reply-btn">
            取消回复
          </button>
          <button
            @click="submitComment"
            class="submit-btn"
            :disabled="
              isSubmitting || !commentForm.froms || !commentForm.content
            "
          >
            {{ isSubmitting ? '提交中...' : replyTo ? '回复' : '发表评论' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 回复提示 -->
    <div class="reply-tip" v-if="replyTo">
      正在回复 <span class="reply-name">@{{ replyTo.froms }}</span>
      <button @click="cancelReply" class="cancel-btn">取消</button>
    </div>

    <!-- 评论列表 -->
    <div class="comment-list" v-if="comments.length">
      <div
        v-for="comment in rootComments"
        :key="comment.id"
        class="comment-item root-comment"
      >
        <CommentItem
          :comment="comment"
          :replies="getReplies(comment.id)"
          :onReply="handleReply"
          :isArticleDeleted="isArticleDeleted"
        />
      </div>
    </div>

    <!-- 无评论时显示 -->
    <div class="no-comments" v-else>
      <div class="empty-icon">💭</div>
      <p>还没有评论，来说两句吧~</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useApi } from '~/composables/useApi'

const props = defineProps({
  articleId: {
    type: [Number, String],
    default: null,
  },
  type: {
    type: String,
    default: 'article',
  },
  isArticleDeleted: {
    type: Boolean,
    default: false,
  },
})

const { getComments, submitComment: apiSubmitComment } = useApi()

const comments = ref([])
const isLoading = ref(false)
const isSubmitting = ref(false)
const replyTo = ref(null)

// 评论表单
const commentForm = ref({
  froms: '',
  email: '',
  content: '',
  avatar: '/default-avatar.jpg',
  date: 0,
  articleId: props.articleId,
  parentId: null,
  toId: null,
  tos: '',
})

// 根评论（没有父评论的）
const rootComments = computed(() => {
  return comments.value.filter((comment) => !comment.parentId)
})

// 获取某条评论的回复
const getReplies = (parentId) => {
  return comments.value.filter((comment) => comment.parentId === parentId)
}

// 加载评论
const loadComments = async () => {
  isLoading.value = true
  try {
    const params = {
      type: props.type,
    }

    if (props.articleId) {
      params.articleId = props.articleId
    }

    const response = await getComments(params)
    if (response.code === 200) {
      comments.value = response.data || []
    }
  } catch (error) {
    console.error('获取评论失败', error)
  } finally {
    isLoading.value = false
  }
}

// 提交评论
const submitComment = async () => {
  if (!commentForm.value.froms || !commentForm.value.content) {
    alert('请填写昵称和评论内容')
    return
  }

  isSubmitting.value = true
  try {
    commentForm.value.date = Date.now()

    const response = await apiSubmitComment(commentForm.value)
    if (response.code === 200) {
      alert('评论发表成功！')
      await loadComments()

      // 重置表单
      commentForm.value.content = ''
      if (replyTo.value) {
        cancelReply()
      }
    } else {
      alert(`评论发表失败：${response.msg}`)
    }
  } catch (error) {
    console.error('提交评论失败', error)
    alert('评论发表失败，请稍后重试')
  } finally {
    isSubmitting.value = false
  }
}

// 处理回复
const handleReply = (comment) => {
  replyTo.value = comment
  commentForm.value.parentId = comment.id
  commentForm.value.toId = comment.id
  commentForm.value.tos = comment.froms

  // 滚动到评论框
  setTimeout(() => {
    document
      .querySelector('.comment-form-container')
      ?.scrollIntoView({ behavior: 'smooth' })
  }, 100)
}

// 取消回复
const cancelReply = () => {
  replyTo.value = null
  commentForm.value.parentId = null
  commentForm.value.toId = null
  commentForm.value.tos = ''
}

// 监听articleId变化，重新加载评论
watch(
  () => props.articleId,
  (newVal) => {
    if (newVal) {
      commentForm.value.articleId = newVal
      loadComments()
    }
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.comment-system {
  margin: 2rem 0;
}

.comment-title {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  color: var(--text-color);

  .icon {
    margin-right: 0.5rem;
  }

  small {
    margin-left: 1rem;
    font-size: 0.9rem;
    font-weight: 400;
    color: var(--text-lighter);
  }
}

.comment-form-container {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  background-color: var(--card-bg);
  border-radius: var(--border-radius);
  padding: 1.5rem;
  box-shadow: var(--card-shadow);

  .avatar-container {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    overflow: hidden;
    flex-shrink: 0;

    .avatar-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .form-container {
    flex: 1;
    display: flex;
    flex-direction: column;

    .form-header {
      display: flex;
      gap: 1rem;
      margin-bottom: 1rem;

      @media (max-width: 600px) {
        flex-direction: column;
        gap: 0.5rem;
      }

      input {
        padding: 0.7rem 1rem;
        border: 1px solid rgba(0, 0, 0, 0.1);
        border-radius: 4px;
        background-color: var(--bg-color);
        color: var(--text-color);

        &:focus {
          outline: none;
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px rgba(var(--primary-rgb), 0.1);
        }
      }

      .name-input {
        flex: 1;
      }

      .email-input {
        flex: 2;
      }
    }

    .content-textarea {
      width: 100%;
      min-height: 100px;
      padding: 1rem;
      border: 1px solid rgba(0, 0, 0, 0.1);
      border-radius: 4px;
      background-color: var(--bg-color);
      color: var(--text-color);
      resize: vertical;
      margin-bottom: 1rem;

      &:focus {
        outline: none;
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px rgba(var(--primary-rgb), 0.1);
      }
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 1rem;

      button {
        padding: 0.7rem 1.5rem;
        border-radius: 4px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;

        &:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      }

      .cancel-reply-btn {
        background-color: transparent;
        border: 1px solid rgba(0, 0, 0, 0.1);
        color: var(--text-light);

        &:hover:not(:disabled) {
          background-color: rgba(0, 0, 0, 0.05);
        }
      }

      .submit-btn {
        background-color: var(--primary-color);
        border: none;
        color: white;

        &:hover:not(:disabled) {
          background-color: var(--secondary-color);
          transform: translateY(-2px);
        }
      }
    }
  }
}

.reply-tip {
  background-color: rgba(var(--primary-rgb), 0.1);
  padding: 0.8rem 1rem;
  border-radius: 4px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;

  .reply-name {
    color: var(--primary-color);
    font-weight: 500;
    margin: 0 0.5rem;
  }

  .cancel-btn {
    margin-left: auto;
    padding: 0.3rem 0.8rem;
    background-color: transparent;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    color: var(--text-light);
    cursor: pointer;

    &:hover {
      background-color: rgba(0, 0, 0, 0.05);
    }
  }
}

.comment-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.no-comments {
  text-align: center;
  padding: 3rem 1rem;
  background-color: var(--card-bg);
  border-radius: var(--border-radius);

  .empty-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
    opacity: 0.7;
  }

  p {
    font-size: 1.1rem;
    color: var(--text-light);
  }
}
</style>
