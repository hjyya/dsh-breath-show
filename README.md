<div align="center">

![呼吸法 · 插件出招特效](assets/banner.svg)

# 呼吸法 · 插件出招特效

**当模型召唤插件，屏幕化作战场。**

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.2.0-green.svg)](CHANGELOG.md)
[![DSH Plugin](https://img.shields.io/badge/DSH-plugin-red.svg)](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)
[![Platform](https://img.shields.io/badge/platform-Web-orange.svg)](#)

</div>

> 模型每调用一次第三方插件，日志里就悄悄滚过一行字——它做了什么、花了多久、成了还是败了，你往往看不见。
> 这个插件把那些藏在日志里的瞬间，**化作一场《鬼灭之刃》式的呼吸法演出**：
> 横幅亮起「X之呼吸 · 壹之型 · 招式名」，台词在等待时响起，任务收尾时一记奥义收刀。
> 对 DSH 用户，它是一块看得见的插件调用仪表盘；对鬼灭粉丝——**全集中，日轮刀出鞘，每一个被召唤的第三方插件都是一位「柱」，每一次调用都是他的一记型。**

---

## ⚔️ 这是什么

把模型对**第三方 DSH 插件**的每一次工具 / 技能调用，实时变成《鬼灭之刃》呼吸法风格的出招演出。不改动插件本身，只在会话界面叠加一层「战斗表现」——你照常用 DSH，它负责让每一次调用都看得见、看得爽。

用鬼灭的话说：模型是主公，被叫到的插件是「柱」，日轮刀一挥，就是一记带名字的型。而你，是这场战斗唯一的观众。

## ✨ 你会看到什么

- **呼吸实录悬浮球**：右下角面板记录每次第三方插件调用——插件名、工具 / 技能、参数摘要、耗时、成败、结果摘录，像一本战斗日志；面板内还能开关音效、调节界面透明度。悬浮球可拖到任意位置并记住坐标，双击回右下角默认位。
- **14 种呼吸法 · 108 项原作招式专属特效**：水之呼吸 13 项、雷之呼吸 10 项、日之呼吸 13 项……每一项招式都有独立的动作编排（横劈 / 回旋 / 突刺 / 连斩 / 落雷 / 月牙雨…）与定向粒子，配色与形态按原作描述重做，不再共用随机刀痕。完整对照见 [docs/EFFECTS.md](docs/EFFECTS.md)。
- **出招横幅**：`X之呼吸 · 壹之型 · 招式名`。随任务内调用次数累积，招式从「序」升到「中盘」再到「白热」，粒子、冲击与色彩逐级加码。
- **招式演示下拉**：在配置里点击呼吸法字键（或按方向键展开），弹出该呼吸法的招式菜单，点哪项就演示哪招、点「奥义」直接放终结技；菜单保持展开，可连续演示，再点字键 / 点外部 / 按 Esc 收起。
- **数字键快捷出招**：面板打开时按 `1`–`9` 直接演示当前呼吸法对应招式，`0` 放奥义；焦点在输入框 / 文本域时不触发。
- **战斗对话**：等待超过约 8 秒、调用失败、进入中盘 / 白热时，自动冒出一句角色台词。
- **奥义终结**：任务收尾时释放终之型；若本次任务没有调用任何第三方插件，则保持安静——不出空招。
- **按呼吸法区分音效**：14 种呼吸法各有音色（雷鸣 / 水流 / 火焰 / 破空…），WebAudio 默认静音，面板内手动开启并记住设置。
- **特效规模与配置同步**：配置页「特效规模」滑杆（40%–200%）调节粒子数量，低配机器或投屏演示可压低负载；「界面透明度」滑杆（0%–70%）即时调整悬浮球、面板、招式菜单与台词框。设置走 DSH 插件配置，可随 `config_sync` 跨设备同步，无 DSH 时回退本地保存。

想看完整的效果展示？打开项目自带的宣传页 [intro.html](intro.html)（适合静态托管预览）。

## 🎴 战斗阶段

| 阶段 | 触发 | 演出强度 |
|------|------|----------|
| 序 | 1–2 次调用 | 微光初试 |
| 中盘 | 3–5 次调用 | 粒子与台词登场 |
| 白热 | 6 次以上 | 满屏冲击、色彩爆发 |
| 奥义 | 任务收尾 | 终之型收刀 |

## 📦 安装

前置要求：已安装 DSH >= 0.2.3，且 desktop profile 已链接本插件。

```bash
# 从 GitHub 安装（包名保持 @local 作用域，不发布 npm）
dsh plugin add github:hjyya/dsh-breath-show
```

安装后**重启 DSH 一次**（应用菜单 → 退出并重启）即可加载界面半；宿主半在重启后监听会话事件。

> `package.json` 已声明 `dsh.bundle` manifest，通过仓库内的 `cordis.patch.yml` 装配，符合 `dsh plugin add` 安装要求。

## 🎯 判定范围

- 只演出**第三方插件**的工具与技能；DSH 自带工具（`read`、`write`、`edit`、`web_search`、`present` 等）不触发。
- `skill` / `tool-skill` 加载第三方技能时，归到对应插件（如 ponytail、archify、print3d、qwen-image、h3 等）。
- 纯提示词常驻模式（如 Ponytail 模式本身）没有工具调用事件，不会凭空出招；其技能或注册工具被调用时才会演出。

更细的行为说明见 [docs/DETAIL.md](docs/DETAIL.md)。

## 🔒 数据与隐私

宿主半监听会话事件，并通过同源 SSE `/dsh-breath/stream` 推送到页面；配置回写走同源 POST `/dshb-config`，只存设置项。调用记录仅保存在内存，**不落盘**；参数与结果做长度截断和敏感字段脱敏。两条本地路由均已接入 DSH 0.2.3+ 宿主准入（`auth: 'required'` + `connection.requestRejection` fail-closed），仅服务已获宿主准入的会话，要求 DSH >= 0.2.3。

## 🗂 目录结构

```
dsh-breath/
├── index.js            # 宿主半：事件监听、SSE 推送、配置回写、会话状态
├── client.js           # 界面半：悬浮球、面板、横幅、108 招式特效与音效
├── cordis.patch.yml    # dsh.bundle 装配清单
├── locale/             # 中英双语界面文案
├── docs/
│   ├── DETAIL.md       # 详细行为说明
│   └── EFFECTS.md      # 14 呼吸法 · 108 招式专属特效对照表
├── assets/banner.svg   # 项目横幅
├── intro.html          # 宣传展示页
├── icon.svg            # 图标
├── package.json        # dsh.bundle / dsh.client manifest
└── LICENSE             # MIT 许可证
```

## 卸载

在 DSH 插件管理中停用 / 移除 `@local/dsh-breath-show`，或删除本目录及 profile 中的链接依赖。

## 📄 许可证

[MIT](LICENSE) © 2026 hjyya
