<template>
  <div class="token-editor">
    <div class="editor-header">
      <h3 class="form-title">🎨 Design Tokens</h3>
      <p class="form-desc">管理设计变量（颜色 / 间距 / 字体）</p>
    </div>

    <!-- Tab 切换 -->
    <el-tabs v-model="activeTab" class="token-tabs">
      <!-- 颜色变量 -->
      <el-tab-pane label="颜色变量" name="colors">
        <div class="tab-content">
          <div v-for="(value, key) in currentTokens.colors" :key="'color-' + key" class="kv-row">
            <div class="kv-color-preview" :style="{ backgroundColor: value }"></div>
            <el-input v-model="currentTokens.colors[key]" placeholder="值" class="kv-value" />
            <el-button
              type="danger"
              :icon="'Delete'"
              text
              circle
              @click="removeKey('colors', key)"
            />
          </div>
          <div class="add-row">
            <el-input v-model="newColorKey" placeholder="新键名" class="kv-key-input" />
            <el-input v-model="newColorValue" placeholder="#000000" class="kv-value" />
            <el-button
              type="primary"
              :icon="'Plus'"
              text
              @click="addNew('colors', newColorKey, newColorValue)"
            >
              添加
            </el-button>
          </div>
        </div>
      </el-tab-pane>

      <!-- 间距变量 -->
      <el-tab-pane label="间距变量" name="spacing">
        <div class="tab-content">
          <div v-for="(value, key) in currentTokens.spacing" :key="'spacing-' + key" class="kv-row">
            <span class="kv-key-label">{{ key }}</span>
            <el-input v-model="currentTokens.spacing[key]" placeholder="值" class="kv-value" />
            <el-button
              type="danger"
              :icon="'Delete'"
              text
              circle
              @click="removeKey('spacing', key)"
            />
          </div>
          <div class="add-row">
            <el-input v-model="newSpacingKey" placeholder="新键名" class="kv-key-input" />
            <el-input v-model="newSpacingValue" placeholder="16px" class="kv-value" />
            <el-button
              type="primary"
              :icon="'Plus'"
              text
              @click="addNew('spacing', newSpacingKey, newSpacingValue)"
            >
              添加
            </el-button>
          </div>
        </div>
      </el-tab-pane>

      <!-- 字体变量 -->
      <el-tab-pane label="字体变量" name="typography">
        <div class="tab-content">
          <div v-for="(value, key) in currentTokens.typography" :key="'typo-' + key" class="kv-row">
            <span class="kv-key-label">{{ key }}</span>
            <el-input v-model="currentTokens.typography[key]" placeholder="值" class="kv-value" />
            <el-button
              type="danger"
              :icon="'Delete'"
              text
              circle
              @click="removeKey('typography', key)"
            />
          </div>
          <div class="add-row">
            <el-input v-model="newTypoKey" placeholder="新键名" class="kv-key-input" />
            <el-input v-model="newTypoValue" placeholder="值" class="kv-value" />
            <el-button
              type="primary"
              :icon="'Plus'"
              text
              @click="addNew('typography', newTypoKey, newTypoValue)"
            >
              添加
            </el-button>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, watch } from 'vue'
  import { useCodeGuardStore } from '@/store/modules/codeguard'

  const store = useCodeGuardStore()

  /** 当前激活的 Tab */
  const activeTab = ref('colors')

  /** 当前 Token 数据的响应式副本 */
  const currentTokens = reactive({
    colors: { ...store.currentSkill.designTokens.colors },
    spacing: { ...store.currentSkill.designTokens.spacing },
    typography: { ...store.currentSkill.designTokens.typography }
  })

  // 新增输入字段
  const newColorKey = ref('')
  const newColorValue = ref('')
  const newSpacingKey = ref('')
  const newSpacingValue = ref('')
  const newTypoKey = ref('')
  const newTypoValue = ref('')

  /** 同步变更到 store */
  function syncToStore() {
    store.updateDesignTokens({
      colors: { ...currentTokens.colors },
      spacing: { ...currentTokens.spacing },
      typography: { ...currentTokens.typography }
    })
  }

  // 深度监听所有 token 变化，同步到 store
  watch(
    () => [currentTokens.colors, currentTokens.spacing, currentTokens.typography],
    () => syncToStore(),
    { deep: true }
  )

  // 监听 store 变化（如重置操作）
  watch(
    () => store.currentSkill.designTokens,
    (tokens) => {
      Object.assign(currentTokens.colors, tokens.colors)
      Object.assign(currentTokens.spacing, tokens.spacing)
      Object.assign(currentTokens.typography, tokens.typography)
    },
    { deep: true }
  )

  /**
   * 删除某个键值对
   * @param category 分类: colors | spacing | typography
   * @param key 键名
   */
  function removeKey(category: 'colors' | 'spacing' | 'typography', key: string) {
    delete currentTokens[category][key]
  }

  /**
   * 新增键值对
   * @param category 分类
   * @param key 键名
   * @param value 值
   */
  function addNew(category: 'colors' | 'spacing' | 'typography', key: string, value: string) {
    const trimmedKey = key.trim()
    const trimmedValue = value.trim()
    if (!trimmedKey || !trimmedValue) return

    if (currentTokens[category][trimmedKey] !== undefined) return

    currentTokens[category][trimmedKey] = trimmedValue

    // 清空输入
    if (category === 'colors') {
      newColorKey.value = ''
      newColorValue.value = ''
    } else if (category === 'spacing') {
      newSpacingKey.value = ''
      newSpacingValue.value = ''
    } else {
      newTypoKey.value = ''
      newTypoValue.value = ''
    }
  }
</script>

<style scoped>
  .token-editor {
    padding: 8px;
  }

  .editor-header {
    margin-bottom: 20px;
  }

  .form-title {
    font-size: 18px;
    font-weight: 600;
    color: #1d2129;
    margin: 0 0 6px 0;
  }

  .form-desc {
    font-size: 13px;
    color: #86909c;
    margin: 0;
  }

  .token-tabs :deep(.el-tabs__header) {
    margin-bottom: 16px;
  }

  .token-tabs :deep(.el-tabs__item) {
    font-weight: 500;
    font-size: 13px;
  }

  .tab-content {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .kv-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    background: #f7f8fa;
    border-radius: 10px;
    border: 1px solid #e5e6eb;
    transition: all 0.25s ease;
  }

  .kv-row:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
    border-color: #165dff40;
  }

  .kv-color-preview {
    width: 28px;
    height: 28px;
    border-radius: 6px;
    flex-shrink: 0;
    border: 1px solid rgba(0, 0, 0, 0.08);
  }

  .kv-key-label {
    min-width: 120px;
    max-width: 140px;
    font-size: 13px;
    font-weight: 500;
    color: #4e5969;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .kv-value {
    flex: 1;
  }

  .kv-value :deep(.el-input__wrapper) {
    border-radius: 8px;
  }

  .add-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px;
    border: 1px dashed #c9cdd4;
    border-radius: 10px;
    transition: all 0.25s ease;
  }

  .add-row:hover {
    border-color: #165dff80;
    background: #f7f8fa;
  }

  .kv-key-input {
    width: 140px;
  }
</style>
