<template>
  <div class="chart-panel art-card">
    <div class="panel-header">
      <h3 class="panel-title">{{ t('cg.dashboard.violationCount') }}</h3>
      <el-tag size="small" type="success" effect="light" round>{{
        t('cg.dashboard.violationTrend')
      }}</el-tag>
    </div>
    <div ref="barRef" class="panel-body"></div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted } from 'vue'
  import { useI18n } from 'vue-i18n'
  import * as echarts from 'echarts/core'
  import { BarChart } from 'echarts/charts'
  import { GridComponent, TooltipComponent } from 'echarts/components'
  import { CanvasRenderer } from 'echarts/renderers'
  import type { EChartsCoreOption } from 'echarts'
  import { trendData } from '../mock'

  echarts.use([BarChart, GridComponent, TooltipComponent, CanvasRenderer])

  const barRef = ref<HTMLElement>()
  let chartInstance: echarts.ECharts | null = null
  const { t } = useI18n()

  function getThemeColors() {
    const style = getComputedStyle(document.documentElement)
    return {
      textColor: style.getPropertyValue('--art-gray-500').trim() || '#949eb7',
      axisLine: style.getPropertyValue('--art-card-border').trim() || 'rgba(0,0,0,0.08)',
      splitLine: style.getPropertyValue('--art-gray-200').trim() || '#f2f4f5',
      tooltipBg: style.getPropertyValue('--default-box-color').trim() || '#fff',
      tooltipBorder: style.getPropertyValue('--art-card-border').trim() || '#e5e6eb',
      tooltipText: style.getPropertyValue('--art-gray-800').trim() || '#383853',
      primary: style.getPropertyValue('--color-primary').trim() || 'oklch(0.7 0.23 260)',
      secondary: style.getPropertyValue('--color-secondary').trim() || 'oklch(0.72 0.19 231.6)'
    }
  }

  function renderChart() {
    if (!barRef.value) return
    if (!chartInstance) chartInstance = echarts.init(barRef.value)

    const c = getThemeColors()
    const data = trendData.slice(-12)

    const option: EChartsCoreOption = {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: c.tooltipBg,
        borderColor: c.tooltipBorder,
        borderRadius: 8,
        textStyle: { color: c.tooltipText, fontSize: 12 }
      },
      grid: { left: 40, right: 16, top: 16, bottom: 24 },
      xAxis: {
        type: 'category',
        data: data.map((d) => d.date),
        axisLine: { lineStyle: { color: c.axisLine } },
        axisLabel: { color: c.textColor, fontSize: 10 },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: c.splitLine, type: 'dashed' } },
        axisLabel: { color: c.textColor, fontSize: 10 },
        axisLine: { show: false }
      },
      series: [
        {
          type: 'bar',
          data: data.map((d) => d.violations),
          barWidth: '44%',
          itemStyle: {
            borderRadius: [4, 4, 0, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: c.primary },
              { offset: 1, color: c.secondary }
            ])
          },
          animationDuration: 1200,
          animationEasing: 'elasticOut'
        }
      ]
    }

    chartInstance.setOption(option, true)
  }

  function handleResize() {
    chartInstance?.resize()
  }

  onMounted(() => {
    renderChart()
    window.addEventListener('resize', handleResize)
  })
  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    chartInstance?.dispose()
    chartInstance = null
  })
</script>

<style scoped>
  .chart-panel {
    border-radius: 12px;
    padding: 18px 22px;
    min-height: 320px;
    display: flex;
    flex-direction: column;
  }
  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
    flex-shrink: 0;
  }
  .panel-title {
    font-size: 15px;
    font-weight: 600;
    margin: 0;
    color: var(--art-gray-800);
  }
  .panel-body {
    flex: 1;
    min-height: 260px;
  }
  html.dark .panel-title {
    color: var(--art-gray-200);
  }
</style>
