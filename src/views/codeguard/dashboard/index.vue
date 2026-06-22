<template>
  <div class="cg-dashboard">
    <!-- 顶部横幅卡片 -->
    <div class="dashboard-banner">
      <div class="banner-content">
        <h1 class="banner-title">{{ t('cg.dashboard.title') }}</h1>
        <p class="banner-desc">{{ t('cg.dashboard.desc') }}</p>
        <el-button
          round
          size="default"
          class="banner-btn"
          @click="$router.push('/codeguard/skills-editor')"
        >
          {{ t('cg.common.viewDetails') }}
        </el-button>
      </div>
      <div class="banner-visual">
        <div class="visual-circle visual-circle--1"></div>
        <div class="visual-circle visual-circle--2"></div>
        <div class="visual-icon">
          <ArtSvgIcon icon="ri:shield-check-fill" />
        </div>
      </div>
    </div>

    <!-- 统计卡片行 -->
    <StatCards :stat-cards="statCardsData" />

    <!-- 图表区域：柱状图 + 面积图 -->
    <div class="chart-row">
      <BarChart />
      <AreaChart />
    </div>

    <!-- 底部区域：快捷入口 + 校验记录 -->
    <div class="bottom-row">
      <QuickEntries />
      <RecentRecords :records="recentRecords" />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useI18n } from 'vue-i18n'
  import StatCards from './components/StatCards.vue'
  import BarChart from './components/BarChart.vue'
  import AreaChart from './components/AreaChart.vue'
  import QuickEntries from './components/QuickEntries.vue'
  import RecentRecords from './components/RecentRecords.vue'
  import { statCardsData, recentRecords } from './mock'

  const { t } = useI18n()
</script>

<style scoped>
  .cg-dashboard {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  /* ========== 顶部横幅卡片 - 完全跟随主题色 ========== */
  .dashboard-banner {
    position: relative;
    overflow: hidden;
    border-radius: 14px;
    padding: 32px 36px;
    background: linear-gradient(
      135deg,
      var(--color-primary) 0%,
      var(--banner-mid, var(--color-secondary)) 50%,
      var(--banner-end, color-mix(in oklch, var(--color-secondary), white 15%)) 100%
    );
    color: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 160px;
  }

  .visual-circle {
    position: absolute;
    border-radius: 50%;
    opacity: 0.12;
  }
  .visual-circle--1 {
    width: 200px;
    height: 200px;
    right: -30px;
    top: -60px;
    background: #fff;
  }
  .visual-circle--2 {
    width: 140px;
    height: 140px;
    right: 80px;
    bottom: -40px;
    background: rgba(255, 255, 255, 0.5);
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
    color: var(--color-primary) !important;
    border-color: transparent !important;
    font-weight: 600;
    padding: 10px 28px !important;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
    transition: all 0.25s;
  }
  .banner-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  }

  .banner-visual {
    position: relative;
    flex-shrink: 0;
    width: 180px;
    height: 180px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .visual-icon {
    z-index: 1;
    font-size: 72px;
    color: rgba(255, 255, 255, 0.85);
    filter: drop-shadow(0 4px 20px color-mix(in srgb, var(--color-primary) 60%, transparent));
  }

  .chart-row,
  .bottom-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
</style>
