<template>
  <div class="template-library page-container">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="page-header__left">
        <h1 class="page-title">规范模板库</h1>
        <p class="page-subtitle">
          选择预置的编码规范模板，快速搭建符合团队标准的 AI 编码规范管控体系
        </p>
      </div>
      <div class="page-header__actions">
        <div class="stats-bar">
          <span class="stat-item">
            <span class="stat-dot stat-dot--success"></span>
            共 {{ allTemplates.length }} 套模板
          </span>
          <span class="stat-item">
            <span class="stat-dot stat-dot--warning"></span>
            覆盖多技术栈
          </span>
        </div>
      </div>
    </div>

    <!-- 搜索筛选卡片 -->
    <div class="filter-card modern-card">
      <div class="filter-card__body">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索模板名称、框架或标签..."
          :prefix-icon="Search"
          clearable
          size="default"
          class="search-input modern-search"
        />
        <div class="result-count">
          显示 {{ filteredTemplates.length }} / {{ allTemplates.length }} 个模板
        </div>
      </div>
    </div>

    <!-- 模板卡片网格 -->
    <div v-if="filteredTemplates.length > 0" class="template-grid">
      <TemplateCard
        v-for="tpl in filteredTemplates"
        :key="tpl.id"
        :template="tpl"
        @select="handleSelectTemplate"
      />
    </div>

    <!-- 无搜索结果提示 -->
    <div v-else class="empty-state modern-card">
      <div class="empty-state__icon">
        <el-icon :size="48" color="#94a3b8"><Search /></el-icon>
      </div>
      <p class="empty-state__title">未找到匹配的模板</p>
      <p class="empty-state__desc">尝试使用其他关键词搜索</p>
    </div>

    <!-- 模板详情弹窗 -->
    <TemplateDetail ref="detailRef" />
  </div>
</template>

<script setup lang="ts">
  import { ref, computed } from 'vue'
  import { Search } from '@element-plus/icons-vue'
  import { allTemplates } from './index'
  import type { TemplateInfo } from '@/types/codeguard'
  import TemplateCard from './components/TemplateCard.vue'
  import TemplateDetail from './components/TemplateDetail.vue'

  const searchKeyword = ref('')
  const detailRef = ref<InstanceType<typeof TemplateDetail> | null>(null)

  const filteredTemplates = computed(() => {
    const keyword = searchKeyword.value.trim().toLowerCase()
    if (!keyword) return allTemplates

    return allTemplates.filter((tpl) => {
      return (
        tpl.name.toLowerCase().includes(keyword) ||
        tpl.description.toLowerCase().includes(keyword) ||
        tpl.framework.toLowerCase().includes(keyword) ||
        tpl.tags.some((tag) => tag.toLowerCase().includes(keyword))
      )
    })
  })

  function handleSelectTemplate(template: TemplateInfo) {
    detailRef.value?.open(template)
  }
</script>

<style scoped>
  .template-library {
    padding: 24px;
    min-height: 100%;
    background: var(--modern-bg-subtle);
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
  }

  .page-header__left {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .page-title {
    font-size: 22px;
    font-weight: 600;
    color: var(--modern-fg);
    margin: 0;
    letter-spacing: -0.3px;
  }

  .page-subtitle {
    font-size: 13px;
    color: var(--modern-fg-muted);
    margin: 0;
    line-height: 1.5;
    max-width: 600px;
  }

  .stats-bar {
    display: flex;
    gap: 20px;
    align-items: center;
  }

  .stat-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--modern-fg-secondary);
  }

  .stat-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
  }

  .stat-dot--success {
    background: var(--modern-emerald);
  }

  .stat-dot--warning {
    background: #f59e0b;
  }

  /* 筛选卡片 */
  .filter-card {
    background: var(--modern-bg-elevated);
    border: 1px solid var(--modern-border-light);
    border-radius: var(--modern-radius-lg);
    box-shadow: var(--modern-shadow-sm);
  }

  .filter-card__body {
    padding: 16px 20px;
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .search-input {
    flex: 1;
    max-width: 400px;
  }

  .result-count {
    margin-left: auto;
    font-size: 13px;
    color: var(--modern-fg-muted);
  }

  /* 模板网格 */
  .template-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  /* 空状态 */
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 20px;
    text-align: center;
  }

  .empty-state__icon {
    margin-bottom: 16px;
    opacity: 0.6;
  }

  .empty-state__title {
    font-size: 15px;
    font-weight: 600;
    color: var(--modern-fg);
    margin: 0 0 4px 0;
  }

  .empty-state__desc {
    font-size: 13px;
    color: var(--modern-fg-muted);
    margin: 0;
  }
</style>
