<template>
  <div
    class="template-card group relative cursor-pointer rounded-xl border border-[#e5e6eb] bg-white p-6 transition-all duration-250 ease-[ease] hover:-translate-y-1 hover:border-[#165DFF] hover:shadow-[0_8px_24px_rgba(22,93,255,0.15)]"
    @click="$emit('select', template)"
  >
    <!-- 卡片顶部装饰线 -->
    <div
      class="absolute left-0 top-0 h-1 w-full rounded-t-xl bg-gradient-to-r from-[#165DFF] via-[#722ED1] to-[#165DFF] opacity-0 transition-opacity duration-250 ease-[ease] group-hover:opacity-100"
    />

    <!-- 图标区域 -->
    <div
      class="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#165DFF]/10 to-[#722ED1]/10 text-3xl"
    >
      {{ template.icon }}
    </div>

    <!-- 名称 -->
    <h3
      class="mb-2 text-lg font-semibold text-[#1d2129] transition-colors duration-250 ease-[ease] group-hover:text-[#165DFF]"
    >
      {{ template.name }}
    </h3>

    <!-- 描述 -->
    <p class="mb-4 line-clamp-2 text-sm leading-relaxed text-[#4e5969]">
      {{ template.description }}
    </p>

    <!-- 标签 -->
    <div class="mb-4 flex flex-wrap gap-2">
      <span
        v-for="tag in template.tags"
        :key="tag"
        class="inline-flex items-center rounded-md border border-[#e5e6eb] bg-[#f2f3f5] px-2 py-0.5 text-xs text-[#4e5969]"
      >
        {{ tag }}
      </span>
    </div>

    <!-- 底部：框架标识 + 箭头 -->
    <div class="flex items-center justify-between border-t border-[#f2f3f5] pt-4">
      <span class="inline-flex items-center gap-1.5 text-xs text-[#86909c]">
        <span class="inline-block h-1.5 w-1.5 rounded-full bg-[#165DFF]" />
        {{ template.framework }}
      </span>
      <span
        class="text-[#c9cdd4] transition-all duration-250 ease-[ease] group-hover:translate-x-1 group-hover:text-[#165DFF]"
      >
        →
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
  import type { TemplateInfo } from '@/types/codeguard'

  defineProps<{
    template: TemplateInfo
  }>()

  defineEmits<{
    select: [template: TemplateInfo]
  }>()
</script>
