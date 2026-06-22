<script setup lang="ts">
  /**
   * CodeGuard 使用教程主页面
   * 包含 Hero 区域、锚点导航、步骤指南、效果对比、FAQ 和 CTA 区域
   */
  import { ref, onMounted, onUnmounted } from 'vue'
  import { useRouter } from 'vue-router'
  import StepTimeline from './components/StepTimeline.vue'
  import EffectComparison from './components/EffectComparison.vue'
  import FaqList from './components/FaqList.vue'

  const router = useRouter()

  /** 锚点导航项 */
  const navItems = [
    { id: 'steps', label: '步骤指南' },
    { id: 'comparison', label: '效果对比' },
    { id: 'faq', label: '常见问题' }
  ]

  /** 当前激活的导航项 */
  const activeNav = ref('steps')

  /** 导航栏是否固定显示 */
  const isNavFixed = ref(false)

  /** Hero 区域是否可见 */
  const heroVisible = ref(false)

  /** 监听滚动事件，更新导航状态 */
  function handleScroll(): void {
    const scrollTop = window.scrollY

    // 判断导航栏是否需要固定
    isNavFixed.value = scrollTop > 300

    // 根据滚动位置更新激活的锚点
    const sections = ['steps', 'comparison', 'faq']
    for (const section of sections) {
      const el = document.getElementById(section)
      if (el) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= 150 && rect.bottom > 150) {
          activeNav.value = section
          break
        }
      }
    }
  }

  /** 平滑滚动到指定锚点 */
  function scrollToAnchor(id: string): void {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  /** 跳转到技能编辑器页面 */
  function goToSkillsEditor(): void {
    router.push('/codeguard/skills-editor')
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    setTimeout(() => {
      heroVisible.value = true
    }, 100)
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })
</script>

<template>
  <div class="tutorial-page">
    <!-- ==================== Hero 区域 ==================== -->
    <section class="hero-section" :class="{ visible: heroVisible }">
      <div class="hero-bg-decoration" />
      <div class="hero-content">
        <h1 class="hero-title">CodeGuard 使用教程</h1>
        <p class="hero-subtitle">
          五步快速上手 AI 编码规范管控工作台，让你的团队代码质量全面提升
        </p>
        <div class="hero-actions">
          <el-button type="primary" size="large" round @click="scrollToAnchor('steps')">
            开始学习
            <el-icon class="ml-1"><ArrowDown /></el-icon>
          </el-button>
          <el-button size="large" round @click="goToSkillsEditor">
            直接使用
            <el-icon class="ml-1"><Right /></el-icon>
          </el-button>
        </div>
      </div>
    </section>

    <!-- ==================== 锚点导航栏 ==================== -->
    <nav class="anchor-nav" :class="{ fixed: isNavFixed }">
      <div class="nav-inner">
        <button
          v-for="item in navItems"
          :key="item.id"
          class="nav-item"
          :class="{ active: activeNav === item.id }"
          @click="scrollToAnchor(item.id)"
        >
          {{ item.label }}
        </button>
      </div>
    </nav>

    <!-- ==================== 主内容区域 ==================== -->
    <main class="main-content">
      <!-- 步骤指南区域 -->
      <section id="steps" class="content-section">
        <div class="section-header">
          <h2 class="section-title">
            <span class="title-icon">📋</span>
            步骤指南
          </h2>
          <p class="section-desc">按照以下五个步骤，轻松完成 CodeGuard 技能包的创建与部署</p>
        </div>
        <StepTimeline />
      </section>

      <!-- 效果对比区域 -->
      <section id="comparison" class="content-section section-alt">
        <div class="section-header">
          <h2 class="section-title">
            <span class="title-icon">⚡</span>
            效果对比
          </h2>
          <p class="section-desc">直观感受 CodeGuard 带来的代码质量提升</p>
        </div>
        <EffectComparison />
      </section>

      <!-- 常见问题区域 -->
      <section id="faq" class="content-section">
        <div class="section-header">
          <h2 class="section-title">
            <span class="title-icon">💬</span>
            常见问题
          </h2>
          <p class="section-desc">解答你在使用过程中可能遇到的疑问</p>
        </div>
        <FaqList />
      </section>
    </main>

    <!-- ==================== 底部 CTA 区域 ==================== -->
    <section class="cta-section">
      <div class="cta-content">
        <h3 class="cta-title">准备好提升团队代码质量了吗？</h3>
        <p class="cta-desc">立即开始创建你的第一个 CodeGuard 技能包</p>
        <el-button type="primary" size="large" round class="cta-btn" @click="goToSkillsEditor">
          <el-icon><EditPen /></el-icon>
          开始使用
        </el-button>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
  import { ArrowDown, Right, EditPen } from '@element-plus/icons-vue'
  export default {
    components: { ArrowDown, Right, EditPen }
  }
