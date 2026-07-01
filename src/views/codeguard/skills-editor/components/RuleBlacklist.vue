<template>
  <div class="rule-blacklist">
    <div class="rule-header">
      <div class="header-left">
        <div class="title-icon">
          <el-icon :size="18"><CircleClose /></el-icon>
        </div>
        <div>
          <h3 class="form-title">规则黑名单</h3>
          <p class="form-desc"
            >管理编码规范校验规则（共 {{ enabledCount }}/{{ totalCount }} 条已启用）</p
          >
        </div>
      </div>
      <el-button type="primary" :icon="Plus" @click="openDialog()">新增规则</el-button>
    </div>

    <!-- 规则卡片列表 -->
    <div class="rule-list" v-if="store.currentSkill.ruleBlacklist.length > 0">
      <transition-group name="rule-fade" tag="div" class="rules-container">
        <div
          v-for="rule in store.currentSkill.ruleBlacklist"
          :key="rule.id"
          class="rule-card modern-card"
          :class="{ 'is-disabled': !rule.enabled }"
        >
          <!-- 卡片头部 -->
          <div class="card-head">
            <div class="head-left">
              <span class="rule-name">{{ rule.name }}</span>
              <el-tag
                size="small"
                :type="getCategoryType(rule.category)"
                effect="plain"
                class="cat-tag"
              >
                {{ RULE_CATEGORY_LABELS[rule.category] || rule.category }}
              </el-tag>
              <el-tag size="small" :type="getSeverityType(rule.severity)" effect="light">
                {{ SEVERITY_LABELS[rule.severity] || rule.severity }}
              </el-tag>
            </div>
            <div class="head-right">
              <el-switch :model-value="rule.enabled" size="small" @change="handleToggle(rule.id)" />
            </div>
          </div>

          <!-- 卡片内容 -->
          <div class="card-body">
            <p class="rule-desc">{{ rule.description }}</p>
            <code class="rule-pattern">{{ rule.pattern }}</code>
            <p class="rule-suggestion">
              <el-icon class="suggestion-icon"><Lightbulb /></el-icon>
              建议：{{ rule.suggestion }}
            </p>
          </div>

          <!-- 操作按钮 -->
          <div class="card-actions">
            <el-button size="small" type="primary" text @click="openDialog(rule)">
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <el-button size="small" type="danger" text @click="handleRemove(rule.id)">
              <el-icon><Delete /></el-icon>
              删除
            </el-button>
          </div>
        </div>
      </transition-group>
    </div>

    <!-- 空状态 -->
    <el-empty v-else description="暂无编码规则，请添加" :image-size="80" />

    <!-- 新增/编辑对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="editingRule ? '编辑规则' : '新增规则'"
      width="560px"
      destroy-on-close
      :close-on-click-modal="false"
    >
      <el-form :model="form" label-position="top" require-asterisk-position="right">
        <el-form-item label="规则名称" required>
          <el-input v-model="form.name" placeholder="例如：禁止使用 var 声明" />
        </el-form-item>

        <el-form-item label="分类" required>
          <el-select v-model="form.category" class="w-full">
            <el-option
              v-for="(label, val) in RULE_CATEGORY_LABELS"
              :key="val"
              :label="label"
              :value="val"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="严重程度" required>
          <el-select v-model="form.severity" class="w-full">
            <el-option label="错误 (error)" value="error" />
            <el-option label="警告 (warning)" value="warning" />
            <el-option label="提示 (info)" value="info" />
          </el-select>
        </el-form-item>

        <el-form-item label="匹配模式（正则表达式）" required>
          <el-input v-model="form.pattern" placeholder="例如：\\bvar\\s+\\w+\\s*=" />
        </el-form-item>

        <el-form-item label="规则描述" required>
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="描述该规则的用途..."
          />
        </el-form-item>

        <el-form-item label="修复建议">
          <el-input
            v-model="form.suggestion"
            type="textarea"
            :rows="2"
            placeholder="给出修复建议..."
          />
        </el-form-item>

        <el-form-item label="可自动修复">
          <el-switch v-model="form.autoFixable" />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">{{
          editingRule ? '保存' : '创建'
        }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, computed } from 'vue'
  import { ElMessage, ElMessageBox } from 'element-plus'
  import { Plus, CircleClose, Lightbulb, Edit, Delete } from '@element-plus/icons-vue'
  import { useCodeGuardStore } from '@/store/modules/codeguard'
  import type { CodingRule } from '@/types/codeguard'
  import { RULE_CATEGORY_LABELS, SEVERITY_LABELS } from '../types'

  const store = useCodeGuardStore()

  /** 统计数据 */
  const totalCount = computed(() => store.currentSkill.ruleBlacklist.length)
  const enabledCount = computed(
    () => store.currentSkill.ruleBlacklist.filter((r) => r.enabled).length
  )

  /** 对话框状态 */
  const dialogVisible = ref(false)
  const editingRule = ref<CodingRule | null>(null)

  /** 表单数据 */
  const form = reactive({
    name: '',
    category: 'naming' as CodingRule['category'],
    severity: 'warning' as CodingRule['severity'],
    pattern: '',
    description: '',
    suggestion: '',
    autoFixable: false
  })

  /** 重置表单 */
  function resetForm() {
    form.name = ''
    form.category = 'naming'
    form.severity = 'warning'
    form.pattern = ''
    form.description = ''
    form.suggestion = ''
    form.autoFixable = false
  }

  /**
   * 打开对话框
   * @param rule 可选，传入则进入编辑模式
   */
  function openDialog(rule?: CodingRule) {
    if (rule) {
      editingRule.value = rule
      form.name = rule.name
      form.category = rule.category
      form.severity = rule.severity
      form.pattern = rule.pattern
      form.description = rule.description
      form.suggestion = rule.suggestion
      form.autoFixable = rule.autoFixable || false
    } else {
      editingRule.value = null
      resetForm()
    }
    dialogVisible.value = true
  }

  /** 提交表单 */
  function handleSubmit() {
    // 基础校验
    if (!form.name.trim()) {
      ElMessage.warning('请输入规则名称')
      return
    }
    if (!form.pattern.trim()) {
      ElMessage.warning('请输入匹配模式')
      return
    }

    if (editingRule.value) {
      // 更新模式
      store.updateRule(editingRule.value.id, {
        name: form.name,
        category: form.category,
        severity: form.severity,
        pattern: form.pattern,
        description: form.description,
        suggestion: form.suggestion,
        autoFixable: form.autoFixable
      })
      ElMessage.success('规则已更新')
    } else {
      // 新增模式
      const newRule: CodingRule = {
        id: `rule-${Date.now()}`,
        name: form.name,
        category: form.category,
        severity: form.severity,
        pattern: form.pattern,
        description: form.description,
        suggestion: form.suggestion,
        enabled: true,
        autoFixable: form.autoFixable
      }
      store.addRule(newRule)
      ElMessage.success('规则已创建')
    }

    dialogVisible.value = false
  }

  /** 切换启用状态 */
  function handleToggle(ruleId: string) {
    store.toggleRule(ruleId)
  }

  /** 删除规则 */
  async function handleRemove(ruleId: string) {
    try {
      await ElMessageBox.confirm('确定要删除该规则吗？此操作不可撤销。', '确认删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
      store.removeRule(ruleId)
      ElMessage.success('规则已删除')
    } catch {
      // 用户取消
    }
  }

  /** 获取分类对应的标签类型 */
  function getCategoryType(
    category: string
  ): 'success' | 'warning' | 'danger' | 'info' | undefined {
    const map: Record<string, 'success' | 'warning' | 'danger' | 'info'> = {
      naming: 'info',
      api: 'success',
      style: 'warning',
      pattern: 'info',
      security: 'danger',
      performance: 'success'
    }
    return map[category]
  }

  /** 获取严重程度对应的标签类型 */
  function getSeverityType(severity: string): 'danger' | 'warning' | 'info' {
    const map: Record<string, 'danger' | 'warning' | 'info'> = {
      error: 'danger',
      warning: 'warning',
      info: 'info'
    }
    return map[severity] || 'info'
  }
</script>

<style scoped>
  .rule-blacklist {
    padding: 4px;
  }

  .rule-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 20px;
  }

  .header-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .title-icon {
    width: 36px;
    height: 36px;
    border-radius: var(--modern-radius-md);
    background: var(--modern-primary-bg);
    color: var(--modern-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .form-title {
    font-size: 17px;
    font-weight: 600;
    color: var(--modern-fg);
    margin: 0 0 4px 0;
  }

  .form-desc {
    font-size: 13px;
    color: var(--modern-fg-muted);
    margin: 0;
  }

  .rules-container {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .rule-card {
    background: var(--modern-bg-elevated);
    border: 1px solid var(--modern-border-light);
    border-radius: var(--modern-radius-lg);
    padding: 16px 18px;
    transition: all var(--modern-transition);
    box-shadow: var(--modern-shadow-sm);
  }

  .rule-card:not(.is-disabled):hover {
    transform: translateY(-2px);
    box-shadow: var(--modern-shadow-md);
    border-color: var(--modern-primary-border);
  }

  .rule-card.is-disabled {
    opacity: 0.55;
    background: var(--modern-bg-subtle);
  }

  .card-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .head-left {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .rule-name {
    font-size: 15px;
    font-weight: 600;
    color: var(--modern-fg);
  }

  .cat-tag {
    font-size: 11px;
  }

  .card-body {
    margin-bottom: 12px;
  }

  .rule-desc {
    font-size: 13px;
    color: var(--modern-fg-secondary);
    line-height: 1.6;
    margin: 0 0 8px 0;
  }

  .rule-pattern {
    display: inline-block;
    background: var(--modern-bg-subtle);
    color: #d71345;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
    font-size: 12px;
    padding: 4px 10px;
    border-radius: 6px;
    word-break: break-all;
    margin-bottom: 8px;
    border: 1px solid var(--modern-border-light);
  }

  .rule-suggestion {
    font-size: 12px;
    color: var(--modern-fg-muted);
    margin: 0;
    line-height: 1.5;
    display: flex;
    align-items: flex-start;
    gap: 6px;
  }

  .suggestion-icon {
    margin-top: 1px;
    color: #f59e0b;
    flex-shrink: 0;
  }

  .card-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    padding-top: 12px;
    border-top: 1px solid var(--modern-border-light);
  }

  .card-actions .el-button {
    padding: 4px 8px !important;
  }

  /* 规则过渡动画 */
  .rule-fade-enter-active,
  .rule-fade-leave-active {
    transition: all 0.3s ease;
  }

  .rule-fade-enter-from,
  .rule-fade-leave-to {
    opacity: 0;
    transform: translateX(-20px);
  }
</style>
