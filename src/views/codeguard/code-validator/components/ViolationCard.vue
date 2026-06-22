<!--
  违规卡片组件
  展示单条违规信息，支持点击跳转和一键修复按钮
-->
<template>
  <div class="violation-card" :class="[violation.severity]" @click="$emit('click')">
    <div class="card-header">
      <el-tag :type="severityTagType" size="small" effect="dark" round>
        {{ severityLabel }}
      </el-tag>
      <span class="rule-name">{{ violation.ruleName }}</span>
      <span class="line-number">行 {{ violation.line }}</span>
    </div>
    <div class="card-body">
      <p class="message">{{ violation.message }}</p>
      <p v-if="violation.suggestion" class="suggestion">
        <span class="suggestion-label">💡 建议：</span>{{ violation.suggestion }}
      </p>
      <pre v-if="violation.sourceLine" class="source-line">{{ violation.sourceLine }}</pre>
    </div>
    <div v-if="violation.autoFixable" class="card-footer">
      <el-button size="small" type="primary" link @click.stop="$emit('fix')">
        🛠 一键修复
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import type { Violation } from '../types'

  const props = defineProps<{
    violation: Violation
  }>()

  defineEmits<{
    (e: 'click'): void
    (e: 'fix'): void
  }>()

  /** 严重程度中文标签 */
  const severityLabel = computed(() => {
    const map: Record<string, string> = { error: '错误', warning: '警告', info: '提示' }
    return map[props.violation.severity] ?? props.violation.severity
  })

  /** el-tag 类型映射 */
  const severityTagType = computed((): '' | 'danger' | 'warning' | 'info' => {
    const map: Record<string, '' | 'danger' | 'warning' | 'info'> = {
      error: 'danger',
      warning: 'warning',
      info: 'info'
    }
    return map[props.violation.severity] ?? ''
  })
</script>

<style scoped>
  .violation-card {
    background: #fff;
    border: 1px solid #e5e6eb;
    border-radius: 8px;
    padding: 14px 16px;
    margin-bottom: 8px;
    cursor: pointer;
    transition: all 0.25s ease;
    border-left: 3px solid transparent;
  }

  .violation-card:hover {
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    transform: translateY(-1px);
  }

  .violation-card.error {
    border-left-color: #f53f3f;
  }
  .violation-card.warning {
    border-left-color: #ff7d00;
  }
  .violation-card.info {
    border-left-color: #165dff;
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
  }

  .rule-name {
    font-size: 13px;
    font-weight: 600;
    color: #1d2129;
    flex: 1;
  }

  .line-number {
    font-size: 12px;
    color: #86909c;
    font-family: 'JetBrains Mono', monospace;
  }

  .card-body {
    margin-bottom: 8px;
  }

  .message {
    font-size: 13px;
    color: #4e5969;
    margin: 0 0 6px;
    line-height: 1.5;
  }

  .suggestion {
    font-size: 12px;
    color: #86909c;
    margin: 0 0 6px;
    line-height: 1.5;
  }

  .suggestion-label {
    font-weight: 500;
  }

  .source-line {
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

  .card-footer {
    text-align: right;
  }
</style>