</script>

<style scoped>
  /* ==================== 页面容器 ==================== */
  .tutorial-page {
    min-height: 100vh;
    background: #f7f8fa;
  }

  /* ==================== Hero 区域 ==================== */
  .hero-section {
    position: relative;
    background: linear-gradient(135deg, #165dff, #6b8eff);
    padding: 80px 24px 100px;
    text-align: center;
    overflow: hidden;
    opacity: 0;
    transform: translateY(-20px);
    transition: all 0.8s ease;
  }

  .hero-section.visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* 装饰性背景元素 */
  .hero-bg-decoration {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.08) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.06) 0%, transparent 40%),
      radial-gradient(circle at 60% 80%, rgba(255, 255, 255, 0.05) 0%, transparent 45%);
    pointer-events: none;
  }

  /* Hero 内容 */
  .hero-content {
    position: relative;
    z-index: 1;
    max-width: 680px;
    margin: 0 auto;
  }

  .hero-title {
    font-size: 42px;
    font-weight: 800;
    color: #fff;
    margin: 0 0 16px 0;
    letter-spacing: -0.5px;
    line-height: 1.25;
  }

  .hero-subtitle {
    font-size: 17px;
    color: rgba(255, 255, 255, 0.85);
    margin: 0 0 36px 0;
    line-height: 1.65;
  }

  .hero-actions {
    display: flex;
    gap: 14px;
    justify-content: center;
    flex-wrap: wrap;
  }

  .ml-1 {
    margin-left: 4px;
  }

  /* ==================== 锚点导航栏 ==================== */
  .anchor-nav {
    position: sticky;
    top: 100px;
    z-index: 100;
    background: transparent;
    transition: all 0.3s ease;
  }

  .anchor-nav.fixed {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  }

  .nav-inner {
    display: flex;
    justify-content: center;
    gap: 4px;
    padding: 12px 24px;
    max-width: 480px;
    margin: 0 auto;
  }

  .nav-item {
    padding: 8px 22px;
    border-radius: 20px;
    border: none;
    background: transparent;
    color: #86909c;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.25s ease;
    white-space: nowrap;
  }

  .nav-item:hover {
    color: #165dff;
    background: #e8f3ff;
  }

  .nav-item.active {
    color: #fff;
    background: linear-gradient(135deg, #165dff, #6b8eff);
    box-shadow: 0 2px 8px rgba(22, 93, 255, 0.35);
  }

  /* ==================== 主内容区域 ==================== */
  .main-content {
    max-width: 960px;
    margin: 0 auto;
    padding: 20px 24px 60px;
  }

  .content-section {
    padding: 48px 0;
  }

  .section-alt {
    background: #fff;
    margin: 0 -24px;
    padding-left: 24px;
    padding-right: 24px;
    border-top: 1px solid #e5e6eb;
    border-bottom: 1px solid #e5e6eb;
  }

  /* 区域标题 */
  .section-header {
    text-align: center;
    margin-bottom: 36px;
  }

  .section-title {
    font-size: 28px;
    font-weight: 700;
    color: #1d2129;
    margin: 0 0 10px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .title-icon {
    font-size: 28px;
  }

  .section-desc {
    font-size: 15px;
    color: #86909c;
    margin: 0;
    line-height: 1.55;
  }

  /* ==================== CTA 区域 ==================== */
  .cta-section {
    background: linear-gradient(135deg, #165dff 0%, #6b8eff 50%, #00b42a 100%);
    padding: 72px 24px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  .cta-section::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 30% 50%, rgba(255, 255, 255, 0.08), transparent 50%),
      radial-gradient(circle at 70% 30%, rgba(255, 255, 255, 0.06), transparent 45%);
    pointer-events: none;
  }

  .cta-content {
    position: relative;
    z-index: 1;
    max-width: 520px;
    margin: 0 auto;
  }

  .cta-title {
    font-size: 30px;
    font-weight: 700;
    color: #fff;
    margin: 0 0 12px 0;
  }

  .cta-desc {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.85);
    margin: 0 0 32px 0;
  }

  .cta-btn {
    font-size: 16px;
    padding: 12px 36px;
    height: auto;
    background: #fff !important;
    color: #165dff !important;
    border-color: #fff !important;
    font-weight: 600;
    transition: all 0.3s ease;
  }

  .cta-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }
</style>
