/**
 * Dashboard 页面模拟数据
 * 用于展示校验统计、趋势图表、违规分布等数据
 */
import type {
  StatCardData,
  TrendDataPoint,
  ViolationTypeDist,
  RecentRecord
} from '@/types/codeguard'

/** 统计卡片数据 */
export const statCardsData: StatCardData[] = [
  {
    label: '今日校验次数',
    labelKey: 'cg.dashboard.statLabels.todayChecks',
    value: 128,
    icon: 'ri:shield-check-line',
    trend: 'up',
    trendValue: '+12.5%',
    color: '#165DFF'
  },
  {
    label: '累计检测文件',
    labelKey: 'cg.dashboard.statLabels.totalChecks',
    value: 3847,
    icon: 'ri:file-text-line',
    trend: 'up',
    trendValue: '+8.3%',
    color: '#00B42A'
  },
  {
    label: '违规项总数',
    labelKey: 'cg.dashboard.statLabels.violationsFixed',
    value: 256,
    icon: 'ri:error-warning-line',
    trend: 'down',
    trendValue: '-15.2%',
    color: '#FF7D00'
  },
  {
    label: '修复成功率',
    labelKey: 'cg.dashboard.statLabels.activeRules',
    value: 94.6,
    icon: 'ri:check-double-line',
    trend: 'up',
    trendValue: '+3.1%',
    color: '#722ED1'
  }
]

/** 违规趋势数据（近30天） */
export const trendData: TrendDataPoint[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date()
  date.setDate(date.getDate() - (29 - i))
  const baseViolations = 15 + Math.sin(i * 0.3) * 8
  const baseFixed = baseViolations * (0.85 + Math.random() * 0.1)
  return {
    date: `${date.getMonth() + 1}/${date.getDate()}`,
    violations: Math.round(baseViolations + Math.random() * 5),
    fixed: Math.round(baseFixed)
  }
})

/** 违规类型分布 */
export const violationDistribution: ViolationTypeDist[] = [
  { name: '命名规范', value: 68, color: '#165DFF' },
  { name: '样式硬编码', value: 52, color: '#FF7D00' },
  { name: '废弃 API', value: 45, color: '#F53F3F' },
  { name: '安全风险', value: 38, color: '#722ED1' },
  { name: '性能问题', value: 28, color: '#00B42A' },
  { name: '其他', value: 25, color: '#86909C' }
]

/** 最近校验记录 */
export const recentRecords: RecentRecord[] = [
  {
    id: '1',
    fileName: 'src/views/UserList.vue',
    violations: 5,
    status: 'warning',
    timestamp: '2024-01-15 14:32'
  },
  {
    id: '2',
    fileName: 'src/components/HeaderBar.vue',
    violations: 0,
    status: 'passed',
    timestamp: '2024-01-15 14:28'
  },
  {
    id: '3',
    fileName: 'src/utils/request.ts',
    violations: 12,
    status: 'failed',
    timestamp: '2024-01-15 14:15'
  },
  {
    id: '4',
    fileName: 'src/pages/Dashboard/index.vue',
    violations: 3,
    status: 'warning',
    timestamp: '2024-01-15 13:58'
  },
  {
    id: '5',
    fileName: 'src/api/user.ts',
    violations: 0,
    status: 'passed',
    timestamp: '2024-01-15 13:45'
  },
  {
    id: '6',
    fileName: 'src/components/DataTable.vue',
    violations: 8,
    status: 'failed',
    timestamp: '2024-01-15 13:30'
  },
  {
    id: '7',
    fileName: 'src/styles/variables.scss',
    violations: 2,
    status: 'warning',
    timestamp: '2024-01-15 13:12'
  },
  {
    id: '8',
    fileName: 'src/router/index.ts',
    violations: 0,
    status: 'passed',
    timestamp: '2024-01-15 12:55'
  },
  {
    id: '9',
    fileName: 'src/store/modules/app.ts',
    violations: 4,
    status: 'warning',
    timestamp: '2024-01-15 12:40'
  },
  {
    id: '10',
    fileName: 'src/hooks/useTable.ts',
    violations: 1,
    status: 'warning',
    timestamp: '2024-01-15 12:20'
  }
]
