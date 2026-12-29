# LEVITATE · 深空呼吸毛玻璃主题

[![License: MIT](https://img.shields.io/badge/License-MIT-2f6df0.svg)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%5E0.3.0--rc.4%20%7C%7C%20%5E0.4.0--rc.1-070708.svg)](#安装)
[![WebGL1](https://img.shields.io/badge/WebGL1-推荐%20%C2%B7%20可回退-4588fc.svg)](#兼容性与已知限制)

> 为 **DeepSeek Harness（DSH）** 打造的深空极简主题插件：近黑底色、底部蓝青渐变呼吸、全屏缓慢游走的半调粒子，以及通透的烟色毛玻璃外壳。

LEVITATE 把 DSH Desktop / Web 的界面换成一整套会“呼吸”的深空玻璃主题。它不是一张静态壁纸：背景由 WebGL1 驱动，侧栏、消息、输入框与菜单都使用带高光与描边的烟色毛玻璃，右下角的 **LEVITATE** 悬浮胶囊可以随时打开主题配置面板。

> **当前适配范围：DSH `^0.3.0-rc.4 || ^0.4.0-rc.1`**（由 `engines.dsh` 声明）。即支持 `0.3.0-rc.4` 起的 `0.3.x`，以及 `0.4.0-rc.1` 起的 `0.4.x`；插件能否在特定环境中使用由运行时的 DSH 版本按该范围判断。下方截图采集自 `0.3.0-rc.2`。

<p align="center">
  <img src="previews/hero-deep-night.png" alt="LEVITATE 深空极夜 · DSH Desktop 实机全窗口" width="100%">
</p>

<p align="center">
  <img src="previews/hero-paper-light.png" alt="LEVITATE 雾白微光 · DSH Desktop 实机全窗口" width="100%">
</p>

> 上图为 DSH Desktop `0.3.0-rc.2` 的实机界面（深空极夜 / 雾白微光），不是设计概念图。截图在 3840×2088 视口采集后等比例缩至 1920×1044；侧栏中的工作区、会话列表、同步提示和底部账号区域，以及输入框上方的工作区名称，均已做高斯模糊脱敏。

## 实机效果

<p align="center">
  <img src="previews/plugin-tuner-deep-night.png" alt="深空极夜 · 主题配置面板实机细节" width="42%">
  &nbsp;&nbsp;
  <img src="previews/plugin-tuner-paper-light.png" alt="雾白微光 · 主题配置面板实机细节" width="42%">
</p>

<p align="center">
  <img src="previews/plugin-welcome.png" alt="深空极夜 · 新会话欢迎页与输入框实机局部" width="100%">
</p>

> 细节图来自同一组实机截图，按原始物理像素裁切，未做放大或锐化；高斯模糊仅用于隐私脱敏。

## 特性

- **会呼吸的全屏粒子背景（WebGL1）**
  - 近黑底 `#070708` 上叠加底部蓝青渐变；两枚半调光球以不同周期缓慢绕行并明暗呼吸。
  - 两层方向相反的漂移波干涉成粒子云带，在屏幕任意位置**渐显、渐隐**，不会固定在某个角落。
  - 粒子速度随「呼吸速度」变化；关闭「动态呼吸」后整幅画面定格；`prefers-reduced-motion` 下动画自动降速至约 12%。
- **双生配色**
  - **深空极夜（Dark）**：近黑底、蓝青极光、烟色玻璃与钴蓝动作按钮。
  - **雾白微光（Light）**：雾白偏蓝底、浅蓝/浅青渐变、半透明白色玻璃与深色文字。
  - 切换直接写入 DSH 外观主题偏好（`ctx.theme.setTheme`），与 DSH 当前激活的明暗主题同步。
- **烟色毛玻璃外壳**
  - 侧栏使用 `blur(40px)` 渐变玻璃；助手消息为独立玻璃卡片；用户气泡、输入框、会话顶栏、菜单、弹窗与设置面板统一玻璃质感，带内高光、细描边与柔和投影。
  - 面板与主题瓦片叠加暖白到冷青的渐变折光边、内外冷暖返光与轻微色散边缘；面板底色更通透，但保留 DOM 毛玻璃与文字清晰度。
  - 配置面板与主题瓦片支持跟随鼠标/触控笔的柔和折射光；位置直接写入 CSS 变量，不触发 React 重渲染，触摸输入不启用，指针离开或面板滚动后自动淡出。
  - 主动作、标签与提示采用钴蓝渐变；不使用外部图片、字体或网络请求。
- **实时主题配置面板**
  - 右下角 **LEVITATE** 悬浮胶囊（或按 `C`）打开；支持主题切换、三档节律预览、动态呼吸开关、四个实时滑杆、恢复默认参数与复制 JSON 配置。
  - 参数保存在本机浏览器 `localStorage`，主题偏好由 DSH 保存；面板具备完整键盘操作、焦点环、Tab 循环与 `aria-live` 提示。
- **轻量、纯客户端**
  - 纯 Client 插件，不需要 Host RPC、额外服务或第三方依赖。
  - 通过 `ctx.theme.overrideTokens` 调色 50+ 组 DSH Token，少量外壳选择器负责玻璃材质；停用插件后 Token 与浮层自动撤销。
  - 无 WebGL 时自动回退为 CSS 渐变 + 静态点阵。

## 配置面板与快捷键

| 区块 | 说明 |
| --- | --- |
| 主题 | 两张实时预览瓦片：**深空极夜 / 雾白微光**，点击即切换 DSH 明暗偏好。 |
| 呼吸节律 | 三档视觉节律：**空闲呼吸 / 思考涌动 / 生成湍流**，改变粒子明暗、运动与背景能量。 |
| 动态呼吸 | 关闭后定格当前粒子与辉光帧，保留主题与界面交互。 |
| 渐变与点阵 | 四个连续滑杆：**呼吸速度** `0.4–2.0×`、**辉光范围** `60–150%`、**蓝调浓度** `50–140%`、**点阵显隐** `0–150%`。 |
| 底部操作 | **恢复默认参数**（重置调校值、节律与动态呼吸，保留当前主题）；**复制 JSON**（将当前配置复制到剪贴板）。 |

| 快捷键 | 动作 |
| --- | --- |
| `C` | 打开 / 关闭配置面板（面板关闭且非输入状态时也可打开） |
| `T` | 在深空极夜 / 雾白微光间切换（面板打开时） |
| `1` / `2` / `3` | 空闲呼吸 / 思考涌动 / 生成湍流（面板打开时） |
| `Esc` | 关闭面板并把焦点交还 LEVITATE 胶囊 |

> 焦点位于输入框、文本域或 `contenteditable` 编辑区时，单键快捷键会被忽略，避免干扰输入。

## 安装

### 环境要求

- DSH: `^0.3.0-rc.4 || ^0.4.0-rc.1`（由 `engines.dsh` 声明），即 `0.3.0-rc.4` 起的 `0.3.x`，或 `0.4.0-rc.1` 起的 `0.4.x`。当前已按 DSH Desktop `0.4.0-rc.1` 的客户端资源核对。
- 建议开启 WebGL1 以获得完整动态粒子；不可用时自动回退到静态 CSS 背景。
- 无需 `npm install`：构建产物 `client.js` 已包含在仓库与发布压缩包中。

### 方式一：下载 Release（推荐普通用户）

1. 打开 [Releases](https://github.com/Hy-ou/dsh-theme-levitate/releases/latest)，下载最新附件 `dsh-theme-levitate-0.2.1.zip`。
2. 解压到一个**长期保留的位置**，得到 `dsh-theme-levitate` 文件夹。请勿在安装后删除或移动它，DSH 的本地 bundle 链接会继续读取该目录。
3. 在 DSH Desktop 侧栏打开「插件」，选择安装本地 bundle / 本地插件，指向解压后的 `dsh-theme-levitate` 文件夹并启用。
   - 若当前界面没有明显的本地安装入口，可以直接在 DSH 对话里让助手执行：

     ```json
     { "action": "install_bundle", "target": "<解压目录的绝对路径>/dsh-theme-levitate" }
     ```

     或告诉助手“请从 `<绝对路径>` 安装这个 DSH 插件 bundle”。

4. 安装成功后插件立即生效：界面切换为深空极夜主题，右下角出现 **LEVITATE** 胶囊。若没有立即刷新，可重载窗口或在插件管理里确认 `@local/dsh-theme-levitate` 已启用。

### 方式二：从源码克隆

```powershell
git clone https://github.com/Hy-ou/dsh-theme-levitate.git
cd dsh-theme-levitate
node scripts/build.mjs
```

随后按上面的步骤，把克隆下来的 `dsh-theme-levitate` 文件夹作为本地 bundle 安装。仓库中的 `package.json` 包名为 `@local/dsh-theme-levitate`，是 DSH 本地 bundle 的标识，无需发布到 npm。

### 更新

- **Release 用户**：下载新版压缩包解压覆盖（或解压到新目录后重新指向本地安装）。
- **源码用户**：`git pull`，如改动了 `src/` 则执行 `node scripts/build.mjs`，再让插件重新加载；在 DSH 对话中可执行：

  ```json
  { "action": "set_plugin", "target": "include:levitate-theme", "enabled": true }
  ```

  该操作会在不重启 DSH 的情况下重新组合并热更新客户端代码。

### 停用 / 卸载

在 DSH 插件管理页停用或移除 **LEVITATE — 深空呼吸玻璃主题**（`@local/dsh-theme-levitate`）。停用时所有主题 Token、locale 与背景浮层会被撤销，恢复 DSH 原生外观；DSH 的亮/暗偏好保持你最后选择的设置，可在外观设置中改回。若不再需要，可随后删除本地解压目录。

## 兼容性与已知限制

1. **节律为视觉预览**：三档节律只改变背景能量与粒子表现，当前版本**未接入真实会话的思考/生成状态**；节律选择会随参数保存，恢复默认后回到「空闲呼吸」。
2. **DSH 版本耦合**：少量外壳与消息玻璃样式使用 DSH CSS Modules 哈希类名；当前已确认项目使用的 39 个哈希选择器仍存在于 `0.3.0-rc.4` 与 `0.4.0-rc.1` 客户端。未来 DSH 升级若改变类名，这些外壳材质可能部分回退为默认，但基于 Token 的整体配色仍会生效。欢迎提交 Issue / PR 更新选择器。
3. **环境与平台范围**：可用性由 `engines.dsh` 按运行环境中的 DSH 版本判断，当前声明覆盖 `0.3.0-rc.4` 起的 `0.3.x` 与 `0.4.0-rc.1` 起的 `0.4.x`；`0.2.x` 与 `0.5.x` 不在当前声明范围内。当前已核对 Windows 上的 DSH Desktop `0.4.0-rc.1`；macOS、Linux 与 Web 端的布局与玻璃效果尚未逐一验证。
4. **配置导入**：`复制 JSON` 仅用于备份/分享当前参数；本版面板中没有“粘贴导入”按钮，可在开发者工具中写入 `localStorage['dsh-theme-levitate:config:v1']` 后刷新恢复。
5. **无 WebGL 回退**：背景会变为静态 CSS 渐变 + 点阵（粒子不移动），配置面板仍可用。
6. **小高度窗口**：面板会在内部滚动以保留底部按钮与快捷键提示；极窄窗口下快捷键提示可能折行/省略。
7. **主题偏好持久化**：插件记住的是 DSH 当前选择的外观；在插件启用前设置的原有主题偏好不会被插件单独记录或自动还原。

## 开发

```text
dsh-theme-levitate/
├─ package.json             # 包清单与 DSH bundle/client 元数据
├─ cordis.patch.yml         # Host bundle 补丁：插入 levitate-theme 条目
├─ index.js                 # Host 入口（空 apply；主题全在 Client）
├─ client.js                # 构建产物：src/client.core.js + src/theme.css
├─ src/
│  ├─ client.core.js        # WebGL 引擎、Token 表、locale 与配置面板组件
│  └─ theme.css             # 主题变量、DSH 外壳覆盖、面板样式
├─ scripts/build.mjs        # 将 CSS 内联进 Client，输出 client.js
├─ locale/{zh,en}.json      # 插件管理元数据（标题/描述/详情页）
├─ docs/                    # 插件详情页（DETAIL.*.md 与 preview.svg）
├─ previews/                # README 实机截图与局部细节图（已脱敏）
├─ icon.svg                 # 插件图标
├─ README.md
├─ CHANGELOG.md
└─ LICENSE
```

### 本地构建

```powershell
# 于仓库根目录
node scripts/build.mjs
node --check client.js
```

- 修改 `src/theme.css` 或 `src/client.core.js` 后重新构建；`client.js` 需要一并提交。
- 主题整体色调通过 `ctx.theme.overrideTokens('dsh-theme-levitate', TOKENS)` 实现，由 `ctx.effect` 在卸载时自动撤销。
- 背景画布、胶囊和面板由 Slot 组件通过 `useDocumentPortal()` 挂载到 `document.body`：画布 `z-index: -1`，胶囊 `2400`，面板 `2401`，toast `2402`，不阻挡 DSH 原生的交互层。
- 调校面板的当前实现是纯客户端状态：`localStorage['dsh-theme-levitate:config:v1']`；主题切换调用 DSH 的 `ctx.theme.setTheme`。

### 设计沿革

本插件的视觉语言来自同仓库外的设计原型 **LEVITATE Concept 03 · Deep Space**：近黑底、蓝青渐变、半调粒子、居中极简构图与可调校面板。插件在其 Shader 与配置模型基础上，重新适配了 DSH 的真实外壳、Token 系统与交互组件。README 不再使用概念效果图作为宣传预览，`previews/` 仅保留脱敏后的 DSH 实机截图与局部细节图。

## English

LEVITATE is a deep-space breathing glass theme plugin for **DeepSeek Harness (DSH)**. It brings a near-black `#070708` palette, a breathing blue/teal horizon glow, full-screen drifting halftone particles (WebGL1, with CSS fallback), frosted-glass chrome across sidebar/messages/composer/menus, and a live tuner panel with Deep Night / Paper Light themes, three visual rhythm previews, four sliders, reset and copy-as-JSON. Glass surfaces add a subtle warm-to-cool gradient rim, edge dispersion and a pointer-following sheen on the tuner panel and theme tiles. Current compatibility range: **DSH `^0.3.0-rc.4 || ^0.4.0-rc.1`** (`engines.dsh`): 0.3.x from `0.3.0-rc.4` and 0.4.x from `0.4.0-rc.1`. Availability in a given environment is decided from the running DSH version against that range. All README previews are real DSH Desktop screenshots; workspace names, session lists and account details are blurred for privacy.

Supported DSH range: `^0.3.0-rc.4 || ^0.4.0-rc.1` (Windows; current client-resource verification on DSH Desktop `0.4.0-rc.1`, with the `0.3.0-rc.4` baseline retained). README screenshots were captured on `0.3.0-rc.2`. Install by downloading the latest release zip, unzipping it to a permanent folder, and installing that folder as a local bundle from DSH's plugin manager (or asking the DSH assistant to run `install_bundle` on the absolute path). Requires no npm dependencies; the built `client.js` is committed. MIT licensed.

## License

[MIT](LICENSE) © 2026 Hy-ou

DeepSeek Harness 与 DeepSeek 为其权利人所有；本项目是独立的第三方主题插件，与 DeepSeek 官方无关。
