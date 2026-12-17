# Changelog

## v0.1.0 — 2026-12-17

首个公开版本，面向 DeepSeek Harness `0.3.0-rc.2`。

### 新增

- **深空极夜 / 雾白微光** 双主题：由 `ctx.theme.overrideTokens` 驱动的 50+ 组 DSH Token 调色，以及少量外壳 CSS 材质。
- **WebGL1 深空背景**：近黑底、底部蓝青渐变呼吸；两枚半调光球缓慢绕行，叠加方向相反的漂移云带，实现全屏粒子渐显、渐隐；支持无 WebGL 的 CSS 渐变 + 静态点阵回退、`prefers-reduced-motion` 降速。
- **烟色毛玻璃外壳**：侧栏渐变玻璃、助手消息玻璃卡片、用户气泡、输入框、会话顶栏、菜单、弹窗与设置面板。
- **LEVITATE 实时配置面板**：主题瓦片、三档节律预览、动态呼吸开关、四个滑杆（呼吸速度、辉光范围、蓝调浓度、点阵显隐）、恢复默认参数与复制 JSON。
- **键盘与无障碍**：`C` / `T` / `1-3` / `Esc` 快捷键、面板焦点循环与焦点返回、`aria-pressed` / `role="switch"`、`aria-live` toast。
- **本地持久化**：面板参数存入 `localStorage['dsh-theme-levitate:config:v1']`；主题偏好写入 DSH 外观设置。
- 项目文档、MIT License、构建脚本与中英文插件元数据。

### 说明

- 节律档位是视觉预览，未接入真实会话思考/生成状态。
- 外壳选择器按 DSH `0.3.0-rc.2` 的 CSS Modules 哈希类名适配；升级 DSH 后可能需要更新选择器。
