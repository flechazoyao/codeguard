<!--
  违规检测结果面板
  展示校验结果统计摘要和分组违规项列表，支持点击跳转和一键修复
-->
<template>
  <div class="violation-panel">
    <!-- 顶部统计摘要 -->
    <div v-if="summary" class="panel-header">
      <div class="summary-stats">
        <div class="stat-item error">
          <span class="stat-icon">✕</span>
          <span class="stat-value">{{ summary.errors }}</span>
          <span class="stat-label">错误</span>
        </div>
        <div class="stat-item warning">
          <span class="stat-icon">⚠</span>
          <span class="stat-value">{{ summary.warnings }}</span>
          <span class="stat-label">警告</span>
        </div>
        <div class="stat-item info">
          <span class="stat-icon">ℹ</span>
          <span class="stat-value">{{ summary.infos }}</span>
          <span class="stat-label">提示</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item total">
          <span class="stat-value">{{ summary.total }}</span>
          <span class="stat-label">总计</span>
        </div>
      </div>
    </div>

    <!-- 违规项列表区域 -->
    <div class="violations-scroll">
      <!-- 空状态 -->
      <div v-if="!violations || violations.length === 0" class="empty-state">
        <div class="empty-icon">✓</div>
        <p class="empty-text">未检测到违规</p>
        <p class="empty-subtext">代码质量良好，继续保持！</p>
      </div>

      <!-- 错误组 -->
      <div v-if="grouped.errors.length > 0" class="violation-group">
        <div class="group-header error">
          <span class="group-badge">错误 ({{ grouped.errors.length }})</span>
        </div>
        <ViolationCard
          v-for="item in grouped.errors"
          :key="item.id"
          :violation="item"
          @click="$emit('jump-to-line', item.line)"
          @fix="$emit('auto-fix', item)"
        />
      </div>

      <!-- 警告组 -->
      <div v-if="grouped.warnings.length > 0" class="violation-group">
        <div class="group-header warning">
          <span class="group-badge">警告 ({{ grouped.warnings.length }})</span>
        </div>
        <ViolationCard
          v-for="item in grouped.warnings"
          :key="item.id"
          :violation="item"
          @click="$emit('jump-to-line', item.line)"
          @fix="$emit('auto-fix', item)"
        />
      </div>

      <!-- 提示组 -->
      <div v-if="grouped.infos.length > 0" class="violation-group">
        <div class="group-header info">
          <span class="group-badge">提示 ({{ grouped.infos.length }})</span>
        </div>
        <ViolationCard
          v-for="item in grouped.infos"
          :key="item.id"
          :violation="item"
          @click="$emit('jump-to-line', item.line)"
          @fix="$emit('auto-fix', item)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import type { Violation, ValidationSummary } from '../types'
  import ViolationCard from './ViolationCard.vue'

  const props = defineProps<{
    /** 校验结果摘要 */
    summary?: ValidationSummary | null
    /** 违规项列表 */
    violations?: Violation[]
  }>()

  defineEmits<{
    (e: 'jump-to-line', line: number): void
    (e: 'auto-fix', violation: Violation): void
  }>()

  /** 按严重程度分组 */
  const grouped = computed(() => {
    const list = props.violations ?? []
    return {
      errors: list.filter((v) => v.severity === 'error'),
      warnings: list.filter((v) => v.severity === 'warning'),
      infos: list.filter((v) => v.severity === 'info')
    }
  })
</script>

<style scoped>
  .violation-panel {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #fafbfc;
  }

  /* 顶部统计摘要 */
  .panel-header {
    flex-shrink: 0;
    padding: 16px 20px;
    background: #fff;
    border-bottom: 1px solid #e5e6eb;
  }

  .summary-stats {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .stat-item {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .stat-icon {
    font-size: 16px;
    font-weight: 700;
  }

  .stat-value {
    font-size: 22px;
    font-weight: 700;
    line-height: 1;
  }

  .stat-label {
    font-size: 12px;
    color: #86909c;
  }

  .stat-item.error .stat-value {
    color: #f53f3f;
  }
  .stat-item.error .stat-icon {
    color: #f53f3f;
  }

  .stat-item.warning .stat-value {
    color: #ff7d00;
  }
  .stat_item.warning .stat-icon {
    color: #ff7d00;
  }

  .stat-item.info .stat-value {
    color: #165dff;
  }
  .stat-item.info .stat-icon {
    color: #165dff;
  }

  .stat-item.total .stat-value {
    color: #1d2129;
  }

  .stat-divider {
    width: 1px;
    height: 28px;
    background: #e5e6eb;
  }

  /* 违规项滚动区域 */
  .violations-scroll {
    flex: 1;
    overflow-y: auto;
    padding: 12px 16px;
  }

  /* 空状态 */
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 20px;
    color: #c9cdd4;
  }

  .empty-icon {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: #e8ffea;
    color: #00b42a;
    font-size: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 12px;
  }

  .empty-text {
    font-size: 15px;
    font-weight: 500;
    color: #4e5969;
    margin: 0 0 6px;
  }

  .empty-subtext {
    font-size: 13px;
    color: #86909c;
    margin: 0;
  }

  /* 分组 */
  .violation-group {
    margin-bottom: 12px;
  }

  .group-header {
    padding: 6px 12px;
    margin-bottom: 8px;
    border-radius: 4px;
  }

  .group-header.error {
    background: #ffece8;
  }
  .group-header.warning {
    background: #fff7e8;
  }
  .group-header.info {
    background: #e8f3ff;
  }

  .group-badge {
    font-size: 12px;
    font-weight: 600;
  }

  .group-header.error .group-badge {
    color: #f53f3f;
  }
  .group-header.warning .group-badge {
    color: #ff7d00;
  }
  .group-header.info .group-badge {
    color: #165dff;
  }

  /* 违规卡片 - 使用 deep 选择器覆盖内联子组件样式 */
  :deep(.violation-card) {
    background: #fff;
    border: 1px solid #e5e6eb;
    border-radius: 8px;
    padding: 14px 16px;
    margin-bottom: 8px;
    cursor: pointer;
    transition: all 0.25s ease;
    border-left: 3px solid transparent;
  }

  :deep(.violation-card:hover) {
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    transform: translateY(-1px);
  }

  :deep(.violation-card.error) {
    border-left-color: #f53f3f;
  }
  :deep(.violation-card.warning) {
    border-left-color: #ff7d00;
  }
  :deep(.violation-card.info) {
    border-left-color: #165dff;
  }

  :deep(.card-header) {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
  }

  :deep(.rule-name) {
    font-size: 13px;
    font-weight: 600;
    color: #1d2129;
    flex: 1;
  }

  :deep(.line-number) {
    font-size: 12px;
    color: #86909c;
    font-family: 'JetBrains Mono', monospace;
  }

  :deep(.card-body) {
    margin-bottom: 8px;
  }

  :deep(.message) {
    font-size: 13px;
    color: #4e5969;
    margin: 0 0 6px;
    line-height: 1.5;
  }

  :deep(.suggestion) {
    font-size: 12px;
    color: #86909c;
    margin: 0 0 6px;
    line-height: 1.5;
  }

  :deep(.suggestion-label) {
    font-weight: 500;
  }

  :deep(.source-line) {
    font-family: 'JetBrains Mono', Consolas, monospace;
    font-size: 12px;
    color: #86909c;
    background: #f2f3f5;
    padding: 8px 10px;
    border-radius: 4px;
    margin: 6px 0 0;
    overflow-x: auto;
    white-space: pre-wrap;
    word-break: break-all;
  }

  :deep(.card-footer) {
    text-align: right;
  }
</style>
