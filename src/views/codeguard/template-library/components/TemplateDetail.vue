<template>
  <el-dialog
    v-model="visible"
    :title="currentTemplate?.name ?? '模板详情'"
    width="720px"
    :close-on-click-modal="false"
    class="template-detail-dialog"
    destroy-on-close
  >
    <template v-if="currentTemplate">
      <!-- 基础信息区域 -->
      <section class="mb-6">
        <div class="flex items-start gap-4">
          <div
            class="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#165DFF]/10 to-[#722ED1]/10 text-4xl"
          >
            {{ currentTemplate.icon }}
          </div>
          <div class="min-w-0 flex-1">
            <h3 class="text-lg font-semibold text-[#1d2129]">{{ currentTemplate.name }}</h3>
            <p class="mt-1 text-sm leading-relaxed text-[#4e5969]">{{
              currentTemplate.description
            }}</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <el-tag
                v-for="tag in currentTemplate.tags"
                :key="tag"
                size="small"
                type="info"
                effect="plain"
              >
                {{ tag }}
              </el-tag>
              <el-tag size="small" type="primary" effect="plain">
                {{ currentTemplate.framework }}
              </el-tag>
            </div>
          </div>
        </div>
      </section>

      <!-- 配置信息标签页 -->
      <el-tabs v-model="activeTab" type="border-card">
        <!-- 组件白名单预览 -->
        <el-tab-pane label="组件白名单" name="components">
          <div class="max-h-60 overflow-y-auto">
            <div class="flex flex-wrap gap-2">
              <el-tag
                v-for="comp in currentTemplate.config.componentWhitelist"
                :key="comp"
                size="default"
                effect="plain"
                class="mb-1"
              >
                {{ comp }}
              </el-tag>
            </div>
            <p class="mt-3 text-xs text-[#86909c]">
              共 {{ currentTemplate.config.componentWhitelist.length }} 个白名单组件
            </p>
          </div>
        </el-tab-pane>

        <!-- Design Token 预览 -->
        <el-tab-pane label="设计令牌 (Tokens)" name="tokens">
          <div class="max-h-72 space-y-4 overflow-y-auto">
            <!-- 颜色变量 -->
            <div>
              <h4 class="mb-2 text-sm font-medium text-[#1d2129]">🎨 颜色</h4>
              <div class="grid grid-cols-3 gap-2">
                <div
                  v-for="(value, key) in currentTemplate.config.designTokens.colors"
                  :key="key"
                  class="flex items-center gap-2 rounded-lg border border-[#e5e6eb] p-2"
                >
                  <span
                    class="h-6 w-6 shrink-0 rounded-md border border-[#e5e6eb]"
                    :style="{ backgroundColor: value.startsWith('#') ? value : undefined }"
                  />
                  <div class="min-w-0">
                    <p class="truncate text-xs font-medium text-[#1d2129]">{{ key }}</p>
                    <p class="truncate text-xs text-[#86909c]">{{ value }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- 间距变量 -->
            <div>
              <h4 class="mb-2 text-sm font-medium text-[#1d2129]">📐 间距</h4>
              <div class="grid grid-cols-3 gap-2">
                <div
                  v-for="(value, key) in currentTemplate.config.designTokens.spacing"
                  :key="key"
                  class="rounded-lg border border-[#e5e6eb] p-2"
                >
                  <p class="text-xs font-medium text-[#1d2129]">{{ key }}</p>
                  <p class="text-xs text-[#86909c]">{{ value }}</p>
                </div>
              </div>
            </div>

            <!-- 字体变量 -->
            <div>
              <h4 class="mb-2 text-sm font-medium text-[#1d2129]">✏️ 字体</h4>
              <div class="space-y-1.5">
                <div
                  v-for="(value, key) in currentTemplate.config.designTokens.typography"
                  :key="key"
                  class="flex items-center justify-between rounded-lg border border-[#e5e6eb] px-3 py-1.5"
                >
                  <span class="text-xs font-medium text-[#1d2129]">{{ key }}</span>
                  <span class="truncate text-xs text-[#86909c]" :title="value">{{ value }}</span>
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>

        <!-- 编码规则列表预览 -->
        <el-tab-pane label="编码规则" name="rules">
          <div class="max-h-72 overflow-y-auto">
            <div class="space-y-3">
              <div
                v-for="rule in currentTemplate.config.ruleBlacklist"
                :key="rule.id"
                class="rounded-lg border border-[#e5e6eb] p-3 transition-colors hover:border-[#165DFF]/30"
              >
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <el-tag
                      :type="
                        rule.severity === 'error'
                          ? 'danger'
                          : rule.severity === 'warning'
                            ? 'warning'
                            : 'info'
                      "
                      size="small"
                      effect="dark"
                      round
                    >
                      {{
                        rule.severity === 'error'
                          ? '错误'
                          : rule.severity === 'warning'
                            ? '警告'
                            : '提示'
                      }}
                    </el-tag>
                    <span class="text-sm font-medium text-[#1d2129]">{{ rule.name }}</span>
                  </div>
                  <el-tag size="small" type="info" effect="plain" round>
                    {{ rule.category }}
                  </el-tag>
                </div>
                <p class="mt-2 text-xs leading-relaxed text-[#4e5969]">{{ rule.description }}</p>
                <p class="mt-1 text-xs text-[#86909c]">💡 {{ rule.suggestion }}</p>
              </div>
            </div>
            <p class="mt-3 text-xs text-[#86909c]">
              共 {{ currentTemplate.config.ruleBlacklist.length }} 条编码规则
            </p>
          </div>
        </el-tab-pane>
      </el-tabs>
    </template>

    <!-- 底部操作按钮 -->
    <template #footer>
      <div class="flex justify-end gap-3">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="handleLoadTemplate">
          <span class="mr-1">📥</span> 加载此模板
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useCodeGuardStore } from '@/store/modules/codeguard'
  import type { TemplateInfo } from '@/types/codeguard'

  const router = useRouter()
  const store = useCodeGuardStore()

  const visible = defineModel<boolean>({ default: false })
  const activeTab = ref('components')
  const currentTemplate = ref<TemplateInfo | null>(null)

  /** 打开弹窗并展示指定模板详情 */
  function open(template: TemplateInfo) {
    currentTemplate.value = template
    activeTab.value = 'components'
    visible.value = true
  }

  /** 加载模板配置并跳转到编辑器 */
  function handleLoadTemplate() {
    if (!currentTemplate.value) return

    // 加载技能配置到 Store
    store.loadSkillConfig(currentTemplate.value.config)
    // 设置选中模板 ID
    store.setSelectedTemplate(currentTemplate.value.id)
    // 关闭弹窗
    visible.value = false
    // 跳转到技能编辑器页面
    router.push('/codeguard/skills-editor')
  }

  defineExpose({ open })
</script>

<style scoped>
  .template-detail-dialog :deep(.el-dialog__header) {
    border-bottom: 1px solid #f2f3f5;
    padding-bottom: 16px;
  }

  .template-detail-dialog :deep(.el-tabs--border-card) {
    box-shadow: none;
    border: 1px solid #e5e6eb;
  }
</style>
