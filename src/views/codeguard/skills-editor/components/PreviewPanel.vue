<template>
  <div class="preview-panel">
    <!-- 面板头部 -->
    <div class="panel-header">
      <div class="header-left">
        <span class="header-icon">👁️</span>
        <h3 class="header-title">SKILL.md 预览</h3>
      </div>
      <div class="header-actions">
        <el-button size="small" :icon="'CopyDocument'" @click="handleCopy"> 复制 </el-button>
        <el-button size="small" type="primary" :icon="'Download'" @click="handleDownload">
          下载
        </el-button>
      </div>
    </div>

    <!-- Markdown 预览内容 -->
    <div class="preview-content" ref="contentRef">
      <pre><code>{{ previewContent }}</code></pre>
    </div>

    <!-- 底部统计 -->
    <div class="panel-footer">
      <span class="stat-item">字符数: {{ charCount.toLocaleString() }}</span>
      <span class="stat-item">行数: {{ lineCount }}</span>
      <span class="stat-item">更新于 {{ updateTime }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, computed, watch } from 'vue'
  import { ElMessage } from 'element-plus'
  import { useCodeGuardStore } from '@/store/modules/codeguard'
  import { generateSkillMD } from '../composables/useSkillGenerator'

  const store = useCodeGuardStore()

  /** 预览内容 */
  const previewContent = ref('')

  /** 内容引用 */
  const contentRef = ref<HTMLElement | null>(null)

  /** 字符数 */
  const charCount = computed(() => previewContent.value.length)

  /** 行数 */
  const lineCount = computed(() => {
    if (!previewContent.value) return 0
    return previewContent.value.split('\n').length
  })

  /** 更新时间 */
  const updateTime = ref(new Date().toLocaleTimeString())

  /** 生成预览内容 */
  function generatePreview() {
    previewContent.value = generateSkillMD(store.currentSkill)
    updateTime.value = new Date().toLocaleTimeString()
  }

  // 监听 store 变化，实时更新预览
  watch(
    () => store.currentSkill,
    () => generatePreview(),
    { deep: true, immediate: true }
  )

  /** 复制到剪贴板 */
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(previewContent.value)
      ElMessage.success('已复制到剪贴板')
    } catch {
      // 降级方案：使用 textarea 选择复制
      const textarea = document.createElement('textarea')
      textarea.value = previewContent.value
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      ElMessage.success('已复制到剪贴板')
    }
  }

  /** 下载 SKILL.md 文件 */
  function handleDownload() {
    const blob = new Blob([previewContent.value], { type: 'text/markdown;charset=utf-8' })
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
  .preview-panel {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #fff;
    border-radius: 12px;
    border: 1px solid #e5e6eb;
    overflow: hidden;
  }

  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid #e5e6eb;
    background: linear-gradient(135deg, #f8fafc 0%, #f2f4f7 100%);
  }

  .header-left {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .header-icon {
    font-size: 18px;
  }

  .header-title {
    font-size: 16px;
    font-weight: 600;
    color: #1d2129;
    margin: 0;
  }

  .header-actions {
    display: flex;
    gap: 8px;
  }

  /* 预览内容区域 */
  .preview-content {
    flex: 1;
    overflow: auto;
    background: #1e1e2e;
    padding: 20px;
  }

  .preview-content pre {
    margin: 0;
    font-family: 'SF Mono', 'Fira Code', 'Cascadia Code', Consolas, monospace;
    font-size: 13px;
    line-height: 1.7;
    color: #cdd6f4;
    white-space: pre-wrap;
    word-break: break-word;
    tab-size: 2;
  }

  .preview-content code {
    background: transparent !important;
    padding: 0 !important;
  }

  /* 底部统计栏 */
  .panel-footer {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 10px 20px;
    border-top: 1px solid #e5e6eb;
    background: #fafbfc;
    font-size: 12px;
    color: #86909c;
  }

  .stat-item {
    display: inline-flex;
    align-items: center;
  }

  /* 自定义滚动条样式 */
  .preview-content::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  .preview-content::-webkit-scrollbar-track {
    background: transparent;
  }

  .preview-content::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.15);
    border-radius: 3px;
  }

  .preview-content::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.25);
  }
</style>
