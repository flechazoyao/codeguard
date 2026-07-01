<template>
  <div class="skills-editor-page page-container">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="page-header__left">
        <h1 class="page-title">Skills 技能编辑器</h1>
        <p class="page-subtitle">可视化配置 CodeGuard AI 编码规范技能包</p>
      </div>
      <div class="page-header__actions">
        <el-button :icon="RefreshLeft" @click="handleReset">重置</el-button>
        <el-button type="primary" :icon="Download" @click="handleDownloadSKILL">
          下载 SKILL.md
        </el-button>
      </div>
    </div>

    <!-- 主内容区：左右分栏 -->
    <div class="main-layout">
      <!-- 左侧：编辑区卡片 -->
      <div class="editor-card modern-card">
        <el-tabs v-model="activeTab" tab-position="left" class="editor-tabs" stretch>
          <!-- 基础信息 Tab -->
          <el-tab-pane name="basic">
            <template #label>
              <div class="tab-label">
                <el-icon class="tab-icon"><Document /></el-icon>
                <span class="tab-text">基础信息</span>
              </div>
            </template>
            <BasicInfoForm />
          </el-tab-pane>

          <!-- 组件白名单 Tab -->
          <el-tab-pane name="whitelist">
            <template #label>
              <div class="tab-label">
                <el-icon class="tab-icon"><Grid /></el-icon>
                <span class="tab-text">组件白名单</span>
              </div>
            </template>
            <ComponentWhitelist />
          </el-tab-pane>

          <!-- Design Token Tab -->
          <el-tab-pane name="tokens">
            <template #label>
              <div class="tab-label">
                <el-icon class="tab-icon"><Brush /></el-icon>
                <span class="tab-text">Design Token</span>
              </div>
            </template>
            <TokenEditor />
          </el-tab-pane>

          <!-- 规则黑名单 Tab -->
          <el-tab-pane name="rules">
            <template #label>
              <div class="tab-label">
                <el-icon class="tab-icon"><CircleClose /></el-icon>
                <span class="tab-text">规则黑名单</span>
              </div>
            </template>
            <RuleBlacklist />
          </el-tab-pane>
        </el-tabs>
      </div>

      <!-- 右侧：预览区卡片 -->
      <div class="preview-card modern-card">
        <div class="preview-card__header">
          <h3 class="preview-card__title">SKILL.md 预览</h3>
          <div class="preview-card__actions">
            <el-button type="success" size="small" plain>复制</el-button>
            <el-button type="primary" size="small" plain>下载</el-button>
          </div>
        </div>
        <div class="preview-card__body">
          <PreviewPanel />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { ElMessage, ElMessageBox } from 'element-plus'
  import {
    RefreshLeft,
    Download,
    Document,
    Grid,
    Brush,
    CircleClose
  } from '@element-plus/icons-vue'
  import { useCodeGuardStore } from '@/store/modules/codeguard'
  import { generateSkillMD } from './composables/useSkillGenerator'
  import BasicInfoForm from './components/BasicInfoForm.vue'
  import ComponentWhitelist from './components/ComponentWhitelist.vue'
  import TokenEditor from './components/TokenEditor.vue'
  import RuleBlacklist from './components/RuleBlacklist.vue'
  import PreviewPanel from './components/PreviewPanel.vue'

  const store = useCodeGuardStore()
  const activeTab = ref('basic')

  async function handleReset() {
    try {
      await ElMessageBox.confirm(
        '确定要重置所有配置为默认值吗？当前修改将丢失。',
        '确认重置',
        {
          confirmButtonText: '确定重置',
          cancelButtonText: '取消',
          type: 'warning'
        }
      )
      store.resetToDefault()
      activeTab.value = 'basic'
      ElMessage.success('已重置为默认配置')
    } catch {
      // 用户取消
    }
  }

  function handleDownloadSKILL() {
    const content = generateSkillMD(store.currentSkill)
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url

    const safeName = store.currentSkill.basicInfo.name.replace(
      /[^a-zA-Z0-9_\u4e00-\u9fa5-]/g,
      '_'
    )
    link.download = `${safeName || 'skill'}.SKILL.md`

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    ElMessage.success('SKILL.md 文件已下载')
  }
</script>

