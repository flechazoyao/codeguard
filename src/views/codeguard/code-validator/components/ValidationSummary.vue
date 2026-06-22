<!--
  底部校验统计摘要栏
  显示总检测数、错误数、警告数、通过率及进度条可视化
-->
<template>
  <div class="validation-summary-bar">
    <div class="summary-left">
      <div class="summary-item">
        <span class="label">总检测</span>
        <span class="value total">{{ summary.total }}</span>
      </div>
      <div class="summary-item">
        <span class="label">错误</span>
        <span class="value error">{{ summary.errors }}</span>
      </div>
      <div class="summary-item">
        <span class="label">警告</span>
        <span class="value warning">{{ summary.warnings }}</span>
      </div>
    </div>

    <div class="summary-right">
      <div class="pass-rate-section">
        <span class="label">通过率</span>
        <span class="value pass-rate" :class="passRateClass">{{ passRateText }}</span>
      </div>
      <div class="progress-wrapper">
        <el-progress
          :percentage="passRate"
          :stroke-width="8"
          :show-text="false"
          :color="progressColor"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import type { ValidationSummary } from '../types'

  const props = withDefaults(
    defineProps<{
      /** 校验摘要数据 */
      summary: ValidationSummary
    }>(),
    () => ({
      summary: { total: 0, errors: 0, warnings: 0, infos: 0 }
    })
  )

  /** 通过率计算：基于总代码行数中无违规的比例 */
  const passRate = computed(() => {
    if (props.summary.total === 0) return 100
    // 通过率 = (无违规的相对比例) * 100，这里简化为基于违规数估算
    const issueCount = props.summary.errors + props.summary.warnings
    if (issueCount === 0) return 100
    // 用反比估算：违规越少通过率越高
    const rate = Math.max(0, Math.round((1 - issueCount / (issueCount + 5)) * 100))
    return rate
  })

  /** 通过率文本 */
  const passRateText = computed(() => `${passRate.value}%`)

  /** 通过率样式类 */
  const passRateClass = computed(() => {
    if (passRate.value >= 80) return 'good'
    if (passRate.value >= 50) return 'medium'
    return 'poor'
  })

  /** 进度条颜色 */
  const progressColor = computed(() => {
    if (passRate.value >= 80) return '#00B42A'
    if (passRate.value >= 50) return '#FF7D00'
    return '#F53F3F'
  })
</script>

<style scoped>
  .validation-summary-bar {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    background: #fff;
    border-top: 1px solid #e5e6eb;
    gap: 24px;
  }

  .summary-left {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .summary-right {
    display: flex;
    align-items: center;
    gap: 16px;
    flex: 1;
    max-width: 320px;
  }

  .summary-item {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .pass-rate-section {
    display: flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
  }

  .label {
    font-size: 12px;
    color: #86909c;
  }

  .value {
    font-size: 16px;
    font-weight: 700;
    line-height: 1;
  }

  .value.total {
    color: #1d2129;
  }
  .value.error {
    color: #f53f3f;
  }
  .value.warning {
    color: #ff7d00;
  }

  .pass-rate.good {
    color: #00b42a;
  }
  .pass-rate.medium {
    color: #ff7d00;
  }
  .pass-rate.poor {
    color: #f53f3f;
  }

  .progress-wrapper {
    flex: 1;
    min-width: 120px;
  }
</style>
