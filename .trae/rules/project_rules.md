# CodeGuard UI生成约束

1. 自动加载UI UX Pro Max技能，优先读取同级ui_mode.config.json配置。
2. 固定使用admin-saas-rules-editor模式，三栏布局：左侧树形菜单、中间编辑画布、右侧属性面板。
3. 仅使用Art Design Pro开源基础组件，禁止调用企业付费组件。
4. 页面代码输出到src/views，接口统一使用Mock模拟数据。
