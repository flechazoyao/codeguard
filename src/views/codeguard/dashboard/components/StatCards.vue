<template>
  <div class="stat-cards-grid">
    <div
      v-for="(card, index) in statCards"
      :key="card.label"
      class="stat-card art-card"
      :style="{ '--delay': index * 0.08 + 's', '--card-accent': card.colorVar }"
    >
      <div class="stat-card__label-row">
        <span class="stat-card__label">{{ t(card.labelKey) }}</span>
        <ArtSvgIcon icon="ri:more-2-fill" class="stat-card__more" />
      </div>
      <div class="stat-card__value-row">
        <ArtCountTo
          :target="card.value"
          :duration="1600"
          :decimals="card.value % 1 !== 0 ? 1 : 0"
          separator=","
          class="stat-card__number"
        />
        <span
          class="stat-card__trend"
          :class="{ 'trend--up': card.trend === 'up', 'trend--down': card.trend === 'down' }"
          >{{ card.trendValue }}</span
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import type { StatCardData } from '@/types/codeguard'
  import { useI18n } from 'vue-i18n'

  const props = defineProps<{ statCards: StatCardData[] }>()
  const { t } = useI18n()

  /** 将硬编码颜色映射为 CSS 变量名 */
  function mapColorVar(raw: string): string {
    const map: Record<string, string> = {
      '#165DFF': 'var(--color-primary)',
      '#00B42A': 'var(--color-success)',
      '#FF7D00': 'var(--color-warning)',
      '#722ED1': 'var(--color-secondary)',
      '#F53F3F': 'var(--color-danger)'
    }
    return map[raw] ?? raw
  }

  /** 给每条数据附加 colorVar */
  const cardsWithVars = computed(() =>
    props.statCards.map((c) => ({ ...c, colorVar: mapColorVar(c.color) }))
  )
</script>

<style scoped>
  .stat-cards-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }

  .stat-card {
    padding: 20px 22px;
    border-radius: 12px;
    transition: all 0.28s cubic-bezier(0.4, 0, 0.2, 1);
    animation: fadeInUp 0.5s ease-out var(--delay) both;
  }
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .stat-card:hover {
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.07);
    transform: translateY(-2px);
  }

  .stat-card__label-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
  }
  .stat-card__label {
    font-size: 13px;
    color: var(--art-gray-500);
    font-weight: 400;
  }
  .stat-card__more {
    font-size: 16px;
    color: var(--art-gray-400);
    cursor: pointer;
    transition: color 0.2s;
  }
  .stat-card__more:hover {
    color: var(--art-gray-600);
  }

  .stat-card__value-row {
    display: flex;
    align-items: baseline;
    gap: 12px;
  }
  .stat-card__number {
    font-size: 30px !important;
    font-weight: 700 !important;
    color: var(--art-gray-800) !important;
    letter-spacing: -0.8px;
    line-height: 1.2;
  }

  .stat-card__trend {
    font-size: 13px;
    font-weight: 600;
    padding: 2px 7px;
    border-radius: 5px;
  }
  .trend--up {
    color: var(--color-success);
    background: color-mix(in srgb, var(--color-success) 8%, transparent);
  }
  .trend--down {
    color: var(--color-danger);
    background: color-mix(in srgb, var(--color-danger) 8%, transparent);
  }

  html.dark .stat-card__number {
    color: var(--art-gray-100) !important;
  }
  html.dark .stat-card__label {
    color: var(--art-gray-600);
  }
</style>
