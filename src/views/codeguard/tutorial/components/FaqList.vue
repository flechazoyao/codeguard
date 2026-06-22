<script setup lang="ts">
  /**
   * FAQ 折叠列表组件
   * 使用 el-collapse 展示常见问题与解答
   */
  import { ref, onMounted } from 'vue'

  /** 当前展开的面板（默认全部收起） */
  const activeNames = ref<string[]>([])

  /** 是否显示入场动画 */
  const isVisible = ref(false)

  onMounted(() => {
    setTimeout(() => {
      isVisible.value = true
    }, 300)
  })

  /** FAQ 数据列表 */
  const faqList = [
    {
      id: '1',
      question: 'SKILL.md 文件是什么？',
      answer:
        'SKILL.md 是 Trae AI 的自定义技能配置文件，用于定义 AI 编码时需要遵循的规范和规则。它采用 Markdown 格式编写，包含项目基础信息、组件白名单、Design Token 设计变量、编码规则黑名单等内容。当 SKILL.md 被导入 Trae IDE 后，AI 助手在编码过程中会自动参考这些规范进行代码生成和校验，从而确保团队代码风格的一致性和规范性。',
      tag: '基础概念',
      type: 'primary' as const
    },
    {
      id: '2',
      question: '如何将生成的技能包挂载到 Trae？',
      answer:
        '操作步骤如下：\n1. 打开 Trae IDE\n2. 点击左下角齿轮图标或使用快捷键打开「设置」面板\n3. 在左侧导航中找到「自定义技能」选项\n4. 点击「导入」按钮，选择从 CodeGuard 下载的 SKILL.md 文件\n5. 导入成功后即可生效，AI 编码时会自动遵循配置中的规范',
      tag: '操作指南',
      type: '' as const
    },
    {
      id: '3',
      question: '支持哪些前端框架的规范模板？',
      answer:
        '目前 CodeGuard 内置了三套主流框架模板：\n• **Arco Design Pro** - 字节跳动出品的企业级中后台 UI 组件库规范\n• **Element Plus** - 基于 Vue 3 的桌面端 UI 组件库规范\n• **微信小程序** - 微信小程序开发规范模板\n\n此外，CodeGuard 也支持完全自定义配置，你可以从零开始创建符合团队需求的专属技能包。',
      tag: '框架支持',
      type: 'success' as const
    },
    {
      id: '4',
      question: '代码校验支持哪些编程语言？',
      answer:
        'CodeGuard 目前支持以下六种语言的代码校验：\n• **JavaScript** - 支持 ES6+ 语法规范的检测\n• **TypeScript** - 支持类型定义、接口使用等 TS 规范检测\n• **Vue SFC** - 支持单文件组件结构、生命周期等规范检测\n• **HTML** - 支持语义化标签、可访问性等规范检测\n• **CSS** - 支持命名规范、选择器优化等检测\n• **JSON** - 支持格式规范和键名命名检测',
      tag: '语言支持',
      type: 'warning' as const
    },
    {
      id: '5',
      question: '违规项可以自动修复吗？',
      answer:
        '部分违规项支持一键自动修复：\n• **自动修复示例**：var → let/const 替换、移除 console.log、硬编码颜色 → CSS 变量等\n• **手动修复建议**：对于复杂的架构性违规（如组件职责划分不合理），系统会给出详细的修复建议和最佳实践说明\n\n你可以在规则配置时标记该规则是否支持自动修复，CodeGuard 会据此提供相应的修复能力。',
      tag: '自动修复',
      type: 'danger' as const
    },
    {
      id: '6',
      question: '如何自定义编码规则？',
      answer:
        '自定义规则的步骤：\n1. 进入 Skills 技能编辑器\n2. 切换到「规则黑名单」Tab 页面\n3. 点击「新增规则」按钮\n4. 填写以下信息：\n   - 规则名称（如"禁止使用 any 类型"）\n   - 正则表达式（匹配目标代码模式）\n   - 分类（naming/api/style/pattern/security/performance）\n   - 严重程度（error/warning/info）\n   - 是否允许自动修复\n5. 保存后规则即刻生效，可在预览面板查看最终生成的 SKILL.md 内容',
      tag: '高级功能',
      type: 'info' as const
    }
  ]
</script>

<template>
  <div class="faq-list" :class="{ visible: isVisible }">
    <!-- FAQ 折叠面板 -->
    <el-collapse v-model="activeNames" accordion class="faq-collapse">
      <el-collapse-item v-for="item in faqList" :key="item.id" :name="item.id">
        <!-- 自定义标题插槽 -->
        <template #title>
          <div class="collapse-title">
            <span class="question-text">{{ item.question }}</span>
            <el-tag :type="item.type" size="small" effect="light" round>{{ item.tag }}</el-tag>
          </div>
        </template>

        <!-- 答案内容 -->
        <div class="answer-content">
          <p
            class="answer-text"
            v-html="
              item.answer.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            "
          />
        </div>
      </el-collapse-item>
    </el-collapse>

    <!-- 底部提示 -->
    <div class="faq-footer">
      <el-icon color="#86909C"><InfoFilled /></el-icon>
      <span>还有其他问题？欢迎在社区反馈或提交 Issue</span>
    </div>
  </div>
</template>

<script lang="ts">
  import { InfoFilled } from '@element-plus/icons-vue'
  export default {
    components: { InfoFilled }
  }
</script>

<style scoped>
  /* ==================== 容器 ==================== */
  .faq-list {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
  }

  .faq-list.visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* ==================== 折叠面板样式覆盖 ==================== */
  .faq-collapse {
    --el-collapse-header-bg-color: #fff;
    --el-collapse-content-bg-color: #fafbfc;
    --el-collapse-border-color: #e5e6eb;
    border-radius: 12px;
    overflow: hidden;
  }

  /* 标题区域 */
  .collapse-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding-right: 12px;
    gap: 16px;
  }

  .question-text {
    font-size: 15px;
    font-weight: 500;
    color: #1d2129;
    line-height: 1.5;
    flex: 1;
  }

  /* 答案内容区 */
  .answer-content {
    padding: 8px 24px 20px 24px;
  }

  .answer-text {
    font-size: 14px;
    line-height: 1.8;
    color: #4e5969;
    margin: 0;
  }

  .answer-text :deep(strong) {
    color: #1d2129;
    font-weight: 600;
  }

  /* 底部提示 */
  .faq-footer {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding-top: 20px;
    font-size: 13px;
    color: #86909c;
  }
</style>
