# 疼痛地图 · Pain Map · 痛みマップ

English version: [README.md](README.md)

在人体肌肉图上点击大致的疼痛位置，了解可能相关的肌肉、需要立即就医的危险信号，以及以临床指南为依据的自我康复方法（文字 + 简笔画配图）。支持中文 / English / 日本語，适配手机，可离线使用。

> ⚠️ 本工具为健康科普，不能诊断疾病，也不能代替医生面诊。

## 功能

- **点选部位**：正面 / 背面 2D 人体图，29 个体表区域，点空白处自动吸附最近区域，最多选 3 处并区分左右。
- **危险信号自查**：59 条，分“立即急救 / 当天就医 / 尽快就医”三级；勾选急救项后只显示急救指引。
- **结果**：34 块肌肉的解剖参考（不代表已确定痛因）、48 个活跃康复练习（另有 7 个暂停 ID 保留以兼容旧记录）、“也可能不是肌肉”的提示、按部位的指南共识、用药安全提示。
- **精细地图（试用）**：面向对康复知识有一定了解的患者，提供颈、腰、膝三张自绘局部图和更细的子区域；每个子区域给出有出处的鉴别清单（不诊断、不排序）、医生常用检查的用途、影像报告用语解释与并排对照、可打印的就诊核实清单，并可保存到“我的康复”。尚未经临床审阅。
- **AI 提示词**：根据用户选择生成一段提示词，复制到 DeepSeek、通义千问、Kimi、豆包、Claude、ChatGPT、Gemini 等工具继续咨询。
- **隐私**：纯静态前端，无后端、无统计、不上传任何数据。

## 开发

```bash
npm install
npm run dev              # 开发服务器
npm test                 # 数据完整性测试（三语齐全、引用不悬空）
npm run build            # 类型检查 + 生产构建 → dist/
npm run preview          # 本地预览生产构建（含离线缓存）
npm run export:content   # 导出全部医疗内容为一个 Markdown 文件，便于通读
```

开发时访问 `/gallery.html` 可查看全部简笔画与人体图。

## 部署

`dist/` 是纯静态文件，可放到任意静态托管（GitHub Pages、Cloudflare Pages、Netlify、OSS/COS 等）。

- **GitHub Pages**：仓库已包含 `.github/workflows/deploy.yml`，推送到 `master` 后自动测试、构建、发布；指向 `master` 的 PR 只测试和构建，不发布（首次需在 Settings → Pages 把 Source 设为 GitHub Actions；私有仓库需要支持 Pages 的付费方案）。

## 文档

- [HANDOFF.md](HANDOFF.md) —— 交接文档：需求、架构、内容数据模型与维护方法、已知限制
- [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) —— 第三方组件与许可证（人体图形改编自 body-highlighter，MIT）

## 版权与许可

Copyright (c) 2026 Raymond。

本项目以 [MIT 许可证](LICENSE) 发布。第三方组件按各自许可证使用，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

MIT 许可证按“现状”提供软件，不附带任何担保。上方的健康免责声明对内容依然有效。
