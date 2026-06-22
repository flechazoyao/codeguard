/**
 * 代码校验核心逻辑 composable
 * 负责解析代码、匹配规则、生成违规报告和自动修复
 */
import { computed } from 'vue'
import type { CodingRule, Violation, ValidationResult, ValidationSummary } from '../types'

/** 示例代码默认内容 */
export const EXAMPLE_CODE = `// 包含以下违规的示例代码:
// 1. var 声明 (warning, auto-fixable)
var userName = 'admin';
var userList = [];

// 2. 硬编码颜色值 (error)
const buttonStyle = {
  color: '#ff0000',
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  border: '1px solid #ccc'
};

// 3. console.log (warning, auto-fixable)
function fetchData() {
  console.log('开始获取数据...');
  console.log('请求参数:', { page: 1 });
  return fetch('/api/data');
}

// 4. any 类型 (warning)
interface UserInfo {
  name: any;
  age: any;
}

// 5. v-html 安全风险 (error)  
const template = \`<div v-html="userContent"></div>\`;

// 正规代码（不应报错）
const appId = 'cg_001';
const config = {
  version: '1.0.0',
  debug: false
};

export default {
  name: 'testComponent',  // 命名规范问题
  data() {
    return { userName, userList };
  }
};
`

/**
 * 生成唯一 ID
 */
function generateId(): string {
  return `v_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

/**
 * 自动修复：将 var 替换为 let
 */
export function replaceVarWithLet(code: string): string {
  return code.replace(/\bvar\b/g, 'let')
}

/**
 * 自动修复：移除 console.log 语句
 */
export function removeConsoleLog(code: string): string {
  // 移除整行 console.log 语句（包括前后的空白字符）
  return code.replace(/^\s*console\.log\(.*\);?\s*$/gm, '')
}

/**
 * 根据修复函数名执行对应的自动修复
 */
export function applyAutoFix(code: string, fixFn: string | undefined): string {
  if (!fixFn) return code
  switch (fixFn) {
    case 'replaceVarWithLet':
      return replaceVarWithLet(code)
    case 'removeConsoleLog':
      return removeConsoleLog(code)
    default:
      return code
  }
}

/**
 * 代码校验 composable
 * @param code 待校验的代码字符串
 * @param rules 启用的规则列表
 * @returns 校验结果和辅助方法
 */
export function useCodeValidator(code: () => string, rules: () => CodingRule[]) {
  /** 执行校验，返回完整的校验结果 */
  function validate(language: string = 'javascript'): ValidationResult {
    const codeStr = code()
    const rulesList = rules()

    if (!codeStr.trim()) {
      return createEmptyResult(language)
    }

    const lines = codeStr.split('\n')
    const violations: Violation[] = []

    for (const rule of rulesList) {
      if (!rule.enabled) continue

      try {
        const regex = new RegExp(rule.pattern, 'g')

        lines.forEach((lineContent, lineIndex) => {
          regex.lastIndex = 0 // 重置正则状态
          let match: RegExpExecArray | null

          while ((match = regex.exec(lineContent)) !== null) {
            violations.push({
              id: generateId(),
              ruleId: rule.id,
              ruleName: rule.name,
              severity: rule.severity,
              line: lineIndex + 1, // 行号从 1 开始
              column: match.index! + 1, // 列号从 1 开始
              message: rule.description,
              suggestion: rule.suggestion,
              autoFixable: rule.autoFixable ?? false,
              sourceLine: lineContent
            })
          }
        })
      } catch {
        // 正则无效时跳过该规则
        continue
      }
    }

    // 计算统计摘要
    const summary = computeSummary(violations)

    return {
      fileId: `file_${Date.now()}`,
      fileName: '未命名文件',
      language,
      timestamp: Date.now(),
      summary,
      violations
    }
  }

  /** 计算违规统计摘要 */
  function computeSummary(violations: Violation[]): ValidationSummary {
    return {
      total: violations.length,
      errors: violations.filter((v) => v.severity === 'error').length,
      warnings: violations.filter((v) => v.severity === 'warning').length,
      infos: violations.filter((v) => v.severity === 'info').length
    }
  }

  /** 创建空校验结果 */
  function createEmptyResult(language: string): ValidationResult {
    return {
      fileId: `file_${Date.now()}`,
      fileName: '未命名文件',
      language,
      timestamp: Date.now(),
      summary: { total: 0, errors: 0, warnings: 0, infos: 0 },
      violations: []
    }
  }

  /** 按严重程度分组的违规项 */
  const groupedViolations = computed(() => {
    const result = validate()
    return {
      errors: result.violations.filter((v) => v.severity === 'error'),
      warnings: result.violations.filter((v) => v.severity === 'warning'),
      infos: result.violations.filter((v) => v.severity === 'info')
    }
  })

  return {
    validate,
    computeSummary,
    groupedViolations,
    applyAutoFix,
    replaceVarWithLet,
    removeConsoleLog
  }
}
