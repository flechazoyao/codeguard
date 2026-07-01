<template>
  <div class="stat-cards-grid">
    <div
      v-for="(card, index) in cardsWithVars"
      :key="card.label"
      class="stat-card art-card"
      :style="{ '--delay': index * 0.08 + 's', '--card-accent': card.colorVar }"
    >
      <div class="stat-card__label-row">
        <span class="stat-card__label">{{ t(card.labelKey ?? '') }}</span>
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
  import { computed } from 'vue'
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
    border-radius: var(--modern-radius-lg);
    background: var(--modern-bg-elevated);
    border: 1px solid var(--modern-border-light);
    box-shadow: var(--modern-shadow-sm);
    transition: all var(--modern-transition);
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
    box-shadow: var(--modern-shadow-md);
    transform: translateY(-2px);
    border-color: var(--modern-border);
  }

  .stat-card__label-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
  }

  .stat-card__label {
    font-size: 13px;
    color: var(--modern-fg-muted);
    font-weight: 400;
  }

  .stat-card__more {
    font-size: 16px;
    color: var(--modern-fg-muted);
    cursor: pointer;
    transition: color var(--modern-transition);
  }

  .stat-card__more:hover {
    color: var(--modern-fg-secondary);
  }

  .stat-card__value-row {
    display: flex;
    align-items: baseline;
    gap: 12px;
  }

  .stat-card__number {
    font-size: 28px !important;
    font-weight: 700 !important;
    color: var(--modern-fg) !important;
    letter-spacing: -0.5px;
    line-height: 1.2;
  }

  .stat-card__trend {
    font-size: 12px;
    font-weight: 600;
    padding: 3px 8px;
    border-radius: 6px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .trend--up {
    color: var(--modern-emerald);
    background: rgba(16, 185, 129, 0.1);
  }

  .trend--down {
    color: #ef4444;
    background: rgba(239, 68, 68, 0.1);
  }
</style>
