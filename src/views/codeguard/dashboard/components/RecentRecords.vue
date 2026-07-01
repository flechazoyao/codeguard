<template>
  <div class="recent-records art-card">
    <div class="rr-header">
      <h3 class="rr-title">{{ t('cg.dashboard.dynamic') }}</h3>
      <span class="rr-subtitle">{{
        t('cg.dashboard.recentRecords', { count: records.length })
      }}</span>
    </div>
    <div class="rr-list">
      <div v-for="record in records.slice(0, 6)" :key="record.id" class="rr-item">
        <div class="rr-item__dot" :class="'dot--' + record.status"></div>
        <div class="rr-item__body">
          <div class="rr-item__top">
            <span class="rr-item__file">{{ record.fileName }}</span>
            <span class="rr-item__time">{{ record.timestamp }}</span>
          </div>
          <p class="rr-item__msg">{{ recordMsg(record) }}</p>
        </div>
        <el-tag
          :type="statusType(record.status)"
          size="small"
          effect="light"
          round
          class="rr-item__status"
        >
          {{ statusText(record.status) }}
        </el-tag>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import type { RecentRecord } from '@/types/codeguard'
  import { useI18n } from 'vue-i18n'

  defineProps<{ records: RecentRecord[] }>()
  const { t } = useI18n()

  function statusType(status: string): 'success' | 'warning' | 'danger' | 'info' {
    const map: Record<string, 'success' | 'warning' | 'danger' | 'info'> = {
      passed: 'success',
      warning: 'warning',
      failed: 'danger'
    }
    return map[status] ?? 'info'
  }
  function statusText(status: string): string {
    return (
      {
        passed: t('cg.dashboard.status.passed'),
        warning: t('cg.dashboard.status.warning'),
        failed: t('cg.dashboard.status.failed')
      }[status] ?? 'Unknown'
    )
  }
  function recordMsg(r: RecentRecord): string {
    if (r.violations === 0) return t('cg.dashboard.recordMsg.noViolation')
    if (r.violations <= 3)
      return t('cg.dashboard.recordMsg.minorViolation', { count: r.violations })
    return t('cg.dashboard.recordMsg.majorViolation', { count: r.violations })
  }
</script>

<style scoped>
  .recent-records {
    border-radius: 12px;
    padding: 18px 22px;
    display: flex;
    flex-direction: column;
  }
  .rr-header {
    display: flex;
    align-items: baseline;
    gap: 10px;
    margin-bottom: 16px;
    flex-shrink: 0;
  }
  .rr-title {
    font-size: 15px;
    font-weight: 600;
    margin: 0;
    color: var(--art-gray-800);
  }
  .rr-subtitle {
    font-size: 12px;
    color: var(--art-gray-500);
  }

  .rr-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .rr-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 10px 12px;
    border-radius: 9px;
    transition: background 0.2s;
    cursor: pointer;
  }
  .rr-item:hover {
    background: var(--art-gray-100);
  }

  .rr-item__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-top: 6px;
    flex-shrink: 0;
  }
  .dot--passed {
    background: var(--color-success);
  }
  .dot--warning {
    background: var(--color-warning);
  }
  .dot--failed {
    background: var(--color-danger);
  }

  .rr-item__body {
    flex: 1;
    min-width: 0;
  }
  .rr-item__top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 3px;
  }
  .rr-item__file {
    font-family: Menlo, Monaco, monospace;
    font-size: 12.5px;
    font-weight: 500;
    color: var(--color-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .rr-item__time {
    font-size: 11px;
    color: var(--art-gray-400);
    flex-shrink: 0;
    white-space: nowrap;
  }
  .rr-item__msg {
    font-size: 12px;
    color: var(--art-gray-500);
    margin: 0;
    line-height: 1.5;
  }
  .rr-item__status {
    flex-shrink: 0;
    margin-top: 2px;
  }

  html.dark .rr-title {
    color: var(--art-gray-200);
  }
  html.dark .rr-item:hover {
    background: var(--art-gray-300);
  }
  html.dark .rr-item__file {
    color: var(--color-primary);
  }
  html.dark .rr-item__msg {
    color: var(--art-gray-600);
  }
  html.dark .rr-item__time {
    color: var(--art-gray-600);
  }
</style>
