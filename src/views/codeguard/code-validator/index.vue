<!--
  AI 代码校验台 - 主页面
  左右分栏布局：左侧代码编辑区（55%），右侧结果面板（45%）
  支持语言切换、示例代码粘贴、一键校验、违规标记、自动修复
-->
<template>
  <div class="code-validator-page">
    <!-- 左侧编辑器区域 (55%) -->
    <div class="editor-section modern-card">
      <!-- 顶部工具栏 -->
      <div class="toolbar">
        <div class="toolbar-left">
          <div class="toolbar-label">
            <el-icon :size="16"><Document /></el-icon>
            <span>代码编辑器</span>
          </div>
          <el-select
            :model-value="store.editorLanguage"
            size="small"
            style="width: 130px"
            @change="handleLanguageChange"
          >
            <el-option
              v-for="opt in LANGUAGE_OPTIONS"
              :key="opt.value"
              :label="opt.label"
              :value="opt.value"
            />
          </el-select>
          <el-button size="small" @click="loadExampleCode">
            <template #icon><CopyDocument /></template>
            示例代码
          </el-button>
        </div>
        <div class="toolbar-right">
          <el-button size="small" text @click="handleClear">
            <template #icon><Delete /></template>
            清空
          </el-button>
        </div>
      </div>

      <!-- Monaco 编辑器区域 -->
      <div class="editor-container">
        <CodeEditor
          ref="codeEditorRef"
          v-model="editorContent"
          :language="store.editorLanguage"
          :read-only="false"
        />
      </div>

      <!-- 底部操作栏 -->
      <div class="action-bar">
        <el-button
          type="primary"
          size="default"
          :loading="store.isValidating"
          :disabled="!editorContent.trim()"
          class="validate-btn"
          @click="handleValidate"
        >
          <template #icon v-if="!store.isValidating"><Search /></template>
          {{ store.isValidating ? '校验中...' : '开始校验' }}
        </el-button>
      </div>
    </div>

    <!-- 右侧结果面板 (45%) -->
    <div class="result-section modern-card">
      <ViolationPanel
        :summary="store.currentValidation?.summary ?? null"
        :violations="store.currentValidation?.violations ?? []"
        @jump-to-line="handleJumpToLine"
        @auto-fix="handleAutoFix"
      />
      <ValidationSummary
        v-if="store.currentValidation"
        :summary="store.currentValidation.summary"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, watch } from 'vue'
  import { ElMessage } from 'element-plus'
  import { Document, CopyDocument, Delete, Search } from '@element-plus/icons-vue'
  import { useCodeGuardStore } from '@/store/modules/codeguard'
  import { useCodeValidator, EXAMPLE_CODE } from './composables/useCodeValidator'
  import { LANGUAGE_OPTIONS } from './types'
  import CodeEditor from './components/CodeEditor.vue'
  import ViolationPanel from './components/ViolationPanel.vue'
  import ValidationSummary from './components/ValidationSummary.vue'

  // ==================== Store & Composable ====================

  const store = useCodeGuardStore()

  /** 编辑器内容 */
  const editorContent = ref('')

  /** CodeEditor 组件引用 */
  const codeEditorRef = ref<InstanceType<typeof CodeEditor>>()

  // 同步编辑器内容到 store
  watch(
    () => editorContent.value,
    (val) => {
      store.setEditorCode(val)
    }
  )

  /** 初始化 composable，传入响应式 getter */
  const validator = useCodeValidator(
    () => editorContent.value,
    () => store.enabledRules
  )

  // ==================== 初始化：加载示例代码 ====================

  /** 加载示例代码到编辑器 */
  function loadExampleCode() {
    editorContent.value = EXAMPLE_CODE
    ElMessage.success({ message: '已加载示例代码', duration: 1500 })
  }

  // 页面加载时自动填充示例代码
  loadExampleCode()

  // ==================== 工具栏操作 ====================

  /** 语言切换 */
  function handleLanguageChange(lang: string) {
    store.setEditorLanguage(lang as import('@/types/codeguard').EditorLanguage)
  }

  /** 清空编辑器 */
  function handleClear() {
    editorContent.value = ''
    store.clearValidationResult()
    clearDecorations()
    ElMessage.info('已清空')
  }

  // ==================== 校验流程 ====================

  /** 当前 Monaco decorations ID（用于清理） */
  let currentDecorationId: string[] | null = null

  /** 执行校验 */
  function handleValidate() {
    if (!editorContent.value.trim()) {
      ElMessage.warning('请先输入代码内容')
      return
    }

    // 1. 设置校验状态
    store.setValidating(true)

    // 2. 模拟异步校验（800ms）
    setTimeout(() => {
      try {
        // 3. 调用校验逻辑
        const result = validator.validate(store.editorLanguage)

        // 4. 写入结果到 store
        store.setValidationResult(result)

        // 5. 标记违规行
        markViolationsInEditor(result.violations)

        // 6. 结束 loading
        store.setValidating(false)

        const msg =
          result.summary.total > 0
            ? `检测完成，共发现 ${result.summary.total} 个问题`
            : '校验通过，未发现问题'
        ElMessage.success(msg)
      } catch (error) {
        console.error('校验出错:', error)
        store.setValidating(false)
        ElMessage.error('校验过程出现异常')
      }
    }, 800)
  }

  /**
   * 在 Monaco Editor 中用 decorations 标记违规行
   * 红色波浪线背景 + 行号高亮
   */
  async function markViolationsInEditor(violations: import('./types').Violation[]) {
    const editorInstance = codeEditorRef.value?.getEditorInstance()
    if (!editorInstance) return

    const monaco = await getMonaco()
    if (!monaco) return

    // 先清除旧标记
    clearDecorations()

    // 获取 monaco 常量
    const { OverviewRulerLane, MinimapPosition } = monaco.editor

    // 构建装饰数据
    const decorations: import('monaco-editor').editor.IModelDeltaDecoration[] = violations.map(
      (v) => ({
        range: new monaco.Range(v.line, 1, v.line, 1),
        options: {
          isWholeLine: true,
          className: `violation-line-${v.severity}`,
          glyphMarginClassName: `violation-glyph-${v.severity}`,
          overviewRuler: {
            color:
              v.severity === 'error' ? '#F53F3F' : v.severity === 'warning' ? '#FF7D00' : '#6366f1',
            position: OverviewRulerLane.Full
          },
          minimap: {
            color:
              v.severity === 'error'
                ? '#F53F3F33'
                : v.severity === 'warning'
                  ? '#FF7D0033'
                  : '#6366f133',
            position: MinimapPosition.Inline
          },
          linesDecorationsClassName: `violation-line-decoration-${v.severity}`
        }
      })
    )

    // 应用装饰
    const model = editorInstance.getModel()
    if (model) {
      currentDecorationId = model.deltaDecorations([], decorations)
    }
  }

  /** 清除所有装饰标记 */
  function clearDecorations() {
    const editorInstance = codeEditorRef.value?.getEditorInstance()
    if (!editorInstance || !currentDecorationId) return

    const model = editorInstance.getModel()
    if (model) {
      model.deltaDecorations(currentDecorationId, [])
      currentDecorationId = null
    }
  }

  /** 动态获取 monaco 命名空间 */
  let cachedMonaco: typeof import('monaco-editor') | null = null

  async function getMonaco(): Promise<typeof import('monaco-editor') | null> {
    if (cachedMonaco) return cachedMonaco
    try {
      const mod = await import('monaco-editor')
      cachedMonaco = mod.default ?? mod
      return cachedMonaco
    } catch {
      return null
    }
  }

  // ==================== 违规交互 ====================

  /** 跳转到指定行 */
  function handleJumpToLine(line: number) {
    const editorInstance = codeEditorRef.value?.getEditorInstance()
    if (!editorInstance) return

    editorInstance.revealLineInCenter(line)
    editorInstance.setPosition({ lineNumber: line, column: 1 })
    editorInstance.focus()
  }

  /** 执行自动修复 */
  function handleAutoFix(violation: import('./types').Violation) {
    // 查找对应规则
    const rule = store.enabledRules.find((r) => r.id === violation.ruleId)
    if (!rule?.fixFn) {
      ElMessage.warning('该规则不支持自动修复')
      return
    }

    // 执行修复
    const fixedCode = validator.applyAutoFix(editorContent.value, rule.fixFn)
    editorContent.value = fixedCode

    ElMessage.success(`已自动修复：${rule.name}`)

    // 重新执行校验以更新结果
    setTimeout(() => {
      handleValidate()
    }, 300)
  }
