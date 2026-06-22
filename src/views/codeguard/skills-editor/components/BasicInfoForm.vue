<template>
  <div class="basic-info-form">
    <div class="form-header">
      <h3 class="form-title">📋 基础信息</h3>
      <p class="form-desc">配置技能包的基本元数据信息</p>
    </div>

    <el-form
      :model="formData"
      label-position="top"
      class="info-form"
      require-asterisk-position="right"
    >
      <!-- 技能名称 -->
      <el-form-item label="技能名称">
        <el-input
          v-model="formData.name"
          placeholder="请输入技能名称"
          clearable
          :prefix-icon="'EditPen'"
        />
      </el-form-item>

      <!-- 版本号 -->
      <el-form-item label="版本号">
        <el-input
          v-model="formData.version"
          placeholder="例如: 1.0.0"
          clearable
          :prefix-icon="'Clock'"
        />
      </el-form-item>

      <!-- 适用框架 -->
      <el-form-item label="适用框架">
        <el-select v-model="formData.framework" placeholder="选择适用框架" class="w-full">
          <el-option
            v-for="opt in frameworkOptions"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
      </el-form-item>

      <!-- 作者 -->
      <el-form-item label="作者">
        <el-input
          v-model="formData.author"
          placeholder="请输入作者名称"
          clearable
          :prefix-icon="'User'"
        />
      </el-form-item>

      <!-- 描述 -->
      <el-form-item label="技能描述">
        <el-input
          v-model="formData.description"
          type="textarea"
          :rows="4"
          placeholder="请输入技能的详细描述..."
          resize="vertical"
        />
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
  import { reactive, watch } from 'vue'
  import { useCodeGuardStore } from '@/store/modules/codeguard'
  import { FRAMEWORK_OPTIONS } from '../types'

  const store = useCodeGuardStore()

  /** 框架选项 */
  const frameworkOptions = FRAMEWORK_OPTIONS

  /** 表单数据（响应式副本） */
  const formData = reactive({
    name: store.currentSkill.basicInfo.name,
    version: store.currentSkill.basicInfo.version,
    description: store.currentSkill.basicInfo.description,
    author: store.currentSkill.basicInfo.author,
    framework: store.currentSkill.basicInfo.framework
  })

  // 监听表单变化，同步到 store
  watch(
    () => ({ ...formData }),
    (newVal) => {
      store.updateBasicInfo(newVal)
    },
    { deep: true }
  )

  // 监听 store 变化，同步到表单（如重置操作）
  watch(
    () => store.currentSkill.basicInfo,
    (newInfo) => {
      Object.assign(formData, {
        name: newInfo.name,
        version: newInfo.version,
        description: newInfo.description,
        author: newInfo.author,
        framework: newInfo.framework
      })
    },
    { deep: true }
  )
</script>

<style scoped>
  .basic-info-form {
    padding: 8px;
  }

  .form-header {
    margin-bottom: 24px;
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

  .info-form :deep(.el-form-item__label) {
    color: #4e5969;
    font-weight: 500;
    font-size: 13px;
  }

  .info-form :deep(.el-input__wrapper),
  .info-form :deep(.el-textarea__inner) {
    border-radius: 8px;
    transition: all 0.25s ease;
  }

  .info-form :deep(.el-input__wrapper:hover),
  .info-form :deep(.el-textarea__inner:hover) {
    box-shadow: 0 0 0 1px #165dff40 inset;
  }

  .info-form :deep(.el-select) {
    width: 100%;
  }
</style>
