# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.12] - 2026-12-25

### Added

- Three.js / WebGL 演出舞台：新增 `src/stage3d.js`，使用 `WebGLRenderer` + `UnrealBloomPass` 泛光与自定义合成 pass，输出透明叠加画布；内置粒子图集（22 种形态）与 40 余种招式标志图形。
- 四档画质：`省电 / 均衡 / 高画质 / 极致`，分别控制内部分辨率、泛光、粒子倍率与帧率上限；持续掉帧时自动降一档并在面板显示当前实际档位。
- 「出招压暗」滑杆（0%–60%），只作用于刀光特效本身，不影响命中 / 斩获与对白。
- 对白配置：按角色自定义「羁绊 / 个性 / 口头禅 / 喊招式」台词，保存后立即生效，仅存本页浏览器 `localStorage`。
- 生效范围可切换为「所有工具」（除默认的仅第三方插件外，也可包含 DSH 内置工具）。
- 源码拆分与构建：`main.js` 宿主半、`src/client.js` 界面与招式编排、`src/stage3d.js` 渲染器；新增 `build.mjs`（esbuild 将 `src/` 与 `three` 打进单文件 `client.js`）及 `package-lock.json`。安装插件不需要额外依赖。
- `package.json` 导出入口指向 `main.js`，`index.js` 保留为 `export * from './main.js'` 兼容 shim。

### Changed

- 招式总数核对为 **108 项**（14 种呼吸法），修正此前文档与包描述中的 107 误记；火之神神乐（日）12 项、雷之呼吸 11 项。
- 每次调用只选 1 种呼吸法、只出一招，不再混播不同呼吸法的特效。
- 更新 `package.json`、`locale/en.json`、`locale/zh-CN.json` 与 README，补充 Three.js 渲染、画质档位、出招压暗、对白配置等说明。
- `docs/EFFECTS.md` 中的源码引用更新为 `src/client.js` 与 `src/stage3d.js`。

### Security

- 两条本地路由 `/dsh-breath/stream` 与 `/dshb-config` 均使用 `auth: 'required'`，并在 handler 入口共用 fail-closed 的 `connection.requestRejection(req)` 校验。
- `package.json` 保留 `engines.dsh >=0.2.3`，阻断会忽略 `WebRoute.auth` 的旧版 DSH 宿主。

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
