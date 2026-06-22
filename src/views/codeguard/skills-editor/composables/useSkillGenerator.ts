/**
 * SKILL.md 文件生成逻辑
 * 将 SkillConfig 对象转换为标准 SKILL.md 格式内容
 */
import type { SkillConfig } from '@/types/codeguard'

/**
 * 生成 YAML front matter（基础信息）
 */
function generateFrontMatter(config: SkillConfig): string {
  const { basicInfo } = config
  return `---
name: ${basicInfo.name}
version: ${basicInfo.version}
description: ${basicInfo.description}
author: ${basicInfo.author}
framework: ${basicInfo.framework}
---`
}

/**
 * 生成组件白名单 Markdown 表格
 */
function generateComponentWhitelist(config: SkillConfig): string {
  const components = config.componentWhitelist
  if (components.length === 0) return ''

  const rows = components.map((comp) => `| ${comp} | ✅ 允许使用 |`).join('\n')

  return `## 组件白名单

以下组件允许在项目中使用：

| 组件名称 | 状态 |
|---------|------|
${rows}`
}

/**
 * 生成 Design Token 变量表
 */
function generateDesignTokens(config: SkillConfig): string {
  const tokens = config.designTokens
  const sections: string[] = []

  // 颜色变量
  const colorEntries = Object.entries(tokens.colors)
  if (colorEntries.length > 0) {
    const rows = colorEntries
      .map(
        ([key, val]) =>
          `| \`${key}\` | ${val} | <span style="color:${val};font-weight:bold;">■</span> |`
      )
      .join('\n')
    sections.push(`### 颜色变量

| 变量名 | 值 | 示例 |
|--------|-----|------|
${rows}`)
  }

  // 间距变量
  const spacingEntries = Object.entries(tokens.spacing)
  if (spacingEntries.length > 0) {
    const rows = spacingEntries.map(([key, val]) => `| \`${key}\` | ${val} |`).join('\n')
    sections.push(`### 间距变量

| 变量名 | 值 |
|--------|-----|
${rows}`)
  }

  // 字体变量
  const typographyEntries = Object.entries(tokens.typography)
  if (typographyEntries.length > 0) {
    const rows = typographyEntries.map(([key, val]) => `| \`${key}\` | ${val} |`).join('\n')
    sections.push(`### 字体变量

| 变量名 | 值 |
|--------|-----|
${rows}`)
  }

  if (sections.length === 0) return ''

  return `## Design Tokens

${sections.join('\n\n')}`
}

/** 分类中文名称映射 */
const CATEGORY_NAMES: Record<string, string> = {
  naming: '命名规范',
  api: 'API 规范',
  style: '代码风格',
  pattern: '模式规范',
  security: '安全规范',
  performance: '性能优化'
}

/** 严重程度中文映射 */
const SEVERITY_NAMES: Record<string, string> = {
  error: '❌ 错误',
  warning: '⚠️ 警告',
  info: 'ℹ️ 提示'
}

/**
 * 生成编码规则黑名单清单（按分类分组）
 */
function generateRuleBlacklist(config: SkillConfig): string {
  const rules = config.ruleBlacklist.filter((r) => r.enabled)
  if (rules.length === 0) return ''

  // 按分类分组
  const grouped = new Map<string, typeof rules>()
  for (const rule of rules) {
    const list = grouped.get(rule.category) || []
    list.push(rule)
    grouped.set(rule.category, list)
  }

  const categorySections: string[] = []
  for (const [category, categoryRules] of grouped) {
    const categoryName = CATEGORY_NAMES[category] || category
    const ruleItems = categoryRules
      .map(
        (rule, index) =>
          `${index + 1}. **${rule.name}** (${SEVERITY_NAMES[rule.severity] || rule.severity})\n` +
          `   - **描述**: ${rule.description}\n` +
          `   - **匹配模式**: \`${rule.pattern}\`\n` +
          `   - **修复建议**: ${rule.suggestion}${rule.autoFixable ? ' ✅ 可自动修复' : ''}`
      )
      .join('\n\n')

    categorySections.push(`### ${categoryName}\n\n${ruleItems}`)
  }

  return `## 编码规则黑名单

> 以下规则将在代码校验时进行检查，违规代码将被标记或自动修复。

${categorySections.join('\n\n---\n\n')}`
}

/**
 * 生成完整的 SKILL.md 内容
 * @param config 技能配置对象
 * @returns 完整的 SKILL.md 字符串
 */
export function generateSkillMD(config: SkillConfig): string {
  const parts: string[] = []

  // Front Matter
  parts.push(generateFrontMatter(config))

  // 组件白名单
  const whitelistSection = generateComponentWhitelist(config)
  if (whitelistSection) parts.push(whitelistSection)

  // Design Tokens
  const tokensSection = generateDesignTokens(config)
  if (tokensSection) parts.push(tokensSection)

  // 规则黑名单
  const rulesSection = generateRuleBlacklist(config)
  if (rulesSection) parts.push(rulesSection)

  return parts.join('\n\n')
}
