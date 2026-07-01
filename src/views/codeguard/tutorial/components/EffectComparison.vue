<script setup lang="ts">
  /**
   * 效果对比展示组件
   * 左右两栏对比：使用前（红色调）vs 使用后（绿色调）
   */
  import { ref, onMounted } from 'vue'

  /** 是否显示入场动画 */
  const isVisible = ref(false)

  onMounted(() => {
    setTimeout(() => {
      isVisible.value = true
    }, 200)
  })

  /** 使用前的代码示例 */
  const beforeCode = `// 用户列表页面
function UserList() {
  var users = [];
  var loading = false;
  
  function fetchData() {
    console.log("开始加载数据...");
    loading = true;
    // 硬编码 API 地址
    fetch("http://192.168.1.100:8080/api/users")
      .then(function(res) {
        return res.json();
      })
      .then(function(data) {
        users = data;
        console.log(data);
        loading = false;
      });
  }
  
  return (
    <div style={{padding: "20px", color: "#333"}}>
      {loading ? "加载中..." : 
        users.map(function(u) {
          return <div style={{marginBottom: "12px",
            border: "1px solid #ddd"}}>
            <span style={{color: "#1890ff"}}>{u.name}</span>
          </div>
        })
      }
    </div>
  );
}`

  /** 使用后的代码示例 */
  const afterCode = `// 用户列表页面
import { ref, onMounted } from 'vue'
import { API_BASE_URL } from '@/config'
import type { UserInfo } from '@/types'

interface Props {
  /** 每页展示数量 */
  pageSize?: number
}

const props = withDefaults(defineProps<Props>(), {
  pageSize: 10
})

const userList = ref<UserInfo[]>([])
const isLoading = ref(false)

async function fetchUserList(): Promise<void> {
  isLoading.value = true
  try {
    const { data } = await request.get<UserInfo[]>(
      \`\${API_BASE_URL}/users\`,
      { params: { limit: props.pageSize } }
    )
    userList.value = data
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchUserList)
`

  /** 对比指标数据 */
  const metrics = [
    { label: '违规数量', before: '15+ 处', after: '0 处', improved: true },
    { label: '修复耗时', before: '30min+', after: '< 1s', improved: true },
    {
      label: '代码规范度',
      before: '32%',
      beforeColor: '#F53F3F',
      after: '98%',
      afterColor: '#00B42A',
      isPercent: true
    },
    { label: '可维护性', before: '低', after: '高', improved: true }
  ]
</script>

<template>
  <div class="effect-comparison" :class="{ visible: isVisible }">
    <!-- 对比卡片容器 -->
    <div class="comparison-wrapper">
      <!-- 使用前 - 左侧 -->
      <div class="comparison-panel panel-before">
        <div class="panel-header">
          <el-tag type="danger" effect="dark" round size="large">使用前</el-tag>
          <span class="panel-subtitle">无规范约束的编码状态</span>
        </div>

        <!-- 问题标签 -->
        <div class="issue-tags">
          <el-tag size="small" type="danger">var 声明</el-tag>
          <el-tag size="small" type="danger">console.log 散落</el-tag>
          <el-tag size="small" type="danger">硬编码地址</el-tag>
          <el-tag size="small" type="warning">内联样式</el-tag>
          <el-tag size="small" type="warning">无类型定义</el-tag>
        </div>

        <!-- 代码展示区 -->
        <div class="code-block code-before">
          <pre><code>{{ beforeCode }}</code></pre>
        </div>

        <!-- 统计数据 -->
        <div class="stats-row stats-danger">
          <div class="stat-item">
            <span class="stat-value">15+</span>
            <span class="stat-label">违规项</span>
          </div>
          <div class="stat-divider" />
          <div class="stat-item">
            <span class="stat-value">30min+</span>
            <span class="stat-label">修复耗时</span>
          </div>
        </div>
      </div>

      <!-- VS 分隔符 -->
      <div class="vs-divider">
        <div class="vs-circle">VS</div>
      </div>

      <!-- 使用后 - 右侧 -->
      <div class="comparison-panel panel-after">
        <div class="panel-header">
          <el-tag type="success" effect="dark" round size="large">使用后</el-tag>
          <span class="panel-subtitle">CodeGuard 规范化编码状态</span>
        </div>

        <!-- 优势标签 -->
        <div class="issue-tags tags-success">
          <el-tag size="small" type="success">let/const</el-tag>
          <el-tag size="small" type="success">类型安全</el-tag>
          <el-tag size="small" type="success">配置外置</el-tag>
          <el-tag size="small" type="info">Composition API</el-tag>
          <el-tag size="small" type="info">完整注释</el-tag>
        </div>

        <!-- 代码展示区 -->
        <div class="code-block code-after">
          <pre><code>{{ afterCode }}</code></pre>
        </div>

        <!-- 统计数据 -->
        <div class="stats-row stats-success">
          <div class="stat-item">
            <span class="stat-value">0</span>
            <span class="stat-label">违规项</span>
          </div>
          <div class="stat-divider" />
          <div class="stat-item">
            <span class="stat-value">&lt; 1s</span>
            <span class="stat-label">自动检测</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 数据指标对比表格 -->
    <div class="metrics-table">
      <h4 class="table-title">关键指标对比</h4>
      <el-table
        :data="metrics"
        stripe
        style="width: 100%"
        :header-cell-style="{ background: '#f7f8fa' }"
      >
        <el-table-column prop="label" label="指标" width="140" />
        <el-table-column label="使用前" width="160" align="center">
          <template #default="{ row }">
            <span v-if="row.isPercent" class="metric-percent" :style="{ color: row.beforeColor }">{{
              row.before
            }}</span>
            <span v-else class="metric-before">{{ row.before }}</span>
          </template>
        </el-table-column>
        <el-table-column label="使用后" width="160" align="center">
          <template #default="{ row }">
            <span v-if="row.isPercent" class="metric-percent" :style="{ color: row.afterColor }">{{
              row.after
            }}</span>
            <span v-else class="metric-after">{{ row.after }}</span>
          </template>
        </el-table-column>
        <el-table-column label="提升效果" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.improved" type="success" size="small" effect="light">
              <el-icon><CircleCheck /></el-icon> 显著提升
            </el-tag>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script lang="ts">
  /* 额外引入图标组件 */
  import { CircleCheck } from '@element-plus/icons-vue'
  export default {
    components: { CircleCheck }
  }
