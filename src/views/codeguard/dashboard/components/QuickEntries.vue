<template>
  <div class="quick-entries art-card">
    <div class="qe-header">
      <h3 class="qe-title">{{ t('cg.dashboard.quickActions') }}</h3>
      <div class="qe-tabs">
        <span
          v-for="(tab, i) in tabs"
          :key="tab"
          class="qe-tab"
          :class="{ 'qe-tab--active': activeTab === i }"
          @click="activeTab = i"
          >{{ tab }}</span
        >
      </div>
    </div>
    <div class="qe-list">
      <div
        v-for="entry in entries"
        :key="entry.name"
        class="qe-item"
        @click="router.push(entry.path)"
      >
        <div class="qe-item__left">
          <ArtSvgIcon :icon="entry.icon" class="qe-item__icon" />
          <div class="qe-item__info">
            <span class="qe-item__name">{{ entry.name }}</span>
            <span class="qe-item__desc">{{ entry.desc }}</span>
          </div>
        </div>
        <div class="qe-item__right">
          <span class="qe-item__tag">{{ entry.tag }}</span>
          <ArtSvgIcon icon="ri:arrow-right-s-line" class="qe-item__arrow" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useI18n } from 'vue-i18n'

  const router = useRouter()
  const { t } = useI18n()

  const tabs = [t('cg.common.all'), t('cg.common.tools'), t('cg.common.settings')]
  const activeTab = ref(0)

  const entries = [
    {
      name: t('cg.dashboard.skillsEditor'),
      desc: t('cg.dashboard.skillsEditorDesc'),
      icon: 'ri:magic-line',
      path: '/codeguard/skills-editor',
      tag: t('cg.tags.coreFeature')
    },
    {
      name: t('cg.dashboard.codeValidator'),
      desc: t('cg.dashboard.codeValidatorDesc'),
      icon: 'ri:code-s-slash-line',
      path: '/codeguard/code-validator',
      tag: t('cg.tags.coreFeature')
    },
    {
      name: t('cg.dashboard.templateLibrary'),
      desc: t('cg.dashboard.templateLibraryDesc'),
      icon: 'ri:stack-line',
      path: '/codeguard/template-library',
      tag: t('cg.tags.resource')
    },
    {
      name: t('cg.dashboard.tutorial'),
      desc: t('cg.dashboard.tutorialDesc'),
      icon: 'ri:book-open-line',
      path: '/codeguard/tutorial',
      tag: t('cg.tags.doc')
    }
  ]
</script>

<style scoped>
  .quick-entries {
    border-radius: 12px;
    padding: 18px 22px;
    display: flex;
    flex-direction: column;
  }
  .qe-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    flex-shrink: 0;
  }
  .qe-title {
    font-size: 15px;
    font-weight: 600;
    margin: 0;
    color: var(--art-gray-800);
  }
  .qe-tabs {
    display: flex;
    gap: 4px;
    background: var(--art-gray-100);
    border-radius: 8px;
    padding: 2px;
  }
  .qe-tab {
    padding: 4px 12px;
    font-size: 12px;
    cursor: pointer;
    border-radius: 6px;
    color: var(--art-gray-500);
    transition: all 0.2s;
  }
  .qe-tab--active {
    background: var(--default-box-color);
    color: var(--art-gray-800);
    font-weight: 500;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  }

  .qe-list {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .qe-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 14px;
    border-radius: 9px;
    cursor: pointer;
    transition: all 0.2s;
  }
  .qe-item:hover {
    background: var(--art-gray-100);
  }

  .qe-item__left {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .qe-item__icon {
    width: 36px;
    height: 36px;
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
    color: #fff;
    font-size: 17px;
    flex-shrink: 0;
  }
  .qe-item__info {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .qe-item__name {
    font-size: 13.5px;
    font-weight: 600;
    color: var(--art-gray-800);
  }
  .qe-item__desc {
    font-size: 11.5px;
    color: var(--art-gray-500);
  }

  .qe-item__right {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }
  .qe-item__tag {
    font-size: 11px;
    padding: 2px 8px;
    border-radius: 4px;
    background: color-mix(in srgb, var(--color-primary) 8%, transparent);
    color: var(--color-primary);
    font-weight: 500;
  }
  .qe-item__arrow {
    font-size: 16px;
    color: var(--art-gray-400);
    transition: all 0.2s;
  }
  .qe-item:hover .qe-item__arrow {
    color: var(--color-primary);
    transform: translateX(3px);
  }

  html.dark .qe-tab--active {
    background: var(--art-gray-300);
    color: var(--art-gray-100);
  }
  html.dark .qe-tab {
    color: var(--art-gray-600);
  }
  html.dark .qe-item:hover {
    background: var(--art-gray-300);
  }
  html.dark .qe-title {
    color: var(--art-gray-200);
  }
  html.dark .qe-item__name {
    color: var(--art-gray-100);
  }
  html.dark .qe-item__desc {
    color: var(--art-gray-600);
  }
  html.dark .qe-tabs {
    background: var(--art-gray-300);
  }
</style>
