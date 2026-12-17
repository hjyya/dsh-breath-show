# 呼吸法 · 插件出招特效

> 把模型对**第三方 DSH 插件**的每次工具 / 技能调用，实时变成《鬼灭之刃》呼吸法风格的出招演出。

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](CHANGELOG.md)

## ✨ 特性

- **呼吸实录悬浮球**：右下角面板记录每次第三方插件调用（插件、工具/技能、参数摘要、耗时、成败、结果摘录），可开关音效。
- **出招横幅**：`X之呼吸 · 壹之型 · 招式名`；随任务内调用次数升级阶段——序（1–2 次）→ 中盘（3–5 次）→ 白热（6 次以上），粒子、冲击、色彩逐级增强。
- **战斗对话**：等待超过约 8 秒、调用失败、进入中盘 / 白热时自动出现台词。
- **奥义终结**：任务收尾时释放终之型；本任务未调用第三方插件则保持安静。
- **音效可选**：WebAudio 音效默认关闭，在面板内手动开启。
- **隐私友好**：宿主半经同源只读 SSE `/dsh-breath/stream` 推送，仅内存保存最近记录，不落盘；参数与结果做长度截断和敏感字段脱敏。

## 📦 安装

前置要求：已安装 DSH，且 desktop profile 已链接本插件。

```bash
# 从 GitHub 安装（包名保持 @local 作用域，不发布 npm）
dsh plugin add github:hjyya/dsh-breath-show
```

安装后**重启 DSH 一次**（应用菜单 → 退出并重启）即可加载界面半；宿主半在重启后监听会话事件。

> 说明：本插件以 `@local/dsh-breath-show` 包名发布，`dsh.bundle` manifest 声明于 `package.json`，通过仓库内的 `cordis.patch.yml` 装配，符合 `dsh plugin add` 安装要求。

## 🎬 效果与判定范围

- 只演出**第三方插件**的工具与技能；DSH 自带工具（`read`、`write`、`edit`、`web_search`、`present` 等）不触发。
- `skill` / `tool-skill` 加载第三方技能时，归到对应插件（如 ponytail、archify、print3d、qwen-image、h3 等）。
- 纯提示词常驻模式（如 Ponytail 模式本身）没有工具调用事件，不会凭空出招；其技能或注册工具被调用时才会演出。

更细的行为说明见 [docs/DETAIL.md](docs/DETAIL.md)。

## 🔒 数据与隐私

宿主半监听会话事件并通过同源只读 SSE `/dsh-breath/stream` 推送到页面；数据仅保存在内存，不落盘。参数与结果会做长度截断和敏感字段脱敏。

## 🗂 目录结构

```
dsh-breath/
├── index.js            # 宿主半：事件监听、SSE 推送、会话状态
├── client.js           # 界面半：悬浮球、横幅、粒子与音效
├── cordis.patch.yml    # dsh.bundle 装配清单
├── locale/             # 中英双语界面文案
├── docs/DETAIL.md      # 详细行为说明
├── icon.svg            # 图标
├── package.json        # dsh.bundle / dsh.client manifest
└── LICENSE             # MIT 许可证
```

## 卸载

在 DSH 插件管理中停用 / 移除 `@local/dsh-breath-show`，或删除本目录及 profile 中的链接依赖。

## 📄 许可证

[MIT](LICENSE) © 2026 hjyya
