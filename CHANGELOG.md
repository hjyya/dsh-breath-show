# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2026-12-22

### Added

- 数字键快捷出招：面板打开时按 `1`–`9` 直接演示当前呼吸法对应招式，`0` 放奥义；焦点在输入框 / 文本域时不触发。
- 可拖拽悬浮球：按住「呼吸实录」拖到任意位置并记住坐标，双击回右下角默认位。
- 按呼吸法区分音效：14 种呼吸法各有音色（雷鸣 / 水流 / 火焰 / 破空…），默认静音，面板内手动开启并记住设置。
- 配置页「特效规模」滑杆（40%–200%），调节粒子数量；低配机器或投屏演示可压低负载。
- 配置跨设备同步：设置走 DSH 插件配置，可随 `config_sync` 同步；无 DSH 时回退本地保存。

### Changed

- 更新 `package.json` / `locale` / README 描述以反映 v1.2.0 新特性。
- 更新 `docs/DETAIL.md` 行为说明。

### Security

- 两条本地路由（`/dsh-breath/stream` 与 `/dshb-config`）均保持 `auth: 'required'`，并共用 fail-closed 的 `connection.requestRejection(req)` 校验，延续 v1.1.2 的宿主准入加固。
- `package.json` 保留 `engines.dsh >=0.2.3`，阻断会忽略 `WebRoute.auth` 的旧版 DSH 宿主安装。

## [1.1.2] - 2026-12-22

### Security

- Register the `/dsh-breath/stream` SSE route with `auth: 'required'` and a fail-closed `connection.requestRejection(req)` check in the handler, preventing arbitrary browser tabs from reading the local loopback endpoint.
- Declare `engines.dsh >=0.2.3` in `package.json` so older DSH hosts (which ignore `WebRoute.auth`) cannot install the plugin.

## [1.1.1] - 2026-12-17

### Added

- 14 种呼吸法、108 项原作招式专属特效：每招独立动作编排与定向粒子，按原作描述重做配色与形态，详见 `docs/EFFECTS.md`。
- 招式演示下拉：点击呼吸法字键或按方向键展开招式菜单，单项演示、连续演示与奥义直放，Esc / 外部点击收起。
- 配置页「界面透明度」滑杆（0%–70%），即时作用于悬浮球、面板、招式菜单与台词框并记忆设置。
- 宣传展示页 `intro.html`，可用于静态托管预览。

### Changed

- 呼吸实录悬浮球面板：补充参数摘要、耗时、成败与结果摘录，音效开关集中于面板内。
- 更新 `package.json` / `locale` 描述以反映 108 招式与面板能力。

## [1.0.0] - 2026-12-17

### Added

- Initial release of the breath-form cast overlay plugin.
- Floating "呼吸实录" panel logging third-party plugin tool/skill invocations with argument summary, duration, success state and result excerpt.
- Staged cast banners (序 / 中盘 / 白热) that escalate particles, impact and color with per-task invocation count.
- Battle dialogue on long waits, failures and stage transitions.
- Finishing-move ultimate on task end, silent when no third-party plugin was invoked.
- Optional WebAudio sound effects, muted by default.
