<template>
  <div class="template-library min-h-screen bg-[#f2f3f5]">
    <!-- 页面标题区域 -->
    <div
      class="relative overflow-hidden bg-gradient-to-r from-[#165DFF] via-[#722ED1] to-[#165DFF] px-8 pb-12 pt-10"
    >
      <!-- 背景装饰 -->
      <div class="absolute right-0 top-0 h-full w-96 opacity-10">
        <div class="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
        <div class="absolute -right-10 top-20 h-60 w-60 rounded-full bg-white/10 blur-2xl" />
      </div>

      <div class="relative">
        <h1 class="text-3xl font-semibold text-white tracking-wide">📚 规范模板库</h1>
        <p class="mt-2 max-w-2xl text-base text-white/75 leading-relaxed">
          选择预置的编码规范模板，快速搭建符合团队标准的 AI 编码规范管控体系。
          每个模板包含完整的组件白名单、设计令牌和编码规则配置。
        </p>

        <!-- 统计信息 -->
        <div class="mt-6 flex gap-6">
          <div class="flex items-center gap-2 text-sm text-white/70">
            <span class="inline-block h-2 w-2 rounded-full bg-[#00B42A]" />
            共 {{ allTemplates.length }} 套规范模板
          </div>
          <div class="flex items-center gap-2 text-sm text-white/70">
            <span class="inline-block h-2 w-2 rounded-full bg-[#FF7D00]" />
            覆盖 Vue3 / 小程序 等主流技术栈
          </div>
        </div>
      </div>
    </div>

    <!-- 主内容区域 -->
    <div class="-mt-6 px-8 pb-12">
      <!-- 搜索栏 -->
      <div class="mb-6 flex items-center gap-4">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索模板名称、框架或标签..."
          :prefix-icon="Search"
          clearable
          size="large"
          class="!w-96"
        />
        <div class="ml-auto text-sm text-[#86909c]">
          显示 {{ filteredTemplates.length }} / {{ allTemplates.length }} 个模板
        </div>
      </div>

      <!-- 模板卡片网格 -->
      <div
        v-if="filteredTemplates.length > 0"
        class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <TemplateCard
          v-for="tpl in filteredTemplates"
          :key="tpl.id"
          :template="tpl"
          @select="handleSelectTemplate"
        />
      </div>

      <!-- 无搜索结果提示 -->
      <div
        v-else
        class="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#e5e6eb] bg-white py-16"
      >
        <div class="mb-4 text-5xl">🔍</div>
        <p class="text-base font-medium text-[#4e5969]">未找到匹配的模板</p>
        <p class="mt-1 text-sm text-[#86909c]">尝试使用其他关键词搜索</p>
      </div>
    </div>

    <!-- 模板详情弹窗 -->
    <TemplateDetail ref="detailRef" />
  </div>
</template>

<script setup lang="ts">
  import { ref, computed } from 'vue'
  import { Search } from '@element-plus/icons-vue'
  import { allTemplates } from './index'
  import type { TemplateInfo } from '@/types/codeguard'
  import TemplateCard from './components/TemplateCard.vue'
  import TemplateDetail from './components/TemplateDetail.vue'

  /** 搜索关键词 */
  const searchKeyword = ref('')

  /** 详情弹窗引用 */
  const detailRef = ref<InstanceType<typeof TemplateDetail> | null>(null)

  /** 根据关键词过滤模板列表 */
  const filteredTemplates = computed(() => {
    const keyword = searchKeyword.value.trim().toLowerCase()
    if (!keyword) return allTemplates

    return allTemplates.filter((tpl) => {
      return (
        tpl.name.toLowerCase().includes(keyword) ||
        tpl.description.toLowerCase().includes(keyword) ||
        tpl.framework.toLowerCase().includes(keyword) ||
        tpl.tags.some((tag) => tag.toLowerCase().includes(keyword))
      )
    })
  })

  /** 点击卡片 → 打开详情弹窗 */
  function handleSelectTemplate(template: TemplateInfo) {
    detailRef.value?.open(template)
  }
</script>

<style scoped>
  /* 科技风装饰效果 */
  .template-library {
    background-image:
      radial-gradient(circle at 10% 20%, rgba(22, 93, 255, 0.03) 0%, transparent 50%),
      radial-gradient(circle at 90% 80%, rgba(114, 46, 209, 0.03) 0%, transparent 50%);
  }
</style>
