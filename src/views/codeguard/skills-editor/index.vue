<template>
  <div class="skills-editor-page">
    <!-- 页面标题栏 -->
    <div class="page-header">
      <div class="header-left">
        <h1 class="page-title">⚡ Skills 技能编辑器</h1>
        <p class="page-subtitle">可视化配置 CodeGuard AI 编码规范技能包</p>
      </div>
      <div class="header-actions">
        <el-button :icon="'RefreshLeft'" @click="handleReset" plain>重置</el-button>
        <el-button type="primary" :icon="'Download'" @click="handleDownloadSKILL">
          下载 SKILL.md
        </el-button>
      </div>
    </div>

    <!-- 主内容区：左右分栏 -->
    <div class="main-layout">
      <!-- 左侧：编辑区 -->
      <div class="editor-section">
        <el-tabs v-model="activeTab" tab-position="left" class="editor-tabs" stretch>
          <!-- 基础信息 Tab -->
          <el-tab-pane name="basic">
            <template #label>
              <div class="tab-label">
                <span class="tab-icon">📋</span>
                <span class="tab-text">基础信息</span>
              </div>
            </template>
            <BasicInfoForm />
          </el-tab-pane>

          <!-- 组件白名单 Tab -->
          <el-tab-pane name="whitelist">
            <template #label>
              <div class="tab-label">
                <span class="tab-icon">🧩</span>
                <span class="tab-text">组件白名单</span>
              </div>
            </template>
            <ComponentWhitelist />
          </el-tab-pane>

          <!-- Design Token Tab -->
          <el-tab-pane name="tokens">
            <template #label>
              <div class="tab-label">
                <span class="tab-icon">🎨</span>
                <span class="tab-text">Design Token</span>
              </div>
            </template>
            <TokenEditor />
          </el-tab-pane>

          <!-- 规则黑名单 Tab -->
          <el-tab-pane name="rules">
            <template #label>
              <div class="tab-label">
                <span class="tab-icon">🚫</span>
                <span class="tab-text">规则黑名单</span>
              </div>
            </template>
            <RuleBlacklist />
          </el-tab-pane>
        </el-tabs>
      </div>

      <!-- 右侧：预览区 -->
      <div class="preview-section">
        <PreviewPanel />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { ElMessage, ElMessageBox } from 'element-plus'
  import { useCodeGuardStore } from '@/store/modules/codeguard'
  import { generateSkillMD } from './composables/useSkillGenerator'
  import BasicInfoForm from './components/BasicInfoForm.vue'
  import ComponentWhitelist from './components/ComponentWhitelist.vue'
  import TokenEditor from './components/TokenEditor.vue'
  import RuleBlacklist from './components/RuleBlacklist.vue'
  import PreviewPanel from './components/PreviewPanel.vue'

  const store = useCodeGuardStore()

  /** 当前激活的编辑 Tab */
  const activeTab = ref('basic')

  /** 重置为默认配置 */
  async function handleReset() {
    try {
      await ElMessageBox.confirm('确定要重置所有配置为默认值吗？当前修改将丢失。', '确认重置', {
        confirmButtonText: '确定重置',
        cancelButtonText: '取消',
        type: 'warning'
      })
      store.resetToDefault()
      activeTab.value = 'basic'
      ElMessage.success('已重置为默认配置')
    } catch {
      // 用户取消
    }
  }

  /** 下载 SKILL.md 文件 */
  function handleDownloadSKILL() {
    const content = generateSkillMD(store.currentSkill)
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url

    // 使用技能名称作为文件名（清理非法字符）
    const safeName = store.currentSkill.basicInfo.name.replace(/[^a-zA-Z0-9_\u4e00-\u9fa5-]/g, '_')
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
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 0;
  }

  /* ====== 页面头部 ====== */
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 28px 16px;
    background: #fff;
    border-bottom: 1px solid #e5e6eb;
    border-radius: 12px 12px 0 0;
  }

  .header-left {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .page-title {
    font-size: 22px;
    font-weight: 600;
    color: #1d2129;
    margin: 0;
    letter-spacing: -0.3px;
  }

  .page-subtitle {
    font-size: 13px;
    color: #86909c;
    margin: 0;
  }

  .header-actions {
    display: flex;
    gap: 10px;
  }

  /* ====== 主布局 ====== */
  .main-layout {
    flex: 1;
    display: flex;
    gap: 16px;
    padding: 16px 20px 20px;
    overflow: hidden;
    background: #f2f3f5;
    min-height: 0;
  }

  /* ====== 左侧编辑区 ====== */
  .editor-section {
    width: 55%;
    min-width: 480px;
    background: #fff;
    border-radius: 12px;
    border: 1px solid #e5e6eb;
    overflow: hidden;
    transition: all 0.25s ease;
  }

  .editor-section:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  }

  /* 左侧 Tab 样式 */
  .editor-tabs {
    height: 100%;
  }

  .editor-tabs :deep(.el-tabs__header) {
    width: 140px;
    background: linear-gradient(180deg, #f8fafc 0%, #f2f4f7 100%);
    border-right: 1px solid #e5e6eb;
    margin-right: 0;
  }

  .editor-tabs :deep(.el-tabs__nav-wrap) {
    padding-top: 12px;
  }

  .editor-tabs :deep(.el-tabs__item) {
    height: auto;
    line-height: normal;
    padding: 14px 18px;
    text-align: left;
    color: #4e5969;
    font-size: 13px;
    border-radius: 0;
    transition: all 0.25s ease;
    position: relative;
  }

  .editor-tabs :deep(.el-tabs__item:hover) {
    color: #165dff;
    background: rgba(22, 93, 255, 0.04);
  }

  .editor-tabs :deep(.el-tabs__item.is-active) {
    color: #165dff;
    background: rgba(22, 93, 255, 0.06);
    font-weight: 500;
  }

  .editor-tabs :deep(.el-tabs__item.is-active)::before {
    content: '';
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 24px;
    background: #165dff;
    border-radius: 3px 0 0 3px;
  }

  .editor-tabs :deep(.el-tabs__active-bar) {
    display: none;
  }

  .tab-label {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .tab-icon {
    font-size: 16px;
    flex-shrink: 0;
  }

  .tab-text {
    white-space: nowrap;
  }

  .editor-tabs :deep(.el-tabs__content) {
    height: calc(100% - 48px);
    overflow-y: auto;
    padding: 0;
  }

  .editor-tabs :deep(.el-tab-pane) {
    height: 100%;
    overflow-y: auto;
  }

  /* ====== 右侧预览区 ====== */
  .preview-section {
    flex: 1;
    min-width: 400px;
    min-height: 0;
  }

  /* 自定义滚动条 */
  .editor-tabs :deep(.el-tabs__content::-webkit-scrollbar),
  .editor-tabs :deep(.el-tab-pane::-webkit-scrollbar) {
    width: 5px;
  }

  .editor-tabs :deep(.el-tabs__content::-webkit-scrollbar-track),
  .editor-tabs :deep(.el-tab-pane::-webkit-scrollbar-track) {
    background: transparent;
  }

  .editor-tabs :deep(.el-tabs__content::-webkit-scrollbar-thumb),
  .editor-tabs :deep(.el-tab-pane::-webkit-scrollbar-thumb) {
    background: #c9cdd4;
    border-radius: 3px;
  }

  .editor-tabs :deep(.el-tabs__content::-webkit-scrollbar-thumb:hover),
  .editor-tabs :deep(.el-tab-pane::-webkit-scrollbar-thumb:hover) {
    background: #86909c;
  }
</style>
