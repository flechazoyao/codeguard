<template>
  <div class="template-card modern-card" @click="$emit('select', template)">
    <div class="card-body">
      <!-- 顶部：图标 + 名称 -->
      <div class="card-header">
        <div class="card-icon">
          <el-icon :size="24"><DocumentCopy /></el-icon>
        </div>
        <h3 class="card-title">{{ template.name }}</h3>
      </div>

      <!-- 描述 -->
      <p class="card-desc">{{ template.description }}</p>

      <!-- 标签 -->
      <div class="card-tags">
        <span v-for="tag in template.tags" :key="tag" class="modern-tag">
          {{ tag }}
        </span>
      </div>

      <!-- 底部：框架标识 + 箭头 -->
      <div class="card-footer">
        <span class="framework">
          <span class="framework-dot"></span>
          {{ template.framework }}
        </span>
        <el-icon class="arrow-icon"><ArrowRight /></el-icon>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { DocumentCopy, ArrowRight } from '@element-plus/icons-vue'
  import type { TemplateInfo } from '@/types/codeguard'

  defineProps<{
    template: TemplateInfo
  }>()

  defineEmits<{
    select: [template: TemplateInfo]
  }>()
</script>

<style scoped>
  .template-card {
    background: var(--modern-bg-elevated);
    border: 1px solid var(--modern-border-light);
    border-radius: var(--modern-radius-lg);
    box-shadow: var(--modern-shadow-sm);
    transition: all var(--modern-transition);
    cursor: pointer;
    overflow: hidden;
  }

  .template-card:hover {
    box-shadow: var(--modern-shadow-md);
    border-color: var(--modern-primary-border);
    transform: translateY(-2px);
  }

  .card-body {
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  /* 顶部 */
  .card-header {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .card-icon {
    width: 44px;
    height: 44px;
    border-radius: var(--modern-radius-md);
    background: var(--modern-primary-bg);
    color: var(--modern-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all var(--modern-transition);
  }

  .template-card:hover .card-icon {
    background: var(--modern-primary);
    color: #fff;
  }

  .card-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--modern-fg);
    margin: 0;
    transition: color var(--modern-transition);
  }

  .template-card:hover .card-title {
    color: var(--modern-primary);
  }

  /* 描述 */
  .card-desc {
    font-size: 13px;
    color: var(--modern-fg-secondary);
    margin: 0;
    line-height: 1.6;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* 标签 */
  .card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .modern-tag {
    display: inline-flex;
    align-items: center;
    padding: 3px 10px;
    border-radius: 6px;
    background: var(--modern-bg-subtle);
    font-size: 12px;
    color: var(--modern-fg-muted);
    font-weight: 500;
    border: 1px solid var(--modern-border-light);
    transition: all var(--modern-transition);
  }

  .template-card:hover .modern-tag {
    background: var(--modern-primary-bg);
    color: var(--modern-primary);
    border-color: var(--modern-primary-border);
  }

  /* 底部 */
  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 12px;
    border-top: 1px solid var(--modern-border-light);
    margin-top: auto;
  }

  .framework {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: var(--modern-fg-muted);
  }

  .framework-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--modern-primary);
  }

  .arrow-icon {
    font-size: 16px;
    color: var(--modern-fg-muted);
    transition: all var(--modern-transition);
  }

  .template-card:hover .arrow-icon {
    color: var(--modern-primary);
    transform: translateX(4px);
  }
</style>