</script>

<style scoped>
  /* ==================== 容器 ==================== */
  .effect-comparison {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
  }

  .effect-comparison.visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* ==================== 对比布局 ==================== */
  .comparison-wrapper {
    display: flex;
    align-items: stretch;
    gap: 0;
    position: relative;
  }

  /* ==================== 面板通用样式 ==================== */
  .comparison-panel {
    flex: 1;
    background: #fff;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-width: 0;
  }

  .panel-header {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .panel-subtitle {
    font-size: 13px;
    color: #86909c;
  }

  /* 使用前 - 红色调 */
  .panel-before {
    border-top: 3px solid #f53f3f;
  }

  /* 使用后 - 绿色调 */
  .panel-after {
    border-top: 3px solid #00b42a;
  }

  /* 标签行 */
  .issue-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .tags-success :deep(.el-tag) {
    --el-bg-color: #e8ffeb;
    --el-border-color: #b7ebd2;
    --el-text-color-regular: #009a44;
  }

  /* 代码块 */
  .code-block {
    border-radius: 8px;
    padding: 16px;
    overflow-x: auto;
    font-size: 12.5px;
    line-height: 1.65;
  }

  .code-block pre {
    margin: 0;
  }

  .code-block code {
    font-family: 'JetBrains Mono', 'Fira Code', Consolas, monospace;
    white-space: pre;
  }

  .code-before {
    background: #fef2f2;
    color: #991b1b;
    border: 1px solid #fecaca;
  }

  .code-after {
    background: #f0fdf4;
    color: #166534;
    border: 1px solid #bbf7d0;
  }

  /* 统计行 */
  .stats-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    padding: 14px 20px;
    border-radius: 8px;
    margin-top: auto;
  }

  .stats-danger {
    background: linear-gradient(135deg, #fef2f2, #fee2e2);
  }

  .stats-success {
    background: linear-gradient(135deg, #f0fdf4, #dcfce7);
  }

  .stat-item {
    text-align: center;
  }

  .stat-value {
    display: block;
    font-size: 22px;
    font-weight: 700;
    line-height: 1.2;
  }

  .stat-label {
    font-size: 12px;
    color: #86909c;
    margin-top: 2px;
  }

  .stat-divider {
    width: 1px;
    height: 36px;
    background: #e5e6eb;
  }

  .stats-danger .stat-value {
    color: #f53f3f;
  }

  .stats-success .stat-value {
    color: #00b42a;
  }

  /* ==================== VS 分隔符 ==================== */
  .vs-divider {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 60px;
    flex-shrink: 0;
    position: relative;
    z-index: 2;
  }

  .vs-circle {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: linear-gradient(135deg, #165dff, #6b8eff);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 800;
    letter-spacing: 1px;
    box-shadow: 0 4px 16px rgba(22, 93, 255, 0.35);
  }

  /* ==================== 指标表格 ==================== */
  .metrics-table {
    margin-top: 28px;
    background: #fff;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  }

  .table-title {
    font-size: 16px;
    font-weight: 600;
    color: #1d2129;
    margin: 0 0 16px 0;
  }

  .metric-before {
    color: #f53f3f;
    font-weight: 500;
  }

  .metric-after {
    color: #00b42a;
    font-weight: 600;
  }

  .metric-percent {
    font-weight: 700;
  }
</style>
