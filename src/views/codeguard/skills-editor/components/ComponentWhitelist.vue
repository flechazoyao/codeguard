<template>
  <div class="component-whitelist">
    <div class="whitelist-header">
      <div>
        <h3 class="form-title">🧩 组件白名单</h3>
        <p class="form-desc">管理允许使用的 UI 组件列表</p>
      </div>
      <el-badge :value="store.currentSkill.componentWhitelist.length" type="primary" />
    </div>

    <!-- 添加新组件 -->
    <div class="add-row">
      <el-input
        v-model="newComponent"
        placeholder="输入组件名称，如 ElButton"
        clearable
        class="component-input"
        @keyup.enter="handleAdd"
      >
        <template #prefix>
          <span style="color: #86909c">⚡</span>
        </template>
      </el-input>
      <el-button type="primary" :icon="'Plus'" @click="handleAdd" :disabled="!newComponent.trim()">
        添加
      </el-button>
    </div>

    <!-- 组件标签列表 -->
    <div class="tag-list" v-if="store.currentSkill.componentWhitelist.length > 0">
      <transition-group name="tag-fade" tag="div" class="tags-container">
        <el-tag
          v-for="comp in store.currentSkill.componentWhitelist"
          :key="comp"
          closable
          type="primary"
          effect="plain"
          round
          class="comp-tag"
          @close="handleRemove(comp)"
        >
          {{ comp }}
        </el-tag>
      </transition-group>
    </div>

    <!-- 空状态 -->
    <el-empty v-else description="暂无白名单组件，请添加" :image-size="80" />
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { ElMessage } from 'element-plus'
  import { useCodeGuardStore } from '@/store/modules/codeguard'

  const store = useCodeGuardStore()

  /** 新输入的组件名 */
  const newComponent = ref('')

  /** 添加组件 */
  function handleAdd() {
    const name = newComponent.value.trim()
    if (!name) return

    // 检查是否已存在
    if (store.currentSkill.componentWhitelist.includes(name)) {
      ElMessage.warning(`组件 "${name}" 已在白名单中`)
      return
    }

    store.addComponentToWhitelist(name)
    ElMessage.success(`已添加 "${name}" 到白名单`)
    newComponent.value = ''
  }

  /** 移除组件 */
  function handleRemove(comp: string) {
    store.removeComponentFromWhitelist(comp)
    ElMessage.info(`已移除 "${comp}"`)
  }
</script>

<style scoped>
  .component-whitelist {
    padding: 8px;
  }

  .whitelist-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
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

  .add-row {
    display: flex;
    gap: 12px;
    margin-bottom: 20px;
  }

  .component-input {
    flex: 1;
  }

  .tag-list {
    background: #f7f8fa;
    border-radius: 12px;
    padding: 16px;
    border: 1px solid #e5e6eb;
  }

  .tags-container {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .comp-tag {
    transition: all 0.25s ease;
    cursor: default;
    user-select: none;
  }

  .comp-tag:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(22, 93, 255, 0.15);
  }

  /* 标签过渡动画 */
  .tag-fade-enter-active,
  .tag-fade-leave-active {
    transition: all 0.25s ease;
  }

  .tag-fade-enter-from,
  .tag-fade-leave-to {
    opacity: 0;
    transform: scale(0.85);
  }
</style>