<style scoped>
  .skills-editor-page {
    padding: 24px;
    min-height: 100%;
    background: var(--modern-bg-subtle);
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  /* 页面头部 */
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
  }

  .page-header__left {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .page-title {
    font-size: 22px;
    font-weight: 600;
    color: var(--modern-fg);
    margin: 0;
    letter-spacing: -0.3px;
  }

  .page-subtitle {
    font-size: 13px;
    color: var(--modern-fg-muted);
    margin: 0;
    line-height: 1.5;
  }

  .page-header__actions {
    display: flex;
    gap: 10px;
  }

  /* 主布局 */
  .main-layout {
    flex: 1;
    display: flex;
    gap: 16px;
    overflow: hidden;
    min-height: 0;
  }

  /* 左侧编辑卡片 */
  .editor-card {
    width: 55%;
    min-width: 480px;
    background: var(--modern-bg-elevated);
    border: 1px solid var(--modern-border-light);
    border-radius: var(--modern-radius-lg);
    box-shadow: var(--modern-shadow-sm);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  /* 左侧 Tab 样式 */
  .editor-tabs {
    height: 100%;
    flex: 1;
    display: flex;
  }

  .editor-tabs :deep(.el-tabs__header) {
    width: 160px;
    background: var(--modern-bg-subtle);
    border-right: 1px solid var(--modern-border-light);
    margin-right: 0;
    padding: 12px 0;
  }

  .editor-tabs :deep(.el-tabs__nav-wrap) {
    padding-top: 0;
  }

  .editor-tabs :deep(.el-tabs__item) {
    height: auto;
    line-height: normal;
    padding: 12px 20px;
    text-align: left;
    color: var(--modern-fg-secondary);
    font-size: 13px;
    border-radius: 0 var(--modern-radius-md) var(--modern-radius-md) 0;
    margin: 2px 8px 2px 0;
    transition: all var(--modern-transition);
    position: relative;
    font-weight: 500;
  }

  .editor-tabs :deep(.el-tabs__item:hover) {
    color: var(--modern-primary);
    background: var(--modern-primary-bg);
  }

  .editor-tabs :deep(.el-tabs__item.is-active) {
    color: var(--modern-primary);
    background: var(--modern-primary-bg);
    font-weight: 600;
  }

  .editor-tabs :deep(.el-tabs__item.is-active)::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 24px;
    background: var(--modern-primary);
    border-radius: 0 3px 3px 0;
  }

  .editor-tabs :deep(.el-tabs__active-bar) {
    display: none;
  }

  .tab-label {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .tab-icon {
    font-size: 16px;
    flex-shrink: 0;
  }

  .tab-text {
    white-space: nowrap;
  }

  .editor-tabs :deep(.el-tabs__content) {
    height: 100%;
    overflow-y: auto;
    padding: 0;
    flex: 1;
  }

  .editor-tabs :deep(.el-tab-pane) {
    height: 100%;
    overflow-y: auto;
    padding: 24px 28px;
  }

  /* 右侧预览卡片 */
  .preview-card {
    flex: 1;
    min-width: 400px;
    background: var(--modern-bg-elevated);
    border: 1px solid var(--modern-border-light);
    border-radius: var(--modern-radius-lg);
    box-shadow: var(--modern-shadow-sm);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .preview-card__header {
    padding: 16px 20px;
    border-bottom: 1px solid var(--modern-border-light);
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-shrink: 0;
  }

  .preview-card__title {
    font-size: 15px;
    font-weight: 600;
    color: var(--modern-fg);
    margin: 0;
  }

  .preview-card__actions {
    display: flex;
    gap: 8px;
  }

  .preview-card__body {
    flex: 1;
    overflow: hidden;
    min-height: 0;
  }

  /* 滚动条 */
  .editor-tabs :deep(.el-tabs__content::-webkit-scrollbar),
  .editor-tabs :deep(.el-tab-pane::-webkit-scrollbar) {
    width: 6px;
  }

  .editor-tabs :deep(.el-tabs__content::-webkit-scrollbar-track),
  .editor-tabs :deep(.el-tab-pane::-webkit-scrollbar-track) {
    background: transparent;
  }

  .editor-tabs :deep(.el-tabs__content::-webkit-scrollbar-thumb),
  .editor-tabs :deep(.el-tab-pane::-webkit-scrollbar-thumb) {
    background: var(--modern-border);
    border-radius: 3px;
  }

  .editor-tabs :deep(.el-tabs__content::-webkit-scrollbar-thumb:hover),
  .editor-tabs :deep(.el-tab-pane::-webkit-scrollbar-thumb:hover) {
    background: var(--modern-fg-muted);
  }
</style>
