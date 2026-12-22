window.__ModuleLoader__.load({
  id: '@local/dsh-theme-levitate',
  factory(require) {
    var React = require('react');
    var h = React.createElement;
    var CSS = "/* ==========================================================================\n   LEVITATE · DSH theme plugin — Deep Space Breathing\n   Palette + DSH chrome overrides + the plugin's own floating tuner UI.\n   Selectors with hashed module class prefixes (mP3x-q_, wtg9ga_, an3WzG_,\n   GRgSLq_, WOwLGG_, V4vHZW_, LOmM4q_, _0b_jRq_, xMeOpW_, AhNOcG_, _4xPJAW_,\n   YND1Ca_, AnXs9G_) target the shipped 0.3 line; token overrides carry the\n   base palette for every other component and future minor revisions.\n   ========================================================================== */\n\nhtml {\n  --lv-page-bg: #f3f5fa;\n  --lv-ink: #131c30;\n  --lv-ink-strong: #080e1c;\n  --lv-ink-soft: rgba(12, 19, 34, .72);\n  --lv-ink-muted: rgba(12, 19, 34, .66);\n  --lv-ink-faint: rgba(12, 19, 34, .44);\n  --lv-card-bg: rgba(255, 255, 255, .72);\n  --lv-card-ring: rgba(26, 46, 90, .10);\n  --lv-card-ring-focus: rgba(47, 109, 240, .42);\n  --lv-shadow-card: 0 28px 64px -26px rgba(28, 48, 92, .28), 0 10px 24px rgba(28, 48, 92, .07);\n  --lv-sidebar-bg: linear-gradient(180deg, rgba(255, 255, 255, .82) 0%, rgba(235, 244, 255, .56) 48%, rgba(248, 251, 255, .66) 100%);\n  --lv-glass-highlight: rgba(255, 255, 255, .88);\n  --lv-header-bg: rgba(250, 251, 254, .48);\n  --lv-card-grad: linear-gradient(180deg, rgba(255, 255, 255, .76) 0%, rgba(246, 249, 255, .60) 100%);\n  --lv-msg-bg: rgba(255, 255, 255, .56);\n  --lv-msg-edge: rgba(26, 46, 90, .09);\n  --lv-titlebar-bg: rgba(250, 251, 254, .74);\n  --lv-panel-bg: linear-gradient(154deg, rgba(255, 255, 252, .88) 0%, rgba(247, 250, 255, .79) 46%, rgba(234, 244, 255, .75) 100%);\n  --lv-panel-bg-strong: rgba(248, 251, 255, .95);\n  --lv-panel-edge: rgba(25, 45, 95, .16);\n  --lv-panel-ring: rgba(25, 45, 95, .14);\n  --lv-panel-shadow: 0 34px 80px -22px rgba(28, 45, 90, .34), 0 12px 30px rgba(28, 45, 90, .13), 0 2px 4px rgba(28, 45, 90, .06), inset 0 1px 0 rgba(255, 255, 255, .96), inset 1px 0 0 var(--lv-glass-edge-warm), inset -1px 0 0 var(--lv-glass-edge-cool), inset 0 -1px 0 rgba(97, 157, 255, .24);\n  --lv-hairline: rgba(16, 28, 60, .10);\n  --lv-chip-bg: rgba(255, 255, 255, .55);\n  --lv-chip-glow: rgba(255, 255, 255, .9);\n  --lv-hover: rgba(15, 28, 60, .055);\n  --lv-active: rgba(47, 109, 240, .11);\n  --lv-accent: #2f6df0;\n  --lv-accent-bright: #7c9fff;\n  --lv-track: rgba(20, 36, 76, .13);\n  --lv-fab-bg: rgba(255, 255, 255, .66);\n  --lv-user-bubble: rgba(47, 109, 240, .14);\n  --lv-user-edge: rgba(47, 109, 240, .24);\n  --lv-code-bg: rgba(16, 28, 52, .065);\n  --lv-backdrop: rgba(24, 35, 62, .22);\n  --lv-mark-core: #f5f7fc;\n  --lv-mark-orb: #17233f;\n  --lv-toast-bg: rgba(255, 255, 255, .94);\n  --lv-fallback: radial-gradient(58% 46% at 60% 104%, rgba(170, 200, 248, .95), transparent 68%), radial-gradient(48% 42% at 17% 104%, rgba(174, 222, 224, .9), transparent 68%), #f3f5fa;\n  --lv-breath-color: #3f86ea;\n  --lv-breath-dur: 7.4s;\n  /* Liquid-glass rim, dispersion and pointer sheen (paper light). */\n  --lv-glass-warm: rgba(255, 233, 210, .96);\n  --lv-glass-pearl: rgba(255, 255, 255, .94);\n  --lv-glass-cool: rgba(111, 164, 255, .78);\n  --lv-glass-cyan: rgba(98, 199, 224, .6);\n  --lv-glass-edge-warm: rgba(255, 213, 176, .5);\n  --lv-glass-edge-cool: rgba(107, 168, 255, .48);\n  --lv-glass-sheen: rgba(255, 255, 255, .98);\n  --lv-glass-sheen-halo: rgba(150, 198, 255, .3);\n  --lv-tile-bg: rgba(255, 255, 255, .44);\n  --lv-tile-bg-hover: rgba(255, 255, 255, .7);\n  --lv-tile-bg-active: rgba(255, 255, 255, .82);\n  --lv-tile-gloss: linear-gradient(155deg, rgba(255, 255, 255, .54) 0%, rgba(255, 255, 255, 0) 48%, rgba(218, 236, 255, .24) 100%);\n  --lv-tile-edge: rgba(33, 61, 113, .16);\n}\n\nhtml:has(body[data-ds-dark-theme]) {\n  --lv-page-bg: #070708;\n  --lv-ink: #e7ebf3;\n  --lv-ink-strong: #ffffff;\n  --lv-ink-soft: rgba(226, 233, 247, .78);\n  --lv-ink-muted: rgba(206, 216, 235, .70);\n  --lv-ink-faint: rgba(190, 204, 228, .48);\n  --lv-card-bg: rgba(18, 18, 22, .78);\n  --lv-card-ring: rgba(255, 255, 255, .10);\n  --lv-card-ring-focus: rgba(122, 166, 255, .5);\n  --lv-shadow-card: 0 32px 80px -26px rgba(0, 0, 0, .72), 0 10px 28px rgba(0, 0, 0, .36);\n  --lv-sidebar-bg: linear-gradient(180deg, rgba(55, 61, 84, .50) 0%, rgba(27, 32, 50, .34) 46%, rgba(10, 14, 24, .46) 100%);\n  --lv-glass-highlight: rgba(255, 255, 255, .18);\n  --lv-header-bg: rgba(8, 9, 14, .42);\n  --lv-card-grad: linear-gradient(180deg, rgba(27, 29, 39, .78) 0%, rgba(15, 16, 22, .70) 100%);\n  --lv-msg-bg: rgba(20, 21, 29, .50);\n  --lv-msg-edge: rgba(255, 255, 255, .085);\n  --lv-titlebar-bg: rgba(7, 7, 8, .68);\n  --lv-panel-bg: linear-gradient(154deg, rgba(27, 30, 42, .86) 0%, rgba(16, 18, 28, .77) 46%, rgba(11, 15, 26, .76) 100%);\n  --lv-panel-bg-strong: rgba(18, 21, 32, .95);\n  --lv-panel-edge: rgba(255, 255, 255, .14);\n  --lv-panel-ring: rgba(0, 0, 0, .55);\n  --lv-panel-shadow: 0 38px 96px -18px rgba(0, 0, 0, .78), 0 14px 34px rgba(0, 0, 0, .46), 0 2px 4px rgba(0, 0, 0, .3), inset 0 1px 0 rgba(255, 255, 255, .15), inset 1px 0 0 var(--lv-glass-edge-warm), inset -1px 0 0 var(--lv-glass-edge-cool), inset 0 -1px 0 rgba(102, 177, 255, .2);\n  --lv-hairline: rgba(255, 255, 255, .075);\n  --lv-chip-bg: rgba(255, 255, 255, .055);\n  --lv-chip-glow: rgba(255, 255, 255, .09);\n  --lv-hover: rgba(255, 255, 255, .06);\n  --lv-active: rgba(111, 155, 255, .14);\n  --lv-accent: #4c8df8;\n  --lv-accent-bright: #78a6ff;\n  --lv-track: rgba(255, 255, 255, .11);\n  --lv-fab-bg: rgba(16, 17, 23, .66);\n  --lv-user-bubble: rgba(47, 109, 240, .26);\n  --lv-user-edge: rgba(126, 166, 255, .28);\n  --lv-code-bg: rgba(5, 8, 14, .62);\n  --lv-backdrop: rgba(3, 4, 7, .6);\n  --lv-mark-core: #0a0c11;\n  --lv-mark-orb: #ffffff;\n  --lv-toast-bg: rgba(20, 23, 32, .94);\n  --lv-fallback: radial-gradient(58% 46% at 60% 104%, rgba(28, 82, 150, .85), transparent 68%), radial-gradient(48% 42% at 17% 104%, rgba(41, 96, 102, .8), transparent 68%), #070708;\n  --lv-breath-color: #6aa2ff;\n  /* Liquid-glass rim, dispersion and pointer sheen (deep night). */\n  --lv-glass-warm: rgba(255, 231, 207, .56);\n  --lv-glass-pearl: rgba(228, 240, 255, .28);\n  --lv-glass-cool: rgba(108, 175, 255, .76);\n  --lv-glass-cyan: rgba(104, 214, 232, .5);\n  --lv-glass-edge-warm: rgba(255, 214, 176, .26);\n  --lv-glass-edge-cool: rgba(106, 174, 255, .34);\n  --lv-glass-sheen: rgba(174, 212, 255, .24);\n  --lv-glass-sheen-halo: rgba(82, 148, 255, .11);\n  --lv-tile-bg: rgba(255, 255, 255, .045);\n  --lv-tile-bg-hover: rgba(255, 255, 255, .075);\n  --lv-tile-bg-active: rgba(129, 177, 255, .1);\n  --lv-tile-gloss: linear-gradient(155deg, rgba(255, 255, 255, .085) 0%, rgba(255, 255, 255, 0) 46%, rgba(112, 175, 255, .035) 100%);\n  --lv-tile-edge: rgba(255, 255, 255, .09);\n}\n\n/* --------------------------------------------------------------------------\n   Document / frame / columns\n   -------------------------------------------------------------------------- */\nhtml {\n  background-color: var(--lv-page-bg) !important;\n}\nbody {\n  background: transparent !important;\n}\n#root,\n#root > div {\n  background-color: transparent !important;\n}\n.mP3x-q_frame {\n  background: transparent !important;\n}\n.mP3x-q_frame::before {\n  background: var(--lv-titlebar-bg) !important;\n  -webkit-backdrop-filter: blur(22px) saturate(140%);\n  backdrop-filter: blur(22px) saturate(140%);\n  border-bottom: 1px solid var(--lv-hairline);\n}\n.mP3x-q_centerCol {\n  background: transparent !important;\n  border-radius: 0 !important;\n  border-left: none !important;\n}\n.mP3x-q_sidebarCol {\n  background: transparent !important;\n  border-right: 1px solid var(--lv-hairline) !important;\n}\n.mP3x-q_bottomRow,\n.mP3x-q_rightbarCol {\n  background: transparent !important;\n}\n.mP3x-q_drawerMask {\n  background: var(--lv-backdrop) !important;\n  -webkit-backdrop-filter: blur(5px);\n  backdrop-filter: blur(5px);\n}\n.mP3x-q_handle:hover {\n  background: linear-gradient(180deg, transparent, rgba(110, 160, 255, .22), transparent);\n}\n\n/* --------------------------------------------------------------------------\n   Sidebar\n   -------------------------------------------------------------------------- */\n.wtg9ga_root {\n  background: var(--lv-sidebar-bg) !important;\n  -webkit-backdrop-filter: blur(40px) saturate(175%);\n  backdrop-filter: blur(40px) saturate(175%);\n  box-shadow: inset 1px 1px 0 var(--lv-glass-highlight), inset 1px 0 0 var(--lv-glass-edge-warm), inset -1px 0 0 var(--lv-glass-edge-cool), inset 0 0 0 1px rgba(255, 255, 255, .055), inset 0 -1px 0 rgba(102, 181, 255, .1);\n}\n.wtg9ga_topStrip {\n  background: linear-gradient(180deg, rgba(255, 255, 255, .09), transparent) !important;\n  border-radius: 0 0 16px 16px;\n}\n.wtg9ga_newSession {\n  background: linear-gradient(180deg, #4588fc 0%, #3475f2 48%, #2a66e4 100%) !important;\n  color: #ffffff !important;\n  border-radius: 14px !important;\n  box-shadow: 0 12px 26px -12px rgba(47, 113, 227, .58), inset 0 1px 0 rgba(255, 255, 255, .34), 0 0 0 1px rgba(96, 154, 255, .24) !important;\n  transition: transform .22s cubic-bezier(.16, 1, .3, 1), box-shadow .22s ease, filter .22s ease;\n}\n.wtg9ga_newSession:hover:not(:disabled) {\n  filter: brightness(1.07);\n  transform: translateY(-1px);\n  box-shadow: 0 16px 30px -12px rgba(60, 128, 245, .68), inset 0 1px 0 rgba(255, 255, 255, .42), 0 0 0 1px rgba(130, 176, 255, .36) !important;\n}\n.wtg9ga_newSession * {\n  color: #ffffff !important;\n}\n.wtg9ga_newSessionShortcut {\n  background: rgba(255, 255, 255, .18) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .26), 0 0 0 1px rgba(255, 255, 255, .16) !important;\n}\n.wtg9ga_panelRow {\n  border-radius: 12px !important;\n  transition: background .2s ease, color .2s ease, box-shadow .2s ease;\n}\n.wtg9ga_panelEntryActive .wtg9ga_panelRow {\n  background: var(--lv-active) !important;\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), 0 0 0 1px var(--lv-hairline) !important;\n}\n.wtg9ga_newSessionRow {\n  border-radius: 14px;\n}\n.wtg9ga_footArea {\n  border-top-color: var(--lv-hairline) !important;\n  background: linear-gradient(180deg, transparent, var(--lv-chip-bg));\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow);\n}\n\n/* --------------------------------------------------------------------------\n   Conversation / hero / composer\n   -------------------------------------------------------------------------- */\n.an3WzG_root {\n  background: transparent !important;\n}\n.an3WzG_header {\n  background: var(--lv-header-bg) !important;\n  -webkit-backdrop-filter: blur(28px) saturate(145%);\n  backdrop-filter: blur(28px) saturate(145%);\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), inset 0 -1px 0 var(--lv-hairline);\n  border-bottom-color: var(--lv-hairline) !important;\n}\n.an3WzG_composerSeat,\n.an3WzG_composerStack {\n  background: transparent !important;\n}\n.WOwLGG_headline {\n  color: var(--lv-ink-strong) !important;\n  text-shadow: 0 0 32px rgba(112, 148, 255, .16);\n}\n.WOwLGG_workspace {\n  border-radius: 999px !important;\n  background: var(--lv-chip-bg) !important;\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), 0 0 0 1px var(--lv-hairline) !important;\n  transition: background .2s ease, transform .2s ease;\n}\n.WOwLGG_workspace:hover,\n.WOwLGG_workspace[aria-expanded='true'] {\n  background: var(--lv-hover) !important;\n  transform: translateY(-1px);\n}\n\n.GRgSLq_root {\n  background: transparent !important;\n}\n.GRgSLq_card {\n  background: var(--lv-card-grad) !important;\n  border-radius: 26px !important;\n  -webkit-backdrop-filter: blur(36px) saturate(165%);\n  backdrop-filter: blur(36px) saturate(165%);\n  box-shadow: inset 0 0 0 1px var(--lv-card-ring), inset 0 1px 0 rgba(255, 255, 255, .18), inset 1px 0 0 var(--lv-glass-edge-warm), inset -1px 0 0 var(--lv-glass-edge-cool), 0 0 0 1px rgba(0, 0, 0, .18), var(--lv-shadow-card) !important;\n  transition: box-shadow .28s ease, background-color .35s ease;\n}\n.GRgSLq_card:focus-within {\n  box-shadow: inset 0 0 0 1px var(--lv-card-ring-focus), inset 0 1px 0 rgba(255, 255, 255, .24), inset 1px 0 0 var(--lv-glass-edge-warm), inset -1px 0 0 var(--lv-glass-edge-cool), 0 0 0 4px rgba(47, 109, 240, .12), var(--lv-shadow-card) !important;\n}\n.GRgSLq_notice {\n  background: var(--lv-chip-bg) !important;\n  color: var(--lv-ink-muted) !important;\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), 0 0 0 1px var(--lv-hairline);\n}\n.GRgSLq_add {\n  background: var(--lv-chip-bg) !important;\n  color: var(--lv-ink) !important;\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), 0 0 0 1px var(--lv-hairline) !important;\n  transition: background .2s ease, transform .2s ease;\n}\n.GRgSLq_add:hover:not(:disabled) {\n  background: var(--lv-hover) !important;\n  transform: translateY(-1px);\n}\n.GRgSLq_select {\n  color: var(--lv-ink-soft) !important;\n}\n.GRgSLq_select:hover:not(:disabled) {\n  background: var(--lv-hover) !important;\n  border-radius: 10px;\n}\n.GRgSLq_primary {\n  background: linear-gradient(180deg, #4588fc 0%, #3475f2 48%, #2a66e4 100%) !important;\n  box-shadow: 0 10px 24px -8px rgba(47, 113, 227, .62), inset 0 1px 0 rgba(255, 255, 255, .32), 0 0 0 1px rgba(96, 154, 255, .26) !important;\n  transition: transform .22s cubic-bezier(.16, 1, .3, 1), box-shadow .22s ease, filter .22s ease;\n}\n.GRgSLq_primary:hover:not(:disabled) {\n  background: linear-gradient(180deg, #5596ff 0%, #3f80f8 48%, #3070ee 100%) !important;\n  box-shadow: 0 14px 28px -8px rgba(60, 128, 245, .72), inset 0 1px 0 rgba(255, 255, 255, .4), 0 0 0 1px rgba(130, 176, 255, .4) !important;\n  transform: translateY(-1px);\n}\n.GRgSLq_primary:active:not(:disabled) {\n  transform: scale(.95);\n}\n\n/* --------------------------------------------------------------------------\n   Chat surface\n   -------------------------------------------------------------------------- */\n.V4vHZW_root,\n.V4vHZW_scroll,\n.xMeOpW_root {\n  background: transparent !important;\n}\n._0b_jRq_bubble {\n  background: var(--lv-user-bubble) !important;\n  -webkit-backdrop-filter: blur(24px) saturate(160%);\n  backdrop-filter: blur(24px) saturate(160%);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .15), inset 1px 0 0 var(--lv-glass-edge-warm), inset -1px 0 0 var(--lv-glass-edge-cool), 0 0 0 1px var(--lv-user-edge), 0 18px 40px -26px rgba(0, 0, 0, .5) !important;\n  border-radius: 16px 16px 5px 16px !important;\n}\n.xMeOpW_root {\n  padding: 14px 16px 10px;\n  border-radius: 20px;\n  background: var(--lv-msg-bg);\n  -webkit-backdrop-filter: blur(26px) saturate(160%);\n  backdrop-filter: blur(26px) saturate(160%);\n  box-shadow: inset 0 0 0 1px var(--lv-msg-edge), inset 0 1px 0 var(--lv-chip-glow), inset 1px 0 0 var(--lv-glass-edge-warm), inset -1px 0 0 var(--lv-glass-edge-cool), 0 20px 46px -32px rgba(0, 0, 0, .55);\n}\n.xMeOpW_root .xMeOpW_actions {\n  margin-top: 10px;\n}\n.AhNOcG_card {\n  background: var(--lv-code-bg) !important;\n  box-shadow: inset 0 0 0 1px var(--lv-hairline) !important;\n  border-radius: 14px !important;\n}\n.GRA1Wq_markdown a {\n  color: #6ea0ff;\n}\nhtml:not(:has(body[data-ds-dark-theme])) .GRA1Wq_markdown a {\n  color: #2f6df0;\n}\n\n/* --------------------------------------------------------------------------\n   Menus, dialogs, settings, toasts — glass finishes\n   -------------------------------------------------------------------------- */\n._4xPJAW_material {\n  background: var(--lv-panel-bg) !important;\n  -webkit-backdrop-filter: blur(30px) saturate(170%) !important;\n  backdrop-filter: blur(30px) saturate(170%) !important;\n  box-shadow: inset 0 0 0 1px var(--lv-panel-edge), var(--lv-panel-shadow) !important;\n  border-radius: 18px !important;\n}\n._4xPJAW_surface,\n._4xPJAW_backing {\n  border-radius: 18px !important;\n}\n.i9XceG_item {\n  border-radius: 11px !important;\n}\n.YND1Ca_mask::after {\n  background: var(--lv-backdrop) !important;\n}\n.YND1Ca_dialog {\n  background: var(--lv-panel-bg) !important;\n  -webkit-backdrop-filter: blur(32px) saturate(165%);\n  backdrop-filter: blur(32px) saturate(165%);\n  box-shadow: inset 0 0 0 1px var(--lv-panel-edge), var(--lv-panel-shadow) !important;\n  border-radius: 24px !important;\n}\n.AnXs9G_panel {\n  background: var(--lv-panel-bg) !important;\n  -webkit-backdrop-filter: blur(30px) saturate(165%);\n  backdrop-filter: blur(30px) saturate(165%);\n  box-shadow: inset 0 0 0 1px var(--lv-panel-edge), var(--lv-panel-shadow) !important;\n}\n.AnXs9G_mask {\n  background: var(--lv-backdrop) !important;\n}\n.IeL-4W_toast {\n  border-radius: 999px !important;\n  background: var(--lv-toast-bg) !important;\n  color: var(--lv-ink-strong) !important;\n  box-shadow: inset 0 0 0 1px var(--lv-hairline), var(--lv-panel-shadow) !important;\n  -webkit-backdrop-filter: blur(24px) saturate(140%);\n  backdrop-filter: blur(24px) saturate(140%);\n}\n\n/* --------------------------------------------------------------------------\n   The plugin portal: backdrop, floating pill, tuner panel, toast\n   -------------------------------------------------------------------------- */\n.lv-layer,\n.lv-layer * {\n  box-sizing: border-box;\n}\n.lv-layer {\n  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif);\n  color: var(--lv-ink);\n  -webkit-font-smoothing: antialiased;\n}\n.lv-layer[data-lv-energy=\"idle\"] { --lv-breath-dur: 7.4s; --lv-breath-color: #5f9dff; }\n.lv-layer[data-lv-energy=\"thinking\"] { --lv-breath-dur: 6.2s; --lv-breath-color: #8b8cff; }\n.lv-layer[data-lv-energy=\"generating\"] { --lv-breath-dur: 5.2s; --lv-breath-color: #7fb9ff; }\nhtml:not(:has(body[data-ds-dark-theme])) .lv-layer[data-lv-energy=\"thinking\"] { --lv-breath-color: #6a6fe8; }\nhtml:not(:has(body[data-ds-dark-theme])) .lv-layer[data-lv-energy=\"generating\"] { --lv-breath-color: #3f8ee8; }\n\n.lv-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: -1;\n  overflow: hidden;\n  pointer-events: none;\n  background: var(--lv-page-bg);\n}\n.lv-canvas {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  display: block;\n}\n.lv-fallback {\n  display: none;\n  position: absolute;\n  inset: 0;\n  background: var(--lv-fallback);\n}\n.lv-fallback::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  background-image: radial-gradient(circle, rgba(132, 172, 232, .42) 1.1px, transparent 1.4px);\n  background-size: 11px 11px;\n  -webkit-mask-image: radial-gradient(ellipse 30% 48% at 72% 97%, #000 0%, rgba(0, 0, 0, .45) 46%, transparent 76%);\n  mask-image: radial-gradient(ellipse 30% 48% at 72% 97%, #000 0%, rgba(0, 0, 0, .45) 46%, transparent 76%);\n}\nhtml:not(:has(body[data-ds-dark-theme])) .lv-fallback::after {\n  background-image: radial-gradient(circle, rgba(70, 110, 175, .3) 1.1px, transparent 1.4px);\n}\n.lv-backdrop.is-fallback .lv-canvas { display: none; }\n.lv-backdrop.is-fallback .lv-fallback { display: block; }\n\n.lv-fab {\n  position: fixed;\n  right: 18px;\n  bottom: 18px;\n  z-index: 2400;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  height: 36px;\n  padding: 0 13px 0 10px;\n  border: 0;\n  border-radius: 999px;\n  cursor: pointer;\n  color: var(--lv-ink-soft);\n  font-weight: 600;\n  font-size: 10px;\n  line-height: 1;\n  font-family: inherit;\n  letter-spacing: .16em;\n  background: var(--lv-fab-bg);\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), inset 1px 0 0 var(--lv-glass-edge-warm), inset -1px 0 0 var(--lv-glass-edge-cool), 0 0 0 1px var(--lv-hairline), 0 14px 34px -14px rgba(0, 0, 0, .55);\n  -webkit-backdrop-filter: blur(24px) saturate(165%);\n  backdrop-filter: blur(24px) saturate(165%);\n  transition: transform .24s cubic-bezier(.16, 1, .3, 1), box-shadow .24s ease, color .24s ease, background .24s ease;\n}\n.lv-fab:hover {\n  color: var(--lv-ink-strong);\n  background: var(--lv-panel-bg);\n  transform: translateY(-1.5px);\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), inset 1px 0 0 var(--lv-glass-edge-warm), inset -1px 0 0 var(--lv-glass-edge-cool), 0 0 0 1px var(--lv-panel-edge), 0 18px 40px -14px rgba(0, 0, 0, .6);\n}\n.lv-fab:active { transform: scale(.96); }\n.lv-fab:focus-visible,\n.lv-panel button:focus-visible {\n  outline: 2px solid var(--lv-accent-bright);\n  outline-offset: 2px;\n}\n.lv-fab.is-open {\n  color: var(--lv-ink-strong);\n  background: var(--lv-panel-bg);\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), inset 1px 0 0 var(--lv-glass-edge-warm), inset -1px 0 0 var(--lv-glass-edge-cool), 0 0 0 1px var(--lv-panel-edge), 0 16px 36px -14px rgba(0, 0, 0, .55);\n}\n.lv-fab-dot {\n  width: 5px;\n  height: 5px;\n  flex: none;\n  border-radius: 50%;\n  background: var(--lv-breath-color);\n  box-shadow: 0 0 10px var(--lv-breath-color);\n  animation: lvBreathe var(--lv-breath-dur) ease-in-out infinite;\n}\n.lv-fab-mark {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 15px;\n  height: 15px;\n  margin-right: -1px;\n}\n.lv-fab-label { display: inline-block; white-space: nowrap; }\n.lv-layer[data-lv-motion=\"off\"] .lv-fab-dot { animation-play-state: paused; }\n\n.lv-panel {\n  --lv-sheen-x: 78%;\n  --lv-sheen-y: 8%;\n  position: fixed;\n  right: 16px;\n  bottom: 64px;\n  z-index: 2401;\n  width: 344px;\n  max-height: calc(100dvh - 86px);\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  isolation: isolate;\n  border-radius: 24px;\n  text-align: left;\n  background: var(--lv-panel-bg);\n  color: var(--lv-ink);\n  box-shadow: inset 0 0 0 1px var(--lv-panel-edge), var(--lv-panel-shadow);\n  -webkit-backdrop-filter: blur(30px) saturate(175%);\n  backdrop-filter: blur(30px) saturate(175%);\n  animation: lvPanelIn .34s cubic-bezier(.16, 1, .3, 1) both;\n}\n.lv-panel::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  border-radius: inherit;\n  pointer-events: none;\n  background: radial-gradient(280px circle at var(--lv-sheen-x) var(--lv-sheen-y), var(--lv-glass-sheen) 0%, var(--lv-glass-sheen-halo) 34%, transparent 72%);\n  opacity: 0;\n  transition: opacity .32s ease;\n}\n.lv-panel[data-lv-sheen=\"on\"]::after { opacity: 1; }\n/* A masked gradient border gives the glass a warm specular rim that cools and splits toward the opposite edge. */\n.lv-panel::before,\n.lv-theme-tile::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  z-index: 3;\n  box-sizing: border-box;\n  padding: 1px;\n  border-radius: inherit;\n  pointer-events: none;\n  background: linear-gradient(138deg, var(--lv-glass-warm) 0%, var(--lv-glass-pearl) 14%, transparent 34%, transparent 62%, var(--lv-glass-cool) 82%, var(--lv-glass-cyan) 100%);\n  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\n  -webkit-mask-composite: xor;\n  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\n  mask-composite: exclude;\n}\n.lv-head {\n  flex: none;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 14px 10px 12px 14px;\n  border-bottom: 1px solid var(--lv-hairline);\n}\n.lv-title-wrap { display: flex; align-items: center; gap: 10px; min-width: 0; }\n.lv-badge {\n  width: 36px;\n  height: 36px;\n  flex: none;\n  display: grid;\n  place-items: center;\n  border-radius: 12px;\n  background: var(--lv-chip-bg);\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), 0 0 0 1px var(--lv-hairline);\n}\n.lv-badge svg { width: 22px; height: 22px; display: block; }\n.lv-title { margin: 0; font-size: 15px; line-height: 1.25; font-weight: 650; letter-spacing: -.005em; color: var(--lv-ink-strong); }\n.lv-sub { margin: 3px 0 0; font-size: 10px; line-height: 1.25; font-weight: 500; letter-spacing: .10em; color: var(--lv-ink-muted); }\n.lv-icon-btn {\n  position: relative;\n  width: 30px;\n  height: 30px;\n  flex: none;\n  display: grid;\n  place-items: center;\n  border: 0;\n  border-radius: 10px;\n  cursor: pointer;\n  color: var(--lv-ink-soft);\n  background: var(--lv-chip-bg);\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), 0 0 0 1px var(--lv-hairline);\n  transition: background .2s ease, color .2s ease, transform .2s ease;\n}\n.lv-icon-btn::after { content: \"\"; position: absolute; inset: -4px; border-radius: 14px; }\n.lv-icon-btn:hover { color: var(--lv-ink-strong); background: var(--lv-hover); transform: translateY(-1px); }\n.lv-icon-btn svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }\n\n.lv-scroll {\n  flex: 1 1 auto;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  display: flex;\n  flex-direction: column;\n  gap: 11px;\n  padding: 11px 14px 5px;\n  scrollbar-width: thin;\n  scrollbar-color: var(--lv-track) transparent;\n}\n.lv-scroll::-webkit-scrollbar { width: 5px; }\n.lv-scroll::-webkit-scrollbar-thumb { background: var(--lv-track); border-radius: 999px; }\n.lv-section { display: flex; flex-direction: column; gap: 7px; }\n.lv-section-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.lv-kicker { font-size: 12px; font-weight: 620; letter-spacing: .02em; color: var(--lv-ink-soft); }\n.lv-hint { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; line-height: 1.4; color: var(--lv-ink-muted); text-align: right; }\n\n.lv-theme-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }\n.lv-theme-tile {\n  --lv-sheen-x: 50%;\n  --lv-sheen-y: 0%;\n  position: relative;\n  isolation: isolate;\n  display: flex;\n  flex-direction: column;\n  padding: 7px 7px 8px;\n  border: 0;\n  border-radius: 15px;\n  cursor: pointer;\n  text-align: left;\n  background-color: var(--lv-tile-bg);\n  background-image: var(--lv-tile-gloss);\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), inset 1px 0 0 var(--lv-glass-edge-warm), inset -1px 0 0 var(--lv-glass-edge-cool), inset 0 -1px 0 rgba(102, 177, 255, .12), 0 0 0 1px var(--lv-tile-edge);\n  transition: transform .22s cubic-bezier(.16, 1, .3, 1), background-color .22s ease, box-shadow .22s ease;\n}\n.lv-theme-tile:hover { transform: translateY(-1.5px); background-color: var(--lv-tile-bg-hover); }\n.lv-theme-tile.is-active {\n  background-color: var(--lv-tile-bg-active);\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), inset 1px 0 0 var(--lv-glass-edge-warm), inset -1px 0 0 var(--lv-glass-edge-cool), 0 0 0 1.5px var(--lv-accent-bright), 0 10px 24px -14px rgba(47, 109, 240, .6), 0 0 22px -10px rgba(86, 151, 255, .42);\n}\n.lv-theme-tile::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  border-radius: inherit;\n  pointer-events: none;\n  background: radial-gradient(128px circle at var(--lv-sheen-x) var(--lv-sheen-y), var(--lv-glass-sheen) 0%, var(--lv-glass-sheen-halo) 42%, transparent 76%);\n  opacity: 0;\n  transition: opacity .26s ease;\n}\n.lv-theme-tile[data-lv-sheen=\"on\"]::after { opacity: 1; }\n.lv-theme-tile::before { opacity: .72; transition: opacity .24s ease; }\n.lv-theme-tile:hover::before,\n.lv-theme-tile.is-active::before { opacity: 1; }\n.lv-theme-tile:active { transform: translateY(-.5px) scale(.992); }\n.lv-preview {\n  position: relative;\n  display: block;\n  width: 100%;\n  height: 46px;\n  flex: none;\n  overflow: hidden;\n  border-radius: 10px;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .07), 0 2px 8px rgba(0, 0, 0, .25);\n}\n.lv-preview::before { content: \"\"; position: absolute; inset: 0; }\n.lv-preview--dark::before {\n  background:\n    radial-gradient(58% 72% at 78% 102%, rgba(58, 118, 220, .85), transparent 66%),\n    radial-gradient(52% 74% at 12% 106%, rgba(52, 122, 128, .72), transparent 68%),\n    linear-gradient(180deg, #070708 0%, #070708 45%, #0d192b 76%, #15345a 100%);\n}\n.lv-preview--light::before {\n  background:\n    radial-gradient(58% 72% at 78% 102%, rgba(156, 188, 250, .85), transparent 66%),\n    radial-gradient(52% 74% at 12% 106%, rgba(152, 218, 222, .8), transparent 68%),\n    linear-gradient(180deg, #f8fafd 0%, #f8fafd 45%, #e9f0fb 76%, #dce8f8 100%);\n}\n.lv-preview::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  background-image: radial-gradient(circle, rgba(150, 185, 240, .62) 1px, transparent 1.25px);\n  background-size: 6px 6px;\n  -webkit-mask-image: radial-gradient(ellipse 44% 72% at 80% 102%, #000 0%, rgba(0, 0, 0, .5) 45%, transparent 76%);\n  mask-image: radial-gradient(ellipse 44% 72% at 80% 102%, #000 0%, rgba(0, 0, 0, .5) 45%, transparent 76%);\n}\n.lv-preview--light::after { background-image: radial-gradient(circle, rgba(76, 114, 178, .48) 1px, transparent 1.25px); }\n.lv-theme-meta { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 6px 2px 0; }\n.lv-theme-name { font-size: 11px; font-weight: 600; color: var(--lv-ink-soft); white-space: nowrap; }\n.lv-theme-en { font-size: 9px; font-weight: 600; letter-spacing: .11em; color: var(--lv-ink-muted); }\n.lv-theme-tile.is-active .lv-theme-name { color: var(--lv-ink-strong); }\n.lv-theme-tile.is-active .lv-theme-en { color: var(--lv-ink-muted); }\n.lv-check {\n  position: absolute;\n  z-index: 2;\n  top: 11px;\n  right: 11px;\n  width: 17px;\n  height: 17px;\n  display: grid;\n  place-items: center;\n  border-radius: 50%;\n  color: #ffffff;\n  background: linear-gradient(135deg, #5f9bff, #2f6df0);\n  box-shadow: 0 2px 8px rgba(0, 0, 0, .4), inset 0 1px 0 rgba(255, 255, 255, .35);\n  opacity: 0;\n  transform: scale(.5);\n  transition: opacity .22s ease, transform .26s cubic-bezier(.16, 1, .3, 1);\n}\n.lv-check svg { width: 10px; height: 10px; fill: none; stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }\n.lv-theme-tile.is-active .lv-check { opacity: 1; transform: scale(1); }\n\n.lv-pills { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }\n.lv-pill {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  height: 32px;\n  padding: 0 4px;\n  border: 0;\n  border-radius: 10px;\n  cursor: pointer;\n  white-space: nowrap;\n  font-size: 10.5px;\n  font-weight: 540;\n  color: var(--lv-ink-muted);\n  background: var(--lv-chip-bg);\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), 0 0 0 1px var(--lv-hairline);\n  transition: color .2s ease, background .2s ease, box-shadow .2s ease, transform .2s cubic-bezier(.16, 1, .3, 1);\n}\n.lv-pill i { width: 5px; height: 5px; flex: none; border-radius: 50%; opacity: .85; }\n.lv-pill[data-energy=\"idle\"] i { background: #4ea3ff; }\n.lv-pill[data-energy=\"thinking\"] i { background: #8f86ff; }\n.lv-pill[data-energy=\"generating\"] i { background: #ff7d9f; }\n.lv-pill:hover { color: var(--lv-ink-soft); background: var(--lv-hover); transform: translateY(-1px); }\n.lv-pill.is-active {\n  color: var(--lv-ink-strong);\n  background: var(--lv-active);\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), 0 0 0 1px var(--lv-accent), 0 4px 12px -6px rgba(0, 0, 0, .4);\n}\n.lv-toggle-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 9px 12px 9px 13px;\n  border-radius: 13px;\n  cursor: pointer;\n  -webkit-tap-highlight-color: transparent;\n  transition: background .2s ease, box-shadow .2s ease;\n  background: var(--lv-chip-bg);\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), 0 0 0 1px var(--lv-hairline);\n}\n.lv-toggle-row:hover { background: var(--lv-hover); }\n.lv-toggle-row:focus-visible { outline: 2px solid var(--lv-accent-bright); outline-offset: 2px; }\n.lv-toggle-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; }\n.lv-control-label { font-size: 12px; font-weight: 620; color: var(--lv-ink-strong); }\n.lv-control-desc { font-size: 10px; line-height: 1.45; color: var(--lv-ink-muted); }\n.lv-switch {\n  position: relative;\n  display: inline-block;\n  width: 42px;\n  height: 25px;\n  flex: none;\n  border: 0;\n  border-radius: 999px;\n  cursor: pointer;\n  background: var(--lv-track);\n  box-shadow: inset 0 1px 3px rgba(0, 0, 0, .3), 0 0 0 1px var(--lv-hairline);\n  transition: background .28s ease, box-shadow .28s ease;\n}\n.lv-switch.is-on {\n  background: linear-gradient(90deg, #2f6df0, #79a4ff);\n  box-shadow: inset 0 1px 2px rgba(0, 0, 0, .28), 0 0 0 1px rgba(120, 166, 255, .35), 0 4px 14px -4px rgba(47, 109, 240, .55);\n}\n.lv-switch-knob {\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  width: 19px;\n  height: 19px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 35% 30%, #ffffff, #e8edf7 62%, #cfd8e8);\n  box-shadow: 0 2px 5px rgba(0, 0, 0, .35), inset 0 1px 0 #ffffff;\n  transition: transform .3s cubic-bezier(.16, 1, .3, 1);\n}\n.lv-switch.is-on .lv-switch-knob { transform: translateX(17px); }\n\n.lv-slider-row { display: flex; flex-direction: column; gap: 4px; }\n.lv-slider-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.lv-slider-top label { font-size: 12px; font-weight: 560; letter-spacing: .01em; color: var(--lv-ink-soft); cursor: pointer; }\n.lv-slider-top output {\n  min-width: 56px;\n  height: 24px;\n  padding: 0 8px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 8px;\n  font: 600 11px/1 ui-monospace, \"SFMono-Regular\", \"Cascadia Mono\", Consolas, monospace;\n  color: var(--lv-ink-strong);\n  background: var(--lv-chip-bg);\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), 0 0 0 1px var(--lv-hairline);\n  font-variant-numeric: tabular-nums;\n}\n.lv-range {\n  -webkit-appearance: none;\n  appearance: none;\n  width: 100%;\n  height: 24px;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  cursor: pointer;\n  touch-action: pan-y;\n}\n.lv-range::-webkit-slider-runnable-track {\n  height: 6px;\n  border-radius: 999px;\n  background: linear-gradient(90deg, #2f6df0 0%, #78a6ff var(--lv-fill, 50%), var(--lv-track) var(--lv-fill, 50%), var(--lv-track) 100%);\n  box-shadow: inset 0 1px 1px rgba(0, 0, 0, .28), 0 0 0 1px rgba(255, 255, 255, .025);\n}\n.lv-range::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: 17px;\n  height: 17px;\n  margin-top: -6px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 36% 30%, #ffffff, #eef2fa 58%, #d5deec);\n  box-shadow: 0 0 0 1px rgba(0, 0, 0, .34), 0 3px 8px rgba(0, 0, 0, .38), 0 0 0 0 rgba(90, 140, 255, 0);\n  transition: box-shadow .2s ease, transform .2s ease;\n}\n.lv-range:hover::-webkit-slider-thumb { box-shadow: 0 0 0 1px rgba(0, 0, 0, .34), 0 3px 8px rgba(0, 0, 0, .38), 0 0 0 5px rgba(95, 145, 255, .16); }\n.lv-range:active::-webkit-slider-thumb { transform: scale(1.08); }\n.lv-range:focus-visible { outline: none; }\n.lv-range:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 2px var(--lv-accent-bright), 0 3px 10px rgba(0, 0, 0, .4); }\n.lv-range::-moz-range-track { height: 6px; border-radius: 999px; background: var(--lv-track); }\n.lv-range::-moz-range-progress { height: 6px; border-radius: 999px; background: linear-gradient(90deg, #2f6df0, #78a6ff); }\n.lv-range::-moz-range-thumb { width: 17px; height: 17px; border: 0; border-radius: 50%; background: radial-gradient(circle at 36% 30%, #ffffff, #eef2fa 58%, #d5deec); box-shadow: 0 0 0 1px rgba(0, 0, 0, .34), 0 3px 8px rgba(0, 0, 0, .38); }\n.lv-scale { display: flex; align-items: center; justify-content: space-between; font-size: 10px; line-height: 1.35; letter-spacing: .02em; color: var(--lv-ink-muted); }\n\n.lv-note {\n  padding: 8px 10px;\n  border-radius: 10px;\n  font-size: 10px;\n  line-height: 1.55;\n  color: var(--lv-ink-muted);\n  background: var(--lv-chip-bg);\n  box-shadow: inset 0 0 0 1px var(--lv-hairline);\n}\n.lv-foot {\n  flex: none;\n  display: grid;\n  grid-template-columns: 1fr 1.2fr;\n  gap: 8px;\n  padding: 10px 14px 6px;\n}\n.lv-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 36px;\n  padding: 0 10px;\n  border: 0;\n  border-radius: 12px;\n  cursor: pointer;\n  font-size: 11.5px;\n  font-weight: 580;\n  color: var(--lv-ink-soft);\n  background: var(--lv-chip-bg);\n  box-shadow: inset 0 1px 0 var(--lv-chip-glow), 0 0 0 1px var(--lv-hairline);\n  transition: color .2s ease, background .2s ease, transform .2s ease, box-shadow .2s ease, filter .2s ease;\n}\n.lv-btn:hover { color: var(--lv-ink-strong); background: var(--lv-hover); transform: translateY(-1px); }\n.lv-btn:active { transform: scale(.98); }\n.lv-btn svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; flex: none; }\n.lv-btn--primary {\n  color: #ffffff;\n  background: linear-gradient(180deg, #4588fc 0%, #3475f2 48%, #2a66e4 100%);\n  box-shadow: 0 12px 26px -12px rgba(47, 113, 227, .62), inset 0 1px 0 rgba(255, 255, 255, .3), 0 0 0 1px rgba(96, 154, 255, .24);\n}\n.lv-btn--primary:hover { color: #ffffff; background: linear-gradient(180deg, #5596ff 0%, #3f80f8 48%, #3070ee 100%); filter: brightness(1.03); box-shadow: 0 16px 30px -12px rgba(60, 128, 245, .72), inset 0 1px 0 rgba(255, 255, 255, .38), 0 0 0 1px rgba(130, 176, 255, .38); }\n.lv-shortcuts {\n  flex: none;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 10px 5px;\n  font-size: 10px;\n  line-height: 1.4;\n  letter-spacing: .02em;\n  color: var(--lv-ink-muted);\n  text-align: center;\n  white-space: nowrap;\n}\n.lv-signature {\n  flex: none;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 0 10px 9px;\n  font-size: 9px;\n  line-height: 1.25;\n  font-weight: 500;\n  letter-spacing: .11em;\n  color: var(--lv-ink-muted);\n  text-align: center;\n  white-space: nowrap;\n}\n.lv-signature i { width: 4px; height: 4px; flex: none; border-radius: 50%; background: var(--lv-breath-color); box-shadow: 0 0 8px var(--lv-breath-color); }\n.lv-layer[data-lv-motion=\"off\"] .lv-signature i { opacity: .5; box-shadow: none; }\n\n.lv-toast {\n  position: fixed;\n  left: 50%;\n  bottom: 24px;\n  z-index: 2402;\n  max-width: calc(100vw - 32px);\n  padding: 8px 15px;\n  border-radius: 16px;\n  text-align: center;\n  font-size: 12px;\n  font-weight: 520;\n  line-height: 1.4;\n  color: var(--lv-ink-strong);\n  background: var(--lv-panel-bg-strong);\n  box-shadow: inset 0 0 0 1px var(--lv-panel-edge), var(--lv-panel-shadow);\n  -webkit-backdrop-filter: blur(24px) saturate(160%);\n  backdrop-filter: blur(24px) saturate(160%);\n  opacity: 0;\n  pointer-events: none;\n  transform: translate(-50%, 10px) scale(.97);\n  transition: opacity .28s ease, transform .32s cubic-bezier(.16, 1, .3, 1);\n  white-space: normal;\n  overflow-wrap: anywhere;\n}\n.lv-toast.is-show { opacity: 1; transform: translate(-50%, 0) scale(1); }\n\n@keyframes lvBreathe {\n  0%, 100% { transform: scale(.72); opacity: .5; }\n  50% { transform: scale(1.28); opacity: 1; }\n}\n@keyframes lvPanelIn {\n  from { opacity: 0; transform: translateY(10px) scale(.975); }\n  to { opacity: 1; transform: none; }\n}\n\n@media (max-width: 560px) {\n  .lv-panel {\n    left: 8px;\n    right: 8px;\n    bottom: 58px;\n    width: auto;\n    max-height: calc(100dvh - 74px);\n    border-radius: 22px;\n  }\n  .lv-fab { right: 10px; bottom: 12px; }\n  .lv-toast { bottom: 18px; }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .lv-fab, .lv-panel, .lv-theme-tile, .lv-theme-tile::before, .lv-theme-tile::after, .lv-panel::after, .lv-pill, .lv-switch-knob, .lv-btn { transition-duration: .01ms !important; }\n  .lv-panel { animation-duration: .01ms !important; }\n  .lv-fab-dot { animation-duration: calc(var(--lv-breath-dur) * 2.4) !important; }\n}\n";

    /* ======================================================================
       Locale dictionaries (routed through ctx.locale)
       ====================================================================== */
    var ZH = {
      panelTitle: '主题配置',
      panelSub: 'LEVITATE · 深空呼吸',
      panelAria: 'LEVITATE 主题配置面板',
      close: '关闭 LEVITATE 主题面板',
      fabTitle: '打开 LEVITATE 主题面板（C）',
      themeKicker: '主题',
      themeHint: '双生外观',
      deepNight: '深空极夜',
      paperLight: '雾白微光',
      rhythmKicker: '呼吸节律',
      rhythmHint: '手动切换',
      idle: '空闲呼吸',
      thinking: '思考涌动',
      generating: '生成湍流',
      idleHint: '极慢呼吸，约 7.4 秒一轮',
      thinkingHint: '节律略快，辉光与点阵轻抬',
      generatingHint: '呼吸更明显，点阵与辉光一同起伏',
      motionLabel: '动态呼吸',
      motionDesc: '关闭后定格当前画面，保留主题与交互反馈',
      paramsKicker: '渐变与点阵',
      paramsHint: 'LIVE PARAMETERS',
      speedLabel: '呼吸速度',
      speedMin: '0.4× 静',
      speedMax: '2.0× 疾',
      glowLabel: '辉光范围',
      glowMin: '60% 收拢',
      glowMax: '150% 延展',
      intensityLabel: '蓝调浓度',
      intensityMin: '50% 克制',
      intensityMax: '140% 深邃',
      dotsLabel: '点阵显隐',
      dotsMin: '0% 隐藏',
      dotsMax: '150% 明显',
      reset: '恢复默认参数',
      copy: '复制 JSON',
      shortcutsHint: 'C 开合 · T 换肤 · 1–3 节律 · Esc 关闭',
      signature: 'LEVITATE · DEEP SPACE BREATHING ENGINE',
      toastCopied: '已复制配置 JSON',
      toastCopyFail: '复制失败，请手动复制配置',
      toastReset: '已恢复默认参数',
      toastThemeLight: '已切换为雾白微光',
      toastThemeDark: '已切换为深空极夜',
      toastMotionOff: '已定格当前画面',
      toastMotionOn: '动态呼吸已开启',
      rhythmToast: '节律预览',
      themeFailed: '切换主题失败：'
    };
    var EN = {
      panelTitle: 'Theme tuner',
      panelSub: 'LEVITATE · DEEP SPACE BREATHING',
      panelAria: 'LEVITATE theme tuner panel',
      close: 'Close LEVITATE theme panel',
      fabTitle: 'Open LEVITATE theme tuner (C)',
      themeKicker: 'Theme',
      themeHint: 'Twin appearances',
      deepNight: 'Deep Night',
      paperLight: 'Paper Light',
      rhythmKicker: 'Breathing rhythm',
      rhythmHint: 'Preview',
      idle: 'Idle breath',
      thinking: 'Thinking',
      generating: 'Generating',
      idleHint: 'Very slow breath, about a 7.4 s cycle',
      thinkingHint: 'Slightly faster, glow and dots lift gently',
      generatingHint: 'Strongest breath, dots and glow rise together',
      motionLabel: 'Dynamic breathing',
      motionDesc: 'Freeze the current frame; theme and feedback stay live',
      paramsKicker: 'Gradient & halftone',
      paramsHint: 'LIVE PARAMETERS',
      speedLabel: 'Breathing speed',
      speedMin: '0.4× calm',
      speedMax: '2.0× brisk',
      glowLabel: 'Glow reach',
      glowMin: '60% close',
      glowMax: '150% wide',
      intensityLabel: 'Blue depth',
      intensityMin: '50% subtle',
      intensityMax: '140% deep',
      dotsLabel: 'Halftone dots',
      dotsMin: '0% hidden',
      dotsMax: '150% bold',
      reset: 'Reset params',
      copy: 'Copy JSON',
      shortcutsHint: 'C panel · T theme · 1–3 rhythm · Esc close',
      signature: 'LEVITATE · DEEP SPACE BREATHING ENGINE',
      toastCopied: 'Configuration JSON copied',
      toastCopyFail: 'Copy failed — select the values manually',
      toastReset: 'Defaults restored',
      toastThemeLight: 'Switched to Paper Light',
      toastThemeDark: 'Switched to Deep Night',
      toastMotionOff: 'Current frame frozen',
      toastMotionOn: 'Dynamic breathing resumed',
      rhythmToast: 'Rhythm preview',
      themeFailed: 'Could not switch theme: '
    };

    /* ======================================================================
       Config
       ====================================================================== */
    var STORAGE_KEY = 'dsh-theme-levitate:config:v1';
    var DEFAULT_CONFIG = { motion: true, speed: 1, glow: 1, intensity: 1, dots: 1, energy: 'idle' };
    var LIMITS = { speed: [0.4, 2.0], glow: [0.6, 1.5], intensity: [0.5, 1.4], dots: [0.0, 1.5] };
    var RHYTHMS = ['idle', 'thinking', 'generating'];
    var SLIDERS = [
      { key: 'speed', min: 0.4, max: 2.0, step: 0.05, label: 'speedLabel', scaleMin: 'speedMin', scaleMax: 'speedMax' },
      { key: 'glow', min: 0.6, max: 1.5, step: 0.05, label: 'glowLabel', scaleMin: 'glowMin', scaleMax: 'glowMax' },
      { key: 'intensity', min: 0.5, max: 1.4, step: 0.05, label: 'intensityLabel', scaleMin: 'intensityMin', scaleMax: 'intensityMax' },
      { key: 'dots', min: 0, max: 1.5, step: 0.05, label: 'dotsLabel', scaleMin: 'dotsMin', scaleMax: 'dotsMax' }
    ];

    function clampNum(value, min, max) { return Math.min(max, Math.max(min, value)); }
    function sanitizeConfig(raw) {
      var cfg = { motion: true, speed: 1, glow: 1, intensity: 1, dots: 1, energy: 'idle' };
      if (raw && typeof raw === 'object') {
        if (typeof raw.motion === 'boolean') cfg.motion = raw.motion;
        for (var i = 0; i < SLIDERS.length; i++) {
          var key = SLIDERS[i].key;
          var n = Number(raw[key]);
          if (isFinite(n)) cfg[key] = clampNum(n, LIMITS[key][0], LIMITS[key][1]);
        }
        if (RHYTHMS.indexOf(raw.energy) !== -1) cfg.energy = raw.energy;
      }
      return cfg;
    }
    function loadConfig() {
      try {
        var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        return sanitizeConfig(raw);
      } catch (err) { return sanitizeConfig(null); }
    }
    function saveConfig(cfg) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg)); } catch (err) { /* storage may be unavailable */ }
    }
    function formatValue(key, value) {
      return key === 'speed' ? value.toFixed(2) + '×' : Math.round(value * 100) + '%';
    }
    function fillPercent(def, value) {
      return (clampNum((value - def.min) / (def.max - def.min), 0, 1) * 100).toFixed(1) + '%';
    }
    function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
      }
      return Promise.resolve(legacyCopy(text));
    }
    function legacyCopy(text) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', 'readonly');
        ta.style.position = 'fixed'; ta.style.left = '-9999px'; ta.style.top = '0';
        document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, ta.value.length);
        var ok = document.execCommand('copy'); document.body.removeChild(ta); return ok;
      } catch (err) { return false; }
    }

    /* ======================================================================
       DSH alias-token layer (deep night / paper light)
       ====================================================================== */
    var TOKENS = {
      '--dsw-alias-bg-base': { light: 'rgba(244,247,251,.58)', dark: 'rgba(9,11,16,.58)' },
      '--dsw-alias-bg-layer-1': { light: 'rgba(255,255,255,.70)', dark: 'rgba(18,18,22,.72)' },
      '--dsw-alias-bg-layer-2': { light: 'rgba(255,255,255,.78)', dark: 'rgba(20,21,27,.84)' },
      '--dsw-alias-bg-layer-3': { light: 'rgba(250,251,254,.86)', dark: 'rgba(24,26,33,.88)' },
      '--dsw-alias-bg-overlay': { light: 'rgba(250,251,254,.92)', dark: 'rgba(16,17,23,.90)' },
      '--dsw-alias-bg-mask-1': { light: 'rgba(18,27,50,.24)', dark: 'rgba(3,4,7,.64)' },
      '--dsw-alias-card-fill': { light: 'rgba(255,255,255,.56)', dark: 'rgba(18,18,22,.58)' },
      '--dsw-alias-card-fill-hover': { light: 'rgba(255,255,255,.82)', dark: 'rgba(28,30,38,.72)' },
      '--dsw-alias-card-tile-fill': { light: 'rgba(255,255,255,.55)', dark: 'rgba(255,255,255,.045)' },
      '--dsw-specific-sidebar-fill': { light: 'rgba(250,251,254,.60)', dark: 'rgba(11,12,17,.58)' },
      '--dsw-specific-input-major': { light: 'rgba(255,255,255,.72)', dark: 'rgba(18,18,22,.76)' },
      '--dsw-specific-selector': { light: 'rgba(255,255,255,.55)', dark: 'rgba(255,255,255,.07)' },
      '--dsw-menu-surface-fill': { light: 'rgba(250,251,254,.92)', dark: 'rgba(16,17,23,.88)' },
      '--dsw-specific-menu': { light: 'rgba(250,251,254,.92)', dark: 'rgba(16,17,23,.90)' },
      '--dsw-alias-menu-group-header-fill': { light: 'rgba(250,251,254,.94)', dark: 'rgba(16,17,23,.94)' },
      '--dsw-menu-backdrop-filter': { light: 'blur(32px) saturate(150%)', dark: 'blur(32px) saturate(150%)' },
      '--dsw-mask-blur': { light: 'blur(6px)', dark: 'blur(6px)' },
      '--dsw-alias-border-l1': { light: 'rgba(16,28,60,.07)', dark: 'rgba(255,255,255,.065)' },
      '--dsw-alias-border-l2': { light: 'rgba(16,28,60,.10)', dark: 'rgba(255,255,255,.09)' },
      '--dsw-alias-border-l3': { light: 'rgba(16,28,60,.13)', dark: 'rgba(255,255,255,.105)' },
      '--dsw-alias-border-l4': { light: 'rgba(16,28,60,.18)', dark: 'rgba(255,255,255,.16)' },
      '--dsw-alias-interactive-bg-hover': { light: 'rgba(15,28,60,.055)', dark: 'rgba(255,255,255,.065)' },
      '--dsw-alias-interactive-bg-hover-solid': { light: 'rgba(15,28,60,.075)', dark: 'rgba(255,255,255,.085)' },
      '--dsw-alias-interactive-bg-active': { light: 'rgba(15,28,60,.085)', dark: 'rgba(255,255,255,.105)' },
      '--dsw-alias-interactive-bg-hover-accent': { light: 'rgba(47,109,240,.10)', dark: 'rgba(93,146,255,.15)' },
      '--dsw-alias-button-ghost-active-fill': { light: 'rgba(15,28,60,.06)', dark: 'rgba(255,255,255,.075)' },
      '--dsw-alias-button-ghost-active-border': { light: 'rgba(16,28,60,.12)', dark: 'rgba(255,255,255,.12)' },
      '--dsw-alias-button-ghost-active-hover': { light: 'rgba(15,28,60,.09)', dark: 'rgba(255,255,255,.11)' },
      '--dsw-specific-sidebar-nav-item-active': { light: 'rgba(47,109,240,.10)', dark: 'rgba(111,155,255,.13)' },
      '--dsw-specific-sidebar-nav-item-active-accent': { light: '#2f6df0', dark: '#6ea0ff' },
      '--dsw-alias-button-info-fill': { light: '#2f6df0', dark: '#3475f2' },
      '--dsw-alias-button-info-hover': { light: '#4588fc', dark: '#5596ff' },
      '--dsw-alias-state-business-primary': { light: '#2f6df0', dark: '#5a93ff' },
      '--dsw-alias-state-business-tertiary': { light: 'rgba(47,109,240,.10)', dark: 'rgba(111,155,255,.13)' },
      '--dsw-alias-label-primary': { light: '#0c1220', dark: '#eef1f8' },
      '--dsw-alias-label-secondary': { light: 'rgba(12,19,34,.66)', dark: 'rgba(226,233,247,.76)' },
      '--dsw-alias-label-tertiary': { light: 'rgba(12,19,34,.55)', dark: 'rgba(226,233,247,.60)' },
      '--dsw-alias-label-caption': { light: 'rgba(12,19,34,.44)', dark: 'rgba(226,233,247,.46)' },
      '--dsw-alias-label-primary-bluish': { light: '#29406b', dark: '#cfe0ff' },
      '--dsw-specific-bubble': { light: 'rgba(47,109,240,.10)', dark: 'rgba(47,109,240,.22)' },
      '--dsw-alias-markdown-code-block': { light: 'rgba(16,28,52,.065)', dark: 'rgba(5,8,14,.60)' },
      '--dsw-alias-markdown-inline-code': { light: 'rgba(16,28,52,.065)', dark: 'rgba(255,255,255,.075)' },
      '--dsw-alias-scrollbar-bg-l1': { light: 'rgba(25,40,80,.18)', dark: 'rgba(190,205,235,.16)' },
      '--dsw-alias-scrollbar-bg-l2': { light: 'rgba(25,40,80,.24)', dark: 'rgba(190,205,235,.22)' },
      '--dsw-alias-scrollbar-hover-l1': { light: 'rgba(25,40,80,.30)', dark: 'rgba(190,205,235,.28)' },
      '--dsw-alias-scrollbar-hover-l2': { light: 'rgba(25,40,80,.36)', dark: 'rgba(190,205,235,.34)' }
    };

    /* ======================================================================
       DeepSpaceBackground — WebGL1 engine (same shader as concept 03)
       ====================================================================== */
    var VERTEX_SOURCE = [
      'attribute vec2 aPos;',
      'varying vec2 vUv;',
      'void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }'
    ].join('\n');

    var FRAGMENT_SOURCE = [
      'precision highp float;',
      'varying vec2 vUv;',
      'uniform vec2 uRes; uniform float uTime; uniform float uLight; uniform float uEnergy;',
      'uniform float uGlow; uniform float uIntensity; uniform float uDots;',
      'uniform vec2 uPulsePos; uniform float uPulseAge; uniform float uPulseStrength;',
      'float hash21(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }',
      'float halftone(vec2 p, float radius){ vec2 c = fract(p) - 0.5; return 1.0 - smoothstep(radius - 0.035, radius + 0.03, length(c)); }',
      'void main(){',
      '  float x = vUv.x; float y = vUv.y; float asp = uRes.x / uRes.y;',
      '  float e = uEnergy;',
      '  float bt = uTime * (0.78 + 0.42 * e);',
      '  float breath = 0.5 + 0.5 * sin(bt + 0.4);',
      '  float glowMod = (0.90 + 0.14 * breath) * (0.86 + 0.14 * min(e, 1.0));',
      '  float g = clamp(uGlow, 0.5, 1.6); float inten = uIntensity;',
      '  float yFall = 1.0 - smoothstep(0.0, 0.62 * g, y);',
      '  float bx = exp(-pow((x - 0.60) / 0.34, 2.0));',
      '  float tx = exp(-pow((x - 0.16) / 0.225, 2.0));',
      '  float blue = bx * yFall * glowMod * inten;',
      '  float teal = tx * pow(max(yFall, 0.0), 1.08) * glowMod * inten;',
      '  float wash = pow(max(yFall, 0.0), 1.25) * (0.82 + 0.18 * (1.0 - smoothstep(0.0, 1.0, x))) * glowMod * inten;',
      '  float rightWash = exp(-pow((x - 0.95) / 0.28, 2.0)) * pow(max(yFall, 0.0), 1.4) * glowMod * inten;',
      '  vec3 baseD = vec3(0.027, 0.027, 0.031);',
      '  vec3 addBlue = vec3(0.048, 0.148, 0.285);',
      '  vec3 addTeal = vec3(0.104, 0.172, 0.168);',
      '  vec3 addWash = vec3(0.070, 0.132, 0.190);',
      '  vec3 addRight = vec3(0.060, 0.125, 0.185);',
      '  vec3 colD = baseD + addBlue * blue + addTeal * teal + addWash * wash * 0.58 + addRight * rightWash * 0.55;',
      '  vec3 baseL = vec3(0.957, 0.965, 0.984);',
      '  vec3 colL = baseL;',
      '  colL = mix(colL, vec3(0.800, 0.915, 0.930), clamp(teal * 0.86, 0.0, 1.0));',
      '  colL = mix(colL, vec3(0.740, 0.845, 0.985), clamp(blue * 0.82, 0.0, 1.0));',
      '  colL = mix(colL, vec3(0.860, 0.905, 0.965), clamp((wash + rightWash * 0.7) * 0.5, 0.0, 1.0));',
      '  vec3 col = mix(colD, colL, uLight);',
      // Halftone particles drift across the whole viewport and fade in / out.
      '  vec2 sp = vec2(vUv.x * asp, vUv.y);',
      '  float ang = 0.55; mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));',
      '  vec2 gp = rot * sp * 94.0;',
      '  float t = uTime;',
      '  float dotsScale = clamp(0.55 + 0.45 * uDots, 0.25, 1.3);',
      // Wandering halftone sphere A (large, softly lit crescent)
      '  vec2 pA = vec2(0.50 + 0.34 * cos(t * 0.071 + 0.6), 0.40 + 0.33 * sin(t * 0.059 + 1.3));',
      '  vec2 oa = vec2(((x - pA.x) * asp) / 0.44, (y - pA.y) / 0.44); float rA = length(oa);',
      '  float insideA = smoothstep(1.04, 0.84, rA); float rimA = exp(-pow((rA - 0.72) / 0.19, 2.0));',
      '  float sideA = 0.35 + 0.65 * smoothstep(-0.35, 0.65, oa.x * 0.62 + oa.y * 0.74);',
      '  float fadeA = 0.50 + 0.50 * smoothstep(-0.35, 0.80, sin(t * 0.041 + 0.9));',
      '  float maskA = insideA * (0.12 + 0.88 * rimA) * sideA * fadeA;',
      '  float shimmerA = 0.76 + 0.24 * sin(bt * 0.9 + rA * 5.2 + x * 2.3);',
      '  float radA = (0.060 + 0.120 * rimA) * (0.80 + 0.20 * shimmerA) * dotsScale;',
      '  float dotA = halftone(gp, radA) * maskA * shimmerA * clamp(uDots, 0.0, 1.5);',
      // Wandering halftone sphere B (smaller companion)
      '  vec2 pB = vec2(0.26 + 0.23 * cos(t * 0.053 + 2.4), 0.58 + 0.26 * sin(t * 0.067 + 0.2));',
      '  vec2 ob = vec2(((x - pB.x) * asp) / 0.32, (y - pB.y) / 0.30); float rB = length(ob);',
      '  float insideB = smoothstep(1.04, 0.86, rB); float rimB = exp(-pow((rB - 0.72) / 0.22, 2.0));',
      '  float sideB = 0.38 + 0.62 * smoothstep(-0.25, 0.70, ob.x * 0.20 + ob.y * 0.82);',
      '  float fadeB = 0.42 + 0.58 * smoothstep(-0.35, 0.80, sin(t * 0.057 + 2.1));',
      '  float maskB = insideB * (0.10 + 0.90 * rimB) * sideB * fadeB;',
      '  float shimmerB = 0.76 + 0.24 * sin(bt * 0.9 + rB * 5.2 - x * 1.6 + 1.7);',
      '  float radB = (0.052 + 0.105 * rimB) * (0.80 + 0.20 * shimmerB) * dotsScale;',
      '  float dotB = halftone(gp + vec2(0.37, 0.21), radB) * maskB * shimmerB * clamp(uDots, 0.0, 1.5);',
      // Slow particle patches: two interfering drift fields make dots emerge
      // and dissolve across the whole screen instead of staying in one corner.
      '  vec2 pc = vec2((x - 0.5) * asp, y - 0.5);',
      '  float drift1 = 0.5 + 0.5 * sin(pc.x * 2.4 + pc.y * 2.0 - t * 0.100 + 0.8);',
      '  float drift2 = 0.5 + 0.5 * sin(pc.x * -3.0 + pc.y * 2.6 + t * 0.074 + 2.1);',
      '  float cloud = smoothstep(0.34, 0.84, drift1 * drift2 * 1.50);',
      '  float shimmerP = 0.78 + 0.22 * sin(bt * 0.8 + x * 4.0 + y * 3.0 + t * 0.05);',
      '  float radP = 0.125 * cloud * (0.78 + 0.22 * shimmerP) * dotsScale;',
      '  float dotP = halftone(gp + vec2(0.19, 0.47), radP) * cloud * shimmerP * clamp(uDots, 0.0, 1.5);',
      '  float dotMask = clamp(dotA * 0.95 + dotB * 0.85 + dotP * 0.90, 0.0, 1.8);',
      '  float dotEnergy = 0.78 + 0.22 * min(e, 1.0);',
      '  col += vec3(0.30, 0.52, 0.82) * dotMask * 0.240 * dotEnergy * (1.0 - uLight);',
      '  col = mix(col, vec3(0.20, 0.31, 0.50), clamp(dotMask * 0.255 * uLight, 0.0, 0.5));',
      '  vec2 cuv = vec2((vUv.x - 0.5) * asp, vUv.y - 0.5);',
      '  vec2 qd = cuv - uPulsePos; float d = length(qd); float age = uPulseAge;',
      '  float ring = sin(d * 38.0 - age * 7.0) * exp(-d * 5.0) * exp(-age * 1.7) * smoothstep(0.0, 0.08, age);',
      '  col += vec3(0.22, 0.36, 0.62) * ring * uPulseStrength * (0.07 + 0.07 * uLight);',
      '  col += (hash21(gl_FragCoord.xy + uTime) - 0.5) * 0.010;',
      '  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);',
      '}'
    ].join('\n');

    var ENERGY_MAP = { idle: 0.14, thinking: 0.52, generating: 1.0 };

    function compileShader(gl, type, source) {
      var shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        var log = gl.getShaderInfoLog(shader);
        gl.deleteShader(shader);
        throw new Error('Shader compile failed: ' + log);
      }
      return shader;
    }

    function DeepSpaceBackground(canvas, options) {
      options = options || {};
      this.canvas = canvas;
      this.themeTarget = options.theme === 'light' ? 1 : 0;
      this.themeMix = this.themeTarget;
      this.energyTarget = ENERGY_MAP[options.energy || 'idle'];
      this.energy = this.energyTarget;
      this.params = {
        motion: options.motion !== false,
        speed: clampNum(Number(options.speed) || 1, LIMITS.speed[0], LIMITS.speed[1]),
        glow: clampNum(Number(options.glow) || 1, LIMITS.glow[0], LIMITS.glow[1]),
        intensity: clampNum(Number(options.intensity) || 1, LIMITS.intensity[0], LIMITS.intensity[1]),
        dots: clampNum(isFinite(Number(options.dots)) ? Number(options.dots) : 1, LIMITS.dots[0], LIMITS.dots[1])
      };
      this.pulseStart = -100;
      this.pulsePos = { x: 0, y: 0 };
      this.pulseStrength = 0;
      this.elapsed = 5.2;
      this.lastFrame = 0;
      this.frames = 0;
      this.dprCap = 1.5;
      this.slowFrames = 0;
      this.running = false;
      this.reducedMotion = false;
      try { this.reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (err) { /* ignore */ }

      var gl = null;
      try { gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'high-performance' }); } catch (err) { gl = null; }
      if (!gl) { this.gl = null; return; }
      this.gl = gl;
      try {
        var program = gl.createProgram();
        gl.attachShader(program, compileShader(gl, gl.VERTEX_SHADER, VERTEX_SOURCE));
        gl.attachShader(program, compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SOURCE));
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Program link failed: ' + gl.getProgramInfoLog(program));
        gl.useProgram(program);
        var buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        var pos = gl.getAttribLocation(program, 'aPos');
        gl.enableVertexAttribArray(pos);
        gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
        this.uniforms = {};
        var names = ['uRes', 'uTime', 'uLight', 'uEnergy', 'uGlow', 'uIntensity', 'uDots', 'uPulsePos', 'uPulseAge', 'uPulseStrength'];
        for (var i = 0; i < names.length; i++) this.uniforms[names[i]] = gl.getUniformLocation(program, names[i]);
      } catch (err) {
        this.gl = null;
        return;
      }

      this._frame = this.frame.bind(this);
      this._resize = this.resize.bind(this);
      this._visibility = this.onVisibility.bind(this);
      window.addEventListener('resize', this._resize, { passive: true });
      document.addEventListener('visibilitychange', this._visibility);
      this.resize();
      this.start();
    }

    DeepSpaceBackground.prototype.resize = function () {
      if (!this.gl) return;
      var dpr = Math.min(window.devicePixelRatio || 1, this.dprCap || 1.5);
      var w = Math.max(1, Math.round(this.canvas.clientWidth * dpr));
      var h = Math.max(1, Math.round(this.canvas.clientHeight * dpr));
      if (this.canvas.width !== w || this.canvas.height !== h) {
        this.canvas.width = w; this.canvas.height = h; this.gl.viewport(0, 0, w, h);
      }
    };
    DeepSpaceBackground.prototype.start = function () {
      if (!this.gl || this.running) return;
      this.running = true; this.lastFrame = performance.now();
      this._raf = requestAnimationFrame(this._frame);
    };
    DeepSpaceBackground.prototype.stop = function () {
      this.running = false; if (this._raf) cancelAnimationFrame(this._raf);
    };
    DeepSpaceBackground.prototype.onVisibility = function () {
      if (document.hidden) this.stop(); else { this.lastFrame = performance.now(); this.start(); }
    };
    DeepSpaceBackground.prototype.pulseAt = function (clientX, clientY, strength) {
      if (!this.gl) return;
      var rect = this.canvas.getBoundingClientRect();
      var w = rect.width || 1, h = rect.height || 1, aspect = w / h;
      this.pulsePos.x = ((clientX - rect.left) / w - 0.5) * aspect;
      this.pulsePos.y = 0.5 - (clientY - rect.top) / h;
      this.pulseStart = this.elapsed;
      this.pulseStrength = typeof strength === 'number' ? strength : 1.0;
    };
    DeepSpaceBackground.prototype.setTheme = function (theme) { this.themeTarget = theme === 'light' ? 1 : 0; };
    DeepSpaceBackground.prototype.setEnergy = function (name) { if (ENERGY_MAP[name] != null) this.energyTarget = ENERGY_MAP[name]; };
    DeepSpaceBackground.prototype.setParams = function (params) {
      if (!params) return;
      if (typeof params.motion === 'boolean') this.params.motion = params.motion;
      if (typeof params.speed === 'number' && isFinite(params.speed)) this.params.speed = clampNum(params.speed, LIMITS.speed[0], LIMITS.speed[1]);
      if (typeof params.glow === 'number' && isFinite(params.glow)) this.params.glow = clampNum(params.glow, LIMITS.glow[0], LIMITS.glow[1]);
      if (typeof params.intensity === 'number' && isFinite(params.intensity)) this.params.intensity = clampNum(params.intensity, LIMITS.intensity[0], LIMITS.intensity[1]);
      if (typeof params.dots === 'number' && isFinite(params.dots)) this.params.dots = clampNum(params.dots, LIMITS.dots[0], LIMITS.dots[1]);
    };
    DeepSpaceBackground.prototype.frame = function (now) {
      if (!this.running || !this.gl) return;
      var rawDt = Math.max(0, (now - this.lastFrame) / 1000);
      var motionDt = Math.min(0.05, rawDt);
      var stateDt = Math.min(0.6, rawDt);
      this.lastFrame = now; this.frames++;

      var motion = this.reducedMotion ? 0.12 : 1;
      var ambient = this.params.motion ? 1 : 0;
      this.elapsed += motionDt * motion * ambient * this.params.speed;
      var easeTheme = 1 - Math.exp(-stateDt * 4.8);
      var easeEnergy = 1 - Math.exp(-stateDt * 2.4);
      this.themeMix += (this.themeTarget - this.themeMix) * easeTheme;
      this.energy += (this.energyTarget - this.energy) * easeEnergy;
      if (rawDt > 0.045) this.slowFrames++; else this.slowFrames = Math.max(0, this.slowFrames - 2);
      if (this.slowFrames > 40 && this.dprCap > 1.0) { this.dprCap = 1.0; this.slowFrames = 0; }

      var gl = this.gl, u = this.uniforms;
      this.resize();
      gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
      gl.uniform1f(u.uTime, this.elapsed);
      gl.uniform1f(u.uLight, this.themeMix);
      gl.uniform1f(u.uEnergy, this.energy);
      gl.uniform1f(u.uGlow, this.params.glow);
      gl.uniform1f(u.uIntensity, this.params.intensity);
      gl.uniform1f(u.uDots, this.params.dots);
      gl.uniform2f(u.uPulsePos, this.pulsePos.x, this.pulsePos.y);
      gl.uniform1f(u.uPulseAge, this.elapsed - this.pulseStart);
      gl.uniform1f(u.uPulseStrength, this.pulseStrength);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      this._raf = requestAnimationFrame(this._frame);
    };
    DeepSpaceBackground.prototype.destroy = function () {
      this.stop();
      window.removeEventListener('resize', this._resize);
      document.removeEventListener('visibilitychange', this._visibility);
      try { this.gl && this.gl.getExtension('WEBGL_lose_context') && this.gl.getExtension('WEBGL_lose_context').loseContext(); } catch (err) { /* ignore */ }
    };

    /* ======================================================================
       Small inline icons
       ====================================================================== */
    function PathIcon(props) {
      return h('svg', { width: props.size || 15, height: props.size || 15, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
        h('path', { d: props.d }));
    }
    function Marker(props) {
      var size = props.size || 22;
      return h('svg', { width: size, height: size, viewBox: '0 0 96 96', 'aria-hidden': true },
        h('defs', null,
          h('linearGradient', { id: 'lvMarkGrad', x1: '0', y1: '0', x2: '0.85', y2: '1' },
            h('stop', { offset: '0', stopColor: '#ffffff' }),
            h('stop', { offset: '0.58', stopColor: '#e3edff' }),
            h('stop', { offset: '1', stopColor: '#7ea6f1' })
          )
        ),
        h('rect', { x: 28, y: 27, width: 40, height: 40, rx: 9, transform: 'rotate(45 48 47)', fill: 'url(#lvMarkGrad)' }),
        h('rect', { x: 39.5, y: 38.5, width: 17, height: 17, rx: 4.5, transform: 'rotate(45 48 47)', fill: 'var(--lv-mark-core)' }),
        h('circle', { cx: 48, cy: 11, r: 4.2, fill: 'var(--lv-mark-orb, #ffffff)' })
      );
    }

    /* ======================================================================
       Panel building blocks
       ====================================================================== */
    function SliderRow(props) {
      var def = props.def, t = props.t, value = props.value;
      var id = 'lv-' + def.key;
      var pct = fillPercent(def, value);
      return h('div', { className: 'lv-slider-row' },
        h('div', { className: 'lv-slider-top' },
          h('label', { htmlFor: id }, t(def.label)),
          h('output', { htmlFor: id }, formatValue(def.key, value))
        ),
        h('input', {
          id: id, className: 'lv-range', type: 'range',
          min: def.min, max: def.max, step: def.step, value: String(value),
          'aria-label': t(def.label), style: { '--lv-fill': pct },
          onChange: function (event) { props.onChange(Number(event.target.value)); }
        }),
        h('div', { className: 'lv-scale', 'aria-hidden': true },
          h('span', null, t(def.scaleMin)), h('span', null, t(def.scaleMax))
        )
      );
    }

    /* ======================================================================
       Overlay component
       ====================================================================== */
    function LevitateOverlay(props) {
      var lvCtx = props.lvCtx;
      var Portal = typeof props.useDocumentPortal === 'function' ? props.useDocumentPortal() : React.Fragment;
      var useThemeProp = typeof props.useTheme === 'function' ? props.useTheme : function (selector) { return selector ? selector({ active: { colorScheme: 'dark' } }) : 'dark'; };
      var scheme = useThemeProp(function (s) { return s && s.active ? s.active.colorScheme : 'dark'; });
      if (scheme !== 'light') scheme = 'dark';

      var _forceLocale = React.useState(0);
      var _localeTick = _forceLocale[0], setLocaleTick = _forceLocale[1];
      var _cfg = React.useState(loadConfig);
      var cfg = _cfg[0], setCfg = _cfg[1];
      var _open = React.useState(false);
      var open = _open[0], setOpen = _open[1];
      var _toast = React.useState('');
      var toast = _toast[0], setToast = _toast[1];
      var _webgl = React.useState(true);
      var webglOk = _webgl[0], setWebglOk = _webgl[1];

      var canvasRef = React.useRef(null);
      var triggerRef = React.useRef(null);
      var panelRef = React.useRef(null);
      var closeRef = React.useRef(null);
      var engineRef = React.useRef(null);
      var layerRef = React.useRef(null);
      var sheenRafRef = React.useRef(0);
      var sheenPendingRef = React.useRef(null);
      var toastTimer = React.useRef(0);
      var cfgRef = React.useRef(cfg); cfgRef.current = cfg;
      var schemeRef = React.useRef(scheme); schemeRef.current = scheme;

      function t(key) {
        var bound = lvCtx.locale.bind('levitate');
        var value = null;
        try { value = bound(key); } catch (err) { value = null; }
        if (value == null || value === key) {
          var snap = null;
          try { snap = lvCtx.locale.getSnapshot(); } catch (err) { snap = null; }
          var lang = snap && (snap.active === 'en' || String(snap.active || '').indexOf('en') === 0) ? EN : ZH;
          return lang[key] != null ? lang[key] : String(key);
        }
        return value;
      }

      React.useEffect(function () {
        return lvCtx.locale.subscribe(function () { setLocaleTick(function (n) { return n + 1; }); });
      }, []);

      React.useEffect(function () {
        var canvas = canvasRef.current;
        if (!canvas) return undefined;
        var engine = null;
        try {
          engine = new DeepSpaceBackground(canvas, Object.assign({ theme: schemeRef.current }, cfgRef.current));
          if (engine.gl) { engineRef.current = engine; engine.setEnergy(cfgRef.current.energy); }
          else { setWebglOk(false); }
        } catch (err) { setWebglOk(false); }
        return function () {
          engineRef.current = null;
          try { if (engine) engine.destroy(); } catch (err) { /* ignore */ }
        };
      }, []);

      React.useEffect(function () {
        if (engineRef.current && engineRef.current.gl) engineRef.current.setTheme(scheme);
      }, [scheme]);

      React.useEffect(function () {
        saveConfig(cfg);
        if (engineRef.current && engineRef.current.gl) {
          engineRef.current.setParams(cfg);
          engineRef.current.setEnergy(cfg.energy);
        }
      }, [cfg]);

      React.useEffect(function () {
        function onDown(event) {
          var target = event.target;
          if (target && target.closest && target.closest('.lv-panel, .lv-fab')) return;
          if (engineRef.current && engineRef.current.gl) engineRef.current.pulseAt(event.clientX, event.clientY, 0.5);
        }
        document.addEventListener('pointerdown', onDown, true);
        return function () { document.removeEventListener('pointerdown', onDown, true); };
      }, []);

      React.useEffect(function () {
        return function () { if (toastTimer.current) clearTimeout(toastTimer.current); };
      }, []);

      React.useEffect(function () {
        return function () {
          if (sheenRafRef.current) cancelAnimationFrame(sheenRafRef.current);
          sheenRafRef.current = 0;
          sheenPendingRef.current = null;
        };
      }, []);

      React.useEffect(function () {
        if (!open) return undefined;
        var focusTimer = setTimeout(function () {
          if (panelRef.current) {
            var target = closeRef.current || panelRef.current.querySelector('button, input');
            if (target) target.focus({ preventScroll: true });
          }
        }, 60);
        return function () { clearTimeout(focusTimer); };
      }, [open]);

      function showToast(message) {
        if (!message) return;
        setToast(message);
        if (toastTimer.current) clearTimeout(toastTimer.current);
        toastTimer.current = setTimeout(function () {
          setToast('');
          toastTimer.current = setTimeout(function () { setToast(''); }, 300);
        }, 1900);
      }

      function updateCfg(patch) {
        setCfg(function (prev) { return sanitizeConfig(Object.assign({}, prev, patch)); });
      }

      function closePanel(returnFocus) {
        setOpen(false);
        if (returnFocus !== false && triggerRef.current) {
          setTimeout(function () { try { triggerRef.current.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }, 30);
        }
      }

      React.useEffect(function () {
        function isTextEntry(target) {
          if (!target || !target.tagName) return false;
          var tag = target.tagName.toLowerCase();
          if (target.isContentEditable) return true;
          if (tag === 'textarea') return true;
          if (tag === 'input') {
            var type = (target.getAttribute('type') || 'text').toLowerCase();
            return type !== 'range' && type !== 'checkbox' && type !== 'radio' && type !== 'button';
          }
          return false;
        }
        function onKeyDown(event) {
          var mod = event.ctrlKey || event.metaKey || event.altKey;
          if (event.key === 'Escape' && open) {
            event.preventDefault();
            event.stopPropagation();
            closePanel(true);
            return;
          }
          if (event.key === 'Tab' && open && panelRef.current) {
            var focusables = Array.prototype.slice.call(panelRef.current.querySelectorAll('button:not(:disabled), input:not(:disabled), [tabindex="0"]')).filter(function (el) { return el.offsetParent !== null; });
            if (!focusables.length) return;
            var first = focusables[0], last = focusables[focusables.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
            return;
          }
          if (mod || isTextEntry(event.target)) return;
          var key = String(event.key || '').toLowerCase();
          if (!open) {
            if (key === 'c') { event.preventDefault(); setOpen(true); }
            return;
          }
          if (key === 'c') { event.preventDefault(); closePanel(true); }
          else if (key === 't') {
            event.preventDefault();
            chooseTheme(scheme === 'dark' ? 'light' : 'dark');
          } else if (key === '1' || key === '2' || key === '3') {
            event.preventDefault();
            var next = RHYTHMS[Number(key) - 1];
            updateCfg({ energy: next });
            showToast(t('rhythmToast') + ' · ' + t(next));
          }
        }
        document.addEventListener('keydown', onKeyDown, true);
        return function () { document.removeEventListener('keydown', onKeyDown, true); };
      }, [open, scheme]);

      function chooseTheme(next) {
        try {
          lvCtx.theme.setTheme(next);
          showToast(next === 'light' ? t('toastThemeLight') : t('toastThemeDark'));
        } catch (err) {
          showToast(t('themeFailed') + (err && err.message ? err.message : String(err)));
        }
      }

      function copyConfig() {
        var payload = {
          theme: scheme,
          energy: cfg.energy,
          motion: cfg.motion,
          speed: cfg.speed,
          glow: cfg.glow,
          intensity: cfg.intensity,
          dots: cfg.dots
        };
        copyText(JSON.stringify(payload, null, 2)).then(function (ok) {
          showToast(ok === false ? t('toastCopyFail') : t('toastCopied'));
        });
      }

      function resetConfig() {
        setCfg(sanitizeConfig(null));
        showToast(t('toastReset'));
      }

      /* Pointer sheen: rAF-throttled CSS variables; never triggers a React render. */
      function clearSheen(keepPanel, keepTile) {
        var layer = layerRef.current;
        if (!layer) return;
        var lit = layer.querySelectorAll('[data-lv-sheen="on"]');
        for (var i = 0; i < lit.length; i++) {
          if (lit[i] !== keepPanel && lit[i] !== keepTile) lit[i].removeAttribute('data-lv-sheen');
        }
      }
      function handleSheenMove(event) {
        if (event.pointerType === 'touch') {
          sheenPendingRef.current = null;
          clearSheen(null, null);
          return;
        }
        var root = layerRef.current;
        var origin = event.target;
        if (!root || !origin || !origin.closest) return;
        var panelEl = origin.closest('.lv-panel');
        var tileEl = origin.closest('.lv-theme-tile');
        if (!panelEl && !tileEl) {
          sheenPendingRef.current = null;
          clearSheen(null, null);
          return;
        }
        sheenPendingRef.current = { panelEl: panelEl, tileEl: tileEl, x: event.clientX, y: event.clientY };
        if (sheenRafRef.current) return;
        sheenRafRef.current = requestAnimationFrame(function () {
          sheenRafRef.current = 0;
          var pending = sheenPendingRef.current;
          sheenPendingRef.current = null;
          var layer = layerRef.current;
          if (!pending || !layer) return;
          clearSheen(pending.panelEl, pending.tileEl);
          function place(el) {
            if (!el || !el.isConnected) return;
            var rect = el.getBoundingClientRect();
            el.style.setProperty('--lv-sheen-x', (pending.x - rect.left).toFixed(1) + 'px');
            el.style.setProperty('--lv-sheen-y', (pending.y - rect.top).toFixed(1) + 'px');
            el.setAttribute('data-lv-sheen', 'on');
          }
          place(pending.panelEl);
          if (pending.tileEl !== pending.panelEl) place(pending.tileEl);
        });
      }
      function handleSheenLeave() {
        sheenPendingRef.current = null;
        if (sheenRafRef.current) {
          cancelAnimationFrame(sheenRafRef.current);
          sheenRafRef.current = 0;
        }
        clearSheen(null, null);
      }

      var rhythmHintKey = cfg.energy === 'thinking' ? 'thinkingHint' : cfg.energy === 'generating' ? 'generatingHint' : 'idleHint';

      var styleNode = h('style', { key: 'lv-style', 'data-plugin': 'dsh-theme-levitate' }, CSS);

      var backdrop = h('div', { key: 'backdrop', className: 'lv-backdrop' + (webglOk ? '' : ' is-fallback'), 'aria-hidden': true },
        h('canvas', { ref: canvasRef, className: 'lv-canvas' }),
        h('div', { className: 'lv-fallback' })
      );

      var fab = h('button', {
        key: 'fab', ref: triggerRef, type: 'button',
        className: 'lv-fab' + (open ? ' is-open' : ''),
        'aria-expanded': open ? 'true' : 'false', 'aria-controls': 'lv-theme-panel',
        title: t('fabTitle'), 'aria-label': t('fabTitle'),
        onClick: function () { setOpen(function (v) { return !v; }); }
      },
        h('span', { className: 'lv-fab-dot', 'aria-hidden': true }),
        h('span', { className: 'lv-fab-mark', 'aria-hidden': true }, h(Marker, { size: 15 })),
        h('span', { className: 'lv-fab-label' }, 'LEVITATE')
      );

      var panel = null;
      if (open) {
        panel = h('aside', {
          key: 'panel', id: 'lv-theme-panel', ref: panelRef, className: 'lv-panel',
          role: 'dialog', 'aria-modal': 'false', 'aria-label': t('panelAria')
        },
          h('div', { className: 'lv-head' },
            h('div', { className: 'lv-title-wrap' },
              h('span', { className: 'lv-badge', 'aria-hidden': true }, h(Marker, { size: 22 })),
              h('div', null,
                h('h2', { className: 'lv-title' }, t('panelTitle')),
                h('p', { className: 'lv-sub' }, t('panelSub'))
              )
            ),
            h('button', { ref: closeRef, type: 'button', className: 'lv-icon-btn', 'aria-label': t('close'), title: t('close'), onClick: function () { closePanel(true); } },
              h(PathIcon, { d: 'M6 6l12 12M18 6L6 18' })
            )
          ),
          h('div', { className: 'lv-scroll' },
            h('section', { className: 'lv-section' },
              h('div', { className: 'lv-section-head' },
                h('span', { className: 'lv-kicker' }, t('themeKicker')),
                h('span', { className: 'lv-hint' }, t('themeHint'))
              ),
              h('div', { className: 'lv-theme-grid', role: 'group', 'aria-label': t('themeKicker') },
                ['dark', 'light'].map(function (key) {
                  var active = scheme === key;
                  return h('button', {
                    key: key, type: 'button',
                    className: 'lv-theme-tile' + (active ? ' is-active' : ''),
                    'aria-pressed': active ? 'true' : 'false',
                    onClick: function () { chooseTheme(key); }
                  },
                    h('span', { className: 'lv-preview lv-preview--' + key, 'aria-hidden': true }),
                    h('span', { className: 'lv-theme-meta' },
                      h('span', { className: 'lv-theme-name' }, t(key === 'dark' ? 'deepNight' : 'paperLight')),
                      h('span', { className: 'lv-theme-en' }, key === 'dark' ? 'DARK' : 'LIGHT')
                    ),
                    h('span', { className: 'lv-check', 'aria-hidden': true }, h(PathIcon, { d: 'M5 12.6l4.4 4.4L19 7', size: 11 }))
                  );
                })
              )
            ),
            h('section', { className: 'lv-section' },
              h('div', { className: 'lv-section-head' },
                h('span', { className: 'lv-kicker' }, t('rhythmKicker')),
                h('span', { className: 'lv-hint' }, rhythmHintKey ? t(rhythmHintKey) : t('rhythmHint'))
              ),
              h('div', { className: 'lv-pills', role: 'group', 'aria-label': t('rhythmKicker') },
                RHYTHMS.map(function (key) {
                  var active = cfg.energy === key;
                  return h('button', {
                    key: key, type: 'button',
                    className: 'lv-pill' + (active ? ' is-active' : ''),
                    'aria-pressed': active ? 'true' : 'false',
                    'data-energy': key,
                    onClick: function () { updateCfg({ energy: key }); showToast(t('rhythmToast') + ' · ' + t(key)); }
                  }, h('i', { 'aria-hidden': true }), t(key));
                })
              )
            ),
            h('section', { className: 'lv-section' },
              h('div', {
                className: 'lv-toggle-row',
                role: 'switch', tabIndex: 0,
                'aria-checked': cfg.motion ? 'true' : 'false',
                'aria-label': t('motionLabel'),
                onClick: function () {
                  var next = !cfg.motion;
                  updateCfg({ motion: next });
                  showToast(next ? t('toastMotionOn') : t('toastMotionOff'));
                },
                onKeyDown: function (event) {
                  if (event.key === ' ' || event.key === 'Enter') {
                    event.preventDefault();
                    event.stopPropagation();
                    var next = !cfg.motion;
                    updateCfg({ motion: next });
                    showToast(next ? t('toastMotionOn') : t('toastMotionOff'));
                  }
                }
              },
                h('div', { className: 'lv-toggle-copy' },
                  h('span', { className: 'lv-control-label' }, t('motionLabel')),
                  h('span', { className: 'lv-control-desc' }, t('motionDesc'))
                ),
                h('span', { className: 'lv-switch' + (cfg.motion ? ' is-on' : ''), 'aria-hidden': true },
                  h('span', { className: 'lv-switch-knob', 'aria-hidden': true })
                )
              )
            ),
            h('section', { className: 'lv-section' },
              h('div', { className: 'lv-section-head' },
                h('span', { className: 'lv-kicker' }, t('paramsKicker')),
                h('span', { className: 'lv-hint' }, t('paramsHint'))
              ),
              SLIDERS.map(function (def) {
                return h(SliderRow, { key: def.key, def: def, t: t, value: cfg[def.key], onChange: function (value) { var patch = {}; patch[def.key] = value; updateCfg(patch); } });
              })
            )
          ),
          h('div', { className: 'lv-foot' },
            h('button', { type: 'button', className: 'lv-btn', onClick: resetConfig }, h(PathIcon, { d: 'M4 5.5v5h5M4.8 10.4A8 8 0 1 1 5 15.8' }), h('span', null, t('reset'))),
            h('button', { type: 'button', className: 'lv-btn lv-btn--primary', onClick: copyConfig },
              h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
                h('rect', { x: 8.5, y: 8.5, width: 11, height: 11, rx: 2.5 }),
                h('path', { d: 'M5 15.5V6.8A2.3 2.3 0 0 1 7.3 4.5h8.2' })
              ),
              h('span', null, t('copy'))
            )
          ),
          h('div', { className: 'lv-shortcuts' }, t('shortcutsHint')),
          h('div', { className: 'lv-signature', 'aria-hidden': true }, h('i'), t('signature'))
        );
      }

      var toastNode = h('div', { key: 'toast', className: 'lv-toast' + (toast ? ' is-show' : ''), role: 'status', 'aria-live': 'polite' }, toast || '');

      return h(React.Fragment, null,
        styleNode,
        h(Portal, null,
          h('div', {
            ref: layerRef,
            className: 'lv-layer', 'data-lv-theme': scheme,
            'data-lv-motion': cfg.motion ? 'on' : 'off', 'data-lv-energy': cfg.energy,
            onPointerMove: handleSheenMove, onPointerLeave: handleSheenLeave, onPointerCancel: handleSheenLeave,
            onScrollCapture: handleSheenLeave
          }, backdrop, fab, panel, toastNode)
        )
      );
    }

    /* ======================================================================
       Package plugin object
       ====================================================================== */
    return {
      inject: ['slots', 'theme', 'locale'],
      apply: function (ctx) {
        ctx.effect(function () { return ctx.locale.register('levitate', { zh: ZH, en: EN }); }, 'levitate: locale');
        ctx.effect(function () { return ctx.theme.overrideTokens('dsh-theme-levitate', TOKENS); }, 'levitate: theme tokens');
        ctx.effect(function () {
          var Overlay = function (props) { return h(LevitateOverlay, Object.assign({}, props, { lvCtx: ctx })); };
          return ctx.slots.inject('shell.overlay', function () {
            return ctx.slots.register({ name: 'shell.overlay', id: 'levitate-theme-layer', order: 900 }, Overlay);
          });
        }, 'levitate: shell overlay');
      }
    };
  }
});
