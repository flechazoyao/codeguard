<template>
  <div class="dashboard-page">
    <!-- 顶部横幅 -->
    <div class="dashboard-banner">
      <div class="banner-content">
        <h1 class="banner-title">CodeGuard 数据大盘</h1>
        <p class="banner-desc">
          系统代码质量监控大盘，实时跟踪代码规范执行情况，所有修复运行稳定，数据按时汇聚。
        </p>
        <el-button type="primary" :icon="Promotion" class="banner-btn">
          查看详情
        </el-button>
      </div>
      <div class="banner-visual">
        <el-icon :size="72" class="visual-icon"><ShieldCheck /></el-icon>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 统计卡片行 -->
      <StatCards />

      <!-- 图表行 -->
      <div class="chart-row">
        <div class="chart-card modern-card">
          <div class="chart-card__header">
            <h3 class="chart-card__title">违规量趋势</h3>
            <div class="chart-card__subtitle">
              <span class="trend-up trend-badge">
                <el-icon><TrendCharts /></el-icon>
                增长 11%
              </span>
            </div>
          </div>
          <div class="chart-card__body">
            <BarChart />
          </div>
        </div>

        <div class="chart-card modern-card">
          <div class="chart-card__header">
            <h3 class="chart-card__title">修复趋势</h3>
            <div class="chart-card__subtitle">近 7 天修复量统计</div>
          </div>
          <div class="chart-card__body">
            <AreaChart />
          </div>
        </div>
      </div>

      <!-- 底部行 -->
      <div class="bottom-row">
        <div class="quick-card modern-card">
          <div class="quick-card__header">
            <h3 class="quick-card__title">快捷功能</h3>
            <div class="quick-card__tabs">
              <el-radio-group v-model="activeTab" size="small">
                <el-radio-button label="all">全部</el-radio-button>
                <el-radio-button label="tools">工具</el-radio-button>
                <el-radio-button label="settings">设置</el-radio-button>
              </el-radio-group>
            </div>
          </div>
          <div class="quick-card__body">
            <QuickEntries :active-tab="activeTab" />
          </div>
        </div>

        <div class="activity-card modern-card">
          <div class="activity-card__header">
            <h3 class="activity-card__title">动态</h3>
            <span class="activity-card__subtitle">最近 10 条检测记录</span>
          </div>
          <div class="activity-card__body">
            <RecentRecords />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import {
    Promotion,
    ShieldCheck,
    TrendCharts
  } from '@element-plus/icons-vue'
  import StatCards from './components/StatCards.vue'
  import BarChart from './components/BarChart.vue'
  import AreaChart from './components/AreaChart.vue'
  import QuickEntries from './components/QuickEntries.vue'
  import RecentRecords from './components/RecentRecords.vue'

  const activeTab = ref('all')
</script>

<style scoped>
  .dashboard-page {
    min-height: 100%;
    background: var(--modern-bg-subtle);
  }

  /* ========== 顶部横幅 ========== */
  .dashboard-banner {
    position: relative;
    overflow: hidden;
    margin: 20px 24px 0;
    border-radius: var(--modern-radius-xl);
    padding: 36px 40px;
    background: linear-gradient(
      135deg,
      #6366f1 0%,
      #8b5cf6 50%,
      #a855f7 100%
    );
    color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 140px;
    box-shadow: 0 8px 24px -8px rgba(99, 102, 241, 0.4);
  }

  .dashboard-banner::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.12) 0%, transparent 40%),
      radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.08) 0%, transparent 35%);
    pointer-events: none;
  }

  .banner-content {
    position: relative;
    z-index: 1;
    max-width: 520px;
  }

  .banner-title {
    font-size: 26px;
    font-weight: 700;
    margin: 0 0 10px 0;
    letter-spacing: -0.3px;
    line-height: 1.3;
  }

  .banner-desc {
    font-size: 14px;
    margin: 0 0 22px 0;
    opacity: 0.88;
    line-height: 1.6;
    max-width: 440px;
  }

  .banner-btn {
    background: #fff !important;
    color: #6366f1 !important;
    border-color: transparent !important;
    font-weight: 600 !important;
    padding: 10px 28px !important;
    border-radius: var(--modern-radius-md) !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15) !important;
    transition: all 0.25s ease !important;
  }

  .banner-btn:hover {
    transform: translateY(-1px) !important;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2) !important;
  }

  .banner-visual {
    position: relative;
    flex-shrink: 0;
    width: 140px;
    height: 140px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .visual-icon {
    z-index: 1;
    color: rgba(255, 255, 255, 0.85);
    filter: drop-shadow(0 4px 20px rgba(99, 102, 241, 0.5));
  }

  /* ========== 主内容区 ========== */
  .main-content {
    padding: 20px 24px 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  /* 图表行 */
  .chart-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .chart-card {
    background: var(--modern-bg-elevated);
    border: 1px solid var(--modern-border-light);
    border-radius: var(--modern-radius-lg);
    box-shadow: var(--modern-shadow-sm);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .chart-card__header {
    padding: 16px 20px;
    border-bottom: 1px solid var(--modern-border-light);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .chart-card__title {
    font-size: 15px;
    font-weight: 600;
    color: var(--modern-fg);
    margin: 0;
  }

  .chart-card__subtitle {
    font-size: 12px;
    color: var(--modern-fg-muted);
  }

  .trend-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 10px;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 600;
  }

  .trend-up {
    color: var(--modern-emerald);
    background: rgba(16, 185, 129, 0.1);
  }

  .chart-card__body {
    padding: 20px;
    height: 280px;
  }

  /* 底部行 */
  .bottom-row {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 16px;
  }

  .quick-card,
  .activity-card {
    background: var(--modern-bg-elevated);
    border: 1px solid var(--modern-border-light);
    border-radius: var(--modern-radius-lg);
    box-shadow: var(--modern-shadow-sm);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .quick-card__header,
  .activity-card__header {
    padding: 16px 20px;
    border-bottom: 1px solid var(--modern-border-light);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .quick-card__title,
  .activity-card__title {
    font-size: 15px;
    font-weight: 600;
    color: var(--modern-fg);
    margin: 0;
  }

  .activity-card__subtitle {
    font-size: 12px;
    color: var(--modern-fg-muted);
  }

  .quick-card__body,
  .activity-card__body {
    padding: 16px 20px;
    flex: 1;
    overflow: hidden;
  }
</style>
