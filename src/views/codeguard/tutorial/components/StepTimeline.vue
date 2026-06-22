<script setup lang="ts">
  /**
   * 步骤时间线组件
   * 展示 CodeGuard 使用流程的 5 个步骤，带动画效果和高亮
   */
  import { ref, onMounted } from 'vue'
  import type { TutorialStep } from '@/types/codeguard'

  /** 步骤数据 */
  const steps: TutorialStep[] = [
    {
      step: 1,
      title: '创建技能包',
      description: '进入 Skills 技能编辑器，填写基础信息',
      icon: 'Plus',
      detail: '选择框架模板或从零开始，配置技能包名称、版本号和描述信息'
    },
    {
      step: 2,
      title: '配置编码规则',
      description: '设置组件白名单、Design Token、编码规则黑名单',
      icon: 'Setting',
      detail: '定义允许使用的组件、设计变量体系以及禁止的编码模式'
    },
    {
      step: 3,
      title: '预览与下载',
      description: '右侧实时预览 SKILL.md 内容，确认无误后点击下载',
      icon: 'View',
      detail: '实时查看生成的 SKILL.md 文件内容，确认配置正确后导出'
    },
    {
      step: 4,
      title: '挂载到 Trae',
      description: '在 Trae IDE 中打开设置 → 自定义技能 → 导入 SKILL.md 文件',
      icon: 'Upload',
      detail: '将生成的 SKILL.md 文件导入 Trae IDE 的自定义技能模块中'
    },
    {
      step: 5,
      title: '效果验证',
      description: 'AI 编码时自动遵循规范，违规时自动提醒并修复',
      icon: 'CircleCheck',
      detail: 'AI 助手在编码过程中实时校验代码规范，自动检测并提示违规项'
    }
  ]

  /** 当前激活的步骤（用于高亮） */
  const activeStep = ref(1)

  /** 是否已显示入场动画 */
  const isVisible = ref(false)

  onMounted(() => {
    // 延迟触发入场动画
    setTimeout(() => {
      isVisible.value = true
    }, 100)
  })

  /** 步骤颜色映射 */
  const stepColors = [
    { bg: '#165DFF', light: '#E8F3FF' },
    { bg: '#6B8EFF', light: '#F0F5FF' },
    { bg: '#00B42A', light: '#E8FFEB' },
    { bg: '#FF7D00', light: '#FFF7E8' },
    { bg: '#F53F3F', light: '#FFECE8' }
  ]
</script>

<template>
  <div class="step-timeline">
    <!-- 时间线容器 -->
    <div class="timeline-container" :class="{ visible: isVisible }">
      <!-- 遍历每个步骤 -->
      <div
        v-for="(item, index) in steps"
        :key="item.step"
        class="timeline-item"
        :class="{
          active: activeStep >= item.step,
          last: index === steps.length - 1
        }"
      >
        <!-- 左侧时间线节点 -->
        <div class="timeline-node-wrapper">
          <!-- 连接线 -->
          <div
            v-if="index !== steps.length - 1"
            class="timeline-line"
            :style="{ '--line-color': stepColors[index].bg }"
            :class="{ animated: activeStep > item.step }"
          />
          <!-- 步骤圆圈 -->
          <div class="timeline-circle" :style="{ '--circle-color': stepColors[index].bg }">
            <span class="step-number">{{ item.step }}</span>
          </div>
        </div>

        <!-- 右侧内容卡片 -->
        <div class="timeline-content" :style="{ '--accent-color': stepColors[index].light }">
          <!-- 步骤标题与描述 -->
          <div class="content-header">
            <h3 class="step-title">{{ item.title }}</h3>
            <p class="step-desc">{{ item.description }}</p>
          </div>

          <!-- 截图/操作提示占位区域 -->
          <div class="screenshot-placeholder">
            <div class="placeholder-inner">
              <el-icon :size="32" color="#86909C"><component :is="item.icon" /></el-icon>
              <span class="placeholder-text">{{ item.detail }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  /* ==================== 容器样式 ==================== */
  .step-timeline {
    width: 100%;
  }

  .timeline-container {
    position: relative;
    padding-left: 20px;
    opacity: 0;
    transform: translateY(30px);
    transition:
      opacity 0.6s ease,
      transform 0.6s ease;
  }

  .timeline-container.visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* ==================== 步骤行样式 ==================== */
  .timeline-item {
    display: flex;
    gap: 24px;
    margin-bottom: 40px;
    position: relative;
    opacity: 0.4;
    filter: grayscale(0.4);
    transition: all 0.5s ease;
  }

  .timeline-item.active {
    opacity: 1;
    filter: none;
  }

  .timeline-item.last {
    margin-bottom: 0;
  }

  /* ==================== 节点区域 ==================== */
  .timeline-node-wrapper {
    position: relative;
    flex-shrink: 0;
    width: 48px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  /* 连接线 */
  .timeline-line {
    position: absolute;
    top: 28px;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    height: calc(100% + 12px);
    background: #e5e6eb;
    overflow: hidden;
  }

  .timeline-line::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 0;
    background: var(--line-color);
    transition: height 0.8s ease;
  }

  .timeline-line.animated::after {
    height: 100%;
  }

  /* 步骤圆圈 */
  .timeline-circle {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--circle-color), var(--circle-color) 88);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px var(--circle-color) 33;
    z-index: 1;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .timeline-item.active .timeline-circle:hover {
    transform: scale(1.15);
    box-shadow: 0 6px 20px var(--circle-color) 55;
  }

  .step-number {
    font-size: 18px;
    font-weight: 700;
    color: #fff;
  }

  /* ==================== 内容卡片样式 ==================== */
  .timeline-content {
    flex: 1;
    background: #fff;
    border-radius: 12px;
    padding: 20px 24px;
    border: 1px solid #e5e6eb;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }

  .timeline-content::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: transparent;
    transition: background 0.3s ease;
  }

  .timeline-item.active .timeline-content::before {
    background: var(--accent-color);
  }

  .timeline-item.active .timeline-content:hover {
    box-shadow: 0 4px 16px rgba(22, 93, 255, 0.1);
    border-color: #c9cdd4;
  }

  /* 标题描述区 */
  .content-header {
    margin-bottom: 16px;
  }

  .step-title {
    font-size: 17px;
    font-weight: 600;
    color: #1d2129;
    margin-bottom: 6px;
    line-height: 1.4;
  }

  .step-desc {
    font-size: 14px;
    color: #86909c;
    line-height: 1.6;
    margin: 0;
  }

  /* 截图占位区 */
  .screenshot-placeholder {
    background: #f7f8fa;
    border-radius: 8px;
    padding: 28px 20px;
    text-align: center;
    border: 1px dashed #e5e6eb;
    transition: all 0.3s ease;
  }

  .screenshot-placeholder:hover {
    background: #f2f3f5;
    border-color: #c9cdd4;
  }

  .placeholder-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .placeholder-text {
    font-size: 13px;
    color: #86909c;
    line-height: 1.5;
    max-width: 320px;
  }
</style>