</script>

<style scoped>
  .code-validator-page {
    display: flex;
    gap: 16px;
    width: 100%;
    height: 100%;
    padding: 20px 24px;
    background: var(--modern-bg-subtle);
    overflow: hidden;
    box-sizing: border-box;
  }

  /* ====== 左侧编辑器区域 (55%) ====== */
  .editor-section {
    width: 55%;
    min-width: 0;
    display: flex;
    flex-direction: column;
    background: var(--modern-bg-elevated);
    border: 1px solid var(--modern-border-light);
    border-radius: var(--modern-radius-lg);
    box-shadow: var(--modern-shadow-sm);
    overflow: hidden;
  }

  /* 工具栏 */
  .toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 20px;
    border-bottom: 1px solid var(--modern-border-light);
    flex-shrink: 0;
  }

  .toolbar-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .toolbar-label {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    font-weight: 600;
    color: var(--modern-fg);
  }

  .toolbar-right {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /* 编辑器容器 */
  .editor-container {
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }

  /* 底部操作栏 */
  .action-bar {
    flex-shrink: 0;
    padding: 14px 20px;
    border-top: 1px solid var(--modern-border-light);
    display: flex;
    justify-content: center;
    background: var(--modern-bg-elevated);
  }

  .validate-btn {
    min-width: 160px;
    font-size: 14px;
    font-weight: 600;
    border-radius: var(--modern-radius-md) !important;
  }

  /* ====== 右侧结果面板 (45%) ====== */
  .result-section {
    width: 45%;
    min-width: 0;
    display: flex;
    flex-direction: column;
    background: var(--modern-bg-elevated);
    border: 1px solid var(--modern-border-light);
    border-radius: var(--modern-radius-lg);
    box-shadow: var(--modern-shadow-sm);
    overflow: hidden;
  }
</style>

<!-- 全局样式：Monaco Editor 违规行高亮 -->
<style>
  /* 错误行背景 - 淡红色 */
  .violation-line-error {
    background-color: rgba(245, 63, 63, 0.08) !important;
  }

  /* 警告行背景 - 淡橙色 */
  .violation-line-warning {
    background-color: rgba(255, 125, 0, 0.08) !important;
  }

  /* 提示行背景 - 淡蓝紫色 */
  .violation-line-info {
    background-color: rgba(99, 102, 241, 0.08) !important;
  }

  /* 行号左侧图标标记 */
  .violation-glyph-error::before {
    content: '';
    display: block;
    width: 8px !important;
    height: 100% !important;
    background: #f53f3f !important;
  }

  .violation-glyph-warning::before {
    content: '';
    display: block;
    width: 8px !important;
    height: 100% !important;
    background: #ff7d00 !important;
  }

  .violation-glyph-info::before {
    content: '';
    display: block;
    width: 8px !important;
    height: 100% !important;
    background: #6366f1 !important;
  }

  /* 行装饰条（行号右侧的竖线） */
  .violation-line-decoration-error {
    border-left: 3px solid #f53f3f !important;
    padding-left: 6px !important;
  }

  .violation-line-decoration-warning {
    border-left: 3px solid #ff7d00 !important;
    padding-left: 6px !important;
  }

  .violation-line-decoration-info {
    border-left: 3px solid #6366f1 !important;
    padding-left: 6px !important;
  }
</style>
