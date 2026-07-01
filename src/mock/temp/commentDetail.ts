export interface Comment {
  id: number
  author: string
  content: string
  timestamp: string
  replies: Comment[]
}

export const commentList = [
  {
    id: 1,
    author: '张三',
    content: '这个功能很棒！代码质量管控一直是团队痛点，期待更多功能。',
    timestamp: '2024-01-15T10:30:00Z',
    replies: [
      {
        id: 11,
        author: '李四',
        content: '同意！特别是自动修复功能太实用了。',
        timestamp: '2024-01-15T11:00:00Z',
        replies: []
      }
    ]
  },
  {
    id: 2,
    author: '王五',
    content: '建议增加更多框架的规则模板，比如 Vue 3 和 React。',
    timestamp: '2024-01-16T14:20:00Z',
    replies: []
  },
  {
    id: 3,
    author: '赵六',
    content: '界面设计很专业，深色模式好评！',
    timestamp: '2024-01-17T09:15:00Z',
    replies: [
      {
        id: 31,
        author: '管理员',
        content: '感谢反馈！后续会持续优化 UI/UX。',
        timestamp: '2024-01-17T10:00:00Z',
        replies: []
      }
    ]
  }
] as Comment[]
