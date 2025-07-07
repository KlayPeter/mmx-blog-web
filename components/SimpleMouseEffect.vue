<template>
  <!-- 鼠标特效组件 - 不显示任何内容，只负责添加交互效果 -->
</template>

<script setup>
import { onMounted, onBeforeUnmount } from 'vue'

// 特效元素引用
let follower = null
let cursor = null
let styleElement = null
let rippleStyleElement = null
let hoverStyleElement = null

// 位置变量
let mouseX = 0
let mouseY = 0
let followerX = 0
let followerY = 0
let animationFrameId = null

// 创建鼠标跟随效果
function setupMouseFollower() {
  // 创建跟随元素
  follower = document.createElement('div')
  follower.className = 'mouse-follower'
  document.body.appendChild(follower)

  // 创建鼠标指针
  cursor = document.createElement('div')
  cursor.className = 'mouse-cursor'
  document.body.appendChild(cursor)

  // 添加样式
  styleElement = document.createElement('style')
  styleElement.textContent = `
    .mouse-follower {
      position: fixed;
      width: 30px;
      height: 30px;
      background-color: rgba(var(--primary-rgb), 0.2);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transition: width 0.3s, height 0.3s, background-color 0.3s;
      transform: translate(-50%, -50%);
    }
    
    .mouse-cursor {
      position: fixed;
      width: 8px;
      height: 8px;
      background-color: var(--primary-color);
      border-radius: 50%;
      pointer-events: none;
      z-index: 10000;
      transform: translate(-50%, -50%);
    }
    
    a:hover ~ .mouse-follower,
    button:hover ~ .mouse-follower {
      width: 50px;
      height: 50px;
      background-color: rgba(var(--primary-rgb), 0.3);
    }
    
    a, button, input, textarea, .friend-link-item, .info-item {
      cursor: none;
    }
    
    body {
      cursor: none;
    }
    
    @media (max-width: 768px) {
      .mouse-follower, .mouse-cursor {
        display: none;
      }
      
      body, a, button, input, textarea {
        cursor: auto;
      }
    }
  `
  document.head.appendChild(styleElement)

  // 添加点击波纹效果样式
  rippleStyleElement = document.createElement('style')
  rippleStyleElement.textContent = `
    @keyframes ripple-effect {
      0% {
        width: 5px;
        height: 5px;
        opacity: 0.8;
      }
      100% {
        width: 100px;
        height: 100px;
        opacity: 0;
      }
    }
  `
  document.head.appendChild(rippleStyleElement)

  // 添加悬停波纹效果样式
  hoverStyleElement = document.createElement('style')
  hoverStyleElement.textContent = `
    .hover-ripple {
      position: absolute;
      background: radial-gradient(circle, rgba(var(--primary-rgb), 0.2) 0%, rgba(var(--primary-rgb), 0) 70%);
      border-radius: 50%;
      transform: scale(0);
      pointer-events: none;
      z-index: -1;
      animation: hover-ripple-anim 0.8s ease-out forwards;
    }
    
    @keyframes hover-ripple-anim {
      0% {
        transform: scale(0);
        opacity: 0.5;
      }
      100% {
        transform: scale(1);
        opacity: 0;
      }
    }
  `
  document.head.appendChild(hoverStyleElement)
}

// 更新跟随位置动画
function updateFollowerPosition() {
  // 平滑跟随效果
  followerX += (mouseX - followerX) * 0.1
  followerY += (mouseY - followerY) * 0.1

  if (follower) {
    follower.style.left = followerX + 'px'
    follower.style.top = followerY + 'px'
  }

  animationFrameId = requestAnimationFrame(updateFollowerPosition)
}

// 鼠标移动事件
function handleMouseMove(e) {
  mouseX = e.clientX
  mouseY = e.clientY

  // 立即更新光标位置
  if (cursor) {
    cursor.style.left = mouseX + 'px'
    cursor.style.top = mouseY + 'px'
  }
}

// 鼠标点击事件
function handleMouseClick(e) {
  // 创建点击涟漪元素
  const ripple = document.createElement('div')
  ripple.className = 'click-ripple'
  document.body.appendChild(ripple)

  // 设置样式
  ripple.style.cssText = `
    position: fixed;
    left: ${e.clientX}px;
    top: ${e.clientY}px;
    width: 5px;
    height: 5px;
    background-color: var(--primary-color);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
    opacity: 0.8;
    z-index: 9998;
    animation: ripple-effect 0.8s ease-out forwards;
  `

  // 移除元素
  setTimeout(() => {
    if (document.body.contains(ripple)) {
      document.body.removeChild(ripple)
    }
  }, 800)
}

// 鼠标悬停波纹效果
function handleMouseOver(e) {
  const selectors = 'a, button, .friend-link-item, .profile-card .info-item'
  const target = e.target.closest(selectors)

  if (target) {
    // 确保元素有相对定位
    const style = window.getComputedStyle(target)
    if (style.position === 'static') {
      target.style.position = 'relative'
    }

    // 元素的尺寸
    const rect = target.getBoundingClientRect()
    const maxSize = Math.max(rect.width, rect.height) * 2

    // 创建波纹
    const ripple = document.createElement('div')
    ripple.className = 'hover-ripple'

    // 设置波纹位置和大小
    ripple.style.width = maxSize + 'px'
    ripple.style.height = maxSize + 'px'
    ripple.style.left = e.clientX - rect.left - maxSize / 2 + 'px'
    ripple.style.top = e.clientY - rect.top - maxSize / 2 + 'px'

    target.appendChild(ripple)

    // 动画结束后移除
    ripple.addEventListener('animationend', () => {
      if (target.contains(ripple)) {
        target.removeChild(ripple)
      }
    })
  }
}

// 添加事件监听器
function addEventListeners() {
  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('click', handleMouseClick)
  document.addEventListener('mouseover', handleMouseOver)
}

// 移除事件监听器
function removeEventListeners() {
  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('click', handleMouseClick)
  document.removeEventListener('mouseover', handleMouseOver)
}

// 清理特效元素
function cleanupElements() {
  if (follower && document.body.contains(follower)) {
    document.body.removeChild(follower)
  }

  if (cursor && document.body.contains(cursor)) {
    document.body.removeChild(cursor)
  }

  if (styleElement && document.head.contains(styleElement)) {
    document.head.removeChild(styleElement)
  }

  if (rippleStyleElement && document.head.contains(rippleStyleElement)) {
    document.head.removeChild(rippleStyleElement)
  }

  if (hoverStyleElement && document.head.contains(hoverStyleElement)) {
    document.head.removeChild(hoverStyleElement)
  }

  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId)
  }
}

// 组件挂载时初始化
onMounted(() => {
  try {
    setupMouseFollower()
    addEventListeners()
    updateFollowerPosition()
  } catch (error) {
    console.error('鼠标特效初始化失败:', error)
  }
})

// 组件卸载前清理
onBeforeUnmount(() => {
  removeEventListeners()
  cleanupElements()
})
</script>
