<!--
  Monaco Editor 封装组件
  直接使用 monaco-editor（非 vue wrapper），通过 template ref 挂载到 div 容器
  支持语言切换、v-model 双向绑定、只读模式
-->
<template>
  <div ref="editorContainer" class="code-editor-wrapper"></div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted, watch } from 'vue'
  import * as monaco from 'monaco-editor'
  import type { EditorLanguage } from '../types'

  /** 语言映射表：EditorLanguage -> Monaco Language ID */
  const languageMap: Record<EditorLanguage, string> = {
    javascript: 'javascript',
    typescript: 'typescript',
    vue: 'html',
    html: 'html',
    css: 'css',
    json: 'json'
  }

  const props = withDefaults(
    defineProps<{
      /** 编辑器内容（v-model） */
      modelValue: string
      /** 编程语言 */
      language: EditorLanguage
      /** 是否只读 */
      readOnly?: boolean
    }>(),
    {
      readOnly: false
    }
  )

  const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void
  }>()

  /** 编辑器容器 DOM 引用 */
  const editorContainer = ref<HTMLDivElement>()

  /** Monaco Editor 实例 */
  let editorInstance: monaco.editor.IStandaloneCodeEditor | null = null

  /** 初始化编辑器 */
  function initEditor() {
    if (!editorContainer.value) return

    editorInstance = monaco.editor.create(editorContainer.value, {
      value: props.modelValue,
      language: languageMap[props.language],
      theme: 'vs-dark',
      fontSize: 14,
      fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', Consolas, monospace",
      automaticLayout: true,
      minimap: { enabled: false },
      readOnly: props.readOnly,
      scrollBeyondLastLine: false,
      lineNumbers: 'on',
      renderLineHighlight: 'line',
      cursorBlinking: 'smooth',
      smoothScrolling: true,
      padding: { top: 12, bottom: 12 },
      tabSize: 2,
      wordWrap: 'on',
      // 隐藏右侧 overview ruler 以获得更简洁的外观
      overviewRulerLanes: 0,
      hideCursorInOverviewRuler: true,
      scrollbar: {
        verticalScrollbarSize: 8,
        horizontalScrollbarSize: 8
      },
      // 基础自动补全
      suggestOnTriggerCharacters: true,
      quickSuggestions: true
    })

    // 监听内容变化，同步到 v-model
    editorInstance.onDidChangeModelContent(() => {
      const value = editorInstance?.getValue() ?? ''
      emit('update:modelValue', value)
    })
  }

  /** 获取编辑器实例（供父组件调用，用于设置 decorations 等） */
  function getEditorInstance(): monaco.editor.IStandaloneCodeEditor | null {
    return editorInstance
  }

  // 暴露方法给父组件
  defineExpose({ getEditorInstance })

  /** 监听语言切换 */
  watch(
    () => props.language,
    (newLang) => {
      if (editorInstance) {
        const model = editorInstance.getModel()
        if (model) {
          monaco.editor.setModelLanguage(model, languageMap[newLang])
        }
      }
    }
  )

  /** 监听外部值变化（非编辑器内部修改时） */
  watch(
    () => props.modelValue,
    (newValue) => {
      if (editorInstance && newValue !== editorInstance.getValue()) {
        editorInstance.setValue(newValue)
      }
    }
  )

  onMounted(() => {
    initEditor()
  })

  onUnmounted(() => {
    if (editorInstance) {
      editorInstance.dispose()
      editorInstance = null
    }
  })
</script>

<style scoped>
  .code-editor-wrapper {
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
</style>
