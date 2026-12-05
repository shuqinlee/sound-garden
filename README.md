# sound-garden
An interactive music journal for learning, exploration and creation.

## 反思数据

`data/reflections.json` 是反思的唯一数据源。每条记录有 id、date、topicIds、title、text。topicIds 可有多个主题 ID；空数组表示通用创作灵感。topics 是主题 ID 到显示名的字典。

- 首页显示最近一个有反思的日期的全部记录。
- reflections.html 按日期呈现，可按主题或通用灵感筛选。
- 每日课程页使用 data-reflections="主题ID" 自动匹配记录。
- 增加反思只需编辑 JSON，不需要修改 HTML。公共渲染脚本在 components/reflections.js。
- 随手记和鼓机状态仍保存在当前浏览器；可以导出。仓库及网页是公开的，不提交私人录音和敏感信息。
