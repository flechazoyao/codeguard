/**
 * 规范模板库 - 模板导出入口
 * 统一导出所有预置的编码规范模板
 */

export { arcoDesignTemplate } from './templates/arco-design'
export { elementPlusTemplate } from './templates/element-plus'
export { miniProgramTemplate } from './templates/mini-program'

import { arcoDesignTemplate } from './templates/arco-design'
import { elementPlusTemplate } from './templates/element-plus'
import { miniProgramTemplate } from './templates/mini-program'

/** 所有可用模板列表 */
export const allTemplates = [arcoDesignTemplate, elementPlusTemplate, miniProgramTemplate]
