window.__ModuleLoader__.load({
	id: "dsh-ssh-dual-terminal",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		// \0rolldown/runtime.js
		var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		// \0dsh-css:/Users/jjianfeng/Documents/deepseek-harness/plugins/uniterminal-fork/node_modules/.pnpm/@xterm+xterm@6.0.0/node_modules/@xterm/xterm/css/xterm.css.mjs
		var xterm_css_default = "/**\n * Copyright (c) 2014 The xterm.js authors. All rights reserved.\n * Copyright (c) 2012-2013, Christopher Jeffrey (MIT License)\n * https://github.com/chjj/term.js\n * @license MIT\n *\n * Permission is hereby granted, free of charge, to any person obtaining a copy\n * of this software and associated documentation files (the \"Software\"), to deal\n * in the Software without restriction, including without limitation the rights\n * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell\n * copies of the Software, and to permit persons to whom the Software is\n * furnished to do so, subject to the following conditions:\n *\n * The above copyright notice and this permission notice shall be included in\n * all copies or substantial portions of the Software.\n *\n * THE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\n * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\n * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\n * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\n * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\n * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN\n * THE SOFTWARE.\n *\n * Originally forked from (with the author's permission):\n *   Fabrice Bellard's javascript vt100 for jslinux:\n *   http://bellard.org/jslinux/\n *   Copyright (c) 2011 Fabrice Bellard\n *   The original design remains. The terminal itself\n *   has been extended to include xterm CSI codes, among\n *   other features.\n */\n\n/**\n *  Default styles for xterm.js\n */\n\n.xterm {\n    cursor: text;\n    position: relative;\n    user-select: none;\n    -ms-user-select: none;\n    -webkit-user-select: none;\n}\n\n.xterm.focus,\n.xterm:focus {\n    outline: none;\n}\n\n.xterm .xterm-helpers {\n    position: absolute;\n    top: 0;\n    /**\n     * The z-index of the helpers must be higher than the canvases in order for\n     * IMEs to appear on top.\n     */\n    z-index: 5;\n}\n\n.xterm .xterm-helper-textarea {\n    padding: 0;\n    border: 0;\n    margin: 0;\n    /* Move textarea out of the screen to the far left, so that the cursor is not visible */\n    position: absolute;\n    opacity: 0;\n    left: -9999em;\n    top: 0;\n    width: 0;\n    height: 0;\n    z-index: -5;\n    /** Prevent wrapping so the IME appears against the textarea at the correct position */\n    white-space: nowrap;\n    overflow: hidden;\n    resize: none;\n}\n\n.xterm .composition-view {\n    /* TODO: Composition position got messed up somewhere */\n    background: #000;\n    color: #FFF;\n    display: none;\n    position: absolute;\n    white-space: nowrap;\n    z-index: 1;\n}\n\n.xterm .composition-view.active {\n    display: block;\n}\n\n.xterm .xterm-viewport {\n    /* On OS X this is required in order for the scroll bar to appear fully opaque */\n    background-color: #000;\n    overflow-y: scroll;\n    cursor: default;\n    position: absolute;\n    right: 0;\n    left: 0;\n    top: 0;\n    bottom: 0;\n}\n\n.xterm .xterm-screen {\n    position: relative;\n}\n\n.xterm .xterm-screen canvas {\n    position: absolute;\n    left: 0;\n    top: 0;\n}\n\n.xterm-char-measure-element {\n    display: inline-block;\n    visibility: hidden;\n    position: absolute;\n    top: 0;\n    left: -9999em;\n    line-height: normal;\n}\n\n.xterm.enable-mouse-events {\n    /* When mouse events are enabled (eg. tmux), revert to the standard pointer cursor */\n    cursor: default;\n}\n\n.xterm.xterm-cursor-pointer,\n.xterm .xterm-cursor-pointer {\n    cursor: pointer;\n}\n\n.xterm.column-select.focus {\n    /* Column selection mode */\n    cursor: crosshair;\n}\n\n.xterm .xterm-accessibility:not(.debug),\n.xterm .xterm-message {\n    position: absolute;\n    left: 0;\n    top: 0;\n    bottom: 0;\n    right: 0;\n    z-index: 10;\n    color: transparent;\n    pointer-events: none;\n}\n\n.xterm .xterm-accessibility-tree:not(.debug) *::selection {\n  color: transparent;\n}\n\n.xterm .xterm-accessibility-tree {\n  font-family: monospace;\n  user-select: text;\n  white-space: pre;\n}\n\n.xterm .xterm-accessibility-tree > div {\n  transform-origin: left;\n  width: fit-content;\n}\n\n.xterm .live-region {\n    position: absolute;\n    left: -9999px;\n    width: 1px;\n    height: 1px;\n    overflow: hidden;\n}\n\n.xterm-dim {\n    /* Dim should not apply to background, so the opacity of the foreground color is applied\n     * explicitly in the generated class and reset to 1 here */\n    opacity: 1 !important;\n}\n\n.xterm-underline-1 { text-decoration: underline; }\n.xterm-underline-2 { text-decoration: double underline; }\n.xterm-underline-3 { text-decoration: wavy underline; }\n.xterm-underline-4 { text-decoration: dotted underline; }\n.xterm-underline-5 { text-decoration: dashed underline; }\n\n.xterm-overline {\n    text-decoration: overline;\n}\n\n.xterm-overline.xterm-underline-1 { text-decoration: overline underline; }\n.xterm-overline.xterm-underline-2 { text-decoration: overline double underline; }\n.xterm-overline.xterm-underline-3 { text-decoration: overline wavy underline; }\n.xterm-overline.xterm-underline-4 { text-decoration: overline dotted underline; }\n.xterm-overline.xterm-underline-5 { text-decoration: overline dashed underline; }\n\n.xterm-strikethrough {\n    text-decoration: line-through;\n}\n\n.xterm-screen .xterm-decoration-container .xterm-decoration {\n	z-index: 6;\n	position: absolute;\n}\n\n.xterm-screen .xterm-decoration-container .xterm-decoration.xterm-decoration-top-layer {\n	z-index: 7;\n}\n\n.xterm-decoration-overview-ruler {\n    z-index: 8;\n    position: absolute;\n    top: 0;\n    right: 0;\n    pointer-events: none;\n}\n\n.xterm-decoration-top {\n    z-index: 2;\n    position: relative;\n}\n\n\n\n/* Derived from vs/base/browser/ui/scrollbar/media/scrollbar.css */\n\n/* xterm.js customization: Override xterm's cursor style */\n.xterm .xterm-scrollable-element > .scrollbar {\n    cursor: default;\n}\n\n/* Arrows */\n.xterm .xterm-scrollable-element > .scrollbar > .scra {\n	cursor: pointer;\n	font-size: 11px !important;\n}\n\n.xterm .xterm-scrollable-element > .visible {\n	opacity: 1;\n\n	/* Background rule added for IE9 - to allow clicks on dom node */\n	background:rgba(0,0,0,0);\n\n	transition: opacity 100ms linear;\n	/* In front of peek view */\n	z-index: 11;\n}\n.xterm .xterm-scrollable-element > .invisible {\n	opacity: 0;\n	pointer-events: none;\n}\n.xterm .xterm-scrollable-element > .invisible.fade {\n	transition: opacity 800ms linear;\n}\n\n/* Scrollable Content Inset Shadow */\n.xterm .xterm-scrollable-element > .shadow {\n	position: absolute;\n	display: none;\n}\n.xterm .xterm-scrollable-element > .shadow.top {\n	display: block;\n	top: 0;\n	left: 3px;\n	height: 3px;\n	width: 100%;\n	box-shadow: var(--vscode-scrollbar-shadow, #000) 0 6px 6px -6px inset;\n}\n.xterm .xterm-scrollable-element > .shadow.left {\n	display: block;\n	top: 3px;\n	left: 0;\n	height: 100%;\n	width: 3px;\n	box-shadow: var(--vscode-scrollbar-shadow, #000) 6px 0 6px -6px inset;\n}\n.xterm .xterm-scrollable-element > .shadow.top-left-corner {\n	display: block;\n	top: 0;\n	left: 0;\n	height: 3px;\n	width: 3px;\n}\n.xterm .xterm-scrollable-element > .shadow.top.left {\n	box-shadow: var(--vscode-scrollbar-shadow, #000) 6px 0 6px -6px inset;\n}\n";
		// \0dsh-css:/Users/jjianfeng/Documents/deepseek-harness/plugins/uniterminal-fork/src/client/tab.module.css.mjs
		var tab_module_css_default = "/* 样式以字符串内联进 lib/client.js，运行时注入 <style data-plugin-css>；\n   与真实插件 @linxin666/dsh-ssh / dsh-better-sidebar 的做法一致。\n   本文件名沿用计划，但类名不做哈希（计划里的 TSX 用的就是这些全局类名）。 */\n\n.uniterminal-pane {\n  /* ===== 设计令牌 =====\n     作用域必须留在 .uniterminal-pane，不能写 :root：这段 CSS 是以 <style> 注入**宿主页面**的，\n     :root 会污染宿主与其它插件。自定义属性会继承，面板内所有子元素都能用。 */\n  /* 字号三级阶梯（台账硬规格）：按钮/小字 13，正文·标签·输入 14，分组标题·面板标题 16 */\n  --ut-font-sm: 13px;\n  --ut-font-md: 14px;\n  --ut-font-lg: 16px;\n  --ut-weight-title: 650;\n  --ut-weight-strong: 600;\n  /* 间距四档：只给文件末尾的布局原语用，既有规则的间距本段一律不动 */\n  --ut-space-1: 4px;\n  --ut-space-2: 8px;\n  --ut-space-3: 12px;\n  --ut-space-4: 16px;\n  /* 圆角：原来 6 种（4 / 6 / 8 / 10 / 12 / 999），收敛成 4 种 */\n  --ut-radius-sm: 4px;\n  --ut-radius-md: 6px;\n  --ut-radius-lg: 10px;\n  --ut-radius-pill: 999px;\n  /* 表格列宽：SFTP 与隧道两张表共用同一组宽度。\n     数值来自两张表的实测列宽（名称/目标列是弹性列，不在这里）。 */\n  --ut-col-size: 88px;\n  --ut-col-mtime: 132px;\n  --ut-col-actions: 52px;\n  --ut-col-mode: 104px;\n  --ut-col-local: 150px;\n  --ut-col-state: 56px;\n  /* 灰阶：与改动前的 α 逐个对应，像素不变 */\n  --ut-gray-60: rgba(128, 128, 128, 0.6);\n  --ut-gray-35: rgba(128, 128, 128, 0.35);\n  --ut-gray-34: rgba(128, 128, 128, 0.34);\n  --ut-gray-28: rgba(128, 128, 128, 0.28);\n  --ut-gray-18: rgba(128, 128, 128, 0.18);\n  --ut-gray-16: rgba(128, 128, 128, 0.16);\n  --ut-gray-08: rgba(128, 128, 128, 0.08);\n  --ut-gray-25: rgba(128, 128, 128, 0.25); /* 进度条轨道 */\n  /* 遮罩与投影黑：5 个 α，与改动前的取值逐个对应 */\n  --ut-scrim-strong: rgba(0, 0, 0, 0.42); /* 确认弹框遮罩 */\n  --ut-scrim-38: rgba(0, 0, 0, 0.38);\n  --ut-scrim-35: rgba(0, 0, 0, 0.35);\n  --ut-scrim-32: rgba(0, 0, 0, 0.32);\n  --ut-scrim-12: rgba(0, 0, 0, 0.12);\n  /* 语义色：与 ts 侧 tokens.ts 同源，CSS 里用宿主变量兜底 */\n  --ut-danger: var(--dsw-alias-label-error, #e5534b);\n  --ut-success: var(--dsw-alias-label-success, #3fb950);\n  /* 面板级自适应边框色：由 currentColor 派生，浅色主题是淡墨、深色主题是淡白。\n     内联样式引用 var(--ut-border)，就不必在每个组件里写主题分支。\n     第一行给不支持 color-mix 的引擎兜底。 */\n  --ut-border: var(--ut-gray-35);\n  --ut-border: color-mix(in srgb, currentColor 22%, transparent);\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  height: 100%;\n  min-height: 0;\n  padding: 12px 14px;\n  color: var(--dsw-alias-label-primary, inherit);\n  font-family: var(--dsw-font-family, system-ui, sans-serif);\n  /* 连接表单浮层用 absolute 贴住面板：没有定位上下文它会跑到视口上去 */\n  position: relative;\n}\n\n/* 提示段落：13px + 0.75 透明——三段里最低的一档，不再和标签同号 */\n.uniterminal-hint {\n  margin: 0;\n  font-size: var(--ut-font-sm);\n  opacity: 0.75;\n}\n\n/* 配置来源说明：紧跟工具条的一行。与 .uniterminal-hint 的差别只有下边距——\n   它要和下面的列表拉开距离，否则会被读成列表的第一行。 */\n.uniterminal-config-note {\n  padding: 0 2px 8px;\n}\n\n/* 表单标签：比正文小一档 + 加粗——层级靠\"字号差 + 字重差\"建立，\n   之前标签、输入值、提示段落全是 14px，眼睛分不出主次。 */\n.uniterminal-pane label {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: var(--ut-font-sm);\n  font-weight: var(--ut-weight-strong);\n  opacity: 0.92;\n}\n\n.uniterminal-pane input {\n  padding: 4px 6px;\n  font: inherit;\n  color: inherit;\n  background: transparent;\n  /* 浅色主题下 #3a3a3a 这种深灰兜底会变成一圈硬描边（\"线框图\"感）。\n     改成由 currentColor 派生的半透明：深浅主题自动适配，不需要写分支。\n     第一行给不支持 color-mix 的引擎兜底。 */\n  border: 1px solid var(--ut-gray-35);\n  border-color: var(--ut-border);\n  border-radius: var(--ut-radius-sm);\n}\n\n.uniterminal-notice {\n  font-size: var(--ut-font-md);\n  color: var(--ut-danger);\n}\n\n/* 成功提示：上面的 .uniterminal-notice 默认是错误红，\n   而「已删除 X」「已导入 N 台主机」「已保存配置」这类**成功反馈**也用它，\n   红字只会被读成\"出错了\"。同特异度靠后写者胜，所以这条必须排在它后面。\n   取值与主机列表的 COLOR_SUCCESS 同一个宿主变量（明暗两套主题都不用分支）。 */\n.uniterminal-notice-ok {\n  color: var(--ut-success);\n}\n\n.uniterminal-terminal {\n  flex: 1;\n  min-height: 0;\n  overflow: hidden;\n}\n\n.uniterminal-terminal .xterm {\n  height: 100%;\n}\n\n/* 视图切换（终端/文件/隧道/外观）：只改字重看不出选中，这里给实体感——\n   选中项有底色 + 内阴影（像按下去），悬停有反馈，未选中降低不透明度。 */\n.uniterminal-viewtab {\n  /* ⚠ 本规则只负责会话栏/视图切换**特有**的那一件事：未选中时变暗（下面的 opacity），\n     选中态见 .uniterminal-viewtab[aria-pressed=\"true\"]。\n     描边 / 背景 / 文字色 / 圆角 / 字号 / 行高 / 内边距 / 光标 / 过渡一律由\n     .uniterminal-pane button 统一决定：它是 (0,1,1)，本条只有 (0,1,0)，\n     在这里再写一遍就是一条**静默失效的死声明**。\n     B4 第四段一次删掉 10 条这样的声明——其中 padding: 2px 9px 从未生效过，\n     真实内边距一直是基础规则的 2px 10px（× 按钮走 .uniterminal-compact，是 2px 6px）。\n     将来若真要给会话栏独立外观，选择器必须抬到 (0,2,0) 以上\n     （例如 .uniterminal-pane button.uniterminal-viewtab），否则又会写成一条死规则。 */\n  opacity: 0.72;\n}\n\n.uniterminal-viewtab:hover {\n  opacity: 1;\n  background: var(--ut-gray-16);\n  background: color-mix(in srgb, currentColor 10%, transparent);\n}\n\n.uniterminal-viewtab:active {\n  background: var(--ut-gray-34);\n  background: color-mix(in srgb, currentColor 22%, transparent);\n}\n\n.uniterminal-viewtab[aria-pressed=\"true\"] {\n  opacity: 1;\n  font-weight: var(--ut-weight-strong);\n  color: var(--dsw-alias-label-primary, inherit);\n  background: var(--ut-gray-28);\n  background: color-mix(in srgb, currentColor 18%, transparent);\n  border-color: var(--ut-gray-60);\n  border-color: color-mix(in srgb, currentColor 55%, transparent);\n  /* 原来这里是黑色内阴影：浅底上像一块脏污。改成\"顶部内高光 + 极淡内阴影\"，\n     由 currentColor 派生，深色主题是微亮边、浅色主题是微暗边。 */\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), inset 0 1px 2px var(--ut-scrim-12);\n  box-shadow: inset 0 1px 0 color-mix(in srgb, currentColor 14%, transparent),\n    inset 0 1px 2px color-mix(in srgb, currentColor 10%, transparent);\n}\n\n/* 已记住密码时输入框的占位符：用绿色提示\"已存好、直接连\"，真正的口令永远不进浏览器。\n   placeholder 的颜色无法用内联样式设置，因此走类名。 */\n.uniterminal-masked::placeholder {\n  color: var(--ut-success);\n  opacity: 0.75;\n  letter-spacing: 1px;\n}\n\n/* 插件面板内的所有按钮（主机列表、连接表单、SFTP、隧道、状态栏…）：\n   与工具栏同一套药丸形，字号统一 13px（--ut-font-sm）。用容器类统一约束，避免逐个按钮写样式。\n   内联的 fontSize/padding 会盖过这里，因此那些按钮的内联样式已同步清掉。 */\n.uniterminal-pane button {\n  /* B4 第四段：这条规则原来写了两遍（后一遍的每条声明都压过前一遍）。合并后只留**生效**的值：\n     padding 2px 10px、border-radius 取药丸；align-self 与 font: inherit 是前一遍的独有声明，\n     上移到这里——font: inherit 必须排在 font-size 之前，否则简写会把字号又还原成继承值。 */\n  align-self: flex-start;\n  padding: 2px 10px;\n  font: inherit;\n  color: inherit;\n  cursor: pointer;\n  background: transparent;\n  /* 浅色主题下 #3a3a3a 这种深灰兜底会变成一圈硬描边（\"线框图\"感）。\n     改成由 currentColor 派生的半透明：深浅主题自动适配，不需要写分支。\n     第一行给不支持 color-mix 的引擎兜底。 */\n  border: 1px solid var(--ut-gray-35);\n  border-color: var(--ut-border);\n  /* 药丸形：按钮高约 19px，999px 会被浏览器收敛成半高，即完全圆头 */\n  border-radius: var(--ut-radius-pill);\n  /* 之前没有 font-size：按钮吃的是浏览器默认的 button 字号（约 13.3px）。\n     试过 11px / 10px 都偏小，最终落在阶梯最低档 13px（--ut-font-sm）——中文清晰、比默认略紧。 */\n  font-size: var(--ut-font-sm);\n  line-height: 1.5;\n  transition: background 120ms ease, opacity 120ms ease;\n}\n\n.uniterminal-pane button:hover:not(:disabled) {\n  background: var(--ut-gray-18);\n  background: color-mix(in srgb, currentColor 11%, transparent);\n}\n\n.uniterminal-pane button:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n\n/* 输入框此前没有字号规则，吃的是浏览器默认（约 13.33px）——比旁边的标签(14px)和按钮(13px)都别扭。\n   统一到正文档；复选框和取色器排除，避免把控件本身撑变形。 */\n.uniterminal-pane input:not([type=\"checkbox\"]):not([type=\"color\"]):not([type=\"radio\"]) {\n  font-size: var(--ut-font-md);\n  /* label 现在是 600，input 的 font: inherit 会跟着变粗，这里显式压回去 */\n  font-weight: 400;\n}\n\n.uniterminal-pane button.uniterminal-hostname:hover {\n  /* 悬停态统一画在整行上（见文件末尾 .uniterminal-hostrow:hover）：\n     按钮只到图标为止，若由它自己画，高亮就断在按钮边界，和右侧动作按钮\"不连通\"。 */\n  background: transparent;\n  border-color: transparent;\n}\n\n/* 主机名后面的 user@host:port 是次要信息：比主机名小一档 */\n\n.uniterminal-hostrow:hover button:not(.uniterminal-hostname),\n.uniterminal-hostrow:focus-within button:not(.uniterminal-hostname),\n.uniterminal-grouprow:hover button,\n.uniterminal-grouprow:focus-within button {\n  opacity: 1;\n  border-color: var(--ut-border);\n}\n\n.uniterminal-hostrow:hover button:not(.uniterminal-hostname):disabled,\n.uniterminal-grouprow:hover button:disabled {\n  opacity: 0.5;\n}\n\n/* 名称定宽（16ch）：让每一行的 user@host:port 落在同一条竖线上。\n   16ch 与 HOST_NAME_MAX=16 对应；超出用省略号，完整名字在 title 里。 */\n.uniterminal-pane .uniterminal-hostname-text {\n  display: inline-block;\n  width: 16ch;\n  flex: 0 0 auto;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  vertical-align: middle;\n}\n\n/* 16ch：与 HOST_NAME_MAX=16 对应（名称上限也随之收窄）。 */\n\n/* 明细列定宽 16ch：明细长短不一，不定宽时图标与动作按钮会逐行浮动；\n   定宽后它们永远落在同一条竖线上。图标列本身不再定宽（见 .uniterminal-hosticons）。 */\n.uniterminal-pane .uniterminal-hostdetail {\n  /* 一条规则说清：定宽 16ch + 省略号 + 紧跟名称。\n     此前这里是三条同选择器的规则互相覆盖（定宽被 flex:1 1 auto 盖掉过），\n     正是\"CSS 改了却不生效\"的典型伏笔，已合并。 */\n  flex: 0 0 auto;\n  width: 16ch;\n  margin-left: 6px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: var(--ut-font-sm);\n  opacity: 0.65;\n}\n\n.uniterminal-pane .uniterminal-hosticons {\n  /* 不再定宽：宽度由图标自己决定。定宽（曾用 6ch / 4ch）会在只有一个图标时留下一截空白，\n     用户看就是\"盾牌和钥匙之间空了一大块\"。间距靠 gap，两个图标之间只有 2px。 */\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  flex: 0 0 auto;\n  margin-left: 3px;\n}\n\n/* 主机行里的主机名按钮：B4 第四段把本来写成 3 条的同选择器规则合并成这一条。\n   后两条压掉了前一条的 gap: 6px，合并只留生效的 gap: 0。 */\n.uniterminal-pane button.uniterminal-hostname {\n  /* 主机行里的主机名：正文档 14px + 600。\n     一行里\"主机名 / root@… / 已记住\"此前全是 13px，既没有主次，也比表单里的值小一档。\n     选择器带 .uniterminal-pane 前缀，才压得过 .uniterminal-pane button 里的 13px。 */\n  font-size: var(--ut-font-md);\n  font-weight: var(--ut-weight-strong);\n  padding: 3px 10px;\n  /* 主机行是**列表项**，不是输入框：不要常驻描边。\n     常驻边框会让一行看起来是\"一个表单控件\"，浅色主题下整页像线框图。\n     悬停时才浮出一道极淡的边，层级靠留白与字重表达。 */\n  border-color: transparent;\n  border-radius: var(--ut-radius-md);\n  /* 名称按钮内部改成 flex：名称定宽一格、明细可压缩并显示省略号。\n     之前是纯 inline 流——名称格 20ch 一占，明细就被按钮的 overflow:hidden 裁掉半截（实测截图如此）。 */\n  display: flex;\n  align-items: center;\n  min-width: 0;\n  /* 间距全部由上面的 margin 决定，不再叠加 flex gap */\n  gap: 0;\n}\n\n/* 行占满宽度：靠右的动作按钮只有在行宽一致时才落在同一条竖线上。\n   之前行宽由内容撑开，带图标的那行更宽，按钮就右移了十几像素。 */\n.uniterminal-hostrow,\n.uniterminal-grouprow {\n  width: 100%;\n  box-sizing: border-box;\n}\n\n/* 悬停/聚焦画在**整行**上：从名称一直包到最右的「删除」，与动作按钮连成一体。\n   用 box-shadow 而不是 border 画 1px 轮廓——border 会挤动布局，阴影不会。 */\n.uniterminal-pane .uniterminal-hostrow:hover,\n.uniterminal-pane .uniterminal-hostrow:focus-within {\n  background: var(--ut-gray-08);\n  background: color-mix(in srgb, currentColor 8%, transparent);\n  box-shadow: 0 0 0 1px var(--ut-gray-28);\n  box-shadow: 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent);\n  border-radius: var(--ut-radius-md);\n}\n\n/* ===== 浮层表面：不透明画布（原来写了 4 遍，合并成这一条）=====\n   玻璃/毛玻璃主题会把层色定义成**半透明**：直接用它会让背后的主机列表透上来，字看不清。\n   这里先铺一层不透明的 Canvas，再把主题色作为渐变叠上去——\n   主题色是透明时得到 Canvas + 主题色薄涂，是不透明时就是它本身；两种主题都不透底。\n   ⚠ .uniterminal-modal / .uniterminal-overlay-panel / .uniterminal-select-list /\n   .uniterminal-context-menu 这 4 条规则里**不要**再写 background-color / background-image：\n   它们唯一的来源就是这条分组规则。文字色仍由各自规则里的 color: inherit 决定。 */\n.uniterminal-modal,\n.uniterminal-overlay-panel,\n.uniterminal-select-list,\n.uniterminal-context-menu,\n.uniterminal-add-menu-panel {\n  background-color: Canvas;\n  background-image: linear-gradient(var(--dsw-alias-bg-layer-2, transparent), var(--dsw-alias-bg-layer-2, transparent));\n}\n\n/* 确认弹框：fixed 相对视口，祖先的 overflow 裁不到它。\n   背景用宿主的层色变量，取不到时回落到系统色 Canvas（浅/深主题各自正确）。 */\n.uniterminal-modal-backdrop {\n  /* 铺满视口，**不带任何计算出来的坐标**。\n     踩过的两种错法：\n     ① fixed + 测量出的视口坐标：主题在祖先上加 transform/backdrop-filter 会给 fixed 造新包含块，\n        坐标被当成\"相对祖先\"，弹框跑到屏幕外（\"点删除没反应\"）；\n     ② absolute + inset:0：贴到了被主题撑得很大的祖先，弹框被推到窗口角落。\n     现在只有 inset:0 —— 有 transform 祖先就铺满那个祖先，没有就铺满视口，两种都不会跑偏。 */\n  position: absolute;\n  inset: 0;\n  z-index: 90;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 16px;\n  background: var(--ut-scrim-strong);\n}\n\n.uniterminal-modal {\n  width: min(320px, 100%);\n  box-sizing: border-box;\n  color: inherit;\n  border: 1px solid var(--ut-border);\n  border-radius: var(--ut-radius-lg);\n  padding: 16px;\n  box-shadow: 0 12px 32px var(--ut-scrim-35);\n  font-size: var(--ut-font-md);\n}\n\n.uniterminal-modal-title {\n  font-size: var(--ut-font-lg);\n  font-weight: var(--ut-weight-strong);\n  margin-bottom: 8px;\n}\n\n.uniterminal-modal-text {\n  font-size: var(--ut-font-sm);\n  opacity: 0.8;\n  line-height: 1.6;\n  margin-bottom: 16px;\n}\n\n.uniterminal-modal-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n}\n\n/* 危险操作的悬停态：平时与普通按钮无异（不抢注意力），\n   鼠标移上去立刻转红字 + 警示底色，提示\"按下之后不可恢复\"。\n   :not(:disabled) 保证禁用时不会出现\"看起来能删\"的假象。 */\n.uniterminal-pane button.uniterminal-danger-on-hover:hover:not(:disabled) {\n  color: var(--ut-danger);\n  background: color-mix(in srgb, var(--ut-danger) 16%, transparent);\n  border-color: color-mix(in srgb, var(--ut-danger) 45%, transparent);\n}\n\n/* 勾选行统一形态：横向排列、勾选框在左、标签紧随其后。\n   .uniterminal-pane label 默认是竖向（label 在上、输入框在下），\n   显式覆盖 flexDirection 才能得到\"勾选框 + 文字\"的横排；\n   四行（使用密码/使用私钥/记住密码/保存私钥路径）共用这一处，尺寸与过渡不再各写一份。 */\n.uniterminal-pane label.uniterminal-check {\n  display: inline-flex;\n  flex-direction: row;\n  align-items: center;\n  gap: 8px;\n  font-size: var(--ut-font-md);\n  font-weight: 500;\n  cursor: pointer;\n  user-select: none;\n  transition: opacity 120ms ease;\n}\n\n.uniterminal-pane label.uniterminal-check input[type=\"checkbox\"] {\n  width: 15px;\n  height: 15px;\n  margin: 0;\n  padding: 0;\n  accent-color: var(--dsw-alias-brand-primary, currentColor);\n  cursor: pointer;\n  transition: transform 120ms ease;\n}\n\n/* 按下时轻微回弹：与全站按钮的\"可点\"反馈保持一致 */\n.uniterminal-pane label.uniterminal-check:active input[type=\"checkbox\"]:not(:disabled) {\n  transform: scale(0.9);\n}\n\n/* 禁用态由 :has 判断，调用处不必各自写 opacity */\n.uniterminal-pane label.uniterminal-check:has(input:disabled) {\n  opacity: 0.5;\n  cursor: default;\n}\n\n/* 分组标题：历史数据里可能有超长名字（旧上限是 64），显示层也必须能收住。 */\n\n/* 分组标题定宽：与 NAME_MAX=16 对齐。\n   不限宽时，\"ssh 导入\" 和 \"demo-group\" 长度不同，后面的\n   「· N 台 / 颜色 / 清除颜色 / 重命名 / 删除分组」就会逐行左移，永远排不齐。 */\n.uniterminal-pane .uniterminal-group-title {\n  display: inline-block;\n  flex: 0 0 auto;\n  width: 16ch;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  text-align: left;\n  /* 台账的三级阶梯里，分组标题是最高的 16px 档（此前一直是 13px，从未落地） */\n  font-size: var(--ut-font-lg);\n  font-weight: var(--ut-weight-title);\n}\n\n/* 连接表单浮层：占侧栏约八成宽，高度留出一圈边距，表单在面板内部滚动。\n   面板内的间距比整页时更紧，目的是让 12 个字段尽量一屏放下，而不是一进来就要滚。 */\n.uniterminal-overlay {\n  position: absolute;\n  inset: 0;\n  z-index: 40;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 4%;\n  background: var(--ut-scrim-32);\n}\n\n.uniterminal-overlay-panel {\n  /* 四个浮层（连接 / 编辑 / 移入分组 / 新建分组）共用这一份规格：\n     之前面板没有 display/gap，子元素间距全靠各自默认值凑，三处各不相同。 */\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  width: 80%;\n  max-height: 92%;\n  overflow-y: auto;\n  box-sizing: border-box;\n  padding: 14px 16px;\n  border: 1px solid var(--ut-border);\n  border-radius: var(--ut-radius-lg);\n  color: inherit;\n  box-shadow: 0 16px 40px var(--ut-scrim-38);\n}\n\n/* 面板标题：所有浮层的第一行 */\n.uniterminal-overlay-panel > div:first-child {\n  font-size: var(--ut-font-lg);\n  font-weight: var(--ut-weight-title);\n}\n\n/* 字段与控件：与既有 label/input 规则同源，只统一尺寸 */\n.uniterminal-overlay-panel label {\n  gap: 4px;\n  font-size: var(--ut-font-sm);\n  font-weight: var(--ut-weight-strong);\n  opacity: 0.92;\n}\n\n.uniterminal-overlay-panel input,\n.uniterminal-overlay-panel select {\n  padding: 5px 8px;\n  font: inherit;\n  color: inherit;\n  background: transparent;\n  border: 1px solid var(--ut-border);\n  border-radius: var(--ut-radius-sm);\n}\n\n.uniterminal-overlay-panel select {\n  /* 保留原生下拉箭头：上一版写了 appearance:none 却忘了补自定义箭头，\n     结果下拉框看起来就是一行纯文本（用户实报\"方框消失、没有下拉提示\"）。 */\n  width: 100%;\n  cursor: pointer;\n  /* 底色比面板略深/略浅一点，让它在视觉上是个可点的控件而不是静态文字 */\n  background: color-mix(in srgb, currentColor 6%, transparent);\n}\n\n.uniterminal-overlay-panel select:focus-visible {\n  outline: 2px solid color-mix(in srgb, currentColor 35%, transparent);\n  outline-offset: 1px;\n}\n\n.uniterminal-overlay-panel button {\n  padding: 4px 10px;\n}\n\n/* 面板内收紧：字段间距与提示字号都小一档——字号收在阶梯最低档 13px。\n   这条曾经原样重复写了两次（同一选择器、同一组声明），现在只留一处。 */\n.uniterminal-overlay-panel .uniterminal-hint {\n  font-size: var(--ut-font-sm);\n  margin: 0;\n}\n\n.uniterminal-overlay-panel input:not([type=\"checkbox\"]):not([type=\"color\"]) {\n  padding: 4px 8px;\n}\n\n.uniterminal-hostrow {\n  gap: 2px;\n}\n\n/* 自绘下拉：颜色全部走主题变量，深色主题下不会再出现\"白底浅字\"。\n   原生 <select> 的弹出层由浏览器绘制、不继承这些变量，是这次换掉它的原因。 */\n.uniterminal-select {\n  position: relative;\n  width: 100%;\n}\n\n.uniterminal-select-button {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  width: 100%;\n  box-sizing: border-box;\n  padding: 5px 8px;\n  font: inherit;\n  color: inherit;\n  text-align: left;\n  cursor: pointer;\n  background: color-mix(in srgb, currentColor 6%, transparent);\n  border: 1px solid var(--ut-border);\n  border-radius: var(--ut-radius-sm);\n}\n\n.uniterminal-select-value {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.uniterminal-select-caret {\n  flex: 0 0 auto;\n  opacity: 0.7;\n}\n\n.uniterminal-select-list {\n  /* 在流内展开，不用 absolute：\n     面板本身是滚动容器（overflow-y: auto），绝对定位的列表会被面板裁掉，\n     而且会跟着内容滚。放在流里由面板统一滚动，永远不会被切边。 */\n  margin-top: 4px;\n  max-height: 200px;\n  overflow-y: auto;\n  padding: 4px;\n  color: inherit;\n  border: 1px solid var(--ut-border);\n  border-radius: var(--ut-radius-md);\n  box-shadow: 0 10px 24px var(--ut-scrim-35);\n}\n\n.uniterminal-select-option {\n  display: block;\n  width: 100%;\n  box-sizing: border-box;\n  padding: 5px 8px;\n  font: inherit;\n  color: inherit;\n  text-align: left;\n  cursor: pointer;\n  background: transparent;\n  border: none;\n  border-radius: var(--ut-radius-sm);\n}\n\n.uniterminal-select-option:hover,\n.uniterminal-select-option:focus-visible {\n  background: color-mix(in srgb, currentColor 12%, transparent);\n}\n\n.uniterminal-select-option[aria-selected=\"true\"] {\n  background: color-mix(in srgb, currentColor 18%, transparent);\n  font-weight: var(--ut-weight-strong);\n}\n\n/* 浮层表面的配色规则（重要，别再拆开）：\n   背景取自宿主的层色变量链，**文字一律 inherit**——\n   继承的是它所在面板的文字色，与那块表面本来就是一对；\n   若背景取别名、文字取系统色，遇到\"只改了背景\"的彩色皮肤就会出现深底黑字/浅底白字。 */\n\n/* 搜索框：与工具栏按钮同一行、同一高度；放大镜在左，清空按钮在右。\n   （原先工具栏最后一个元素是「新建分组」，用户在它右边画了红框提需求） */\n.uniterminal-search {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  margin-left: auto;\n  padding: 0 6px;\n  border: 1px solid var(--ut-border);\n  border-radius: var(--ut-radius-sm);\n}\n\n.uniterminal-search input {\n  width: 160px;\n  padding: 4px 2px;\n  border: none;\n  background: transparent;\n  font: inherit;\n  color: inherit;\n}\n\n.uniterminal-search input:focus {\n  outline: none;\n}\n\n.uniterminal-search-icon {\n  /* 内联 SVG 而不是 emoji：字形跨机器一致，且跟随 currentColor */\n  display: inline-flex;\n  align-items: center;\n  opacity: 0.7;\n}\n\n.uniterminal-search button {\n  padding: 0 4px;\n  border: none;\n  background: transparent;\n  cursor: pointer;\n}\n\n/* 工具栏：窗口一窄，按钮文字会被\"按字折行\"（\"手动连接\"竖排成四行），非常难看。\n   规则分三档：\n   ① 按钮与标签一律 nowrap、不参与收缩（flex: 0 0 auto）；\n   ② 搜索框是唯一可收缩的元素，先让它变窄；\n   ③ 容器允许换行——但换的是整个按钮，不是按钮里的字。 */\n.uniterminal-toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n}\n\n/* B4 第四段：同选择器的两条规则合并成这一条（flex / white-space 在前，align-self 在后，\n   顺序与合并前一致，谁赢谁不赢都没变）。 */\n.uniterminal-toolbar > button {\n  flex: 0 0 auto;\n  white-space: nowrap;\n  /* 工具栏按钮垂直居中：.uniterminal-pane button 的 align-self: flex-start\n     与本选择器同特异度（0,1,1）却写在前面，会盖掉容器的 align-items: center，\n     按钮于是顶对齐。这条只补 align-self，不动上面那条规则的任何声明。 */\n  /* B4 第四段：同选择器的两条已在本次合并——上面那句里的\"上面那条规则\"就是本规则里的\n     flex / white-space 两行，它们仍排在 align-self 之前，胜者不变。 */\n  align-self: center;\n}\n\n.uniterminal-toolbar .uniterminal-search {\n  /* 唯一可收缩的元素；min-width 设为 0，窄到极点也不把整行撑出去 */\n  flex: 1 1 140px;\n  min-width: 0;\n  margin-left: auto;\n}\n\n.uniterminal-toolbar .uniterminal-search input {\n  width: 100%;\n  min-width: 0;\n}\n\n/* 「＋ 添加」下拉：把手动连接 / 添加主机 / 新建分组收成一个入口，顶栏只留一个添加按钮。 */\n.uniterminal-add-menu {\n  position: relative;\n  flex: 0 0 auto;\n}\n\n.uniterminal-add-summary {\n  display: inline-flex;\n  align-items: center;\n  align-self: center;\n  padding: 2px 10px;\n  border: 1px solid var(--ut-border);\n  border-radius: var(--ut-radius-pill);\n  font-size: var(--ut-font-sm);\n  line-height: 1.5;\n  white-space: nowrap;\n  cursor: pointer;\n  user-select: none;\n}\n\n.uniterminal-add-summary:hover,\n.uniterminal-add-menu[open] > .uniterminal-add-summary {\n  background: var(--ut-gray-18);\n  background: color-mix(in srgb, currentColor 11%, transparent);\n}\n\n.uniterminal-add-summary::-webkit-details-marker {\n  display: none;\n}\n\n.uniterminal-add-menu-panel {\n  position: absolute;\n  z-index: 20;\n  top: calc(100% + 4px);\n  left: 0;\n  display: flex;\n  flex-direction: column;\n  min-width: 120px;\n  padding: 4px;\n  border: 1px solid var(--ut-border);\n  border-radius: var(--ut-radius-md);\n  box-shadow: 0 10px 24px var(--ut-scrim-35);\n}\n\n.uniterminal-add-menu-panel > button {\n  width: 100%;\n  text-align: left;\n}\n\n/* 左栏标题右端的菜单：向左展开，别伸出 220px 的会话栏 */\n.uniterminal-connection-headline .uniterminal-add-menu-panel {\n  left: auto;\n  right: 0;\n}\n\n.uniterminal-pane button.uniterminal-connection-connecting:disabled {\n  cursor: progress;\n  color: var(--ut-success);\n  border-color: var(--ut-success);\n}\n\n.uniterminal-pane button.uniterminal-connection-failed {\n  color: var(--ut-danger);\n  border-color: var(--ut-danger);\n}\n\n.uniterminal-connection-card-error {\n  color: var(--ut-danger);\n  font-size: var(--ut-font-sm);\n}\n\n/* 面板内所有按钮与标签都不折字：宁可省略号，也不要竖排 */\n.uniterminal-pane button,\n.uniterminal-pane label {\n  white-space: nowrap;\n}\n\n/* B4 第四段：下面四条注释各自描述的规则，原本是同一个选择器的 4 条规则，\n   现在合并成这一条；声明只留生效值（flex 取最后生效的 0 0 auto，\n   padding / min-width / 省略号 / 透明度 / 描边与过渡全部保留）。 */\n/* 行内动作按钮：默认\"安静\"——无描边、降不透明度；鼠标移到该行（或键盘聚焦）才浮现描边与语义色。\n   一行 4 个按钮 × N 行，常驻描边会铺出几十个框，颜色也被稀释；\n   让红/绿只在关注某行时出现，信息量才回来。内联语义色保留，靠不透明度压暗。 */\n/* 动作按钮在极窄窗口下不再硬撑：允许压缩并显示省略号，完整文字在 title 里。 */\n/* 行内动作按钮收紧：原先 padding 4px 12px + 行 gap 6px，\n   字与字之间被撑到约 26px，看着很散。收紧到 7px 内边距 + 4px 间距后约 18px，\n   既不再空旷，也留得住悬停时那一圈描边（再小就会互相挤压）。 */\n/* 行内动作：不参与收缩。窗口窄时按钮保持完整字，\n   宁可让整行内容被挤压（超长的主机名早已有省略号兜底），也不要出现\"编…\"\"测…\"。 */\n.uniterminal-hostrow button:not(.uniterminal-hostname),\n.uniterminal-grouprow button {\n  border-color: transparent;\n  opacity: 0.55;\n  transition: opacity 120ms ease, border-color 120ms ease, background 120ms ease;\n  flex: 0 0 auto;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  padding: 3px 5px;\n}\n\n/* 右键菜单：相对面板定位（面板是定位上下文），不依赖视口。\n   不透明背景 + 主题文字色，避免玻璃主题下透底看不清。 */\n.uniterminal-context-menu {\n  position: absolute;\n  z-index: 80;\n  min-width: 132px;\n  padding: 4px;\n  /* 不透明画布（Canvas + 主题色薄涂）见上方「浮层表面」分组规则，这里不再重写 */\n  color: inherit;\n  border: 1px solid var(--ut-border);\n  border-radius: var(--ut-radius-lg);\n  box-shadow: 0 12px 28px var(--ut-scrim-32);\n}\n\n/* 右键菜单项：外观必须由菜单自己说了算。\n   旧选择器 .uniterminal-context-item 只有 (0,1,0)，压不过 .uniterminal-pane button (0,1,1)，\n   菜单项于是继承了面板按钮的描边（1px solid）与药丸圆角（999px）——\n   真机上显示成\"一摞按钮\"而不是菜单。\n   现在选择器抬到 (0,2,0)，并把外观**完整地**自己声明一遍：\n   字号也写死，免得又被面板按钮规则盖掉。 */\n.uniterminal-context-menu .uniterminal-context-item {\n  display: block;\n  width: 100%;\n  box-sizing: border-box;\n  /* 5px 改成 6px：菜单项挤在一起观感差，要留一点呼吸 */\n  padding: 6px 10px;\n  font-size: var(--ut-font-sm);\n  font-family: inherit;\n  color: inherit;\n  text-align: left;\n  cursor: pointer;\n  background: transparent;\n  border: none;\n  border-radius: var(--ut-radius-sm);\n  white-space: nowrap;\n  transition: background 120ms ease;\n}\n\n/* 悬停/聚焦底色：也要压过 .uniterminal-pane button:hover:not(:disabled)（(0,3,1)），\n   所以照抄面板按钮的 :not(:disabled) 写法，把类名级抬到 4，底色才由菜单说了算。 */\n.uniterminal-context-menu .uniterminal-context-item:hover:not(:disabled),\n.uniterminal-context-menu .uniterminal-context-item:focus-visible:not(:disabled) {\n  background: color-mix(in srgb, currentColor 12%, transparent);\n}\n\n.uniterminal-context-menu .uniterminal-context-item:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n\n/* 菜单项的可见焦点圈（B5）：焦点是靠脚本送进菜单的（打开即落在第一项），\n   没有原生焦点环可依赖；上面那条底色只有 12% 的薄涂，浅色/玻璃主题下几乎看不出焦点在哪一项。\n   这里**追加**一圈描边（只新增声明，不改上面既有的底色规则），让键盘用户看得见自己停在哪。 */\n.uniterminal-context-menu .uniterminal-context-item:focus-visible {\n  outline: 2px solid color-mix(in srgb, currentColor 45%, transparent);\n  outline-offset: -2px;\n}\n\n/* ===== 布局原语（layout primitives）：由 .tsx 侧使用，不要在本文件里删 =====\n   本段只**新建**类，不去改任何 .tsx：下一段才把 UniterminalTab / HostListView /\n   SftpPanel / … 里 176 处内联样式换成这些 className。\n   数值一律走顶部令牌（字号 / 间距 / 字重），这里不再写死 px——否则等于把硬编码搬个地方。\n   ⚠ 不要给 button 用：按钮的外观（药丸圆角 --ut-radius-pill、13px 字号、内边距）\n   由 .uniterminal-pane button 统一决定。这些类的特异度只有 (0,1,0)，本来就压不过它。 */\n\n/* 一行横排：display:flex + align-items:center + gap:8px\n   替代内联的 display:\"flex\"（47 处）× alignItems:\"center\"（33 处）× gap:8（30 处） */\n.uniterminal-row {\n  display: flex;\n  align-items: center;\n  gap: var(--ut-space-2);\n}\n\n/* 同 .uniterminal-row 但**不带 gap**：原来只写了 display + alignItems 的地方用它 */\n.uniterminal-row-tight {\n  display: flex;\n  align-items: center;\n}\n\n/* 竖排：替代 flexDirection:\"column\"（14 处） */\n.uniterminal-col {\n  display: flex;\n  flex-direction: column;\n}\n\n/* 允许换行：替代 flexWrap:\"wrap\"（12 处） */\n.uniterminal-wrap {\n  flex-wrap: wrap;\n}\n\n/* 弹性吃掉剩余宽度**且**允许收缩：minWidth:0 与 flex:\"1 1 auto\" 几乎总是成对出现，\n   合并成一条（替代 flex:\"1 1 auto\" 8 处 + 与之配套的 minWidth:0）。单独要 minWidth:0 用 .uniterminal-shrink */\n.uniterminal-grow {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n/* 只允许收缩、不长大：替代单独写的 minWidth:0 */\n.uniterminal-shrink {\n  min-width: 0;\n}\n\n/* 交叉轴居中：替代 alignSelf:\"center\"（13 处） */\n.uniterminal-self-center {\n  align-self: center;\n}\n\n/* 半粗强调：替代 fontWeight:600（10 处）。分组标题那种 650 走 --ut-weight-title，不用这个类 */\n.uniterminal-strong {\n  font-weight: var(--ut-weight-strong);\n}\n\n/* 阶梯最低档 13px：替代 fontSize:13（20 处） */\n.uniterminal-small {\n  font-size: var(--ut-font-sm);\n}\n\n/* 正文档 14px：标签、输入值、正文 */\n.uniterminal-body {\n  font-size: var(--ut-font-md);\n}\n\n/* 单行省略：替代 overflow:\"hidden\" + textOverflow:\"ellipsis\" + whiteSpace:\"nowrap\" 这套三连 */\n.uniterminal-ellipsis {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* 右对齐：替代 textAlign:\"right\" */\n.uniterminal-right {\n  text-align: right;\n}\n\n/* 长串强制断行（URL / 密钥 / 指纹）：替代 wordBreak:\"break-all\" */\n.uniterminal-break {\n  word-break: break-all;\n}\n\n/* ===== B4 第三段：按钮修饰类 + 剩余常用类（只追加，不改上面任何一条规则） =====\n   ⚠ 本段的类仍然**不写死 px**：间距/字号/圆角一律走顶部令牌。 */\n\n/* --- 按钮修饰类：两层选择器 (0,2,1) ---\n   .uniterminal-pane button 是 (0,1,1)，单类原语 (0,1,0) 压不过它——所以按钮上的\n   align-self / padding 只能靠**带 .uniterminal-pane 前缀**的类来接管，不需要 !important。\n   ⚠ 这些类只碰 align-self 与 padding：字号 13px、药丸圆角 999px 是测试锁死的契约，\n   在这里写 font-size / border-radius 等于把契约改了。 */\n\n/* 交叉轴居中：替代按钮上的 alignSelf:\"center\" */\n.uniterminal-pane button.uniterminal-self-center {\n  align-self: center;\n}\n\n/* 会话栏的 × 与「＋」：默认 2px 10px 把这些药丸撑得太开 */\n.uniterminal-pane button.uniterminal-compact {\n  padding: 2px 6px;\n}\n\n/* 显示 / 隐藏密码与口令、主题模式：文字比 × 长，内边距各多 2px */\n.uniterminal-pane button.uniterminal-compact-wide {\n  padding: 2px 8px;\n}\n\n/* --- 面板骨架与容器 --- */\n\n/* 允许在 flex 列里收缩：替代面板骨架上的 minHeight:0。\n   （注意与 .uniterminal-shrink 区分：那个是 min-width） */\n.uniterminal-fill {\n  min-height: 0;\n}\n\n/* 竖排 + gap 8：替代\"列容器再补一个 gap:8\"。与 .uniterminal-col 同源，\n   多出来的只是间距——所以新代码直接用这个，不必再写 .uniterminal-col + 内联 gap */\n.uniterminal-col-gap {\n  display: flex;\n  flex-direction: column;\n  gap: var(--ut-space-2);\n}\n\n/* 弹性吃掉剩余宽度，但**不带 min-width:0**：表单控件（输入框 + 旁边的按钮）需要它。\n   不要换成 .uniterminal-grow——那里多了 min-width:0，长占位符的输入框会一路缩到挤掉按钮 */\n.uniterminal-flex-auto {\n  flex: 1 1 auto;\n}\n\n/* 标题行：左标题、右动作 */\n.uniterminal-between {\n  justify-content: space-between;\n}\n\n/* 不参与伸缩：会话栏、工具栏这类\"永远占满自己那一行\"的容器 */\n.uniterminal-fixed {\n  flex: 0 0 auto;\n}\n\n/* 左对齐：就地提示（notice）在浮层里默认会被居中 */\n.uniterminal-left {\n  text-align: left;\n}\n\n/* 横幅外壳：一组内容装进一个淡框（旧版导入提示、会话孤儿提示、外观保存提示） */\n.uniterminal-banner {\n  padding: var(--ut-space-2);\n  border: 1px solid var(--ut-border);\n  border-radius: var(--ut-radius-sm);\n}\n\n/* --- 表格列宽 --- */\n\n.uniterminal-col-size {\n  width: var(--ut-col-size);\n}\n\n.uniterminal-col-mtime {\n  width: var(--ut-col-mtime);\n}\n\n.uniterminal-col-actions {\n  width: var(--ut-col-actions);\n}\n\n.uniterminal-col-mode {\n  width: var(--ut-col-mode);\n}\n\n.uniterminal-col-local {\n  width: var(--ut-col-local);\n}\n\n.uniterminal-col-state {\n  width: var(--ut-col-state);\n}\n\n/* --- 进度条 --- */\n\n/* 轨道：高度/圆角/底色固定，宽度由外层决定 */\n.uniterminal-progress-track {\n  height: 4px;\n  border-radius: 2px;\n  background: var(--ut-gray-25, rgba(128, 128, 128, 0.25));\n  overflow: hidden;\n}\n\n/* 填充：宽度是数据（已传字节），仍然留内联 */\n.uniterminal-progress-fill {\n  height: 100%;\n}\n\n/* ===== 常驻 live region 的容器（B5 无障碍）=====\n   读屏软件只在**内容变化**时播报；节点刚插入的那一刻往往被漏掉，\n   所以 `{err && <div role=\"alert\">…}` 其实播不出去。外层容器永远留在 DOM 里，\n   只有里面的文字会变——播报才有东西可播。\n   本类只做一件事：**这一刻还没有内容时不占流内位置**。\n   面板根是 .uniterminal-pane（flex + gap 8px）、浮层是 .uniterminal-overlay-panel\n   （flex + gap 10px）：一个空 div 也是一个 flex 子项，gap 会凭空多出一整段间距；\n   而 .uniterminal-notice 自带内边距与描边，空着就更显眼。\n   :empty 时只把它挪出流（绝对定位 + 1px），**绝不用\"不可见\"来藏 live region**：\n   把 display / visibility 置成不可见、或加 aria-hidden，读屏软件就干脆收不到内容变化，\n   这一整轮改动也就白做了。（本规则里没有任何一条声明影响可见性或无障碍树。）\n   有文字时本规则不生效，容器退回普通块级，里面的 .uniterminal-notice 原样显示。 */\n.uniterminal-live:empty {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n\n/* ===== B5 无障碍第三段：「更多操作」按钮的显形规则（只追加，不改上面任何一条规则）=====\n\n   菜单以前只有右键能开，纯键盘用户根本进不去那一排动作（WCAG 2.1.1 的硬失败）。\n   补的入口是一个**静止时不可见**的按钮：面板外观不变，但它必须仍然在 Tab 序列里。\n\n   ⚠ 隐藏只能用 opacity：display: none / visibility: hidden 会把元素移出 Tab 序列\n   与无障碍树，键盘用户就永远聚焦不到它——整轮的改动等于白做。\n   （opacity: 0 仍然可聚焦、可被读屏读到，只是看不见。）\n\n   ⚠ 选择器必须带 .uniterminal-pane 前缀抬到 (0,2,0) 以上：\n   .uniterminal-pane button 是 (0,1,1)，单类 (0,1,0) 会被它压死，\n   于是 opacity 写成一条静默失效的死声明——这正是 B4-4 刚清理过的坑。 */\n\n.uniterminal-pane .uniterminal-row-more {\n  opacity: 0;\n  transition: background 120ms ease, opacity 120ms ease;\n}\n\n/* 行被悬停、或行内有焦点（Tab 进来 / 键盘唤出菜单后）才显形 */\n.uniterminal-pane .uniterminal-hostrow:hover .uniterminal-row-more,\n.uniterminal-pane .uniterminal-hostrow:focus-within .uniterminal-row-more,\n.uniterminal-pane .uniterminal-grouprow:hover .uniterminal-row-more,\n.uniterminal-pane .uniterminal-grouprow:focus-within .uniterminal-row-more {\n  opacity: 1;\n}\n\n/* ===== B5 无障碍第四段：SFTP 文件名的「选中」按钮（只追加，不改上面任何一条规则）=====\n\n   文件行原来是 <div onClick>：「选中」只能靠点行，而删除（removeSelected）又依赖选中项，\n   纯键盘用户进得去这一屏，却选不中任何文件 —— WCAG 2.1.1 的硬失败。\n   文件名换成 button 把这条动作接进 Tab 序列，外观必须与原来的 span 一模一样：\n   左对齐、单行省略、不撑满、没有描边也没有药丸。\n\n   ⚠ 选择器抬到 (0,2,0)：.uniterminal-pane button 是 (0,1,1)，单类 (0,1,0) 会被它压死，\n   padding / 药丸圆角 / 13px 字号 / 1px 描边会全数回来，文件名当场变成一颗胶囊。 */\n\n.uniterminal-pane .uniterminal-file-name {\n  border: none;\n  background: transparent;\n  padding: 0;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  border-radius: var(--ut-radius-sm);\n  /* 省略三件套：与原来的 .uniterminal-ellipsis 同一份写法 */\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* 悬停底色对它是多余的：整行自己已经有高亮（背景画在行容器上）。\n   .uniterminal-pane button:hover:not(:disabled) 是 (0,3,1)，\n   所以这里带上 :not(:disabled) 抬到 (0,4,0) 才压得住。 */\n.uniterminal-pane .uniterminal-file-name:hover:not(:disabled) {\n  background: transparent;\n}\n\n/* ===== 资产化第二段：收藏星标 / 状态芯片 / 巡检抽屉（只追加，不改上面任何一条规则）===== */\n\n/* 收藏星标：★ 与 ☆ 是同一对字形，宽度本来就一致；这里再钉死一个小方块，\n   让它在\"切换收藏\"前后不因为字宽变化而挪动，右侧芯片与动作按钮也就不会跟着漂。\n   选择器带 .uniterminal-pane 前缀与 button：.uniterminal-pane button 是 (0,1,1)，\n   单类 (0,1,0) 写的 align-self / padding 会是一条静默失效的死声明。 */\n.uniterminal-pane button.uniterminal-favorite {\n  flex: 0 0 auto;\n  width: 20px;\n  min-width: 20px;\n  box-sizing: border-box;\n  padding: 2px 0;\n  align-self: center;\n  text-align: center;\n}\n\n/* 行内状态芯片：**固定宽度**是这一块的契约——「未测试」三个字与「✗ 密码不正确」长度差一倍，\n   不定宽的话每一行右侧的动作按钮都会随文字长短左右跳。超长原因由省略号收住，\n   完整原文在 title 与巡检抽屉里。\n   选择器 (0,2,1)：压过 .uniterminal-pane button（(0,1,1)）的药丸内边距与 align-self。 */\n.uniterminal-pane button.uniterminal-status-chip {\n  flex: 0 0 auto;\n  width: 92px;\n  min-width: 92px;\n  box-sizing: border-box;\n  padding: 2px 6px;\n  align-self: center;\n  text-align: center;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* 巡检抽屉的每一行：标签定宽一列，值跟在后面折行。\n   磁盘挂载点多的时候值会占好几行，标签列不能跟着上下漂。 */\n.uniterminal-inspect-row {\n  display: flex;\n  gap: var(--ut-space-2);\n  align-items: baseline;\n  font-size: var(--ut-font-sm);\n}\n\n.uniterminal-inspect-label {\n  flex: 0 0 auto;\n  width: 9ch;\n  opacity: 0.75;\n}\n\n.uniterminal-inspect-value {\n  flex: 1 1 auto;\n  min-width: 0;\n  word-break: break-word;\n}\n\n/* 只给读屏的播报文本：测试结论的**可见**那一份已经由行内芯片常驻承担，\n   这里再显示一遍就是同一句话说两次。用 1px + clip-path 而不是 display / visibility：\n   后两者会把节点移出无障碍树，\"内容变化\"根本播不出去——整条 live region 就白挂了。\n   （与 .uniterminal-live:empty 同一套写法，那条处理的是\"空容器不占位\"。） */\n.uniterminal-live-sr {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n\n/* 收藏区标题：与分组行同高同缩进，但不可折叠、没有菜单、没有颜色圆点——\n   它不是真实分组，只是\"收藏\"这一个视图的题头，别让它看起来可以点。 */\n.uniterminal-favorites-head {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 2px 4px;\n  font-size: var(--ut-font-sm);\n  opacity: 0.85;\n}\n\n/* 星标图标居中：按钮是 20px 的方块，图标按块级贴左上会偏，交给 margin auto。 */\n.uniterminal-pane button.uniterminal-favorite svg {\n  margin: 0 auto;\n}\n\n/* ===== 双通道终端：左用户、右 Agent，两条独立 PTY 并排 ===== */\n.uniterminal-dual {\n  display: flex;\n  flex: 1 1 auto;\n  gap: var(--ut-space-2);\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n}\n\n.uniterminal-dual-pane {\n  display: flex;\n  flex-direction: column;\n  flex: 1 1 0;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n  border: 1px solid var(--dsw-alias-bg-layer-2);\n  border-radius: var(--ut-radius-md);\n}\n\n.uniterminal-channel-label {\n  flex: 0 0 auto;\n  padding: var(--ut-space-1) var(--ut-space-2);\n  border-bottom: 1px solid var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-primary);\n  font-size: var(--ut-font-sm);\n  font-weight: var(--ut-weight-strong);\n}\n\n.uniterminal-dual-pane > .uniterminal-terminal {\n  flex: 1 1 auto;\n  min-height: 0;\n}\n\n.uniterminal-dual-pane > .uniterminal-hint {\n  padding: var(--ut-space-2);\n}\n\n/* ===== 左侧「会话连接」竖栏：会话列表从横向 tab 条改为左侧栏 ===== */\n.uniterminal-session-layout {\n  display: flex;\n  flex: 1 1 auto;\n  gap: var(--ut-space-2);\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n}\n\n.uniterminal-connection-sidebar {\n  display: flex;\n  flex: 0 0 220px;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n  padding-right: var(--ut-space-2);\n  border-right: 1px solid var(--dsw-alias-bg-layer-2);\n}\n\n.uniterminal-connection-list {\n  display: flex;\n  flex: 1 1 auto;\n  flex-direction: column;\n  align-items: stretch;\n  gap: var(--ut-space-1);\n  min-height: 0;\n  overflow: auto;\n}\n\n.uniterminal-connection-heading {\n  flex: 0 0 auto;\n  padding: 0 2px var(--ut-space-1);\n  color: var(--dsw-alias-label-primary);\n  font-size: var(--ut-font-sm);\n  font-weight: var(--ut-weight-title);\n}\n\n.uniterminal-connection-headline {\n  display: flex;\n  flex: 0 0 auto;\n  align-items: center;\n  justify-content: space-between;\n  gap: 4px;\n  width: 100%;\n}\n\n.uniterminal-connection-headline .uniterminal-connection-heading {\n  padding: 0;\n}\n\n/* 每条连接信息只出现一次：名称 + 连接 / 编辑 / 删除，活动会话只在下面标一个状态 */\n.uniterminal-connection-card {\n  display: flex;\n  flex: 0 0 auto;\n  flex-direction: column;\n  gap: 2px;\n  width: 100%;\n  padding: var(--ut-space-1) 0;\n  border-top: 1px solid var(--dsw-alias-bg-layer-2);\n}\n\n.uniterminal-connection-card-name {\n  overflow: hidden;\n  color: var(--dsw-alias-label-primary);\n  font-size: var(--ut-font-md);\n  font-weight: var(--ut-weight-strong);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.uniterminal-connection-card-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 2px;\n}\n\n.uniterminal-connection-card-actions button {\n  padding: 1px 5px;\n  font-size: var(--ut-font-sm);\n}\n\n.uniterminal-pane button.uniterminal-connection-connected {\n  color: var(--ut-success);\n  border-color: var(--ut-success);\n}\n";
		// src/client/inject-css.ts
		const PLUGIN_ID = "dsh-ssh-dual-terminal";
		let injected$1 = false;
		/** 与真实插件同一套注入方式：style[data-plugin-css] 去重，挂到 document.head。 */
		function inject$1(tagId, css) {
			const selector = "style[data-plugin-css=" + JSON.stringify(tagId) + "]";
			if (document.querySelector(selector) !== null) return;
			const tag = document.createElement("style");
			tag.dataset.plugin = PLUGIN_ID;
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		/** 每个文档只注入一次；SSR / 无 document 时静默跳过。 */
		function ensureUniterminalCss() {
			if (injected$1 || typeof document === "undefined") return;
			injected$1 = true;
			inject$1(PLUGIN_ID + "/xterm.css", xterm_css_default);
			inject$1(PLUGIN_ID + "/tab.module.css", tab_module_css_default);
		}
		// src/client/right-pane.ts
		/** 本插件注册的标签类型；会话标签的 id 以它为前缀。 */
		const TAB_TYPE = "ssh-dual-terminal";
		/**
		* 标签 id → 会话 id。只有以 SESSION_TAB_PREFIX 开头、且前缀之后还有内容才算会话标签；
		* 其余（启动器、别家前缀、大小写不符、非字符串、任何异常）一律返回 undefined。
		*/
		function parseSessionIdFromTabId(tabId) {
			try {
				if (typeof tabId !== "string" || !tabId.startsWith("ssh-dual-terminal:")) return void 0;
				const sessionId = tabId.slice(18);
				return sessionId === "" ? void 0 : sessionId;
			} catch {
				return;
			}
		}
		function asString(value) {
			return typeof value === "string" ? value : void 0;
		}
		/**
		* 跳板链的严格校验：必须是数组，每项都是字符串，去空白后非空。
		*
		* 与存档层同一套规矩（store/profile-store.ts 的 optionalProxyJump）：
		* 一项不合法就**整条丢弃**——半条链比没有链更难排查（用户以为自己在走跳板，
		* 实际那条链并不是他配的那条）。空数组等于没有跳板链，不进快照。
		*/
		function proxyJumpOf$1(record) {
			const raw = record["proxyJump"];
			if (!Array.isArray(raw)) return void 0;
			const hops = [];
			for (const item of raw) {
				if (typeof item !== "string") return void 0;
				const hop = item.trim();
				if (hop === "") return void 0;
				hops.push(hop);
			}
			return hops.length === 0 ? void 0 : hops;
		}
		/**
		* 档案 → 可进标签 meta / 模块级 Map 的快照：逐字段白名单拷贝。
		* 这是「快照里没有凭据」的**唯一保证点**——password / privateKey / passphrase
		* 无论调用方塞什么都进不来，嵌套的 auth 也一样。
		*
		* proxyJump（跳板链）在白名单里，但它**不是凭据**：它是连接路径，
		* 存档 profiles.json 里本来就明文存着它（store/profile-store.ts 的 optionalProxyJump），
		* 放行它不破坏上面那道防线；缺省或非法一律当「没有跳板链」，绝不报错。
		*/
		function sanitizeProfileSnapshot(raw) {
			if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return void 0;
			const record = raw;
			const snapshot = {};
			const host = asString(record["host"]);
			if (host !== void 0) snapshot.host = host;
			const port = record["port"];
			if (typeof port === "number" && Number.isFinite(port)) snapshot.port = port;
			const user = asString(record["user"]);
			if (user !== void 0) snapshot.user = user;
			const name = asString(record["name"]);
			if (name !== void 0) snapshot.name = name;
			const id = asString(record["id"]);
			if (id !== void 0) snapshot.id = id;
			const kind = asString(record["kind"]);
			if (kind !== void 0) snapshot.kind = kind;
			const remember = record["remember"];
			if (typeof remember === "boolean") snapshot.remember = remember;
			const auth = record["auth"];
			if (typeof auth === "object" && auth !== null && !Array.isArray(auth)) {
				const authRecord = auth;
				const authSnapshot = {};
				const authKind = asString(authRecord["kind"]);
				if (authKind !== void 0) authSnapshot.kind = authKind;
				const identityPath = asString(authRecord["identityPath"]);
				if (identityPath !== void 0) authSnapshot.identityPath = identityPath;
				snapshot.auth = authSnapshot;
			}
			const proxyJump = proxyJumpOf$1(record);
			if (proxyJump !== void 0) snapshot.proxyJump = proxyJump;
			return snapshot;
		}
		/**
		* meta → 快照。宿主往返过的 meta、手写的旧 meta 都不可信，
		* 因此解析侧再走一遍白名单；结构不对就返回 undefined，调用方退回模块级 Map。
		*/
		function parseSessionTabMeta(meta) {
			if (typeof meta !== "object" || meta === null || Array.isArray(meta)) return void 0;
			return sanitizeProfileSnapshot(meta["profile"]);
		}
		/**
		* cordis 对**未在 inject 中声明**的服务，读取属性会直接抛错
		* （cannot get property "x" without inject）。因此探测必须容错：读不到即视为不存在，
		* 真正的"等待服务出现"交给 ctx.inject 完成。
		*/
		function safeGet(ctx, key) {
			try {
				return ctx[key];
			} catch {
				return;
			}
		}
		/**
		* 停用插件时，关闭右侧栏里属于本插件的所有标签（当前已采用的会话）。
		* 官方 sidebarRight 没有公开“列出全部会话”的读接口；这里用控制器的
		* tabsIn/closeIn 枚举当前会话的标签，再以 active()/close() 兜底。
		*/
		function closeOwnedSidebarTabs(ctx) {
			const service = safeGet(ctx, "sidebarRight");
			if (service === void 0) return 0;
			let sessionId;
			try {
				const snapshot = safeGet(ctx, "betterSidebar")?.getSnapshot?.();
				if (typeof snapshot?.sessionId === "string") sessionId = snapshot.sessionId;
			} catch {}
			let closed = 0;
			try {
				if (sessionId !== void 0 && typeof service.tabsIn === "function" && typeof service.closeIn === "function") {
					for (const tab of service.tabsIn(sessionId)) if (tab.kind === "ssh-dual-terminal" && typeof tab.id === "string") {
						service.closeIn(sessionId, tab.id);
						closed += 1;
					}
					if (closed > 0) return closed;
				}
				if (typeof service.active === "function" && typeof service.close === "function") {
					const active = service.active();
					if (active?.kind === "ssh-dual-terminal" && typeof active.id === "string") {
						service.close(active.id);
						closed += 1;
					}
				}
			} catch {}
			return closed;
		}
		/** 探测宿主暴露的右栏注册表，betterSidebar 优先于官方注册表。 */
		function detectRightPane(ctx) {
			if (typeof safeGet(ctx, "betterSidebar")?.registerTab === "function") return "betterSidebar";
			if (typeof (safeGet(ctx, "sidebarRightTabs") ?? safeGet(ctx, "sidebarRight"))?.register === "function") return "sidebarRightTabs";
			return "none";
		}
		/** 向探测到的注册表登记一个 tab 类型；任何失败都降级为返回值，绝不抛错。 */
		function registerTab(ctx, tab) {
			const target = detectRightPane(ctx);
			try {
				if (target === "betterSidebar") {
					const dispose = ctx["betterSidebar"].registerTab({
						id: tab.id,
						title: tab.title,
						component: tab.component,
						...tab.icon === void 0 ? {} : { icon: tab.icon },
						...tab.description === void 0 ? {} : { description: tab.description }
					});
					return {
						ok: true,
						target,
						...typeof dispose === "function" ? { dispose } : {}
					};
				}
				if (target === "sidebarRightTabs") {
					const dispose = (safeGet(ctx, "sidebarRightTabs") ?? safeGet(ctx, "sidebarRight")).register({
						id: tab.id,
						kind: "terminal",
						multiple: true,
						title: tab.title
					});
					return {
						ok: true,
						target,
						...typeof dispose === "function" ? { dispose } : {}
					};
				}
				return {
					ok: false,
					target,
					error: "no right-pane registry available"
				};
			} catch (error) {
				return {
					ok: false,
					target,
					error: String(error)
				};
			}
		}
		// src/client/tab-icon.tsx
		/**
		* 标签图标：圆角方框 + ">_"。
		*
		* 宿主的 `TabDescriptor.icon` 接受 `ReactNode | ((size: number) => ReactNode)`；
		* 我们此前没传，宿主就画了自己的默认方块——所以这个图标"能不能改"的答案是能。
		* 用内联 SVG + `currentColor`：深/浅/彩色主题下都自动跟随，不用 emoji（字形跨机器不一致）。
		*/
		function terminalTabIcon(size) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.8,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: "3",
						y: "4",
						width: "18",
						height: "16",
						rx: "3"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M7.5 9.5l3 2.5-3 2.5" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M13 15h4" })
				]
			});
		}
		// src/client/http-json.ts
		/** 与宿主兜底文案一致：错误里保留多少原文。 */
		const ERROR_TEXT_LIMIT = 80;
		function failure(status, raw) {
			const clipped = raw.slice(0, ERROR_TEXT_LIMIT);
			return { error: "HTTP " + String(status) + (clipped === "" ? "" : " " + clipped) };
		}
		/**
		* 安全解析响应体：先取 text 再 try JSON.parse，永不抛 SyntaxError。
		* 宿主对未知路径的兜底是纯文本 "not found"，因此非 JSON（或 JSON 不是对象）时
		* 返回 { error: "HTTP <status> <text 前 80 字>" }，错误信息仍然可读。
		*/
		function parseJsonSafe(text, status) {
			const raw = text.trim();
			let parsed;
			try {
				parsed = JSON.parse(raw);
			} catch {
				return failure(status, raw);
			}
			if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return failure(status, raw);
			return parsed;
		}
		// src/client/api.ts
		/**
		* 共享请求层：前端对宿主 HTTP 接口的调用都从这里走。
		*
		* ## 为什么错误必须结构化
		*
		* 早先每个面板各写一份 fetch，失败时各写一份
		* `String(payload.error ?? response.status)`——同一段逻辑抄了 27 遍。
		*
		* **文案是给人看的，不能当机器可读的失败类型。**
		* 建会话失败时宿主回的是 `{ error, code, host?, port?, fingerprint? }`，
		* 其中 `code` 才是失败分类（timeout / refused / dns / unreachable / hostkey / auth / unknown）；
		* 而 hostkey 那一档的 `error` 文案已经被改成中文，
		* 靠文案去猜失败类型、正则再也匹配不上，host/port/fingerprint 三元组就丢了，
		* 「信任该主机并重试」那条链差点整条断掉。
		*
		* 所以失败在这里固定成一种形状：
		* - `message`：后端给的文案（payload.error），没有就退回 HTTP 状态码的文本；
		* - `status`：HTTP 状态码；
		* - `code`：后端的失败分类，旧宿主没有就是 undefined；
		* - `payload`：整个响应体，结构化字段（host / port / fingerprint）从里取。
		*
		* 调用方要文案拿 message，要分类拿 code，要结构化字段拿 payload——三者不必再互相猜。
		*
		* ## 绝不抛错
		*
		* 网络异常、非法 JSON、5xx 一律变成 `ok:false`。
		* 面板里的每个调用点都已经写好了各自的失败文案，
		* 请求层再抛一次只会让调用点多出一条漏掉的分支。
		*
		* ## 绝不记录凭据
		*
		* 本文件不打任何日志，也不把**请求体**写进错误信息：
		* 请求体里可能有密码 / 口令 / 私钥，而错误信息会进 DOM、会进日志。
		* 响应体的文案是宿主给的（宿主自己 scrub 过），可以带。
		*/
		/** 这些方法一律不带请求体（即便调用方硬塞了 body）。 */
		const BODYLESS_METHODS = /* @__PURE__ */ new Set([
			"GET",
			"HEAD",
			"DELETE"
		]);
		/** 状态码的兜底文案：与 http-json.ts 的 "HTTP <status>" 同一个写法。 */
		function statusText(status) {
			return "HTTP " + String(status);
		}
		/** 失败分类只在响应体给了字符串时才认；数字 / 其它类型一律当没有。 */
		function failureCode(payload) {
			const code = payload["code"];
			return typeof code === "string" && code !== "" ? code : void 0;
		}
		/**
		* 区分「后端真的返回了错误」与「响应体压根不是 JSON」。
		*
		* parseJsonSafe 在响应体不是 JSON 对象时会合成 `{ error: "HTTP <status> <前 80 字>" }`；
		* 合成的文案必然以 "HTTP <status>" 开头，而宿主自己的错误文案没有一条以它开头
		* （见 src/routes.ts 的 sendJson 调用点），所以这个判据不会误伤。
		*/
		function synthesizedError(payload, status) {
			const error = payload["error"];
			if (typeof error !== "string") return void 0;
			return error.startsWith(statusText(status)) ? error : void 0;
		}
		/**
		* 统一的 JSON 请求。绝不抛错：网络失败、非法 JSON、非 2xx 一律变成 ok:false。
		*
		* @param method HTTP 方法（大小写随意）。
		* @param path 宿主路径，例如 "/api/uniterminal/profiles"。
		* @param body 请求体；undefined 时**不发**请求体、也不发 content-type。
		*/
		async function requestJson(method, path, body) {
			const verb = method.toUpperCase();
			const sendsBody = body !== void 0 && !BODYLESS_METHODS.has(verb);
			const init = { method: verb };
			if (sendsBody) {
				init.headers = { "content-type": "application/json" };
				init.body = JSON.stringify(body);
			}
			let response;
			try {
				response = await fetch(path, init);
			} catch (error) {
				return {
					ok: false,
					error: {
						message: errorText(error),
						status: 0
					}
				};
			}
			let text;
			try {
				text = await response.text();
			} catch (error) {
				return {
					ok: false,
					error: {
						message: errorText(error),
						status: response.status
					}
				};
			}
			const payload = parseJsonSafe(text, response.status);
			const synthesized = synthesizedError(payload, response.status);
			if (synthesized !== void 0) return {
				ok: false,
				error: {
					message: synthesized,
					status: response.status,
					payload
				}
			};
			const rawError = payload["error"];
			const message = typeof rawError === "string" && rawError !== "" ? rawError : statusText(response.status);
			const code = failureCode(payload);
			const okFlag = payload["ok"];
			const hostFailed = typeof okFlag === "boolean" && okFlag === false;
			if (!response.ok || hostFailed) return {
				ok: false,
				error: {
					message,
					status: response.status,
					code,
					payload
				}
			};
			return {
				ok: true,
				data: payload
			};
		}
		/** GET / POST / DELETE 的薄封装。 */
		const api = {
			get: (path) => requestJson("GET", path),
			post: (path, body) => requestJson("POST", path, body),
			del: (path) => requestJson("DELETE", path)
		};
		/**
		* 从任意 catch 到的值里取出人能看的文字。
		*
		* 错误对象取 message，字符串原样，其它取可读兜底——
		* **绝不把整个对象原样转字符串**：那可能把不该出现的东西带进错误文案。
		*/
		function errorText(error) {
			if (typeof error === "string") return error.trim() === "" ? "未知错误" : error;
			if (error instanceof Error) return error.message.trim() === "" ? error.name : error.message;
			if (typeof error === "object" && error !== null) {
				const message = error.message;
				if (typeof message === "string" && message.trim() !== "") return message;
				return "未知错误";
			}
			if (error === void 0 || error === null) return "未知错误";
			return String(error);
		}
		// src/client/report.ts
		/**
		* 客户端事件上报：写进宿主的 diag.log。
		* 界面出问题时，浏览器里的异常/环境信息本来无处可看；这条通道让它们和宿主事件落在同一个日志里。
		*
		* ## 统一成摊平形状
		*
		* 这里曾有三份实现、三种 payload 形状：
		* 本文件的 `reportClient` 发 `{ event, payload }`（嵌套），
		* UniterminalTab 与 TerminalView 又各自发 `{ event, ...payload }`（摊平）。
		*
		* 宿主不解析形状，只是把这份 JSON 原样记进 diag.log
		* （src/routes.ts 的 diag 路由 → `diag("client", payload)`），
		* 所以摊平那份在宿主侧完全等价，而且 log 里能直接看到字段、不用再展开一层。
		* 现在统一成摊平：`{ event, ...payload }`。
		*
		* ## 凭据字段一律丢弃
		*
		* 上报是"顺手把手边的数据塞进去"的典型场景：调用点想记什么就记什么。
		* 一旦有人把 password / passphrase / privateKey / secret 塞进 payload，
		* 这些凭据就会**明文落进 diag.log**——而密码 / 口令 / 私钥永远不该离开凭据文件。
		*
		* 所以这里在发送前把这类键丢掉：
		* 大小写不敏感，按"包含"匹配（userPassword、sshPassphrase、privateKeyPath 一并挡住），
		* 并且递归处理嵌套对象与数组——凭据藏在 payload 里的一层嵌套下，同样出不去。
		*/
		/** 凭据类键名：大小写不敏感，按包含匹配，所以 userPassword / sshPassphrase 一并挡住。 */
		const SENSITIVE_KEY_MARKERS = [
			"password",
			"passphrase",
			"privatekey",
			"secret"
		];
		/** 嵌套深度上限：payload 正常只有一两层；深了就截断，别让异常结构把上报拖死。 */
		const MAX_SCRUB_DEPTH = 6;
		/** 键名是否属于"可能装凭据"那一类。 */
		function isSensitiveKey(key) {
			const lower = key.toLowerCase();
			return SENSITIVE_KEY_MARKERS.some((marker) => lower.includes(marker));
		}
		/** 递归剔除凭据类字段；超过深度上限的值直接丢掉。 */
		function scrubValue(value, depth) {
			if (depth > MAX_SCRUB_DEPTH) return void 0;
			if (Array.isArray(value)) return value.map((item) => scrubValue(item, depth + 1));
			if (typeof value !== "object" || value === null) return value;
			const source = value;
			const out = {};
			for (const [key, item] of Object.entries(source)) {
				if (isSensitiveKey(key)) continue;
				const scrubbed = scrubValue(item, depth + 1);
				if (scrubbed !== void 0) out[key] = scrubbed;
			}
			return out;
		}
		/**
		* 上报一条客户端事件。永不抛错、永不阻塞界面（fire-and-forget）。
		*
		* @param event 事件名，例如 "client.ws-open"。
		* @param payload 附加字段；凭据类字段会被丢弃。
		*/
		function reportClient(event, payload = {}) {
			try {
				const scrubbed = scrubValue(payload, 0);
				fetch("/api/uniterminal/diag", {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: JSON.stringify({
						event,
						...typeof scrubbed === "object" && scrubbed !== null ? scrubbed : {}
					})
				}).catch(() => void 0);
			} catch {}
		}
		// src/client/confirm-dialog.tsx
		/** 弹框里"可以按 Tab 到达"的元素。焦点陷阱只在这几个之间循环。 */
		const TABBABLE_SELECTOR = "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])";
		function ConfirmDialog(props) {
			const cancelRef = (0, react.useRef)(null);
			/** 弹框节点：焦点陷阱要靠它找出边界（第一个 / 最后一个可 Tab 的元素）。 */
			const dialogRef = (0, react.useRef)(null);
			/**
			* 正文的稳定 id：`aria-describedby` 要把「从本机列表删除 web-01？」这句**关键正文**
			* 绑给读屏。只有 aria-label（标题）时，读屏念完「删除主机」就停了，
			* 用户根本不知道这次要删的是哪一台。用 useId 而不是写死 id：同一屏可能同时存在多个弹框。
			*/
			const messageId = (0, react.useId)();
			const { onCancel } = props;
			(0, react.useEffect)(() => {
				const parent = cancelRef.current?.closest(".uniterminal-modal-backdrop")?.parentElement?.closest(".uniterminal-pane");
				if (parent === null || parent === void 0) {
					const backdrop = cancelRef.current?.closest(".uniterminal-modal-backdrop");
					reportClient("client.dialog-off-pane", { offsetParent: backdrop?.offsetParent instanceof HTMLElement ? backdrop.offsetParent.className.slice(0, 80) : "none" });
				}
			}, []);
			(0, react.useEffect)(() => {
				const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
				cancelRef.current?.focus();
				return () => {
					if (previous !== null && previous.isConnected) previous.focus();
				};
			}, []);
			(0, react.useEffect)(() => {
				const onTab = (event) => {
					if (event.key !== "Tab") return;
					const dialog = dialogRef.current;
					if (dialog === null) return;
					const nodes = Array.from(dialog.querySelectorAll(TABBABLE_SELECTOR));
					const first = nodes[0];
					const last = nodes[nodes.length - 1];
					if (first === void 0 || last === void 0) return;
					const inside = dialog.contains(document.activeElement);
					if (event.shiftKey) {
						if (inside && document.activeElement !== first) return;
						event.preventDefault();
						last.focus();
						return;
					}
					if (inside && document.activeElement !== last) return;
					event.preventDefault();
					first.focus();
				};
				window.addEventListener("keydown", onTab, true);
				return () => window.removeEventListener("keydown", onTab, true);
			}, []);
			(0, react.useEffect)(() => {
				const onKey = (event) => {
					if (event.key !== "Escape") return;
					event.preventDefault();
					event.stopPropagation();
					onCancel();
				};
				window.addEventListener("keydown", onKey, true);
				return () => window.removeEventListener("keydown", onKey, true);
			}, [onCancel]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "uniterminal-modal-backdrop",
				role: "presentation",
				onClick: onCancel,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					ref: dialogRef,
					className: "uniterminal-modal",
					role: "dialog",
					"aria-modal": "true",
					"aria-label": props.title,
					"aria-describedby": messageId,
					onClick: (event) => event.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "uniterminal-modal-title",
							children: props.title
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "uniterminal-modal-text",
							id: messageId,
							children: props.message
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "uniterminal-modal-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								ref: cancelRef,
								onClick: onCancel,
								children: props.cancelLabel ?? "取消"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								style: { color: props.danger === true ? "var(--dsw-alias-label-error, #e5534b)" : void 0 },
								onClick: props.onConfirm,
								children: props.confirmLabel
							})]
						})
					]
				})
			});
		}
		// src/connect-limits.ts
		/**
		* 连接超时的单一事实来源：引擎用它断开 ssh2 的 readyTimeout，
		* 前端用同一个值算倒计时——两处各写一个数字迟早不一致。
		*/
		const DEFAULT_CONNECT_TIMEOUT_MS = 2e4;
		/** 超过这个时长才开始显示倒计时：前 5 秒只是"在连"，没到需要催的时候。 */
		const CONNECT_COUNTDOWN_AFTER_MS = 5e3;
		/**
		* 把"已经连了多久"换算成界面该显示什么。
		* 纯函数，好测：边界（4.999s / 5s / 19.9s / 20s 之后）都能直接断言。
		*/
		function connectProgress(elapsedMs, timeoutMs = DEFAULT_CONNECT_TIMEOUT_MS) {
			const elapsed = Number.isFinite(elapsedMs) ? Math.max(0, elapsedMs) : 0;
			const remainingSec = Math.max(0, Math.ceil(((Number.isFinite(timeoutMs) && timeoutMs > 0 ? timeoutMs : DEFAULT_CONNECT_TIMEOUT_MS) - elapsed) / 1e3));
			return {
				counting: elapsed >= CONNECT_COUNTDOWN_AFTER_MS,
				remainingSec
			};
		}
		// src/client/use-connect-countdown.ts
		/**
		* 连接期间计时，用来显示"超时倒计时"。
		*
		* 只在 connecting 为真时跑计时器：连接一结束立刻归零并清掉 interval，
		* 否则下次连接会带着上一次的 elapsed 起跑（倒计时从 3 秒开始）。
		* 500ms 一跳：1s 一跳的话，数字会在两跳之间"卡"一小会儿。
		*/
		function useConnectCountdown(connecting) {
			const [elapsedMs, setElapsedMs] = (0, react.useState)(0);
			(0, react.useEffect)(() => {
				if (!connecting) {
					setElapsedMs(0);
					return;
				}
				const startedAt = Date.now();
				setElapsedMs(0);
				const timer = setInterval(() => setElapsedMs(Date.now() - startedAt), 500);
				return () => clearInterval(timer);
			}, [connecting]);
			return connectProgress(elapsedMs);
		}
		// src/client/use-auto-dismiss.ts
		/** 一次性提示的存活时间：与各面板保持一致，改这一处即可。 */
		const AUTO_DISMISS_MS = 6e3;
		/**
		* 让"一次性提示"自己消失。
		*
		* 为什么做成共享 hook：同一类缺陷在本项目出现过三次
		* （SFTP 面板、会话标签、主机列表各有一套自己的 notice），每加一个组件就漏一次。
		* **判断标准**：这是"操作反馈"还是"状态说明"？
		* - 操作反馈（已保存 / 已重命名 / 已取消下载）→ 用它，必须过期；
		* - 状态说明（列表加载失败、会话已结束）→ 不要用，它会解释为什么界面是空的。
		*
		* 为什么 clear 不能进依赖数组：调用点几乎都写成
		* `useAutoDismiss(notice !== undefined, () => setNotice(undefined))`，
		* 那个箭头函数**每次渲染都是新身份**。它一旦进了依赖，父组件每重渲染一次
		* 就重建 6 秒计时器——在会不停重渲染的面板里，一次性提示可能**永不过期**。
		* 现在依赖只有 [active, ms]：倒计时只在"提示出现/消失"与"时长变化"时重启；
		* 到点时调用 ref 里**当下**的 clear，语义与从前完全一致。
		*/
		function useAutoDismiss(active, clear, ms = AUTO_DISMISS_MS) {
			/** 最新 clear 的引用：计时器到点时用它，保证调用的是当下的清空函数。 */
			const clearRef = (0, react.useRef)(clear);
			(0, react.useEffect)(() => {
				clearRef.current = clear;
			}, [clear]);
			(0, react.useEffect)(() => {
				if (!active) return;
				const timer = setTimeout(() => clearRef.current(), ms);
				return () => clearTimeout(timer);
			}, [active, ms]);
		}
		// src/client/notice.ts
		/**
		* kind → 类名：成功提示在 `.uniterminal-notice` 之上追加 `.uniterminal-notice-ok`，
		* 把默认的错误红覆盖成成功绿；错误提示沿用 `.uniterminal-notice`（仍是红）。
		*/
		function noticeClassName(kind) {
			return kind === "ok" ? "uniterminal-notice uniterminal-notice-ok" : "uniterminal-notice";
		}
		/**
		* kind → 常驻 live region 的语义（B5 无障碍）。
		*
		* 为什么成功与失败必须是两种打断强度：
		* - **成功**（status / polite）：等用户把当前这句朗读完再说。「已保存配置」打断一次
		*   屏幕朗读没有任何价值，只会让人丢掉刚才在听的上下文。
		* - **失败**（alert / assertive）：立刻打断。密码错了、列表加载不出来，
		*   用户晚一秒知道就是在错误的方向上多走一步。
		*
		* 为什么是纯函数：和 noticeClassName 一样，「一个 kind 只有一种正确映射」这件事
		* 属于提示模型本身，不该由四个面板各写一遍。纯函数才好单测。
		*
		* 为什么调用点要用**两个**容器而不是一个容器切 role：改 role 等于换语义，
		* 读屏软件未必重新识别同一个节点（常见结果是切换后的一两次播报丢掉）。
		* 所以每个面板挂两个常驻容器，各自固定一种 role，只把文字写进对应的那个。
		*/
		function noticeLiveProps(kind) {
			return kind === "ok" ? {
				role: "status",
				"aria-live": "polite"
			} : {
				role: "alert",
				"aria-live": "assertive"
			};
		}
		/**
		* 共享的一次性提示：状态、语义（成功/失败）与自动过期都在这里。
		*
		* setNotice / setOk / clear 都是**稳定引用**（useCallback 空依赖）：
		* 不稳定的话，useAutoDismiss 的计时器会跟着每次渲染重建，
		* 提示在不停重渲染的面板里就可能永不过期。
		*/
		function useNotice() {
			const [notice, setState] = (0, react.useState)(void 0);
			/** 失败提示：与旧的 setNotice(text) 语义完全一致，调用点无需改动。 */
			const setNotice = (0, react.useCallback)((text) => setState({
				text,
				kind: "error"
			}), []);
			/** 成功提示：同一段文案，但语义是"成功了"。 */
			const setOk = (0, react.useCallback)((text) => setState({
				text,
				kind: "ok"
			}), []);
			/** 手动清掉。 */
			const clear = (0, react.useCallback)(() => setState(void 0), []);
			useAutoDismiss(notice !== void 0, clear);
			return {
				notice,
				setNotice,
				setOk,
				clear
			};
		}
		// src/auth-kinds.ts
		/**
		* 「认证方式有几种」的唯一事实来源。
		*
		* 事故背景（M15 前后）：这个契约曾散在 8 个地方——类型联合、store 的数组、
		* routes 的两个 Set、RequestAuthKind、回落映射、客户端的两个局部类型与两个判断函数。
		* 加一个 "both" 时只改到其中一处，结果：存档存不下 → 保存报 400 → 图标不显示，
		* 三次连续返工，每次都是同一根因的不同侧面。
		*
		* 现在：**这里定义一次，其余全部派生**。新增一种认证方式只需改这个文件。
		*/
		/** 顺序即错误信息里的展示顺序。 */
		const AUTH_KINDS = [
			"password",
			"key",
			"both"
		];
		/** 没有任何表态时的默认值（老数据、直接调 API）。 */
		const DEFAULT_AUTH_KIND = "password";
		function isAuthKind(value) {
			return typeof value === "string" && AUTH_KINDS.includes(value);
		}
		/** 这种认证方式要不要用到私钥。 */
		function usesKey(kind) {
			return kind === "key" || kind === "both";
		}
		/** 这种认证方式要不要用到口令。 */
		function usesPassword(kind) {
			return kind === "password" || kind === "both";
		}
		/** 任意外部输入 → 确定的认证方式；不认识的一律回落到默认值，绝不抛。 */
		function authKindOr(kind) {
			return isAuthKind(kind) ? kind : DEFAULT_AUTH_KIND;
		}
		/**
		* 界面勾选 → 写进存档的 kind。
		* 只勾密码时返回 undefined：那意味着**不写 auth 块**（存档用"没有 auth"表达纯密码）。
		*/
		function storedKindForSelection(usePassword, useKey) {
			if (!useKey) return void 0;
			return usePassword ? "both" : "key";
		}
		/** 界面勾选 → 发给后端的请求 kind（请求层始终能表达三种）。 */
		function requestKindForSelection(usePassword, useKey) {
			if (usePassword && useKey) return "both";
			if (useKey) return "key";
			return "password";
		}
		/** 存档 kind → 界面勾选。 */
		function selectionForKind(kind) {
			const resolved = authKindOr(kind);
			return {
				usePassword: usesPassword(resolved),
				useKey: usesKey(resolved)
			};
		}
		// src/client/auth-selection.ts
		/**
		* 界面上两个勾选框相关的判断。
		*
		* 这些规则（哪种方式用到私钥、存档 kind 怎么还原成勾选）**只在 src/auth-kinds.ts 定义一次**，
		* 这里只是给客户端一个好读的名字。曾经客户端自己写了一份，于是 "both" 加进来时它没跟着变，
		* 结果"两个都勾"的主机不显示钥匙图标。
		*/
		function hasKeyAuth(kind) {
			return usesKey(kind);
		}
		function initialAuthSelection(kind) {
			return selectionForKind(kind);
		}
		// src/client/save-confirm.ts
		/**
		* 取消勾选并保存 = 主动丢弃已存的东西，所以要先问一句。
		*
		* 只算"确实存在且这次会被清掉"的项：本来就没存过密码的机器，取消勾选不该弹框。
		* **私钥文件本身永远不删**——这里只说"路径不再保存"。
		*/
		function droppedSecrets(facts, intent) {
			const dropped = [];
			const keepPassword = intent.usePassword && intent.remember;
			if (facts.rememberedPassword && !keepPassword) dropped.push("password");
			const hasPath = (facts.storedKeyPath ?? "").trim() !== "";
			const keepPath = intent.useKey && intent.rememberKeyPath && intent.identityPath.trim() !== "";
			if (hasPath && !keepPath) dropped.push("keyPath");
			return dropped;
		}
		/** 弹框正文：按实际会丢的东西组织，不含糊其辞。 */
		function droppedSecretsMessage(dropped) {
			const parts = [];
			if (dropped.includes("password")) parts.push("已保存的密码");
			if (dropped.includes("keyPath")) parts.push("已保存的私钥路径");
			return "取消勾选并保存后，会删除" + parts.join("与") + "（私钥文件本身不会被删除）。确定保存吗？";
		}
		// src/client/select-field.tsx
		/**
		* 自己画的下拉框。
		*
		* 为什么不用原生 `<select>`：它的**弹出层由浏览器绘制，不继承我们的主题变量**。
		* 深色主题下出现过"白底 + 浅灰字"，选项几乎看不见（用户实报）。
		* 换成自己渲染的列表后，颜色、边框、选中态全部走 `--ut-border` 与宿主主题变量。
		*
		* 键盘操作（M38 补齐）：↑/↓ 移动、Home/End 到两头、Enter/Space 选中、Esc 收起、Tab 收起并离开。
		* 焦点始终留在按钮上，用 `aria-activedescendant` 指向当前项——这是 listbox 的标准做法，
		* 比"把焦点挪到每个选项上"更稳（不会因为列表重渲染而丢焦点）。
		*/
		function SelectField(props) {
			const [open, setOpen] = (0, react.useState)(false);
			const [activeIndex, setActiveIndex] = (0, react.useState)(0);
			const rootRef = (0, react.useRef)(null);
			const listId = (0, react.useId)();
			const selectedIndex = Math.max(0, props.options.findIndex((option) => option.value === props.value));
			const selected = props.options[selectedIndex];
			const optionId = (index) => listId + "-option-" + String(index);
			(0, react.useEffect)(() => {
				if (!open) return;
				const onPointerDown = (event) => {
					if (rootRef.current !== null && !rootRef.current.contains(event.target)) setOpen(false);
				};
				window.addEventListener("mousedown", onPointerDown);
				return () => window.removeEventListener("mousedown", onPointerDown);
			}, [open]);
			const choose = (index) => {
				const option = props.options[index];
				if (option === void 0) return;
				props.onChange(option.value);
				setOpen(false);
			};
			const onKeyDown = (event) => {
				if (!open) {
					if ([
						"ArrowDown",
						"ArrowUp",
						"Enter",
						" "
					].includes(event.key)) {
						event.preventDefault();
						setActiveIndex(selectedIndex);
						setOpen(true);
					}
					return;
				}
				const last = props.options.length - 1;
				if (event.key === "ArrowDown") {
					event.preventDefault();
					setActiveIndex((index) => Math.min(index + 1, last));
				} else if (event.key === "ArrowUp") {
					event.preventDefault();
					setActiveIndex((index) => Math.max(index - 1, 0));
				} else if (event.key === "Home") {
					event.preventDefault();
					setActiveIndex(0);
				} else if (event.key === "End") {
					event.preventDefault();
					setActiveIndex(last);
				} else if (event.key === "Enter" || event.key === " ") {
					event.preventDefault();
					choose(activeIndex);
				} else if (event.key === "Escape") {
					event.preventDefault();
					event.stopPropagation();
					setOpen(false);
				} else if (event.key === "Tab") setOpen(false);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "uniterminal-select",
				ref: rootRef,
				onKeyDown,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "uniterminal-select-button",
					"aria-haspopup": "listbox",
					"aria-expanded": open,
					"aria-controls": open ? listId : void 0,
					"aria-activedescendant": open ? optionId(activeIndex) : void 0,
					"aria-label": props.label,
					onClick: () => {
						setActiveIndex(selectedIndex);
						setOpen((value) => !value);
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "uniterminal-select-value",
						children: selected?.label ?? props.value
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "uniterminal-select-caret",
						"aria-hidden": true,
						children: "▾"
					})]
				}), open && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "uniterminal-select-list",
					role: "listbox",
					id: listId,
					"aria-label": props.label,
					children: props.options.map((option, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						id: optionId(index),
						type: "button",
						role: "option",
						"aria-selected": option.value === props.value,
						className: "uniterminal-select-option",
						style: index === activeIndex ? { background: "color-mix(in srgb, currentColor 12%, transparent)" } : void 0,
						onMouseEnter: () => setActiveIndex(index),
						onClick: () => choose(index),
						children: option.label
					}, option.value))
				})]
			});
		}
		// src/client/AppearancePanel.tsx
		const APPEARANCE_ENDPOINT = "/api/uniterminal/appearance";
		/** 宿主文件不存在时的默认值；「恢复默认」也回到这里。 */
		const DEFAULT_APPEARANCE = {
			fontFamily: "Cascadia Mono, Consolas, monospace",
			fontSize: 14,
			lineHeight: 1.2,
			letterSpacing: 0,
			themeMode: "follow",
			background: "#101418",
			foreground: "#d6dde4",
			cursor: "#7aa2f7",
			selectionBackground: "#2a3441"
		};
		const FONT_SIZE_MIN = 8;
		const FONT_SIZE_MAX = 32;
		const LINE_HEIGHT_MIN = 1;
		const LINE_HEIGHT_MAX = 2;
		const LETTER_SPACING_MIN = 0;
		const LETTER_SPACING_MAX = 5;
		/** 下拉候选：常见的等宽字体（含 CJK 友好的）。真正显示哪些由可用性探测决定。 */
		const FONT_CANDIDATES = [
			"Cascadia Mono",
			"Cascadia Code",
			"Consolas",
			"JetBrains Mono",
			"Fira Code",
			"Source Code Pro",
			"Victor Mono",
			"Sarasa Mono SC",
			"Noto Sans Mono CJK SC",
			"Ubuntu Mono",
			"DejaVu Sans Mono",
			"Liberation Mono",
			"Menlo",
			"SF Mono",
			"Monaco",
			"Courier New",
			"monospace"
		];
		/** 下拉里代表「自己输入字体栈」的哨兵值。 */
		const CUSTOM_FONT = "__custom__";
		/**
		* 字体是否真的装在本机。
		* 不用 document.fonts.check：它对完全不存在的字体族也会返回 true（浏览器允许回落）。
		* 这里用 canvas 量字宽做差：与两个回退族（monospace / serif）都比不出差异，才认为没装。
		*/
		function fontAvailable(family) {
			if (family === "monospace") return true;
			try {
				const context = document.createElement("canvas").getContext("2d");
				if (context === null) return true;
				const probe = "mmmmmmmmmmlli1|WW@#";
				const widthOf = (font) => {
					context.font = font;
					return context.measureText(probe).width;
				};
				const quoted = "\"" + family + "\"";
				const monoBase = widthOf("72px monospace");
				const serifBase = widthOf("72px serif");
				const withMono = widthOf("72px " + quoted + ", monospace");
				const withSerif = widthOf("72px " + quoted + ", serif");
				return Math.abs(withMono - monoBase) > .01 || Math.abs(withSerif - serifBase) > .01;
			} catch {
				return true;
			}
		}
		const THEME_OPTIONS = [
			{
				value: "follow",
				label: "跟随系统"
			},
			{
				value: "dark",
				label: "深色"
			},
			{
				value: "light",
				label: "浅色"
			},
			{
				value: "custom",
				label: "自定义"
			}
		];
		const COLOR_FIELDS = [
			{
				key: "background",
				label: "背景"
			},
			{
				key: "foreground",
				label: "前景"
			},
			{
				key: "cursor",
				label: "光标"
			},
			{
				key: "selectionBackground",
				label: "选中背景"
			}
		];
		function clampNumber(value, min, max) {
			return value < min ? min : value > max ? max : value;
		}
		function isThemeMode(value) {
			return value === "follow" || value === "dark" || value === "light" || value === "custom";
		}
		/**
		* 宿主返回的字段可能是任意 JSON：逐字段校验，坏字段各自回落到默认值，
		* 不让一个坏字段毁掉整份外观（尤其是不能把 NaN 写进 xterm 的 fontSize）。
		*/
		function normalizeAppearance(raw) {
			if (typeof raw !== "object" || raw === null) return DEFAULT_APPEARANCE;
			const source = raw;
			const text = (key, fallback) => {
				const value = source[key];
				return typeof value === "string" && value.trim() !== "" ? value : fallback;
			};
			const number = (key, fallback, min, max, integer) => {
				const value = source[key];
				if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
				return clampNumber(integer ? Math.round(value) : value, min, max);
			};
			const mode = source.themeMode;
			return {
				fontFamily: text("fontFamily", DEFAULT_APPEARANCE.fontFamily),
				fontSize: number("fontSize", DEFAULT_APPEARANCE.fontSize, FONT_SIZE_MIN, FONT_SIZE_MAX, true),
				lineHeight: number("lineHeight", DEFAULT_APPEARANCE.lineHeight, LINE_HEIGHT_MIN, LINE_HEIGHT_MAX, false),
				letterSpacing: number("letterSpacing", DEFAULT_APPEARANCE.letterSpacing, LETTER_SPACING_MIN, LETTER_SPACING_MAX, false),
				themeMode: isThemeMode(mode) ? mode : DEFAULT_APPEARANCE.themeMode,
				background: text("background", DEFAULT_APPEARANCE.background),
				foreground: text("foreground", DEFAULT_APPEARANCE.foreground),
				cursor: text("cursor", DEFAULT_APPEARANCE.cursor),
				selectionBackground: text("selectionBackground", DEFAULT_APPEARANCE.selectionBackground)
			};
		}
		/**
		* 数字输入：录入过程中只应用范围内的值（否则输「1」会被夹成 8，再接「2」就变成了 82），
		* 失焦时才把越界/空值夹回边界并回显，保证预览里永远是合法值。
		*/
		function NumberField({ label, value, min, max, step, integer, hint, onApply }) {
			const [draft, setDraft] = (0, react.useState)(String(value));
			(0, react.useEffect)(() => {
				setDraft(String(value));
			}, [value]);
			const normalize = (text) => {
				const trimmed = text.trim();
				if (trimmed === "") return void 0;
				const parsed = Number(trimmed);
				if (!Number.isFinite(parsed)) return void 0;
				return clampNumber(integer ? Math.round(parsed) : parsed, min, max);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [
				label,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					type: "number",
					min,
					max,
					step,
					value: draft,
					onChange: (event) => {
						const text = event.target.value;
						setDraft(text);
						const trimmed = text.trim();
						if (trimmed === "") return;
						const parsed = Number(trimmed);
						if (!Number.isFinite(parsed)) return;
						if (parsed < min || parsed > max) return;
						const next = integer ? Math.round(parsed) : parsed;
						if (next !== value) onApply(next);
					},
					onBlur: () => {
						const next = normalize(draft) ?? value;
						setDraft(String(next));
						if (next !== value) onApply(next);
					}
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "uniterminal-hint",
					children: hint
				})
			] });
		}
		/**
		* 外观面板（M6-2）：字体与配色。改动即时应用到预览，「保存」才 POST 到宿主。
		* 所有 JSON 都先取 text 再走 parseJsonSafe；保存失败原样显示后端 error。
		*/
		function AppearancePanel({ value, onChange, onSaved }) {
			const [fontFamilyDraft, setFontFamilyDraft] = (0, react.useState)(value.fontFamily);
			const fontOptions = (0, react.useMemo)(() => {
				const detected = FONT_CANDIDATES.filter((family) => fontAvailable(family));
				return detected.includes(value.fontFamily) ? detected : [value.fontFamily, ...detected];
			}, [value.fontFamily]);
			const fontInList = fontOptions.includes(value.fontFamily);
			/** 用户在下拉里选了「自定义…」：露出文本框，但不立刻改字体。 */
			const [customFont, setCustomFont] = (0, react.useState)(false);
			const showCustomFont = customFont || !fontInList;
			const [saving, setSaving] = (0, react.useState)(false);
			/**
			* 一次性提示走共享模型（notice.ts）：成功是绿、失败是红，过期规则由那一个来源统一负责。
			* 原来的 saveError / savedHint 两套 state 合成一条 notice：成功与失败本来就该分色。
			*/
			const { notice, setNotice, setOk, clear } = useNotice();
			(0, react.useEffect)(() => {
				setFontFamilyDraft(value.fontFamily);
			}, [value.fontFamily]);
			/** 任何改动都立即生效（只改本地 state）；旧的成功/失败提示随之作废。 */
			const apply = (patch) => {
				onChange({
					...value,
					...patch
				});
				clear();
			};
			const applyColor = (key, color) => {
				const patch = {};
				patch[key] = color;
				apply(patch);
			};
			/** 「保存」是唯一的写宿主路径：POST 成功才把后端规整过的值回填给预览。 */
			async function save() {
				if (saving) return;
				setSaving(true);
				clear();
				try {
					const res = await api.post(APPEARANCE_ENDPOINT, { appearance: value });
					if (!res.ok) {
						setNotice("保存失败：" + res.error.message);
						return;
					}
					const saved = normalizeAppearance(res.data.appearance);
					onChange(saved);
					onSaved?.(saved);
					setOk("已保存到本机");
				} catch (error) {
					setNotice("保存失败：" + String(error));
				} finally {
					setSaving(false);
				}
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "uniterminal-col-gap uniterminal-fixed uniterminal-banner",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-row uniterminal-wrap",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "uniterminal-body uniterminal-strong",
							children: "字体与配色"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "uniterminal-hint",
							children: "改动立即预览；点「保存」才写进本机；再次点击「外观」收回配置栏"
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["字体", /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SelectField, {
						label: "字体",
						value: fontInList ? value.fontFamily : CUSTOM_FONT,
						onChange: (chosen) => {
							if (chosen === (fontInList ? value.fontFamily : CUSTOM_FONT)) return;
							if (chosen === CUSTOM_FONT) {
								setFontFamilyDraft(value.fontFamily);
								setCustomFont(true);
								return;
							}
							setCustomFont(false);
							setFontFamilyDraft(chosen);
							apply({ fontFamily: chosen });
						},
						options: [...fontOptions.map((family) => ({
							value: family,
							label: family
						})), {
							value: CUSTOM_FONT,
							label: "自定义…"
						}]
					})] }),
					showCustomFont && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["自定义字体栈", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						value: fontFamilyDraft,
						placeholder: DEFAULT_APPEARANCE.fontFamily,
						onChange: (event) => {
							const text = event.target.value;
							setFontFamilyDraft(text);
							if (text.trim() !== "") apply({ fontFamily: text });
						},
						onBlur: () => setFontFamilyDraft(value.fontFamily)
					})] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-wrap",
						style: {
							display: "flex",
							alignItems: "flex-start",
							gap: 12
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(NumberField, {
								label: "字号",
								value: value.fontSize,
								min: FONT_SIZE_MIN,
								max: FONT_SIZE_MAX,
								step: 1,
								integer: true,
								hint: String(FONT_SIZE_MIN) + ".." + String(FONT_SIZE_MAX),
								onApply: (next) => apply({ fontSize: next })
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(NumberField, {
								label: "行高",
								value: value.lineHeight,
								min: LINE_HEIGHT_MIN,
								max: LINE_HEIGHT_MAX,
								step: .1,
								integer: false,
								hint: "1.0..2.0",
								onApply: (next) => apply({ lineHeight: next })
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(NumberField, {
								label: "字距",
								value: value.letterSpacing,
								min: LETTER_SPACING_MIN,
								max: LETTER_SPACING_MAX,
								step: .5,
								integer: false,
								hint: "0..5",
								onApply: (next) => apply({ letterSpacing: next })
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-col",
						style: { gap: 4 },
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-body",
								children: "主题模式"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "uniterminal-row uniterminal-wrap",
								children: THEME_OPTIONS.map((option) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": value.themeMode === option.value,
									className: "uniterminal-compact-wide",
									style: { fontWeight: value.themeMode === option.value ? 600 : 400 },
									onClick: () => apply({ themeMode: option.value }),
									children: option.label
								}, option.value))
							}),
							value.themeMode === "follow" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-hint",
								children: "跟随 DSH 的明暗主题；读不到主题变量时回落深色"
							}),
							value.themeMode === "custom" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-hint",
								children: "自定义模式下四个颜色都生效"
							})
						]
					}),
					value.themeMode === "custom" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "uniterminal-row-tight uniterminal-wrap",
						style: { gap: 12 },
						children: COLOR_FIELDS.map((field) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							style: {
								flexDirection: "row",
								alignItems: "center",
								gap: 6
							},
							children: [field.label, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "color",
								value: value[field.key],
								style: {
									width: 40,
									height: 24,
									padding: 0
								},
								onChange: (event) => applyColor(field.key, event.target.value)
							})]
						}, field.key))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-row uniterminal-wrap",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: saving,
							onClick: () => void save(),
							children: saving ? "保存中…" : "保存"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: saving,
							onClick: () => apply(DEFAULT_APPEARANCE),
							children: "恢复默认"
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						...noticeLiveProps("ok"),
						className: "uniterminal-live",
						children: notice !== void 0 && notice.kind === "ok" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: noticeClassName(notice.kind),
							children: notice.text
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						...noticeLiveProps("error"),
						className: "uniterminal-live",
						children: notice !== void 0 && notice.kind === "error" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: noticeClassName(notice.kind),
							children: notice.text
						})
					})
				]
			});
		}
		// src/client/context-menu.tsx
		/** 菜单内**可获得焦点**的项：禁用项本身不可聚焦，方向键必须跨过它。 */
		function focusableItems(nodes) {
			return nodes.filter((node) => node !== null && !node.disabled);
		}
		/**
		* 右键菜单：把不常用的行内动作从列表里挪走，行内只留"连接 / 测试"。
		*
		* 定位用相对面板的坐标（absolute），不依赖视口；面板是 `position: relative`，
		* 所以主题给祖先加 transform 也不会把它带走。
		*/
		function ContextMenu(props) {
			const { onClose } = props;
			/** 菜单根节点：用来判断"这次 mousedown 是不是点在菜单内部"。 */
			const rootRef = (0, react.useRef)(null);
			/** 每一项的 ref：方向键要在"可获得焦点的项"之间循环移动。 */
			const itemRefs = (0, react.useRef)([]);
			/** 关闭时要把焦点还回去的元素：在挂载那一刻记下（此时触发元素一定已经在 DOM 里）。 */
			const returnFocusRef = (0, react.useRef)(props.returnFocusTo ?? null);
			(0, react.useEffect)(() => {
				focusableItems(itemRefs.current)[0]?.focus();
			}, []);
			(0, react.useEffect)(() => () => {
				const target = returnFocusRef.current;
				if (target !== null && target.isConnected) target.focus();
			}, []);
			(0, react.useEffect)(() => {
				const onPointerDown = (event) => {
					const node = rootRef.current;
					if (node !== null && event.target instanceof Node && node.contains(event.target)) return;
					onClose();
				};
				const onKeyDown = (event) => {
					if (event.key !== "Escape") return;
					event.preventDefault();
					onClose();
				};
				const onResize = () => onClose();
				window.addEventListener("mousedown", onPointerDown, true);
				window.addEventListener("keydown", onKeyDown, true);
				window.addEventListener("resize", onResize);
				return () => {
					window.removeEventListener("mousedown", onPointerDown, true);
					window.removeEventListener("keydown", onKeyDown, true);
					window.removeEventListener("resize", onResize);
				};
			}, [onClose]);
			/**
			* 方向键 / Home / End / Tab。
			* 挂在菜单根节点（而不是 window）上：焦点已经在菜单里，按键必然从这里冒泡上来，
			* 不会误吞页面上别处的同类按键。Escape 仍由上面的窗口监听负责，这里不重复处理。
			*/
			const onMenuKeyDown = (event) => {
				if (event.key === "Tab") {
					onClose();
					return;
				}
				const nodes = focusableItems(itemRefs.current);
				if (nodes.length === 0) return;
				const current = nodes.findIndex((node) => node === document.activeElement);
				/** 取模让首尾相接：最后一项再按 ArrowDown 回到第一项，反之亦然。 */
				const focusAt = (index) => {
					nodes[(index + nodes.length) % nodes.length]?.focus();
				};
				if (event.key === "ArrowDown") {
					event.preventDefault();
					focusAt(current === -1 ? 0 : current + 1);
					return;
				}
				if (event.key === "ArrowUp") {
					event.preventDefault();
					focusAt(current === -1 ? nodes.length - 1 : current - 1);
					return;
				}
				if (event.key === "Home") {
					event.preventDefault();
					focusAt(0);
					return;
				}
				if (event.key === "End") {
					event.preventDefault();
					focusAt(nodes.length - 1);
				}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				ref: rootRef,
				className: "uniterminal-context-menu",
				role: "menu",
				"aria-label": props.label,
				style: {
					left: props.left,
					right: props.right,
					top: props.top
				},
				onMouseDown: (event) => event.stopPropagation(),
				onKeyDown: onMenuKeyDown,
				children: props.items.map((item, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					role: "menuitem",
					tabIndex: -1,
					ref: (node) => {
						itemRefs.current[index] = node;
					},
					disabled: item.disabled,
					className: "uniterminal-context-item",
					style: item.danger === true ? { color: "var(--dsw-alias-label-error, #e5534b)" } : void 0,
					onClick: () => {
						item.onSelect();
						onClose();
					},
					children: item.label
				}, item.label))
			});
		}
		// src/client/menu-anchor.ts
		/**
		* @param anchorX 锚点的横向位置（相对面板左边缘，像素）
		* @param anchorY 锚点的纵向位置（相对面板上边缘，像素）
		* @param paneWidth 面板宽度；0 或未知时退回左对齐（总比跑到面板外好）
		*/
		function menuAnchor(anchorX, anchorY, paneWidth) {
			const top = Math.max(0, anchorY);
			if (paneWidth > 0 && anchorX > paneWidth / 2) return {
				right: Math.max(0, paneWidth - anchorX),
				top
			};
			return {
				left: Math.max(0, anchorX),
				top
			};
		}
		// src/client/host-filter.ts
		/**
		* 主机/分组搜索。
		*
		* 三种命中方式：主机名、主机地址（IP/域名）、分组名。
		* **分组名命中时，它下面的主机全部显示**——搜"生产"就是想看那一组，而不是看空组名。
		* 同时把命中项的**祖先分组一并保留**，否则树会散架（子组出现但父组不在）。
		* 空查询返回 "全部显示" 的语义由调用方处理（这里返回全部）。
		*/
		function filterHosts(query, hosts, groups) {
			const keyword = query.trim().toLowerCase();
			const byId = new Map(groups.map((group) => [group.id, group]));
			if (keyword === "") return {
				hostIds: new Set(hosts.map((host) => host.id)),
				groupIds: new Set(groups.map((group) => group.id))
			};
			const matchedGroups = new Set(groups.filter((group) => group.name.toLowerCase().includes(keyword)).map((group) => group.id));
			const hostIds = /* @__PURE__ */ new Set();
			for (const host of hosts) {
				const inMatchedGroup = host.groupId !== null && matchedGroups.has(host.groupId);
				if (host.name.toLowerCase().includes(keyword) || (host.host ?? "").toLowerCase().includes(keyword) || inMatchedGroup) hostIds.add(host.id);
			}
			const groupIds = new Set(matchedGroups);
			const keepWithAncestors = (startId) => {
				let current = startId;
				const seen = /* @__PURE__ */ new Set();
				while (current !== null && !seen.has(current)) {
					seen.add(current);
					const group = byId.get(current);
					if (group === void 0) return;
					groupIds.add(group.id);
					current = group.parentId;
				}
			};
			for (const group of groups) if (matchedGroups.has(group.id)) keepWithAncestors(group.id);
			for (const host of hosts) if (hostIds.has(host.id)) keepWithAncestors(host.groupId);
			return {
				hostIds,
				groupIds
			};
		}
		// src/client/host-icons.tsx
		/**
		* 主机行的小图标（内联 SVG）。
		*
		* 为什么用图标而不是文字徽标：把「已记住」「私钥」做成带描边的小方框，
		* 一行里就会多出两个框，和行内动作按钮的框叠在一起，浅色主题下尤其碎。
		* 图标只占 14px、跟随 currentColor，既能说明状态，又不制造新的框。
		*
		* 不用 emoji：字形在不同机器上胖瘦不一，也无法保证「盾牌里镂空一个对勾」这种精确形状。
		*/
		const BASE = {
			width: 14,
			height: 14,
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 2,
			strokeLinecap: "round",
			strokeLinejoin: "round",
			"aria-hidden": true,
			style: { display: "block" }
		};
		/**
		* 五角星：收藏用。
		*
		* 不用 ★ / ☆ 字形：那两个字符的尖端很锐（不同字体的胖瘦还不一致），在 20px 的
		* 小方块里看起来"扎手"。这里改成描边圆角（strokeLinejoin: round 已由 BASE 提供），
		* 尖角被磨圆，点起来更柔和；收藏后填充实心。
		*/
		function StarIcon({ filled }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...BASE,
				fill: filled ? "currentColor" : "none",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 3.2l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.2l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" })
			});
		}
		/** 盾牌 + 镂空对勾：凭据文件里已经存有这台主机的口令。 */
		function ShieldCheckIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...BASE,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 3l7 3v6c0 4.4-2.9 7.9-7 9-4.1-1.1-7-4.6-7-9V6l7-3z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M9 12.2l2.1 2.1L15.2 10" })]
			});
		}
		/** 钥匙：这台主机用私钥登录。 */
		function KeyIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...BASE,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "8",
						cy: "16",
						r: "3.2"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M10.4 13.6L20 4" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M17.2 3.6l3.2 3.2" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M14.6 9.4l2.2 2.2" })
				]
			});
		}
		/** 放大镜：搜索框左侧。用内联 SVG 而不是 emoji——字形跨机器不一致，且无法跟 currentColor。 */
		function SearchIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				...BASE,
				width: 13,
				height: 13,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: "10.5",
					cy: "10.5",
					r: "6"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M15 15l5.5 5.5" })]
			});
		}
		// src/client/group-tree.ts
		/** id 相同的重复条目只认第一条：坏存档不至于让同一个分组渲染两遍。 */
		function indexById(groups) {
			const byId = /* @__PURE__ */ new Map();
			for (const group of groups) if (!byId.has(group.id)) byId.set(group.id, group);
			return byId;
		}
		/**
		* 一个分组的**有效父级**：悬空、自指、以及任何能回到自己的祖先链，一律挂根层。
		* 返回值只会是「父链能正常终结」的 id，因此建成的一定是森林，绝不成环。
		*/
		function effectiveParentOf(node, byId) {
			const parentId = node.parentId;
			if (parentId === null || parentId === node.id || !byId.has(parentId)) return null;
			const seen = /* @__PURE__ */ new Set([node.id]);
			let current = parentId;
			for (;;) {
				if (seen.has(current)) return null;
				seen.add(current);
				const next = byId.get(current)?.parentId ?? null;
				if (next === null || next === current || !byId.has(next)) return parentId;
				current = next;
			}
		}
		/**
		* parentId 列表 → 森林。兄弟顺序沿用宿主的顺序（宿主已按完整路径排过）。
		* 每个分组最多出现一次，坏数据再离谱也不会死循环。
		*/
		function buildGroupTree(groups) {
			const byId = indexById(groups);
			const nodeById = /* @__PURE__ */ new Map();
			for (const group of byId.values()) nodeById.set(group.id, {
				id: group.id,
				name: group.name,
				parentId: effectiveParentOf(group, byId),
				color: group.color,
				depth: 0,
				path: [],
				children: []
			});
			const roots = [];
			for (const node of nodeById.values()) {
				const parent = node.parentId === null ? void 0 : nodeById.get(node.parentId);
				if (parent === void 0) roots.push(node);
				else parent.children.push(node);
			}
			const visited = /* @__PURE__ */ new Set();
			const walk = (node, depth, prefix) => {
				if (visited.has(node.id)) return;
				visited.add(node.id);
				node.depth = depth;
				node.path = [...prefix, node.name];
				for (const child of node.children) walk(child, depth + 1, node.path);
			};
			for (const root of roots) walk(root, 0, []);
			return roots;
		}
		/** 深度优先展开成一行一个分组：渲染侧只按下标画缩进与成员。 */
		function flattenGroupTree(tree) {
			const rows = [];
			const visited = /* @__PURE__ */ new Set();
			const walk = (nodes) => {
				for (const node of nodes) {
					if (visited.has(node.id)) continue;
					visited.add(node.id);
					rows.push(node);
					walk(node.children);
				}
			};
			walk(tree);
			return rows;
		}
		/** 分组 id → 完整路径（名字链）。根层与未知 id 都是空数组：调用方按"没有父级"处理。 */
		function groupPathOf(tree, id) {
			if (id === null) return [];
			return flattenGroupTree(tree).find((node) => node.id === id)?.path ?? [];
		}
		/** 用户手写的路径 → 分组。空路径是根层、查不到的路径都不算命中，由调用方分别处理。 */
		function findGroupByPath(tree, path) {
			if (path.length === 0) return void 0;
			return flattenGroupTree(tree).find((node) => node.path.length === path.length && node.path.every((name, index) => name === path[index]));
		}
		// src/client/tokens.ts
		/**
		* 语义色的单一来源。
		*
		* ## 为什么语义色只能有一处
		*
		* 同一个语义色曾经散在 6 个文件里各写一遍：
		* HostListView 的成功 / 警告 / 危险三色、SftpPanel 的危险色、
		* StatusBar 的三档监控色、TerminalView 的内联色、
		* 私钥图标的古铜色、分组没设颜色时的兜底前景色。
		*
		* 抄开的代价不是"多写了几行"，而是**改一处漏一处**：
		* 危险色改了，SftpPanel 还停在旧值，于是"删除失败"在两个面板里颜色不一样；
		* 监控三档与列表三色一旦漂移，用户就分不清"警告"到底是哪一种。
		*
		* 现在这 6 个值各有一个名字、一处定义。
		* 取值与旧值**逐字一致**（同一个宿主变量名、同一个 fallback 十六进制），
		* 所以这次搬家不改变任何一处的观感——它是"单一事实来源"，不是"重新配色"。
		*
		* 取值用 `var(--dsw-alias-*, #rrggbb)`：
		* 宿主定义了就跟主题走，宿主没定义就回落到那个后备色，明暗两套主题都不用在这里分支。
		*/
		/** 成功 / 正常。 */
		const COLOR_SUCCESS = "var(--dsw-alias-label-success, #3fb950)";
		/** 警告 / 需要注意。 */
		const COLOR_WARNING = "var(--dsw-alias-label-warning, #d9a536)";
		/** 危险 / 失败 / 破坏性操作。 */
		const COLOR_DANGER = "var(--dsw-alias-label-error, #e5534b)";
		/**
		* 收藏星标：琥珀色。没有专门的 favorite 别名，复用 warning 的主题变量——
		* 它是唯一在明暗两套主题下都稳定的黄，也不会和成功绿 / 危险红撞色。
		* 只是借它的色相，不表示"警告"。
		*/
		const COLOR_FAVORITE = "var(--dsw-alias-label-warning, #d9a536)";
		/** 分组没有自定义颜色时的兜底前景色。 */
		const GROUP_COLOR_FALLBACK = "#d6dde4";
		/** 监控指标的分档配色（ok / warn / danger），与上面三色同源。 */
		const LEVEL_COLOR = {
			ok: COLOR_SUCCESS,
			warn: COLOR_WARNING,
			danger: COLOR_DANGER
		};
		// src/client/HostListView.tsx
		/**
		* ensureGroupId 抛的错带这个标记：调用点据此决定用哪个动作词拼前缀，
		* 免得同一个动作出现两次（"移动分组失败"里又套一个"新建分组失败"）。
		*/
		var GroupCreateError = class extends Error {};
		/**
		* 测试连接的失败文案。
		*
		* 宿主对「连不通」有两种回法：非 2xx（HTTP 错误）与 200 + { ok:false }（业务失败，例如认证没过）。
		* api.ts 把后者也算作失败，所以这里按状态码把两种情况分开，文案与旧写法逐字一致：
		* - 非 2xx：后端原文；后端没给原文时是「HTTP <status>」。
		* - 200 + { ok:false }：后端原文；后端没给原文时是「未知错误」（不是「HTTP 200」——那对用户没有意义）。
		*/
		function testFailureText(error) {
			if (error.status !== 200) return error.message;
			const body = error.payload;
			if (body === null || typeof body !== "object" || Array.isArray(body)) return "未知错误";
			const detail = body.error;
			if (detail === void 0 || detail === null) return "未知错误";
			return String(detail);
		}
		/**
		* 成功结论的两道时间闸门——**纯数据**，界面不要自己再算一遍：
		* - 5 分钟后**变暗**（整块降到 .55）：结论还在，但它不该和刚测完的一样醒目；
		* - 30 分钟后**回落到「未测试」**：半小时前的延迟不代表现在可达，留着就是误导。
		* 失败不受时间影响：失败是状态，不是快照。
		*/
		const CHIP_DIM_AFTER_MS = 3e5;
		/** 芯片随时间的重算节拍：30 秒一格，够上面两道闸门用，也不必给每台主机各挂一个定时器。 */
		const CHIP_TICK_MS = 3e4;
		/** 失败原因在芯片里只留一句短的：完整原文仍然在 title 与抽屉里。 */
		const CHIP_REASON_MAX = 8;
		/**
		* 芯片里的短原因。
		*
		* 后端文案常带一次动作前缀（"连接失败：密码不正确"）：芯片上只留原因，
		* 动作词由那个 ✗ 承担——一格固定宽度放不下两段话。
		* 超过 8 个字就截断加省略号，绝不让文字撑破芯片、把整行挤歪。
		*/
		function shortReason(reason) {
			const flat = reason.replace(/^uniterminal\s*[:：]\s*/i, "").replace(/\s+/g, " ").trim();
			if (flat === "") return "测试失败";
			const colon = flat.indexOf("：");
			const head = colon >= 0 ? flat.slice(0, colon) : "";
			const body = colon >= 0 && head.endsWith("失败") ? flat.slice(colon + 1).trim() : flat;
			const text = body === "" ? head : body;
			const chars = [...text];
			if (chars.length <= CHIP_REASON_MAX) return text;
			return chars.slice(0, CHIP_REASON_MAX).join("") + "…";
		}
		/**
		* 芯片状态机（纯函数，组件里不许再堆 if）。
		*
		* - 没测过 → 未测试（灰）；
		* - 成功 → ✓ 123 ms（绿）；5 分钟后 dim=true，30 分钟后退回「未测试」；
		* - 失败 → ✗ 短原因（红），**留到下一次测试**——失败是状态，不是快照。
		*
		* now 由调用方给（组件里是一个 30 秒重算一次的时钟），函数自己不读时钟才好单测。
		*/
		function chipState(result, now) {
			if (result === void 0) return {
				kind: "none",
				label: "未测试",
				dim: false
			};
			if (!result.ok) return {
				kind: "fail",
				label: "✗ " + shortReason(result.error ?? ""),
				dim: false
			};
			if (now - result.at >= 18e5) return {
				kind: "none",
				label: "未测试",
				dim: false
			};
			return {
				kind: "ok",
				label: "✓ " + String(result.ms ?? 0) + " ms",
				dim: now - result.at >= CHIP_DIM_AFTER_MS
			};
		}
		/** 读屏播报原文：术语表里这个动作的结论就是「连通 ✓ / 连通 ✗」。 */
		function announcementOf(result) {
			if (result === void 0) return "";
			if (result.ok) return "连通 ✓ " + String(result.ms ?? 0) + " ms";
			return "连通 ✗ " + shortReason(result.error ?? "");
		}
		/**
		* 收藏置顶：同一分组内收藏的排前面，其余保持宿主给的顺序。
		* 用一次遍历分两堆再拼，不调用 sort——sort 的稳定性依赖引擎，而这里的顺序是用户认得的顺序。
		*/
		function pinnedFirst(list) {
			const pinned = [];
			const rest = [];
			for (const item of list) if (item.pinned === true) pinned.push(item);
			else rest.push(item);
			return [...pinned, ...rest];
		}
		/** 取不到就是取不到：写「未提供」，空白会被读成"还没加载完"。 */
		const MISSING = "未提供";
		/** MB → 数值 + 单位：过 1 GB 换成 GB 留一位小数，小容量照旧写 MB。 */
		function splitCapacity(mb) {
			if (mb >= 1024) return {
				value: (mb / 1024).toFixed(1),
				unit: "GB"
			};
			return {
				value: String(Math.round(mb)),
				unit: "MB"
			};
		}
		function osText(os) {
			if (os === void 0 || typeof os.name !== "string" || os.name === "") return MISSING;
			return typeof os.version === "string" && os.version !== "" ? os.name + " " + os.version : os.name;
		}
		function cpuText(cpu) {
			if (cpu === void 0 || cpu.cores === void 0) return MISSING;
			return String(cpu.cores) + " 核";
		}
		function memText(mem) {
			if (mem === void 0 || mem.totalMb === void 0 || mem.usedMb === void 0) return MISSING;
			const used = splitCapacity(mem.usedMb);
			const total = splitCapacity(mem.totalMb);
			const pair = used.unit === total.unit ? used.value + " / " + total.value + " " + total.unit : used.value + " " + used.unit + " / " + total.value + " " + total.unit;
			const pct = mem.totalMb > 0 ? Math.round(mem.usedMb / mem.totalMb * 100) : 0;
			return pair + "（" + String(pct) + "%）";
		}
		/** 磁盘：一行摆完所有挂载点，用「·」分段（挂载点多的机器换行，标签列不会跟着漂）。 */
		function diskText(disk) {
			if (disk === void 0 || disk.length === 0) return MISSING;
			const parts = [];
			for (const item of disk) {
				const mount = typeof item.mount === "string" ? item.mount : "";
				if (mount === "") continue;
				const pct = item.pct ?? (item.sizeMb !== void 0 && item.sizeMb > 0 && item.usedMb !== void 0 ? Math.round(item.usedMb / item.sizeMb * 100) : void 0);
				parts.push(pct === void 0 ? mount : mount + " " + String(pct) + "%");
			}
			return parts.length === 0 ? MISSING : parts.join(" · ");
		}
		/** 时钟文案：同一天只写时间，跨天才带上"月-日"——抽屉里横向空间紧。 */
		function clockText(at, now) {
			const then = new Date(at);
			const today = new Date(now);
			const time = String(then.getHours()).padStart(2, "0") + ":" + String(then.getMinutes()).padStart(2, "0");
			if (then.getFullYear() === today.getFullYear() && then.getMonth() === today.getMonth() && then.getDate() === today.getDate()) return time;
			return String(then.getMonth() + 1).padStart(2, "0") + "-" + String(then.getDate()).padStart(2, "0") + " " + time;
		}
		/**
		* 详情抽屉要展示的巡检事实：系统 / CPU 核数 / 内存 used÷total / 磁盘挂载点 / 上次测试时间。
		* 纯函数：缺字段、格式、时间都只在这里定一次，组件只负责把行画出来。
		*/
		function drawerRows(data, test, now) {
			return [
				{
					label: "系统",
					value: osText(data?.os)
				},
				{
					label: "CPU",
					value: cpuText(data?.cpu)
				},
				{
					label: "内存",
					value: memText(data?.mem)
				},
				{
					label: "磁盘",
					value: diskText(data?.disk)
				},
				{
					label: "上次测试",
					value: test === void 0 ? "还没有测试过" : clockText(test.at, now)
				}
			];
		}
		/**
		* 定并发跑一批任务（「测试全部」用它把并发压在 3，而不是一次全发出去）。
		*
		* 单台失败只记账在它自己身上：worker 抛错在这里被吃掉，
		* 否则一台连不通会把后面排队的整批一起带走——那就成了"测试全部"最糟的形态。
		*/
		async function runWithConcurrency(items, limit, worker) {
			if (items.length === 0) return;
			const width = Math.max(1, Math.min(Math.floor(limit) || 1, items.length));
			let cursor = 0;
			const take = () => {
				if (cursor >= items.length) return void 0;
				const item = items[cursor];
				cursor += 1;
				return item;
			};
			const lane = async () => {
				for (let item = take(); item !== void 0; item = take()) try {
					await worker(item);
				} catch {}
			};
			await Promise.all(Array.from({ length: width }, () => lane()));
		}
		/** 与 routes.ts 的 CREDENTIAL_PREFIX 一致：ref 名字的前缀剥掉就是主机 id。 */
		const CREDENTIAL_REF_PREFIX = "profile:";
		/** 跳板标记：来源是 profiles.json 的 proxyJump。 */
		const PROXY_JUMP_LABEL = "跳板";
		/**
		* M6-5 折叠状态：**按分组 id** 存（M10-B 之前存的是路径），读不出就退回「全部展开」。
		* 键名不动：旧存档里的折叠状态必须继续读得到。
		*/
		const COLLAPSED_GROUPS_KEY = "uniterminal.collapsed-groups";
		/** 与宿主 AppearanceStore 同一条规则：只认 #rgb 与 #rrggbb。 */
		const GROUP_COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
		const isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
		/**
		* 折叠记忆的读取：坏 JSON、形状不对、存储本身不可用（沙箱 iframe、隐私模式）都返回空表，
		* 也就是「全部展开」，并且绝不抛错——丢一次折叠记忆只是难看，不该让列表打不开。
		* M10-B 之前存的是分组路径字符串：旧内容一个 id 都匹配不上，于是自然退化成「全部展开」。
		*/
		function readCollapsedGroups() {
			try {
				const raw = globalThis.sessionStorage?.getItem(COLLAPSED_GROUPS_KEY);
				if (raw === null || raw === void 0) return [];
				const parsed = JSON.parse(raw);
				return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
			} catch {
				return [];
			}
		}
		function writeCollapsedGroups(keys) {
			try {
				globalThis.sessionStorage?.setItem(COLLAPSED_GROUPS_KEY, JSON.stringify(keys));
			} catch {}
		}
		/** 本地即时生效用：清除颜色（null）就是把 color 去掉，界面随即回到默认前景色。 */
		const withGroupColor = (group, color) => color === null ? {
			id: group.id,
			name: group.name,
			parentId: group.parentId
		} : {
			...group,
			color
		};
		/** <input type="color"> 的 value 必须是六位：把 #rgb 展开，未设色时用兜底色。 */
		function pickerHex(color) {
			if (color === void 0) return GROUP_COLOR_FALLBACK;
			if (color.length !== 4) return color;
			const red = color.charAt(1);
			const green = color.charAt(2);
			const blue = color.charAt(3);
			return "#" + red + red + green + green + blue + blue;
		}
		/** 主机上的分组引用：老存档可能没有这个字段，一律当根层。 */
		const groupIdOf = (profile) => typeof profile.groupId === "string" ? profile.groupId : null;
		/** GET /profiles 的 groups 是**对象数组**：形状不对的条目直接丢弃，列表照旧能渲染。 */
		function normalizeGroups(value) {
			if (!Array.isArray(value)) return [];
			const groups = [];
			for (const item of value) {
				if (!isRecord(item)) continue;
				const { id, name, parentId, color } = item;
				if (typeof id !== "string" || typeof name !== "string") continue;
				groups.push({
					id,
					name,
					parentId: typeof parentId === "string" ? parentId : null,
					color: typeof color === "string" ? color : void 0
				});
			}
			return groups;
		}
		/** 老存档没有这个字段（或不是数组）：一律当直连。 */
		const proxyJumpOf = (profile) => Array.isArray(profile.proxyJump) ? profile.proxyJump : [];
		const detailOf = (profile) => {
			return (profile.host ?? "") + (profile.port === void 0 ? "" : ":" + String(profile.port));
		};
		/** 名称列是定宽的（20ch），超过这个长度会被截断——所以在输入口就限制，而不是让界面去猜。 */
		/** 下拉里"新建分组…"这一项的哨兵值：真实分组路径不可能长这样。 */
		const NEW_GROUP_OPTION = "__new_group__";
		const EMPTY_DRAFT = {
			name: "",
			host: "",
			port: "22",
			user: "root",
			group: "",
			proxyJump: ""
		};
		/** 提交前的最小校验；返回 undefined 表示通过。 */
		function validateDraft(draft) {
			if (draft.name.trim() === "") return "名称不能为空";
			if (draft.name.trim().length > 16) return "名称不能超过 16 个字符";
			if (draft.host.trim() === "") return "主机不能为空";
			const port = Number(draft.port.trim());
			if (!Number.isInteger(port) || port < 1 || port > 65535) return "端口必须是 1..65535 的整数";
		}
		/** 分组用 "/" 分隔多级路径，空段丢弃；留空即根层。 */
		const splitGroupPath = (value) => value.split("/").map((part) => part.trim()).filter((part) => part !== "");
		/** 跳板机用逗号分隔多跳：trim 后丢弃空项（" , " 这类输入等于没填）。 */
		const splitProxyJump = (value) => value.split(",").map((hop) => hop.trim()).filter((hop) => hop !== "");
		/**
		* Windows 惯例的两条键盘入口：Shift+F10 与菜单键（"ContextMenu"）。
		*
		* B5 之前菜单**只有右键能开**：纯键盘用户根本进不去那一排动作（编辑 / 移入分组 / 删除），
		* 这是 WCAG 2.1.1（键盘）的硬失败——不是"体验差一点"，是功能不可达。
		* 判据抽成纯函数：行容器与测试用的是同一份定义，不会一边算 F10 一边算 Shift+F10。
		*/
		function isMenuKey(event) {
			return event.shiftKey && event.key === "F10" || event.key === "ContextMenu";
		}
		/** 主机列表：分组缩进 + 从 ~/.ssh/config 导入 + 添加主机 + 删除；点条目交给父组件进入终端。 */
		function HostListView({ onSelect, onManualConnect, refreshKey, addRequest }) {
			const [profiles, setProfiles] = (0, react.useState)([]);
			/** 宿主的**分组表**原样存着：树、路径、颜色全部由它派生。 */
			const [groups, setGroups] = (0, react.useState)([]);
			/** 已经记住密码的主机 id（来自 /security/refs，只有 ref 名字）。 */
			const [rememberedIds, setRememberedIds] = (0, react.useState)([]);
			const { notice, setNotice, setOk, clear } = useNotice();
			const [busy, setBusy] = (0, react.useState)(false);
			const [loaded, setLoaded] = (0, react.useState)(false);
			const [reloadToken, setReloadToken] = (0, react.useState)(0);
			const [adding, setAdding] = (0, react.useState)(false);
			const [draft, setDraft] = (0, react.useState)(EMPTY_DRAFT);
			/** 是否切到"新建分组"分支（下拉里选「＋ 新建分组…」时为真）。 */
			const [creatingGroup, setCreatingGroup] = (0, react.useState)(false);
			const [formError, setFormError] = (0, react.useState)(void 0);
			/** undefined = 新建分组的内联输入未展开。 */
			const [folderDraft, setFolderDraft] = (0, react.useState)(void 0);
			const [folderError, setFolderError] = (0, react.useState)(void 0);
			/** 正在输入「移入分组」的主机 id（每次只展开一行）。 */
			const [movingId, setMovingId] = (0, react.useState)(void 0);
			const [pendingDeleteId, setPendingDeleteId] = (0, react.useState)(void 0);
			const pendingHost = profiles.find((item) => item.id === pendingDeleteId);
			/** 弹框居中在哪块：右侧栏自己，而不是整个视口。 */
			const paneRef = (0, react.useRef)(null);
			/** 待确认删除的分组 id：和主机删除同理，按身份绑定才不会串组 */
			const [pendingFolderId, setPendingFolderId] = (0, react.useState)(void 0);
			/** 正在就地改名的分组 id：undefined = 这一屏没有展开改名输入框。 */
			const [renamingId, setRenamingId] = (0, react.useState)(void 0);
			const [renameDraft, setRenameDraft] = (0, react.useState)("");
			const [movePath, setMovePath] = (0, react.useState)("");
			/** undefined = 表单在「添加」；有值 = 正在编辑这台主机（同一个内联表单，改成预填 + 标题）。 */
			const [editingId, setEditingId] = (0, react.useState)(void 0);
			/** 正在测试连接的主机 id：请求中该行按钮禁用。 */
			const [testingId, setTestingId] = (0, react.useState)(void 0);
			/**
			* 每台主机最近一次测试结论。
			*
			* **它是状态，不是快照**：失败留到下一次测试有结论为止；成功由 chipState 按
			* 5 分钟（变暗）/ 30 分钟（回落到未测试）两道闸门收口——所以这里不再挂
			* "10 秒后自动删除"的定时器，那套做法让一次失败在下一次测试之前就消失了。
			*/
			const [testResults, setTestResults] = (0, react.useState)({});
			/** 「测试全部」的进度；undefined = 没有在跑（按钮据此禁用并显示进度）。 */
			const [bulk, setBulk] = (0, react.useState)(void 0);
			/** 同一帧连点两下时 state 还没落地：重入判据用 ref，state 只负责画进度。 */
			const bulkRunRef = (0, react.useRef)(false);
			/** 芯片的时钟：5 分钟变暗 / 30 分钟回落靠它定时重算（一个节拍管全部主机）。 */
			const [now, setNow] = (0, react.useState)(() => Date.now());
			/** 巡检抽屉：打开的是哪台主机，以及这一次巡检的进展。 */
			const [inspect, setInspect] = (0, react.useState)(void 0);
			/** 已折叠的分组 **id**：存在 sessionStorage 里，刷新页面仍然是折叠的。 */
			const [collapsedGroups, setCollapsedGroups] = (0, react.useState)(readCollapsedGroups);
			/** 颜色 POST 排成一条队：拖色板会连发多次 onChange，串行写才不会彼此踩掉宿主的原子写。 */
			const colorSaveQueue = (0, react.useRef)(Promise.resolve());
			/** 分组树由 parentId 现算：表很小，坏数据由 buildGroupTree 兜住（不死循环）。 */
			const groupTree = buildGroupTree(groups);
			const groupRows = flattenGroupTree(groupTree);
			/** 搜索关键字：匹配主机名 / 地址 / 分组名，空串表示不过滤。 */
			const [query, setQuery] = (0, react.useState)("");
			/** 侧栏「＋ 添加」菜单递过来的请求：每个 seq 只处理一次。 */
			const handledAddRequest = (0, react.useRef)(0);
			(0, react.useEffect)(() => {
				if (addRequest === void 0 || addRequest.seq === handledAddRequest.current) return;
				handledAddRequest.current = addRequest.seq;
				if (addRequest.kind === "host") {
					setAdding(true);
					setEditingId(void 0);
					setDraft(EMPTY_DRAFT);
					setFormError(void 0);
				} else {
					setFolderDraft(folderDraft === void 0 ? "" : folderDraft);
					setFolderError(void 0);
				}
			}, [addRequest, folderDraft]);
			/**
			* 分组菜单（B5）：坐标相对面板；groupId 指向被操作的那一组，
			* trigger 是"菜单关闭后焦点该回到哪儿"的元素——鼠标右键是分组行本身，
			* 「更多操作」按钮是那个按钮。没有它，关掉菜单等于把键盘用户的焦点扔回 body。
			*/
			const [groupMenu, setGroupMenu] = (0, react.useState)();
			/** 主机菜单：坐标相对面板；profileId 指向被操作的那台主机，trigger 同上。 */
			const [menu, setMenu] = (0, react.useState)();
			/** 导入预览：非空即弹框，确认后才真正写盘。 */
			const [importPreview, setImportPreview] = (0, react.useState)();
			const filter = filterHosts(query, profiles.map((profile) => ({
				id: profile.id,
				name: profile.name,
				host: profile.host,
				groupId: profile.groupId
			})), groupRows.map((row) => ({
				id: row.id,
				name: row.name,
				parentId: row.parentId
			})));
			const filtering = query.trim() !== "";
			const pendingGroup = groupRows.find((item) => item.id === pendingFolderId);
			/**
			* 芯片的时间闸门只需要一个节拍：5 分钟变暗、30 分钟回落到「未测试」。
			* 每台主机各挂一个 setTimeout，在"测试全部"之后会堆出 N 个定时器，
			* 而它们判的是同一个"现在"——所以只留这一个。
			*/
			(0, react.useEffect)(() => {
				const timer = setInterval(() => setNow(Date.now()), CHIP_TICK_MS);
				return () => clearInterval(timer);
			}, []);
			(0, react.useEffect)(() => {
				ensureUniterminalCss();
				let cancelled = false;
				(async () => {
					try {
						const [profilesResult, refsResult] = await Promise.all([api.get("/api/uniterminal/profiles"), api.get("/api/uniterminal/security/refs")]);
						if (cancelled) return;
						if (refsResult.ok) {
							const refs = Array.isArray(refsResult.data.refs) ? refsResult.data.refs : [];
							setRememberedIds(refs.filter((ref) => ref.startsWith(CREDENTIAL_REF_PREFIX)).map((ref) => ref.slice(8)));
						}
						if (!profilesResult.ok) {
							setNotice("主机列表不可用：" + profilesResult.error.message);
							setLoaded(true);
							return;
						}
						const payload = profilesResult.data;
						setProfiles(Array.isArray(payload.profiles) ? payload.profiles : []);
						setGroups(normalizeGroups(payload.groups));
						setLoaded(true);
					} catch (error) {
						if (!cancelled) {
							setNotice("主机列表不可用：" + String(error));
							setLoaded(true);
						}
					}
				})();
				return () => {
					cancelled = true;
				};
			}, [refreshKey, reloadToken]);
			/**
			* 导入前先预览：只扫描 ~/.ssh/config 拿到条数，弹框确认后才真正写盘。
			* 直接导入的问题是用户不知道会加进来几台（可能 1 台，也可能 30 台）。
			*/
			async function previewImport() {
				setBusy(true);
				clear();
				try {
					const result = await api.post("/api/uniterminal/profiles/import", { dryRun: true });
					if (!result.ok) {
						setNotice("扫描 ~/.ssh/config 失败：" + result.error.message);
						return;
					}
					const payload = result.data;
					const found = payload.found ?? 0;
					if (found === 0) {
						setNotice(payload.missing === true ? "没有找到 ~/.ssh/config" : "~/.ssh/config 里没有可导入的主机");
						return;
					}
					setImportPreview({
						found,
						skipped: payload.skipped?.length ?? 0,
						path: payload.path ?? "~/.ssh/config"
					});
				} catch (error) {
					setNotice("扫描 ~/.ssh/config 失败：" + String(error));
				} finally {
					setBusy(false);
				}
			}
			async function importFromSshConfig() {
				setBusy(true);
				clear();
				try {
					const result = await api.post("/api/uniterminal/profiles/import", {});
					if (!result.ok) {
						setNotice("导入失败：" + result.error.message);
						return;
					}
					const payload = result.data;
					const imported = payload.imported ?? 0;
					const skipped = payload.skipped?.length ?? 0;
					const directives = payload.directives?.length ?? 0;
					setOk("已导入 " + String(imported) + " 台主机" + (skipped > 0 ? "，跳过 " + String(skipped) + " 项" : "") + (directives > 0 ? "，未识别指令 " + String(directives) + " 条" : ""));
					setReloadToken((token) => token + 1);
				} catch (error) {
					setNotice("导入失败：" + String(error));
				} finally {
					setBusy(false);
				}
			}
			async function remove(profile) {
				setBusy(true);
				clear();
				try {
					const result = await api.del("/api/uniterminal/profiles/" + encodeURIComponent(profile.id));
					if (!result.ok) {
						setNotice("删除失败：" + result.error.message);
						return;
					}
					setOk("已删除 " + profile.name);
					setReloadToken((token) => token + 1);
				} catch (error) {
					setNotice("删除失败：" + String(error));
				} finally {
					setPendingDeleteId(void 0);
					setBusy(false);
				}
			}
			async function createFolder() {
				const path = splitGroupPath(folderDraft ?? "");
				if (path.length === 0) {
					setFolderError("分组不能为空：多级用 / 分隔，例如 生产/华东");
					return;
				}
				setBusy(true);
				setFolderError(void 0);
				clear();
				try {
					const result = await api.post("/api/uniterminal/folders", { path });
					if (!result.ok) {
						setFolderError("新建分组失败：" + result.error.message);
						return;
					}
					setOk("已新建分组 " + path.join(" / "));
					setFolderDraft(void 0);
					setReloadToken((token) => token + 1);
				} catch (error) {
					setFolderError("新建分组失败：" + errorText(error));
				} finally {
					setBusy(false);
				}
			}
			/** 空的也删得掉；其中的主机不会被删，只会回到根层。宿主只按路径认分组，所以先算路径。 */
			async function removeFolder(node) {
				const path = groupPathOf(groupTree, node.id);
				if (path.length === 0) {
					setNotice("这个分组已经不存在，请重新加载列表");
					return;
				}
				setBusy(true);
				clear();
				try {
					const result = await api.post("/api/uniterminal/folders/delete", { path });
					if (!result.ok) {
						setNotice("删除分组失败：" + result.error.message);
						return;
					}
					setPendingFolderId(void 0);
					setOk("已删除分组 " + path.join(" / ") + "：其中的主机已回到根层");
					setReloadToken((token) => token + 1);
				} catch (error) {
					setNotice("删除分组失败：" + String(error));
				} finally {
					setBusy(false);
				}
			}
			/** 就地改名：按 id 记住"哪一组在改"，默认值就是这一组自己的名字。 */
			function startFolderRename(node) {
				setPendingFolderId(void 0);
				setRenamingId(node.id);
				setRenameDraft(node.name);
				clear();
			}
			function cancelFolderRename() {
				setRenamingId(void 0);
				setRenameDraft("");
			}
			/**
			* 改名：宿主只按路径认分组（POST /folders/rename 的入参是 {path,name}），所以先用
			* 分组表算出路径再提交。M10-A 之后它只改 group.name 一个字段——子分组与其中的主机
			* 跟着组走，颜色也不必再搬家（颜色就存在这一组自己身上）。
			*/
			async function renameFolder(node, name) {
				const trimmed = name.trim();
				if (trimmed === "") {
					setNotice("分组名不能为空");
					return;
				}
				const path = groupPathOf(groupTree, node.id);
				if (path.length === 0) {
					setNotice("这个分组已经不存在，请重新加载列表");
					return;
				}
				setBusy(true);
				clear();
				try {
					const result = await api.post("/api/uniterminal/folders/rename", {
						path,
						name: trimmed
					});
					if (!result.ok) {
						setNotice("重命名分组失败：" + result.error.message);
						return;
					}
					const payload = result.data;
					cancelFolderRename();
					setOk((payload.renamed ?? 0) === 0 ? "分组名没有变化" : "已重命名分组 " + [...path.slice(0, -1), trimmed].join(" / "));
					setReloadToken((token) => token + 1);
				} catch (error) {
					setNotice("重命名分组失败：" + String(error));
				} finally {
					setBusy(false);
				}
			}
			/** 折叠/展开一个分组：先落 state 再写 sessionStorage，存不下也不影响这次渲染。 */
			function toggleGroup(key) {
				const next = collapsedGroups.includes(key) ? collapsedGroups.filter((item) => item !== key) : [...collapsedGroups, key];
				setCollapsedGroups(next);
				writeCollapsedGroups(next);
			}
			/**
			* 分组名称颜色：本地先改这一组（立即看到效果），再把这一组 POST 回宿主。
			* 失败只在 notice 里提示——颜色是装饰，绝不挡住主机列表和连接。
			*/
			function saveGroupColor(id, color) {
				setGroups((current) => current.map((group) => group.id === id ? withGroupColor(group, color) : group));
				clear();
				colorSaveQueue.current = colorSaveQueue.current.then(() => persistGroupColor(id, color));
			}
			async function persistGroupColor(id, color) {
				try {
					const result = await api.post("/api/uniterminal/groups/color", {
						groupId: id,
						color
					});
					if (!result.ok) setNotice("分组颜色保存失败：" + result.error.message);
				} catch (error) {
					setNotice("分组颜色保存失败：" + String(error));
				}
			}
			/** 手写路径 → 分组 id：查不到就按 POST /folders 建出整条链（改造前"写路径即建组"的手感）。 */
			async function ensureGroupId(path) {
				if (path.length === 0) return null;
				const existing = findGroupByPath(groupTree, path);
				if (existing !== void 0) return existing.id;
				const result = await api.post("/api/uniterminal/folders", { path });
				if (!result.ok) throw new GroupCreateError(result.error.message);
				const createdId = result.data.group?.id;
				if (typeof createdId !== "string") {
					reportClient("client.group-create-failed", {
						reason: "missing-group-id",
						path: path.join(" / ")
					});
					throw new GroupCreateError("服务返回异常，请重试");
				}
				return createdId;
			}
			/** 走既有 POST /profiles 回写 groupId；留空即移出到根层。 */
			async function moveToGroup(profile, value) {
				const path = splitGroupPath(value);
				setBusy(true);
				clear();
				try {
					const groupId = await ensureGroupId(path);
					const result = await api.post("/api/uniterminal/profiles", { profile: {
						...profile,
						groupId
					} });
					if (!result.ok) {
						setNotice("移动分组失败：" + result.error.message);
						return;
					}
					setOk(groupId === null ? "已把 " + profile.name + " 移出分组（回到根层）" : "已把 " + profile.name + " 移入 " + path.join(" / "));
					setMovingId(void 0);
					setMovePath("");
					setReloadToken((token) => token + 1);
				} catch (error) {
					setNotice("移动分组失败：" + errorText(error));
				} finally {
					setBusy(false);
				}
			}
			/** 编辑保存前重新拉一次存档：ProfileStore.upsert 是整条替换，漏字段会被静默清空。 */
			async function fetchStoredProfile(id) {
				const result = await api.get("/api/uniterminal/profiles");
				if (!result.ok) throw new Error(result.error.message);
				return (Array.isArray(result.data.profiles) ? result.data.profiles : []).find((profile) => profile.id === id);
			}
			/** 表单收起：添加与编辑共用同一份草稿状态。 */
			function closeForm() {
				setAdding(false);
				setEditingId(void 0);
				setDraft(EMPTY_DRAFT);
			}
			function cancelDraft() {
				closeForm();
				setFormError(void 0);
			}
			/** 点「编辑」：复用同一个内联表单，预填存档值。 */
			function openEdit(profile) {
				setEditingId(profile.id);
				setDraft({
					name: profile.name,
					host: profile.host ?? "",
					port: String(profile.port ?? 22),
					user: profile.user ?? "",
					group: groupPathOf(groupTree, profile.groupId).join("/"),
					proxyJump: proxyJumpOf(profile).join(", ")
				});
				setFormError(void 0);
				setAdding(true);
			}
			async function submitDraft() {
				const invalid = validateDraft(draft);
				if (invalid !== void 0) {
					setFormError(invalid);
					return;
				}
				setBusy(true);
				setFormError(void 0);
				clear();
				const name = draft.name.trim();
				const hops = splitProxyJump(draft.proxyJump);
				const groupText = draft.group;
				try {
					const groupId = await ensureGroupId(splitGroupPath(groupText));
					const edited = {
						name,
						host: draft.host.trim(),
						port: Number(draft.port.trim()),
						user: draft.user.trim() === "" ? void 0 : draft.user.trim(),
						groupId
					};
					let body;
					if (editingId === void 0) body = { profile: {
						...edited,
						kind: "ssh"
					} };
					else {
						const stored = await fetchStoredProfile(editingId);
						if (stored === void 0) {
							setFormError("这台主机已不存在，请重新加载列表");
							return;
						}
						body = { profile: {
							...stored,
							...edited,
							id: stored.id
						} };
					}
					if (hops.length > 0) body.profile.proxyJump = hops;
					else delete body.profile.proxyJump;
					const result = await api.post("/api/uniterminal/profiles", body);
					if (!result.ok) {
						setFormError(result.error.message);
						return;
					}
					const payload = result.data;
					setOk((editingId === void 0 ? "已添加 " : "已保存 ") + String(payload.profile?.name ?? name));
					closeForm();
					setReloadToken((token) => token + 1);
				} catch (error) {
					setFormError(error instanceof GroupCreateError ? "新建分组失败：" + error.message : errorText(error));
				} finally {
					setBusy(false);
				}
			}
			/** 记一次结论：结论留存（不再 10 秒后消失），同时把芯片的时钟推到"现在"。 */
			function recordTest(profileId, result) {
				setTestResults((current) => ({
					...current,
					[profileId]: result
				}));
				setNow(Date.now());
				return result;
			}
			/**
			* 测试连接：后端建一条临时连接再立刻关掉，这里把结论记成状态。
			*
			* rowFeedback=false 是「测试全部」进来的：行内按钮不跟着三台一起闪，
			* 进度写在工具条那颗按钮上，行里看芯片。
			*/
			async function testConnection(profile, rowFeedback = true) {
				if (rowFeedback) setTestingId(profile.id);
				try {
					const result = await api.post("/api/uniterminal/profiles/test", { id: profile.id });
					if (!result.ok) return recordTest(profile.id, {
						ok: false,
						error: testFailureText(result.error),
						at: Date.now()
					});
					const payload = result.data;
					if (payload.ok === true) return recordTest(profile.id, {
						ok: true,
						ms: payload.ms ?? 0,
						at: Date.now()
					});
					return recordTest(profile.id, {
						ok: false,
						error: String(payload.error ?? "未知错误"),
						at: Date.now()
					});
				} catch (error) {
					return recordTest(profile.id, {
						ok: false,
						error: errorText(error),
						at: Date.now()
					});
				} finally {
					if (rowFeedback) setTestingId(void 0);
				}
			}
			/**
			* 测试全部：最多 3 台并发，进度写在按钮上，跑的时候按钮禁用。
			* 重入靠 bulkRunRef 挡：同一帧里连点两下时 state 还没来得及变成"在跑"。
			*/
			async function testAll() {
				if (bulkRunRef.current) return;
				if (profiles.length === 0) {
					setNotice("列表里还没有主机：先添加主机再测试");
					return;
				}
				bulkRunRef.current = true;
				setBulk({
					done: 0,
					total: profiles.length
				});
				clear();
				try {
					await runWithConcurrency(profiles, 3, async (profile) => {
						await testConnection(profile, false);
						setBulk((current) => current === void 0 ? current : {
							done: current.done + 1,
							total: current.total
						});
					});
					setOk("已测试 " + String(profiles.length) + " 台主机");
				} finally {
					bulkRunRef.current = false;
					setBulk(void 0);
				}
			}
			/**
			* 收藏切换：先改本地（星标与置顶排序立刻生效），再把整条存档回写。
			* 回写失败就退回原值——界面不能停在一个没能保存的收藏上。
			*/
			async function togglePinned(profile) {
				const next = profile.pinned !== true;
				const apply = (value) => {
					setProfiles((current) => current.map((item) => item.id === profile.id ? {
						...item,
						pinned: value
					} : item));
				};
				apply(next);
				clear();
				try {
					const result = await api.post("/api/uniterminal/profiles", { profile: {
						...profile,
						pinned: next
					} });
					if (!result.ok) {
						apply(!next);
						setNotice("更新收藏失败：" + result.error.message);
					}
				} catch (error) {
					apply(!next);
					setNotice("更新收藏失败：" + errorText(error));
				}
			}
			/** 抽屉关掉之后回来的响应要丢掉：用户已经不看这一台了，别把抽屉又打开。 */
			function settleInspect(profileId, next) {
				setInspect((current) => current !== void 0 && current.profileId === profileId ? {
					profileId,
					...next
				} : current);
			}
			/** 巡检：POST /profiles/inspect 打一次只读采集，结果进抽屉。 */
			async function runInspect(profileId) {
				setInspect({
					profileId,
					loading: true
				});
				try {
					const result = await api.post("/api/uniterminal/profiles/inspect", { id: profileId });
					if (!result.ok) {
						settleInspect(profileId, {
							loading: false,
							error: result.error.message
						});
						return;
					}
					const payload = result.data;
					if (payload.ok !== true) {
						settleInspect(profileId, {
							loading: false,
							error: payload.error ?? "未知错误"
						});
						return;
					}
					settleInspect(profileId, {
						loading: false,
						data: payload
					});
				} catch (error) {
					settleInspect(profileId, {
						loading: false,
						error: errorText(error)
					});
				}
			}
			/** 点芯片：先开抽屉（立刻给出"正在巡检"），再发请求。 */
			function openInspect(profile) {
				runInspect(profile.id);
			}
			function select(profile) {
				if (profile.kind !== "ssh") {
					setNotice("目前只支持 SSH 连接");
					return;
				}
				onSelect(profile, rememberedIds.includes(profile.id));
			}
			/**
			* 菜单锚点只有**一套基准**：在视口里量、再减去面板的视口坐标，得到"相对面板"的坐标。
			*
			* 鼠标路径从事件坐标减（见两处 onContextMenu），键盘 / 按钮路径没有鼠标坐标，
			* 就从触发元素自己的 rect 减——两条路得到同一个坐标系，不要另造一套。
			* （面板是 position: relative，所以主题给祖先加 transform 也不会把菜单带偏。）
			*/
			function anchorOf(element) {
				const rect = element.getBoundingClientRect();
				const pane = paneRef.current;
				const paneRect = pane?.getBoundingClientRect();
				return menuAnchor(rect.right - (paneRect?.left ?? 0), rect.bottom - (paneRect?.top ?? 0), pane?.clientWidth ?? 0);
			}
			/** 打开主机菜单：trigger 既当锚点，也是关闭后焦点要回的元素。 */
			function openRowMenu(trigger, profileId) {
				setMenu({
					...anchorOf(trigger),
					profileId,
					trigger
				});
			}
			/** 打开分组菜单：与主机菜单同一套坐标基准与焦点归还规则。 */
			function openGroupMenu(trigger, groupId) {
				setGroupMenu({
					...anchorOf(trigger),
					groupId,
					trigger
				});
			}
			const groupIds = new Set(groupRows.map((node) => node.id));
			/** 收藏区：与所在分组无关的一份汇总，只读同一批 profile（不复制任何状态）。 */
			const favorites = profiles.filter((profile) => profile.pinned === true && (!filtering || filter.hostIds.has(profile.id)));
			const rootProfiles = pinnedFirst(profiles.filter((profile) => groupIdOf(profile) === null));
			const strays = pinnedFirst(profiles.filter((profile) => {
				const id = groupIdOf(profile);
				return id !== null && !groupIds.has(id);
			}));
			/**
			* 行内状态芯片：状态机在 chipState（纯函数，带单测），这里只管把它画出来。
			* 颜色只表达结论（绿 / 红），没测过与"变旧"都靠不透明度说话。
			*/
			const chipButton = (profile) => {
				const chip = chipState(testResults[profile.id], now);
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "uniterminal-status-chip",
					style: {
						color: chip.kind === "ok" ? COLOR_SUCCESS : chip.kind === "fail" ? COLOR_DANGER : "inherit",
						opacity: chip.kind === "none" ? .62 : chip.dim ? .55 : 1
					},
					"aria-label": "巡检详情：" + profile.name + "，" + chip.label,
					title: testResults[profile.id] === void 0 ? "还没有测试过这台主机（点开可以巡检）" : announcementOf(testResults[profile.id]) + "（点开查看巡检详情）",
					onClick: () => openInspect(profile),
					children: chip.label
				});
			};
			const row = (profile, depth) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "uniterminal-col",
				style: { gap: 4 },
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-hostrow uniterminal-row-tight",
						style: {
							gap: 6,
							paddingLeft: depth * 14
						},
						tabIndex: -1,
						onKeyDown: (event) => {
							if (!isMenuKey(event)) return;
							event.preventDefault();
							openRowMenu(event.currentTarget, profile.id);
						},
						onContextMenu: (event) => {
							event.preventDefault();
							const pane = paneRef.current;
							const rect = pane?.getBoundingClientRect();
							setMenu({
								...menuAnchor(event.clientX - (rect?.left ?? 0), event.clientY - (rect?.top ?? 0), pane?.clientWidth ?? 0),
								profileId: profile.id,
								trigger: event.currentTarget
							});
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "uniterminal-hostname uniterminal-self-center",
								style: {
									flex: "0 1 auto",
									textAlign: "left",
									overflow: "hidden"
								},
								title: detailOf(profile),
								onClick: () => select(profile),
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-hostname-text",
										title: profile.name,
										children: profile.name
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-hostdetail",
										children: detailOf(profile)
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "uniterminal-hosticons",
										children: [rememberedIds.includes(profile.id) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											title: "本机凭据文件里已经存有这台主机的密码",
											"aria-label": "已记住密码",
											style: {
												display: "inline-flex",
												alignItems: "center",
												verticalAlign: "middle",
												position: "relative",
												top: 1,
												color: "var(--dsw-alias-label-success, #3fb950)"
											},
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShieldCheckIcon, {})
										}), profile.auth !== void 0 && hasKeyAuth(profile.auth.kind) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											title: profile.auth.kind === "both" ? "两种都试：私钥与已保存的密码一起交给 SSH" : profile.auth.identityPath === void 0 ? "这台主机使用粘贴到本机凭据文件的私钥登录" : "这台主机使用私钥文件登录：" + profile.auth.identityPath,
											"aria-label": "使用私钥",
											style: {
												display: "inline-flex",
												alignItems: "center",
												verticalAlign: "middle",
												position: "relative",
												top: 1,
												color: "#b87333"
											},
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(KeyIcon, {})
										})]
									}),
									proxyJumpOf(profile).length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										title: "经这些跳板机连接：" + proxyJumpOf(profile).join(" → "),
										className: "uniterminal-small",
										style: { opacity: .75 },
										children: PROXY_JUMP_LABEL
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "uniterminal-grow"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "uniterminal-favorite",
								"aria-pressed": profile.pinned === true,
								"aria-label": "收藏：" + profile.name,
								style: { color: profile.pinned === true ? COLOR_FAVORITE : "inherit" },
								title: profile.pinned === true ? "已收藏：列表顶部的「收藏」里也有一份（点一下取消）" : "收藏：收藏的主机会在列表顶部单独列一份，本分组里也排在前面",
								onClick: () => void togglePinned(profile),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StarIcon, { filled: profile.pinned === true })
							}),
							chipButton(profile),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								style: { color: COLOR_SUCCESS },
								disabled: busy,
								"aria-label": "连接：" + profile.name,
								title: "打开连接面板（与单击主机名相同）",
								onClick: () => onSelect(profile, rememberedIds.includes(profile.id)),
								children: "连接"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "uniterminal-row-more uniterminal-compact",
								"aria-haspopup": "menu",
								"aria-expanded": menu?.profileId === profile.id,
								"aria-label": "更多操作：" + profile.name,
								title: "更多操作",
								onClick: (event) => {
									event.stopPropagation();
									openRowMenu(event.currentTarget, profile.id);
								},
								children: "⋯"
							})
						]
					}),
					movingId === profile.id && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "uniterminal-overlay",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "uniterminal-overlay-panel",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: "移入分组" }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["分组", /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SelectField, {
									label: "移入的分组",
									value: movePath,
									onChange: setMovePath,
									options: [
										{
											value: "",
											label: "根层（不分组）"
										},
										...movePath !== "" && !groupRows.some((row) => row.path.join("/") === movePath) ? [{
											value: movePath,
											label: movePath + "（当前）"
										}] : [],
										...groupRows.map((row) => ({
											value: row.path.join("/"),
											label: "　".repeat(row.depth) + row.path.join(" / ")
										}))
									]
								})] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "uniterminal-toolbar",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busy,
										onClick: () => void moveToGroup(profile, movePath),
										children: "确定"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busy,
										onClick: () => {
											setMovingId(void 0);
											setMovePath("");
										},
										children: "取消"
									})]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						...noticeLiveProps("ok"),
						className: "uniterminal-live",
						children: testResults[profile.id] !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "uniterminal-live-sr",
							children: announcementOf(testResults[profile.id])
						})
					})
				]
			}, profile.id);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "uniterminal-pane",
				ref: paneRef,
				style: { position: "relative" },
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-toolbar",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy || bulk !== void 0,
							title: "按最多 3 台并发测一遍列表里的主机：单台失败只记在它自己的芯片上",
							onClick: () => void testAll(),
							children: bulk === void 0 ? "测试全部" : "测试全部 " + String(bulk.done) + "/" + String(bulk.total)
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "uniterminal-search",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									"aria-hidden": true,
									className: "uniterminal-search-icon",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SearchIcon, {})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									value: query,
									maxLength: 16,
									placeholder: "搜索主机 / IP / 分组",
									"aria-label": "搜索主机、IP 或分组",
									onChange: (event) => setQuery(event.target.value)
								}),
								query !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "清空搜索",
									title: "清空搜索",
									onClick: () => setQuery(""),
									children: "×"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "uniterminal-hint uniterminal-config-note",
						children: "~/.ssh/config 只读导入：在这里增删改主机，都不会回写那个文件。"
					}),
					folderDraft !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "uniterminal-overlay",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "uniterminal-overlay-panel",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: "新建分组" }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["分组", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									value: folderDraft,
									placeholder: "生产/华东（多级用 / 分隔，可以先建空分组）",
									onChange: (event) => setFolderDraft(event.target.value)
								})] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "uniterminal-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busy,
										onClick: () => void createFolder(),
										children: "新建"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busy,
										onClick: () => {
											setFolderDraft(void 0);
											setFolderError(void 0);
										},
										children: "取消"
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									...noticeLiveProps("error"),
									className: "uniterminal-live",
									children: folderError !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "uniterminal-notice",
										children: folderError
									})
								})
							]
						})
					}),
					adding && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "uniterminal-overlay",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "uniterminal-overlay-panel",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									style: { opacity: .75 },
									children: editingId === void 0 ? "添加主机" : "编辑 " + (profiles.find((profile) => profile.id === editingId)?.name ?? draft.name)
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["名称", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									value: draft.name,
									placeholder: "生产 Web 01",
									maxLength: 16,
									onChange: (event) => setDraft({
										...draft,
										name: event.target.value
									})
								})] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["主机", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									value: draft.host,
									placeholder: "192.0.2.10",
									onChange: (event) => setDraft({
										...draft,
										host: event.target.value
									})
								})] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["端口", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									value: draft.port,
									inputMode: "numeric",
									onChange: (event) => setDraft({
										...draft,
										port: event.target.value
									})
								})] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["用户", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									value: draft.user,
									onChange: (event) => setDraft({
										...draft,
										user: event.target.value
									})
								})] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["分组", /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SelectField, {
									label: "分组",
									value: creatingGroup ? NEW_GROUP_OPTION : draft.group,
									onChange: (value) => {
										if (value === NEW_GROUP_OPTION) {
											setCreatingGroup(true);
											setDraft({
												...draft,
												group: ""
											});
											return;
										}
										setCreatingGroup(false);
										setDraft({
											...draft,
											group: value
										});
									},
									options: [
										{
											value: "",
											label: "根层（不分组）"
										},
										...!creatingGroup && draft.group !== "" && !groupRows.some((row) => row.path.join("/") === draft.group) ? [{
											value: draft.group,
											label: draft.group + "（当前）"
										}] : [],
										...groupRows.map((row) => ({
											value: row.path.join("/"),
											label: "　".repeat(row.depth) + row.path.join(" / ")
										})),
										{
											value: NEW_GROUP_OPTION,
											label: "＋ 新建分组…"
										}
									]
								})] }),
								creatingGroup && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["新分组", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									autoFocus: true,
									value: draft.group,
									placeholder: "生产/华东（多级用 / 分隔）",
									onChange: (event) => setDraft({
										...draft,
										group: event.target.value
									})
								})] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [
									"跳板机（可选）",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										value: draft.proxyJump,
										placeholder: "bastion.example.com 或 user@host:2222",
										onChange: (event) => setDraft({
											...draft,
											proxyJump: event.target.value
										})
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-hint",
										style: { display: "block" },
										children: "按顺序经过这些跳板机；留空表示直连。多跳用逗号分隔。"
									})
								] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "uniterminal-row",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: busy,
											title: "读取 ~/.ssh/config，把其中的主机批量加进列表",
											onClick: () => void previewImport(),
											children: "从 ~/.ssh/config 导入"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "uniterminal-self-center",
											disabled: busy,
											onClick: () => void submitDraft(),
											children: editingId === void 0 ? "保存主机" : "保存修改"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "uniterminal-self-center",
											disabled: busy,
											onClick: cancelDraft,
											children: "取消"
										})
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									...noticeLiveProps("error"),
									className: "uniterminal-live",
									children: formError !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "uniterminal-notice",
										children: formError
									})
								})
							]
						})
					}),
					inspect !== void 0 && (() => {
						const target = profiles.find((item) => item.id === inspect.profileId);
						if (target === void 0) return null;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "uniterminal-overlay",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-overlay-panel",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: "主机 " + target.name }),
									inspect.loading && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "uniterminal-hint",
										children: "正在巡检这台主机…"
									}),
									!inspect.loading && inspect.error !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "uniterminal-notice",
										children: "巡检失败：" + inspect.error
									}),
									!inspect.loading && inspect.error === void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "uniterminal-col",
										style: { gap: 2 },
										children: drawerRows(inspect.data, testResults[target.id], now).map((fact) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "uniterminal-inspect-row",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "uniterminal-inspect-label",
												children: fact.label
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "uniterminal-inspect-value",
												children: fact.value
											})]
										}, fact.label))
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "uniterminal-row",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: inspect.loading,
												title: "重新采集一次这台主机的系统、CPU、内存与磁盘信息",
												onClick: () => void runInspect(target.id),
												children: "重新巡检"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: inspect.loading || testingId === target.id,
												title: "建一条临时连接后立刻断开：结论会同时更新行内芯片",
												onClick: () => void testConnection(target),
												children: "测试连接"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setInspect(void 0),
												children: "关闭"
											})
										]
									})
								]
							})
						});
					})(),
					!loaded && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "uniterminal-hint",
						children: "加载主机列表…"
					}),
					loaded && profiles.length === 0 && groupRows.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "uniterminal-hint",
						children: "还没有主机：点上面的「从 ~/.ssh/config 导入」「添加主机」或「新建分组」。"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-col uniterminal-fill",
						style: {
							gap: 2,
							overflowY: "auto"
						},
						children: [
							favorites.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-col",
								style: { gap: 2 },
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "uniterminal-favorites-head",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											style: {
												color: "var(--dsw-alias-label-warning, #d9a536)",
												display: "flex"
											},
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StarIcon, { filled: true })
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "收藏" }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "uniterminal-small",
											children: [
												"· ",
												favorites.length,
												" 台"
											]
										})
									]
								}), favorites.map((profile) => row(profile, 0))]
							}),
							rootProfiles.filter((profile) => !filtering || filter.hostIds.has(profile.id)).map((profile) => row(profile, 0)),
							groupRows.map((node) => {
								const members = pinnedFirst(profiles.filter((profile) => profile.groupId === node.id && (!filtering || filter.hostIds.has(profile.id))));
								const label = node.path.join(" / ");
								const collapsed = collapsedGroups.includes(node.id);
								const nodeColor = node.color;
								const color = nodeColor !== void 0 && GROUP_COLOR_PATTERN.test(nodeColor) ? nodeColor : void 0;
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "uniterminal-col",
									style: { gap: 2 },
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "uniterminal-grouprow uniterminal-row-tight",
										style: {
											gap: 6,
											paddingLeft: 4 + node.depth * 14
										},
										tabIndex: -1,
										onKeyDown: (event) => {
											if (!isMenuKey(event)) return;
											event.preventDefault();
											openGroupMenu(event.currentTarget, node.id);
										},
										onContextMenu: (event) => {
											event.preventDefault();
											const pane = paneRef.current;
											const rect = pane?.getBoundingClientRect();
											setGroupMenu({
												...menuAnchor(event.clientX - (rect?.left ?? 0), event.clientY - (rect?.top ?? 0), pane?.clientWidth ?? 0),
												groupId: node.id,
												trigger: event.currentTarget
											});
										},
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												"aria-expanded": !collapsed,
												title: (collapsed ? "展开分组" : "折叠分组") + "：只影响这一屏的显示，不会改动主机与分组",
												style: {
													display: "flex",
													alignItems: "center",
													gap: 6,
													padding: 0,
													border: "none",
													background: "none",
													cursor: "pointer",
													fontSize: 14,
													fontWeight: 650,
													opacity: 1,
													color: color ?? "inherit"
												},
												onClick: () => toggleGroup(node.id),
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														"aria-hidden": true,
														style: { fontSize: 12 },
														children: collapsed ? "▸" : "▾"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														"aria-hidden": true,
														style: { fontSize: 12 },
														children: "📁"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "uniterminal-group-title",
														children: label
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: "uniterminal-body",
														style: {
															fontWeight: 400,
															opacity: .7
														},
														children: [
															"· ",
															members.length,
															" 台"
														]
													})
												]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
												type: "color",
												"aria-label": "分组 " + label + " 的名称颜色",
												title: "只改分组名称的颜色，不是终端配色",
												style: {
													width: 22,
													height: 16,
													padding: 0,
													border: "none",
													background: "none"
												},
												value: pickerHex(nodeColor),
												onChange: (event) => saveGroupColor(node.id, event.target.value),
												onContextMenu: (event) => event.stopPropagation()
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: busy || nodeColor === void 0,
												title: "重置这个分组的名称颜色：回到默认前景色",
												onClick: () => saveGroupColor(node.id, null),
												children: "重置颜色"
											}),
											renamingId === node.id ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
													type: "text",
													"aria-label": "分组 " + label + " 的新名称",
													title: "改这一组的名称：子分组与其中的主机跟着走，颜色留在这一组身上",
													value: renameDraft,
													autoFocus: true,
													disabled: busy,
													maxLength: 16,
													onChange: (event) => setRenameDraft(event.target.value),
													onKeyDown: (event) => {
														if (event.key === "Enter") {
															event.preventDefault();
															renameFolder(node, renameDraft);
														} else if (event.key === "Escape") {
															event.preventDefault();
															cancelFolderRename();
														}
													},
													style: { width: 160 }
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: busy,
													onClick: () => void renameFolder(node, renameDraft),
													children: "确定"
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: busy,
													onClick: cancelFolderRename,
													children: "取消"
												})
											] }) : null,
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: "uniterminal-row-more uniterminal-compact",
												"aria-haspopup": "menu",
												"aria-expanded": groupMenu?.groupId === node.id,
												"aria-label": "更多操作：分组 " + label,
												title: "更多操作",
												onClick: (event) => {
													event.stopPropagation();
													openGroupMenu(event.currentTarget, node.id);
												},
												children: "⋯"
											})
										]
									}), !collapsed && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "uniterminal-col",
										style: {
											gap: 2,
											marginLeft: 10 + node.depth * 14,
											paddingLeft: 10,
											borderLeft: "2px solid " + (color ?? "var(--ut-border)")
										},
										children: [members.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "uniterminal-small",
											style: { opacity: .45 },
											children: "（空分组）"
										}), members.map((profile) => row(profile, 0))]
									})]
								}, node.id);
							}),
							strays.map((profile) => row(profile, 0))
						]
					}),
					menu !== void 0 && (() => {
						const target = profiles.find((item) => item.id === menu.profileId);
						if (target === void 0) return null;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ContextMenu, {
							left: menu.left,
							right: menu.right,
							top: menu.top,
							label: "主机 " + target.name + " 的操作",
							returnFocusTo: menu.trigger,
							onClose: () => setMenu(void 0),
							items: [
								{
									label: "编辑",
									onSelect: () => openEdit(target)
								},
								{
									label: "移入分组…",
									onSelect: () => {
										setMovingId(target.id);
										setMovePath(groupPathOf(groupTree, target.groupId).join("/"));
									}
								},
								{
									label: "测试连接",
									onSelect: () => void testConnection(target)
								},
								{
									label: "删除",
									danger: true,
									onSelect: () => setPendingDeleteId(target.id)
								}
							]
						});
					})(),
					groupMenu !== void 0 && (() => {
						const node = groupRows.find((row) => row.id === groupMenu.groupId);
						if (node === void 0) return null;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ContextMenu, {
							left: groupMenu.left,
							right: groupMenu.right,
							top: groupMenu.top,
							label: "分组 " + node.path.join(" / ") + " 的操作",
							returnFocusTo: groupMenu.trigger,
							onClose: () => setGroupMenu(void 0),
							items: [{
								label: "重命名",
								onSelect: () => startFolderRename(node)
							}, {
								label: "删除分组",
								danger: true,
								onSelect: () => setPendingFolderId(node.id)
							}]
						});
					})(),
					importPreview !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfirmDialog, {
						title: "导入 ~/.ssh/config",
						message: "在 " + importPreview.path + " 中找到 " + String(importPreview.found) + " 台主机" + (importPreview.skipped > 0 ? "（另有 " + String(importPreview.skipped) + " 条跳过）" : "") + "。确认后它们会出现在「ssh 导入」分组里。",
						confirmLabel: "确认导入",
						onCancel: () => setImportPreview(void 0),
						onConfirm: () => {
							setImportPreview(void 0);
							importFromSshConfig();
						}
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						...noticeLiveProps("ok"),
						className: "uniterminal-live",
						children: notice !== void 0 && notice.kind === "ok" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: noticeClassName(notice.kind),
							children: notice.text
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						...noticeLiveProps("error"),
						className: "uniterminal-live",
						children: notice !== void 0 && notice.kind === "error" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: noticeClassName(notice.kind),
							children: notice.text
						})
					}),
					pendingHost !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfirmDialog, {
						title: "删除主机",
						message: "从本机列表删除「" + pendingHost.name + "」？只会删掉这台主机的配置与已保存的密码，不会影响远端主机。",
						confirmLabel: "删除",
						danger: true,
						onCancel: () => setPendingDeleteId(void 0),
						onConfirm: () => void remove(pendingHost)
					}),
					pendingGroup !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfirmDialog, {
						title: "删除分组",
						message: "删除分组「" + pendingGroup.name + "」？其中的主机会回到根层，不会被删除。",
						confirmLabel: "删除分组",
						danger: true,
						onCancel: () => setPendingFolderId(void 0),
						onConfirm: () => void removeFolder(pendingGroup)
					})
				]
			});
		}
		// src/client/SftpPanel.tsx
		/** 七个文件操作共用一条路由；下载与上传是两条流式端点。 */
		const OP_ENDPOINT = "/api/uniterminal/sftp/op";
		const TYPE_LABEL = {
			dir: "目录",
			file: "文件",
			symlink: "链接",
			other: "其他"
		};
		const TYPE_ICON = {
			dir: "📁",
			file: "📄",
			symlink: "🔗",
			other: "❔"
		};
		const SIZE_UNITS = [
			"KB",
			"MB",
			"GB",
			"TB"
		];
		/** 远端路径一律用 "/" 拼接；根目录本身就以 "/" 结尾，不能拼出 "//"。 */
		function childPath(directory, name) {
			return directory.endsWith("/") ? directory + name : directory + "/" + name;
		}
		function parentPath(path) {
			if (path === "/") return "/";
			const trimmed = path.endsWith("/") ? path.slice(0, -1) : path;
			const cut = trimmed.lastIndexOf("/");
			return cut <= 0 ? "/" : trimmed.slice(0, cut);
		}
		/** 面包屑每一段都带绝对路径：点回哪一层都不用再拼字符串。 */
		function crumbsOf(path) {
			const crumbs = [{
				label: "/",
				path: "/"
			}];
			let current = "";
			for (const part of path.split("/")) {
				if (part === "") continue;
				current += "/" + part;
				crumbs.push({
					label: part,
					path: current
				});
			}
			return crumbs;
		}
		/** 目录在前、文件在后，各自按名称排序（链接与其他归到文件一侧）。 */
		function sortEntries(entries) {
			return [...entries].sort((left, right) => {
				const leftDir = left.type === "dir";
				if (leftDir !== (right.type === "dir")) return leftDir ? -1 : 1;
				return left.name.localeCompare(right.name);
			});
		}
		/** 字节数按 1024 进制写成 1 位小数的可读文本。 */
		function bytesText(bytes) {
			if (!Number.isFinite(bytes) || bytes < 0) return "—";
			if (bytes < 1024) return String(bytes) + " B";
			let value = bytes / 1024;
			let unit = 0;
			while (value >= 1024 && unit < SIZE_UNITS.length - 1) {
				value /= 1024;
				unit += 1;
			}
			return value.toFixed(1) + " " + (SIZE_UNITS[unit] ?? "KB");
		}
		function sizeText(entry) {
			if (entry.type === "dir") return "—";
			return bytesText(entry.size);
		}
		/** 进度百分比：total 未知时按 0 处理，宽度永远不会变成 NaN%。 */
		function percentOf(loaded, total) {
			if (!Number.isFinite(total) || total <= 0) return 0;
			const value = Math.floor(loaded / total * 100);
			if (!Number.isFinite(value) || value < 0) return 0;
			return value > 100 ? 100 : value;
		}
		/**
		* 显示用百分比：大文件下 17 MB / 4 GB 只有 0.4%，整数百分比会抹成 0%，看着像没动。
		*/
		function percentText(loaded, total) {
			if (!Number.isFinite(total) || total <= 0) return "—";
			const value = loaded <= 0 ? 0 : Math.min(100, loaded / total * 100);
			if (value >= 100) return "100";
			if (value >= 10) return String(Math.floor(value));
			return value.toFixed(1);
		}
		/** 进度条宽度：恰好在动的时候至少给 2px，否则「条在走」根本看不见。 */
		function barWidth(loaded, total) {
			const value = percentOf(loaded, total);
			if (value <= 0 && loaded > 0) return "2px";
			return "max(2px, " + String(value) + "%)";
		}
		/** 传输速率：字节数与秒数都已知时，给用户一个「它确实在跑」的量。 */
		function speedText(loaded, elapsedSec) {
			if (!Number.isFinite(loaded) || loaded <= 0 || elapsedSec <= 0) return "";
			return " · " + bytesText(loaded / elapsedSec) + "/s";
		}
		/** 一行上传文案：进度、完成、取消、失败；失败带后端原文。 */
		function uploadText(row, elapsedSec) {
			if (row.status === "pending") return "等待上传";
			if (row.status === "uploading") {
				const elapsed = elapsedSec > 0 ? " · 已用 " + String(elapsedSec) + "s" : "";
				return "已传 " + bytesText(row.loaded) + " / " + bytesText(row.total) + "（" + percentText(row.loaded, row.total) + "%）" + speedText(row.loaded, elapsedSec) + elapsed;
			}
			if (row.status === "done") return "上传完成";
			if (row.status === "cancelled") return "已取消（远端未生成文件）";
			return "上传失败：" + String(row.error ?? "");
		}
		const pad2 = (value) => String(value).padStart(2, "0");
		/** ssh2 的 mtime 是秒；0 与非法值按「未知」显示。 */
		function timeText(mtime) {
			if (!Number.isFinite(mtime) || mtime <= 0) return "—";
			const date = /* @__PURE__ */ new Date(mtime * 1e3);
			return date.getFullYear() + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate()) + " " + pad2(date.getHours()) + ":" + pad2(date.getMinutes());
		}
		/** 结果行全部成功（或取消）后自动清除的等待；失败行永远不自动消失。 */
		const UPLOAD_RESULT_DISMISS_MS = 6e3;
		/** 「清除」按钮文案：只要结果行还在，这个按钮就在。 */
		const UPLOAD_CLEAR_LABEL = "清除";
		/** 只有「一批非空、且没有失败、也没有还在传的行」才自动清除。 */
		function shouldAutoDismissUploads(rows) {
			if (rows.length === 0) return false;
			return rows.every((row) => row.status === "done" || row.status === "cancelled");
		}
		/**
		* 按上面的策略挂一个定时器，返回取消函数——组件卸载或结果行变化时都要把定时器清掉，
		* 否则一次 unmount 之后还会去 setState。
		*/
		function scheduleUploadResultDismiss(rows, clear) {
			if (!shouldAutoDismissUploads(rows)) return () => void 0;
			const timer = setTimeout(clear, UPLOAD_RESULT_DISMISS_MS);
			return () => clearTimeout(timer);
		}
		/**
		* 上传结果行（M3-9）：进度条只在「传输中」出现，完成 / 失败 / 已取消只留一行文字；
		* 「清除」在结果行存在时始终可见，失败行因此永远能被用户读完再手动关掉。
		*/
		function uploadResultsView(rows, handlers, elapsedSec) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "uniterminal-col uniterminal-small",
				style: { gap: 4 },
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "uniterminal-row",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "uniterminal-hint uniterminal-flex-auto",
						children: "上传结果"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						style: { padding: "1px 6px" },
						onClick: handlers.clear,
						children: UPLOAD_CLEAR_LABEL
					})]
				}), rows.map((row, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "uniterminal-col",
					style: { gap: 2 },
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-row uniterminal-wrap",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-break",
								children: row.name
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								...noticeLiveProps("error"),
								className: "uniterminal-live",
								children: row.status === "failed" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									style: { color: "var(--dsw-alias-label-error, #e5534b)" },
									children: uploadText(row, elapsedSec)
								})
							}),
							row.status !== "failed" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: { opacity: row.status === "done" ? .85 : 1 },
								children: uploadText(row, elapsedSec)
							}),
							row.status === "uploading" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								style: { padding: "1px 6px" },
								onClick: handlers.cancel,
								children: "取消上传"
							})
						]
					}), row.status === "uploading" && row.total > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "uniterminal-upload-bar uniterminal-progress-track",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "uniterminal-progress-fill",
							style: {
								width: barWidth(row.loaded, row.total),
								background: "var(--dsw-alias-label-info, #5a8dee)"
							}
						})
					})]
				}, row.name + ":" + String(index)))]
			});
		}
		/**
		* 远端文件面板（M3-4a）：列目录、上传、下载、新建目录、删除。
		* 所有 JSON 响应都先取 text 再走 parseJsonSafe；下载交给浏览器原生（a + download），
		* 上传请求体就是 File 本身，两处都不会把文件读进内存。
		* M3-6：上传改走 XHR（只有 xhr.upload.onprogress 有真实进度，也只有 abort() 能中断），
		* 并且上传期间面板照常可用——只禁用「上传」按钮本身，避免同一个文件被并发写。
		*/
		function SftpPanel({ sessionId }) {
			const [path, setPath] = (0, react.useState)("/");
			const [entries, setEntries] = (0, react.useState)(void 0);
			const [loading, setLoading] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)(void 0);
			const [reloadKey, setReloadKey] = (0, react.useState)(0);
			const [selected, setSelected] = (0, react.useState)(void 0);
			const [deletePending, setDeletePending] = (0, react.useState)(false);
			const [deleting, setDeleting] = (0, react.useState)(false);
			const [mkdirOpen, setMkdirOpen] = (0, react.useState)(false);
			const [newDirName, setNewDirName] = (0, react.useState)("");
			const [creating, setCreating] = (0, react.useState)(false);
			const [uploading, setUploading] = (0, react.useState)(false);
			const [uploads, setUploads] = (0, react.useState)([]);
			/** 一次性提示走共享模型（notice.ts）：成功是绿、失败是红，过期规则由那一个来源统一负责。 */
			const { notice, setNotice, setOk, clear } = useNotice();
			/** 待确认的覆盖：远端已有同名文件时不静默覆盖，先问一次。 */
			const [conflicts, setConflicts] = (0, react.useState)(void 0);
			/** 上传期间每秒 +1：进度数字不动时，这个秒数至少能证明它没死。 */
			const [elapsedSec, setElapsedSec] = (0, react.useState)(0);
			const fileInputRef = (0, react.useRef)(null);
			/** 正在传输的那个 XHR：取消按钮要能真的打断它。 */
			const activeXhrRef = (0, react.useRef)(void 0);
			/** 正在下载的那一个文件：有了 total 才是真进度条。 */
			const [download, setDownload] = (0, react.useState)(void 0);
			const abortDownloadRef = (0, react.useRef)(void 0);
			const cancelledRef = (0, react.useRef)(false);
			(0, react.useEffect)(() => scheduleUploadResultDismiss(uploads, () => setUploads([])), [uploads]);
			(0, react.useEffect)(() => {
				if (!uploading && download === void 0) {
					setElapsedSec(0);
					return;
				}
				const timer = setInterval(() => setElapsedSec((seconds) => seconds + 1), 1e3);
				return () => clearInterval(timer);
			}, [uploading, download]);
			(0, react.useEffect)(() => {
				let cancelled = false;
				setLoading(true);
				setError(void 0);
				setSelected(void 0);
				setDeletePending(false);
				(async () => {
					try {
						const res = await api.post(OP_ENDPOINT, {
							sessionId,
							op: "ls",
							path
						});
						if (cancelled) return;
						if (!res.ok) {
							setEntries(void 0);
							setError(res.error.message);
							return;
						}
						setEntries(sortEntries(res.data.entries ?? []));
					} catch (caught) {
						if (!cancelled) {
							setEntries(void 0);
							setError(String(caught));
						}
					} finally {
						if (!cancelled) setLoading(false);
					}
				})();
				return () => {
					cancelled = true;
				};
			}, [
				sessionId,
				path,
				reloadKey
			]);
			const reload = () => setReloadKey((key) => key + 1);
			/** 上传期间允许切目录：本批文件的目标目录在发起时就已确定，换个目录看也不影响它们。 */
			const navigate = (next) => {
				if (next === path) return;
				setPath(next);
				setError(void 0);
				clear();
				setMkdirOpen(false);
				setNewDirName("");
			};
			/** 单个非流式操作：成功返回 undefined，失败返回后端 error 原文。 */
			async function runOp(op, target) {
				try {
					const res = await api.post(OP_ENDPOINT, {
						sessionId,
						op,
						path: target
					});
					if (!res.ok) return res.error.message;
					return;
				} catch (caught) {
					return String(caught);
				}
			}
			async function createDirectory() {
				const name = newDirName.trim();
				if (name === "") {
					setNotice("请输入目录名");
					return;
				}
				if (name.includes("/")) {
					setNotice("目录名不能包含 /");
					return;
				}
				if (creating) return;
				setCreating(true);
				clear();
				const failure = await runOp("mkdir", childPath(path, name));
				setCreating(false);
				if (failure !== void 0) {
					setNotice(failure);
					return;
				}
				setNewDirName("");
				setMkdirOpen(false);
				reload();
			}
			/** 删除的第二步（第一步是工具栏「删除」拉出的确认条）：目录走 rmdir，其余走 unlink。 */
			async function removeSelected() {
				if (selected === void 0 || deleting) return;
				const target = selected;
				setDeleting(true);
				clear();
				const failure = await runOp(target.type === "dir" ? "rmdir" : "unlink", target.path);
				setDeleting(false);
				setDeletePending(false);
				if (failure !== void 0) {
					setNotice(failure);
					return;
				}
				reload();
			}
			/**
			* 单个文件走 XHR：fetch 拿不到上传进度、也没法中断，这两条正是 M3-6 的缺陷。
			* 请求体直接是 File 对象——浏览器自己读盘，这里不把内容读进内存。
			*/
			function sendFile(url, file, onProgress) {
				return new Promise((resolve) => {
					const xhr = new XMLHttpRequest();
					activeXhrRef.current = xhr;
					xhr.open("POST", url);
					xhr.setRequestHeader("content-type", "application/octet-stream");
					xhr.upload.onprogress = (event) => {
						onProgress(event.loaded, event.total > 0 ? event.total : file.size);
					};
					xhr.onload = () => {
						const payload = parseJsonSafe(xhr.responseText, xhr.status);
						resolve(xhr.status < 200 || xhr.status >= 300 ? {
							ok: false,
							error: String(payload.error ?? xhr.status)
						} : { ok: true });
					};
					xhr.onerror = () => resolve({
						ok: false,
						error: "网络错误：上传没有完成"
					});
					xhr.onabort = () => resolve({
						ok: false,
						cancelled: true
					});
					xhr.onloadend = () => {
						if (activeXhrRef.current === xhr) activeXhrRef.current = void 0;
					};
					const poll = setInterval(() => {
						(async () => {
							const res = await api.get("/api/uniterminal/sftp/upload-progress?sessionId=" + encodeURIComponent(sessionId));
							if (!res.ok) return;
							const received = res.data.receivedBytes;
							if (typeof received === "number") onProgress(received, file.size);
						})();
					}, 500);
					const stopPoll = () => clearInterval(poll);
					xhr.onloadend = () => {
						stopPoll();
						if (activeXhrRef.current === xhr) activeXhrRef.current = void 0;
					};
					xhr.send(file);
				});
			}
			/** 取消上传：断掉当前这次传输，本批没轮到的文件也一并标成「已取消」。 */
			const cancelUploads = () => {
				cancelledRef.current = true;
				activeXhrRef.current?.abort();
			};
			/**
			* 逐个上传：每个文件一行进度与结果，某文件失败不影响后续文件。
			* 目标目录在发起这一刻就定死——上传期间用户可以去别的目录，本批文件仍落到发起处。
			*/
			async function uploadFiles(files, overwrite = false) {
				if (files.length === 0 || uploading) return;
				const directory = path;
				if (!overwrite) {
					const existing = [];
					for (const file of files) if (await runOp("stat", childPath(directory, file.name)) === void 0) existing.push(file.name);
					if (existing.length > 0) {
						setConflicts({
							files,
							existing
						});
						return;
					}
				}
				cancelledRef.current = false;
				setUploading(true);
				clear();
				setUploads(files.map((file) => ({
					name: file.name,
					status: "pending",
					loaded: 0,
					total: file.size
				})));
				const patch = (index, next) => {
					setUploads((current) => current.map((row, rowIndex) => rowIndex === index ? {
						...row,
						...next
					} : row));
				};
				for (let index = 0; index < files.length; index += 1) {
					const file = files[index];
					if (file === void 0) continue;
					if (cancelledRef.current) break;
					patch(index, {
						status: "uploading",
						loaded: 0,
						total: file.size
					});
					const result = await sendFile("/api/uniterminal/sftp/upload?sessionId=" + encodeURIComponent(sessionId) + "&path=" + encodeURIComponent(childPath(directory, file.name)) + (overwrite ? "&overwrite=true" : ""), file, (loaded, total) => patch(index, {
						loaded,
						total
					}));
					if (result.cancelled === true) {
						patch(index, { status: "cancelled" });
						cancelledRef.current = true;
						break;
					}
					if (result.ok) patch(index, {
						status: "done",
						loaded: file.size,
						total: file.size
					});
					else patch(index, {
						status: "failed",
						error: result.error
					});
				}
				setUploads((current) => current.map((row) => row.status === "pending" ? {
					...row,
					status: "cancelled"
				} : row));
				activeXhrRef.current = void 0;
				setUploading(false);
				reload();
			}
			/**
			* 下载：优先用 File System Access 流式写盘（有真实进度、不占内存）；
			* 环境不支持时回退浏览器原生下载，并明确告诉用户已开始——否则面板里点完毫无反馈。
			*/
			async function downloadEntry(entry) {
				const url = downloadUrl(entry);
				const picker = globalThis.showSaveFilePicker;
				if (picker === void 0) {
					setOk("已交给浏览器下载：" + entry.name);
					const anchorElement = document.createElement("a");
					anchorElement.href = url;
					anchorElement.download = entry.name;
					anchorElement.click();
					return;
				}
				let writable;
				try {
					writable = await (await picker({ suggestedName: entry.name })).createWritable();
				} catch {
					return;
				}
				const controller = new AbortController();
				abortDownloadRef.current = controller;
				try {
					const response = await fetch(url, { signal: controller.signal });
					if (!response.ok || response.body === null) throw new Error("下载失败：" + String(response.status));
					const total = Number(response.headers.get("content-length") ?? 0) || entry.size;
					let loaded = 0;
					setDownload({
						name: entry.name,
						loaded: 0,
						total
					});
					const reader = response.body.getReader();
					for (;;) {
						const { done, value } = await reader.read();
						if (done) break;
						await writable.write(value);
						loaded += value.byteLength;
						setDownload({
							name: entry.name,
							loaded,
							total
						});
					}
					await writable.close();
					setOk("已保存 " + entry.name);
				} catch (error) {
					if (error.name === "AbortError") setOk("已取消下载");
					else setNotice("下载失败：" + String(error));
					try {
						await writable.close();
					} catch {}
				} finally {
					setDownload(void 0);
					abortDownloadRef.current = void 0;
				}
			}
			/** 覆盖：带着 overwrite=true 重跑这批文件。 */
			const confirmOverwrite = () => {
				const pending = conflicts;
				setConflicts(void 0);
				if (pending !== void 0) uploadFiles(pending.files, true);
			};
			/** 跳过：只上传远端不存在的那些。 */
			const skipExisting = () => {
				const pending = conflicts;
				setConflicts(void 0);
				if (pending === void 0) return;
				const fresh = pending.files.filter((file) => !pending.existing.includes(file.name));
				if (fresh.length > 0) uploadFiles(fresh, false);
			};
			const downloadUrl = (entry) => "/api/uniterminal/sftp/download?sessionId=" + encodeURIComponent(sessionId) + "&path=" + encodeURIComponent(entry.path);
			const crumbs = crumbsOf(path);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "uniterminal-col",
				style: {
					gap: 8,
					flex: "1 1 auto",
					minHeight: 0
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-row uniterminal-wrap uniterminal-shrink",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: path === "/",
								onClick: () => navigate(parentPath(path)),
								children: "上级目录"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: reload,
								children: "刷新"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-row-tight uniterminal-wrap uniterminal-shrink uniterminal-body",
								style: { gap: 2 },
								children: crumbs.map((crumb, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "uniterminal-shrink",
									style: {
										display: "inline-flex",
										alignItems: "center",
										gap: 2
									},
									children: [index > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										style: { opacity: .5 },
										children: "/"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										style: {
											padding: "1px 4px",
											border: "none",
											opacity: index === crumbs.length - 1 ? 1 : .75,
											fontWeight: index === crumbs.length - 1 ? 600 : 400
										},
										onClick: () => navigate(crumb.path),
										children: crumb.label
									})]
								}, crumb.path))
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-row uniterminal-wrap",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: uploading,
								onClick: () => fileInputRef.current?.click(),
								children: uploading ? "上传中…" : "上传"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								ref: fileInputRef,
								type: "file",
								multiple: true,
								style: { display: "none" },
								onChange: (event) => {
									const picked = event.target.files === null ? [] : Array.from(event.target.files);
									event.target.value = "";
									uploadFiles(picked);
								}
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: creating,
								onClick: () => {
									setMkdirOpen((open) => !open);
									setNewDirName("");
									clear();
								},
								children: "新建目录"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: deleting || selected === void 0,
								className: "uniterminal-danger-on-hover",
								onClick: () => setDeletePending(true),
								children: "删除"
							}),
							selected !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "uniterminal-hint",
								children: ["已选中 ", selected.name]
							})
						]
					}),
					conflicts !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-notice uniterminal-row uniterminal-wrap uniterminal-body",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "远端已存在 " + String(conflicts.existing.length) + " 个同名文件：" + conflicts.existing.join("、") + "。覆盖会替换原有内容。" }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								style: { padding: "1px 8px" },
								onClick: confirmOverwrite,
								children: "覆盖"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								style: { padding: "1px 8px" },
								onClick: skipExisting,
								children: "跳过已存在"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								style: { padding: "1px 8px" },
								onClick: () => setConflicts(void 0),
								children: "取消"
							})
						]
					}),
					mkdirOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-row uniterminal-wrap",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								value: newDirName,
								placeholder: "新目录名称",
								disabled: creating,
								onChange: (event) => setNewDirName(event.target.value),
								style: { width: 220 }
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: creating,
								onClick: () => void createDirectory(),
								children: creating ? "创建中…" : "创建"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: creating,
								onClick: () => {
									setMkdirOpen(false);
									setNewDirName("");
									clear();
								},
								children: "取消"
							})
						]
					}),
					deletePending && selected !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-row uniterminal-wrap",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "uniterminal-body uniterminal-strong",
								style: { color: "var(--dsw-alias-label-error, #e5534b)" },
								children: [
									"确认删除",
									selected.type === "dir" ? "目录" : "文件",
									"「",
									selected.name,
									"」？此操作不可恢复。"
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: deleting,
								style: {
									color: "var(--dsw-alias-label-error, #e5534b)",
									fontWeight: 600
								},
								onClick: () => void removeSelected(),
								children: "确认删除"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: deleting,
								onClick: () => setDeletePending(false),
								children: "取消"
							})
						]
					}),
					download !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-col uniterminal-small",
						style: { gap: 4 },
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "uniterminal-row",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-ellipsis uniterminal-flex-auto",
								children: "下载 " + download.name + " · 已收 " + bytesText(download.loaded) + " / " + bytesText(download.total) + "（" + percentText(download.loaded, download.total) + "%）" + speedText(download.loaded, elapsedSec) + (elapsedSec > 0 ? " · 已用 " + String(elapsedSec) + "s" : "")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								style: { padding: "1px 6px" },
								onClick: () => abortDownloadRef.current?.abort(),
								children: "取消下载"
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "uniterminal-progress-track",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "uniterminal-progress-fill",
								style: {
									width: barWidth(download.loaded, download.total),
									background: "var(--dsw-alias-label-info, #5a8dee)"
								}
							})
						})]
					}),
					uploads.length > 0 && uploadResultsView(uploads, {
						clear: () => setUploads([]),
						cancel: cancelUploads
					}, elapsedSec),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						...noticeLiveProps("ok"),
						className: "uniterminal-live",
						children: notice !== void 0 && notice.kind === "ok" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: noticeClassName(notice.kind),
							children: notice.text
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						...noticeLiveProps("error"),
						className: "uniterminal-live",
						children: notice !== void 0 && notice.kind === "error" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: noticeClassName(notice.kind),
							children: notice.text
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-flex-auto uniterminal-fill",
						style: {
							overflow: "auto",
							border: "1px solid var(--ut-border)",
							borderRadius: 4
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-small",
								style: {
									display: "flex",
									gap: 8,
									padding: "4px 8px",
									opacity: .7,
									borderBottom: "1px solid var(--ut-border)"
								},
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-grow",
										children: "名称"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-right uniterminal-col-size",
										children: "大小"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-col-mtime",
										children: "修改时间"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-right uniterminal-col-actions",
										children: "操作"
									})
								]
							}),
							loading && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "uniterminal-hint",
								style: { padding: 8 },
								children: "加载中…"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								...noticeLiveProps("error"),
								className: "uniterminal-live",
								children: !loading && error !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "uniterminal-notice uniterminal-break",
									style: { padding: 8 },
									children: error
								})
							}),
							!loading && error === void 0 && entries !== void 0 && entries.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "uniterminal-hint",
								style: { padding: 8 },
								children: "此目录为空"
							}),
							!loading && entries !== void 0 && entries.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								onClick: (event) => {
									if (event.target instanceof Element && event.target.closest("button") !== null) return;
									setSelected(entry);
									setDeletePending(false);
								},
								onDoubleClick: () => {
									if (entry.type === "dir") navigate(entry.path);
								},
								className: "uniterminal-row",
								style: {
									padding: "4px 8px",
									cursor: "pointer",
									background: selected !== void 0 && selected.path === entry.path ? "rgba(120, 160, 220, 0.18)" : "transparent",
									borderBottom: "1px solid rgba(128, 128, 128, 0.16)"
								},
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "uniterminal-grow uniterminal-row-tight",
										style: {
											gap: 6,
											overflow: "hidden",
											whiteSpace: "nowrap"
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											title: TYPE_LABEL[entry.type],
											"aria-hidden": "true",
											children: TYPE_ICON[entry.type]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "uniterminal-file-name uniterminal-self-center",
											"aria-pressed": selected?.path === entry.path,
											onClick: () => {
												setSelected(entry);
												setDeletePending(false);
											},
											children: entry.name
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-right uniterminal-col-size",
										style: { fontVariantNumeric: "tabular-nums" },
										children: sizeText(entry)
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-col-mtime",
										style: { opacity: .8 },
										children: timeText(entry.mtime)
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-col-actions",
										style: {
											display: "flex",
											justifyContent: "flex-end"
										},
										onClick: (event) => event.stopPropagation(),
										children: entry.type === "dir" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											style: { padding: "1px 6px" },
											onClick: () => navigate(entry.path),
											children: "打开"
										}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											style: { padding: "1px 6px" },
											onClick: () => void downloadEntry(entry),
											children: "下载"
										})
									})
								]
							}, entry.path))
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: "uniterminal-hint",
						children: [
							path,
							" · ",
							entries === void 0 ? 0 : entries.length,
							" 项"
						]
					})
				]
			});
		}
		// src/monitor.ts
		const finiteOrZero = (value) => Number.isFinite(value) ? value : 0;
		const formatBytes = (bytes) => {
			const value = finiteOrZero(bytes);
			if (value >= 1024 ** 3) return (value / 1024 ** 3).toFixed(1) + " GB";
			if (value >= 1024 ** 2) return (value / 1024 ** 2).toFixed(1) + " MB";
			return String(Math.round(value / 1024)) + " KB";
		};
		/** 速率统一用 MB/s 两位小数：0 就是 "0.00 MB/s"，不显示 "0 B/s" 这类跳字。 */
		const formatRate = (bytesPerSec) => (finiteOrZero(bytesPerSec) / 1024 ** 2).toFixed(2) + " MB/s";
		/** 运行时长按 MobaXterm 的两级口径：有天数就报"天 + 小时"，否则"小时 + 分钟"。 */
		const formatUptime = (seconds) => {
			const total = Math.max(0, Math.floor(finiteOrZero(seconds)));
			const days = Math.floor(total / 86400);
			const hours = Math.floor(total % 86400 / 3600);
			const minutes = Math.floor(total % 3600 / 60);
			if (days > 0) return String(days) + "天" + String(hours) + "小时";
			if (hours > 0) return String(hours) + "小时" + String(minutes) + "分钟";
			return String(minutes) + "分钟";
		};
		/** 按百分比分级：<=60 绿、<=90 黄、其余红。 */
		function levelOfPct(pct) {
			const value = Number.isFinite(pct) ? pct : 0;
			if (value <= 60) return "ok";
			if (value <= 90) return "warn";
			return "danger";
		}
		/**
		* 状态栏一行文本。用图标+竖线分隔：纯数字串在 11px 下分不清哪段是哪项
		* （用户实报「没有图标区分不开是什么东西」「间隔太小」）。
		* 图标只做前缀，**标签文字保留**——万一字体缺字形，仍能读懂。
		*/
		function formatMonitorLine(sample) {
			return monitorSegments(sample).map((segment) => segment.text).join("   │   ");
		}
		/**
		* 结构化版本：CPU 与内存带上等级，供状态栏着色。
		* 文本内容与 formatMonitorLine 完全一致（后者就是它的拼接结果），
		* 因此"显示什么"与"什么颜色"不会各说一套。
		*/
		function monitorSegments(sample) {
			const cpuText = sample.cpuPct === null || !Number.isFinite(sample.cpuPct) ? "⚙ CPU —" : "⚙ CPU " + sample.cpuPct.toFixed(1) + "%";
			const memPct = sample.memTotalBytes > 0 ? sample.memUsedBytes / sample.memTotalBytes * 100 : 0;
			return [
				{
					text: cpuText,
					level: sample.cpuPct === null ? void 0 : levelOfPct(sample.cpuPct)
				},
				{
					text: "▤ 内存 " + formatBytes(sample.memUsedBytes) + " / " + formatBytes(sample.memTotalBytes),
					level: levelOfPct(memPct)
				},
				{ text: "↓ " + formatRate(sample.rxBytesPerSec) + "  ↑ " + formatRate(sample.txBytesPerSec) },
				{ text: "⏱ 运行 " + formatUptime(sample.uptimeSec) },
				{ text: "👤 用户 " + String(Math.round(finiteOrZero(sample.users))) }
			];
		}
		// src/client/StatusBar.tsx
		/**
		* 刷新间隔与 MobaXterm 一致：1 秒。
		* 但**没有**照抄它的远端常驻 `while true` 循环——实测单次取数只花 34ms、跑完即退、零残留，
		* 每秒轮询已经能做到同样的观感，而常驻循环会永久占着一个远端 bash 进程。
		*/
		const POLL_INTERVAL_MS = 1e3;
		/**
		* 状态栏这一行的容器样式：正常行与「指标暂不可用」行共用同一份，
		* 保证替代行的高度与上边框不变（终端高度不跳动）。
		* 横排与收缩（display:flex / minWidth:0）由布局原语承担，这里只留这一行独有的外壳。
		*/
		const ROW_STYLE = {
			flex: "0 0 auto",
			overflow: "hidden",
			padding: "4px 10px",
			borderTop: "1px solid var(--ut-border)"
		};
		/**
		* 行内文字样式：正常行与替代行同一套字号与省略号行为。
		* flex + min-width:0 / 13px / 单行省略由布局原语承担，这里只剩行高。
		*/
		const TEXT_STYLE = { lineHeight: 1.5 };
		/**
		* 「指标暂不可用」这一行该不该渲染。
		*
		* M8-20 的原裁定是"拿不到指标就整条不渲染：不占位，也不报错"——
		* **从未成功取到过样本**时继续遵守它（返回 undefined = 什么都不渲染）。
		* 但"曾经取到过、后来取不到了"也整条消失的话，用户看到的就是状态栏凭空不见了，
		* 分不清是主机不支持、会话断了还是宿主没接线。
		* 因此这一档补一行弱对比的替代文案：高度与上边框不变（终端不跳动），
		* 具体原因只放在 title 里，不进正文、也不用错误色。
		*/
		function statusBarFallback(everAvailable, reason) {
			if (!everAvailable) return void 0;
			return {
				text: "指标暂不可用",
				title: reason ?? "指标暂不可用：宿主未说明原因"
			};
		}
		/**
		* 不可用的原因文案：服务端说"不支持"与"请求失败"是两回事，
		* 但对用户都表现为指标消失——原因写进 title，不写进正文。
		*/
		function unavailableReasonText(payload, status, ok) {
			if (payload.supported === false) {
				const reason = typeof payload.reason === "string" ? payload.reason : "";
				return reason === "" ? "服务端报告当前环境不支持指标采集" : "服务端报告当前环境不支持指标采集：" + reason;
			}
			const detail = typeof payload.error === "string" ? payload.error : "";
			if (detail.startsWith("HTTP ")) return "取数失败：" + detail;
			if (detail !== "") return "取数失败（HTTP " + String(status) + "）：" + detail;
			return ok ? "取数失败：宿主返回的指标数据不完整" : "取数失败（HTTP " + String(status) + "）";
		}
		/**
		* M8-20 终端视图最下方的 MobaXterm 风格状态栏：
		* 一行显示 CPU、内存 已用/总量、网络 ↓/↑ 速率、运行时长、登录用户数、磁盘占用。
		*
		* 指标由宿主用**独立 exec 通道**取回（见 routes.ts 的 serveMonitor），
		* 这里只负责轮询与渲染——绝不往用户正在用的交互式 shell 里写命令。
		* 拿不到指标（非 Linux、会话已断、宿主没接线）默认整条不渲染：不占位，也不报错（M8-20 原裁定）。
		* 只有一档例外：**这个会话曾经取到过、后来取不到了**——那时状态栏凭空消失会让人以为界面坏了，
		* 于是补一行弱对比的「指标暂不可用」，高度与上边框不变，原因放进 title。
		*/
		function StatusBar({ sessionId, active }) {
			const [sample, setSample] = (0, react.useState)(void 0);
			/**
			* 曾经成功取到过样本的会话 id（只记 id：换会话就是换一份"曾经"）。
			* 只有"这个会话曾经有过、后来没了"才补一行提示，从未有过就整条不渲染。
			*/
			const everAvailable = (0, react.useRef)(void 0);
			/** 取不到指标的原因（服务端说不支持 / 请求失败）：只进 title，不占正文。 */
			const [unavailableReason, setUnavailableReason] = (0, react.useState)(void 0);
			/** 窗口可见性：切回前台要立刻恢复轮询，否则要等下一次 4 秒整点 */
			const [pageVisible, setPageVisible] = (0, react.useState)(() => document.hidden !== true);
			(0, react.useEffect)(() => {
				const onChange = () => setPageVisible(document.hidden !== true);
				document.addEventListener("visibilitychange", onChange);
				return () => document.removeEventListener("visibilitychange", onChange);
			}, []);
			(0, react.useEffect)(() => {
				if (!active || !pageVisible) return;
				let cancelled = false;
				const poll = async () => {
					try {
						const response = await fetch("/api/uniterminal/monitor?sessionId=" + encodeURIComponent(sessionId));
						const payload = parseJsonSafe(await response.text(), response.status);
						if (cancelled) return;
						if (response.ok && payload.supported === true) {
							everAvailable.current = sessionId;
							setUnavailableReason(void 0);
							setSample(payload);
							return;
						}
						setSample(void 0);
						setUnavailableReason(unavailableReasonText(payload, response.status, response.ok));
					} catch {
						if (!cancelled) {
							setSample(void 0);
							setUnavailableReason("取数失败：连不上宿主");
						}
					}
				};
				let timer;
				const tick = async () => {
					await poll();
					if (cancelled) return;
					timer = setTimeout(() => {
						tick();
					}, POLL_INTERVAL_MS);
				};
				tick();
				return () => {
					cancelled = true;
					if (timer !== void 0) clearTimeout(timer);
				};
			}, [
				sessionId,
				active,
				pageVisible
			]);
			if (sample === void 0) {
				const fallback = statusBarFallback(everAvailable.current === sessionId, unavailableReason);
				if (fallback === void 0) return null;
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "uniterminal-row uniterminal-shrink",
					style: {
						...ROW_STYLE,
						opacity: .55
					},
					role: "status",
					"aria-live": "off",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						title: fallback.title,
						className: "uniterminal-grow uniterminal-small uniterminal-ellipsis",
						style: TEXT_STYLE,
						children: fallback.text
					})
				});
			}
			const line = formatMonitorLine(sample);
			const segments = monitorSegments(sample);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "uniterminal-row uniterminal-shrink",
				style: {
					...ROW_STYLE,
					opacity: .85
				},
				role: "status",
				"aria-live": "off",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					title: line,
					className: "uniterminal-grow uniterminal-small uniterminal-ellipsis",
					style: TEXT_STYLE,
					children: segments.map((segment, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [index > 0 ? "   │   " : "", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: segment.level === void 0 ? void 0 : { color: LEVEL_COLOR[segment.level] },
						children: segment.text
					})] }, segment.text))
				})
			});
		}
		/** 默认后端：拿不到（Node 测试环境、被策略禁用）就是「没有持久化」，不影响模块存档。 */
		function defaultStorage() {
			try {
				const candidate = globalThis.sessionStorage;
				if (candidate === void 0) return void 0;
				return typeof candidate.getItem === "function" && typeof candidate.setItem === "function" && typeof candidate.removeItem === "function" ? candidate : void 0;
			} catch {
				return;
			}
		}
		function activeStorage() {
			return defaultStorage();
		}
		/** 已开标签、尚未被认领的会话。 */
		const pendingClaims = /* @__PURE__ */ new Map();
		/** 本页标签真正持有的会话（含刚开出来、还在待认领窗口里的）。 */
		const ownedSessions = /* @__PURE__ */ new Set();
		/** 会话 → 不含凭据的档案快照：meta 丢了时的后备（刷新后失效，可接受）。 */
		const profileSnapshots = /* @__PURE__ */ new Map();
		/**
		* 会话标签挂载时认领自己的会话；返回 true = 认领到了启动器开出的那条待认领记录。
		* 认领不到的旧会话标签（刷新后重新挂载）同样算「本页有人在用」。
		*/
		function claimSessionTab(sessionId) {
			if (typeof sessionId !== "string" || sessionId === "") return false;
			ownedSessions.add(sessionId);
			const record = pendingClaims.get(sessionId);
			if (record === void 0) return false;
			pendingClaims.delete(sessionId);
			record.claimed = true;
			record.cancel?.();
			return true;
		}
		/** 会话标签断开：这条会话不再由本页任何标签持有，快照也一并丢掉。 */
		function forgetSessionTab(sessionId) {
			ownedSessions.delete(sessionId);
			profileSnapshots.delete(sessionId);
			const record = pendingClaims.get(sessionId);
			if (record !== void 0) {
				record.cancel?.();
				pendingClaims.delete(sessionId);
			}
		}
		/**
		* 取会话的档案快照。
		*
		* 【状态】生产有调用方：UniterminalTab.tsx 的 readProfileSnapshot(legacySessionId)
		* —— 遗留标签接回时用它补档案。
		*/
		function readProfileSnapshot(sessionId) {
			return profileSnapshots.get(sessionId);
		}
		/**
		* 会话标题去重：同一台主机开两次会得到两个同名标签（用户与模型都无法区分"哪个窗口"）。
		* 第二个起追加 " #2"、" #3"，与宿主侧 uniterminal_list_sessions 的编号规则一致（按打开顺序）。
		*
		* 【与 UniterminalTab.tsx 的 snapshotTitle 是两条并行的标题生成路径——本轮不合并，合并留给下一轮】
		*  - snapshotTitle(snapshot, fallback)：输入「档案快照 + 兜底文案」，
		*    输出「主机配置名 → user@host:port → 兜底文案」，只管**叫什么**，不去重；
		*    兜底文案由调用方给（"SSH 会话" / connectTargetText(...)）。
		*  - uniqueSessionTitle(existing, desired)：输入「已有标题列表 + 想要的标题」，
		*    输出「去重后的标题」，负责加 " #2" 编号，兜底文案写死在函数里（"SSH 会话"），
		*    它不看档案快照。
		*  - 差异，以及合并前要先定的两件事：前者懂档案（能取 name）、后者懂重名（能编号）；
		*    组件当前是两步串起来用（UniterminalTab.tsx 的两处 addSession：复制会话 / 新建连接）。
		*    合并时要定：
		*    ① 兜底文案归谁；② 加编号时**同一条会话**的旧标题算不算占用（现在算——
		*    同 id 的条目改名后可能变成 "x #2"）。
		*/
		function uniqueSessionTitle(existing, desired) {
			const base = desired.trim() === "" ? "SSH 会话" : desired.trim();
			const taken = new Set(existing);
			if (!taken.has(base)) return base;
			let index = 2;
			while (taken.has(base + " #" + String(index))) index += 1;
			return base + " #" + String(index);
		}
		/**
		* 新增一条会话并置为 active；同 id 已存在则**就地替换**（保持会话栏顺序）并置为 active。
		* 没有 id 的条目直接忽略：会话身份就是会话栏的 key，凭空造一个只会产生认不回来的条目。
		*/
		function addSession(set, entry) {
			if (typeof entry.id !== "string" || entry.id === "") return set;
			const index = set.entries.findIndex((item) => item.id === entry.id);
			if (index === -1) return {
				entries: [...set.entries, entry],
				activeId: entry.id
			};
			const entries = [...set.entries];
			entries[index] = entry;
			return {
				entries,
				activeId: entry.id
			};
		}
		/**
		* 移除一条会话。移除的正是 active 时，active 落到**相邻项**：优先前一个（用户视线留在原地），
		* 没有前一个就接上后一个；一条都不剩则 activeId 为 undefined。未知 id 原样返回。
		*/
		function removeSession(set, id) {
			const index = set.entries.findIndex((item) => item.id === id);
			if (index === -1) return set;
			const entries = set.entries.filter((item) => item.id !== id);
			if (set.activeId !== id) return {
				entries,
				activeId: set.activeId
			};
			if (entries.length === 0) return { entries };
			const neighbour = entries[index - 1] ?? entries[index];
			return neighbour === void 0 ? { entries } : {
				entries,
				activeId: neighbour.id
			};
		}
		/** 切到某条会话。未知 id 与「已经在这条上」都原样返回，React 因此可以直接跳过重渲染。 */
		function activateSession(set, id) {
			if (set.activeId === id) return set;
			if (!set.entries.some((item) => item.id === id)) return set;
			return {
				entries: set.entries,
				activeId: id
			};
		}
		/** 保留条目、只标记 ended（宿主重启或被别处关掉）。active 不动：用户要看见这条会话已结束。 */
		function markSessionEnded(set, id) {
			const index = set.entries.findIndex((item) => item.id === id);
			if (index === -1) return set;
			const found = set.entries[index];
			if (found === void 0 || found.ended === true) return set;
			const entries = [...set.entries];
			entries[index] = {
				...found,
				ended: true
			};
			return {
				entries,
				activeId: set.activeId
			};
		}
		/**
		* 把宿主报告的存活会话接回会话集（刷新 / 面板重挂载后的恢复路径）。
		* - 已经拿到地址的条目一个字都不改（它连着就是连着）；
		* - 缺地址的：宿主还列着就补上回环地址，宿主里没有就标记 ended；
		* - 已 ended 的不复活——复活与否是用户的决定（关掉重连），不是宿主的。
		* 什么也没变就返回同一个对象，界面因此不会白重渲染一次。
		*/
		function adoptHostSessions(set, alive) {
			let next = set;
			for (const entry of set.entries) {
				if (entry.ended !== true && entry.wsUrl === void 0) {
					const wsUrl = alive.get(entry.id);
					next = wsUrl === void 0 ? markSessionEnded(next, entry.id) : attachSessionUrl(next, entry.id, wsUrl);
				}
				const agent = entry.agent;
				if (agent !== void 0 && agent.ended !== true && agent.wsUrl === void 0) {
					const agentUrl = alive.get(agent.id);
					next = agentUrl === void 0 ? markAgentEnded(next, entry.id) : attachAgentUrl(next, entry.id, agentUrl);
				}
			}
			return next;
		}
		/** 给一条双通道会话的 Agent 通道补上回环地址。未知会话或没有 Agent 通道就原样返回。 */
		function attachAgentUrl(set, id, wsUrl) {
			const index = set.entries.findIndex((item) => item.id === id);
			if (index === -1) return set;
			const found = set.entries[index];
			if (found === void 0 || found.agent === void 0) return set;
			if (found.agent.wsUrl === wsUrl && found.agent.ended !== true) return set;
			const entries = [...set.entries];
			const agent = {
				...found.agent,
				wsUrl
			};
			delete agent.ended;
			entries[index] = {
				...found,
				agent
			};
			return {
				entries,
				activeId: set.activeId
			};
		}
		/** 宿主上已没有这条 Agent 通道：保留配对的用户会话，但标记 Agent 通道已结束。 */
		function markAgentEnded(set, id) {
			const index = set.entries.findIndex((item) => item.id === id);
			if (index === -1) return set;
			const found = set.entries[index];
			if (found === void 0 || found.agent === void 0 || found.agent.ended === true) return set;
			const entries = [...set.entries];
			entries[index] = {
				...found,
				agent: {
					...found.agent,
					ended: true
				}
			};
			return {
				entries,
				activeId: set.activeId
			};
		}
		/** 给一条会话补上回环地址，并撤掉 ended（宿主确实还活着）。未知 id 或地址没变都原样返回。 */
		function attachSessionUrl(set, id, wsUrl) {
			const index = set.entries.findIndex((item) => item.id === id);
			if (index === -1) return set;
			const found = set.entries[index];
			if (found === void 0) return set;
			if (found.wsUrl === wsUrl && found.ended !== true) return set;
			const next = {
				...found,
				wsUrl
			};
			delete next.ended;
			const entries = [...set.entries];
			entries[index] = next;
			return {
				entries,
				activeId: set.activeId
			};
		}
		/**
		* 会话集 → 存档字符串。档案逐条过白名单（sanitizeProfileSnapshot）：
		* password / privateKey / passphrase 无论在状态里被塞了什么，都进不了存档。
		*/
		function serializeSessionSet(set) {
			const entries = [];
			for (const entry of set.entries) {
				if (typeof entry.id !== "string" || entry.id === "") continue;
				const record = {
					id: entry.id,
					title: typeof entry.title === "string" && entry.title !== "" ? entry.title : entry.id
				};
				if (typeof entry.wsUrl === "string" && entry.wsUrl !== "") record["wsUrl"] = entry.wsUrl;
				if (entry.ended === true) record["ended"] = true;
				if (entry.agent !== void 0) {
					const agent = { id: entry.agent.id };
					if (typeof entry.agent.wsUrl === "string" && entry.agent.wsUrl !== "") record["agentWsUrl"] = entry.agent.wsUrl;
					if (entry.agent.ended === true) record["agentEnded"] = true;
					record["agent"] = agent;
				}
				const profile = sanitizeProfileSnapshot(entry.profile);
				if (profile !== void 0) record["profile"] = profile;
				entries.push(record);
			}
			const activeId = set.activeId;
			const settled = typeof activeId === "string" && entries.some((item) => item["id"] === activeId) ? activeId : void 0;
			return JSON.stringify(settled === void 0 ? { entries } : {
				entries,
				activeId: settled
			});
		}
		/**
		* 存档字符串 → 会话集。宿主往返过、旧版本遗留、被手改过的档案都不可信，
		* 因此解析侧再走一遍白名单；结构不对返回 undefined（调用方当没有存档），绝不抛错。
		* activeId 缺失或指向不存在的条目时落到第一条：恢复后总得有会话在看。
		*/
		function parseSessionSet(raw) {
			if (typeof raw !== "string" || raw === "") return void 0;
			let parsed;
			try {
				parsed = JSON.parse(raw);
			} catch {
				return;
			}
			if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return void 0;
			const record = parsed;
			const list = record["entries"];
			if (!Array.isArray(list)) return void 0;
			const entries = [];
			const seen = /* @__PURE__ */ new Set();
			for (const item of list) {
				if (typeof item !== "object" || item === null || Array.isArray(item)) continue;
				const shape = item;
				const id = shape["id"];
				if (typeof id !== "string" || id === "" || seen.has(id)) continue;
				const rawTitle = shape["title"];
				const entry = {
					id,
					title: typeof rawTitle === "string" && rawTitle !== "" ? rawTitle : id
				};
				const wsUrl = shape["wsUrl"];
				if (typeof wsUrl === "string" && wsUrl !== "") entry.wsUrl = wsUrl;
				if (shape["ended"] === true) entry.ended = true;
				const agent = shape["agent"];
				if (typeof agent === "object" && agent !== null && !Array.isArray(agent)) {
					const agentId = agent["id"];
					if (typeof agentId === "string" && agentId !== "") {
						entry.agent = { id: agentId };
						const agentWsUrl = shape["agentWsUrl"];
						if (typeof agentWsUrl === "string" && agentWsUrl !== "") entry.agent.wsUrl = agentWsUrl;
						if (shape["agentEnded"] === true) entry.agent.ended = true;
					}
				}
				const profile = sanitizeProfileSnapshot(shape["profile"]);
				if (profile !== void 0) entry.profile = profile;
				seen.add(id);
				entries.push(entry);
			}
			const first = entries[0];
			if (first === void 0) return { entries };
			const rawActive = record["activeId"];
			return {
				entries,
				activeId: typeof rawActive === "string" && seen.has(rawActive) ? rawActive : first.id
			};
		}
		/** 「最后一次」全局存档键：tab.id 不稳定时的兜底（不参与按标签隔离）。 */
		const LAST_SESSION_SET_KEY = "uniterminal.session-set:last";
		/** 存档键：拿不到标签 id（props.tab 缺失）时落到一个共用桶里，至少本页刷新还接得回来。 */
		function sessionSetStorageKey(tabId) {
			return "uniterminal.session-set:" + (typeof tabId === "string" && tabId !== "" ? tabId : "unscoped");
		}
		/**
		* 读会话集存档：没有后端、解析失败、字段不符都返回 undefined，绝不抛错。
		* 除了按 tabId 的键，还会回退到「最后一次」全局键：宿主给我们的 tab.id 是不透明的（实测 tab63），
		* 若它在刷新后重新生成，按 tabId 的键就对不上了——全局键让「刷新即丢失所有会话」不至于发生。
		*/
		function readPersistedSessionSet(tabId) {
			const storage = activeStorage();
			if (storage === void 0) return void 0;
			try {
				const scoped = parseSessionSet(storage.getItem(sessionSetStorageKey(tabId)));
				if (scoped !== void 0) return scoped;
				return parseSessionSet(storage.getItem(LAST_SESSION_SET_KEY));
			} catch {
				return;
			}
		}
		/**
		* 写会话集存档：按 tabId 的键 + 一个全局「最后一次」键（见 readPersistedSessionSet 的说明）。
		* 会话栏空了就把键删掉，别在存储里留一个空壳。
		*/
		function writePersistedSessionSet(tabId, set) {
			const storage = activeStorage();
			if (storage === void 0) return;
			const key = sessionSetStorageKey(tabId);
			try {
				if (set.entries.length === 0) {
					storage.removeItem(key);
					storage.removeItem(LAST_SESSION_SET_KEY);
					return;
				}
				const payload = serializeSessionSet(set);
				storage.setItem(key, payload);
				storage.setItem(LAST_SESSION_SET_KEY, payload);
			} catch {}
		}
		// node_modules/.pnpm/@xterm+addon-fit@0.11.0/node_modules/@xterm/addon-fit/lib/addon-fit.js
		var require_addon_fit = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			(function(e, t) {
				"object" == typeof exports && "object" == typeof module ? module.exports = t() : "function" == typeof define && define.amd ? define([], t) : "object" == typeof exports ? exports.FitAddon = t() : e.FitAddon = t();
			})(globalThis, (() => (() => {
				"use strict";
				var e = {};
				return (() => {
					var t = e;
					Object.defineProperty(t, "__esModule", { value: !0 }), t.FitAddon = void 0, t.FitAddon = class {
						activate(e) {
							this._terminal = e;
						}
						dispose() {}
						fit() {
							const e = this.proposeDimensions();
							if (!e || !this._terminal || isNaN(e.cols) || isNaN(e.rows)) return;
							const t = this._terminal._core;
							this._terminal.rows === e.rows && this._terminal.cols === e.cols || (t._renderService.clear(), this._terminal.resize(e.cols, e.rows));
						}
						proposeDimensions() {
							if (!this._terminal) return;
							if (!this._terminal.element || !this._terminal.element.parentElement) return;
							const e = this._terminal._core._renderService.dimensions;
							if (0 === e.css.cell.width || 0 === e.css.cell.height) return;
							const t = 0 === this._terminal.options.scrollback ? 0 : this._terminal.options.overviewRuler?.width || 14, r = window.getComputedStyle(this._terminal.element.parentElement), i = parseInt(r.getPropertyValue("height")), o = Math.max(0, parseInt(r.getPropertyValue("width"))), s = window.getComputedStyle(this._terminal.element), n = i - (parseInt(s.getPropertyValue("padding-top")) + parseInt(s.getPropertyValue("padding-bottom"))), l = o - (parseInt(s.getPropertyValue("padding-right")) + parseInt(s.getPropertyValue("padding-left"))) - t;
							return {
								cols: Math.max(2, Math.floor(l / e.css.cell.width)),
								rows: Math.max(1, Math.floor(n / e.css.cell.height))
							};
						}
					};
				})(), e;
			})()));
		}));
		// node_modules/.pnpm/@xterm+xterm@6.0.0/node_modules/@xterm/xterm/lib/xterm.js
		var require_xterm = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			(function(e, t) {
				if ("object" == typeof exports && "object" == typeof module) module.exports = t();
				else if ("function" == typeof define && define.amd) define([], t);
				else {
					var i = t();
					for (var s in i) ("object" == typeof exports ? exports : e)[s] = i[s];
				}
			})(globalThis, (() => (() => {
				"use strict";
				var e = {
					2840: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.AccessibilityManager = void 0;
						const n = i(7721), o = i(4292), a = i(7150), l = i(7098), h = i(6501), c = i(7093);
						let d = class extends a.Disposable {
							constructor(e, t, i, s) {
								super(), this._terminal = e, this._coreBrowserService = i, this._renderService = s, this._rowColumns = /* @__PURE__ */ new WeakMap(), this._liveRegionLineCount = 0, this._charsToConsume = [], this._charsToAnnounce = "";
								const r = this._coreBrowserService.mainDocument;
								this._accessibilityContainer = r.createElement("div"), this._accessibilityContainer.classList.add("xterm-accessibility"), this._rowContainer = r.createElement("div"), this._rowContainer.setAttribute("role", "list"), this._rowContainer.classList.add("xterm-accessibility-tree"), this._rowElements = [];
								for (let e = 0; e < this._terminal.rows; e++) this._rowElements[e] = this._createAccessibilityTreeNode(), this._rowContainer.appendChild(this._rowElements[e]);
								if (this._topBoundaryFocusListener = (e) => this._handleBoundaryFocus(e, 0), this._bottomBoundaryFocusListener = (e) => this._handleBoundaryFocus(e, 1), this._rowElements[0].addEventListener("focus", this._topBoundaryFocusListener), this._rowElements[this._rowElements.length - 1].addEventListener("focus", this._bottomBoundaryFocusListener), this._accessibilityContainer.appendChild(this._rowContainer), this._liveRegion = r.createElement("div"), this._liveRegion.classList.add("live-region"), this._liveRegion.setAttribute("aria-live", "assertive"), this._accessibilityContainer.appendChild(this._liveRegion), this._liveRegionDebouncer = this._register(new o.TimeBasedDebouncer(this._renderRows.bind(this))), !this._terminal.element) throw new Error("Cannot enable accessibility before Terminal.open");
								this._terminal.element.insertAdjacentElement("afterbegin", this._accessibilityContainer), this._register(this._terminal.onResize(((e) => this._handleResize(e.rows)))), this._register(this._terminal.onRender(((e) => this._refreshRows(e.start, e.end)))), this._register(this._terminal.onScroll((() => this._refreshRows()))), this._register(this._terminal.onA11yChar(((e) => this._handleChar(e)))), this._register(this._terminal.onLineFeed((() => this._handleChar("\n")))), this._register(this._terminal.onA11yTab(((e) => this._handleTab(e)))), this._register(this._terminal.onKey(((e) => this._handleKey(e.key)))), this._register(this._terminal.onBlur((() => this._clearLiveRegion()))), this._register(this._renderService.onDimensionsChange((() => this._refreshRowsDimensions()))), this._register((0, c.addDisposableListener)(r, "selectionchange", (() => this._handleSelectionChange()))), this._register(this._coreBrowserService.onDprChange((() => this._refreshRowsDimensions()))), this._refreshRowsDimensions(), this._refreshRows(), this._register((0, a.toDisposable)((() => {
									this._accessibilityContainer.remove(), this._rowElements.length = 0;
								})));
							}
							_handleTab(e) {
								for (let t = 0; t < e; t++) this._handleChar(" ");
							}
							_handleChar(e) {
								this._liveRegionLineCount < 21 && (this._charsToConsume.length > 0 ? this._charsToConsume.shift() !== e && (this._charsToAnnounce += e) : this._charsToAnnounce += e, "\n" === e && (this._liveRegionLineCount++, 21 === this._liveRegionLineCount && (this._liveRegion.textContent += n.tooMuchOutput.get())));
							}
							_clearLiveRegion() {
								this._liveRegion.textContent = "", this._liveRegionLineCount = 0;
							}
							_handleKey(e) {
								this._clearLiveRegion(), /\p{Control}/u.test(e) || this._charsToConsume.push(e);
							}
							_refreshRows(e, t) {
								this._liveRegionDebouncer.refresh(e, t, this._terminal.rows);
							}
							_renderRows(e, t) {
								const i = this._terminal.buffer, s = i.lines.length.toString();
								for (let r = e; r <= t; r++) {
									const e = i.lines.get(i.ydisp + r), t = [], n = e?.translateToString(!0, void 0, void 0, t) || "", o = (i.ydisp + r + 1).toString(), a = this._rowElements[r];
									a && (0 === n.length ? (a.textContent = "\xA0", this._rowColumns.set(a, [0, 1])) : (a.textContent = n, this._rowColumns.set(a, t)), a.setAttribute("aria-posinset", o), a.setAttribute("aria-setsize", s), this._alignRowWidth(a));
								}
								this._announceCharacters();
							}
							_announceCharacters() {
								0 !== this._charsToAnnounce.length && (this._liveRegion.textContent += this._charsToAnnounce, this._charsToAnnounce = "");
							}
							_handleBoundaryFocus(e, t) {
								const i = e.target, s = this._rowElements[0 === t ? 1 : this._rowElements.length - 2];
								if (i.getAttribute("aria-posinset") === (0 === t ? "1" : `${this._terminal.buffer.lines.length}`)) return;
								if (e.relatedTarget !== s) return;
								let r, n;
								if (0 === t ? (r = i, n = this._rowElements.pop(), this._rowContainer.removeChild(n)) : (r = this._rowElements.shift(), n = i, this._rowContainer.removeChild(r)), r.removeEventListener("focus", this._topBoundaryFocusListener), n.removeEventListener("focus", this._bottomBoundaryFocusListener), 0 === t) {
									const e = this._createAccessibilityTreeNode();
									this._rowElements.unshift(e), this._rowContainer.insertAdjacentElement("afterbegin", e);
								} else {
									const e = this._createAccessibilityTreeNode();
									this._rowElements.push(e), this._rowContainer.appendChild(e);
								}
								this._rowElements[0].addEventListener("focus", this._topBoundaryFocusListener), this._rowElements[this._rowElements.length - 1].addEventListener("focus", this._bottomBoundaryFocusListener), this._terminal.scrollLines(0 === t ? -1 : 1), this._rowElements[0 === t ? 1 : this._rowElements.length - 2].focus(), e.preventDefault(), e.stopImmediatePropagation();
							}
							_handleSelectionChange() {
								if (0 === this._rowElements.length) return;
								const e = this._coreBrowserService.mainDocument.getSelection();
								if (!e) return;
								if (e.isCollapsed) return void (this._rowContainer.contains(e.anchorNode) && this._terminal.clearSelection());
								if (!e.anchorNode || !e.focusNode) return void console.error("anchorNode and/or focusNode are null");
								let t = {
									node: e.anchorNode,
									offset: e.anchorOffset
								}, i = {
									node: e.focusNode,
									offset: e.focusOffset
								};
								if ((t.node.compareDocumentPosition(i.node) & Node.DOCUMENT_POSITION_PRECEDING || t.node === i.node && t.offset > i.offset) && ([t, i] = [i, t]), t.node.compareDocumentPosition(this._rowElements[0]) & (Node.DOCUMENT_POSITION_CONTAINED_BY | Node.DOCUMENT_POSITION_FOLLOWING) && (t = {
									node: this._rowElements[0].childNodes[0],
									offset: 0
								}), !this._rowContainer.contains(t.node)) return;
								const s = this._rowElements.slice(-1)[0];
								if (i.node.compareDocumentPosition(s) & (Node.DOCUMENT_POSITION_CONTAINED_BY | Node.DOCUMENT_POSITION_PRECEDING) && (i = {
									node: s,
									offset: s.textContent?.length ?? 0
								}), !this._rowContainer.contains(i.node)) return;
								const r = ({ node: e, offset: t }) => {
									const i = e instanceof Text ? e.parentNode : e;
									let s = parseInt(i?.getAttribute("aria-posinset"), 10) - 1;
									if (isNaN(s)) return console.warn("row is invalid. Race condition?"), null;
									const r = this._rowColumns.get(i);
									if (!r) return console.warn("columns is null. Race condition?"), null;
									let n = t < r.length ? r[t] : r.slice(-1)[0] + 1;
									return n >= this._terminal.cols && (++s, n = 0), {
										row: s,
										column: n
									};
								}, n = r(t), o = r(i);
								if (n && o) {
									if (n.row > o.row || n.row === o.row && n.column >= o.column) throw new Error("invalid range");
									this._terminal.select(n.column, n.row, (o.row - n.row) * this._terminal.cols - n.column + o.column);
								}
							}
							_handleResize(e) {
								this._rowElements[this._rowElements.length - 1].removeEventListener("focus", this._bottomBoundaryFocusListener);
								for (let e = this._rowContainer.children.length; e < this._terminal.rows; e++) this._rowElements[e] = this._createAccessibilityTreeNode(), this._rowContainer.appendChild(this._rowElements[e]);
								for (; this._rowElements.length > e;) this._rowContainer.removeChild(this._rowElements.pop());
								this._rowElements[this._rowElements.length - 1].addEventListener("focus", this._bottomBoundaryFocusListener), this._refreshRowsDimensions();
							}
							_createAccessibilityTreeNode() {
								const e = this._coreBrowserService.mainDocument.createElement("div");
								return e.setAttribute("role", "listitem"), e.tabIndex = -1, this._refreshRowDimensions(e), e;
							}
							_refreshRowsDimensions() {
								if (this._renderService.dimensions.css.cell.height) {
									Object.assign(this._accessibilityContainer.style, {
										width: `${this._renderService.dimensions.css.canvas.width}px`,
										fontSize: `${this._terminal.options.fontSize}px`
									}), this._rowElements.length !== this._terminal.rows && this._handleResize(this._terminal.rows);
									for (let e = 0; e < this._terminal.rows; e++) this._refreshRowDimensions(this._rowElements[e]), this._alignRowWidth(this._rowElements[e]);
								}
							}
							_refreshRowDimensions(e) {
								e.style.height = `${this._renderService.dimensions.css.cell.height}px`;
							}
							_alignRowWidth(e) {
								e.style.transform = "";
								const t = e.getBoundingClientRect().width, i = this._rowColumns.get(e)?.slice(-1)?.[0];
								if (!i) return;
								const s = i * this._renderService.dimensions.css.cell.width;
								e.style.transform = `scaleX(${s / t})`;
							}
						};
						t.AccessibilityManager = d, t.AccessibilityManager = d = s([
							r(1, h.IInstantiationService),
							r(2, l.ICoreBrowserService),
							r(3, l.IRenderService)
						], d);
					},
					7861: (e, t) => {
						function i(e) {
							return e.replace(/\r?\n/g, "\r");
						}
						function s(e, t) {
							return t ? "\x1B[200~" + e + "\x1B[201~" : e;
						}
						function r(e, t, r, n) {
							e = s(e = i(e), r.decPrivateModes.bracketedPasteMode && !0 !== n.rawOptions.ignoreBracketedPasteMode), r.triggerDataEvent(e, !0), t.value = "";
						}
						function n(e, t, i) {
							const s = i.getBoundingClientRect(), r = e.clientX - s.left - 10, n = e.clientY - s.top - 10;
							t.style.width = "20px", t.style.height = "20px", t.style.left = `${r}px`, t.style.top = `${n}px`, t.style.zIndex = "1000", t.focus();
						}
						Object.defineProperty(t, "__esModule", { value: !0 }), t.prepareTextForTerminal = i, t.bracketTextForPaste = s, t.copyHandler = function(e, t) {
							e.clipboardData && e.clipboardData.setData("text/plain", t.selectionText), e.preventDefault();
						}, t.handlePasteEvent = function(e, t, i, s) {
							e.stopPropagation(), e.clipboardData && r(e.clipboardData.getData("text/plain"), t, i, s);
						}, t.paste = r, t.moveTextAreaUnderMouseCursor = n, t.rightClickHandler = function(e, t, i, s, r) {
							n(e, t, i), r && s.rightClickSelect(e), t.value = s.selectionText, t.select();
						};
					},
					7174: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.ColorContrastCache = void 0;
						const s = i(7710);
						t.ColorContrastCache = class {
							constructor() {
								this._color = new s.TwoKeyMap(), this._css = new s.TwoKeyMap();
							}
							setCss(e, t, i) {
								this._css.set(e, t, i);
							}
							getCss(e, t) {
								return this._css.get(e, t);
							}
							setColor(e, t, i) {
								this._color.set(e, t, i);
							}
							getColor(e, t) {
								return this._color.get(e, t);
							}
							clear() {
								this._color.clear(), this._css.clear();
							}
						};
					},
					1718: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.CoreBrowserTerminal = void 0;
						const s = i(7861), r = i(7721), n = i(3285), o = i(4017), a = i(4196), l = i(9925), h = i(3618), c = i(3955), d = i(4792), u = i(945), _ = i(9574), f = i(9820), p = i(9784), g = i(5783), m = i(2079), v = i(7098), S = i(9078), b = i(4103), C = i(5777), y = i(701), w = i(6107), E = i(3534), D = i(706), L = i(8693), R = i(4720), A = i(6501), T = i(2486), k = i(2840), M = i(8906), O = i(802), I = i(7093), P = i(7150);
						class x extends C.CoreTerminal {
							get linkifier() {
								return this._linkifier.value;
							}
							get onFocus() {
								return this._onFocus.event;
							}
							get onBlur() {
								return this._onBlur.event;
							}
							get onA11yChar() {
								return this._onA11yCharEmitter.event;
							}
							get onA11yTab() {
								return this._onA11yTabEmitter.event;
							}
							get onWillOpen() {
								return this._onWillOpen.event;
							}
							constructor(e = {}) {
								super(e), this._linkifier = this._register(new P.MutableDisposable()), this.browser = y, this._keyDownHandled = !1, this._keyDownSeen = !1, this._keyPressHandled = !1, this._unprocessedDeadKey = !1, this._accessibilityManager = this._register(new P.MutableDisposable()), this._onCursorMove = this._register(new O.Emitter()), this.onCursorMove = this._onCursorMove.event, this._onKey = this._register(new O.Emitter()), this.onKey = this._onKey.event, this._onRender = this._register(new O.Emitter()), this.onRender = this._onRender.event, this._onSelectionChange = this._register(new O.Emitter()), this.onSelectionChange = this._onSelectionChange.event, this._onTitleChange = this._register(new O.Emitter()), this.onTitleChange = this._onTitleChange.event, this._onBell = this._register(new O.Emitter()), this.onBell = this._onBell.event, this._onFocus = this._register(new O.Emitter()), this._onBlur = this._register(new O.Emitter()), this._onA11yCharEmitter = this._register(new O.Emitter()), this._onA11yTabEmitter = this._register(new O.Emitter()), this._onWillOpen = this._register(new O.Emitter()), this._setup(), this._decorationService = this._instantiationService.createInstance(R.DecorationService), this._instantiationService.setService(A.IDecorationService, this._decorationService), this._linkProviderService = this._instantiationService.createInstance(f.LinkProviderService), this._instantiationService.setService(v.ILinkProviderService, this._linkProviderService), this._linkProviderService.registerLinkProvider(this._instantiationService.createInstance(n.OscLinkProvider)), this._register(this._inputHandler.onRequestBell((() => this._onBell.fire()))), this._register(this._inputHandler.onRequestRefreshRows(((e) => this.refresh(e?.start ?? 0, e?.end ?? this.rows - 1)))), this._register(this._inputHandler.onRequestSendFocus((() => this._reportFocus()))), this._register(this._inputHandler.onRequestReset((() => this.reset()))), this._register(this._inputHandler.onRequestWindowsOptionsReport(((e) => this._reportWindowsOptions(e)))), this._register(this._inputHandler.onColor(((e) => this._handleColorEvent(e)))), this._register(O.Event.forward(this._inputHandler.onCursorMove, this._onCursorMove)), this._register(O.Event.forward(this._inputHandler.onTitleChange, this._onTitleChange)), this._register(O.Event.forward(this._inputHandler.onA11yChar, this._onA11yCharEmitter)), this._register(O.Event.forward(this._inputHandler.onA11yTab, this._onA11yTabEmitter)), this._register(this._bufferService.onResize(((e) => this._afterResize(e.cols, e.rows)))), this._register((0, P.toDisposable)((() => {
									this._customKeyEventHandler = void 0, this.element?.parentNode?.removeChild(this.element);
								})));
							}
							_handleColorEvent(e) {
								if (this._themeService) for (const t of e) {
									let e, i = "";
									switch (t.index) {
										case 256:
											e = "foreground", i = "10";
											break;
										case 257:
											e = "background", i = "11";
											break;
										case 258:
											e = "cursor", i = "12";
											break;
										default: e = "ansi", i = "4;" + t.index;
									}
									switch (t.type) {
										case 0:
											const s = b.color.toColorRGB("ansi" === e ? this._themeService.colors.ansi[t.index] : this._themeService.colors[e]);
											this.coreService.triggerDataEvent(`${E.C0.ESC}]${i};${(0, L.toRgbString)(s)}${E.C1_ESCAPED.ST}`);
											break;
										case 1:
											if ("ansi" === e) this._themeService.modifyColors(((e) => e.ansi[t.index] = b.channels.toColor(...t.color)));
											else {
												const i = e;
												this._themeService.modifyColors(((e) => e[i] = b.channels.toColor(...t.color)));
											}
											break;
										case 2: this._themeService.restoreColor(t.index);
									}
								}
							}
							_setup() {
								super._setup(), this._customKeyEventHandler = void 0;
							}
							get buffer() {
								return this.buffers.active;
							}
							focus() {
								this.textarea && this.textarea.focus({ preventScroll: !0 });
							}
							_handleScreenReaderModeOptionChange(e) {
								e ? !this._accessibilityManager.value && this._renderService && (this._accessibilityManager.value = this._instantiationService.createInstance(k.AccessibilityManager, this)) : this._accessibilityManager.clear();
							}
							_handleTextAreaFocus(e) {
								this.coreService.decPrivateModes.sendFocus && this.coreService.triggerDataEvent(E.C0.ESC + "[I"), this.element.classList.add("focus"), this._showCursor(), this._onFocus.fire();
							}
							blur() {
								return this.textarea?.blur();
							}
							_handleTextAreaBlur() {
								this.textarea.value = "", this.refresh(this.buffer.y, this.buffer.y), this.coreService.decPrivateModes.sendFocus && this.coreService.triggerDataEvent(E.C0.ESC + "[O"), this.element.classList.remove("focus"), this._onBlur.fire();
							}
							_syncTextArea() {
								if (!this.textarea || !this.buffer.isCursorInViewport || this._compositionHelper.isComposing || !this._renderService) return;
								const e = this.buffer.ybase + this.buffer.y, t = this.buffer.lines.get(e);
								if (!t) return;
								const i = Math.min(this.buffer.x, this.cols - 1), s = this._renderService.dimensions.css.cell.height, r = t.getWidth(i), n = this._renderService.dimensions.css.cell.width * r, o = this.buffer.y * this._renderService.dimensions.css.cell.height, a = i * this._renderService.dimensions.css.cell.width;
								this.textarea.style.left = a + "px", this.textarea.style.top = o + "px", this.textarea.style.width = n + "px", this.textarea.style.height = s + "px", this.textarea.style.lineHeight = s + "px", this.textarea.style.zIndex = "-5";
							}
							_initGlobal() {
								this._bindKeys(), this._register((0, I.addDisposableListener)(this.element, "copy", ((e) => {
									this.hasSelection() && (0, s.copyHandler)(e, this._selectionService);
								})));
								const e = (e) => (0, s.handlePasteEvent)(e, this.textarea, this.coreService, this.optionsService);
								this._register((0, I.addDisposableListener)(this.textarea, "paste", e)), this._register((0, I.addDisposableListener)(this.element, "paste", e)), y.isFirefox ? this._register((0, I.addDisposableListener)(this.element, "mousedown", ((e) => {
									2 === e.button && (0, s.rightClickHandler)(e, this.textarea, this.screenElement, this._selectionService, this.options.rightClickSelectsWord);
								}))) : this._register((0, I.addDisposableListener)(this.element, "contextmenu", ((e) => {
									(0, s.rightClickHandler)(e, this.textarea, this.screenElement, this._selectionService, this.options.rightClickSelectsWord);
								}))), y.isLinux && this._register((0, I.addDisposableListener)(this.element, "auxclick", ((e) => {
									1 === e.button && (0, s.moveTextAreaUnderMouseCursor)(e, this.textarea, this.screenElement);
								})));
							}
							_bindKeys() {
								this._register((0, I.addDisposableListener)(this.textarea, "keyup", ((e) => this._keyUp(e)), !0)), this._register((0, I.addDisposableListener)(this.textarea, "keydown", ((e) => this._keyDown(e)), !0)), this._register((0, I.addDisposableListener)(this.textarea, "keypress", ((e) => this._keyPress(e)), !0)), this._register((0, I.addDisposableListener)(this.textarea, "compositionstart", (() => this._compositionHelper.compositionstart()))), this._register((0, I.addDisposableListener)(this.textarea, "compositionupdate", ((e) => this._compositionHelper.compositionupdate(e)))), this._register((0, I.addDisposableListener)(this.textarea, "compositionend", (() => this._compositionHelper.compositionend()))), this._register((0, I.addDisposableListener)(this.textarea, "input", ((e) => this._inputEvent(e)), !0)), this._register(this.onRender((() => this._compositionHelper.updateCompositionElements())));
							}
							open(e) {
								if (!e) throw new Error("Terminal requires a parent element.");
								if (e.isConnected || this._logService.debug("Terminal.open was called on an element that was not attached to the DOM"), this.element?.ownerDocument.defaultView && this._coreBrowserService) return void (this.element.ownerDocument.defaultView !== this._coreBrowserService.window && (this._coreBrowserService.window = this.element.ownerDocument.defaultView));
								this._document = e.ownerDocument, this.options.documentOverride && this.options.documentOverride instanceof Document && (this._document = this.optionsService.rawOptions.documentOverride), this.element = this._document.createElement("div"), this.element.dir = "ltr", this.element.classList.add("terminal"), this.element.classList.add("xterm"), e.appendChild(this.element);
								const t = this._document.createDocumentFragment();
								this._viewportElement = this._document.createElement("div"), this._viewportElement.classList.add("xterm-viewport"), t.appendChild(this._viewportElement), this.screenElement = this._document.createElement("div"), this.screenElement.classList.add("xterm-screen"), this._register((0, I.addDisposableListener)(this.screenElement, "mousemove", ((e) => this.updateCursorStyle(e)))), this._helperContainer = this._document.createElement("div"), this._helperContainer.classList.add("xterm-helpers"), this.screenElement.appendChild(this._helperContainer), t.appendChild(this.screenElement);
								const i = this.textarea = this._document.createElement("textarea");
								this.textarea.classList.add("xterm-helper-textarea"), this.textarea.setAttribute("aria-label", r.promptLabel.get()), y.isChromeOS || this.textarea.setAttribute("aria-multiline", "false"), this.textarea.setAttribute("autocorrect", "off"), this.textarea.setAttribute("autocapitalize", "off"), this.textarea.setAttribute("spellcheck", "false"), this.textarea.tabIndex = 0, this._register(this.optionsService.onSpecificOptionChange("disableStdin", (() => i.readOnly = this.optionsService.rawOptions.disableStdin))), this.textarea.readOnly = this.optionsService.rawOptions.disableStdin, this._coreBrowserService = this._register(this._instantiationService.createInstance(_.CoreBrowserService, this.textarea, e.ownerDocument.defaultView ?? window, this._document ?? "undefined" != typeof window ? window.document : null)), this._instantiationService.setService(v.ICoreBrowserService, this._coreBrowserService), this._register((0, I.addDisposableListener)(this.textarea, "focus", ((e) => this._handleTextAreaFocus(e)))), this._register((0, I.addDisposableListener)(this.textarea, "blur", (() => this._handleTextAreaBlur()))), this._helperContainer.appendChild(this.textarea), this._charSizeService = this._instantiationService.createInstance(d.CharSizeService, this._document, this._helperContainer), this._instantiationService.setService(v.ICharSizeService, this._charSizeService), this._themeService = this._instantiationService.createInstance(S.ThemeService), this._instantiationService.setService(v.IThemeService, this._themeService), this._characterJoinerService = this._instantiationService.createInstance(u.CharacterJoinerService), this._instantiationService.setService(v.ICharacterJoinerService, this._characterJoinerService), this._renderService = this._register(this._instantiationService.createInstance(g.RenderService, this.rows, this.screenElement)), this._instantiationService.setService(v.IRenderService, this._renderService), this._register(this._renderService.onRenderedViewportChange(((e) => this._onRender.fire(e)))), this.onResize(((e) => this._renderService.resize(e.cols, e.rows))), this._compositionView = this._document.createElement("div"), this._compositionView.classList.add("composition-view"), this._compositionHelper = this._instantiationService.createInstance(h.CompositionHelper, this.textarea, this._compositionView), this._helperContainer.appendChild(this._compositionView), this._mouseService = this._instantiationService.createInstance(p.MouseService), this._instantiationService.setService(v.IMouseService, this._mouseService);
								const s = this._linkifier.value = this._register(this._instantiationService.createInstance(M.Linkifier, this.screenElement));
								this.element.appendChild(t);
								try {
									this._onWillOpen.fire(this.element);
								} catch {}
								this._renderService.hasRenderer() || this._renderService.setRenderer(this._createRenderer()), this._register(this.onCursorMove((() => {
									this._renderService.handleCursorMove(), this._syncTextArea();
								}))), this._register(this.onResize((() => this._renderService.handleResize(this.cols, this.rows)))), this._register(this.onBlur((() => this._renderService.handleBlur()))), this._register(this.onFocus((() => this._renderService.handleFocus()))), this._viewport = this._register(this._instantiationService.createInstance(o.Viewport, this.element, this.screenElement)), this._register(this._viewport.onRequestScrollLines(((e) => {
									super.scrollLines(e, !1), this.refresh(0, this.rows - 1);
								}))), this._selectionService = this._register(this._instantiationService.createInstance(m.SelectionService, this.element, this.screenElement, s)), this._instantiationService.setService(v.ISelectionService, this._selectionService), this._register(this._selectionService.onRequestScrollLines(((e) => this.scrollLines(e.amount, e.suppressScrollEvent)))), this._register(this._selectionService.onSelectionChange((() => this._onSelectionChange.fire()))), this._register(this._selectionService.onRequestRedraw(((e) => this._renderService.handleSelectionChanged(e.start, e.end, e.columnSelectMode)))), this._register(this._selectionService.onLinuxMouseSelection(((e) => {
									this.textarea.value = e, this.textarea.focus(), this.textarea.select();
								}))), this._register(O.Event.any(this._onScroll.event, this._inputHandler.onScroll)((() => {
									this._selectionService.refresh(), this._viewport?.queueSync();
								}))), this._register(this._instantiationService.createInstance(a.BufferDecorationRenderer, this.screenElement)), this._register((0, I.addDisposableListener)(this.element, "mousedown", ((e) => this._selectionService.handleMouseDown(e)))), this.coreMouseService.areMouseEventsActive ? (this._selectionService.disable(), this.element.classList.add("enable-mouse-events")) : this._selectionService.enable(), this.options.screenReaderMode && (this._accessibilityManager.value = this._instantiationService.createInstance(k.AccessibilityManager, this)), this._register(this.optionsService.onSpecificOptionChange("screenReaderMode", ((e) => this._handleScreenReaderModeOptionChange(e)))), this.options.overviewRuler.width && (this._overviewRulerRenderer = this._register(this._instantiationService.createInstance(l.OverviewRulerRenderer, this._viewportElement, this.screenElement))), this.optionsService.onSpecificOptionChange("overviewRuler", ((e) => {
									!this._overviewRulerRenderer && e && this._viewportElement && this.screenElement && (this._overviewRulerRenderer = this._register(this._instantiationService.createInstance(l.OverviewRulerRenderer, this._viewportElement, this.screenElement)));
								})), this._charSizeService.measure(), this.refresh(0, this.rows - 1), this._initGlobal(), this.bindMouse();
							}
							_createRenderer() {
								return this._instantiationService.createInstance(c.DomRenderer, this, this._document, this.element, this.screenElement, this._viewportElement, this._helperContainer, this.linkifier);
							}
							bindMouse() {
								const e = this, t = this.element;
								function i(t) {
									const i = e._mouseService.getMouseReportCoords(t, e.screenElement);
									if (!i) return !1;
									let s, r;
									switch (t.overrideType || t.type) {
										case "mousemove":
											r = 32, void 0 === t.buttons ? (s = 3, void 0 !== t.button && (s = t.button < 3 ? t.button : 3)) : s = 1 & t.buttons ? 0 : 4 & t.buttons ? 1 : 2 & t.buttons ? 2 : 3;
											break;
										case "mouseup":
											r = 0, s = t.button < 3 ? t.button : 3;
											break;
										case "mousedown":
											r = 1, s = t.button < 3 ? t.button : 3;
											break;
										case "wheel":
											if (e._customWheelEventHandler && !1 === e._customWheelEventHandler(t)) return !1;
											const i = t.deltaY;
											if (0 === i) return !1;
											if (0 === e.coreMouseService.consumeWheelEvent(t, e._renderService?.dimensions?.device?.cell?.height, e._coreBrowserService?.dpr)) return !1;
											r = i < 0 ? 0 : 1, s = 4;
											break;
										default: return !1;
									}
									return !(void 0 === r || void 0 === s || s > 4) && e.coreMouseService.triggerMouseEvent({
										col: i.col,
										row: i.row,
										x: i.x,
										y: i.y,
										button: s,
										action: r,
										ctrl: t.ctrlKey,
										alt: t.altKey,
										shift: t.shiftKey
									});
								}
								const s = {
									mouseup: null,
									wheel: null,
									mousedrag: null,
									mousemove: null
								}, r = {
									mouseup: (e) => (i(e), e.buttons || (this._document.removeEventListener("mouseup", s.mouseup), s.mousedrag && this._document.removeEventListener("mousemove", s.mousedrag)), this.cancel(e)),
									wheel: (e) => (i(e), this.cancel(e, !0)),
									mousedrag: (e) => {
										e.buttons && i(e);
									},
									mousemove: (e) => {
										e.buttons || i(e);
									}
								};
								this._register(this.coreMouseService.onProtocolChange(((e) => {
									e ? ("debug" === this.optionsService.rawOptions.logLevel && this._logService.debug("Binding to mouse events:", this.coreMouseService.explainEvents(e)), this.element.classList.add("enable-mouse-events"), this._selectionService.disable()) : (this._logService.debug("Unbinding from mouse events."), this.element.classList.remove("enable-mouse-events"), this._selectionService.enable()), 8 & e ? s.mousemove || (t.addEventListener("mousemove", r.mousemove), s.mousemove = r.mousemove) : (t.removeEventListener("mousemove", s.mousemove), s.mousemove = null), 16 & e ? s.wheel || (t.addEventListener("wheel", r.wheel, { passive: !1 }), s.wheel = r.wheel) : (t.removeEventListener("wheel", s.wheel), s.wheel = null), 2 & e ? s.mouseup || (s.mouseup = r.mouseup) : (this._document.removeEventListener("mouseup", s.mouseup), s.mouseup = null), 4 & e ? s.mousedrag || (s.mousedrag = r.mousedrag) : (this._document.removeEventListener("mousemove", s.mousedrag), s.mousedrag = null);
								}))), this.coreMouseService.activeProtocol = this.coreMouseService.activeProtocol, this._register((0, I.addDisposableListener)(t, "mousedown", ((e) => {
									if (e.preventDefault(), this.focus(), this.coreMouseService.areMouseEventsActive && !this._selectionService.shouldForceSelection(e)) return i(e), s.mouseup && this._document.addEventListener("mouseup", s.mouseup), s.mousedrag && this._document.addEventListener("mousemove", s.mousedrag), this.cancel(e);
								}))), this._register((0, I.addDisposableListener)(t, "wheel", ((t) => {
									if (!s.wheel) {
										if (this._customWheelEventHandler && !1 === this._customWheelEventHandler(t)) return !1;
										if (!this.buffer.hasScrollback) {
											if (0 === t.deltaY) return !1;
											if (0 === e.coreMouseService.consumeWheelEvent(t, e._renderService?.dimensions?.device?.cell?.height, e._coreBrowserService?.dpr)) return this.cancel(t, !0);
											const i = E.C0.ESC + (this.coreService.decPrivateModes.applicationCursorKeys ? "O" : "[") + (t.deltaY < 0 ? "A" : "B");
											return this.coreService.triggerDataEvent(i, !0), this.cancel(t, !0);
										}
									}
								}), { passive: !1 }));
							}
							refresh(e, t) {
								this._renderService?.refreshRows(e, t);
							}
							updateCursorStyle(e) {
								this._selectionService?.shouldColumnSelect(e) ? this.element.classList.add("column-select") : this.element.classList.remove("column-select");
							}
							_showCursor() {
								this.coreService.isCursorInitialized || (this.coreService.isCursorInitialized = !0, this.refresh(this.buffer.y, this.buffer.y));
							}
							scrollLines(e, t) {
								this._viewport ? this._viewport.scrollLines(e) : super.scrollLines(e, t), this.refresh(0, this.rows - 1);
							}
							scrollPages(e) {
								this.scrollLines(e * (this.rows - 1));
							}
							scrollToTop() {
								this.scrollLines(-this._bufferService.buffer.ydisp);
							}
							scrollToBottom(e) {
								e && this._viewport ? this._viewport.scrollToLine(this.buffer.ybase, !0) : this.scrollLines(this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp);
							}
							scrollToLine(e) {
								const t = e - this._bufferService.buffer.ydisp;
								0 !== t && this.scrollLines(t);
							}
							paste(e) {
								(0, s.paste)(e, this.textarea, this.coreService, this.optionsService);
							}
							attachCustomKeyEventHandler(e) {
								this._customKeyEventHandler = e;
							}
							attachCustomWheelEventHandler(e) {
								this._customWheelEventHandler = e;
							}
							registerLinkProvider(e) {
								return this._linkProviderService.registerLinkProvider(e);
							}
							registerCharacterJoiner(e) {
								if (!this._characterJoinerService) throw new Error("Terminal must be opened first");
								const t = this._characterJoinerService.register(e);
								return this.refresh(0, this.rows - 1), t;
							}
							deregisterCharacterJoiner(e) {
								if (!this._characterJoinerService) throw new Error("Terminal must be opened first");
								this._characterJoinerService.deregister(e) && this.refresh(0, this.rows - 1);
							}
							get markers() {
								return this.buffer.markers;
							}
							registerMarker(e) {
								return this.buffer.addMarker(this.buffer.ybase + this.buffer.y + e);
							}
							registerDecoration(e) {
								return this._decorationService.registerDecoration(e);
							}
							hasSelection() {
								return !!this._selectionService && this._selectionService.hasSelection;
							}
							select(e, t, i) {
								this._selectionService.setSelection(e, t, i);
							}
							getSelection() {
								return this._selectionService ? this._selectionService.selectionText : "";
							}
							getSelectionPosition() {
								if (this._selectionService && this._selectionService.hasSelection) return {
									start: {
										x: this._selectionService.selectionStart[0],
										y: this._selectionService.selectionStart[1]
									},
									end: {
										x: this._selectionService.selectionEnd[0],
										y: this._selectionService.selectionEnd[1]
									}
								};
							}
							clearSelection() {
								this._selectionService?.clearSelection();
							}
							selectAll() {
								this._selectionService?.selectAll();
							}
							selectLines(e, t) {
								this._selectionService?.selectLines(e, t);
							}
							_keyDown(e) {
								if (this._keyDownHandled = !1, this._keyDownSeen = !0, this._customKeyEventHandler && !1 === this._customKeyEventHandler(e)) return !1;
								const t = this.browser.isMac && this.options.macOptionIsMeta && e.altKey;
								if (!t && !this._compositionHelper.keydown(e)) return this.options.scrollOnUserInput && this.buffer.ybase !== this.buffer.ydisp && this.scrollToBottom(!0), !1;
								t || "Dead" !== e.key && "AltGraph" !== e.key || (this._unprocessedDeadKey = !0);
								const i = (0, D.evaluateKeyboardEvent)(e, this.coreService.decPrivateModes.applicationCursorKeys, this.browser.isMac, this.options.macOptionIsMeta);
								if (this.updateCursorStyle(e), 3 === i.type || 2 === i.type) {
									const t = this.rows - 1;
									return this.scrollLines(2 === i.type ? -t : t), this.cancel(e, !0);
								}
								return 1 === i.type && this.selectAll(), !!this._isThirdLevelShift(this.browser, e) || (i.cancel && this.cancel(e, !0), !i.key || !!(e.key && !e.ctrlKey && !e.altKey && !e.metaKey && 1 === e.key.length && e.key.charCodeAt(0) >= 65 && e.key.charCodeAt(0) <= 90) || (this._unprocessedDeadKey ? (this._unprocessedDeadKey = !1, !0) : (i.key !== E.C0.ETX && i.key !== E.C0.CR || (this.textarea.value = ""), this._onKey.fire({
									key: i.key,
									domEvent: e
								}), this._showCursor(), this.coreService.triggerDataEvent(i.key, !0), !this.optionsService.rawOptions.screenReaderMode || e.altKey || e.ctrlKey ? this.cancel(e, !0) : void (this._keyDownHandled = !0))));
							}
							_isThirdLevelShift(e, t) {
								const i = e.isMac && !this.options.macOptionIsMeta && t.altKey && !t.ctrlKey && !t.metaKey || e.isWindows && t.altKey && t.ctrlKey && !t.metaKey || e.isWindows && t.getModifierState("AltGraph");
								return "keypress" === t.type ? i : i && (!t.keyCode || t.keyCode > 47);
							}
							_keyUp(e) {
								this._keyDownSeen = !1, this._customKeyEventHandler && !1 === this._customKeyEventHandler(e) || (function(e) {
									return 16 === e.keyCode || 17 === e.keyCode || 18 === e.keyCode;
								}(e) || this.focus(), this.updateCursorStyle(e), this._keyPressHandled = !1);
							}
							_keyPress(e) {
								let t;
								if (this._keyPressHandled = !1, this._keyDownHandled) return !1;
								if (this._customKeyEventHandler && !1 === this._customKeyEventHandler(e)) return !1;
								if (this.cancel(e), e.charCode) t = e.charCode;
								else if (null === e.which || void 0 === e.which) t = e.keyCode;
								else {
									if (0 === e.which || 0 === e.charCode) return !1;
									t = e.which;
								}
								return !(!t || (e.altKey || e.ctrlKey || e.metaKey) && !this._isThirdLevelShift(this.browser, e) || (t = String.fromCharCode(t), this._onKey.fire({
									key: t,
									domEvent: e
								}), this._showCursor(), this.coreService.triggerDataEvent(t, !0), this._keyPressHandled = !0, this._unprocessedDeadKey = !1, 0));
							}
							_inputEvent(e) {
								if (e.data && "insertText" === e.inputType && (!e.composed || !this._keyDownSeen) && !this.optionsService.rawOptions.screenReaderMode) {
									if (this._keyPressHandled) return !1;
									this._unprocessedDeadKey = !1;
									const t = e.data;
									return this.coreService.triggerDataEvent(t, !0), this.cancel(e), !0;
								}
								return !1;
							}
							resize(e, t) {
								e !== this.cols || t !== this.rows ? super.resize(e, t) : this._charSizeService && !this._charSizeService.hasValidSize && this._charSizeService.measure();
							}
							_afterResize(e, t) {
								this._charSizeService?.measure();
							}
							clear() {
								if (0 !== this.buffer.ybase || 0 !== this.buffer.y) {
									this.buffer.clearAllMarkers(), this.buffer.lines.set(0, this.buffer.lines.get(this.buffer.ybase + this.buffer.y)), this.buffer.lines.length = 1, this.buffer.ydisp = 0, this.buffer.ybase = 0, this.buffer.y = 0;
									for (let e = 1; e < this.rows; e++) this.buffer.lines.push(this.buffer.getBlankLine(w.DEFAULT_ATTR_DATA));
									this._onScroll.fire({ position: this.buffer.ydisp }), this.refresh(0, this.rows - 1);
								}
							}
							reset() {
								this.options.rows = this.rows, this.options.cols = this.cols;
								const e = this._customKeyEventHandler;
								this._setup(), super.reset(), this._selectionService?.reset(), this._decorationService.reset(), this._customKeyEventHandler = e, this.refresh(0, this.rows - 1);
							}
							clearTextureAtlas() {
								this._renderService?.clearTextureAtlas();
							}
							_reportFocus() {
								this.element?.classList.contains("focus") ? this.coreService.triggerDataEvent(E.C0.ESC + "[I") : this.coreService.triggerDataEvent(E.C0.ESC + "[O");
							}
							_reportWindowsOptions(e) {
								if (this._renderService) switch (e) {
									case T.WindowsOptionsReportType.GET_WIN_SIZE_PIXELS:
										const e = this._renderService.dimensions.css.canvas.width.toFixed(0), t = this._renderService.dimensions.css.canvas.height.toFixed(0);
										this.coreService.triggerDataEvent(`${E.C0.ESC}[4;${t};${e}t`);
										break;
									case T.WindowsOptionsReportType.GET_CELL_SIZE_PIXELS:
										const i = this._renderService.dimensions.css.cell.width.toFixed(0), s = this._renderService.dimensions.css.cell.height.toFixed(0);
										this.coreService.triggerDataEvent(`${E.C0.ESC}[6;${s};${i}t`);
								}
							}
							cancel(e, t) {
								if (this.options.cancelEvents || t) return e.preventDefault(), e.stopPropagation(), !1;
							}
						}
						t.CoreBrowserTerminal = x;
					},
					8906: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.Linkifier = void 0;
						const n = i(7150), o = i(6501), a = i(7098), l = i(802), h = i(7093);
						let c = class extends n.Disposable {
							get currentLink() {
								return this._currentLink;
							}
							constructor(e, t, i, s, r) {
								super(), this._element = e, this._mouseService = t, this._renderService = i, this._bufferService = s, this._linkProviderService = r, this._linkCacheDisposables = [], this._isMouseOut = !0, this._wasResized = !1, this._activeLine = -1, this._onShowLinkUnderline = this._register(new l.Emitter()), this.onShowLinkUnderline = this._onShowLinkUnderline.event, this._onHideLinkUnderline = this._register(new l.Emitter()), this.onHideLinkUnderline = this._onHideLinkUnderline.event, this._register((0, n.toDisposable)((() => {
									(0, n.dispose)(this._linkCacheDisposables), this._linkCacheDisposables.length = 0, this._lastMouseEvent = void 0, this._activeProviderReplies?.clear();
								}))), this._register(this._bufferService.onResize((() => {
									this._clearCurrentLink(), this._wasResized = !0;
								}))), this._register((0, h.addDisposableListener)(this._element, "mouseleave", (() => {
									this._isMouseOut = !0, this._clearCurrentLink();
								}))), this._register((0, h.addDisposableListener)(this._element, "mousemove", this._handleMouseMove.bind(this))), this._register((0, h.addDisposableListener)(this._element, "mousedown", this._handleMouseDown.bind(this))), this._register((0, h.addDisposableListener)(this._element, "mouseup", this._handleMouseUp.bind(this)));
							}
							_handleMouseMove(e) {
								this._lastMouseEvent = e;
								const t = this._positionFromMouseEvent(e, this._element, this._mouseService);
								if (!t) return;
								this._isMouseOut = !1;
								const i = e.composedPath();
								for (let e = 0; e < i.length; e++) {
									const t = i[e];
									if (t.classList.contains("xterm")) break;
									if (t.classList.contains("xterm-hover")) return;
								}
								this._lastBufferCell && t.x === this._lastBufferCell.x && t.y === this._lastBufferCell.y || (this._handleHover(t), this._lastBufferCell = t);
							}
							_handleHover(e) {
								if (this._activeLine !== e.y || this._wasResized) return this._clearCurrentLink(), this._askForLink(e, !1), void (this._wasResized = !1);
								this._currentLink && this._linkAtPosition(this._currentLink.link, e) || (this._clearCurrentLink(), this._askForLink(e, !0));
							}
							_askForLink(e, t) {
								this._activeProviderReplies && t || (this._activeProviderReplies?.forEach(((e) => {
									e?.forEach(((e) => {
										e.link.dispose && e.link.dispose();
									}));
								})), this._activeProviderReplies = /* @__PURE__ */ new Map(), this._activeLine = e.y);
								let i = !1;
								for (const [s, r] of this._linkProviderService.linkProviders.entries()) if (t) this._activeProviderReplies?.get(s) && (i = this._checkLinkProviderResult(s, e, i));
								else r.provideLinks(e.y, ((t) => {
									if (this._isMouseOut) return;
									const r = t?.map(((e) => ({ link: e })));
									this._activeProviderReplies?.set(s, r), i = this._checkLinkProviderResult(s, e, i), this._activeProviderReplies?.size === this._linkProviderService.linkProviders.length && this._removeIntersectingLinks(e.y, this._activeProviderReplies);
								}));
							}
							_removeIntersectingLinks(e, t) {
								const i = /* @__PURE__ */ new Set();
								for (let s = 0; s < t.size; s++) {
									const r = t.get(s);
									if (r) for (let t = 0; t < r.length; t++) {
										const s = r[t], n = s.link.range.start.y < e ? 0 : s.link.range.start.x, o = s.link.range.end.y > e ? this._bufferService.cols : s.link.range.end.x;
										for (let e = n; e <= o; e++) {
											if (i.has(e)) {
												r.splice(t--, 1);
												break;
											}
											i.add(e);
										}
									}
								}
							}
							_checkLinkProviderResult(e, t, i) {
								if (!this._activeProviderReplies) return i;
								const s = this._activeProviderReplies.get(e);
								let r = !1;
								for (let t = 0; t < e; t++) this._activeProviderReplies.has(t) && !this._activeProviderReplies.get(t) || (r = !0);
								if (!r && s) {
									const e = s.find(((e) => this._linkAtPosition(e.link, t)));
									e && (i = !0, this._handleNewLink(e));
								}
								if (this._activeProviderReplies.size === this._linkProviderService.linkProviders.length && !i) for (let e = 0; e < this._activeProviderReplies.size; e++) {
									const s = this._activeProviderReplies.get(e)?.find(((e) => this._linkAtPosition(e.link, t)));
									if (s) {
										i = !0, this._handleNewLink(s);
										break;
									}
								}
								return i;
							}
							_handleMouseDown() {
								this._mouseDownLink = this._currentLink;
							}
							_handleMouseUp(e) {
								if (!this._currentLink) return;
								const t = this._positionFromMouseEvent(e, this._element, this._mouseService);
								var i, s;
								t && this._mouseDownLink && (i = this._mouseDownLink.link, s = this._currentLink.link, i.text === s.text && i.range.start.x === s.range.start.x && i.range.start.y === s.range.start.y && i.range.end.x === s.range.end.x && i.range.end.y === s.range.end.y) && this._linkAtPosition(this._currentLink.link, t) && this._currentLink.link.activate(e, this._currentLink.link.text);
							}
							_clearCurrentLink(e, t) {
								this._currentLink && this._lastMouseEvent && (!e || !t || this._currentLink.link.range.start.y >= e && this._currentLink.link.range.end.y <= t) && (this._linkLeave(this._element, this._currentLink.link, this._lastMouseEvent), this._currentLink = void 0, (0, n.dispose)(this._linkCacheDisposables), this._linkCacheDisposables.length = 0);
							}
							_handleNewLink(e) {
								if (!this._lastMouseEvent) return;
								const t = this._positionFromMouseEvent(this._lastMouseEvent, this._element, this._mouseService);
								t && this._linkAtPosition(e.link, t) && (this._currentLink = e, this._currentLink.state = {
									decorations: {
										underline: void 0 === e.link.decorations || e.link.decorations.underline,
										pointerCursor: void 0 === e.link.decorations || e.link.decorations.pointerCursor
									},
									isHovered: !0
								}, this._linkHover(this._element, e.link, this._lastMouseEvent), e.link.decorations = {}, Object.defineProperties(e.link.decorations, {
									pointerCursor: {
										get: () => this._currentLink?.state?.decorations.pointerCursor,
										set: (e) => {
											this._currentLink?.state && this._currentLink.state.decorations.pointerCursor !== e && (this._currentLink.state.decorations.pointerCursor = e, this._currentLink.state.isHovered && this._element.classList.toggle("xterm-cursor-pointer", e));
										}
									},
									underline: {
										get: () => this._currentLink?.state?.decorations.underline,
										set: (t) => {
											this._currentLink?.state && this._currentLink?.state?.decorations.underline !== t && (this._currentLink.state.decorations.underline = t, this._currentLink.state.isHovered && this._fireUnderlineEvent(e.link, t));
										}
									}
								}), this._linkCacheDisposables.push(this._renderService.onRenderedViewportChange(((e) => {
									if (!this._currentLink) return;
									const t = 0 === e.start ? 0 : e.start + 1 + this._bufferService.buffer.ydisp, i = this._bufferService.buffer.ydisp + 1 + e.end;
									if (this._currentLink.link.range.start.y >= t && this._currentLink.link.range.end.y <= i && (this._clearCurrentLink(t, i), this._lastMouseEvent)) {
										const e = this._positionFromMouseEvent(this._lastMouseEvent, this._element, this._mouseService);
										e && this._askForLink(e, !1);
									}
								}))));
							}
							_linkHover(e, t, i) {
								this._currentLink?.state && (this._currentLink.state.isHovered = !0, this._currentLink.state.decorations.underline && this._fireUnderlineEvent(t, !0), this._currentLink.state.decorations.pointerCursor && e.classList.add("xterm-cursor-pointer")), t.hover && t.hover(i, t.text);
							}
							_fireUnderlineEvent(e, t) {
								const i = e.range, s = this._bufferService.buffer.ydisp, r = this._createLinkUnderlineEvent(i.start.x - 1, i.start.y - s - 1, i.end.x, i.end.y - s - 1, void 0);
								(t ? this._onShowLinkUnderline : this._onHideLinkUnderline).fire(r);
							}
							_linkLeave(e, t, i) {
								this._currentLink?.state && (this._currentLink.state.isHovered = !1, this._currentLink.state.decorations.underline && this._fireUnderlineEvent(t, !1), this._currentLink.state.decorations.pointerCursor && e.classList.remove("xterm-cursor-pointer")), t.leave && t.leave(i, t.text);
							}
							_linkAtPosition(e, t) {
								const i = e.range.start.y * this._bufferService.cols + e.range.start.x, s = e.range.end.y * this._bufferService.cols + e.range.end.x, r = t.y * this._bufferService.cols + t.x;
								return i <= r && r <= s;
							}
							_positionFromMouseEvent(e, t, i) {
								const s = i.getCoords(e, t, this._bufferService.cols, this._bufferService.rows);
								if (s) return {
									x: s[0],
									y: s[1] + this._bufferService.buffer.ydisp
								};
							}
							_createLinkUnderlineEvent(e, t, i, s, r) {
								return {
									x1: e,
									y1: t,
									x2: i,
									y2: s,
									cols: this._bufferService.cols,
									fg: r
								};
							}
						};
						t.Linkifier = c, t.Linkifier = c = s([
							r(1, a.IMouseService),
							r(2, a.IRenderService),
							r(3, o.IBufferService),
							r(4, a.ILinkProviderService)
						], c);
					},
					7721: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.tooMuchOutput = t.promptLabel = void 0;
						let i = "Terminal input";
						t.promptLabel = {
							get: () => i,
							set: (e) => i = e
						};
						let r = "Too much output to announce, navigate to rows manually to read";
						t.tooMuchOutput = {
							get: () => r,
							set: (e) => r = e
						};
					},
					3285: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.OscLinkProvider = void 0;
						const n = i(3055), o = i(6501);
						let a = class {
							constructor(e, t, i) {
								this._bufferService = e, this._optionsService = t, this._oscLinkService = i;
							}
							provideLinks(e, t) {
								const i = this._bufferService.buffer.lines.get(e - 1);
								if (!i) return void t(void 0);
								const s = [], r = this._optionsService.rawOptions.linkHandler, o = new n.CellData(), a = i.getTrimmedLength();
								let h = -1, c = -1, d = !1;
								for (let t = 0; t < a; t++) if (-1 !== c || i.hasContent(t)) {
									if (i.loadCell(t, o), o.hasExtendedAttrs() && o.extended.urlId) {
										if (-1 === c) {
											c = t, h = o.extended.urlId;
											continue;
										}
										d = o.extended.urlId !== h;
									} else -1 !== c && (d = !0);
									if (d || -1 !== c && t === a - 1) {
										const i = this._oscLinkService.getLinkData(h)?.uri;
										if (i) {
											const n = {
												start: {
													x: c + 1,
													y: e
												},
												end: {
													x: t + (d || t !== a - 1 ? 0 : 1),
													y: e
												}
											};
											let o = !1;
											if (!r?.allowNonHttpProtocols) try {
												const e = new URL(i);
												["http:", "https:"].includes(e.protocol) || (o = !0);
											} catch (e) {
												o = !0;
											}
											o || s.push({
												text: i,
												range: n,
												activate: (e, t) => r ? r.activate(e, t, n) : l(0, t),
												hover: (e, t) => r?.hover?.(e, t, n),
												leave: (e, t) => r?.leave?.(e, t, n)
											});
										}
										d = !1, o.hasExtendedAttrs() && o.extended.urlId ? (c = t, h = o.extended.urlId) : (c = -1, h = -1);
									}
								}
								t(s);
							}
						};
						function l(e, t) {
							if (confirm(`Do you want to navigate to ${t}?\n\nWARNING: This link could potentially be dangerous`)) {
								const e = window.open();
								if (e) {
									try {
										e.opener = null;
									} catch {}
									e.location.href = t;
								} else console.warn("Opening link blocked as opener could not be cleared");
							}
						}
						t.OscLinkProvider = a, t.OscLinkProvider = a = s([
							r(0, o.IBufferService),
							r(1, o.IOptionsService),
							r(2, o.IOscLinkService)
						], a);
					},
					4852: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.RenderDebouncer = void 0, t.RenderDebouncer = class {
							constructor(e, t) {
								this._renderCallback = e, this._coreBrowserService = t, this._refreshCallbacks = [];
							}
							dispose() {
								this._animationFrame && (this._coreBrowserService.window.cancelAnimationFrame(this._animationFrame), this._animationFrame = void 0);
							}
							addRefreshCallback(e) {
								return this._refreshCallbacks.push(e), this._animationFrame || (this._animationFrame = this._coreBrowserService.window.requestAnimationFrame((() => this._innerRefresh()))), this._animationFrame;
							}
							refresh(e, t, i) {
								this._rowCount = i, e = void 0 !== e ? e : 0, t = void 0 !== t ? t : this._rowCount - 1, this._rowStart = void 0 !== this._rowStart ? Math.min(this._rowStart, e) : e, this._rowEnd = void 0 !== this._rowEnd ? Math.max(this._rowEnd, t) : t, this._animationFrame || (this._animationFrame = this._coreBrowserService.window.requestAnimationFrame((() => this._innerRefresh())));
							}
							_innerRefresh() {
								if (this._animationFrame = void 0, void 0 === this._rowStart || void 0 === this._rowEnd || void 0 === this._rowCount) return void this._runRefreshCallbacks();
								const e = Math.max(this._rowStart, 0), t = Math.min(this._rowEnd, this._rowCount - 1);
								this._rowStart = void 0, this._rowEnd = void 0, this._renderCallback(e, t), this._runRefreshCallbacks();
							}
							_runRefreshCallbacks() {
								for (const e of this._refreshCallbacks) e(0);
								this._refreshCallbacks = [];
							}
						};
					},
					4292: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.TimeBasedDebouncer = void 0, t.TimeBasedDebouncer = class {
							constructor(e, t = 1e3) {
								this._renderCallback = e, this._debounceThresholdMS = t, this._lastRefreshMs = 0, this._additionalRefreshRequested = !1;
							}
							dispose() {
								this._refreshTimeoutID && clearTimeout(this._refreshTimeoutID);
							}
							refresh(e, t, i) {
								this._rowCount = i, e = void 0 !== e ? e : 0, t = void 0 !== t ? t : this._rowCount - 1, this._rowStart = void 0 !== this._rowStart ? Math.min(this._rowStart, e) : e, this._rowEnd = void 0 !== this._rowEnd ? Math.max(this._rowEnd, t) : t;
								const s = performance.now();
								if (s - this._lastRefreshMs >= this._debounceThresholdMS) this._lastRefreshMs = s, this._innerRefresh();
								else if (!this._additionalRefreshRequested) {
									const e = s - this._lastRefreshMs, t = this._debounceThresholdMS - e;
									this._additionalRefreshRequested = !0, this._refreshTimeoutID = window.setTimeout((() => {
										this._lastRefreshMs = performance.now(), this._innerRefresh(), this._additionalRefreshRequested = !1, this._refreshTimeoutID = void 0;
									}), t);
								}
							}
							_innerRefresh() {
								if (void 0 === this._rowStart || void 0 === this._rowEnd || void 0 === this._rowCount) return;
								const e = Math.max(this._rowStart, 0), t = Math.min(this._rowEnd, this._rowCount - 1);
								this._rowStart = void 0, this._rowEnd = void 0, this._renderCallback(e, t);
							}
						};
					},
					9302: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.DEFAULT_ANSI_COLORS = void 0;
						const s = i(4103);
						t.DEFAULT_ANSI_COLORS = Object.freeze((() => {
							const e = [
								s.css.toColor("#2e3436"),
								s.css.toColor("#cc0000"),
								s.css.toColor("#4e9a06"),
								s.css.toColor("#c4a000"),
								s.css.toColor("#3465a4"),
								s.css.toColor("#75507b"),
								s.css.toColor("#06989a"),
								s.css.toColor("#d3d7cf"),
								s.css.toColor("#555753"),
								s.css.toColor("#ef2929"),
								s.css.toColor("#8ae234"),
								s.css.toColor("#fce94f"),
								s.css.toColor("#729fcf"),
								s.css.toColor("#ad7fa8"),
								s.css.toColor("#34e2e2"),
								s.css.toColor("#eeeeec")
							], t = [
								0,
								95,
								135,
								175,
								215,
								255
							];
							for (let i = 0; i < 216; i++) {
								const r = t[i / 36 % 6 | 0], n = t[i / 6 % 6 | 0], o = t[i % 6];
								e.push({
									css: s.channels.toCss(r, n, o),
									rgba: s.channels.toRgba(r, n, o)
								});
							}
							for (let t = 0; t < 24; t++) {
								const i = 8 + 10 * t;
								e.push({
									css: s.channels.toCss(i, i, i),
									rgba: s.channels.toRgba(i, i, i)
								});
							}
							return e;
						})());
					},
					4017: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.Viewport = void 0;
						const n = i(7098), o = i(7150), a = i(6501), l = i(7093), h = i(8234), c = i(802), d = i(9881);
						let u = class extends o.Disposable {
							constructor(e, t, i, s, r, n, a, u) {
								super(), this._bufferService = i, this._optionsService = a, this._renderService = u, this._onRequestScrollLines = this._register(new c.Emitter()), this.onRequestScrollLines = this._onRequestScrollLines.event, this._isSyncing = !1, this._isHandlingScroll = !1, this._suppressOnScrollHandler = !1;
								const _ = this._register(new d.Scrollable({
									forceIntegerValues: !1,
									smoothScrollDuration: this._optionsService.rawOptions.smoothScrollDuration,
									scheduleAtNextAnimationFrame: (e) => (0, l.scheduleAtNextAnimationFrame)(s.window, e)
								}));
								this._register(this._optionsService.onSpecificOptionChange("smoothScrollDuration", (() => {
									_.setSmoothScrollDuration(this._optionsService.rawOptions.smoothScrollDuration);
								}))), this._scrollableElement = this._register(new h.SmoothScrollableElement(t, {
									vertical: 1,
									horizontal: 2,
									useShadows: !1,
									mouseWheelSmoothScroll: !0,
									...this._getChangeOptions()
								}, _)), this._register(this._optionsService.onMultipleOptionChange([
									"scrollSensitivity",
									"fastScrollSensitivity",
									"overviewRuler"
								], (() => this._scrollableElement.updateOptions(this._getChangeOptions())))), this._register(r.onProtocolChange(((e) => {
									this._scrollableElement.updateOptions({ handleMouseWheel: !(16 & e) });
								}))), this._scrollableElement.setScrollDimensions({
									height: 0,
									scrollHeight: 0
								}), this._register(c.Event.runAndSubscribe(n.onChangeColors, (() => {
									this._scrollableElement.getDomNode().style.backgroundColor = n.colors.background.css;
								}))), e.appendChild(this._scrollableElement.getDomNode()), this._register((0, o.toDisposable)((() => this._scrollableElement.getDomNode().remove()))), this._styleElement = s.mainDocument.createElement("style"), t.appendChild(this._styleElement), this._register((0, o.toDisposable)((() => this._styleElement.remove()))), this._register(c.Event.runAndSubscribe(n.onChangeColors, (() => {
									this._styleElement.textContent = [
										".xterm .xterm-scrollable-element > .scrollbar > .slider {",
										`  background: ${n.colors.scrollbarSliderBackground.css};`,
										"}",
										".xterm .xterm-scrollable-element > .scrollbar > .slider:hover {",
										`  background: ${n.colors.scrollbarSliderHoverBackground.css};`,
										"}",
										".xterm .xterm-scrollable-element > .scrollbar > .slider.active {",
										`  background: ${n.colors.scrollbarSliderActiveBackground.css};`,
										"}"
									].join("\n");
								}))), this._register(this._bufferService.onResize((() => this.queueSync()))), this._register(this._bufferService.buffers.onBufferActivate((() => {
									this._latestYDisp = void 0, this.queueSync();
								}))), this._register(this._bufferService.onScroll((() => this._sync()))), this._register(this._scrollableElement.onScroll(((e) => this._handleScroll(e))));
							}
							scrollLines(e) {
								const t = this._scrollableElement.getScrollPosition();
								this._scrollableElement.setScrollPosition({
									reuseAnimation: !0,
									scrollTop: t.scrollTop + e * this._renderService.dimensions.css.cell.height
								});
							}
							scrollToLine(e, t) {
								t && (this._latestYDisp = e), this._scrollableElement.setScrollPosition({
									reuseAnimation: !t,
									scrollTop: e * this._renderService.dimensions.css.cell.height
								});
							}
							_getChangeOptions() {
								return {
									mouseWheelScrollSensitivity: this._optionsService.rawOptions.scrollSensitivity,
									fastScrollSensitivity: this._optionsService.rawOptions.fastScrollSensitivity,
									verticalScrollbarSize: this._optionsService.rawOptions.overviewRuler?.width || 14
								};
							}
							queueSync(e) {
								void 0 !== e && (this._latestYDisp = e), void 0 === this._queuedAnimationFrame && (this._queuedAnimationFrame = this._renderService.addRefreshCallback((() => {
									this._queuedAnimationFrame = void 0, this._sync(this._latestYDisp);
								})));
							}
							_sync(e = this._bufferService.buffer.ydisp) {
								this._renderService && !this._isSyncing && (this._isSyncing = !0, this._suppressOnScrollHandler = !0, this._scrollableElement.setScrollDimensions({
									height: this._renderService.dimensions.css.canvas.height,
									scrollHeight: this._renderService.dimensions.css.cell.height * this._bufferService.buffer.lines.length
								}), this._suppressOnScrollHandler = !1, e !== this._latestYDisp && this._scrollableElement.setScrollPosition({ scrollTop: e * this._renderService.dimensions.css.cell.height }), this._isSyncing = !1);
							}
							_handleScroll(e) {
								if (!this._renderService) return;
								if (this._isHandlingScroll || this._suppressOnScrollHandler) return;
								this._isHandlingScroll = !0;
								const t = Math.round(e.scrollTop / this._renderService.dimensions.css.cell.height), i = t - this._bufferService.buffer.ydisp;
								0 !== i && (this._latestYDisp = t, this._onRequestScrollLines.fire(i)), this._isHandlingScroll = !1;
							}
						};
						t.Viewport = u, t.Viewport = u = s([
							r(2, a.IBufferService),
							r(3, n.ICoreBrowserService),
							r(4, a.ICoreMouseService),
							r(5, n.IThemeService),
							r(6, a.IOptionsService),
							r(7, n.IRenderService)
						], u);
					},
					4196: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.BufferDecorationRenderer = void 0;
						const n = i(7098), o = i(7150), a = i(6501);
						let l = class extends o.Disposable {
							constructor(e, t, i, s, r) {
								super(), this._screenElement = e, this._bufferService = t, this._coreBrowserService = i, this._decorationService = s, this._renderService = r, this._decorationElements = /* @__PURE__ */ new Map(), this._altBufferIsActive = !1, this._dimensionsChanged = !1, this._container = document.createElement("div"), this._container.classList.add("xterm-decoration-container"), this._screenElement.appendChild(this._container), this._register(this._renderService.onRenderedViewportChange((() => this._doRefreshDecorations()))), this._register(this._renderService.onDimensionsChange((() => {
									this._dimensionsChanged = !0, this._queueRefresh();
								}))), this._register(this._coreBrowserService.onDprChange((() => this._queueRefresh()))), this._register(this._bufferService.buffers.onBufferActivate((() => {
									this._altBufferIsActive = this._bufferService.buffer === this._bufferService.buffers.alt;
								}))), this._register(this._decorationService.onDecorationRegistered((() => this._queueRefresh()))), this._register(this._decorationService.onDecorationRemoved(((e) => this._removeDecoration(e)))), this._register((0, o.toDisposable)((() => {
									this._container.remove(), this._decorationElements.clear();
								})));
							}
							_queueRefresh() {
								void 0 === this._animationFrame && (this._animationFrame = this._renderService.addRefreshCallback((() => {
									this._doRefreshDecorations(), this._animationFrame = void 0;
								})));
							}
							_doRefreshDecorations() {
								for (const e of this._decorationService.decorations) this._renderDecoration(e);
								this._dimensionsChanged = !1;
							}
							_renderDecoration(e) {
								this._refreshStyle(e), this._dimensionsChanged && this._refreshXPosition(e);
							}
							_createElement(e) {
								const t = this._coreBrowserService.mainDocument.createElement("div");
								t.classList.add("xterm-decoration"), t.classList.toggle("xterm-decoration-top-layer", "top" === e?.options?.layer), t.style.width = `${Math.round((e.options.width || 1) * this._renderService.dimensions.css.cell.width)}px`, t.style.height = (e.options.height || 1) * this._renderService.dimensions.css.cell.height + "px", t.style.top = (e.marker.line - this._bufferService.buffers.active.ydisp) * this._renderService.dimensions.css.cell.height + "px", t.style.lineHeight = `${this._renderService.dimensions.css.cell.height}px`;
								const i = e.options.x ?? 0;
								return i && i > this._bufferService.cols && (t.style.display = "none"), this._refreshXPosition(e, t), t;
							}
							_refreshStyle(e) {
								const t = e.marker.line - this._bufferService.buffers.active.ydisp;
								if (t < 0 || t >= this._bufferService.rows) e.element && (e.element.style.display = "none", e.onRenderEmitter.fire(e.element));
								else {
									let i = this._decorationElements.get(e);
									i || (i = this._createElement(e), e.element = i, this._decorationElements.set(e, i), this._container.appendChild(i), e.onDispose((() => {
										this._decorationElements.delete(e), i.remove();
									}))), i.style.display = this._altBufferIsActive ? "none" : "block", this._altBufferIsActive || (i.style.width = `${Math.round((e.options.width || 1) * this._renderService.dimensions.css.cell.width)}px`, i.style.height = (e.options.height || 1) * this._renderService.dimensions.css.cell.height + "px", i.style.top = t * this._renderService.dimensions.css.cell.height + "px", i.style.lineHeight = `${this._renderService.dimensions.css.cell.height}px`), e.onRenderEmitter.fire(i);
								}
							}
							_refreshXPosition(e, t = e.element) {
								if (!t) return;
								const i = e.options.x ?? 0;
								"right" === (e.options.anchor || "left") ? t.style.right = i ? i * this._renderService.dimensions.css.cell.width + "px" : "" : t.style.left = i ? i * this._renderService.dimensions.css.cell.width + "px" : "";
							}
							_removeDecoration(e) {
								this._decorationElements.get(e)?.remove(), this._decorationElements.delete(e), e.dispose();
							}
						};
						t.BufferDecorationRenderer = l, t.BufferDecorationRenderer = l = s([
							r(1, a.IBufferService),
							r(2, n.ICoreBrowserService),
							r(3, a.IDecorationService),
							r(4, n.IRenderService)
						], l);
					},
					957: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.ColorZoneStore = void 0, t.ColorZoneStore = class {
							constructor() {
								this._zones = [], this._zonePool = [], this._zonePoolIndex = 0, this._linePadding = {
									full: 0,
									left: 0,
									center: 0,
									right: 0
								};
							}
							get zones() {
								return this._zonePool.length = Math.min(this._zonePool.length, this._zones.length), this._zones;
							}
							clear() {
								this._zones.length = 0, this._zonePoolIndex = 0;
							}
							addDecoration(e) {
								if (e.options.overviewRulerOptions) {
									for (const t of this._zones) if (t.color === e.options.overviewRulerOptions.color && t.position === e.options.overviewRulerOptions.position) {
										if (this._lineIntersectsZone(t, e.marker.line)) return;
										if (this._lineAdjacentToZone(t, e.marker.line, e.options.overviewRulerOptions.position)) return void this._addLineToZone(t, e.marker.line);
									}
									if (this._zonePoolIndex < this._zonePool.length) return this._zonePool[this._zonePoolIndex].color = e.options.overviewRulerOptions.color, this._zonePool[this._zonePoolIndex].position = e.options.overviewRulerOptions.position, this._zonePool[this._zonePoolIndex].startBufferLine = e.marker.line, this._zonePool[this._zonePoolIndex].endBufferLine = e.marker.line, void this._zones.push(this._zonePool[this._zonePoolIndex++]);
									this._zones.push({
										color: e.options.overviewRulerOptions.color,
										position: e.options.overviewRulerOptions.position,
										startBufferLine: e.marker.line,
										endBufferLine: e.marker.line
									}), this._zonePool.push(this._zones[this._zones.length - 1]), this._zonePoolIndex++;
								}
							}
							setPadding(e) {
								this._linePadding = e;
							}
							_lineIntersectsZone(e, t) {
								return t >= e.startBufferLine && t <= e.endBufferLine;
							}
							_lineAdjacentToZone(e, t, i) {
								return t >= e.startBufferLine - this._linePadding[i || "full"] && t <= e.endBufferLine + this._linePadding[i || "full"];
							}
							_addLineToZone(e, t) {
								e.startBufferLine = Math.min(e.startBufferLine, t), e.endBufferLine = Math.max(e.endBufferLine, t);
							}
						};
					},
					9925: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.OverviewRulerRenderer = void 0;
						const n = i(957), o = i(7098), a = i(7150), l = i(6501), h = {
							full: 0,
							left: 0,
							center: 0,
							right: 0
						}, c = {
							full: 0,
							left: 0,
							center: 0,
							right: 0
						}, d = {
							full: 0,
							left: 0,
							center: 0,
							right: 0
						};
						let u = class extends a.Disposable {
							get _width() {
								return this._optionsService.options.overviewRuler?.width || 0;
							}
							constructor(e, t, i, s, r, o, l, h) {
								super(), this._viewportElement = e, this._screenElement = t, this._bufferService = i, this._decorationService = s, this._renderService = r, this._optionsService = o, this._themeService = l, this._coreBrowserService = h, this._colorZoneStore = new n.ColorZoneStore(), this._shouldUpdateDimensions = !0, this._shouldUpdateAnchor = !0, this._lastKnownBufferLength = 0, this._canvas = this._coreBrowserService.mainDocument.createElement("canvas"), this._canvas.classList.add("xterm-decoration-overview-ruler"), this._refreshCanvasDimensions(), this._viewportElement.parentElement?.insertBefore(this._canvas, this._viewportElement), this._register((0, a.toDisposable)((() => this._canvas?.remove())));
								const c = this._canvas.getContext("2d");
								if (!c) throw new Error("Ctx cannot be null");
								this._ctx = c, this._register(this._decorationService.onDecorationRegistered((() => this._queueRefresh(void 0, !0)))), this._register(this._decorationService.onDecorationRemoved((() => this._queueRefresh(void 0, !0)))), this._register(this._renderService.onRenderedViewportChange((() => this._queueRefresh()))), this._register(this._bufferService.buffers.onBufferActivate((() => {
									this._canvas.style.display = this._bufferService.buffer === this._bufferService.buffers.alt ? "none" : "block";
								}))), this._register(this._bufferService.onScroll((() => {
									this._lastKnownBufferLength !== this._bufferService.buffers.normal.lines.length && (this._refreshDrawHeightConstants(), this._refreshColorZonePadding());
								}))), this._register(this._renderService.onRender((() => {
									this._containerHeight && this._containerHeight === this._screenElement.clientHeight || (this._queueRefresh(!0), this._containerHeight = this._screenElement.clientHeight);
								}))), this._register(this._coreBrowserService.onDprChange((() => this._queueRefresh(!0)))), this._register(this._optionsService.onSpecificOptionChange("overviewRuler", (() => this._queueRefresh(!0)))), this._register(this._themeService.onChangeColors((() => this._queueRefresh()))), this._queueRefresh(!0);
							}
							_refreshDrawConstants() {
								const e = Math.floor((this._canvas.width - 1) / 3), t = Math.ceil((this._canvas.width - 1) / 3);
								c.full = this._canvas.width, c.left = e, c.center = t, c.right = e, this._refreshDrawHeightConstants(), d.full = 1, d.left = 1, d.center = 1 + c.left, d.right = 1 + c.left + c.center;
							}
							_refreshDrawHeightConstants() {
								h.full = Math.round(2 * this._coreBrowserService.dpr);
								const e = this._canvas.height / this._bufferService.buffer.lines.length, t = Math.round(Math.max(Math.min(e, 12), 6) * this._coreBrowserService.dpr);
								h.left = t, h.center = t, h.right = t;
							}
							_refreshColorZonePadding() {
								this._colorZoneStore.setPadding({
									full: Math.floor(this._bufferService.buffers.active.lines.length / (this._canvas.height - 1) * h.full),
									left: Math.floor(this._bufferService.buffers.active.lines.length / (this._canvas.height - 1) * h.left),
									center: Math.floor(this._bufferService.buffers.active.lines.length / (this._canvas.height - 1) * h.center),
									right: Math.floor(this._bufferService.buffers.active.lines.length / (this._canvas.height - 1) * h.right)
								}), this._lastKnownBufferLength = this._bufferService.buffers.normal.lines.length;
							}
							_refreshCanvasDimensions() {
								this._canvas.style.width = `${this._width}px`, this._canvas.width = Math.round(this._width * this._coreBrowserService.dpr), this._canvas.style.height = `${this._screenElement.clientHeight}px`, this._canvas.height = Math.round(this._screenElement.clientHeight * this._coreBrowserService.dpr), this._refreshDrawConstants(), this._refreshColorZonePadding();
							}
							_refreshDecorations() {
								this._shouldUpdateDimensions && this._refreshCanvasDimensions(), this._ctx.clearRect(0, 0, this._canvas.width, this._canvas.height), this._colorZoneStore.clear();
								for (const e of this._decorationService.decorations) this._colorZoneStore.addDecoration(e);
								this._ctx.lineWidth = 1, this._renderRulerOutline();
								const e = this._colorZoneStore.zones;
								for (const t of e) "full" !== t.position && this._renderColorZone(t);
								for (const t of e) "full" === t.position && this._renderColorZone(t);
								this._shouldUpdateDimensions = !1, this._shouldUpdateAnchor = !1;
							}
							_renderRulerOutline() {
								this._ctx.fillStyle = this._themeService.colors.overviewRulerBorder.css, this._ctx.fillRect(0, 0, 1, this._canvas.height), this._optionsService.rawOptions.overviewRuler.showTopBorder && this._ctx.fillRect(1, 0, this._canvas.width - 1, 1), this._optionsService.rawOptions.overviewRuler.showBottomBorder && this._ctx.fillRect(1, this._canvas.height - 1, this._canvas.width - 1, this._canvas.height);
							}
							_renderColorZone(e) {
								this._ctx.fillStyle = e.color, this._ctx.fillRect(d[e.position || "full"], Math.round((this._canvas.height - 1) * (e.startBufferLine / this._bufferService.buffers.active.lines.length) - h[e.position || "full"] / 2), c[e.position || "full"], Math.round((this._canvas.height - 1) * ((e.endBufferLine - e.startBufferLine) / this._bufferService.buffers.active.lines.length) + h[e.position || "full"]));
							}
							_queueRefresh(e, t) {
								this._shouldUpdateDimensions = e || this._shouldUpdateDimensions, this._shouldUpdateAnchor = t || this._shouldUpdateAnchor, void 0 === this._animationFrame && (this._animationFrame = this._coreBrowserService.window.requestAnimationFrame((() => {
									this._refreshDecorations(), this._animationFrame = void 0;
								})));
							}
						};
						t.OverviewRulerRenderer = u, t.OverviewRulerRenderer = u = s([
							r(2, l.IBufferService),
							r(3, l.IDecorationService),
							r(4, o.IRenderService),
							r(5, l.IOptionsService),
							r(6, o.IThemeService),
							r(7, o.ICoreBrowserService)
						], u);
					},
					3618: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.CompositionHelper = void 0;
						const n = i(7098), o = i(6501), a = i(3534);
						let l = class {
							get isComposing() {
								return this._isComposing;
							}
							constructor(e, t, i, s, r, n) {
								this._textarea = e, this._compositionView = t, this._bufferService = i, this._optionsService = s, this._coreService = r, this._renderService = n, this._isComposing = !1, this._isSendingComposition = !1, this._compositionPosition = {
									start: 0,
									end: 0
								}, this._dataAlreadySent = "";
							}
							compositionstart() {
								this._isComposing = !0, this._compositionPosition.start = this._textarea.value.length, this._compositionView.textContent = "", this._dataAlreadySent = "", this._compositionView.classList.add("active");
							}
							compositionupdate(e) {
								this._compositionView.textContent = e.data, this.updateCompositionElements(), setTimeout((() => {
									this._compositionPosition.end = this._textarea.value.length;
								}), 0);
							}
							compositionend() {
								this._finalizeComposition(!0);
							}
							keydown(e) {
								if (this._isComposing || this._isSendingComposition) {
									if (20 === e.keyCode || 229 === e.keyCode) return !1;
									if (16 === e.keyCode || 17 === e.keyCode || 18 === e.keyCode) return !1;
									this._finalizeComposition(!1);
								}
								return 229 !== e.keyCode || (this._handleAnyTextareaChanges(), !1);
							}
							_finalizeComposition(e) {
								if (this._compositionView.classList.remove("active"), this._isComposing = !1, e) {
									const e = {
										start: this._compositionPosition.start,
										end: this._compositionPosition.end
									};
									this._isSendingComposition = !0, setTimeout((() => {
										if (this._isSendingComposition) {
											let t;
											this._isSendingComposition = !1, e.start += this._dataAlreadySent.length, t = this._isComposing ? this._textarea.value.substring(e.start, this._compositionPosition.start) : this._textarea.value.substring(e.start), t.length > 0 && this._coreService.triggerDataEvent(t, !0);
										}
									}), 0);
								} else {
									this._isSendingComposition = !1;
									const e = this._textarea.value.substring(this._compositionPosition.start, this._compositionPosition.end);
									this._coreService.triggerDataEvent(e, !0);
								}
							}
							_handleAnyTextareaChanges() {
								const e = this._textarea.value;
								setTimeout((() => {
									if (!this._isComposing) {
										const t = this._textarea.value, i = t.replace(e, "");
										this._dataAlreadySent = i, t.length > e.length ? this._coreService.triggerDataEvent(i, !0) : t.length < e.length ? this._coreService.triggerDataEvent(`${a.C0.DEL}`, !0) : t.length === e.length && t !== e && this._coreService.triggerDataEvent(t, !0);
									}
								}), 0);
							}
							updateCompositionElements(e) {
								if (this._isComposing) {
									if (this._bufferService.buffer.isCursorInViewport) {
										const e = Math.min(this._bufferService.buffer.x, this._bufferService.cols - 1), t = this._renderService.dimensions.css.cell.height, i = this._bufferService.buffer.y * this._renderService.dimensions.css.cell.height, s = e * this._renderService.dimensions.css.cell.width;
										this._compositionView.style.left = s + "px", this._compositionView.style.top = i + "px", this._compositionView.style.height = t + "px", this._compositionView.style.lineHeight = t + "px", this._compositionView.style.fontFamily = this._optionsService.rawOptions.fontFamily, this._compositionView.style.fontSize = this._optionsService.rawOptions.fontSize + "px";
										const r = this._compositionView.getBoundingClientRect();
										this._textarea.style.left = s + "px", this._textarea.style.top = i + "px", this._textarea.style.width = Math.max(r.width, 1) + "px", this._textarea.style.height = Math.max(r.height, 1) + "px", this._textarea.style.lineHeight = r.height + "px";
									}
									e || setTimeout((() => this.updateCompositionElements(!0)), 0);
								}
							}
						};
						t.CompositionHelper = l, t.CompositionHelper = l = s([
							r(2, o.IBufferService),
							r(3, o.IOptionsService),
							r(4, o.ICoreService),
							r(5, n.IRenderService)
						], l);
					},
					5251: (e, t) => {
						function i(e, t, i) {
							const s = i.getBoundingClientRect(), r = e.getComputedStyle(i), n = parseInt(r.getPropertyValue("padding-left")), o = parseInt(r.getPropertyValue("padding-top"));
							return [t.clientX - s.left - n, t.clientY - s.top - o];
						}
						Object.defineProperty(t, "__esModule", { value: !0 }), t.getCoordsRelativeToElement = i, t.getCoords = function(e, t, s, r, n, o, a, l, h) {
							if (!o) return;
							const c = i(e, t, s);
							return c ? (c[0] = Math.ceil((c[0] + (h ? a / 2 : 0)) / a), c[1] = Math.ceil(c[1] / l), c[0] = Math.min(Math.max(c[0], 1), r + (h ? 1 : 0)), c[1] = Math.min(Math.max(c[1], 1), n), c) : void 0;
						};
					},
					9686: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.moveToCellSequence = function(e, t, i, s) {
							const o = i.buffer.x, c = i.buffer.y;
							if (!i.buffer.hasScrollback) return function(e, t, i, s, o, c) {
								return 0 === r(t, s, o, c).length ? "" : h(a(e, t, e, t - n(t, o), !1, o).length, l("D", c));
							}(o, c, 0, t, i, s) + r(c, t, i, s) + function(e, t, i, s, o, c) {
								let d;
								d = r(t, s, o, c).length > 0 ? s - n(s, o) : t;
								const u = s, _ = function(e, t, i, s, o, a) {
									let l;
									return l = r(i, s, o, a).length > 0 ? s - n(s, o) : t, e < i && l <= s || e >= i && l < s ? "C" : "D";
								}(e, t, i, s, o, c);
								return h(a(e, d, i, u, "C" === _, o).length, l(_, c));
							}(o, c, e, t, i, s);
							let d;
							if (c === t) return d = o > e ? "D" : "C", h(Math.abs(o - e), l(d, s));
							d = c > t ? "D" : "C";
							const u = Math.abs(c - t);
							return h(function(e, t) {
								return t.cols - e;
							}(c > t ? e : o, i) + (u - 1) * i.cols + 1 + ((c > t ? o : e) - 1), l(d, s));
						};
						const s = i(3534);
						function r(e, t, i, s) {
							const r = e - n(e, i), a = t - n(t, i);
							return h(Math.abs(r - a) - function(e, t, i) {
								let s = 0;
								const r = e - n(e, i), a = t - n(t, i);
								for (let n = 0; n < Math.abs(r - a); n++) {
									const a = "A" === o(e, t) ? -1 : 1;
									i.buffer.lines.get(r + a * n)?.isWrapped && s++;
								}
								return s;
							}(e, t, i), l(o(e, t), s));
						}
						function n(e, t) {
							let i = 0, s = t.buffer.lines.get(e), r = s?.isWrapped;
							for (; r && e >= 0 && e < t.rows;) i++, s = t.buffer.lines.get(--e), r = s?.isWrapped;
							return i;
						}
						function o(e, t) {
							return e > t ? "A" : "B";
						}
						function a(e, t, i, s, r, n) {
							let o = e, a = t, l = "";
							for (; (o !== i || a !== s) && a >= 0 && a < n.buffer.lines.length;) o += r ? 1 : -1, r && o > n.cols - 1 ? (l += n.buffer.translateBufferLineToString(a, !1, e, o), o = 0, e = 0, a++) : !r && o < 0 && (l += n.buffer.translateBufferLineToString(a, !1, 0, e + 1), o = n.cols - 1, e = o, a--);
							return l + n.buffer.translateBufferLineToString(a, !1, e, o);
						}
						function l(e, t) {
							const i = t ? "O" : "[";
							return s.C0.ESC + i + e;
						}
						function h(e, t) {
							e = Math.floor(e);
							let i = "";
							for (let s = 0; s < e; s++) i += t;
							return i;
						}
					},
					3955: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.DomRenderer = void 0;
						const n = i(1433), o = i(2744), a = i(9176), l = i(6181), h = i(2274), c = i(7098), d = i(4103), u = i(7150), _ = i(6501), f = i(802), p = "xterm-dom-renderer-owner-", g = "xterm-rows", m = "xterm-fg-", v = "xterm-bg-", S = "xterm-focus", b = "xterm-selection";
						let C = 1, y = class extends u.Disposable {
							constructor(e, t, i, s, r, a, c, d, _, m, v, S, y, w) {
								super(), this._terminal = e, this._document = t, this._element = i, this._screenElement = s, this._viewportElement = r, this._helperContainer = a, this._linkifier2 = c, this._charSizeService = _, this._optionsService = m, this._bufferService = v, this._coreService = S, this._coreBrowserService = y, this._themeService = w, this._terminalClass = C++, this._rowElements = [], this._selectionRenderModel = (0, h.createSelectionRenderModel)(), this.onRequestRedraw = this._register(new f.Emitter()).event, this._rowContainer = this._document.createElement("div"), this._rowContainer.classList.add(g), this._rowContainer.style.lineHeight = "normal", this._rowContainer.setAttribute("aria-hidden", "true"), this._refreshRowElements(this._bufferService.cols, this._bufferService.rows), this._selectionContainer = this._document.createElement("div"), this._selectionContainer.classList.add(b), this._selectionContainer.setAttribute("aria-hidden", "true"), this.dimensions = (0, l.createRenderDimensions)(), this._updateDimensions(), this._register(this._optionsService.onOptionChange((() => this._handleOptionsChanged()))), this._register(this._themeService.onChangeColors(((e) => this._injectCss(e)))), this._injectCss(this._themeService.colors), this._rowFactory = d.createInstance(n.DomRendererRowFactory, document), this._element.classList.add(p + this._terminalClass), this._screenElement.appendChild(this._rowContainer), this._screenElement.appendChild(this._selectionContainer), this._register(this._linkifier2.onShowLinkUnderline(((e) => this._handleLinkHover(e)))), this._register(this._linkifier2.onHideLinkUnderline(((e) => this._handleLinkLeave(e)))), this._register((0, u.toDisposable)((() => {
									this._element.classList.remove(p + this._terminalClass), this._rowContainer.remove(), this._selectionContainer.remove(), this._widthCache.dispose(), this._themeStyleElement.remove(), this._dimensionsStyleElement.remove();
								}))), this._widthCache = new o.WidthCache(this._document, this._helperContainer), this._widthCache.setFont(this._optionsService.rawOptions.fontFamily, this._optionsService.rawOptions.fontSize, this._optionsService.rawOptions.fontWeight, this._optionsService.rawOptions.fontWeightBold), this._setDefaultSpacing();
							}
							_updateDimensions() {
								const e = this._coreBrowserService.dpr;
								this.dimensions.device.char.width = this._charSizeService.width * e, this.dimensions.device.char.height = Math.ceil(this._charSizeService.height * e), this.dimensions.device.cell.width = this.dimensions.device.char.width + Math.round(this._optionsService.rawOptions.letterSpacing), this.dimensions.device.cell.height = Math.floor(this.dimensions.device.char.height * this._optionsService.rawOptions.lineHeight), this.dimensions.device.char.left = 0, this.dimensions.device.char.top = 0, this.dimensions.device.canvas.width = this.dimensions.device.cell.width * this._bufferService.cols, this.dimensions.device.canvas.height = this.dimensions.device.cell.height * this._bufferService.rows, this.dimensions.css.canvas.width = Math.round(this.dimensions.device.canvas.width / e), this.dimensions.css.canvas.height = Math.round(this.dimensions.device.canvas.height / e), this.dimensions.css.cell.width = this.dimensions.css.canvas.width / this._bufferService.cols, this.dimensions.css.cell.height = this.dimensions.css.canvas.height / this._bufferService.rows;
								for (const e of this._rowElements) e.style.width = `${this.dimensions.css.canvas.width}px`, e.style.height = `${this.dimensions.css.cell.height}px`, e.style.lineHeight = `${this.dimensions.css.cell.height}px`, e.style.overflow = "hidden";
								this._dimensionsStyleElement || (this._dimensionsStyleElement = this._document.createElement("style"), this._screenElement.appendChild(this._dimensionsStyleElement));
								const t = `${this._terminalSelector} .${g} span { display: inline-block; height: 100%; vertical-align: top;}`;
								this._dimensionsStyleElement.textContent = t, this._selectionContainer.style.height = this._viewportElement.style.height, this._screenElement.style.width = `${this.dimensions.css.canvas.width}px`, this._screenElement.style.height = `${this.dimensions.css.canvas.height}px`;
							}
							_injectCss(e) {
								this._themeStyleElement || (this._themeStyleElement = this._document.createElement("style"), this._screenElement.appendChild(this._themeStyleElement));
								let t = `${this._terminalSelector} .${g} { pointer-events: none; color: ${e.foreground.css}; font-family: ${this._optionsService.rawOptions.fontFamily}; font-size: ${this._optionsService.rawOptions.fontSize}px; font-kerning: none; white-space: pre}`;
								t += `${this._terminalSelector} .${g} .xterm-dim { color: ${d.color.multiplyOpacity(e.foreground, .5).css};}`, t += `${this._terminalSelector} span:not(.xterm-bold) { font-weight: ${this._optionsService.rawOptions.fontWeight};}${this._terminalSelector} span.xterm-bold { font-weight: ${this._optionsService.rawOptions.fontWeightBold};}${this._terminalSelector} span.xterm-italic { font-style: italic;}`;
								const i = `blink_underline_${this._terminalClass}`, s = `blink_bar_${this._terminalClass}`, r = `blink_block_${this._terminalClass}`;
								t += `@keyframes ${i} { 50% {  border-bottom-style: hidden; }}`, t += `@keyframes ${s} { 50% {  box-shadow: none; }}`, t += `@keyframes ${r} { 0% {  background-color: ${e.cursor.css};  color: ${e.cursorAccent.css}; } 50% {  background-color: inherit;  color: ${e.cursor.css}; }}`, t += `${this._terminalSelector} .${g}.${S} .xterm-cursor.xterm-cursor-blink.xterm-cursor-underline { animation: ${i} 1s step-end infinite;}${this._terminalSelector} .${g}.${S} .xterm-cursor.xterm-cursor-blink.xterm-cursor-bar { animation: ${s} 1s step-end infinite;}${this._terminalSelector} .${g}.${S} .xterm-cursor.xterm-cursor-blink.xterm-cursor-block { animation: ${r} 1s step-end infinite;}${this._terminalSelector} .${g} .xterm-cursor.xterm-cursor-block { background-color: ${e.cursor.css}; color: ${e.cursorAccent.css};}${this._terminalSelector} .${g} .xterm-cursor.xterm-cursor-block:not(.xterm-cursor-blink) { background-color: ${e.cursor.css} !important; color: ${e.cursorAccent.css} !important;}${this._terminalSelector} .${g} .xterm-cursor.xterm-cursor-outline { outline: 1px solid ${e.cursor.css}; outline-offset: -1px;}${this._terminalSelector} .${g} .xterm-cursor.xterm-cursor-bar { box-shadow: ${this._optionsService.rawOptions.cursorWidth}px 0 0 ${e.cursor.css} inset;}${this._terminalSelector} .${g} .xterm-cursor.xterm-cursor-underline { border-bottom: 1px ${e.cursor.css}; border-bottom-style: solid; height: calc(100% - 1px);}`, t += `${this._terminalSelector} .${b} { position: absolute; top: 0; left: 0; z-index: 1; pointer-events: none;}${this._terminalSelector}.focus .${b} div { position: absolute; background-color: ${e.selectionBackgroundOpaque.css};}${this._terminalSelector} .${b} div { position: absolute; background-color: ${e.selectionInactiveBackgroundOpaque.css};}`;
								for (const [i, s] of e.ansi.entries()) t += `${this._terminalSelector} .${m}${i} { color: ${s.css}; }${this._terminalSelector} .${m}${i}.xterm-dim { color: ${d.color.multiplyOpacity(s, .5).css}; }${this._terminalSelector} .${v}${i} { background-color: ${s.css}; }`;
								t += `${this._terminalSelector} .${m}${a.INVERTED_DEFAULT_COLOR} { color: ${d.color.opaque(e.background).css}; }${this._terminalSelector} .${m}${a.INVERTED_DEFAULT_COLOR}.xterm-dim { color: ${d.color.multiplyOpacity(d.color.opaque(e.background), .5).css}; }${this._terminalSelector} .${v}${a.INVERTED_DEFAULT_COLOR} { background-color: ${e.foreground.css}; }`, this._themeStyleElement.textContent = t;
							}
							_setDefaultSpacing() {
								const e = this.dimensions.css.cell.width - this._widthCache.get("W", !1, !1);
								this._rowContainer.style.letterSpacing = `${e}px`, this._rowFactory.defaultSpacing = e;
							}
							handleDevicePixelRatioChange() {
								this._updateDimensions(), this._widthCache.clear(), this._setDefaultSpacing();
							}
							_refreshRowElements(e, t) {
								for (let e = this._rowElements.length; e <= t; e++) {
									const e = this._document.createElement("div");
									this._rowContainer.appendChild(e), this._rowElements.push(e);
								}
								for (; this._rowElements.length > t;) this._rowContainer.removeChild(this._rowElements.pop());
							}
							handleResize(e, t) {
								this._refreshRowElements(e, t), this._updateDimensions(), this.handleSelectionChanged(this._selectionRenderModel.selectionStart, this._selectionRenderModel.selectionEnd, this._selectionRenderModel.columnSelectMode);
							}
							handleCharSizeChanged() {
								this._updateDimensions(), this._widthCache.clear(), this._setDefaultSpacing();
							}
							handleBlur() {
								this._rowContainer.classList.remove(S), this.renderRows(0, this._bufferService.rows - 1);
							}
							handleFocus() {
								this._rowContainer.classList.add(S), this.renderRows(this._bufferService.buffer.y, this._bufferService.buffer.y);
							}
							handleSelectionChanged(e, t, i) {
								if (this._selectionContainer.replaceChildren(), this._rowFactory.handleSelectionChanged(e, t, i), this.renderRows(0, this._bufferService.rows - 1), !e || !t) return;
								if (this._selectionRenderModel.update(this._terminal, e, t, i), !this._selectionRenderModel.hasSelection) return;
								const s = this._selectionRenderModel.viewportStartRow, r = this._selectionRenderModel.viewportEndRow, n = this._selectionRenderModel.viewportCappedStartRow, o = this._selectionRenderModel.viewportCappedEndRow, a = this._document.createDocumentFragment();
								if (i) {
									const i = e[0] > t[0];
									a.appendChild(this._createSelectionElement(n, i ? t[0] : e[0], i ? e[0] : t[0], o - n + 1));
								} else {
									const i = s === n ? e[0] : 0, l = n === r ? t[0] : this._bufferService.cols;
									a.appendChild(this._createSelectionElement(n, i, l));
									const h = o - n - 1;
									if (a.appendChild(this._createSelectionElement(n + 1, 0, this._bufferService.cols, h)), n !== o) {
										const e = r === o ? t[0] : this._bufferService.cols;
										a.appendChild(this._createSelectionElement(o, 0, e));
									}
								}
								this._selectionContainer.appendChild(a);
							}
							_createSelectionElement(e, t, i, s = 1) {
								const r = this._document.createElement("div"), n = t * this.dimensions.css.cell.width;
								let o = this.dimensions.css.cell.width * (i - t);
								return n + o > this.dimensions.css.canvas.width && (o = this.dimensions.css.canvas.width - n), r.style.height = s * this.dimensions.css.cell.height + "px", r.style.top = e * this.dimensions.css.cell.height + "px", r.style.left = `${n}px`, r.style.width = `${o}px`, r;
							}
							handleCursorMove() {}
							_handleOptionsChanged() {
								this._updateDimensions(), this._injectCss(this._themeService.colors), this._widthCache.setFont(this._optionsService.rawOptions.fontFamily, this._optionsService.rawOptions.fontSize, this._optionsService.rawOptions.fontWeight, this._optionsService.rawOptions.fontWeightBold), this._setDefaultSpacing();
							}
							clear() {
								for (const e of this._rowElements) e.replaceChildren();
							}
							renderRows(e, t) {
								const i = this._bufferService.buffer, s = i.ybase + i.y, r = Math.min(i.x, this._bufferService.cols - 1), n = this._coreService.decPrivateModes.cursorBlink ?? this._optionsService.rawOptions.cursorBlink, o = this._coreService.decPrivateModes.cursorStyle ?? this._optionsService.rawOptions.cursorStyle, a = this._optionsService.rawOptions.cursorInactiveStyle;
								for (let l = e; l <= t; l++) {
									const e = l + i.ydisp, t = this._rowElements[l], h = i.lines.get(e);
									if (!t || !h) break;
									t.replaceChildren(...this._rowFactory.createRow(h, e, e === s, o, a, r, n, this.dimensions.css.cell.width, this._widthCache, -1, -1));
								}
							}
							get _terminalSelector() {
								return `.${p}${this._terminalClass}`;
							}
							_handleLinkHover(e) {
								this._setCellUnderline(e.x1, e.x2, e.y1, e.y2, e.cols, !0);
							}
							_handleLinkLeave(e) {
								this._setCellUnderline(e.x1, e.x2, e.y1, e.y2, e.cols, !1);
							}
							_setCellUnderline(e, t, i, s, r, n) {
								i < 0 && (e = 0), s < 0 && (t = 0);
								const o = this._bufferService.rows - 1;
								i = Math.max(Math.min(i, o), 0), s = Math.max(Math.min(s, o), 0), r = Math.min(r, this._bufferService.cols);
								const a = this._bufferService.buffer, l = a.ybase + a.y, h = Math.min(a.x, r - 1), c = this._optionsService.rawOptions.cursorBlink, d = this._optionsService.rawOptions.cursorStyle, u = this._optionsService.rawOptions.cursorInactiveStyle;
								for (let o = i; o <= s; ++o) {
									const _ = o + a.ydisp, f = this._rowElements[o], p = a.lines.get(_);
									if (!f || !p) break;
									f.replaceChildren(...this._rowFactory.createRow(p, _, _ === l, d, u, h, c, this.dimensions.css.cell.width, this._widthCache, n ? o === i ? e : 0 : -1, n ? (o === s ? t : r) - 1 : -1));
								}
							}
						};
						t.DomRenderer = y, t.DomRenderer = y = s([
							r(7, _.IInstantiationService),
							r(8, c.ICharSizeService),
							r(9, _.IOptionsService),
							r(10, _.IBufferService),
							r(11, _.ICoreService),
							r(12, c.ICoreBrowserService),
							r(13, c.IThemeService)
						], y);
					},
					1433: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.DomRendererRowFactory = void 0;
						const n = i(9176), o = i(8938), a = i(3055), l = i(6501), h = i(4103), c = i(7098), d = i(945), u = i(6181), _ = i(5451);
						let f = class {
							constructor(e, t, i, s, r, n, o) {
								this._document = e, this._characterJoinerService = t, this._optionsService = i, this._coreBrowserService = s, this._coreService = r, this._decorationService = n, this._themeService = o, this._workCell = new a.CellData(), this._columnSelectMode = !1, this.defaultSpacing = 0;
							}
							handleSelectionChanged(e, t, i) {
								this._selectionStart = e, this._selectionEnd = t, this._columnSelectMode = i;
							}
							createRow(e, t, i, s, r, a, l, c, u, f, g) {
								const m = [], v = this._characterJoinerService.getJoinedCharacters(t), S = this._themeService.colors;
								let b, C = e.getNoBgTrimmedLength();
								i && C < a + 1 && (C = a + 1);
								let y = 0, w = "", E = 0, D = 0, L = 0, R = 0, A = !1, T = 0, k = !1, M = 0, O = 0;
								const I = [], P = -1 !== f && -1 !== g;
								for (let x = 0; x < C; x++) {
									e.loadCell(x, this._workCell);
									let C = this._workCell.getWidth();
									if (0 === C) continue;
									let B = !1, N = x >= O, U = x, F = this._workCell;
									if (v.length > 0 && x === v[0][0] && N) {
										const s = v.shift(), r = this._isCellInSelection(s[0], t);
										for (E = s[0] + 1; E < s[1]; E++) N &&= r === this._isCellInSelection(E, t);
										N &&= !i || a < s[0] || a >= s[1], N ? (B = !0, F = new d.JoinedCellData(this._workCell, e.translateToString(!0, s[0], s[1]), s[1] - s[0]), U = s[1] - 1, C = F.getWidth()) : O = s[1];
									}
									const W = this._isCellInSelection(x, t), H = i && x === a, K = P && x >= f && x <= g;
									let z = !1;
									this._decorationService.forEachDecorationAtCell(x, t, void 0, ((e) => {
										z = !0;
									}));
									let j = F.getChars() || o.WHITESPACE_CELL_CHAR;
									if (" " === j && (F.isUnderline() || F.isOverline()) && (j = "\xA0"), M = C * c - u.get(j, F.isBold(), F.isItalic()), b) {
										if (y && (W && k || !W && !k && F.bg === D) && (W && k && S.selectionForeground || F.fg === L) && F.extended.ext === R && K === A && M === T && !H && !B && !z && N) {
											F.isInvisible() ? w += o.WHITESPACE_CELL_CHAR : w += j, y++;
											continue;
										}
										y && (b.textContent = w), b = this._document.createElement("span"), y = 0, w = "";
									} else b = this._document.createElement("span");
									if (D = F.bg, L = F.fg, R = F.extended.ext, A = K, T = M, k = W, B && a >= x && a <= U && (a = x), !this._coreService.isCursorHidden && H && this._coreService.isCursorInitialized) {
										if (I.push("xterm-cursor"), this._coreBrowserService.isFocused) l && I.push("xterm-cursor-blink"), I.push("bar" === s ? "xterm-cursor-bar" : "underline" === s ? "xterm-cursor-underline" : "xterm-cursor-block");
										else if (r) switch (r) {
											case "outline":
												I.push("xterm-cursor-outline");
												break;
											case "block":
												I.push("xterm-cursor-block");
												break;
											case "bar":
												I.push("xterm-cursor-bar");
												break;
											case "underline": I.push("xterm-cursor-underline");
										}
									}
									if (F.isBold() && I.push("xterm-bold"), F.isItalic() && I.push("xterm-italic"), F.isDim() && I.push("xterm-dim"), w = F.isInvisible() ? o.WHITESPACE_CELL_CHAR : F.getChars() || o.WHITESPACE_CELL_CHAR, F.isUnderline() && (I.push(`xterm-underline-${F.extended.underlineStyle}`), " " === w && (w = "\xA0"), !F.isUnderlineColorDefault())) if (F.isUnderlineColorRGB()) b.style.textDecorationColor = `rgb(${_.AttributeData.toColorRGB(F.getUnderlineColor()).join(",")})`;
									else {
										let e = F.getUnderlineColor();
										this._optionsService.rawOptions.drawBoldTextInBrightColors && F.isBold() && e < 8 && (e += 8), b.style.textDecorationColor = S.ansi[e].css;
									}
									F.isOverline() && (I.push("xterm-overline"), " " === w && (w = "\xA0")), F.isStrikethrough() && I.push("xterm-strikethrough"), K && (b.style.textDecoration = "underline");
									let $ = F.getFgColor(), V = F.getFgColorMode(), G = F.getBgColor(), q = F.getBgColorMode();
									const X = !!F.isInverse();
									if (X) {
										const e = $;
										$ = G, G = e;
										const t = V;
										V = q, q = t;
									}
									let Y, Z, J, Q = !1;
									switch (this._decorationService.forEachDecorationAtCell(x, t, void 0, ((e) => {
										"top" !== e.options.layer && Q || (e.backgroundColorRGB && (q = 50331648, G = e.backgroundColorRGB.rgba >> 8 & 16777215, Y = e.backgroundColorRGB), e.foregroundColorRGB && (V = 50331648, $ = e.foregroundColorRGB.rgba >> 8 & 16777215, Z = e.foregroundColorRGB), Q = "top" === e.options.layer);
									})), !Q && W && (Y = this._coreBrowserService.isFocused ? S.selectionBackgroundOpaque : S.selectionInactiveBackgroundOpaque, G = Y.rgba >> 8 & 16777215, q = 50331648, Q = !0, S.selectionForeground && (V = 50331648, $ = S.selectionForeground.rgba >> 8 & 16777215, Z = S.selectionForeground)), Q && I.push("xterm-decoration-top"), q) {
										case 16777216:
										case 33554432:
											J = S.ansi[G], I.push(`xterm-bg-${G}`);
											break;
										case 50331648:
											J = h.channels.toColor(G >> 16, G >> 8 & 255, 255 & G), this._addStyle(b, `background-color:#${p((G >>> 0).toString(16), "0", 6)}`);
											break;
										default: X ? (J = S.foreground, I.push(`xterm-bg-${n.INVERTED_DEFAULT_COLOR}`)) : J = S.background;
									}
									switch (Y || F.isDim() && (Y = h.color.multiplyOpacity(J, .5)), V) {
										case 16777216:
										case 33554432:
											F.isBold() && $ < 8 && this._optionsService.rawOptions.drawBoldTextInBrightColors && ($ += 8), this._applyMinimumContrast(b, J, S.ansi[$], F, Y, void 0) || I.push(`xterm-fg-${$}`);
											break;
										case 50331648:
											const e = h.channels.toColor($ >> 16 & 255, $ >> 8 & 255, 255 & $);
											this._applyMinimumContrast(b, J, e, F, Y, Z) || this._addStyle(b, `color:#${p($.toString(16), "0", 6)}`);
											break;
										default: this._applyMinimumContrast(b, J, S.foreground, F, Y, Z) || X && I.push(`xterm-fg-${n.INVERTED_DEFAULT_COLOR}`);
									}
									I.length && (b.className = I.join(" "), I.length = 0), H || B || z || !N ? b.textContent = w : y++, M !== this.defaultSpacing && (b.style.letterSpacing = `${M}px`), m.push(b), x = U;
								}
								return b && y && (b.textContent = w), m;
							}
							_applyMinimumContrast(e, t, i, s, r, n) {
								if (1 === this._optionsService.rawOptions.minimumContrastRatio || (0, u.treatGlyphAsBackgroundColor)(s.getCode())) return !1;
								const o = this._getContrastCache(s);
								let a;
								if (r || n || (a = o.getColor(t.rgba, i.rgba)), void 0 === a) {
									const e = this._optionsService.rawOptions.minimumContrastRatio / (s.isDim() ? 2 : 1);
									a = h.color.ensureContrastRatio(r || t, n || i, e), o.setColor((r || t).rgba, (n || i).rgba, a ?? null);
								}
								return !!a && (this._addStyle(e, `color:${a.css}`), !0);
							}
							_getContrastCache(e) {
								return e.isDim() ? this._themeService.colors.halfContrastCache : this._themeService.colors.contrastCache;
							}
							_addStyle(e, t) {
								e.setAttribute("style", `${e.getAttribute("style") || ""}${t};`);
							}
							_isCellInSelection(e, t) {
								const i = this._selectionStart, s = this._selectionEnd;
								return !(!i || !s) && (this._columnSelectMode ? i[0] <= s[0] ? e >= i[0] && t >= i[1] && e < s[0] && t <= s[1] : e < i[0] && t >= i[1] && e >= s[0] && t <= s[1] : t > i[1] && t < s[1] || i[1] === s[1] && t === i[1] && e >= i[0] && e < s[0] || i[1] < s[1] && t === s[1] && e < s[0] || i[1] < s[1] && t === i[1] && e >= i[0]);
							}
						};
						function p(e, t, i) {
							for (; e.length < i;) e = t + e;
							return e;
						}
						t.DomRendererRowFactory = f, t.DomRendererRowFactory = f = s([
							r(1, c.ICharacterJoinerService),
							r(2, l.IOptionsService),
							r(3, c.ICoreBrowserService),
							r(4, l.ICoreService),
							r(5, l.IDecorationService),
							r(6, c.IThemeService)
						], f);
					},
					2744: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.WidthCache = void 0, t.WidthCache = class {
							constructor(e, t) {
								this._flat = /* @__PURE__ */ new Float32Array(256), this._font = "", this._fontSize = 0, this._weight = "normal", this._weightBold = "bold", this._measureElements = [], this._container = e.createElement("div"), this._container.classList.add("xterm-width-cache-measure-container"), this._container.setAttribute("aria-hidden", "true"), this._container.style.whiteSpace = "pre", this._container.style.fontKerning = "none";
								const i = e.createElement("span");
								i.classList.add("xterm-char-measure-element");
								const s = e.createElement("span");
								s.classList.add("xterm-char-measure-element"), s.style.fontWeight = "bold";
								const r = e.createElement("span");
								r.classList.add("xterm-char-measure-element"), r.style.fontStyle = "italic";
								const n = e.createElement("span");
								n.classList.add("xterm-char-measure-element"), n.style.fontWeight = "bold", n.style.fontStyle = "italic", this._measureElements = [
									i,
									s,
									r,
									n
								], this._container.appendChild(i), this._container.appendChild(s), this._container.appendChild(r), this._container.appendChild(n), t.appendChild(this._container), this.clear();
							}
							dispose() {
								this._container.remove(), this._measureElements.length = 0, this._holey = void 0;
							}
							clear() {
								this._flat.fill(-9999), this._holey = /* @__PURE__ */ new Map();
							}
							setFont(e, t, i, s) {
								e === this._font && t === this._fontSize && i === this._weight && s === this._weightBold || (this._font = e, this._fontSize = t, this._weight = i, this._weightBold = s, this._container.style.fontFamily = this._font, this._container.style.fontSize = `${this._fontSize}px`, this._measureElements[0].style.fontWeight = `${i}`, this._measureElements[1].style.fontWeight = `${s}`, this._measureElements[2].style.fontWeight = `${i}`, this._measureElements[3].style.fontWeight = `${s}`, this.clear());
							}
							get(e, t, i) {
								let s = 0;
								if (!t && !i && 1 === e.length && (s = e.charCodeAt(0)) < 256) {
									if (-9999 !== this._flat[s]) return this._flat[s];
									const t = this._measure(e, 0);
									return t > 0 && (this._flat[s] = t), t;
								}
								let r = e;
								t && (r += "B"), i && (r += "I");
								let n = this._holey.get(r);
								if (void 0 === n) {
									let s = 0;
									t && (s |= 1), i && (s |= 2), n = this._measure(e, s), n > 0 && this._holey.set(r, n);
								}
								return n;
							}
							_measure(e, t) {
								const i = this._measureElements[t];
								return i.textContent = e.repeat(32), i.offsetWidth / 32;
							}
						};
					},
					9176: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.INVERTED_DEFAULT_COLOR = void 0, t.INVERTED_DEFAULT_COLOR = 257;
					},
					6181: (e, t) => {
						function i(e) {
							return 57508 <= e && e <= 57558;
						}
						function s(e) {
							return e >= 128512 && e <= 128591 || e >= 127744 && e <= 128511 || e >= 128640 && e <= 128767 || e >= 9728 && e <= 9983 || e >= 9984 && e <= 10175 || e >= 65024 && e <= 65039 || e >= 129280 && e <= 129535 || e >= 127462 && e <= 127487;
						}
						Object.defineProperty(t, "__esModule", { value: !0 }), t.throwIfFalsy = function(e) {
							if (!e) throw new Error("value must not be falsy");
							return e;
						}, t.isPowerlineGlyph = i, t.isRestrictedPowerlineGlyph = function(e) {
							return 57520 <= e && e <= 57527;
						}, t.isEmoji = s, t.allowRescaling = function(e, t, r, n) {
							return 1 === t && r > Math.ceil(1.5 * n) && void 0 !== e && e > 255 && !s(e) && !i(e) && !function(e) {
								return 57344 <= e && e <= 63743;
							}(e);
						}, t.treatGlyphAsBackgroundColor = function(e) {
							return i(e) || function(e) {
								return 9472 <= e && e <= 9631;
							}(e);
						}, t.createRenderDimensions = function() {
							return {
								css: {
									canvas: {
										width: 0,
										height: 0
									},
									cell: {
										width: 0,
										height: 0
									}
								},
								device: {
									canvas: {
										width: 0,
										height: 0
									},
									cell: {
										width: 0,
										height: 0
									},
									char: {
										width: 0,
										height: 0,
										left: 0,
										top: 0
									}
								}
							};
						}, t.computeNextVariantOffset = function(e, t, i = 0) {
							return (e - (2 * Math.round(t) - i)) % (2 * Math.round(t));
						};
					},
					2274: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.createSelectionRenderModel = function() {
							return new i();
						};
						class i {
							constructor() {
								this.clear();
							}
							clear() {
								this.hasSelection = !1, this.columnSelectMode = !1, this.viewportStartRow = 0, this.viewportEndRow = 0, this.viewportCappedStartRow = 0, this.viewportCappedEndRow = 0, this.startCol = 0, this.endCol = 0, this.selectionStart = void 0, this.selectionEnd = void 0;
							}
							update(e, t, i, s = !1) {
								if (this.selectionStart = t, this.selectionEnd = i, !t || !i || t[0] === i[0] && t[1] === i[1]) return void this.clear();
								const r = e.buffers.active.ydisp, n = t[1] - r, o = i[1] - r, a = Math.max(n, 0), l = Math.min(o, e.rows - 1);
								a >= e.rows || l < 0 ? this.clear() : (this.hasSelection = !0, this.columnSelectMode = s, this.viewportStartRow = n, this.viewportEndRow = o, this.viewportCappedStartRow = a, this.viewportCappedEndRow = l, this.startCol = t[0], this.endCol = i[0]);
							}
							isCellSelected(e, t, i) {
								return !!this.hasSelection && (i -= e.buffer.active.viewportY, this.columnSelectMode ? this.startCol <= this.endCol ? t >= this.startCol && i >= this.viewportCappedStartRow && t < this.endCol && i <= this.viewportCappedEndRow : t < this.startCol && i >= this.viewportCappedStartRow && t >= this.endCol && i <= this.viewportCappedEndRow : i > this.viewportStartRow && i < this.viewportEndRow || this.viewportStartRow === this.viewportEndRow && i === this.viewportStartRow && t >= this.startCol && t < this.endCol || this.viewportStartRow < this.viewportEndRow && i === this.viewportEndRow && t < this.endCol || this.viewportStartRow < this.viewportEndRow && i === this.viewportStartRow && t >= this.startCol);
							}
						}
					},
					5959: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.SelectionModel = void 0, t.SelectionModel = class {
							constructor(e) {
								this._bufferService = e, this.isSelectAllActive = !1, this.selectionStartLength = 0;
							}
							clearSelection() {
								this.selectionStart = void 0, this.selectionEnd = void 0, this.isSelectAllActive = !1, this.selectionStartLength = 0;
							}
							get finalSelectionStart() {
								return this.isSelectAllActive ? [0, 0] : this.selectionEnd && this.selectionStart && this.areSelectionValuesReversed() ? this.selectionEnd : this.selectionStart;
							}
							get finalSelectionEnd() {
								if (this.isSelectAllActive) return [this._bufferService.cols, this._bufferService.buffer.ybase + this._bufferService.rows - 1];
								if (this.selectionStart) {
									if (!this.selectionEnd || this.areSelectionValuesReversed()) {
										const e = this.selectionStart[0] + this.selectionStartLength;
										return e > this._bufferService.cols ? e % this._bufferService.cols == 0 ? [this._bufferService.cols, this.selectionStart[1] + Math.floor(e / this._bufferService.cols) - 1] : [e % this._bufferService.cols, this.selectionStart[1] + Math.floor(e / this._bufferService.cols)] : [e, this.selectionStart[1]];
									}
									if (this.selectionStartLength && this.selectionEnd[1] === this.selectionStart[1]) {
										const e = this.selectionStart[0] + this.selectionStartLength;
										return e > this._bufferService.cols ? [e % this._bufferService.cols, this.selectionStart[1] + Math.floor(e / this._bufferService.cols)] : [Math.max(e, this.selectionEnd[0]), this.selectionEnd[1]];
									}
									return this.selectionEnd;
								}
							}
							areSelectionValuesReversed() {
								const e = this.selectionStart, t = this.selectionEnd;
								return !(!e || !t) && (e[1] > t[1] || e[1] === t[1] && e[0] > t[0]);
							}
							handleTrim(e) {
								return this.selectionStart && (this.selectionStart[1] -= e), this.selectionEnd && (this.selectionEnd[1] -= e), this.selectionEnd && this.selectionEnd[1] < 0 ? (this.clearSelection(), !0) : (this.selectionStart && this.selectionStart[1] < 0 && (this.selectionStart[1] = 0), !1);
							}
						};
					},
					4792: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.CharSizeService = void 0;
						const n = i(6501), o = i(7150), a = i(802);
						let l = class extends o.Disposable {
							get hasValidSize() {
								return this.width > 0 && this.height > 0;
							}
							constructor(e, t, i) {
								super(), this._optionsService = i, this.width = 0, this.height = 0, this._onCharSizeChange = this._register(new a.Emitter()), this.onCharSizeChange = this._onCharSizeChange.event;
								try {
									this._measureStrategy = this._register(new d(this._optionsService));
								} catch {
									this._measureStrategy = this._register(new c(e, t, this._optionsService));
								}
								this._register(this._optionsService.onMultipleOptionChange(["fontFamily", "fontSize"], (() => this.measure())));
							}
							measure() {
								const e = this._measureStrategy.measure();
								e.width === this.width && e.height === this.height || (this.width = e.width, this.height = e.height, this._onCharSizeChange.fire());
							}
						};
						t.CharSizeService = l, t.CharSizeService = l = s([r(2, n.IOptionsService)], l);
						class h extends o.Disposable {
							constructor() {
								super(...arguments), this._result = {
									width: 0,
									height: 0
								};
							}
							_validateAndSet(e, t) {
								void 0 !== e && e > 0 && void 0 !== t && t > 0 && (this._result.width = e, this._result.height = t);
							}
						}
						class c extends h {
							constructor(e, t, i) {
								super(), this._document = e, this._parentElement = t, this._optionsService = i, this._measureElement = this._document.createElement("span"), this._measureElement.classList.add("xterm-char-measure-element"), this._measureElement.textContent = "W".repeat(32), this._measureElement.setAttribute("aria-hidden", "true"), this._measureElement.style.whiteSpace = "pre", this._measureElement.style.fontKerning = "none", this._parentElement.appendChild(this._measureElement);
							}
							measure() {
								return this._measureElement.style.fontFamily = this._optionsService.rawOptions.fontFamily, this._measureElement.style.fontSize = `${this._optionsService.rawOptions.fontSize}px`, this._validateAndSet(Number(this._measureElement.offsetWidth) / 32, Number(this._measureElement.offsetHeight)), this._result;
							}
						}
						class d extends h {
							constructor(e) {
								super(), this._optionsService = e, this._canvas = new OffscreenCanvas(100, 100), this._ctx = this._canvas.getContext("2d");
								const t = this._ctx.measureText("W");
								if (!("width" in t && "fontBoundingBoxAscent" in t && "fontBoundingBoxDescent" in t)) throw new Error("Required font metrics not supported");
							}
							measure() {
								this._ctx.font = `${this._optionsService.rawOptions.fontSize}px ${this._optionsService.rawOptions.fontFamily}`;
								const e = this._ctx.measureText("W");
								return this._validateAndSet(e.width, e.fontBoundingBoxAscent + e.fontBoundingBoxDescent), this._result;
							}
						}
					},
					945: function(e, t, i) {
						var s, r = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, n = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.CharacterJoinerService = t.JoinedCellData = void 0;
						const o = i(5451), a = i(8938), l = i(3055), h = i(6501);
						class c extends o.AttributeData {
							constructor(e, t, i) {
								super(), this.content = 0, this.combinedData = "", this.fg = e.fg, this.bg = e.bg, this.combinedData = t, this._width = i;
							}
							isCombined() {
								return 2097152;
							}
							getWidth() {
								return this._width;
							}
							getChars() {
								return this.combinedData;
							}
							getCode() {
								return 2097151;
							}
							setFromCharData(e) {
								throw new Error("not implemented");
							}
							getAsCharData() {
								return [
									this.fg,
									this.getChars(),
									this.getWidth(),
									this.getCode()
								];
							}
						}
						t.JoinedCellData = c;
						let d = s = class {
							constructor(e) {
								this._bufferService = e, this._characterJoiners = [], this._nextCharacterJoinerId = 0, this._workCell = new l.CellData();
							}
							register(e) {
								const t = {
									id: this._nextCharacterJoinerId++,
									handler: e
								};
								return this._characterJoiners.push(t), t.id;
							}
							deregister(e) {
								for (let t = 0; t < this._characterJoiners.length; t++) if (this._characterJoiners[t].id === e) return this._characterJoiners.splice(t, 1), !0;
								return !1;
							}
							getJoinedCharacters(e) {
								if (0 === this._characterJoiners.length) return [];
								const t = this._bufferService.buffer.lines.get(e);
								if (!t || 0 === t.length) return [];
								const i = [], s = t.translateToString(!0);
								let r = 0, n = 0, o = 0, l = t.getFg(0), h = t.getBg(0);
								for (let e = 0; e < t.getTrimmedLength(); e++) if (t.loadCell(e, this._workCell), 0 !== this._workCell.getWidth()) {
									if (this._workCell.fg !== l || this._workCell.bg !== h) {
										if (e - r > 1) {
											const e = this._getJoinedRanges(s, o, n, t, r);
											for (let t = 0; t < e.length; t++) i.push(e[t]);
										}
										r = e, o = n, l = this._workCell.fg, h = this._workCell.bg;
									}
									n += this._workCell.getChars().length || a.WHITESPACE_CELL_CHAR.length;
								}
								if (this._bufferService.cols - r > 1) {
									const e = this._getJoinedRanges(s, o, n, t, r);
									for (let t = 0; t < e.length; t++) i.push(e[t]);
								}
								return i;
							}
							_getJoinedRanges(e, t, i, r, n) {
								const o = e.substring(t, i);
								let a = [];
								try {
									a = this._characterJoiners[0].handler(o);
								} catch (e) {
									console.error(e);
								}
								for (let e = 1; e < this._characterJoiners.length; e++) try {
									const t = this._characterJoiners[e].handler(o);
									for (let e = 0; e < t.length; e++) s._mergeRanges(a, t[e]);
								} catch (e) {
									console.error(e);
								}
								return this._stringRangesToCellRanges(a, r, n), a;
							}
							_stringRangesToCellRanges(e, t, i) {
								let s = 0, r = !1, n = 0, o = e[s];
								if (o) {
									for (let l = i; l < this._bufferService.cols; l++) {
										const i = t.getWidth(l), h = t.getString(l).length || a.WHITESPACE_CELL_CHAR.length;
										if (0 !== i) {
											if (!r && o[0] <= n && (o[0] = l, r = !0), o[1] <= n) {
												if (o[1] = l, o = e[++s], !o) break;
												o[0] <= n ? (o[0] = l, r = !0) : r = !1;
											}
											n += h;
										}
									}
									o && (o[1] = this._bufferService.cols);
								}
							}
							static _mergeRanges(e, t) {
								let i = !1;
								for (let s = 0; s < e.length; s++) {
									const r = e[s];
									if (i) {
										if (t[1] <= r[0]) return e[s - 1][1] = t[1], e;
										if (t[1] <= r[1]) return e[s - 1][1] = Math.max(t[1], r[1]), e.splice(s, 1), e;
										e.splice(s, 1), s--;
									} else {
										if (t[1] <= r[0]) return e.splice(s, 0, t), e;
										if (t[1] <= r[1]) return r[0] = Math.min(t[0], r[0]), e;
										t[0] < r[1] && (r[0] = Math.min(t[0], r[0]), i = !0);
									}
								}
								return i ? e[e.length - 1][1] = t[1] : e.push(t), e;
							}
						};
						t.CharacterJoinerService = d, t.CharacterJoinerService = d = s = r([n(0, h.IBufferService)], d);
					},
					9574: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.CoreBrowserService = void 0;
						const s = i(802), r = i(7093), n = i(7150);
						class o extends n.Disposable {
							constructor(e, t, i) {
								super(), this._textarea = e, this._window = t, this.mainDocument = i, this._isFocused = !1, this._cachedIsFocused = void 0, this._screenDprMonitor = this._register(new a(this._window)), this._onDprChange = this._register(new s.Emitter()), this.onDprChange = this._onDprChange.event, this._onWindowChange = this._register(new s.Emitter()), this.onWindowChange = this._onWindowChange.event, this._register(this.onWindowChange(((e) => this._screenDprMonitor.setWindow(e)))), this._register(s.Event.forward(this._screenDprMonitor.onDprChange, this._onDprChange)), this._register((0, r.addDisposableListener)(this._textarea, "focus", (() => this._isFocused = !0))), this._register((0, r.addDisposableListener)(this._textarea, "blur", (() => this._isFocused = !1)));
							}
							get window() {
								return this._window;
							}
							set window(e) {
								this._window !== e && (this._window = e, this._onWindowChange.fire(this._window));
							}
							get dpr() {
								return this.window.devicePixelRatio;
							}
							get isFocused() {
								return void 0 === this._cachedIsFocused && (this._cachedIsFocused = this._isFocused && this._textarea.ownerDocument.hasFocus(), queueMicrotask((() => this._cachedIsFocused = void 0))), this._cachedIsFocused;
							}
						}
						t.CoreBrowserService = o;
						class a extends n.Disposable {
							constructor(e) {
								super(), this._parentWindow = e, this._windowResizeListener = this._register(new n.MutableDisposable()), this._onDprChange = this._register(new s.Emitter()), this.onDprChange = this._onDprChange.event, this._outerListener = () => this._setDprAndFireIfDiffers(), this._currentDevicePixelRatio = this._parentWindow.devicePixelRatio, this._updateDpr(), this._setWindowResizeListener(), this._register((0, n.toDisposable)((() => this.clearListener())));
							}
							setWindow(e) {
								this._parentWindow = e, this._setWindowResizeListener(), this._setDprAndFireIfDiffers();
							}
							_setWindowResizeListener() {
								this._windowResizeListener.value = (0, r.addDisposableListener)(this._parentWindow, "resize", (() => this._setDprAndFireIfDiffers()));
							}
							_setDprAndFireIfDiffers() {
								this._parentWindow.devicePixelRatio !== this._currentDevicePixelRatio && this._onDprChange.fire(this._parentWindow.devicePixelRatio), this._updateDpr();
							}
							_updateDpr() {
								this._outerListener && (this._resolutionMediaMatchList?.removeListener(this._outerListener), this._currentDevicePixelRatio = this._parentWindow.devicePixelRatio, this._resolutionMediaMatchList = this._parentWindow.matchMedia(`screen and (resolution: ${this._parentWindow.devicePixelRatio}dppx)`), this._resolutionMediaMatchList.addListener(this._outerListener));
							}
							clearListener() {
								this._resolutionMediaMatchList && this._outerListener && (this._resolutionMediaMatchList.removeListener(this._outerListener), this._resolutionMediaMatchList = void 0, this._outerListener = void 0);
							}
						}
					},
					9820: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.LinkProviderService = void 0;
						const s = i(7150);
						class r extends s.Disposable {
							constructor() {
								super(), this.linkProviders = [], this._register((0, s.toDisposable)((() => this.linkProviders.length = 0)));
							}
							registerLinkProvider(e) {
								return this.linkProviders.push(e), { dispose: () => {
									const t = this.linkProviders.indexOf(e);
									-1 !== t && this.linkProviders.splice(t, 1);
								} };
							}
						}
						t.LinkProviderService = r;
					},
					9784: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.MouseService = void 0;
						const n = i(7098), o = i(5251);
						let a = class {
							constructor(e, t) {
								this._renderService = e, this._charSizeService = t;
							}
							getCoords(e, t, i, s, r) {
								return (0, o.getCoords)(window, e, t, i, s, this._charSizeService.hasValidSize, this._renderService.dimensions.css.cell.width, this._renderService.dimensions.css.cell.height, r);
							}
							getMouseReportCoords(e, t) {
								const i = (0, o.getCoordsRelativeToElement)(window, e, t);
								if (this._charSizeService.hasValidSize) return i[0] = Math.min(Math.max(i[0], 0), this._renderService.dimensions.css.canvas.width - 1), i[1] = Math.min(Math.max(i[1], 0), this._renderService.dimensions.css.canvas.height - 1), {
									col: Math.floor(i[0] / this._renderService.dimensions.css.cell.width),
									row: Math.floor(i[1] / this._renderService.dimensions.css.cell.height),
									x: Math.floor(i[0]),
									y: Math.floor(i[1])
								};
							}
						};
						t.MouseService = a, t.MouseService = a = s([r(0, n.IRenderService), r(1, n.ICharSizeService)], a);
					},
					5783: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.RenderService = void 0;
						const n = i(4852), o = i(7098), a = i(7150), l = i(6168), h = i(6501), c = i(802);
						let d = class extends a.Disposable {
							get dimensions() {
								return this._renderer.value.dimensions;
							}
							constructor(e, t, i, s, r, o, h, d, _) {
								super(), this._rowCount = e, this._optionsService = i, this._charSizeService = s, this._coreService = r, this._coreBrowserService = d, this._renderer = this._register(new a.MutableDisposable()), this._pausedResizeTask = new l.DebouncedIdleTask(), this._observerDisposable = this._register(new a.MutableDisposable()), this._isPaused = !1, this._needsFullRefresh = !1, this._isNextRenderRedrawOnly = !0, this._needsSelectionRefresh = !1, this._canvasWidth = 0, this._canvasHeight = 0, this._selectionState = {
									start: void 0,
									end: void 0,
									columnSelectMode: !1
								}, this._onDimensionsChange = this._register(new c.Emitter()), this.onDimensionsChange = this._onDimensionsChange.event, this._onRenderedViewportChange = this._register(new c.Emitter()), this.onRenderedViewportChange = this._onRenderedViewportChange.event, this._onRender = this._register(new c.Emitter()), this.onRender = this._onRender.event, this._onRefreshRequest = this._register(new c.Emitter()), this.onRefreshRequest = this._onRefreshRequest.event, this._renderDebouncer = new n.RenderDebouncer(((e, t) => this._renderRows(e, t)), this._coreBrowserService), this._register(this._renderDebouncer), this._syncOutputHandler = new u(this._coreBrowserService, this._coreService, (() => this._fullRefresh())), this._register((0, a.toDisposable)((() => this._syncOutputHandler.dispose()))), this._register(this._coreBrowserService.onDprChange((() => this.handleDevicePixelRatioChange()))), this._register(h.onResize((() => this._fullRefresh()))), this._register(h.buffers.onBufferActivate((() => this._renderer.value?.clear()))), this._register(this._optionsService.onOptionChange((() => this._handleOptionsChanged()))), this._register(this._charSizeService.onCharSizeChange((() => this.handleCharSizeChanged()))), this._register(o.onDecorationRegistered((() => this._fullRefresh()))), this._register(o.onDecorationRemoved((() => this._fullRefresh()))), this._register(this._optionsService.onMultipleOptionChange([
									"customGlyphs",
									"drawBoldTextInBrightColors",
									"letterSpacing",
									"lineHeight",
									"fontFamily",
									"fontSize",
									"fontWeight",
									"fontWeightBold",
									"minimumContrastRatio",
									"rescaleOverlappingGlyphs"
								], (() => {
									this.clear(), this.handleResize(h.cols, h.rows), this._fullRefresh();
								}))), this._register(this._optionsService.onMultipleOptionChange(["cursorBlink", "cursorStyle"], (() => this.refreshRows(h.buffer.y, h.buffer.y, !0)))), this._register(_.onChangeColors((() => this._fullRefresh()))), this._registerIntersectionObserver(this._coreBrowserService.window, t), this._register(this._coreBrowserService.onWindowChange(((e) => this._registerIntersectionObserver(e, t))));
							}
							_registerIntersectionObserver(e, t) {
								if ("IntersectionObserver" in e) {
									const i = new e.IntersectionObserver(((e) => this._handleIntersectionChange(e[e.length - 1])), { threshold: 0 });
									i.observe(t), this._observerDisposable.value = (0, a.toDisposable)((() => i.disconnect()));
								}
							}
							_handleIntersectionChange(e) {
								this._isPaused = void 0 === e.isIntersecting ? 0 === e.intersectionRatio : !e.isIntersecting, this._isPaused || this._charSizeService.hasValidSize || this._charSizeService.measure(), !this._isPaused && this._needsFullRefresh && (this._pausedResizeTask.flush(), this.refreshRows(0, this._rowCount - 1), this._needsFullRefresh = !1);
							}
							refreshRows(e, t, i = !1) {
								if (this._isPaused) return void (this._needsFullRefresh = !0);
								if (this._coreService.decPrivateModes.synchronizedOutput) return void this._syncOutputHandler.bufferRows(e, t);
								const s = this._syncOutputHandler.flush();
								s && (e = Math.min(e, s.start), t = Math.max(t, s.end)), i || (this._isNextRenderRedrawOnly = !1), this._renderDebouncer.refresh(e, t, this._rowCount);
							}
							_renderRows(e, t) {
								this._renderer.value && (this._coreService.decPrivateModes.synchronizedOutput ? this._syncOutputHandler.bufferRows(e, t) : (e = Math.min(e, this._rowCount - 1), t = Math.min(t, this._rowCount - 1), this._renderer.value.renderRows(e, t), this._needsSelectionRefresh && (this._renderer.value.handleSelectionChanged(this._selectionState.start, this._selectionState.end, this._selectionState.columnSelectMode), this._needsSelectionRefresh = !1), this._isNextRenderRedrawOnly || this._onRenderedViewportChange.fire({
									start: e,
									end: t
								}), this._onRender.fire({
									start: e,
									end: t
								}), this._isNextRenderRedrawOnly = !0));
							}
							resize(e, t) {
								this._rowCount = t, this._fireOnCanvasResize();
							}
							_handleOptionsChanged() {
								this._renderer.value && (this.refreshRows(0, this._rowCount - 1), this._fireOnCanvasResize());
							}
							_fireOnCanvasResize() {
								this._renderer.value && (this._renderer.value.dimensions.css.canvas.width === this._canvasWidth && this._renderer.value.dimensions.css.canvas.height === this._canvasHeight || this._onDimensionsChange.fire(this._renderer.value.dimensions));
							}
							hasRenderer() {
								return !!this._renderer.value;
							}
							setRenderer(e) {
								this._renderer.value = e, this._renderer.value && (this._renderer.value.onRequestRedraw(((e) => this.refreshRows(e.start, e.end, !0))), this._needsSelectionRefresh = !0, this._fullRefresh());
							}
							addRefreshCallback(e) {
								return this._renderDebouncer.addRefreshCallback(e);
							}
							_fullRefresh() {
								this._isPaused ? this._needsFullRefresh = !0 : this.refreshRows(0, this._rowCount - 1);
							}
							clearTextureAtlas() {
								this._renderer.value && (this._renderer.value.clearTextureAtlas?.(), this._fullRefresh());
							}
							handleDevicePixelRatioChange() {
								this._charSizeService.measure(), this._renderer.value && (this._renderer.value.handleDevicePixelRatioChange(), this.refreshRows(0, this._rowCount - 1));
							}
							handleResize(e, t) {
								this._renderer.value && (this._isPaused ? this._pausedResizeTask.set((() => this._renderer.value?.handleResize(e, t))) : this._renderer.value.handleResize(e, t), this._fullRefresh());
							}
							handleCharSizeChanged() {
								this._renderer.value?.handleCharSizeChanged();
							}
							handleBlur() {
								this._renderer.value?.handleBlur();
							}
							handleFocus() {
								this._renderer.value?.handleFocus();
							}
							handleSelectionChanged(e, t, i) {
								this._selectionState.start = e, this._selectionState.end = t, this._selectionState.columnSelectMode = i, this._renderer.value?.handleSelectionChanged(e, t, i);
							}
							handleCursorMove() {
								this._renderer.value?.handleCursorMove();
							}
							clear() {
								this._renderer.value?.clear();
							}
						};
						t.RenderService = d, t.RenderService = d = s([
							r(2, h.IOptionsService),
							r(3, o.ICharSizeService),
							r(4, h.ICoreService),
							r(5, h.IDecorationService),
							r(6, h.IBufferService),
							r(7, o.ICoreBrowserService),
							r(8, o.IThemeService)
						], d);
						class u {
							constructor(e, t, i) {
								this._coreBrowserService = e, this._coreService = t, this._onTimeout = i, this._start = 0, this._end = 0, this._isBuffering = !1;
							}
							bufferRows(e, t) {
								this._isBuffering ? (this._start = Math.min(this._start, e), this._end = Math.max(this._end, t)) : (this._start = e, this._end = t, this._isBuffering = !0), void 0 === this._timeout && (this._timeout = this._coreBrowserService.window.setTimeout((() => {
									this._timeout = void 0, this._coreService.decPrivateModes.synchronizedOutput = !1, this._onTimeout();
								}), 1e3));
							}
							flush() {
								if (void 0 !== this._timeout && (this._coreBrowserService.window.clearTimeout(this._timeout), this._timeout = void 0), !this._isBuffering) return;
								const e = {
									start: this._start,
									end: this._end
								};
								return this._isBuffering = !1, e;
							}
							dispose() {
								void 0 !== this._timeout && (this._coreBrowserService.window.clearTimeout(this._timeout), this._timeout = void 0);
							}
						}
					},
					2079: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.SelectionService = void 0;
						const n = i(5251), o = i(9686), a = i(5959), l = i(7098), h = i(7150), c = i(701), d = i(9384), u = i(3055), _ = i(6501), f = i(802), g = new RegExp(String.fromCharCode(160), "g");
						let m = class extends h.Disposable {
							constructor(e, t, i, s, r, n, o, l, c) {
								super(), this._element = e, this._screenElement = t, this._linkifier = i, this._bufferService = s, this._coreService = r, this._mouseService = n, this._optionsService = o, this._renderService = l, this._coreBrowserService = c, this._dragScrollAmount = 0, this._enabled = !0, this._workCell = new u.CellData(), this._mouseDownTimeStamp = 0, this._oldHasSelection = !1, this._oldSelectionStart = void 0, this._oldSelectionEnd = void 0, this._onLinuxMouseSelection = this._register(new f.Emitter()), this.onLinuxMouseSelection = this._onLinuxMouseSelection.event, this._onRedrawRequest = this._register(new f.Emitter()), this.onRequestRedraw = this._onRedrawRequest.event, this._onSelectionChange = this._register(new f.Emitter()), this.onSelectionChange = this._onSelectionChange.event, this._onRequestScrollLines = this._register(new f.Emitter()), this.onRequestScrollLines = this._onRequestScrollLines.event, this._mouseMoveListener = (e) => this._handleMouseMove(e), this._mouseUpListener = (e) => this._handleMouseUp(e), this._coreService.onUserInput((() => {
									this.hasSelection && this.clearSelection();
								})), this._trimListener = this._bufferService.buffer.lines.onTrim(((e) => this._handleTrim(e))), this._register(this._bufferService.buffers.onBufferActivate(((e) => this._handleBufferActivate(e)))), this.enable(), this._model = new a.SelectionModel(this._bufferService), this._activeSelectionMode = 0, this._register((0, h.toDisposable)((() => {
									this._removeMouseDownListeners();
								}))), this._register(this._bufferService.onResize(((e) => {
									e.rowsChanged && this.clearSelection();
								})));
							}
							reset() {
								this.clearSelection();
							}
							disable() {
								this.clearSelection(), this._enabled = !1;
							}
							enable() {
								this._enabled = !0;
							}
							get selectionStart() {
								return this._model.finalSelectionStart;
							}
							get selectionEnd() {
								return this._model.finalSelectionEnd;
							}
							get hasSelection() {
								const e = this._model.finalSelectionStart, t = this._model.finalSelectionEnd;
								return !(!e || !t || e[0] === t[0] && e[1] === t[1]);
							}
							get selectionText() {
								const e = this._model.finalSelectionStart, t = this._model.finalSelectionEnd;
								if (!e || !t) return "";
								const i = this._bufferService.buffer, s = [];
								if (3 === this._activeSelectionMode) {
									if (e[0] === t[0]) return "";
									const r = e[0] < t[0] ? e[0] : t[0], n = e[0] < t[0] ? t[0] : e[0];
									for (let o = e[1]; o <= t[1]; o++) {
										const e = i.translateBufferLineToString(o, !0, r, n);
										s.push(e);
									}
								} else {
									const r = e[1] === t[1] ? t[0] : void 0;
									s.push(i.translateBufferLineToString(e[1], !0, e[0], r));
									for (let r = e[1] + 1; r <= t[1] - 1; r++) {
										const e = i.lines.get(r), t = i.translateBufferLineToString(r, !0);
										e?.isWrapped ? s[s.length - 1] += t : s.push(t);
									}
									if (e[1] !== t[1]) {
										const e = i.lines.get(t[1]), r = i.translateBufferLineToString(t[1], !0, 0, t[0]);
										e && e.isWrapped ? s[s.length - 1] += r : s.push(r);
									}
								}
								return s.map(((e) => e.replace(g, " "))).join(c.isWindows ? "\r\n" : "\n");
							}
							clearSelection() {
								this._model.clearSelection(), this._removeMouseDownListeners(), this.refresh(), this._onSelectionChange.fire();
							}
							refresh(e) {
								this._refreshAnimationFrame || (this._refreshAnimationFrame = this._coreBrowserService.window.requestAnimationFrame((() => this._refresh()))), c.isLinux && e && this.selectionText.length && this._onLinuxMouseSelection.fire(this.selectionText);
							}
							_refresh() {
								this._refreshAnimationFrame = void 0, this._onRedrawRequest.fire({
									start: this._model.finalSelectionStart,
									end: this._model.finalSelectionEnd,
									columnSelectMode: 3 === this._activeSelectionMode
								});
							}
							_isClickInSelection(e) {
								const t = this._getMouseBufferCoords(e), i = this._model.finalSelectionStart, s = this._model.finalSelectionEnd;
								return !!(i && s && t) && this._areCoordsInSelection(t, i, s);
							}
							isCellInSelection(e, t) {
								const i = this._model.finalSelectionStart, s = this._model.finalSelectionEnd;
								return !(!i || !s) && this._areCoordsInSelection([e, t], i, s);
							}
							_areCoordsInSelection(e, t, i) {
								return e[1] > t[1] && e[1] < i[1] || t[1] === i[1] && e[1] === t[1] && e[0] >= t[0] && e[0] < i[0] || t[1] < i[1] && e[1] === i[1] && e[0] < i[0] || t[1] < i[1] && e[1] === t[1] && e[0] >= t[0];
							}
							_selectWordAtCursor(e, t) {
								const i = this._linkifier.currentLink?.link?.range;
								if (i) return this._model.selectionStart = [i.start.x - 1, i.start.y - 1], this._model.selectionStartLength = (0, d.getRangeLength)(i, this._bufferService.cols), this._model.selectionEnd = void 0, !0;
								const s = this._getMouseBufferCoords(e);
								return !!s && (this._selectWordAt(s, t), this._model.selectionEnd = void 0, !0);
							}
							selectAll() {
								this._model.isSelectAllActive = !0, this.refresh(), this._onSelectionChange.fire();
							}
							selectLines(e, t) {
								this._model.clearSelection(), e = Math.max(e, 0), t = Math.min(t, this._bufferService.buffer.lines.length - 1), this._model.selectionStart = [0, e], this._model.selectionEnd = [this._bufferService.cols, t], this.refresh(), this._onSelectionChange.fire();
							}
							_handleTrim(e) {
								this._model.handleTrim(e) && this.refresh();
							}
							_getMouseBufferCoords(e) {
								const t = this._mouseService.getCoords(e, this._screenElement, this._bufferService.cols, this._bufferService.rows, !0);
								if (t) return t[0]--, t[1]--, t[1] += this._bufferService.buffer.ydisp, t;
							}
							_getMouseEventScrollAmount(e) {
								let t = (0, n.getCoordsRelativeToElement)(this._coreBrowserService.window, e, this._screenElement)[1];
								const i = this._renderService.dimensions.css.canvas.height;
								return t >= 0 && t <= i ? 0 : (t > i && (t -= i), t = Math.min(Math.max(t, -50), 50), t /= 50, t / Math.abs(t) + Math.round(14 * t));
							}
							shouldForceSelection(e) {
								return c.isMac ? e.altKey && this._optionsService.rawOptions.macOptionClickForcesSelection : e.shiftKey;
							}
							handleMouseDown(e) {
								if (this._mouseDownTimeStamp = e.timeStamp, (2 !== e.button || !this.hasSelection) && 0 === e.button) {
									if (!this._enabled) {
										if (!this.shouldForceSelection(e)) return;
										e.stopPropagation();
									}
									e.preventDefault(), this._dragScrollAmount = 0, this._enabled && e.shiftKey ? this._handleIncrementalClick(e) : 1 === e.detail ? this._handleSingleClick(e) : 2 === e.detail ? this._handleDoubleClick(e) : 3 === e.detail && this._handleTripleClick(e), this._addMouseDownListeners(), this.refresh(!0);
								}
							}
							_addMouseDownListeners() {
								this._screenElement.ownerDocument && (this._screenElement.ownerDocument.addEventListener("mousemove", this._mouseMoveListener), this._screenElement.ownerDocument.addEventListener("mouseup", this._mouseUpListener)), this._dragScrollIntervalTimer = this._coreBrowserService.window.setInterval((() => this._dragScroll()), 50);
							}
							_removeMouseDownListeners() {
								this._screenElement.ownerDocument && (this._screenElement.ownerDocument.removeEventListener("mousemove", this._mouseMoveListener), this._screenElement.ownerDocument.removeEventListener("mouseup", this._mouseUpListener)), this._coreBrowserService.window.clearInterval(this._dragScrollIntervalTimer), this._dragScrollIntervalTimer = void 0;
							}
							_handleIncrementalClick(e) {
								this._model.selectionStart && (this._model.selectionEnd = this._getMouseBufferCoords(e));
							}
							_handleSingleClick(e) {
								if (this._model.selectionStartLength = 0, this._model.isSelectAllActive = !1, this._activeSelectionMode = this.shouldColumnSelect(e) ? 3 : 0, this._model.selectionStart = this._getMouseBufferCoords(e), !this._model.selectionStart) return;
								this._model.selectionEnd = void 0;
								const t = this._bufferService.buffer.lines.get(this._model.selectionStart[1]);
								t && t.length !== this._model.selectionStart[0] && 0 === t.hasWidth(this._model.selectionStart[0]) && this._model.selectionStart[0]++;
							}
							_handleDoubleClick(e) {
								this._selectWordAtCursor(e, !0) && (this._activeSelectionMode = 1);
							}
							_handleTripleClick(e) {
								const t = this._getMouseBufferCoords(e);
								t && (this._activeSelectionMode = 2, this._selectLineAt(t[1]));
							}
							shouldColumnSelect(e) {
								return e.altKey && !(c.isMac && this._optionsService.rawOptions.macOptionClickForcesSelection);
							}
							_handleMouseMove(e) {
								if (e.stopImmediatePropagation(), !this._model.selectionStart) return;
								const t = this._model.selectionEnd ? [this._model.selectionEnd[0], this._model.selectionEnd[1]] : null;
								if (this._model.selectionEnd = this._getMouseBufferCoords(e), !this._model.selectionEnd) return void this.refresh(!0);
								2 === this._activeSelectionMode ? this._model.selectionEnd[1] < this._model.selectionStart[1] ? this._model.selectionEnd[0] = 0 : this._model.selectionEnd[0] = this._bufferService.cols : 1 === this._activeSelectionMode && this._selectToWordAt(this._model.selectionEnd), this._dragScrollAmount = this._getMouseEventScrollAmount(e), 3 !== this._activeSelectionMode && (this._dragScrollAmount > 0 ? this._model.selectionEnd[0] = this._bufferService.cols : this._dragScrollAmount < 0 && (this._model.selectionEnd[0] = 0));
								const i = this._bufferService.buffer;
								if (this._model.selectionEnd[1] < i.lines.length) {
									const e = i.lines.get(this._model.selectionEnd[1]);
									e && 0 === e.hasWidth(this._model.selectionEnd[0]) && this._model.selectionEnd[0] < this._bufferService.cols && this._model.selectionEnd[0]++;
								}
								t && t[0] === this._model.selectionEnd[0] && t[1] === this._model.selectionEnd[1] || this.refresh(!0);
							}
							_dragScroll() {
								if (this._model.selectionEnd && this._model.selectionStart && this._dragScrollAmount) {
									this._onRequestScrollLines.fire({
										amount: this._dragScrollAmount,
										suppressScrollEvent: !1
									});
									const e = this._bufferService.buffer;
									this._dragScrollAmount > 0 ? (3 !== this._activeSelectionMode && (this._model.selectionEnd[0] = this._bufferService.cols), this._model.selectionEnd[1] = Math.min(e.ydisp + this._bufferService.rows, e.lines.length - 1)) : (3 !== this._activeSelectionMode && (this._model.selectionEnd[0] = 0), this._model.selectionEnd[1] = e.ydisp), this.refresh();
								}
							}
							_handleMouseUp(e) {
								const t = e.timeStamp - this._mouseDownTimeStamp;
								if (this._removeMouseDownListeners(), this.selectionText.length <= 1 && t < 500 && e.altKey && this._optionsService.rawOptions.altClickMovesCursor) {
									if (this._bufferService.buffer.ybase === this._bufferService.buffer.ydisp) {
										const t = this._mouseService.getCoords(e, this._element, this._bufferService.cols, this._bufferService.rows, !1);
										if (t && void 0 !== t[0] && void 0 !== t[1]) {
											const e = (0, o.moveToCellSequence)(t[0] - 1, t[1] - 1, this._bufferService, this._coreService.decPrivateModes.applicationCursorKeys);
											this._coreService.triggerDataEvent(e, !0);
										}
									}
								} else this._fireEventIfSelectionChanged();
							}
							_fireEventIfSelectionChanged() {
								const e = this._model.finalSelectionStart, t = this._model.finalSelectionEnd, i = !(!e || !t || e[0] === t[0] && e[1] === t[1]);
								i ? e && t && (this._oldSelectionStart && this._oldSelectionEnd && e[0] === this._oldSelectionStart[0] && e[1] === this._oldSelectionStart[1] && t[0] === this._oldSelectionEnd[0] && t[1] === this._oldSelectionEnd[1] || this._fireOnSelectionChange(e, t, i)) : this._oldHasSelection && this._fireOnSelectionChange(e, t, i);
							}
							_fireOnSelectionChange(e, t, i) {
								this._oldSelectionStart = e, this._oldSelectionEnd = t, this._oldHasSelection = i, this._onSelectionChange.fire();
							}
							_handleBufferActivate(e) {
								this.clearSelection(), this._trimListener.dispose(), this._trimListener = e.activeBuffer.lines.onTrim(((e) => this._handleTrim(e)));
							}
							_convertViewportColToCharacterIndex(e, t) {
								let i = t;
								for (let s = 0; t >= s; s++) {
									const r = e.loadCell(s, this._workCell).getChars().length;
									0 === this._workCell.getWidth() ? i-- : r > 1 && t !== s && (i += r - 1);
								}
								return i;
							}
							setSelection(e, t, i) {
								this._model.clearSelection(), this._removeMouseDownListeners(), this._model.selectionStart = [e, t], this._model.selectionStartLength = i, this.refresh(), this._fireEventIfSelectionChanged();
							}
							rightClickSelect(e) {
								this._isClickInSelection(e) || (this._selectWordAtCursor(e, !1) && this.refresh(!0), this._fireEventIfSelectionChanged());
							}
							_getWordAt(e, t, i = !0, s = !0) {
								if (e[0] >= this._bufferService.cols) return;
								const r = this._bufferService.buffer, n = r.lines.get(e[1]);
								if (!n) return;
								const o = r.translateBufferLineToString(e[1], !1);
								let a = this._convertViewportColToCharacterIndex(n, e[0]), l = a;
								const h = e[0] - a;
								let c = 0, d = 0, u = 0, _ = 0;
								if (" " === o.charAt(a)) {
									for (; a > 0 && " " === o.charAt(a - 1);) a--;
									for (; l < o.length && " " === o.charAt(l + 1);) l++;
								} else {
									let t = e[0], i = e[0];
									0 === n.getWidth(t) && (c++, t--), 2 === n.getWidth(i) && (d++, i++);
									const s = n.getString(i).length;
									for (s > 1 && (_ += s - 1, l += s - 1); t > 0 && a > 0 && !this._isCharWordSeparator(n.loadCell(t - 1, this._workCell));) {
										n.loadCell(t - 1, this._workCell);
										const e = this._workCell.getChars().length;
										0 === this._workCell.getWidth() ? (c++, t--) : e > 1 && (u += e - 1, a -= e - 1), a--, t--;
									}
									for (; i < n.length && l + 1 < o.length && !this._isCharWordSeparator(n.loadCell(i + 1, this._workCell));) {
										n.loadCell(i + 1, this._workCell);
										const e = this._workCell.getChars().length;
										2 === this._workCell.getWidth() ? (d++, i++) : e > 1 && (_ += e - 1, l += e - 1), l++, i++;
									}
								}
								l++;
								let f = a + h - c + u, p = Math.min(this._bufferService.cols, l - a + c + d - u - _);
								if (t || "" !== o.slice(a, l).trim()) {
									if (i && 0 === f && 32 !== n.getCodePoint(0)) {
										const t = r.lines.get(e[1] - 1);
										if (t && n.isWrapped && 32 !== t.getCodePoint(this._bufferService.cols - 1)) {
											const t = this._getWordAt([this._bufferService.cols - 1, e[1] - 1], !1, !0, !1);
											if (t) {
												const e = this._bufferService.cols - t.start;
												f -= e, p += e;
											}
										}
									}
									if (s && f + p === this._bufferService.cols && 32 !== n.getCodePoint(this._bufferService.cols - 1)) {
										const t = r.lines.get(e[1] + 1);
										if (t?.isWrapped && 32 !== t.getCodePoint(0)) {
											const t = this._getWordAt([0, e[1] + 1], !1, !1, !0);
											t && (p += t.length);
										}
									}
									return {
										start: f,
										length: p
									};
								}
							}
							_selectWordAt(e, t) {
								const i = this._getWordAt(e, t);
								if (i) {
									for (; i.start < 0;) i.start += this._bufferService.cols, e[1]--;
									this._model.selectionStart = [i.start, e[1]], this._model.selectionStartLength = i.length;
								}
							}
							_selectToWordAt(e) {
								const t = this._getWordAt(e, !0);
								if (t) {
									let i = e[1];
									for (; t.start < 0;) t.start += this._bufferService.cols, i--;
									if (!this._model.areSelectionValuesReversed()) for (; t.start + t.length > this._bufferService.cols;) t.length -= this._bufferService.cols, i++;
									this._model.selectionEnd = [this._model.areSelectionValuesReversed() ? t.start : t.start + t.length, i];
								}
							}
							_isCharWordSeparator(e) {
								return 0 !== e.getWidth() && this._optionsService.rawOptions.wordSeparator.indexOf(e.getChars()) >= 0;
							}
							_selectLineAt(e) {
								const t = this._bufferService.buffer.getWrappedRangeForLine(e), i = {
									start: {
										x: 0,
										y: t.first
									},
									end: {
										x: this._bufferService.cols - 1,
										y: t.last
									}
								};
								this._model.selectionStart = [0, t.first], this._model.selectionEnd = void 0, this._model.selectionStartLength = (0, d.getRangeLength)(i, this._bufferService.cols);
							}
						};
						t.SelectionService = m, t.SelectionService = m = s([
							r(3, _.IBufferService),
							r(4, _.ICoreService),
							r(5, l.IMouseService),
							r(6, _.IOptionsService),
							r(7, l.IRenderService),
							r(8, l.ICoreBrowserService)
						], m);
					},
					7098: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.ILinkProviderService = t.IThemeService = t.ICharacterJoinerService = t.ISelectionService = t.IRenderService = t.IMouseService = t.ICoreBrowserService = t.ICharSizeService = void 0;
						const s = i(6201);
						t.ICharSizeService = (0, s.createDecorator)("CharSizeService"), t.ICoreBrowserService = (0, s.createDecorator)("CoreBrowserService"), t.IMouseService = (0, s.createDecorator)("MouseService"), t.IRenderService = (0, s.createDecorator)("RenderService"), t.ISelectionService = (0, s.createDecorator)("SelectionService"), t.ICharacterJoinerService = (0, s.createDecorator)("CharacterJoinerService"), t.IThemeService = (0, s.createDecorator)("ThemeService"), t.ILinkProviderService = (0, s.createDecorator)("LinkProviderService");
					},
					9078: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.ThemeService = void 0;
						const n = i(7174), o = i(9302), a = i(4103), l = i(7150), h = i(6501), c = i(802), d = a.css.toColor("#ffffff"), u = a.css.toColor("#000000"), _ = a.css.toColor("#ffffff"), f = u, p = {
							css: "rgba(255, 255, 255, 0.3)",
							rgba: 4294967117
						}, g = d;
						let m = class extends l.Disposable {
							get colors() {
								return this._colors;
							}
							constructor(e) {
								super(), this._optionsService = e, this._contrastCache = new n.ColorContrastCache(), this._halfContrastCache = new n.ColorContrastCache(), this._onChangeColors = this._register(new c.Emitter()), this.onChangeColors = this._onChangeColors.event, this._colors = {
									foreground: d,
									background: u,
									cursor: _,
									cursorAccent: f,
									selectionForeground: void 0,
									selectionBackgroundTransparent: p,
									selectionBackgroundOpaque: a.color.blend(u, p),
									selectionInactiveBackgroundTransparent: p,
									selectionInactiveBackgroundOpaque: a.color.blend(u, p),
									scrollbarSliderBackground: a.color.opacity(d, .2),
									scrollbarSliderHoverBackground: a.color.opacity(d, .4),
									scrollbarSliderActiveBackground: a.color.opacity(d, .5),
									overviewRulerBorder: d,
									ansi: o.DEFAULT_ANSI_COLORS.slice(),
									contrastCache: this._contrastCache,
									halfContrastCache: this._halfContrastCache
								}, this._updateRestoreColors(), this._setTheme(this._optionsService.rawOptions.theme), this._register(this._optionsService.onSpecificOptionChange("minimumContrastRatio", (() => this._contrastCache.clear()))), this._register(this._optionsService.onSpecificOptionChange("theme", (() => this._setTheme(this._optionsService.rawOptions.theme))));
							}
							_setTheme(e = {}) {
								const t = this._colors;
								if (t.foreground = v(e.foreground, d), t.background = v(e.background, u), t.cursor = a.color.blend(t.background, v(e.cursor, _)), t.cursorAccent = a.color.blend(t.background, v(e.cursorAccent, f)), t.selectionBackgroundTransparent = v(e.selectionBackground, p), t.selectionBackgroundOpaque = a.color.blend(t.background, t.selectionBackgroundTransparent), t.selectionInactiveBackgroundTransparent = v(e.selectionInactiveBackground, t.selectionBackgroundTransparent), t.selectionInactiveBackgroundOpaque = a.color.blend(t.background, t.selectionInactiveBackgroundTransparent), t.selectionForeground = e.selectionForeground ? v(e.selectionForeground, a.NULL_COLOR) : void 0, t.selectionForeground === a.NULL_COLOR && (t.selectionForeground = void 0), a.color.isOpaque(t.selectionBackgroundTransparent)) t.selectionBackgroundTransparent = a.color.opacity(t.selectionBackgroundTransparent, .3);
								if (a.color.isOpaque(t.selectionInactiveBackgroundTransparent)) t.selectionInactiveBackgroundTransparent = a.color.opacity(t.selectionInactiveBackgroundTransparent, .3);
								if (t.scrollbarSliderBackground = v(e.scrollbarSliderBackground, a.color.opacity(t.foreground, .2)), t.scrollbarSliderHoverBackground = v(e.scrollbarSliderHoverBackground, a.color.opacity(t.foreground, .4)), t.scrollbarSliderActiveBackground = v(e.scrollbarSliderActiveBackground, a.color.opacity(t.foreground, .5)), t.overviewRulerBorder = v(e.overviewRulerBorder, g), t.ansi = o.DEFAULT_ANSI_COLORS.slice(), t.ansi[0] = v(e.black, o.DEFAULT_ANSI_COLORS[0]), t.ansi[1] = v(e.red, o.DEFAULT_ANSI_COLORS[1]), t.ansi[2] = v(e.green, o.DEFAULT_ANSI_COLORS[2]), t.ansi[3] = v(e.yellow, o.DEFAULT_ANSI_COLORS[3]), t.ansi[4] = v(e.blue, o.DEFAULT_ANSI_COLORS[4]), t.ansi[5] = v(e.magenta, o.DEFAULT_ANSI_COLORS[5]), t.ansi[6] = v(e.cyan, o.DEFAULT_ANSI_COLORS[6]), t.ansi[7] = v(e.white, o.DEFAULT_ANSI_COLORS[7]), t.ansi[8] = v(e.brightBlack, o.DEFAULT_ANSI_COLORS[8]), t.ansi[9] = v(e.brightRed, o.DEFAULT_ANSI_COLORS[9]), t.ansi[10] = v(e.brightGreen, o.DEFAULT_ANSI_COLORS[10]), t.ansi[11] = v(e.brightYellow, o.DEFAULT_ANSI_COLORS[11]), t.ansi[12] = v(e.brightBlue, o.DEFAULT_ANSI_COLORS[12]), t.ansi[13] = v(e.brightMagenta, o.DEFAULT_ANSI_COLORS[13]), t.ansi[14] = v(e.brightCyan, o.DEFAULT_ANSI_COLORS[14]), t.ansi[15] = v(e.brightWhite, o.DEFAULT_ANSI_COLORS[15]), e.extendedAnsi) {
									const i = Math.min(t.ansi.length - 16, e.extendedAnsi.length);
									for (let s = 0; s < i; s++) t.ansi[s + 16] = v(e.extendedAnsi[s], o.DEFAULT_ANSI_COLORS[s + 16]);
								}
								this._contrastCache.clear(), this._halfContrastCache.clear(), this._updateRestoreColors(), this._onChangeColors.fire(this.colors);
							}
							restoreColor(e) {
								this._restoreColor(e), this._onChangeColors.fire(this.colors);
							}
							_restoreColor(e) {
								if (void 0 !== e) switch (e) {
									case 256:
										this._colors.foreground = this._restoreColors.foreground;
										break;
									case 257:
										this._colors.background = this._restoreColors.background;
										break;
									case 258:
										this._colors.cursor = this._restoreColors.cursor;
										break;
									default: this._colors.ansi[e] = this._restoreColors.ansi[e];
								}
								else for (let e = 0; e < this._restoreColors.ansi.length; ++e) this._colors.ansi[e] = this._restoreColors.ansi[e];
							}
							modifyColors(e) {
								e(this._colors), this._onChangeColors.fire(this.colors);
							}
							_updateRestoreColors() {
								this._restoreColors = {
									foreground: this._colors.foreground,
									background: this._colors.background,
									cursor: this._colors.cursor,
									ansi: this._colors.ansi.slice()
								};
							}
						};
						function v(e, t) {
							if (void 0 !== e) try {
								return a.css.toColor(e);
							} catch {}
							return t;
						}
						t.ThemeService = m, t.ThemeService = m = s([r(0, h.IOptionsService)], m);
					},
					5639: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.CircularList = void 0;
						const s = i(7150), r = i(802);
						class n extends s.Disposable {
							constructor(e) {
								super(), this._maxLength = e, this.onDeleteEmitter = this._register(new r.Emitter()), this.onDelete = this.onDeleteEmitter.event, this.onInsertEmitter = this._register(new r.Emitter()), this.onInsert = this.onInsertEmitter.event, this.onTrimEmitter = this._register(new r.Emitter()), this.onTrim = this.onTrimEmitter.event, this._array = new Array(this._maxLength), this._startIndex = 0, this._length = 0;
							}
							get maxLength() {
								return this._maxLength;
							}
							set maxLength(e) {
								if (this._maxLength === e) return;
								const t = new Array(e);
								for (let i = 0; i < Math.min(e, this.length); i++) t[i] = this._array[this._getCyclicIndex(i)];
								this._array = t, this._maxLength = e, this._startIndex = 0;
							}
							get length() {
								return this._length;
							}
							set length(e) {
								if (e > this._length) for (let t = this._length; t < e; t++) this._array[t] = void 0;
								this._length = e;
							}
							get(e) {
								return this._array[this._getCyclicIndex(e)];
							}
							set(e, t) {
								this._array[this._getCyclicIndex(e)] = t;
							}
							push(e) {
								this._array[this._getCyclicIndex(this._length)] = e, this._length === this._maxLength ? (this._startIndex = ++this._startIndex % this._maxLength, this.onTrimEmitter.fire(1)) : this._length++;
							}
							recycle() {
								if (this._length !== this._maxLength) throw new Error("Can only recycle when the buffer is full");
								return this._startIndex = ++this._startIndex % this._maxLength, this.onTrimEmitter.fire(1), this._array[this._getCyclicIndex(this._length - 1)];
							}
							get isFull() {
								return this._length === this._maxLength;
							}
							pop() {
								return this._array[this._getCyclicIndex(this._length-- - 1)];
							}
							splice(e, t, ...i) {
								if (t) {
									for (let i = e; i < this._length - t; i++) this._array[this._getCyclicIndex(i)] = this._array[this._getCyclicIndex(i + t)];
									this._length -= t, this.onDeleteEmitter.fire({
										index: e,
										amount: t
									});
								}
								for (let t = this._length - 1; t >= e; t--) this._array[this._getCyclicIndex(t + i.length)] = this._array[this._getCyclicIndex(t)];
								for (let t = 0; t < i.length; t++) this._array[this._getCyclicIndex(e + t)] = i[t];
								if (i.length && this.onInsertEmitter.fire({
									index: e,
									amount: i.length
								}), this._length + i.length > this._maxLength) {
									const e = this._length + i.length - this._maxLength;
									this._startIndex += e, this._length = this._maxLength, this.onTrimEmitter.fire(e);
								} else this._length += i.length;
							}
							trimStart(e) {
								e > this._length && (e = this._length), this._startIndex += e, this._length -= e, this.onTrimEmitter.fire(e);
							}
							shiftElements(e, t, i) {
								if (!(t <= 0)) {
									if (e < 0 || e >= this._length) throw new Error("start argument out of range");
									if (e + i < 0) throw new Error("Cannot shift elements in list beyond index 0");
									if (i > 0) {
										for (let s = t - 1; s >= 0; s--) this.set(e + s + i, this.get(e + s));
										const s = e + t + i - this._length;
										if (s > 0) for (this._length += s; this._length > this._maxLength;) this._length--, this._startIndex++, this.onTrimEmitter.fire(1);
									} else for (let s = 0; s < t; s++) this.set(e + s + i, this.get(e + s));
								}
							}
							_getCyclicIndex(e) {
								return (this._startIndex + e) % this._maxLength;
							}
						}
						t.CircularList = n;
					},
					7453: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.clone = function e(t, i = 5) {
							if ("object" != typeof t) return t;
							const s = Array.isArray(t) ? [] : {};
							for (const r in t) s[r] = i <= 1 ? t[r] : t[r] && e(t[r], i - 1);
							return s;
						};
					},
					4103: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.rgba = t.rgb = t.css = t.color = t.channels = t.NULL_COLOR = void 0, t.toPaddedHex = d, t.contrastRatio = u;
						let i = 0, s = 0, r = 0, n = 0;
						var o, a, l, h, c;
						function d(e) {
							const t = e.toString(16);
							return t.length < 2 ? "0" + t : t;
						}
						function u(e, t) {
							return e < t ? (t + .05) / (e + .05) : (e + .05) / (t + .05);
						}
						t.NULL_COLOR = {
							css: "#00000000",
							rgba: 0
						}, function(e) {
							e.toCss = function(e, t, i, s) {
								return void 0 !== s ? `#${d(e)}${d(t)}${d(i)}${d(s)}` : `#${d(e)}${d(t)}${d(i)}`;
							}, e.toRgba = function(e, t, i, s = 255) {
								return (e << 24 | t << 16 | i << 8 | s) >>> 0;
							}, e.toColor = function(t, i, s, r) {
								return {
									css: e.toCss(t, i, s, r),
									rgba: e.toRgba(t, i, s, r)
								};
							};
						}(o || (t.channels = o = {})), function(e) {
							function t(e, t) {
								return n = Math.round(255 * t), [i, s, r] = c.toChannels(e.rgba), {
									css: o.toCss(i, s, r, n),
									rgba: o.toRgba(i, s, r, n)
								};
							}
							e.blend = function(e, t) {
								if (n = (255 & t.rgba) / 255, 1 === n) return {
									css: t.css,
									rgba: t.rgba
								};
								const a = t.rgba >> 24 & 255, l = t.rgba >> 16 & 255, h = t.rgba >> 8 & 255, c = e.rgba >> 24 & 255, d = e.rgba >> 16 & 255, u = e.rgba >> 8 & 255;
								return i = c + Math.round((a - c) * n), s = d + Math.round((l - d) * n), r = u + Math.round((h - u) * n), {
									css: o.toCss(i, s, r),
									rgba: o.toRgba(i, s, r)
								};
							}, e.isOpaque = function(e) {
								return !(255 & ~e.rgba);
							}, e.ensureContrastRatio = function(e, t, i) {
								const s = c.ensureContrastRatio(e.rgba, t.rgba, i);
								if (s) return o.toColor(s >> 24 & 255, s >> 16 & 255, s >> 8 & 255);
							}, e.opaque = function(e) {
								const t = (255 | e.rgba) >>> 0;
								return [i, s, r] = c.toChannels(t), {
									css: o.toCss(i, s, r),
									rgba: t
								};
							}, e.opacity = t, e.multiplyOpacity = function(e, i) {
								return n = 255 & e.rgba, t(e, n * i / 255);
							}, e.toColorRGB = function(e) {
								return [
									e.rgba >> 24 & 255,
									e.rgba >> 16 & 255,
									e.rgba >> 8 & 255
								];
							};
						}(a || (t.color = a = {})), function(e) {
							let t, a;
							try {
								const e = document.createElement("canvas");
								e.width = 1, e.height = 1;
								const i = e.getContext("2d", { willReadFrequently: !0 });
								i && (t = i, t.globalCompositeOperation = "copy", a = t.createLinearGradient(0, 0, 1, 1));
							} catch {}
							e.toColor = function(e) {
								if (e.match(/#[\da-f]{3,8}/i)) switch (e.length) {
									case 4: return i = parseInt(e.slice(1, 2).repeat(2), 16), s = parseInt(e.slice(2, 3).repeat(2), 16), r = parseInt(e.slice(3, 4).repeat(2), 16), o.toColor(i, s, r);
									case 5: return i = parseInt(e.slice(1, 2).repeat(2), 16), s = parseInt(e.slice(2, 3).repeat(2), 16), r = parseInt(e.slice(3, 4).repeat(2), 16), n = parseInt(e.slice(4, 5).repeat(2), 16), o.toColor(i, s, r, n);
									case 7: return {
										css: e,
										rgba: (parseInt(e.slice(1), 16) << 8 | 255) >>> 0
									};
									case 9: return {
										css: e,
										rgba: parseInt(e.slice(1), 16) >>> 0
									};
								}
								const l = e.match(/rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(,\s*(0|1|\d?\.(\d+))\s*)?\)/);
								if (l) return i = parseInt(l[1]), s = parseInt(l[2]), r = parseInt(l[3]), n = Math.round(255 * (void 0 === l[5] ? 1 : parseFloat(l[5]))), o.toColor(i, s, r, n);
								if (!t || !a) throw new Error("css.toColor: Unsupported css format");
								if (t.fillStyle = a, t.fillStyle = e, "string" != typeof t.fillStyle) throw new Error("css.toColor: Unsupported css format");
								if (t.fillRect(0, 0, 1, 1), [i, s, r, n] = t.getImageData(0, 0, 1, 1).data, 255 !== n) throw new Error("css.toColor: Unsupported css format");
								return {
									rgba: o.toRgba(i, s, r, n),
									css: e
								};
							};
						}(l || (t.css = l = {})), function(e) {
							function t(e, t, i) {
								const s = e / 255, r = t / 255, n = i / 255;
								return .2126 * (s <= .03928 ? s / 12.92 : Math.pow((s + .055) / 1.055, 2.4)) + .7152 * (r <= .03928 ? r / 12.92 : Math.pow((r + .055) / 1.055, 2.4)) + .0722 * (n <= .03928 ? n / 12.92 : Math.pow((n + .055) / 1.055, 2.4));
							}
							e.relativeLuminance = function(e) {
								return t(e >> 16 & 255, e >> 8 & 255, 255 & e);
							}, e.relativeLuminance2 = t;
						}(h || (t.rgb = h = {})), function(e) {
							function t(e, t, i) {
								const s = e >> 24 & 255, r = e >> 16 & 255, n = e >> 8 & 255;
								let o = t >> 24 & 255, a = t >> 16 & 255, l = t >> 8 & 255, c = u(h.relativeLuminance2(o, a, l), h.relativeLuminance2(s, r, n));
								for (; c < i && (o > 0 || a > 0 || l > 0);) o -= Math.max(0, Math.ceil(.1 * o)), a -= Math.max(0, Math.ceil(.1 * a)), l -= Math.max(0, Math.ceil(.1 * l)), c = u(h.relativeLuminance2(o, a, l), h.relativeLuminance2(s, r, n));
								return (o << 24 | a << 16 | l << 8 | 255) >>> 0;
							}
							function a(e, t, i) {
								const s = e >> 24 & 255, r = e >> 16 & 255, n = e >> 8 & 255;
								let o = t >> 24 & 255, a = t >> 16 & 255, l = t >> 8 & 255, c = u(h.relativeLuminance2(o, a, l), h.relativeLuminance2(s, r, n));
								for (; c < i && (o < 255 || a < 255 || l < 255);) o = Math.min(255, o + Math.ceil(.1 * (255 - o))), a = Math.min(255, a + Math.ceil(.1 * (255 - a))), l = Math.min(255, l + Math.ceil(.1 * (255 - l))), c = u(h.relativeLuminance2(o, a, l), h.relativeLuminance2(s, r, n));
								return (o << 24 | a << 16 | l << 8 | 255) >>> 0;
							}
							e.blend = function(e, t) {
								if (n = (255 & t) / 255, 1 === n) return t;
								const a = t >> 24 & 255, l = t >> 16 & 255, h = t >> 8 & 255, c = e >> 24 & 255, d = e >> 16 & 255, u = e >> 8 & 255;
								return i = c + Math.round((a - c) * n), s = d + Math.round((l - d) * n), r = u + Math.round((h - u) * n), o.toRgba(i, s, r);
							}, e.ensureContrastRatio = function(e, i, s) {
								const r = h.relativeLuminance(e >> 8), n = h.relativeLuminance(i >> 8);
								if (u(r, n) < s) {
									if (n < r) {
										const n = t(e, i, s), o = u(r, h.relativeLuminance(n >> 8));
										if (o < s) {
											const t = a(e, i, s);
											return o > u(r, h.relativeLuminance(t >> 8)) ? n : t;
										}
										return n;
									}
									const o = a(e, i, s), l = u(r, h.relativeLuminance(o >> 8));
									if (l < s) {
										const n = t(e, i, s);
										return l > u(r, h.relativeLuminance(n >> 8)) ? o : n;
									}
									return o;
								}
							}, e.reduceLuminance = t, e.increaseLuminance = a, e.toChannels = function(e) {
								return [
									e >> 24 & 255,
									e >> 16 & 255,
									e >> 8 & 255,
									255 & e
								];
							};
						}(c || (t.rgba = c = {}));
					},
					5777: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.CoreTerminal = void 0;
						const s = i(6501), r = i(6025), n = i(7276), o = i(9640), a = i(56), l = i(4071), h = i(7792), c = i(6415), d = i(5746), u = i(5882), _ = i(2486), f = i(3562), p = i(8811), g = i(802), m = i(7150);
						let v = !1;
						class S extends m.Disposable {
							get onScroll() {
								return this._onScrollApi || (this._onScrollApi = this._register(new g.Emitter()), this._onScroll.event(((e) => {
									this._onScrollApi?.fire(e.position);
								}))), this._onScrollApi.event;
							}
							get cols() {
								return this._bufferService.cols;
							}
							get rows() {
								return this._bufferService.rows;
							}
							get buffers() {
								return this._bufferService.buffers;
							}
							get options() {
								return this.optionsService.options;
							}
							set options(e) {
								for (const t in e) this.optionsService.options[t] = e[t];
							}
							constructor(e) {
								super(), this._windowsWrappingHeuristics = this._register(new m.MutableDisposable()), this._onBinary = this._register(new g.Emitter()), this.onBinary = this._onBinary.event, this._onData = this._register(new g.Emitter()), this.onData = this._onData.event, this._onLineFeed = this._register(new g.Emitter()), this.onLineFeed = this._onLineFeed.event, this._onResize = this._register(new g.Emitter()), this.onResize = this._onResize.event, this._onWriteParsed = this._register(new g.Emitter()), this.onWriteParsed = this._onWriteParsed.event, this._onScroll = this._register(new g.Emitter()), this._instantiationService = new r.InstantiationService(), this.optionsService = this._register(new a.OptionsService(e)), this._instantiationService.setService(s.IOptionsService, this.optionsService), this._bufferService = this._register(this._instantiationService.createInstance(o.BufferService)), this._instantiationService.setService(s.IBufferService, this._bufferService), this._logService = this._register(this._instantiationService.createInstance(n.LogService)), this._instantiationService.setService(s.ILogService, this._logService), this.coreService = this._register(this._instantiationService.createInstance(l.CoreService)), this._instantiationService.setService(s.ICoreService, this.coreService), this.coreMouseService = this._register(this._instantiationService.createInstance(h.CoreMouseService)), this._instantiationService.setService(s.ICoreMouseService, this.coreMouseService), this.unicodeService = this._register(this._instantiationService.createInstance(c.UnicodeService)), this._instantiationService.setService(s.IUnicodeService, this.unicodeService), this._charsetService = this._instantiationService.createInstance(d.CharsetService), this._instantiationService.setService(s.ICharsetService, this._charsetService), this._oscLinkService = this._instantiationService.createInstance(p.OscLinkService), this._instantiationService.setService(s.IOscLinkService, this._oscLinkService), this._inputHandler = this._register(new _.InputHandler(this._bufferService, this._charsetService, this.coreService, this._logService, this.optionsService, this._oscLinkService, this.coreMouseService, this.unicodeService)), this._register(g.Event.forward(this._inputHandler.onLineFeed, this._onLineFeed)), this._register(this._inputHandler), this._register(g.Event.forward(this._bufferService.onResize, this._onResize)), this._register(g.Event.forward(this.coreService.onData, this._onData)), this._register(g.Event.forward(this.coreService.onBinary, this._onBinary)), this._register(this.coreService.onRequestScrollToBottom((() => this.scrollToBottom(!0)))), this._register(this.coreService.onUserInput((() => this._writeBuffer.handleUserInput()))), this._register(this.optionsService.onMultipleOptionChange(["windowsMode", "windowsPty"], (() => this._handleWindowsPtyOptionChange()))), this._register(this._bufferService.onScroll((() => {
									this._onScroll.fire({ position: this._bufferService.buffer.ydisp }), this._inputHandler.markRangeDirty(this._bufferService.buffer.scrollTop, this._bufferService.buffer.scrollBottom);
								}))), this._writeBuffer = this._register(new f.WriteBuffer(((e, t) => this._inputHandler.parse(e, t)))), this._register(g.Event.forward(this._writeBuffer.onWriteParsed, this._onWriteParsed));
							}
							write(e, t) {
								this._writeBuffer.write(e, t);
							}
							writeSync(e, t) {
								this._logService.logLevel <= s.LogLevelEnum.WARN && !v && (this._logService.warn("writeSync is unreliable and will be removed soon."), v = !0), this._writeBuffer.writeSync(e, t);
							}
							input(e, t = !0) {
								this.coreService.triggerDataEvent(e, t);
							}
							resize(e, t) {
								isNaN(e) || isNaN(t) || (e = Math.max(e, o.MINIMUM_COLS), t = Math.max(t, o.MINIMUM_ROWS), this._bufferService.resize(e, t));
							}
							scroll(e, t = !1) {
								this._bufferService.scroll(e, t);
							}
							scrollLines(e, t) {
								this._bufferService.scrollLines(e, t);
							}
							scrollPages(e) {
								this.scrollLines(e * (this.rows - 1));
							}
							scrollToTop() {
								this.scrollLines(-this._bufferService.buffer.ydisp);
							}
							scrollToBottom(e) {
								this.scrollLines(this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp);
							}
							scrollToLine(e) {
								const t = e - this._bufferService.buffer.ydisp;
								0 !== t && this.scrollLines(t);
							}
							registerEscHandler(e, t) {
								return this._inputHandler.registerEscHandler(e, t);
							}
							registerDcsHandler(e, t) {
								return this._inputHandler.registerDcsHandler(e, t);
							}
							registerCsiHandler(e, t) {
								return this._inputHandler.registerCsiHandler(e, t);
							}
							registerOscHandler(e, t) {
								return this._inputHandler.registerOscHandler(e, t);
							}
							_setup() {
								this._handleWindowsPtyOptionChange();
							}
							reset() {
								this._inputHandler.reset(), this._bufferService.reset(), this._charsetService.reset(), this.coreService.reset(), this.coreMouseService.reset();
							}
							_handleWindowsPtyOptionChange() {
								let e = !1;
								const t = this.optionsService.rawOptions.windowsPty;
								t && void 0 !== t.buildNumber && void 0 !== t.buildNumber ? e = !!("conpty" === t.backend && t.buildNumber < 21376) : this.optionsService.rawOptions.windowsMode && (e = !0), e ? this._enableWindowsWrappingHeuristics() : this._windowsWrappingHeuristics.clear();
							}
							_enableWindowsWrappingHeuristics() {
								if (!this._windowsWrappingHeuristics.value) {
									const e = [];
									e.push(this.onLineFeed(u.updateWindowsModeWrappedState.bind(null, this._bufferService))), e.push(this.registerCsiHandler({ final: "H" }, (() => ((0, u.updateWindowsModeWrappedState)(this._bufferService), !1)))), this._windowsWrappingHeuristics.value = (0, m.toDisposable)((() => {
										for (const t of e) t.dispose();
									}));
								}
							}
						}
						t.CoreTerminal = S;
					},
					2486: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.InputHandler = t.WindowsOptionsReportType = void 0, t.isValidColorIndex = R;
						const n = i(3534), o = i(6760), a = i(6717), l = i(7150), h = i(726), c = i(6107), d = i(8938), u = i(3055), _ = i(5451), f = i(6501), p = i(6415), g = i(1346), m = i(9823), v = i(8693), S = i(802), b = {
							"(": 0,
							")": 1,
							"*": 2,
							"+": 3,
							"-": 1,
							".": 2
						}, C = 131072;
						function y(e, t) {
							if (e > 24) return t.setWinLines || !1;
							switch (e) {
								case 1: return !!t.restoreWin;
								case 2: return !!t.minimizeWin;
								case 3: return !!t.setWinPosition;
								case 4: return !!t.setWinSizePixels;
								case 5: return !!t.raiseWin;
								case 6: return !!t.lowerWin;
								case 7: return !!t.refreshWin;
								case 8: return !!t.setWinSizeChars;
								case 9: return !!t.maximizeWin;
								case 10: return !!t.fullscreenWin;
								case 11: return !!t.getWinState;
								case 13: return !!t.getWinPosition;
								case 14: return !!t.getWinSizePixels;
								case 15: return !!t.getScreenSizePixels;
								case 16: return !!t.getCellSizePixels;
								case 18: return !!t.getWinSizeChars;
								case 19: return !!t.getScreenSizeChars;
								case 20: return !!t.getIconTitle;
								case 21: return !!t.getWinTitle;
								case 22: return !!t.pushTitle;
								case 23: return !!t.popTitle;
								case 24: return !!t.setWinLines;
							}
							return !1;
						}
						var w;
						(function(e) {
							e[e.GET_WIN_SIZE_PIXELS = 0] = "GET_WIN_SIZE_PIXELS", e[e.GET_CELL_SIZE_PIXELS = 1] = "GET_CELL_SIZE_PIXELS";
						})(w || (t.WindowsOptionsReportType = w = {}));
						let E = 0;
						class D extends l.Disposable {
							getAttrData() {
								return this._curAttrData;
							}
							constructor(e, t, i, s, r, l, d, u, _ = new a.EscapeSequenceParser()) {
								super(), this._bufferService = e, this._charsetService = t, this._coreService = i, this._logService = s, this._optionsService = r, this._oscLinkService = l, this._coreMouseService = d, this._unicodeService = u, this._parser = _, this._parseBuffer = /* @__PURE__ */ new Uint32Array(4096), this._stringDecoder = new h.StringToUtf32(), this._utf8Decoder = new h.Utf8ToUtf32(), this._windowTitle = "", this._iconName = "", this._windowTitleStack = [], this._iconNameStack = [], this._curAttrData = c.DEFAULT_ATTR_DATA.clone(), this._eraseAttrDataInternal = c.DEFAULT_ATTR_DATA.clone(), this._onRequestBell = this._register(new S.Emitter()), this.onRequestBell = this._onRequestBell.event, this._onRequestRefreshRows = this._register(new S.Emitter()), this.onRequestRefreshRows = this._onRequestRefreshRows.event, this._onRequestReset = this._register(new S.Emitter()), this.onRequestReset = this._onRequestReset.event, this._onRequestSendFocus = this._register(new S.Emitter()), this.onRequestSendFocus = this._onRequestSendFocus.event, this._onRequestSyncScrollBar = this._register(new S.Emitter()), this.onRequestSyncScrollBar = this._onRequestSyncScrollBar.event, this._onRequestWindowsOptionsReport = this._register(new S.Emitter()), this.onRequestWindowsOptionsReport = this._onRequestWindowsOptionsReport.event, this._onA11yChar = this._register(new S.Emitter()), this.onA11yChar = this._onA11yChar.event, this._onA11yTab = this._register(new S.Emitter()), this.onA11yTab = this._onA11yTab.event, this._onCursorMove = this._register(new S.Emitter()), this.onCursorMove = this._onCursorMove.event, this._onLineFeed = this._register(new S.Emitter()), this.onLineFeed = this._onLineFeed.event, this._onScroll = this._register(new S.Emitter()), this.onScroll = this._onScroll.event, this._onTitleChange = this._register(new S.Emitter()), this.onTitleChange = this._onTitleChange.event, this._onColor = this._register(new S.Emitter()), this.onColor = this._onColor.event, this._parseStack = {
									paused: !1,
									cursorStartX: 0,
									cursorStartY: 0,
									decodedLength: 0,
									position: 0
								}, this._specialColors = [
									256,
									257,
									258
								], this._register(this._parser), this._dirtyRowTracker = new L(this._bufferService), this._activeBuffer = this._bufferService.buffer, this._register(this._bufferService.buffers.onBufferActivate(((e) => this._activeBuffer = e.activeBuffer))), this._parser.setCsiHandlerFallback(((e, t) => {
									this._logService.debug("Unknown CSI code: ", {
										identifier: this._parser.identToString(e),
										params: t.toArray()
									});
								})), this._parser.setEscHandlerFallback(((e) => {
									this._logService.debug("Unknown ESC code: ", { identifier: this._parser.identToString(e) });
								})), this._parser.setExecuteHandlerFallback(((e) => {
									this._logService.debug("Unknown EXECUTE code: ", { code: e });
								})), this._parser.setOscHandlerFallback(((e, t, i) => {
									this._logService.debug("Unknown OSC code: ", {
										identifier: e,
										action: t,
										data: i
									});
								})), this._parser.setDcsHandlerFallback(((e, t, i) => {
									"HOOK" === t && (i = i.toArray()), this._logService.debug("Unknown DCS code: ", {
										identifier: this._parser.identToString(e),
										action: t,
										payload: i
									});
								})), this._parser.setPrintHandler(((e, t, i) => this.print(e, t, i))), this._parser.registerCsiHandler({ final: "@" }, ((e) => this.insertChars(e))), this._parser.registerCsiHandler({
									intermediates: " ",
									final: "@"
								}, ((e) => this.scrollLeft(e))), this._parser.registerCsiHandler({ final: "A" }, ((e) => this.cursorUp(e))), this._parser.registerCsiHandler({
									intermediates: " ",
									final: "A"
								}, ((e) => this.scrollRight(e))), this._parser.registerCsiHandler({ final: "B" }, ((e) => this.cursorDown(e))), this._parser.registerCsiHandler({ final: "C" }, ((e) => this.cursorForward(e))), this._parser.registerCsiHandler({ final: "D" }, ((e) => this.cursorBackward(e))), this._parser.registerCsiHandler({ final: "E" }, ((e) => this.cursorNextLine(e))), this._parser.registerCsiHandler({ final: "F" }, ((e) => this.cursorPrecedingLine(e))), this._parser.registerCsiHandler({ final: "G" }, ((e) => this.cursorCharAbsolute(e))), this._parser.registerCsiHandler({ final: "H" }, ((e) => this.cursorPosition(e))), this._parser.registerCsiHandler({ final: "I" }, ((e) => this.cursorForwardTab(e))), this._parser.registerCsiHandler({ final: "J" }, ((e) => this.eraseInDisplay(e, !1))), this._parser.registerCsiHandler({
									prefix: "?",
									final: "J"
								}, ((e) => this.eraseInDisplay(e, !0))), this._parser.registerCsiHandler({ final: "K" }, ((e) => this.eraseInLine(e, !1))), this._parser.registerCsiHandler({
									prefix: "?",
									final: "K"
								}, ((e) => this.eraseInLine(e, !0))), this._parser.registerCsiHandler({ final: "L" }, ((e) => this.insertLines(e))), this._parser.registerCsiHandler({ final: "M" }, ((e) => this.deleteLines(e))), this._parser.registerCsiHandler({ final: "P" }, ((e) => this.deleteChars(e))), this._parser.registerCsiHandler({ final: "S" }, ((e) => this.scrollUp(e))), this._parser.registerCsiHandler({ final: "T" }, ((e) => this.scrollDown(e))), this._parser.registerCsiHandler({ final: "X" }, ((e) => this.eraseChars(e))), this._parser.registerCsiHandler({ final: "Z" }, ((e) => this.cursorBackwardTab(e))), this._parser.registerCsiHandler({ final: "`" }, ((e) => this.charPosAbsolute(e))), this._parser.registerCsiHandler({ final: "a" }, ((e) => this.hPositionRelative(e))), this._parser.registerCsiHandler({ final: "b" }, ((e) => this.repeatPrecedingCharacter(e))), this._parser.registerCsiHandler({ final: "c" }, ((e) => this.sendDeviceAttributesPrimary(e))), this._parser.registerCsiHandler({
									prefix: ">",
									final: "c"
								}, ((e) => this.sendDeviceAttributesSecondary(e))), this._parser.registerCsiHandler({ final: "d" }, ((e) => this.linePosAbsolute(e))), this._parser.registerCsiHandler({ final: "e" }, ((e) => this.vPositionRelative(e))), this._parser.registerCsiHandler({ final: "f" }, ((e) => this.hVPosition(e))), this._parser.registerCsiHandler({ final: "g" }, ((e) => this.tabClear(e))), this._parser.registerCsiHandler({ final: "h" }, ((e) => this.setMode(e))), this._parser.registerCsiHandler({
									prefix: "?",
									final: "h"
								}, ((e) => this.setModePrivate(e))), this._parser.registerCsiHandler({ final: "l" }, ((e) => this.resetMode(e))), this._parser.registerCsiHandler({
									prefix: "?",
									final: "l"
								}, ((e) => this.resetModePrivate(e))), this._parser.registerCsiHandler({ final: "m" }, ((e) => this.charAttributes(e))), this._parser.registerCsiHandler({ final: "n" }, ((e) => this.deviceStatus(e))), this._parser.registerCsiHandler({
									prefix: "?",
									final: "n"
								}, ((e) => this.deviceStatusPrivate(e))), this._parser.registerCsiHandler({
									intermediates: "!",
									final: "p"
								}, ((e) => this.softReset(e))), this._parser.registerCsiHandler({
									intermediates: " ",
									final: "q"
								}, ((e) => this.setCursorStyle(e))), this._parser.registerCsiHandler({ final: "r" }, ((e) => this.setScrollRegion(e))), this._parser.registerCsiHandler({ final: "s" }, ((e) => this.saveCursor(e))), this._parser.registerCsiHandler({ final: "t" }, ((e) => this.windowOptions(e))), this._parser.registerCsiHandler({ final: "u" }, ((e) => this.restoreCursor(e))), this._parser.registerCsiHandler({
									intermediates: "'",
									final: "}"
								}, ((e) => this.insertColumns(e))), this._parser.registerCsiHandler({
									intermediates: "'",
									final: "~"
								}, ((e) => this.deleteColumns(e))), this._parser.registerCsiHandler({
									intermediates: "\"",
									final: "q"
								}, ((e) => this.selectProtected(e))), this._parser.registerCsiHandler({
									intermediates: "$",
									final: "p"
								}, ((e) => this.requestMode(e, !0))), this._parser.registerCsiHandler({
									prefix: "?",
									intermediates: "$",
									final: "p"
								}, ((e) => this.requestMode(e, !1))), this._parser.setExecuteHandler(n.C0.BEL, (() => this.bell())), this._parser.setExecuteHandler(n.C0.LF, (() => this.lineFeed())), this._parser.setExecuteHandler(n.C0.VT, (() => this.lineFeed())), this._parser.setExecuteHandler(n.C0.FF, (() => this.lineFeed())), this._parser.setExecuteHandler(n.C0.CR, (() => this.carriageReturn())), this._parser.setExecuteHandler(n.C0.BS, (() => this.backspace())), this._parser.setExecuteHandler(n.C0.HT, (() => this.tab())), this._parser.setExecuteHandler(n.C0.SO, (() => this.shiftOut())), this._parser.setExecuteHandler(n.C0.SI, (() => this.shiftIn())), this._parser.setExecuteHandler(n.C1.IND, (() => this.index())), this._parser.setExecuteHandler(n.C1.NEL, (() => this.nextLine())), this._parser.setExecuteHandler(n.C1.HTS, (() => this.tabSet())), this._parser.registerOscHandler(0, new g.OscHandler(((e) => (this.setTitle(e), this.setIconName(e), !0)))), this._parser.registerOscHandler(1, new g.OscHandler(((e) => this.setIconName(e)))), this._parser.registerOscHandler(2, new g.OscHandler(((e) => this.setTitle(e)))), this._parser.registerOscHandler(4, new g.OscHandler(((e) => this.setOrReportIndexedColor(e)))), this._parser.registerOscHandler(8, new g.OscHandler(((e) => this.setHyperlink(e)))), this._parser.registerOscHandler(10, new g.OscHandler(((e) => this.setOrReportFgColor(e)))), this._parser.registerOscHandler(11, new g.OscHandler(((e) => this.setOrReportBgColor(e)))), this._parser.registerOscHandler(12, new g.OscHandler(((e) => this.setOrReportCursorColor(e)))), this._parser.registerOscHandler(104, new g.OscHandler(((e) => this.restoreIndexedColor(e)))), this._parser.registerOscHandler(110, new g.OscHandler(((e) => this.restoreFgColor(e)))), this._parser.registerOscHandler(111, new g.OscHandler(((e) => this.restoreBgColor(e)))), this._parser.registerOscHandler(112, new g.OscHandler(((e) => this.restoreCursorColor(e)))), this._parser.registerEscHandler({ final: "7" }, (() => this.saveCursor())), this._parser.registerEscHandler({ final: "8" }, (() => this.restoreCursor())), this._parser.registerEscHandler({ final: "D" }, (() => this.index())), this._parser.registerEscHandler({ final: "E" }, (() => this.nextLine())), this._parser.registerEscHandler({ final: "H" }, (() => this.tabSet())), this._parser.registerEscHandler({ final: "M" }, (() => this.reverseIndex())), this._parser.registerEscHandler({ final: "=" }, (() => this.keypadApplicationMode())), this._parser.registerEscHandler({ final: ">" }, (() => this.keypadNumericMode())), this._parser.registerEscHandler({ final: "c" }, (() => this.fullReset())), this._parser.registerEscHandler({ final: "n" }, (() => this.setgLevel(2))), this._parser.registerEscHandler({ final: "o" }, (() => this.setgLevel(3))), this._parser.registerEscHandler({ final: "|" }, (() => this.setgLevel(3))), this._parser.registerEscHandler({ final: "}" }, (() => this.setgLevel(2))), this._parser.registerEscHandler({ final: "~" }, (() => this.setgLevel(1))), this._parser.registerEscHandler({
									intermediates: "%",
									final: "@"
								}, (() => this.selectDefaultCharset())), this._parser.registerEscHandler({
									intermediates: "%",
									final: "G"
								}, (() => this.selectDefaultCharset()));
								for (const e in o.CHARSETS) this._parser.registerEscHandler({
									intermediates: "(",
									final: e
								}, (() => this.selectCharset("(" + e))), this._parser.registerEscHandler({
									intermediates: ")",
									final: e
								}, (() => this.selectCharset(")" + e))), this._parser.registerEscHandler({
									intermediates: "*",
									final: e
								}, (() => this.selectCharset("*" + e))), this._parser.registerEscHandler({
									intermediates: "+",
									final: e
								}, (() => this.selectCharset("+" + e))), this._parser.registerEscHandler({
									intermediates: "-",
									final: e
								}, (() => this.selectCharset("-" + e))), this._parser.registerEscHandler({
									intermediates: ".",
									final: e
								}, (() => this.selectCharset("." + e))), this._parser.registerEscHandler({
									intermediates: "/",
									final: e
								}, (() => this.selectCharset("/" + e)));
								this._parser.registerEscHandler({
									intermediates: "#",
									final: "8"
								}, (() => this.screenAlignmentPattern())), this._parser.setErrorHandler(((e) => (this._logService.error("Parsing error: ", e), e))), this._parser.registerDcsHandler({
									intermediates: "$",
									final: "q"
								}, new m.DcsHandler(((e, t) => this.requestStatusString(e, t))));
							}
							_preserveStack(e, t, i, s) {
								this._parseStack.paused = !0, this._parseStack.cursorStartX = e, this._parseStack.cursorStartY = t, this._parseStack.decodedLength = i, this._parseStack.position = s;
							}
							_logSlowResolvingAsync(e) {
								this._logService.logLevel <= f.LogLevelEnum.WARN && Promise.race([e, new Promise(((e, t) => setTimeout((() => t("#SLOW_TIMEOUT")), 5e3)))]).catch(((e) => {
									if ("#SLOW_TIMEOUT" !== e) throw e;
									console.warn("async parser handler taking longer than 5000 ms");
								}));
							}
							_getCurrentLinkId() {
								return this._curAttrData.extended.urlId;
							}
							parse(e, t) {
								let i, s = this._activeBuffer.x, r = this._activeBuffer.y, n = 0;
								const o = this._parseStack.paused;
								if (o) {
									if (i = this._parser.parse(this._parseBuffer, this._parseStack.decodedLength, t)) return this._logSlowResolvingAsync(i), i;
									s = this._parseStack.cursorStartX, r = this._parseStack.cursorStartY, this._parseStack.paused = !1, e.length > C && (n = this._parseStack.position + C);
								}
								if (this._logService.logLevel <= f.LogLevelEnum.DEBUG && this._logService.debug("parsing data " + ("string" == typeof e ? ` "${e}"` : ` "${Array.prototype.map.call(e, ((e) => String.fromCharCode(e))).join("")}"`)), this._logService.logLevel === f.LogLevelEnum.TRACE && this._logService.trace("parsing data (codes)", "string" == typeof e ? e.split("").map(((e) => e.charCodeAt(0))) : e), this._parseBuffer.length < e.length && this._parseBuffer.length < C && (this._parseBuffer = new Uint32Array(Math.min(e.length, C))), o || this._dirtyRowTracker.clearRange(), e.length > C) for (let t = n; t < e.length; t += C) {
									const n = t + C < e.length ? t + C : e.length, o = "string" == typeof e ? this._stringDecoder.decode(e.substring(t, n), this._parseBuffer) : this._utf8Decoder.decode(e.subarray(t, n), this._parseBuffer);
									if (i = this._parser.parse(this._parseBuffer, o)) return this._preserveStack(s, r, o, t), this._logSlowResolvingAsync(i), i;
								}
								else if (!o) {
									const t = "string" == typeof e ? this._stringDecoder.decode(e, this._parseBuffer) : this._utf8Decoder.decode(e, this._parseBuffer);
									if (i = this._parser.parse(this._parseBuffer, t)) return this._preserveStack(s, r, t, 0), this._logSlowResolvingAsync(i), i;
								}
								this._activeBuffer.x === s && this._activeBuffer.y === r || this._onCursorMove.fire();
								const a = this._dirtyRowTracker.end + (this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp), l = this._dirtyRowTracker.start + (this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp);
								l < this._bufferService.rows && this._onRequestRefreshRows.fire({
									start: Math.min(l, this._bufferService.rows - 1),
									end: Math.min(a, this._bufferService.rows - 1)
								});
							}
							print(e, t, i) {
								let s, r;
								const n = this._charsetService.charset, o = this._optionsService.rawOptions.screenReaderMode, a = this._bufferService.cols, l = this._coreService.decPrivateModes.wraparound, u = this._coreService.modes.insertMode, _ = this._curAttrData;
								let f = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
								this._dirtyRowTracker.markDirty(this._activeBuffer.y), this._activeBuffer.x && i - t > 0 && 2 === f.getWidth(this._activeBuffer.x - 1) && f.setCellFromCodepoint(this._activeBuffer.x - 1, 0, 1, _);
								let g = this._parser.precedingJoinState;
								for (let m = t; m < i; ++m) {
									if (s = e[m], s < 127 && n) {
										const e = n[String.fromCharCode(s)];
										e && (s = e.charCodeAt(0));
									}
									const t = this._unicodeService.charProperties(s, g);
									r = p.UnicodeService.extractWidth(t);
									const i = p.UnicodeService.extractShouldJoin(t), v = i ? p.UnicodeService.extractWidth(g) : 0;
									if (g = t, o && this._onA11yChar.fire((0, h.stringFromCodePoint)(s)), this._getCurrentLinkId() && this._oscLinkService.addLineToLink(this._getCurrentLinkId(), this._activeBuffer.ybase + this._activeBuffer.y), this._activeBuffer.x + r - v > a) {
										if (l) {
											const e = f;
											let t = this._activeBuffer.x - v;
											for (this._activeBuffer.x = v, this._activeBuffer.y++, this._activeBuffer.y === this._activeBuffer.scrollBottom + 1 ? (this._activeBuffer.y--, this._bufferService.scroll(this._eraseAttrData(), !0)) : (this._activeBuffer.y >= this._bufferService.rows && (this._activeBuffer.y = this._bufferService.rows - 1), this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y).isWrapped = !0), f = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y), v > 0 && f instanceof c.BufferLine && f.copyCellsFrom(e, t, 0, v, !1); t < a;) e.setCellFromCodepoint(t++, 0, 1, _);
										} else if (this._activeBuffer.x = a - 1, 2 === r) continue;
									}
									if (i && this._activeBuffer.x) {
										const e = f.getWidth(this._activeBuffer.x - 1) ? 1 : 2;
										f.addCodepointToCell(this._activeBuffer.x - e, s, r);
										for (let e = r - v; --e >= 0;) f.setCellFromCodepoint(this._activeBuffer.x++, 0, 0, _);
									} else if (u && (f.insertCells(this._activeBuffer.x, r - v, this._activeBuffer.getNullCell(_)), 2 === f.getWidth(a - 1) && f.setCellFromCodepoint(a - 1, d.NULL_CELL_CODE, d.NULL_CELL_WIDTH, _)), f.setCellFromCodepoint(this._activeBuffer.x++, s, r, _), r > 0) for (; --r;) f.setCellFromCodepoint(this._activeBuffer.x++, 0, 0, _);
								}
								this._parser.precedingJoinState = g, this._activeBuffer.x < a && i - t > 0 && 0 === f.getWidth(this._activeBuffer.x) && !f.hasContent(this._activeBuffer.x) && f.setCellFromCodepoint(this._activeBuffer.x, 0, 1, _), this._dirtyRowTracker.markDirty(this._activeBuffer.y);
							}
							registerCsiHandler(e, t) {
								return "t" !== e.final || e.prefix || e.intermediates ? this._parser.registerCsiHandler(e, t) : this._parser.registerCsiHandler(e, ((e) => !y(e.params[0], this._optionsService.rawOptions.windowOptions) || t(e)));
							}
							registerDcsHandler(e, t) {
								return this._parser.registerDcsHandler(e, new m.DcsHandler(t));
							}
							registerEscHandler(e, t) {
								return this._parser.registerEscHandler(e, t);
							}
							registerOscHandler(e, t) {
								return this._parser.registerOscHandler(e, new g.OscHandler(t));
							}
							bell() {
								return this._onRequestBell.fire(), !0;
							}
							lineFeed() {
								return this._dirtyRowTracker.markDirty(this._activeBuffer.y), this._optionsService.rawOptions.convertEol && (this._activeBuffer.x = 0), this._activeBuffer.y++, this._activeBuffer.y === this._activeBuffer.scrollBottom + 1 ? (this._activeBuffer.y--, this._bufferService.scroll(this._eraseAttrData())) : this._activeBuffer.y >= this._bufferService.rows ? this._activeBuffer.y = this._bufferService.rows - 1 : this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y).isWrapped = !1, this._activeBuffer.x >= this._bufferService.cols && this._activeBuffer.x--, this._dirtyRowTracker.markDirty(this._activeBuffer.y), this._onLineFeed.fire(), !0;
							}
							carriageReturn() {
								return this._activeBuffer.x = 0, !0;
							}
							backspace() {
								if (!this._coreService.decPrivateModes.reverseWraparound) return this._restrictCursor(), this._activeBuffer.x > 0 && this._activeBuffer.x--, !0;
								if (this._restrictCursor(this._bufferService.cols), this._activeBuffer.x > 0) this._activeBuffer.x--;
								else if (0 === this._activeBuffer.x && this._activeBuffer.y > this._activeBuffer.scrollTop && this._activeBuffer.y <= this._activeBuffer.scrollBottom && this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y)?.isWrapped) {
									this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y).isWrapped = !1, this._activeBuffer.y--, this._activeBuffer.x = this._bufferService.cols - 1;
									const e = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
									e.hasWidth(this._activeBuffer.x) && !e.hasContent(this._activeBuffer.x) && this._activeBuffer.x--;
								}
								return this._restrictCursor(), !0;
							}
							tab() {
								if (this._activeBuffer.x >= this._bufferService.cols) return !0;
								const e = this._activeBuffer.x;
								return this._activeBuffer.x = this._activeBuffer.nextStop(), this._optionsService.rawOptions.screenReaderMode && this._onA11yTab.fire(this._activeBuffer.x - e), !0;
							}
							shiftOut() {
								return this._charsetService.setgLevel(1), !0;
							}
							shiftIn() {
								return this._charsetService.setgLevel(0), !0;
							}
							_restrictCursor(e = this._bufferService.cols - 1) {
								this._activeBuffer.x = Math.min(e, Math.max(0, this._activeBuffer.x)), this._activeBuffer.y = this._coreService.decPrivateModes.origin ? Math.min(this._activeBuffer.scrollBottom, Math.max(this._activeBuffer.scrollTop, this._activeBuffer.y)) : Math.min(this._bufferService.rows - 1, Math.max(0, this._activeBuffer.y)), this._dirtyRowTracker.markDirty(this._activeBuffer.y);
							}
							_setCursor(e, t) {
								this._dirtyRowTracker.markDirty(this._activeBuffer.y), this._coreService.decPrivateModes.origin ? (this._activeBuffer.x = e, this._activeBuffer.y = this._activeBuffer.scrollTop + t) : (this._activeBuffer.x = e, this._activeBuffer.y = t), this._restrictCursor(), this._dirtyRowTracker.markDirty(this._activeBuffer.y);
							}
							_moveCursor(e, t) {
								this._restrictCursor(), this._setCursor(this._activeBuffer.x + e, this._activeBuffer.y + t);
							}
							cursorUp(e) {
								const t = this._activeBuffer.y - this._activeBuffer.scrollTop;
								return t >= 0 ? this._moveCursor(0, -Math.min(t, e.params[0] || 1)) : this._moveCursor(0, -(e.params[0] || 1)), !0;
							}
							cursorDown(e) {
								const t = this._activeBuffer.scrollBottom - this._activeBuffer.y;
								return t >= 0 ? this._moveCursor(0, Math.min(t, e.params[0] || 1)) : this._moveCursor(0, e.params[0] || 1), !0;
							}
							cursorForward(e) {
								return this._moveCursor(e.params[0] || 1, 0), !0;
							}
							cursorBackward(e) {
								return this._moveCursor(-(e.params[0] || 1), 0), !0;
							}
							cursorNextLine(e) {
								return this.cursorDown(e), this._activeBuffer.x = 0, !0;
							}
							cursorPrecedingLine(e) {
								return this.cursorUp(e), this._activeBuffer.x = 0, !0;
							}
							cursorCharAbsolute(e) {
								return this._setCursor((e.params[0] || 1) - 1, this._activeBuffer.y), !0;
							}
							cursorPosition(e) {
								return this._setCursor(e.length >= 2 ? (e.params[1] || 1) - 1 : 0, (e.params[0] || 1) - 1), !0;
							}
							charPosAbsolute(e) {
								return this._setCursor((e.params[0] || 1) - 1, this._activeBuffer.y), !0;
							}
							hPositionRelative(e) {
								return this._moveCursor(e.params[0] || 1, 0), !0;
							}
							linePosAbsolute(e) {
								return this._setCursor(this._activeBuffer.x, (e.params[0] || 1) - 1), !0;
							}
							vPositionRelative(e) {
								return this._moveCursor(0, e.params[0] || 1), !0;
							}
							hVPosition(e) {
								return this.cursorPosition(e), !0;
							}
							tabClear(e) {
								const t = e.params[0];
								return 0 === t ? delete this._activeBuffer.tabs[this._activeBuffer.x] : 3 === t && (this._activeBuffer.tabs = {}), !0;
							}
							cursorForwardTab(e) {
								if (this._activeBuffer.x >= this._bufferService.cols) return !0;
								let t = e.params[0] || 1;
								for (; t--;) this._activeBuffer.x = this._activeBuffer.nextStop();
								return !0;
							}
							cursorBackwardTab(e) {
								if (this._activeBuffer.x >= this._bufferService.cols) return !0;
								let t = e.params[0] || 1;
								for (; t--;) this._activeBuffer.x = this._activeBuffer.prevStop();
								return !0;
							}
							selectProtected(e) {
								const t = e.params[0];
								return 1 === t && (this._curAttrData.bg |= 536870912), 2 !== t && 0 !== t || (this._curAttrData.bg &= -536870913), !0;
							}
							_eraseInBufferLine(e, t, i, s = !1, r = !1) {
								const n = this._activeBuffer.lines.get(this._activeBuffer.ybase + e);
								n.replaceCells(t, i, this._activeBuffer.getNullCell(this._eraseAttrData()), r), s && (n.isWrapped = !1);
							}
							_resetBufferLine(e, t = !1) {
								const i = this._activeBuffer.lines.get(this._activeBuffer.ybase + e);
								i && (i.fill(this._activeBuffer.getNullCell(this._eraseAttrData()), t), this._bufferService.buffer.clearMarkers(this._activeBuffer.ybase + e), i.isWrapped = !1);
							}
							eraseInDisplay(e, t = !1) {
								let i;
								switch (this._restrictCursor(this._bufferService.cols), e.params[0]) {
									case 0:
										for (i = this._activeBuffer.y, this._dirtyRowTracker.markDirty(i), this._eraseInBufferLine(i++, this._activeBuffer.x, this._bufferService.cols, 0 === this._activeBuffer.x, t); i < this._bufferService.rows; i++) this._resetBufferLine(i, t);
										this._dirtyRowTracker.markDirty(i);
										break;
									case 1:
										for (i = this._activeBuffer.y, this._dirtyRowTracker.markDirty(i), this._eraseInBufferLine(i, 0, this._activeBuffer.x + 1, !0, t), this._activeBuffer.x + 1 >= this._bufferService.cols && (this._activeBuffer.lines.get(i + 1).isWrapped = !1); i--;) this._resetBufferLine(i, t);
										this._dirtyRowTracker.markDirty(0);
										break;
									case 2:
										if (this._optionsService.rawOptions.scrollOnEraseInDisplay) {
											for (i = this._bufferService.rows, this._dirtyRowTracker.markRangeDirty(0, i - 1); i--;) if (this._activeBuffer.lines.get(this._activeBuffer.ybase + i)?.getTrimmedLength()) break;
											for (; i >= 0; i--) this._bufferService.scroll(this._eraseAttrData());
										} else {
											for (i = this._bufferService.rows, this._dirtyRowTracker.markDirty(i - 1); i--;) this._resetBufferLine(i, t);
											this._dirtyRowTracker.markDirty(0);
										}
										break;
									case 3:
										const e = this._activeBuffer.lines.length - this._bufferService.rows;
										e > 0 && (this._activeBuffer.lines.trimStart(e), this._activeBuffer.ybase = Math.max(this._activeBuffer.ybase - e, 0), this._activeBuffer.ydisp = Math.max(this._activeBuffer.ydisp - e, 0), this._onScroll.fire(0));
								}
								return !0;
							}
							eraseInLine(e, t = !1) {
								switch (this._restrictCursor(this._bufferService.cols), e.params[0]) {
									case 0:
										this._eraseInBufferLine(this._activeBuffer.y, this._activeBuffer.x, this._bufferService.cols, 0 === this._activeBuffer.x, t);
										break;
									case 1:
										this._eraseInBufferLine(this._activeBuffer.y, 0, this._activeBuffer.x + 1, !1, t);
										break;
									case 2: this._eraseInBufferLine(this._activeBuffer.y, 0, this._bufferService.cols, !0, t);
								}
								return this._dirtyRowTracker.markDirty(this._activeBuffer.y), !0;
							}
							insertLines(e) {
								this._restrictCursor();
								let t = e.params[0] || 1;
								if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return !0;
								const i = this._activeBuffer.ybase + this._activeBuffer.y, s = this._bufferService.rows - 1 - this._activeBuffer.scrollBottom, r = this._bufferService.rows - 1 + this._activeBuffer.ybase - s + 1;
								for (; t--;) this._activeBuffer.lines.splice(r - 1, 1), this._activeBuffer.lines.splice(i, 0, this._activeBuffer.getBlankLine(this._eraseAttrData()));
								return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.y, this._activeBuffer.scrollBottom), this._activeBuffer.x = 0, !0;
							}
							deleteLines(e) {
								this._restrictCursor();
								let t = e.params[0] || 1;
								if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return !0;
								const i = this._activeBuffer.ybase + this._activeBuffer.y;
								let s;
								for (s = this._bufferService.rows - 1 - this._activeBuffer.scrollBottom, s = this._bufferService.rows - 1 + this._activeBuffer.ybase - s; t--;) this._activeBuffer.lines.splice(i, 1), this._activeBuffer.lines.splice(s, 0, this._activeBuffer.getBlankLine(this._eraseAttrData()));
								return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.y, this._activeBuffer.scrollBottom), this._activeBuffer.x = 0, !0;
							}
							insertChars(e) {
								this._restrictCursor();
								const t = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
								return t && (t.insertCells(this._activeBuffer.x, e.params[0] || 1, this._activeBuffer.getNullCell(this._eraseAttrData())), this._dirtyRowTracker.markDirty(this._activeBuffer.y)), !0;
							}
							deleteChars(e) {
								this._restrictCursor();
								const t = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
								return t && (t.deleteCells(this._activeBuffer.x, e.params[0] || 1, this._activeBuffer.getNullCell(this._eraseAttrData())), this._dirtyRowTracker.markDirty(this._activeBuffer.y)), !0;
							}
							scrollUp(e) {
								let t = e.params[0] || 1;
								for (; t--;) this._activeBuffer.lines.splice(this._activeBuffer.ybase + this._activeBuffer.scrollTop, 1), this._activeBuffer.lines.splice(this._activeBuffer.ybase + this._activeBuffer.scrollBottom, 0, this._activeBuffer.getBlankLine(this._eraseAttrData()));
								return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), !0;
							}
							scrollDown(e) {
								let t = e.params[0] || 1;
								for (; t--;) this._activeBuffer.lines.splice(this._activeBuffer.ybase + this._activeBuffer.scrollBottom, 1), this._activeBuffer.lines.splice(this._activeBuffer.ybase + this._activeBuffer.scrollTop, 0, this._activeBuffer.getBlankLine(c.DEFAULT_ATTR_DATA));
								return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), !0;
							}
							scrollLeft(e) {
								if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return !0;
								const t = e.params[0] || 1;
								for (let e = this._activeBuffer.scrollTop; e <= this._activeBuffer.scrollBottom; ++e) {
									const i = this._activeBuffer.lines.get(this._activeBuffer.ybase + e);
									i.deleteCells(0, t, this._activeBuffer.getNullCell(this._eraseAttrData())), i.isWrapped = !1;
								}
								return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), !0;
							}
							scrollRight(e) {
								if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return !0;
								const t = e.params[0] || 1;
								for (let e = this._activeBuffer.scrollTop; e <= this._activeBuffer.scrollBottom; ++e) {
									const i = this._activeBuffer.lines.get(this._activeBuffer.ybase + e);
									i.insertCells(0, t, this._activeBuffer.getNullCell(this._eraseAttrData())), i.isWrapped = !1;
								}
								return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), !0;
							}
							insertColumns(e) {
								if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return !0;
								const t = e.params[0] || 1;
								for (let e = this._activeBuffer.scrollTop; e <= this._activeBuffer.scrollBottom; ++e) {
									const i = this._activeBuffer.lines.get(this._activeBuffer.ybase + e);
									i.insertCells(this._activeBuffer.x, t, this._activeBuffer.getNullCell(this._eraseAttrData())), i.isWrapped = !1;
								}
								return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), !0;
							}
							deleteColumns(e) {
								if (this._activeBuffer.y > this._activeBuffer.scrollBottom || this._activeBuffer.y < this._activeBuffer.scrollTop) return !0;
								const t = e.params[0] || 1;
								for (let e = this._activeBuffer.scrollTop; e <= this._activeBuffer.scrollBottom; ++e) {
									const i = this._activeBuffer.lines.get(this._activeBuffer.ybase + e);
									i.deleteCells(this._activeBuffer.x, t, this._activeBuffer.getNullCell(this._eraseAttrData())), i.isWrapped = !1;
								}
								return this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom), !0;
							}
							eraseChars(e) {
								this._restrictCursor();
								const t = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y);
								return t && (t.replaceCells(this._activeBuffer.x, this._activeBuffer.x + (e.params[0] || 1), this._activeBuffer.getNullCell(this._eraseAttrData())), this._dirtyRowTracker.markDirty(this._activeBuffer.y)), !0;
							}
							repeatPrecedingCharacter(e) {
								const t = this._parser.precedingJoinState;
								if (!t) return !0;
								const i = e.params[0] || 1, s = p.UnicodeService.extractWidth(t), r = this._activeBuffer.x - s, n = this._activeBuffer.lines.get(this._activeBuffer.ybase + this._activeBuffer.y).getString(r), o = new Uint32Array(n.length * i);
								let a = 0;
								for (let e = 0; e < n.length;) {
									const t = n.codePointAt(e) || 0;
									o[a++] = t, e += t > 65535 ? 2 : 1;
								}
								let l = a;
								for (let e = 1; e < i; ++e) o.copyWithin(l, 0, a), l += a;
								return this.print(o, 0, l), !0;
							}
							sendDeviceAttributesPrimary(e) {
								return e.params[0] > 0 || (this._is("xterm") || this._is("rxvt-unicode") || this._is("screen") ? this._coreService.triggerDataEvent(n.C0.ESC + "[?1;2c") : this._is("linux") && this._coreService.triggerDataEvent(n.C0.ESC + "[?6c")), !0;
							}
							sendDeviceAttributesSecondary(e) {
								return e.params[0] > 0 || (this._is("xterm") ? this._coreService.triggerDataEvent(n.C0.ESC + "[>0;276;0c") : this._is("rxvt-unicode") ? this._coreService.triggerDataEvent(n.C0.ESC + "[>85;95;0c") : this._is("linux") ? this._coreService.triggerDataEvent(e.params[0] + "c") : this._is("screen") && this._coreService.triggerDataEvent(n.C0.ESC + "[>83;40003;0c")), !0;
							}
							_is(e) {
								return 0 === (this._optionsService.rawOptions.termName + "").indexOf(e);
							}
							setMode(e) {
								for (let t = 0; t < e.length; t++) switch (e.params[t]) {
									case 4:
										this._coreService.modes.insertMode = !0;
										break;
									case 20: this._optionsService.options.convertEol = !0;
								}
								return !0;
							}
							setModePrivate(e) {
								for (let t = 0; t < e.length; t++) switch (e.params[t]) {
									case 1:
										this._coreService.decPrivateModes.applicationCursorKeys = !0;
										break;
									case 2:
										this._charsetService.setgCharset(0, o.DEFAULT_CHARSET), this._charsetService.setgCharset(1, o.DEFAULT_CHARSET), this._charsetService.setgCharset(2, o.DEFAULT_CHARSET), this._charsetService.setgCharset(3, o.DEFAULT_CHARSET);
										break;
									case 3:
										this._optionsService.rawOptions.windowOptions.setWinLines && (this._bufferService.resize(132, this._bufferService.rows), this._onRequestReset.fire());
										break;
									case 6:
										this._coreService.decPrivateModes.origin = !0, this._setCursor(0, 0);
										break;
									case 7:
										this._coreService.decPrivateModes.wraparound = !0;
										break;
									case 12:
										this._optionsService.options.cursorBlink = !0;
										break;
									case 45:
										this._coreService.decPrivateModes.reverseWraparound = !0;
										break;
									case 66:
										this._logService.debug("Serial port requested application keypad."), this._coreService.decPrivateModes.applicationKeypad = !0, this._onRequestSyncScrollBar.fire();
										break;
									case 9:
										this._coreMouseService.activeProtocol = "X10";
										break;
									case 1e3:
										this._coreMouseService.activeProtocol = "VT200";
										break;
									case 1002:
										this._coreMouseService.activeProtocol = "DRAG";
										break;
									case 1003:
										this._coreMouseService.activeProtocol = "ANY";
										break;
									case 1004:
										this._coreService.decPrivateModes.sendFocus = !0, this._onRequestSendFocus.fire();
										break;
									case 1005:
										this._logService.debug("DECSET 1005 not supported (see #2507)");
										break;
									case 1006:
										this._coreMouseService.activeEncoding = "SGR";
										break;
									case 1015:
										this._logService.debug("DECSET 1015 not supported (see #2507)");
										break;
									case 1016:
										this._coreMouseService.activeEncoding = "SGR_PIXELS";
										break;
									case 25:
										this._coreService.isCursorHidden = !1;
										break;
									case 1048:
										this.saveCursor();
										break;
									case 1049: this.saveCursor();
									case 47:
									case 1047:
										this._bufferService.buffers.activateAltBuffer(this._eraseAttrData()), this._coreService.isCursorInitialized = !0, this._onRequestRefreshRows.fire(void 0), this._onRequestSyncScrollBar.fire();
										break;
									case 2004:
										this._coreService.decPrivateModes.bracketedPasteMode = !0;
										break;
									case 2026: this._coreService.decPrivateModes.synchronizedOutput = !0;
								}
								return !0;
							}
							resetMode(e) {
								for (let t = 0; t < e.length; t++) switch (e.params[t]) {
									case 4:
										this._coreService.modes.insertMode = !1;
										break;
									case 20: this._optionsService.options.convertEol = !1;
								}
								return !0;
							}
							resetModePrivate(e) {
								for (let t = 0; t < e.length; t++) switch (e.params[t]) {
									case 1:
										this._coreService.decPrivateModes.applicationCursorKeys = !1;
										break;
									case 3:
										this._optionsService.rawOptions.windowOptions.setWinLines && (this._bufferService.resize(80, this._bufferService.rows), this._onRequestReset.fire());
										break;
									case 6:
										this._coreService.decPrivateModes.origin = !1, this._setCursor(0, 0);
										break;
									case 7:
										this._coreService.decPrivateModes.wraparound = !1;
										break;
									case 12:
										this._optionsService.options.cursorBlink = !1;
										break;
									case 45:
										this._coreService.decPrivateModes.reverseWraparound = !1;
										break;
									case 66:
										this._logService.debug("Switching back to normal keypad."), this._coreService.decPrivateModes.applicationKeypad = !1, this._onRequestSyncScrollBar.fire();
										break;
									case 9:
									case 1e3:
									case 1002:
									case 1003:
										this._coreMouseService.activeProtocol = "NONE";
										break;
									case 1004:
										this._coreService.decPrivateModes.sendFocus = !1;
										break;
									case 1005:
										this._logService.debug("DECRST 1005 not supported (see #2507)");
										break;
									case 1006:
									case 1016:
										this._coreMouseService.activeEncoding = "DEFAULT";
										break;
									case 1015:
										this._logService.debug("DECRST 1015 not supported (see #2507)");
										break;
									case 25:
										this._coreService.isCursorHidden = !0;
										break;
									case 1048:
										this.restoreCursor();
										break;
									case 1049:
									case 47:
									case 1047:
										this._bufferService.buffers.activateNormalBuffer(), 1049 === e.params[t] && this.restoreCursor(), this._coreService.isCursorInitialized = !0, this._onRequestRefreshRows.fire(void 0), this._onRequestSyncScrollBar.fire();
										break;
									case 2004:
										this._coreService.decPrivateModes.bracketedPasteMode = !1;
										break;
									case 2026: this._coreService.decPrivateModes.synchronizedOutput = !1, this._onRequestRefreshRows.fire(void 0);
								}
								return !0;
							}
							requestMode(e, t) {
								const i = this._coreService.decPrivateModes, { activeProtocol: s, activeEncoding: r } = this._coreMouseService, o = this._coreService, { buffers: a, cols: l } = this._bufferService, { active: h, alt: c } = a, d = this._optionsService.rawOptions, u = (e) => e ? 1 : 2, _ = e.params[0];
								return f = _, p = t ? 2 === _ ? 4 : 4 === _ ? u(o.modes.insertMode) : 12 === _ ? 3 : 20 === _ ? u(d.convertEol) : 0 : 1 === _ ? u(i.applicationCursorKeys) : 3 === _ ? d.windowOptions.setWinLines ? 80 === l ? 2 : 132 === l ? 1 : 0 : 0 : 6 === _ ? u(i.origin) : 7 === _ ? u(i.wraparound) : 8 === _ ? 3 : 9 === _ ? u("X10" === s) : 12 === _ ? u(d.cursorBlink) : 25 === _ ? u(!o.isCursorHidden) : 45 === _ ? u(i.reverseWraparound) : 66 === _ ? u(i.applicationKeypad) : 67 === _ ? 4 : 1e3 === _ ? u("VT200" === s) : 1002 === _ ? u("DRAG" === s) : 1003 === _ ? u("ANY" === s) : 1004 === _ ? u(i.sendFocus) : 1005 === _ ? 4 : 1006 === _ ? u("SGR" === r) : 1015 === _ ? 4 : 1016 === _ ? u("SGR_PIXELS" === r) : 1048 === _ ? 1 : 47 === _ || 1047 === _ || 1049 === _ ? u(h === c) : 2004 === _ ? u(i.bracketedPasteMode) : 2026 === _ ? u(i.synchronizedOutput) : 0, o.triggerDataEvent(`${n.C0.ESC}[${t ? "" : "?"}${f};${p}$y`), !0;
								var f, p;
							}
							_updateAttrColor(e, t, i, s, r) {
								return 2 === t ? (e |= 50331648, e &= -16777216, e |= _.AttributeData.fromColorRGB([
									i,
									s,
									r
								])) : 5 === t && (e &= -50331904, e |= 33554432 | 255 & i), e;
							}
							_extractColor(e, t, i) {
								const s = [
									0,
									0,
									-1,
									0,
									0,
									0
								];
								let r = 0, n = 0;
								do {
									if (s[n + r] = e.params[t + n], e.hasSubParams(t + n)) {
										const i = e.getSubParams(t + n);
										let o = 0;
										do
											5 === s[1] && (r = 1), s[n + o + 1 + r] = i[o];
										while (++o < i.length && o + n + 1 + r < s.length);
										break;
									}
									if (5 === s[1] && n + r >= 2 || 2 === s[1] && n + r >= 5) break;
									s[1] && (r = 1);
								} while (++n + t < e.length && n + r < s.length);
								for (let e = 2; e < s.length; ++e) -1 === s[e] && (s[e] = 0);
								switch (s[0]) {
									case 38:
										i.fg = this._updateAttrColor(i.fg, s[1], s[3], s[4], s[5]);
										break;
									case 48:
										i.bg = this._updateAttrColor(i.bg, s[1], s[3], s[4], s[5]);
										break;
									case 58: i.extended = i.extended.clone(), i.extended.underlineColor = this._updateAttrColor(i.extended.underlineColor, s[1], s[3], s[4], s[5]);
								}
								return n;
							}
							_processUnderline(e, t) {
								t.extended = t.extended.clone(), (!~e || e > 5) && (e = 1), t.extended.underlineStyle = e, t.fg |= 268435456, 0 === e && (t.fg &= -268435457), t.updateExtended();
							}
							_processSGR0(e) {
								e.fg = c.DEFAULT_ATTR_DATA.fg, e.bg = c.DEFAULT_ATTR_DATA.bg, e.extended = e.extended.clone(), e.extended.underlineStyle = 0, e.extended.underlineColor &= -67108864, e.updateExtended();
							}
							charAttributes(e) {
								if (1 === e.length && 0 === e.params[0]) return this._processSGR0(this._curAttrData), !0;
								const t = e.length;
								let i;
								const s = this._curAttrData;
								for (let r = 0; r < t; r++) i = e.params[r], i >= 30 && i <= 37 ? (s.fg &= -50331904, s.fg |= 16777216 | i - 30) : i >= 40 && i <= 47 ? (s.bg &= -50331904, s.bg |= 16777216 | i - 40) : i >= 90 && i <= 97 ? (s.fg &= -50331904, s.fg |= 16777224 | i - 90) : i >= 100 && i <= 107 ? (s.bg &= -50331904, s.bg |= 16777224 | i - 100) : 0 === i ? this._processSGR0(s) : 1 === i ? s.fg |= 134217728 : 3 === i ? s.bg |= 67108864 : 4 === i ? (s.fg |= 268435456, this._processUnderline(e.hasSubParams(r) ? e.getSubParams(r)[0] : 1, s)) : 5 === i ? s.fg |= 536870912 : 7 === i ? s.fg |= 67108864 : 8 === i ? s.fg |= 1073741824 : 9 === i ? s.fg |= 2147483648 : 2 === i ? s.bg |= 134217728 : 21 === i ? this._processUnderline(2, s) : 22 === i ? (s.fg &= -134217729, s.bg &= -134217729) : 23 === i ? s.bg &= -67108865 : 24 === i ? (s.fg &= -268435457, this._processUnderline(0, s)) : 25 === i ? s.fg &= -536870913 : 27 === i ? s.fg &= -67108865 : 28 === i ? s.fg &= -1073741825 : 29 === i ? s.fg &= 2147483647 : 39 === i ? (s.fg &= -67108864, s.fg |= 16777215 & c.DEFAULT_ATTR_DATA.fg) : 49 === i ? (s.bg &= -67108864, s.bg |= 16777215 & c.DEFAULT_ATTR_DATA.bg) : 38 === i || 48 === i || 58 === i ? r += this._extractColor(e, r, s) : 53 === i ? s.bg |= 1073741824 : 55 === i ? s.bg &= -1073741825 : 59 === i ? (s.extended = s.extended.clone(), s.extended.underlineColor = -1, s.updateExtended()) : 100 === i ? (s.fg &= -67108864, s.fg |= 16777215 & c.DEFAULT_ATTR_DATA.fg, s.bg &= -67108864, s.bg |= 16777215 & c.DEFAULT_ATTR_DATA.bg) : this._logService.debug("Unknown SGR attribute: %d.", i);
								return !0;
							}
							deviceStatus(e) {
								switch (e.params[0]) {
									case 5:
										this._coreService.triggerDataEvent(`${n.C0.ESC}[0n`);
										break;
									case 6:
										const e = this._activeBuffer.y + 1, t = this._activeBuffer.x + 1;
										this._coreService.triggerDataEvent(`${n.C0.ESC}[${e};${t}R`);
								}
								return !0;
							}
							deviceStatusPrivate(e) {
								if (6 === e.params[0]) {
									const e = this._activeBuffer.y + 1, t = this._activeBuffer.x + 1;
									this._coreService.triggerDataEvent(`${n.C0.ESC}[?${e};${t}R`);
								}
								return !0;
							}
							softReset(e) {
								return this._coreService.isCursorHidden = !1, this._onRequestSyncScrollBar.fire(), this._activeBuffer.scrollTop = 0, this._activeBuffer.scrollBottom = this._bufferService.rows - 1, this._curAttrData = c.DEFAULT_ATTR_DATA.clone(), this._coreService.reset(), this._charsetService.reset(), this._activeBuffer.savedX = 0, this._activeBuffer.savedY = this._activeBuffer.ybase, this._activeBuffer.savedCurAttrData.fg = this._curAttrData.fg, this._activeBuffer.savedCurAttrData.bg = this._curAttrData.bg, this._activeBuffer.savedCharset = this._charsetService.charset, this._coreService.decPrivateModes.origin = !1, !0;
							}
							setCursorStyle(e) {
								const t = 0 === e.length ? 1 : e.params[0];
								if (0 === t) this._coreService.decPrivateModes.cursorStyle = void 0, this._coreService.decPrivateModes.cursorBlink = void 0;
								else {
									switch (t) {
										case 1:
										case 2:
											this._coreService.decPrivateModes.cursorStyle = "block";
											break;
										case 3:
										case 4:
											this._coreService.decPrivateModes.cursorStyle = "underline";
											break;
										case 5:
										case 6: this._coreService.decPrivateModes.cursorStyle = "bar";
									}
									const e = t % 2 == 1;
									this._coreService.decPrivateModes.cursorBlink = e;
								}
								return !0;
							}
							setScrollRegion(e) {
								const t = e.params[0] || 1;
								let i;
								return (e.length < 2 || (i = e.params[1]) > this._bufferService.rows || 0 === i) && (i = this._bufferService.rows), i > t && (this._activeBuffer.scrollTop = t - 1, this._activeBuffer.scrollBottom = i - 1, this._setCursor(0, 0)), !0;
							}
							windowOptions(e) {
								if (!y(e.params[0], this._optionsService.rawOptions.windowOptions)) return !0;
								const t = e.length > 1 ? e.params[1] : 0;
								switch (e.params[0]) {
									case 14:
										2 !== t && this._onRequestWindowsOptionsReport.fire(w.GET_WIN_SIZE_PIXELS);
										break;
									case 16:
										this._onRequestWindowsOptionsReport.fire(w.GET_CELL_SIZE_PIXELS);
										break;
									case 18:
										this._bufferService && this._coreService.triggerDataEvent(`${n.C0.ESC}[8;${this._bufferService.rows};${this._bufferService.cols}t`);
										break;
									case 22:
										0 !== t && 2 !== t || (this._windowTitleStack.push(this._windowTitle), this._windowTitleStack.length > 10 && this._windowTitleStack.shift()), 0 !== t && 1 !== t || (this._iconNameStack.push(this._iconName), this._iconNameStack.length > 10 && this._iconNameStack.shift());
										break;
									case 23: 0 !== t && 2 !== t || this._windowTitleStack.length && this.setTitle(this._windowTitleStack.pop()), 0 !== t && 1 !== t || this._iconNameStack.length && this.setIconName(this._iconNameStack.pop());
								}
								return !0;
							}
							saveCursor(e) {
								return this._activeBuffer.savedX = this._activeBuffer.x, this._activeBuffer.savedY = this._activeBuffer.ybase + this._activeBuffer.y, this._activeBuffer.savedCurAttrData.fg = this._curAttrData.fg, this._activeBuffer.savedCurAttrData.bg = this._curAttrData.bg, this._activeBuffer.savedCharset = this._charsetService.charset, !0;
							}
							restoreCursor(e) {
								return this._activeBuffer.x = this._activeBuffer.savedX || 0, this._activeBuffer.y = Math.max(this._activeBuffer.savedY - this._activeBuffer.ybase, 0), this._curAttrData.fg = this._activeBuffer.savedCurAttrData.fg, this._curAttrData.bg = this._activeBuffer.savedCurAttrData.bg, this._charsetService.charset = this._savedCharset, this._activeBuffer.savedCharset && (this._charsetService.charset = this._activeBuffer.savedCharset), this._restrictCursor(), !0;
							}
							setTitle(e) {
								return this._windowTitle = e, this._onTitleChange.fire(e), !0;
							}
							setIconName(e) {
								return this._iconName = e, !0;
							}
							setOrReportIndexedColor(e) {
								const t = [], i = e.split(";");
								for (; i.length > 1;) {
									const e = i.shift(), s = i.shift();
									if (/^\d+$/.exec(e)) {
										const i = parseInt(e);
										if (R(i)) if ("?" === s) t.push({
											type: 0,
											index: i
										});
										else {
											const e = (0, v.parseColor)(s);
											e && t.push({
												type: 1,
												index: i,
												color: e
											});
										}
									}
								}
								return t.length && this._onColor.fire(t), !0;
							}
							setHyperlink(e) {
								const t = e.indexOf(";");
								if (-1 === t) return !0;
								const i = e.slice(0, t).trim(), s = e.slice(t + 1);
								return s ? this._createHyperlink(i, s) : !i.trim() && this._finishHyperlink();
							}
							_createHyperlink(e, t) {
								this._getCurrentLinkId() && this._finishHyperlink();
								const i = e.split(":");
								let s;
								const r = i.findIndex(((e) => e.startsWith("id=")));
								return -1 !== r && (s = i[r].slice(3) || void 0), this._curAttrData.extended = this._curAttrData.extended.clone(), this._curAttrData.extended.urlId = this._oscLinkService.registerLink({
									id: s,
									uri: t
								}), this._curAttrData.updateExtended(), !0;
							}
							_finishHyperlink() {
								return this._curAttrData.extended = this._curAttrData.extended.clone(), this._curAttrData.extended.urlId = 0, this._curAttrData.updateExtended(), !0;
							}
							_setOrReportSpecialColor(e, t) {
								const i = e.split(";");
								for (let e = 0; e < i.length && !(t >= this._specialColors.length); ++e, ++t) if ("?" === i[e]) this._onColor.fire([{
									type: 0,
									index: this._specialColors[t]
								}]);
								else {
									const s = (0, v.parseColor)(i[e]);
									s && this._onColor.fire([{
										type: 1,
										index: this._specialColors[t],
										color: s
									}]);
								}
								return !0;
							}
							setOrReportFgColor(e) {
								return this._setOrReportSpecialColor(e, 0);
							}
							setOrReportBgColor(e) {
								return this._setOrReportSpecialColor(e, 1);
							}
							setOrReportCursorColor(e) {
								return this._setOrReportSpecialColor(e, 2);
							}
							restoreIndexedColor(e) {
								if (!e) return this._onColor.fire([{ type: 2 }]), !0;
								const t = [], i = e.split(";");
								for (let e = 0; e < i.length; ++e) if (/^\d+$/.exec(i[e])) {
									const s = parseInt(i[e]);
									R(s) && t.push({
										type: 2,
										index: s
									});
								}
								return t.length && this._onColor.fire(t), !0;
							}
							restoreFgColor(e) {
								return this._onColor.fire([{
									type: 2,
									index: 256
								}]), !0;
							}
							restoreBgColor(e) {
								return this._onColor.fire([{
									type: 2,
									index: 257
								}]), !0;
							}
							restoreCursorColor(e) {
								return this._onColor.fire([{
									type: 2,
									index: 258
								}]), !0;
							}
							nextLine() {
								return this._activeBuffer.x = 0, this.index(), !0;
							}
							keypadApplicationMode() {
								return this._logService.debug("Serial port requested application keypad."), this._coreService.decPrivateModes.applicationKeypad = !0, this._onRequestSyncScrollBar.fire(), !0;
							}
							keypadNumericMode() {
								return this._logService.debug("Switching back to normal keypad."), this._coreService.decPrivateModes.applicationKeypad = !1, this._onRequestSyncScrollBar.fire(), !0;
							}
							selectDefaultCharset() {
								return this._charsetService.setgLevel(0), this._charsetService.setgCharset(0, o.DEFAULT_CHARSET), !0;
							}
							selectCharset(e) {
								return 2 !== e.length ? (this.selectDefaultCharset(), !0) : ("/" === e[0] || this._charsetService.setgCharset(b[e[0]], o.CHARSETS[e[1]] || o.DEFAULT_CHARSET), !0);
							}
							index() {
								return this._restrictCursor(), this._activeBuffer.y++, this._activeBuffer.y === this._activeBuffer.scrollBottom + 1 ? (this._activeBuffer.y--, this._bufferService.scroll(this._eraseAttrData())) : this._activeBuffer.y >= this._bufferService.rows && (this._activeBuffer.y = this._bufferService.rows - 1), this._restrictCursor(), !0;
							}
							tabSet() {
								return this._activeBuffer.tabs[this._activeBuffer.x] = !0, !0;
							}
							reverseIndex() {
								if (this._restrictCursor(), this._activeBuffer.y === this._activeBuffer.scrollTop) {
									const e = this._activeBuffer.scrollBottom - this._activeBuffer.scrollTop;
									this._activeBuffer.lines.shiftElements(this._activeBuffer.ybase + this._activeBuffer.y, e, 1), this._activeBuffer.lines.set(this._activeBuffer.ybase + this._activeBuffer.y, this._activeBuffer.getBlankLine(this._eraseAttrData())), this._dirtyRowTracker.markRangeDirty(this._activeBuffer.scrollTop, this._activeBuffer.scrollBottom);
								} else this._activeBuffer.y--, this._restrictCursor();
								return !0;
							}
							fullReset() {
								return this._parser.reset(), this._onRequestReset.fire(), !0;
							}
							reset() {
								this._curAttrData = c.DEFAULT_ATTR_DATA.clone(), this._eraseAttrDataInternal = c.DEFAULT_ATTR_DATA.clone();
							}
							_eraseAttrData() {
								return this._eraseAttrDataInternal.bg &= -67108864, this._eraseAttrDataInternal.bg |= 67108863 & this._curAttrData.bg, this._eraseAttrDataInternal;
							}
							setgLevel(e) {
								return this._charsetService.setgLevel(e), !0;
							}
							screenAlignmentPattern() {
								const e = new u.CellData();
								e.content = 1 << 22 | "E".charCodeAt(0), e.fg = this._curAttrData.fg, e.bg = this._curAttrData.bg, this._setCursor(0, 0);
								for (let t = 0; t < this._bufferService.rows; ++t) {
									const i = this._activeBuffer.ybase + this._activeBuffer.y + t, s = this._activeBuffer.lines.get(i);
									s && (s.fill(e), s.isWrapped = !1);
								}
								return this._dirtyRowTracker.markAllDirty(), this._setCursor(0, 0), !0;
							}
							requestStatusString(e, t) {
								const i = this._bufferService.buffer, s = this._optionsService.rawOptions;
								return ((e) => (this._coreService.triggerDataEvent(`${n.C0.ESC}${e}${n.C0.ESC}\\`), !0))("\"q" === e ? `P1$r${this._curAttrData.isProtected() ? 1 : 0}"q` : "\"p" === e ? "P1$r61;1\"p" : "r" === e ? `P1$r${i.scrollTop + 1};${i.scrollBottom + 1}r` : "m" === e ? "P1$r0m" : " q" === e ? `P1$r${{
									block: 2,
									underline: 4,
									bar: 6
								}[s.cursorStyle] - (s.cursorBlink ? 1 : 0)} q` : "P0$r");
							}
							markRangeDirty(e, t) {
								this._dirtyRowTracker.markRangeDirty(e, t);
							}
						}
						t.InputHandler = D;
						let L = class {
							constructor(e) {
								this._bufferService = e, this.clearRange();
							}
							clearRange() {
								this.start = this._bufferService.buffer.y, this.end = this._bufferService.buffer.y;
							}
							markDirty(e) {
								e < this.start ? this.start = e : e > this.end && (this.end = e);
							}
							markRangeDirty(e, t) {
								e > t && (E = e, e = t, t = E), e < this.start && (this.start = e), t > this.end && (this.end = t);
							}
							markAllDirty() {
								this.markRangeDirty(0, this._bufferService.rows - 1);
							}
						};
						function R(e) {
							return 0 <= e && e < 256;
						}
						L = s([r(0, f.IBufferService)], L);
					},
					7710: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.FourKeyMap = t.TwoKeyMap = void 0;
						class i {
							constructor() {
								this._data = {};
							}
							set(e, t, i) {
								this._data[e] || (this._data[e] = {}), this._data[e][t] = i;
							}
							get(e, t) {
								return this._data[e] ? this._data[e][t] : void 0;
							}
							clear() {
								this._data = {};
							}
						}
						t.TwoKeyMap = i, t.FourKeyMap = class {
							constructor() {
								this._data = new i();
							}
							set(e, t, s, r, n) {
								this._data.get(e, t) || this._data.set(e, t, new i()), this._data.get(e, t).set(s, r, n);
							}
							get(e, t, i, s) {
								return this._data.get(e, t)?.get(i, s);
							}
							clear() {
								this._data.clear();
							}
						};
					},
					701: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.isChromeOS = t.isLinux = t.isWindows = t.isIphone = t.isIpad = t.isMac = t.isSafari = t.isLegacyEdge = t.isFirefox = t.isNode = void 0, t.getSafariVersion = function() {
							if (!t.isSafari) return 0;
							const e = i.match(/Version\/(\d+)/);
							return null === e || e.length < 2 ? 0 : parseInt(e[1]);
						}, t.isNode = "undefined" != typeof process && "title" in process;
						const i = t.isNode ? "node" : navigator.userAgent, s = t.isNode ? "node" : navigator.platform;
						t.isFirefox = i.includes("Firefox"), t.isLegacyEdge = i.includes("Edge"), t.isSafari = /^((?!chrome|android).)*safari/i.test(i), t.isMac = [
							"Macintosh",
							"MacIntel",
							"MacPPC",
							"Mac68K"
						].includes(s), t.isIpad = "iPad" === s, t.isIphone = "iPhone" === s, t.isWindows = [
							"Windows",
							"Win16",
							"Win32",
							"WinCE"
						].includes(s), t.isLinux = s.indexOf("Linux") >= 0, t.isChromeOS = /\bCrOS\b/.test(i);
					},
					3087: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.SortedList = void 0;
						const s = i(6168);
						let r = 0;
						t.SortedList = class {
							constructor(e) {
								this._getKey = e, this._array = [], this._insertedValues = [], this._flushInsertedTask = new s.IdleTaskQueue(), this._isFlushingInserted = !1, this._deletedIndices = [], this._flushDeletedTask = new s.IdleTaskQueue(), this._isFlushingDeleted = !1;
							}
							clear() {
								this._array.length = 0, this._insertedValues.length = 0, this._flushInsertedTask.clear(), this._isFlushingInserted = !1, this._deletedIndices.length = 0, this._flushDeletedTask.clear(), this._isFlushingDeleted = !1;
							}
							insert(e) {
								this._flushCleanupDeleted(), 0 === this._insertedValues.length && this._flushInsertedTask.enqueue((() => this._flushInserted())), this._insertedValues.push(e);
							}
							_flushInserted() {
								const e = this._insertedValues.sort(((e, t) => this._getKey(e) - this._getKey(t)));
								let t = 0, i = 0;
								const s = new Array(this._array.length + this._insertedValues.length);
								for (let r = 0; r < s.length; r++) i >= this._array.length || this._getKey(e[t]) <= this._getKey(this._array[i]) ? (s[r] = e[t], t++) : s[r] = this._array[i++];
								this._array = s, this._insertedValues.length = 0;
							}
							_flushCleanupInserted() {
								!this._isFlushingInserted && this._insertedValues.length > 0 && this._flushInsertedTask.flush();
							}
							delete(e) {
								if (this._flushCleanupInserted(), 0 === this._array.length) return !1;
								const t = this._getKey(e);
								if (void 0 === t) return !1;
								if (r = this._search(t), -1 === r) return !1;
								if (this._getKey(this._array[r]) !== t) return !1;
								do
									if (this._array[r] === e) return 0 === this._deletedIndices.length && this._flushDeletedTask.enqueue((() => this._flushDeleted())), this._deletedIndices.push(r), !0;
								while (++r < this._array.length && this._getKey(this._array[r]) === t);
								return !1;
							}
							_flushDeleted() {
								this._isFlushingDeleted = !0;
								const e = this._deletedIndices.sort(((e, t) => e - t));
								let t = 0;
								const i = new Array(this._array.length - e.length);
								let s = 0;
								for (let r = 0; r < this._array.length; r++) e[t] === r ? t++ : i[s++] = this._array[r];
								this._array = i, this._deletedIndices.length = 0, this._isFlushingDeleted = !1;
							}
							_flushCleanupDeleted() {
								!this._isFlushingDeleted && this._deletedIndices.length > 0 && this._flushDeletedTask.flush();
							}
							*getKeyIterator(e) {
								if (this._flushCleanupInserted(), this._flushCleanupDeleted(), 0 !== this._array.length && (r = this._search(e), !(r < 0 || r >= this._array.length) && this._getKey(this._array[r]) === e)) do
									yield this._array[r];
								while (++r < this._array.length && this._getKey(this._array[r]) === e);
							}
							forEachByKey(e, t) {
								if (this._flushCleanupInserted(), this._flushCleanupDeleted(), 0 !== this._array.length && (r = this._search(e), !(r < 0 || r >= this._array.length) && this._getKey(this._array[r]) === e)) do
									t(this._array[r]);
								while (++r < this._array.length && this._getKey(this._array[r]) === e);
							}
							values() {
								return this._flushCleanupInserted(), this._flushCleanupDeleted(), [...this._array].values();
							}
							_search(e) {
								let t = 0, i = this._array.length - 1;
								for (; i >= t;) {
									let s = t + i >> 1;
									const r = this._getKey(this._array[s]);
									if (r > e) i = s - 1;
									else {
										if (!(r < e)) {
											for (; s > 0 && this._getKey(this._array[s - 1]) === e;) s--;
											return s;
										}
										t = s + 1;
									}
								}
								return t;
							}
						};
					},
					6168: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.DebouncedIdleTask = t.IdleTaskQueue = t.PriorityTaskQueue = void 0;
						const s = i(701);
						class r {
							constructor() {
								this._tasks = [], this._i = 0;
							}
							enqueue(e) {
								this._tasks.push(e), this._start();
							}
							flush() {
								for (; this._i < this._tasks.length;) this._tasks[this._i]() || this._i++;
								this.clear();
							}
							clear() {
								this._idleCallback && (this._cancelCallback(this._idleCallback), this._idleCallback = void 0), this._i = 0, this._tasks.length = 0;
							}
							_start() {
								this._idleCallback || (this._idleCallback = this._requestCallback(this._process.bind(this)));
							}
							_process(e) {
								this._idleCallback = void 0;
								let t = 0, i = 0, s = e.timeRemaining(), r = 0;
								for (; this._i < this._tasks.length;) {
									if (t = performance.now(), this._tasks[this._i]() || this._i++, t = Math.max(1, performance.now() - t), i = Math.max(t, i), r = e.timeRemaining(), 1.5 * i > r) return s - t < -20 && console.warn(`task queue exceeded allotted deadline by ${Math.abs(Math.round(s - t))}ms`), void this._start();
									s = r;
								}
								this.clear();
							}
						}
						class n extends r {
							_requestCallback(e) {
								return setTimeout((() => e(this._createDeadline(16))));
							}
							_cancelCallback(e) {
								clearTimeout(e);
							}
							_createDeadline(e) {
								const t = performance.now() + e;
								return { timeRemaining: () => Math.max(0, t - performance.now()) };
							}
						}
						t.PriorityTaskQueue = n, t.IdleTaskQueue = !s.isNode && "requestIdleCallback" in window ? class extends r {
							_requestCallback(e) {
								return requestIdleCallback(e);
							}
							_cancelCallback(e) {
								cancelIdleCallback(e);
							}
						} : n, t.DebouncedIdleTask = class {
							constructor() {
								this._queue = new t.IdleTaskQueue();
							}
							set(e) {
								this._queue.clear(), this._queue.enqueue(e);
							}
							flush() {
								this._queue.flush();
							}
						};
					},
					5882: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.updateWindowsModeWrappedState = function(e) {
							const i = e.buffer.lines.get(e.buffer.ybase + e.buffer.y - 1)?.get(e.cols - 1), r = e.buffer.lines.get(e.buffer.ybase + e.buffer.y);
							r && i && (r.isWrapped = i[s.CHAR_DATA_CODE_INDEX] !== s.NULL_CELL_CODE && i[s.CHAR_DATA_CODE_INDEX] !== s.WHITESPACE_CELL_CODE);
						};
						const s = i(8938);
					},
					5451: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.ExtendedAttrs = t.AttributeData = void 0;
						class i {
							constructor() {
								this.fg = 0, this.bg = 0, this.extended = new s();
							}
							static toColorRGB(e) {
								return [
									e >>> 16 & 255,
									e >>> 8 & 255,
									255 & e
								];
							}
							static fromColorRGB(e) {
								return (255 & e[0]) << 16 | (255 & e[1]) << 8 | 255 & e[2];
							}
							clone() {
								const e = new i();
								return e.fg = this.fg, e.bg = this.bg, e.extended = this.extended.clone(), e;
							}
							isInverse() {
								return 67108864 & this.fg;
							}
							isBold() {
								return 134217728 & this.fg;
							}
							isUnderline() {
								return this.hasExtendedAttrs() && 0 !== this.extended.underlineStyle ? 1 : 268435456 & this.fg;
							}
							isBlink() {
								return 536870912 & this.fg;
							}
							isInvisible() {
								return 1073741824 & this.fg;
							}
							isItalic() {
								return 67108864 & this.bg;
							}
							isDim() {
								return 134217728 & this.bg;
							}
							isStrikethrough() {
								return 2147483648 & this.fg;
							}
							isProtected() {
								return 536870912 & this.bg;
							}
							isOverline() {
								return 1073741824 & this.bg;
							}
							getFgColorMode() {
								return 50331648 & this.fg;
							}
							getBgColorMode() {
								return 50331648 & this.bg;
							}
							isFgRGB() {
								return !(50331648 & ~this.fg);
							}
							isBgRGB() {
								return !(50331648 & ~this.bg);
							}
							isFgPalette() {
								return 16777216 == (50331648 & this.fg) || 33554432 == (50331648 & this.fg);
							}
							isBgPalette() {
								return 16777216 == (50331648 & this.bg) || 33554432 == (50331648 & this.bg);
							}
							isFgDefault() {
								return !(50331648 & this.fg);
							}
							isBgDefault() {
								return !(50331648 & this.bg);
							}
							isAttributeDefault() {
								return 0 === this.fg && 0 === this.bg;
							}
							getFgColor() {
								switch (50331648 & this.fg) {
									case 16777216:
									case 33554432: return 255 & this.fg;
									case 50331648: return 16777215 & this.fg;
									default: return -1;
								}
							}
							getBgColor() {
								switch (50331648 & this.bg) {
									case 16777216:
									case 33554432: return 255 & this.bg;
									case 50331648: return 16777215 & this.bg;
									default: return -1;
								}
							}
							hasExtendedAttrs() {
								return 268435456 & this.bg;
							}
							updateExtended() {
								this.extended.isEmpty() ? this.bg &= -268435457 : this.bg |= 268435456;
							}
							getUnderlineColor() {
								if (268435456 & this.bg && ~this.extended.underlineColor) switch (50331648 & this.extended.underlineColor) {
									case 16777216:
									case 33554432: return 255 & this.extended.underlineColor;
									case 50331648: return 16777215 & this.extended.underlineColor;
									default: return this.getFgColor();
								}
								return this.getFgColor();
							}
							getUnderlineColorMode() {
								return 268435456 & this.bg && ~this.extended.underlineColor ? 50331648 & this.extended.underlineColor : this.getFgColorMode();
							}
							isUnderlineColorRGB() {
								return 268435456 & this.bg && ~this.extended.underlineColor ? !(50331648 & ~this.extended.underlineColor) : this.isFgRGB();
							}
							isUnderlineColorPalette() {
								return 268435456 & this.bg && ~this.extended.underlineColor ? 16777216 == (50331648 & this.extended.underlineColor) || 33554432 == (50331648 & this.extended.underlineColor) : this.isFgPalette();
							}
							isUnderlineColorDefault() {
								return 268435456 & this.bg && ~this.extended.underlineColor ? !(50331648 & this.extended.underlineColor) : this.isFgDefault();
							}
							getUnderlineStyle() {
								return 268435456 & this.fg ? 268435456 & this.bg ? this.extended.underlineStyle : 1 : 0;
							}
							getUnderlineVariantOffset() {
								return this.extended.underlineVariantOffset;
							}
						}
						t.AttributeData = i;
						class s {
							get ext() {
								return this._urlId ? -469762049 & this._ext | this.underlineStyle << 26 : this._ext;
							}
							set ext(e) {
								this._ext = e;
							}
							get underlineStyle() {
								return this._urlId ? 5 : (469762048 & this._ext) >> 26;
							}
							set underlineStyle(e) {
								this._ext &= -469762049, this._ext |= e << 26 & 469762048;
							}
							get underlineColor() {
								return 67108863 & this._ext;
							}
							set underlineColor(e) {
								this._ext &= -67108864, this._ext |= 67108863 & e;
							}
							get urlId() {
								return this._urlId;
							}
							set urlId(e) {
								this._urlId = e;
							}
							get underlineVariantOffset() {
								const e = (3758096384 & this._ext) >> 29;
								return e < 0 ? 4294967288 ^ e : e;
							}
							set underlineVariantOffset(e) {
								this._ext &= 536870911, this._ext |= e << 29 & 3758096384;
							}
							constructor(e = 0, t = 0) {
								this._ext = 0, this._urlId = 0, this._ext = e, this._urlId = t;
							}
							clone() {
								return new s(this._ext, this._urlId);
							}
							isEmpty() {
								return 0 === this.underlineStyle && 0 === this._urlId;
							}
						}
						t.ExtendedAttrs = s;
					},
					1073: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.Buffer = t.MAX_BUFFER_SIZE = void 0;
						const s = i(5639), r = i(6168), n = i(5451), o = i(6107), a = i(732), l = i(3055), h = i(8938), c = i(8158), d = i(6760);
						t.MAX_BUFFER_SIZE = 4294967295, t.Buffer = class {
							constructor(e, t, i) {
								this._hasScrollback = e, this._optionsService = t, this._bufferService = i, this.ydisp = 0, this.ybase = 0, this.y = 0, this.x = 0, this.tabs = {}, this.savedY = 0, this.savedX = 0, this.savedCurAttrData = o.DEFAULT_ATTR_DATA.clone(), this.savedCharset = d.DEFAULT_CHARSET, this.markers = [], this._nullCell = l.CellData.fromCharData([
									0,
									h.NULL_CELL_CHAR,
									h.NULL_CELL_WIDTH,
									h.NULL_CELL_CODE
								]), this._whitespaceCell = l.CellData.fromCharData([
									0,
									h.WHITESPACE_CELL_CHAR,
									h.WHITESPACE_CELL_WIDTH,
									h.WHITESPACE_CELL_CODE
								]), this._isClearing = !1, this._memoryCleanupQueue = new r.IdleTaskQueue(), this._memoryCleanupPosition = 0, this._cols = this._bufferService.cols, this._rows = this._bufferService.rows, this.lines = new s.CircularList(this._getCorrectBufferLength(this._rows)), this.scrollTop = 0, this.scrollBottom = this._rows - 1, this.setupTabStops();
							}
							getNullCell(e) {
								return e ? (this._nullCell.fg = e.fg, this._nullCell.bg = e.bg, this._nullCell.extended = e.extended) : (this._nullCell.fg = 0, this._nullCell.bg = 0, this._nullCell.extended = new n.ExtendedAttrs()), this._nullCell;
							}
							getWhitespaceCell(e) {
								return e ? (this._whitespaceCell.fg = e.fg, this._whitespaceCell.bg = e.bg, this._whitespaceCell.extended = e.extended) : (this._whitespaceCell.fg = 0, this._whitespaceCell.bg = 0, this._whitespaceCell.extended = new n.ExtendedAttrs()), this._whitespaceCell;
							}
							getBlankLine(e, t) {
								return new o.BufferLine(this._bufferService.cols, this.getNullCell(e), t);
							}
							get hasScrollback() {
								return this._hasScrollback && this.lines.maxLength > this._rows;
							}
							get isCursorInViewport() {
								const e = this.ybase + this.y - this.ydisp;
								return e >= 0 && e < this._rows;
							}
							_getCorrectBufferLength(e) {
								if (!this._hasScrollback) return e;
								const i = e + this._optionsService.rawOptions.scrollback;
								return i > t.MAX_BUFFER_SIZE ? t.MAX_BUFFER_SIZE : i;
							}
							fillViewportRows(e) {
								if (0 === this.lines.length) {
									void 0 === e && (e = o.DEFAULT_ATTR_DATA);
									let t = this._rows;
									for (; t--;) this.lines.push(this.getBlankLine(e));
								}
							}
							clear() {
								this.ydisp = 0, this.ybase = 0, this.y = 0, this.x = 0, this.lines = new s.CircularList(this._getCorrectBufferLength(this._rows)), this.scrollTop = 0, this.scrollBottom = this._rows - 1, this.setupTabStops();
							}
							resize(e, t) {
								const i = this.getNullCell(o.DEFAULT_ATTR_DATA);
								let s = 0;
								const r = this._getCorrectBufferLength(t);
								if (r > this.lines.maxLength && (this.lines.maxLength = r), this.lines.length > 0) {
									if (this._cols < e) for (let t = 0; t < this.lines.length; t++) s += +this.lines.get(t).resize(e, i);
									let n = 0;
									if (this._rows < t) for (let s = this._rows; s < t; s++) this.lines.length < t + this.ybase && (this._optionsService.rawOptions.windowsMode || void 0 !== this._optionsService.rawOptions.windowsPty.backend || void 0 !== this._optionsService.rawOptions.windowsPty.buildNumber ? this.lines.push(new o.BufferLine(e, i)) : this.ybase > 0 && this.lines.length <= this.ybase + this.y + n + 1 ? (this.ybase--, n++, this.ydisp > 0 && this.ydisp--) : this.lines.push(new o.BufferLine(e, i)));
									else for (let e = this._rows; e > t; e--) this.lines.length > t + this.ybase && (this.lines.length > this.ybase + this.y + 1 ? this.lines.pop() : (this.ybase++, this.ydisp++));
									if (r < this.lines.maxLength) {
										const e = this.lines.length - r;
										e > 0 && (this.lines.trimStart(e), this.ybase = Math.max(this.ybase - e, 0), this.ydisp = Math.max(this.ydisp - e, 0), this.savedY = Math.max(this.savedY - e, 0)), this.lines.maxLength = r;
									}
									this.x = Math.min(this.x, e - 1), this.y = Math.min(this.y, t - 1), n && (this.y += n), this.savedX = Math.min(this.savedX, e - 1), this.scrollTop = 0;
								}
								if (this.scrollBottom = t - 1, this._isReflowEnabled && (this._reflow(e, t), this._cols > e)) for (let t = 0; t < this.lines.length; t++) s += +this.lines.get(t).resize(e, i);
								this._cols = e, this._rows = t, this._memoryCleanupQueue.clear(), s > .1 * this.lines.length && (this._memoryCleanupPosition = 0, this._memoryCleanupQueue.enqueue((() => this._batchedMemoryCleanup())));
							}
							_batchedMemoryCleanup() {
								let e = !0;
								this._memoryCleanupPosition >= this.lines.length && (this._memoryCleanupPosition = 0, e = !1);
								let t = 0;
								for (; this._memoryCleanupPosition < this.lines.length;) if (t += this.lines.get(this._memoryCleanupPosition++).cleanupMemory(), t > 100) return !0;
								return e;
							}
							get _isReflowEnabled() {
								const e = this._optionsService.rawOptions.windowsPty;
								return e && e.buildNumber ? this._hasScrollback && "conpty" === e.backend && e.buildNumber >= 21376 : this._hasScrollback && !this._optionsService.rawOptions.windowsMode;
							}
							_reflow(e, t) {
								this._cols !== e && (e > this._cols ? this._reflowLarger(e, t) : this._reflowSmaller(e, t));
							}
							_reflowLarger(e, t) {
								const i = this._optionsService.rawOptions.reflowCursorLine, s = (0, a.reflowLargerGetLinesToRemove)(this.lines, this._cols, e, this.ybase + this.y, this.getNullCell(o.DEFAULT_ATTR_DATA), i);
								if (s.length > 0) {
									const i = (0, a.reflowLargerCreateNewLayout)(this.lines, s);
									(0, a.reflowLargerApplyNewLayout)(this.lines, i.layout), this._reflowLargerAdjustViewport(e, t, i.countRemoved);
								}
							}
							_reflowLargerAdjustViewport(e, t, i) {
								const s = this.getNullCell(o.DEFAULT_ATTR_DATA);
								let r = i;
								for (; r-- > 0;) 0 === this.ybase ? (this.y > 0 && this.y--, this.lines.length < t && this.lines.push(new o.BufferLine(e, s))) : (this.ydisp === this.ybase && this.ydisp--, this.ybase--);
								this.savedY = Math.max(this.savedY - i, 0);
							}
							_reflowSmaller(e, t) {
								const i = this._optionsService.rawOptions.reflowCursorLine, s = this.getNullCell(o.DEFAULT_ATTR_DATA), r = [];
								let n = 0;
								for (let l = this.lines.length - 1; l >= 0; l--) {
									let h = this.lines.get(l);
									if (!h || !h.isWrapped && h.getTrimmedLength() <= e) continue;
									const c = [h];
									for (; h.isWrapped && l > 0;) h = this.lines.get(--l), c.unshift(h);
									if (!i) {
										const e = this.ybase + this.y;
										if (e >= l && e < l + c.length) continue;
									}
									const d = c[c.length - 1].getTrimmedLength(), u = (0, a.reflowSmallerGetNewLineLengths)(c, this._cols, e), _ = u.length - c.length;
									let f;
									f = 0 === this.ybase && this.y !== this.lines.length - 1 ? Math.max(0, this.y - this.lines.maxLength + _) : Math.max(0, this.lines.length - this.lines.maxLength + _);
									const p = [];
									for (let e = 0; e < _; e++) {
										const e = this.getBlankLine(o.DEFAULT_ATTR_DATA, !0);
										p.push(e);
									}
									p.length > 0 && (r.push({
										start: l + c.length + n,
										newLines: p
									}), n += p.length), c.push(...p);
									let g = u.length - 1, m = u[g];
									0 === m && (g--, m = u[g]);
									let v = c.length - _ - 1, S = d;
									for (; v >= 0;) {
										const e = Math.min(S, m);
										if (void 0 === c[g]) break;
										if (c[g].copyCellsFrom(c[v], S - e, m - e, e, !0), m -= e, 0 === m && (g--, m = u[g]), S -= e, 0 === S) {
											v--;
											const e = Math.max(v, 0);
											S = (0, a.getWrappedLineTrimmedLength)(c, e, this._cols);
										}
									}
									for (let t = 0; t < c.length; t++) u[t] < e && c[t].setCell(u[t], s);
									let b = _ - f;
									for (; b-- > 0;) 0 === this.ybase ? this.y < t - 1 ? (this.y++, this.lines.pop()) : (this.ybase++, this.ydisp++) : this.ybase < Math.min(this.lines.maxLength, this.lines.length + n) - t && (this.ybase === this.ydisp && this.ydisp++, this.ybase++);
									this.savedY = Math.min(this.savedY + _, this.ybase + t - 1);
								}
								if (r.length > 0) {
									const e = [], t = [];
									for (let e = 0; e < this.lines.length; e++) t.push(this.lines.get(e));
									const i = this.lines.length;
									let s = i - 1, o = 0, a = r[o];
									this.lines.length = Math.min(this.lines.maxLength, this.lines.length + n);
									let l = 0;
									for (let h = Math.min(this.lines.maxLength - 1, i + n - 1); h >= 0; h--) if (a && a.start > s + l) {
										for (let e = a.newLines.length - 1; e >= 0; e--) this.lines.set(h--, a.newLines[e]);
										h++, e.push({
											index: s + 1,
											amount: a.newLines.length
										}), l += a.newLines.length, a = r[++o];
									} else this.lines.set(h, t[s--]);
									let h = 0;
									for (let t = e.length - 1; t >= 0; t--) e[t].index += h, this.lines.onInsertEmitter.fire(e[t]), h += e[t].amount;
									const c = Math.max(0, i + n - this.lines.maxLength);
									c > 0 && this.lines.onTrimEmitter.fire(c);
								}
							}
							translateBufferLineToString(e, t, i = 0, s) {
								const r = this.lines.get(e);
								return r ? r.translateToString(t, i, s) : "";
							}
							getWrappedRangeForLine(e) {
								let t = e, i = e;
								for (; t > 0 && this.lines.get(t).isWrapped;) t--;
								for (; i + 1 < this.lines.length && this.lines.get(i + 1).isWrapped;) i++;
								return {
									first: t,
									last: i
								};
							}
							setupTabStops(e) {
								for (null != e ? this.tabs[e] || (e = this.prevStop(e)) : (this.tabs = {}, e = 0); e < this._cols; e += this._optionsService.rawOptions.tabStopWidth) this.tabs[e] = !0;
							}
							prevStop(e) {
								for (e ??= this.x; !this.tabs[--e] && e > 0;);
								return e >= this._cols ? this._cols - 1 : e < 0 ? 0 : e;
							}
							nextStop(e) {
								for (e ??= this.x; !this.tabs[++e] && e < this._cols;);
								return e >= this._cols ? this._cols - 1 : e < 0 ? 0 : e;
							}
							clearMarkers(e) {
								this._isClearing = !0;
								for (let t = 0; t < this.markers.length; t++) this.markers[t].line === e && (this.markers[t].dispose(), this.markers.splice(t--, 1));
								this._isClearing = !1;
							}
							clearAllMarkers() {
								this._isClearing = !0;
								for (let e = 0; e < this.markers.length; e++) this.markers[e].dispose();
								this.markers.length = 0, this._isClearing = !1;
							}
							addMarker(e) {
								const t = new c.Marker(e);
								return this.markers.push(t), t.register(this.lines.onTrim(((e) => {
									t.line -= e, t.line < 0 && t.dispose();
								}))), t.register(this.lines.onInsert(((e) => {
									t.line >= e.index && (t.line += e.amount);
								}))), t.register(this.lines.onDelete(((e) => {
									t.line >= e.index && t.line < e.index + e.amount && t.dispose(), t.line > e.index && (t.line -= e.amount);
								}))), t.register(t.onDispose((() => this._removeMarker(t)))), t;
							}
							_removeMarker(e) {
								this._isClearing || this.markers.splice(this.markers.indexOf(e), 1);
							}
						};
					},
					6107: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.BufferLine = t.DEFAULT_ATTR_DATA = void 0;
						const s = i(5451), r = i(3055), n = i(8938), o = i(726);
						t.DEFAULT_ATTR_DATA = Object.freeze(new s.AttributeData());
						let a = 0;
						class l {
							constructor(e, t, i = !1) {
								this.isWrapped = i, this._combined = {}, this._extendedAttrs = {}, this._data = new Uint32Array(3 * e);
								const s = t || r.CellData.fromCharData([
									0,
									n.NULL_CELL_CHAR,
									n.NULL_CELL_WIDTH,
									n.NULL_CELL_CODE
								]);
								for (let t = 0; t < e; ++t) this.setCell(t, s);
								this.length = e;
							}
							get(e) {
								const t = this._data[3 * e + 0], i = 2097151 & t;
								return [
									this._data[3 * e + 1],
									2097152 & t ? this._combined[e] : i ? (0, o.stringFromCodePoint)(i) : "",
									t >> 22,
									2097152 & t ? this._combined[e].charCodeAt(this._combined[e].length - 1) : i
								];
							}
							set(e, t) {
								this._data[3 * e + 1] = t[n.CHAR_DATA_ATTR_INDEX], t[n.CHAR_DATA_CHAR_INDEX].length > 1 ? (this._combined[e] = t[1], this._data[3 * e + 0] = 2097152 | e | t[n.CHAR_DATA_WIDTH_INDEX] << 22) : this._data[3 * e + 0] = t[n.CHAR_DATA_CHAR_INDEX].charCodeAt(0) | t[n.CHAR_DATA_WIDTH_INDEX] << 22;
							}
							getWidth(e) {
								return this._data[3 * e + 0] >> 22;
							}
							hasWidth(e) {
								return 12582912 & this._data[3 * e + 0];
							}
							getFg(e) {
								return this._data[3 * e + 1];
							}
							getBg(e) {
								return this._data[3 * e + 2];
							}
							hasContent(e) {
								return 4194303 & this._data[3 * e + 0];
							}
							getCodePoint(e) {
								const t = this._data[3 * e + 0];
								return 2097152 & t ? this._combined[e].charCodeAt(this._combined[e].length - 1) : 2097151 & t;
							}
							isCombined(e) {
								return 2097152 & this._data[3 * e + 0];
							}
							getString(e) {
								const t = this._data[3 * e + 0];
								return 2097152 & t ? this._combined[e] : 2097151 & t ? (0, o.stringFromCodePoint)(2097151 & t) : "";
							}
							isProtected(e) {
								return 536870912 & this._data[3 * e + 2];
							}
							loadCell(e, t) {
								return a = 3 * e, t.content = this._data[a + 0], t.fg = this._data[a + 1], t.bg = this._data[a + 2], 2097152 & t.content && (t.combinedData = this._combined[e]), 268435456 & t.bg && (t.extended = this._extendedAttrs[e]), t;
							}
							setCell(e, t) {
								2097152 & t.content && (this._combined[e] = t.combinedData), 268435456 & t.bg && (this._extendedAttrs[e] = t.extended), this._data[3 * e + 0] = t.content, this._data[3 * e + 1] = t.fg, this._data[3 * e + 2] = t.bg;
							}
							setCellFromCodepoint(e, t, i, s) {
								268435456 & s.bg && (this._extendedAttrs[e] = s.extended), this._data[3 * e + 0] = t | i << 22, this._data[3 * e + 1] = s.fg, this._data[3 * e + 2] = s.bg;
							}
							addCodepointToCell(e, t, i) {
								let s = this._data[3 * e + 0];
								2097152 & s ? this._combined[e] += (0, o.stringFromCodePoint)(t) : 2097151 & s ? (this._combined[e] = (0, o.stringFromCodePoint)(2097151 & s) + (0, o.stringFromCodePoint)(t), s &= -2097152, s |= 2097152) : s = t | 1 << 22, i && (s &= -12582913, s |= i << 22), this._data[3 * e + 0] = s;
							}
							insertCells(e, t, i) {
								if ((e %= this.length) && 2 === this.getWidth(e - 1) && this.setCellFromCodepoint(e - 1, 0, 1, i), t < this.length - e) {
									const s = new r.CellData();
									for (let i = this.length - e - t - 1; i >= 0; --i) this.setCell(e + t + i, this.loadCell(e + i, s));
									for (let s = 0; s < t; ++s) this.setCell(e + s, i);
								} else for (let t = e; t < this.length; ++t) this.setCell(t, i);
								2 === this.getWidth(this.length - 1) && this.setCellFromCodepoint(this.length - 1, 0, 1, i);
							}
							deleteCells(e, t, i) {
								if (e %= this.length, t < this.length - e) {
									const s = new r.CellData();
									for (let i = 0; i < this.length - e - t; ++i) this.setCell(e + i, this.loadCell(e + t + i, s));
									for (let e = this.length - t; e < this.length; ++e) this.setCell(e, i);
								} else for (let t = e; t < this.length; ++t) this.setCell(t, i);
								e && 2 === this.getWidth(e - 1) && this.setCellFromCodepoint(e - 1, 0, 1, i), 0 !== this.getWidth(e) || this.hasContent(e) || this.setCellFromCodepoint(e, 0, 1, i);
							}
							replaceCells(e, t, i, s = !1) {
								if (s) for (e && 2 === this.getWidth(e - 1) && !this.isProtected(e - 1) && this.setCellFromCodepoint(e - 1, 0, 1, i), t < this.length && 2 === this.getWidth(t - 1) && !this.isProtected(t) && this.setCellFromCodepoint(t, 0, 1, i); e < t && e < this.length;) this.isProtected(e) || this.setCell(e, i), e++;
								else for (e && 2 === this.getWidth(e - 1) && this.setCellFromCodepoint(e - 1, 0, 1, i), t < this.length && 2 === this.getWidth(t - 1) && this.setCellFromCodepoint(t, 0, 1, i); e < t && e < this.length;) this.setCell(e++, i);
							}
							resize(e, t) {
								if (e === this.length) return 4 * this._data.length * 2 < this._data.buffer.byteLength;
								const i = 3 * e;
								if (e > this.length) {
									if (this._data.buffer.byteLength >= 4 * i) this._data = new Uint32Array(this._data.buffer, 0, i);
									else {
										const e = new Uint32Array(i);
										e.set(this._data), this._data = e;
									}
									for (let i = this.length; i < e; ++i) this.setCell(i, t);
								} else {
									this._data = this._data.subarray(0, i);
									const t = Object.keys(this._combined);
									for (let i = 0; i < t.length; i++) {
										const s = parseInt(t[i], 10);
										s >= e && delete this._combined[s];
									}
									const s = Object.keys(this._extendedAttrs);
									for (let t = 0; t < s.length; t++) {
										const i = parseInt(s[t], 10);
										i >= e && delete this._extendedAttrs[i];
									}
								}
								return this.length = e, 4 * i * 2 < this._data.buffer.byteLength;
							}
							cleanupMemory() {
								if (4 * this._data.length * 2 < this._data.buffer.byteLength) {
									const e = new Uint32Array(this._data.length);
									return e.set(this._data), this._data = e, 1;
								}
								return 0;
							}
							fill(e, t = !1) {
								if (t) for (let t = 0; t < this.length; ++t) this.isProtected(t) || this.setCell(t, e);
								else {
									this._combined = {}, this._extendedAttrs = {};
									for (let t = 0; t < this.length; ++t) this.setCell(t, e);
								}
							}
							copyFrom(e) {
								this.length !== e.length ? this._data = new Uint32Array(e._data) : this._data.set(e._data), this.length = e.length, this._combined = {};
								for (const t in e._combined) this._combined[t] = e._combined[t];
								this._extendedAttrs = {};
								for (const t in e._extendedAttrs) this._extendedAttrs[t] = e._extendedAttrs[t];
								this.isWrapped = e.isWrapped;
							}
							clone() {
								const e = new l(0);
								e._data = new Uint32Array(this._data), e.length = this.length;
								for (const t in this._combined) e._combined[t] = this._combined[t];
								for (const t in this._extendedAttrs) e._extendedAttrs[t] = this._extendedAttrs[t];
								return e.isWrapped = this.isWrapped, e;
							}
							getTrimmedLength() {
								for (let e = this.length - 1; e >= 0; --e) if (4194303 & this._data[3 * e + 0]) return e + (this._data[3 * e + 0] >> 22);
								return 0;
							}
							getNoBgTrimmedLength() {
								for (let e = this.length - 1; e >= 0; --e) if (4194303 & this._data[3 * e + 0] || 50331648 & this._data[3 * e + 2]) return e + (this._data[3 * e + 0] >> 22);
								return 0;
							}
							copyCellsFrom(e, t, i, s, r) {
								const n = e._data;
								if (r) for (let r = s - 1; r >= 0; r--) {
									for (let e = 0; e < 3; e++) this._data[3 * (i + r) + e] = n[3 * (t + r) + e];
									268435456 & n[3 * (t + r) + 2] && (this._extendedAttrs[i + r] = e._extendedAttrs[t + r]);
								}
								else for (let r = 0; r < s; r++) {
									for (let e = 0; e < 3; e++) this._data[3 * (i + r) + e] = n[3 * (t + r) + e];
									268435456 & n[3 * (t + r) + 2] && (this._extendedAttrs[i + r] = e._extendedAttrs[t + r]);
								}
								const o = Object.keys(e._combined);
								for (let s = 0; s < o.length; s++) {
									const r = parseInt(o[s], 10);
									r >= t && (this._combined[r - t + i] = e._combined[r]);
								}
							}
							translateToString(e, t, i, s) {
								t = t ?? 0, i = i ?? this.length, e && (i = Math.min(i, this.getTrimmedLength())), s && (s.length = 0);
								let r = "";
								for (; t < i;) {
									const e = this._data[3 * t + 0], i = 2097151 & e, a = 2097152 & e ? this._combined[t] : i ? (0, o.stringFromCodePoint)(i) : n.WHITESPACE_CELL_CHAR;
									if (r += a, s) for (let e = 0; e < a.length; ++e) s.push(t);
									t += e >> 22 || 1;
								}
								return s && s.push(t), r;
							}
						}
						t.BufferLine = l;
					},
					9384: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.getRangeLength = function(e, t) {
							if (e.start.y > e.end.y) throw new Error(`Buffer range end (${e.end.x}, ${e.end.y}) cannot be before start (${e.start.x}, ${e.start.y})`);
							return t * (e.end.y - e.start.y) + (e.end.x - e.start.x + 1);
						};
					},
					732: (e, t) => {
						function i(e, t, i) {
							if (t === e.length - 1) return e[t].getTrimmedLength();
							const s = !e[t].hasContent(i - 1) && 1 === e[t].getWidth(i - 1), r = 2 === e[t + 1].getWidth(0);
							return s && r ? i - 1 : i;
						}
						Object.defineProperty(t, "__esModule", { value: !0 }), t.reflowLargerGetLinesToRemove = function(e, t, s, r, n, o) {
							const a = [];
							for (let l = 0; l < e.length - 1; l++) {
								let h = l, c = e.get(++h);
								if (!c.isWrapped) continue;
								const d = [e.get(l)];
								for (; h < e.length && c.isWrapped;) d.push(c), c = e.get(++h);
								if (!o && r >= l && r < h) {
									l += d.length - 1;
									continue;
								}
								let u = 0, _ = i(d, u, t), f = 1, p = 0;
								for (; f < d.length;) {
									const e = i(d, f, t), r = e - p, o = s - _, a = Math.min(r, o);
									d[u].copyCellsFrom(d[f], p, _, a, !1), _ += a, _ === s && (u++, _ = 0), p += a, p === e && (f++, p = 0), 0 === _ && 0 !== u && 2 === d[u - 1].getWidth(s - 1) && (d[u].copyCellsFrom(d[u - 1], s - 1, _++, 1, !1), d[u - 1].setCell(s - 1, n));
								}
								d[u].replaceCells(_, s, n);
								let g = 0;
								for (let e = d.length - 1; e > 0 && (e > u || 0 === d[e].getTrimmedLength()); e--) g++;
								g > 0 && (a.push(l + d.length - g), a.push(g)), l += d.length - 1;
							}
							return a;
						}, t.reflowLargerCreateNewLayout = function(e, t) {
							const i = [];
							let s = 0, r = t[s], n = 0;
							for (let o = 0; o < e.length; o++) if (r === o) {
								const i = t[++s];
								e.onDeleteEmitter.fire({
									index: o - n,
									amount: i
								}), o += i - 1, n += i, r = t[++s];
							} else i.push(o);
							return {
								layout: i,
								countRemoved: n
							};
						}, t.reflowLargerApplyNewLayout = function(e, t) {
							const i = [];
							for (let s = 0; s < t.length; s++) i.push(e.get(t[s]));
							for (let t = 0; t < i.length; t++) e.set(t, i[t]);
							e.length = t.length;
						}, t.reflowSmallerGetNewLineLengths = function(e, t, s) {
							const r = [], n = e.map(((s, r) => i(e, r, t))).reduce(((e, t) => e + t));
							let o = 0, a = 0, l = 0;
							for (; l < n;) {
								if (n - l < s) {
									r.push(n - l);
									break;
								}
								o += s;
								const h = i(e, a, t);
								o > h && (o -= h, a++);
								const c = 2 === e[a].getWidth(o - 1);
								c && o--;
								const d = c ? s - 1 : s;
								r.push(d), l += d;
							}
							return r;
						}, t.getWrappedLineTrimmedLength = i;
					},
					4097: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.BufferSet = void 0;
						const s = i(7150), r = i(1073), n = i(802);
						class o extends s.Disposable {
							constructor(e, t) {
								super(), this._optionsService = e, this._bufferService = t, this._onBufferActivate = this._register(new n.Emitter()), this.onBufferActivate = this._onBufferActivate.event, this.reset(), this._register(this._optionsService.onSpecificOptionChange("scrollback", (() => this.resize(this._bufferService.cols, this._bufferService.rows)))), this._register(this._optionsService.onSpecificOptionChange("tabStopWidth", (() => this.setupTabStops())));
							}
							reset() {
								this._normal = new r.Buffer(!0, this._optionsService, this._bufferService), this._normal.fillViewportRows(), this._alt = new r.Buffer(!1, this._optionsService, this._bufferService), this._activeBuffer = this._normal, this._onBufferActivate.fire({
									activeBuffer: this._normal,
									inactiveBuffer: this._alt
								}), this.setupTabStops();
							}
							get alt() {
								return this._alt;
							}
							get active() {
								return this._activeBuffer;
							}
							get normal() {
								return this._normal;
							}
							activateNormalBuffer() {
								this._activeBuffer !== this._normal && (this._normal.x = this._alt.x, this._normal.y = this._alt.y, this._alt.clearAllMarkers(), this._alt.clear(), this._activeBuffer = this._normal, this._onBufferActivate.fire({
									activeBuffer: this._normal,
									inactiveBuffer: this._alt
								}));
							}
							activateAltBuffer(e) {
								this._activeBuffer !== this._alt && (this._alt.fillViewportRows(e), this._alt.x = this._normal.x, this._alt.y = this._normal.y, this._activeBuffer = this._alt, this._onBufferActivate.fire({
									activeBuffer: this._alt,
									inactiveBuffer: this._normal
								}));
							}
							resize(e, t) {
								this._normal.resize(e, t), this._alt.resize(e, t), this.setupTabStops(e);
							}
							setupTabStops(e) {
								this._normal.setupTabStops(e), this._alt.setupTabStops(e);
							}
						}
						t.BufferSet = o;
					},
					3055: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.CellData = void 0;
						const s = i(726), r = i(8938), n = i(5451);
						class o extends n.AttributeData {
							constructor() {
								super(...arguments), this.content = 0, this.fg = 0, this.bg = 0, this.extended = new n.ExtendedAttrs(), this.combinedData = "";
							}
							static fromCharData(e) {
								const t = new o();
								return t.setFromCharData(e), t;
							}
							isCombined() {
								return 2097152 & this.content;
							}
							getWidth() {
								return this.content >> 22;
							}
							getChars() {
								return 2097152 & this.content ? this.combinedData : 2097151 & this.content ? (0, s.stringFromCodePoint)(2097151 & this.content) : "";
							}
							getCode() {
								return this.isCombined() ? this.combinedData.charCodeAt(this.combinedData.length - 1) : 2097151 & this.content;
							}
							setFromCharData(e) {
								this.fg = e[r.CHAR_DATA_ATTR_INDEX], this.bg = 0;
								let t = !1;
								if (e[r.CHAR_DATA_CHAR_INDEX].length > 2) t = !0;
								else if (2 === e[r.CHAR_DATA_CHAR_INDEX].length) {
									const i = e[r.CHAR_DATA_CHAR_INDEX].charCodeAt(0);
									if (55296 <= i && i <= 56319) {
										const s = e[r.CHAR_DATA_CHAR_INDEX].charCodeAt(1);
										56320 <= s && s <= 57343 ? this.content = 1024 * (i - 55296) + s - 56320 + 65536 | e[r.CHAR_DATA_WIDTH_INDEX] << 22 : t = !0;
									} else t = !0;
								} else this.content = e[r.CHAR_DATA_CHAR_INDEX].charCodeAt(0) | e[r.CHAR_DATA_WIDTH_INDEX] << 22;
								t && (this.combinedData = e[r.CHAR_DATA_CHAR_INDEX], this.content = 2097152 | e[r.CHAR_DATA_WIDTH_INDEX] << 22);
							}
							getAsCharData() {
								return [
									this.fg,
									this.getChars(),
									this.getWidth(),
									this.getCode()
								];
							}
						}
						t.CellData = o;
					},
					8938: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.WHITESPACE_CELL_CODE = t.WHITESPACE_CELL_WIDTH = t.WHITESPACE_CELL_CHAR = t.NULL_CELL_CODE = t.NULL_CELL_WIDTH = t.NULL_CELL_CHAR = t.CHAR_DATA_CODE_INDEX = t.CHAR_DATA_WIDTH_INDEX = t.CHAR_DATA_CHAR_INDEX = t.CHAR_DATA_ATTR_INDEX = t.DEFAULT_EXT = t.DEFAULT_ATTR = t.DEFAULT_COLOR = void 0, t.DEFAULT_COLOR = 0, t.DEFAULT_ATTR = t.DEFAULT_COLOR << 9 | 256, t.DEFAULT_EXT = 0, t.CHAR_DATA_ATTR_INDEX = 0, t.CHAR_DATA_CHAR_INDEX = 1, t.CHAR_DATA_WIDTH_INDEX = 2, t.CHAR_DATA_CODE_INDEX = 3, t.NULL_CELL_CHAR = "", t.NULL_CELL_WIDTH = 1, t.NULL_CELL_CODE = 0, t.WHITESPACE_CELL_CHAR = " ", t.WHITESPACE_CELL_WIDTH = 1, t.WHITESPACE_CELL_CODE = 32;
					},
					8158: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.Marker = void 0;
						const s = i(802), r = i(7150);
						class n {
							get id() {
								return this._id;
							}
							constructor(e) {
								this.line = e, this.isDisposed = !1, this._disposables = [], this._id = n._nextId++, this._onDispose = this.register(new s.Emitter()), this.onDispose = this._onDispose.event;
							}
							dispose() {
								this.isDisposed || (this.isDisposed = !0, this.line = -1, this._onDispose.fire(), (0, r.dispose)(this._disposables), this._disposables.length = 0);
							}
							register(e) {
								return this._disposables.push(e), e;
							}
						}
						t.Marker = n, n._nextId = 1;
					},
					6760: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.DEFAULT_CHARSET = t.CHARSETS = void 0, t.CHARSETS = {}, t.DEFAULT_CHARSET = t.CHARSETS.B, t.CHARSETS[0] = {
							"`": "◆",
							a: "▒",
							b: "␉",
							c: "␌",
							d: "␍",
							e: "␊",
							f: "°",
							g: "±",
							h: "␤",
							i: "␋",
							j: "┘",
							k: "┐",
							l: "┌",
							m: "└",
							n: "┼",
							o: "⎺",
							p: "⎻",
							q: "─",
							r: "⎼",
							s: "⎽",
							t: "├",
							u: "┤",
							v: "┴",
							w: "┬",
							x: "│",
							y: "≤",
							z: "≥",
							"{": "π",
							"|": "≠",
							"}": "£",
							"~": "·"
						}, t.CHARSETS.A = { "#": "£" }, t.CHARSETS.B = void 0, t.CHARSETS[4] = {
							"#": "£",
							"@": "¾",
							"[": "ij",
							"\\": "½",
							"]": "|",
							"{": "¨",
							"|": "f",
							"}": "¼",
							"~": "´"
						}, t.CHARSETS.C = t.CHARSETS[5] = {
							"[": "Ä",
							"\\": "Ö",
							"]": "Å",
							"^": "Ü",
							"`": "é",
							"{": "ä",
							"|": "ö",
							"}": "å",
							"~": "ü"
						}, t.CHARSETS.R = {
							"#": "£",
							"@": "à",
							"[": "°",
							"\\": "ç",
							"]": "§",
							"{": "é",
							"|": "ù",
							"}": "è",
							"~": "¨"
						}, t.CHARSETS.Q = {
							"@": "à",
							"[": "â",
							"\\": "ç",
							"]": "ê",
							"^": "î",
							"`": "ô",
							"{": "é",
							"|": "ù",
							"}": "è",
							"~": "û"
						}, t.CHARSETS.K = {
							"@": "§",
							"[": "Ä",
							"\\": "Ö",
							"]": "Ü",
							"{": "ä",
							"|": "ö",
							"}": "ü",
							"~": "ß"
						}, t.CHARSETS.Y = {
							"#": "£",
							"@": "§",
							"[": "°",
							"\\": "ç",
							"]": "é",
							"`": "ù",
							"{": "à",
							"|": "ò",
							"}": "è",
							"~": "ì"
						}, t.CHARSETS.E = t.CHARSETS[6] = {
							"@": "Ä",
							"[": "Æ",
							"\\": "Ø",
							"]": "Å",
							"^": "Ü",
							"`": "ä",
							"{": "æ",
							"|": "ø",
							"}": "å",
							"~": "ü"
						}, t.CHARSETS.Z = {
							"#": "£",
							"@": "§",
							"[": "¡",
							"\\": "Ñ",
							"]": "¿",
							"{": "°",
							"|": "ñ",
							"}": "ç"
						}, t.CHARSETS.H = t.CHARSETS[7] = {
							"@": "É",
							"[": "Ä",
							"\\": "Ö",
							"]": "Å",
							"^": "Ü",
							"`": "é",
							"{": "ä",
							"|": "ö",
							"}": "å",
							"~": "ü"
						}, t.CHARSETS["="] = {
							"#": "ù",
							"@": "à",
							"[": "é",
							"\\": "ç",
							"]": "ê",
							"^": "î",
							_: "è",
							"`": "ô",
							"{": "ä",
							"|": "ö",
							"}": "ü",
							"~": "û"
						};
					},
					3534: (e, t) => {
						var i, s, r;
						Object.defineProperty(t, "__esModule", { value: !0 }), t.C1_ESCAPED = t.C1 = t.C0 = void 0, function(e) {
							e.NUL = "\0", e.SOH = "", e.STX = "", e.ETX = "", e.EOT = "", e.ENQ = "", e.ACK = "", e.BEL = "\x07", e.BS = "\b", e.HT = "	", e.LF = "\n", e.VT = "\v", e.FF = "\f", e.CR = "\r", e.SO = "", e.SI = "", e.DLE = "", e.DC1 = "", e.DC2 = "", e.DC3 = "", e.DC4 = "", e.NAK = "", e.SYN = "", e.ETB = "", e.CAN = "", e.EM = "", e.SUB = "", e.ESC = "\x1B", e.FS = "", e.GS = "", e.RS = "", e.US = "", e.SP = " ", e.DEL = "";
						}(i || (t.C0 = i = {})), function(e) {
							e.PAD = "", e.HOP = "", e.BPH = "", e.NBH = "", e.IND = "", e.NEL = "", e.SSA = "", e.ESA = "", e.HTS = "", e.HTJ = "", e.VTS = "", e.PLD = "", e.PLU = "", e.RI = "", e.SS2 = "", e.SS3 = "", e.DCS = "", e.PU1 = "", e.PU2 = "", e.STS = "", e.CCH = "", e.MW = "", e.SPA = "", e.EPA = "", e.SOS = "", e.SGCI = "", e.SCI = "", e.CSI = "", e.ST = "", e.OSC = "", e.PM = "", e.APC = "";
						}(s || (t.C1 = s = {})), function(e) {
							e.ST = `${i.ESC}\\`;
						}(r || (t.C1_ESCAPED = r = {}));
					},
					706: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.evaluateKeyboardEvent = function(e, t, i, n) {
							const o = {
								type: 0,
								cancel: !1,
								key: void 0
							}, a = (e.shiftKey ? 1 : 0) | (e.altKey ? 2 : 0) | (e.ctrlKey ? 4 : 0) | (e.metaKey ? 8 : 0);
							switch (e.keyCode) {
								case 0:
									"UIKeyInputUpArrow" === e.key ? o.key = t ? s.C0.ESC + "OA" : s.C0.ESC + "[A" : "UIKeyInputLeftArrow" === e.key ? o.key = t ? s.C0.ESC + "OD" : s.C0.ESC + "[D" : "UIKeyInputRightArrow" === e.key ? o.key = t ? s.C0.ESC + "OC" : s.C0.ESC + "[C" : "UIKeyInputDownArrow" === e.key && (o.key = t ? s.C0.ESC + "OB" : s.C0.ESC + "[B");
									break;
								case 8:
									o.key = e.ctrlKey ? "\b" : s.C0.DEL, e.altKey && (o.key = s.C0.ESC + o.key);
									break;
								case 9:
									if (e.shiftKey) {
										o.key = s.C0.ESC + "[Z";
										break;
									}
									o.key = s.C0.HT, o.cancel = !0;
									break;
								case 13:
									o.key = e.altKey ? s.C0.ESC + s.C0.CR : s.C0.CR, o.cancel = !0;
									break;
								case 27:
									o.key = s.C0.ESC, e.altKey && (o.key = s.C0.ESC + s.C0.ESC), o.cancel = !0;
									break;
								case 37:
									if (e.metaKey) break;
									o.key = a ? s.C0.ESC + "[1;" + (a + 1) + "D" : t ? s.C0.ESC + "OD" : s.C0.ESC + "[D";
									break;
								case 39:
									if (e.metaKey) break;
									o.key = a ? s.C0.ESC + "[1;" + (a + 1) + "C" : t ? s.C0.ESC + "OC" : s.C0.ESC + "[C";
									break;
								case 38:
									if (e.metaKey) break;
									o.key = a ? s.C0.ESC + "[1;" + (a + 1) + "A" : t ? s.C0.ESC + "OA" : s.C0.ESC + "[A";
									break;
								case 40:
									if (e.metaKey) break;
									o.key = a ? s.C0.ESC + "[1;" + (a + 1) + "B" : t ? s.C0.ESC + "OB" : s.C0.ESC + "[B";
									break;
								case 45:
									e.shiftKey || e.ctrlKey || (o.key = s.C0.ESC + "[2~");
									break;
								case 46:
									o.key = a ? s.C0.ESC + "[3;" + (a + 1) + "~" : s.C0.ESC + "[3~";
									break;
								case 36:
									o.key = a ? s.C0.ESC + "[1;" + (a + 1) + "H" : t ? s.C0.ESC + "OH" : s.C0.ESC + "[H";
									break;
								case 35:
									o.key = a ? s.C0.ESC + "[1;" + (a + 1) + "F" : t ? s.C0.ESC + "OF" : s.C0.ESC + "[F";
									break;
								case 33:
									e.shiftKey ? o.type = 2 : e.ctrlKey ? o.key = s.C0.ESC + "[5;" + (a + 1) + "~" : o.key = s.C0.ESC + "[5~";
									break;
								case 34:
									e.shiftKey ? o.type = 3 : e.ctrlKey ? o.key = s.C0.ESC + "[6;" + (a + 1) + "~" : o.key = s.C0.ESC + "[6~";
									break;
								case 112:
									o.key = a ? s.C0.ESC + "[1;" + (a + 1) + "P" : s.C0.ESC + "OP";
									break;
								case 113:
									o.key = a ? s.C0.ESC + "[1;" + (a + 1) + "Q" : s.C0.ESC + "OQ";
									break;
								case 114:
									o.key = a ? s.C0.ESC + "[1;" + (a + 1) + "R" : s.C0.ESC + "OR";
									break;
								case 115:
									o.key = a ? s.C0.ESC + "[1;" + (a + 1) + "S" : s.C0.ESC + "OS";
									break;
								case 116:
									o.key = a ? s.C0.ESC + "[15;" + (a + 1) + "~" : s.C0.ESC + "[15~";
									break;
								case 117:
									o.key = a ? s.C0.ESC + "[17;" + (a + 1) + "~" : s.C0.ESC + "[17~";
									break;
								case 118:
									o.key = a ? s.C0.ESC + "[18;" + (a + 1) + "~" : s.C0.ESC + "[18~";
									break;
								case 119:
									o.key = a ? s.C0.ESC + "[19;" + (a + 1) + "~" : s.C0.ESC + "[19~";
									break;
								case 120:
									o.key = a ? s.C0.ESC + "[20;" + (a + 1) + "~" : s.C0.ESC + "[20~";
									break;
								case 121:
									o.key = a ? s.C0.ESC + "[21;" + (a + 1) + "~" : s.C0.ESC + "[21~";
									break;
								case 122:
									o.key = a ? s.C0.ESC + "[23;" + (a + 1) + "~" : s.C0.ESC + "[23~";
									break;
								case 123:
									o.key = a ? s.C0.ESC + "[24;" + (a + 1) + "~" : s.C0.ESC + "[24~";
									break;
								default: if (!e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) if (i && !n || !e.altKey || e.metaKey) !i || e.altKey || e.ctrlKey || e.shiftKey || !e.metaKey ? e.key && !e.ctrlKey && !e.altKey && !e.metaKey && e.keyCode >= 48 && 1 === e.key.length ? o.key = e.key : e.key && e.ctrlKey && ("_" === e.key && (o.key = s.C0.US), "@" === e.key && (o.key = s.C0.NUL)) : 65 === e.keyCode && (o.type = 1);
								else {
									const i = r[e.keyCode]?.[e.shiftKey ? 1 : 0];
									if (i) o.key = s.C0.ESC + i;
									else if (e.keyCode >= 65 && e.keyCode <= 90) {
										const t = e.ctrlKey ? e.keyCode - 64 : e.keyCode + 32;
										let i = String.fromCharCode(t);
										e.shiftKey && (i = i.toUpperCase()), o.key = s.C0.ESC + i;
									} else if (32 === e.keyCode) o.key = s.C0.ESC + (e.ctrlKey ? s.C0.NUL : " ");
									else if ("Dead" === e.key && e.code.startsWith("Key")) {
										let t = e.code.slice(3, 4);
										e.shiftKey || (t = t.toLowerCase()), o.key = s.C0.ESC + t, o.cancel = !0;
									}
								}
								else e.keyCode >= 65 && e.keyCode <= 90 ? o.key = String.fromCharCode(e.keyCode - 64) : 32 === e.keyCode ? o.key = s.C0.NUL : e.keyCode >= 51 && e.keyCode <= 55 ? o.key = String.fromCharCode(e.keyCode - 51 + 27) : 56 === e.keyCode ? o.key = s.C0.DEL : 219 === e.keyCode ? o.key = s.C0.ESC : 220 === e.keyCode ? o.key = s.C0.FS : 221 === e.keyCode && (o.key = s.C0.GS);
							}
							return o;
						};
						const s = i(3534), r = {
							48: ["0", ")"],
							49: ["1", "!"],
							50: ["2", "@"],
							51: ["3", "#"],
							52: ["4", "$"],
							53: ["5", "%"],
							54: ["6", "^"],
							55: ["7", "&"],
							56: ["8", "*"],
							57: ["9", "("],
							186: [";", ":"],
							187: ["=", "+"],
							188: [",", "<"],
							189: ["-", "_"],
							190: [".", ">"],
							191: ["/", "?"],
							192: ["`", "~"],
							219: ["[", "{"],
							220: ["\\", "|"],
							221: ["]", "}"],
							222: ["'", "\""]
						};
					},
					726: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.Utf8ToUtf32 = t.StringToUtf32 = void 0, t.stringFromCodePoint = function(e) {
							return e > 65535 ? (e -= 65536, String.fromCharCode(55296 + (e >> 10)) + String.fromCharCode(e % 1024 + 56320)) : String.fromCharCode(e);
						}, t.utf32ToString = function(e, t = 0, i = e.length) {
							let s = "";
							for (let r = t; r < i; ++r) {
								let t = e[r];
								t > 65535 ? (t -= 65536, s += String.fromCharCode(55296 + (t >> 10)) + String.fromCharCode(t % 1024 + 56320)) : s += String.fromCharCode(t);
							}
							return s;
						}, t.StringToUtf32 = class {
							constructor() {
								this._interim = 0;
							}
							clear() {
								this._interim = 0;
							}
							decode(e, t) {
								const i = e.length;
								if (!i) return 0;
								let s = 0, r = 0;
								if (this._interim) {
									const i = e.charCodeAt(r++);
									56320 <= i && i <= 57343 ? t[s++] = 1024 * (this._interim - 55296) + i - 56320 + 65536 : (t[s++] = this._interim, t[s++] = i), this._interim = 0;
								}
								for (let n = r; n < i; ++n) {
									const r = e.charCodeAt(n);
									if (55296 <= r && r <= 56319) {
										if (++n >= i) return this._interim = r, s;
										const o = e.charCodeAt(n);
										56320 <= o && o <= 57343 ? t[s++] = 1024 * (r - 55296) + o - 56320 + 65536 : (t[s++] = r, t[s++] = o);
									} else 65279 !== r && (t[s++] = r);
								}
								return s;
							}
						}, t.Utf8ToUtf32 = class {
							constructor() {
								this.interim = /* @__PURE__ */ new Uint8Array(3);
							}
							clear() {
								this.interim.fill(0);
							}
							decode(e, t) {
								const i = e.length;
								if (!i) return 0;
								let s, r, n, o, a = 0, l = 0, h = 0;
								if (this.interim[0]) {
									let s = !1, r = this.interim[0];
									r &= 192 == (224 & r) ? 31 : 224 == (240 & r) ? 15 : 7;
									let n, o = 0;
									for (; (n = 63 & this.interim[++o]) && o < 4;) r <<= 6, r |= n;
									const l = 192 == (224 & this.interim[0]) ? 2 : 224 == (240 & this.interim[0]) ? 3 : 4, c = l - o;
									for (; h < c;) {
										if (h >= i) return 0;
										if (n = e[h++], 128 != (192 & n)) {
											h--, s = !0;
											break;
										}
										this.interim[o++] = n, r <<= 6, r |= 63 & n;
									}
									s || (2 === l ? r < 128 ? h-- : t[a++] = r : 3 === l ? r < 2048 || r >= 55296 && r <= 57343 || 65279 === r || (t[a++] = r) : r < 65536 || r > 1114111 || (t[a++] = r)), this.interim.fill(0);
								}
								const c = i - 4;
								let d = h;
								for (; d < i;) {
									for (; !(!(d < c) || 128 & (s = e[d]) || 128 & (r = e[d + 1]) || 128 & (n = e[d + 2]) || 128 & (o = e[d + 3]));) t[a++] = s, t[a++] = r, t[a++] = n, t[a++] = o, d += 4;
									if (s = e[d++], s < 128) t[a++] = s;
									else if (192 == (224 & s)) {
										if (d >= i) return this.interim[0] = s, a;
										if (r = e[d++], 128 != (192 & r)) {
											d--;
											continue;
										}
										if (l = (31 & s) << 6 | 63 & r, l < 128) {
											d--;
											continue;
										}
										t[a++] = l;
									} else if (224 == (240 & s)) {
										if (d >= i) return this.interim[0] = s, a;
										if (r = e[d++], 128 != (192 & r)) {
											d--;
											continue;
										}
										if (d >= i) return this.interim[0] = s, this.interim[1] = r, a;
										if (n = e[d++], 128 != (192 & n)) {
											d--;
											continue;
										}
										if (l = (15 & s) << 12 | (63 & r) << 6 | 63 & n, l < 2048 || l >= 55296 && l <= 57343 || 65279 === l) continue;
										t[a++] = l;
									} else if (240 == (248 & s)) {
										if (d >= i) return this.interim[0] = s, a;
										if (r = e[d++], 128 != (192 & r)) {
											d--;
											continue;
										}
										if (d >= i) return this.interim[0] = s, this.interim[1] = r, a;
										if (n = e[d++], 128 != (192 & n)) {
											d--;
											continue;
										}
										if (d >= i) return this.interim[0] = s, this.interim[1] = r, this.interim[2] = n, a;
										if (o = e[d++], 128 != (192 & o)) {
											d--;
											continue;
										}
										if (l = (7 & s) << 18 | (63 & r) << 12 | (63 & n) << 6 | 63 & o, l < 65536 || l > 1114111) continue;
										t[a++] = l;
									}
								}
								return a;
							}
						};
					},
					7428: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.UnicodeV6 = void 0;
						const s = i(6415), r = [
							[768, 879],
							[1155, 1158],
							[1160, 1161],
							[1425, 1469],
							[1471, 1471],
							[1473, 1474],
							[1476, 1477],
							[1479, 1479],
							[1536, 1539],
							[1552, 1557],
							[1611, 1630],
							[1648, 1648],
							[1750, 1764],
							[1767, 1768],
							[1770, 1773],
							[1807, 1807],
							[1809, 1809],
							[1840, 1866],
							[1958, 1968],
							[2027, 2035],
							[2305, 2306],
							[2364, 2364],
							[2369, 2376],
							[2381, 2381],
							[2385, 2388],
							[2402, 2403],
							[2433, 2433],
							[2492, 2492],
							[2497, 2500],
							[2509, 2509],
							[2530, 2531],
							[2561, 2562],
							[2620, 2620],
							[2625, 2626],
							[2631, 2632],
							[2635, 2637],
							[2672, 2673],
							[2689, 2690],
							[2748, 2748],
							[2753, 2757],
							[2759, 2760],
							[2765, 2765],
							[2786, 2787],
							[2817, 2817],
							[2876, 2876],
							[2879, 2879],
							[2881, 2883],
							[2893, 2893],
							[2902, 2902],
							[2946, 2946],
							[3008, 3008],
							[3021, 3021],
							[3134, 3136],
							[3142, 3144],
							[3146, 3149],
							[3157, 3158],
							[3260, 3260],
							[3263, 3263],
							[3270, 3270],
							[3276, 3277],
							[3298, 3299],
							[3393, 3395],
							[3405, 3405],
							[3530, 3530],
							[3538, 3540],
							[3542, 3542],
							[3633, 3633],
							[3636, 3642],
							[3655, 3662],
							[3761, 3761],
							[3764, 3769],
							[3771, 3772],
							[3784, 3789],
							[3864, 3865],
							[3893, 3893],
							[3895, 3895],
							[3897, 3897],
							[3953, 3966],
							[3968, 3972],
							[3974, 3975],
							[3984, 3991],
							[3993, 4028],
							[4038, 4038],
							[4141, 4144],
							[4146, 4146],
							[4150, 4151],
							[4153, 4153],
							[4184, 4185],
							[4448, 4607],
							[4959, 4959],
							[5906, 5908],
							[5938, 5940],
							[5970, 5971],
							[6002, 6003],
							[6068, 6069],
							[6071, 6077],
							[6086, 6086],
							[6089, 6099],
							[6109, 6109],
							[6155, 6157],
							[6313, 6313],
							[6432, 6434],
							[6439, 6440],
							[6450, 6450],
							[6457, 6459],
							[6679, 6680],
							[6912, 6915],
							[6964, 6964],
							[6966, 6970],
							[6972, 6972],
							[6978, 6978],
							[7019, 7027],
							[7616, 7626],
							[7678, 7679],
							[8203, 8207],
							[8234, 8238],
							[8288, 8291],
							[8298, 8303],
							[8400, 8431],
							[12330, 12335],
							[12441, 12442],
							[43014, 43014],
							[43019, 43019],
							[43045, 43046],
							[64286, 64286],
							[65024, 65039],
							[65056, 65059],
							[65279, 65279],
							[65529, 65531]
						], n = [
							[68097, 68099],
							[68101, 68102],
							[68108, 68111],
							[68152, 68154],
							[68159, 68159],
							[119143, 119145],
							[119155, 119170],
							[119173, 119179],
							[119210, 119213],
							[119362, 119364],
							[917505, 917505],
							[917536, 917631],
							[917760, 917999]
						];
						let o;
						t.UnicodeV6 = class {
							constructor() {
								if (this.version = "6", !o) {
									o = /* @__PURE__ */ new Uint8Array(65536), o.fill(1), o[0] = 0, o.fill(0, 1, 32), o.fill(0, 127, 160), o.fill(2, 4352, 4448), o[9001] = 2, o[9002] = 2, o.fill(2, 11904, 42192), o[12351] = 1, o.fill(2, 44032, 55204), o.fill(2, 63744, 64256), o.fill(2, 65040, 65050), o.fill(2, 65072, 65136), o.fill(2, 65280, 65377), o.fill(2, 65504, 65511);
									for (let e = 0; e < r.length; ++e) o.fill(0, r[e][0], r[e][1] + 1);
								}
							}
							wcwidth(e) {
								return e < 32 ? 0 : e < 127 ? 1 : e < 65536 ? o[e] : function(e, t) {
									let i, s = 0, r = t.length - 1;
									if (e < t[0][0] || e > t[r][1]) return !1;
									for (; r >= s;) if (i = s + r >> 1, e > t[i][1]) s = i + 1;
									else {
										if (!(e < t[i][0])) return !0;
										r = i - 1;
									}
									return !1;
								}(e, n) ? 0 : e >= 131072 && e <= 196605 || e >= 196608 && e <= 262141 ? 2 : 1;
							}
							charProperties(e, t) {
								let i = this.wcwidth(e), r = 0 === i && 0 !== t;
								if (r) {
									const e = s.UnicodeService.extractWidth(t);
									0 === e ? r = !1 : e > i && (i = e);
								}
								return s.UnicodeService.createPropertyValue(0, i, r);
							}
						};
					},
					3562: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.WriteBuffer = void 0;
						const s = i(7150), r = i(802);
						class n extends s.Disposable {
							constructor(e) {
								super(), this._action = e, this._writeBuffer = [], this._callbacks = [], this._pendingData = 0, this._bufferOffset = 0, this._isSyncWriting = !1, this._syncCalls = 0, this._didUserInput = !1, this._onWriteParsed = this._register(new r.Emitter()), this.onWriteParsed = this._onWriteParsed.event;
							}
							handleUserInput() {
								this._didUserInput = !0;
							}
							writeSync(e, t) {
								if (void 0 !== t && this._syncCalls > t) return void (this._syncCalls = 0);
								if (this._pendingData += e.length, this._writeBuffer.push(e), this._callbacks.push(void 0), this._syncCalls++, this._isSyncWriting) return;
								let i;
								for (this._isSyncWriting = !0; i = this._writeBuffer.shift();) {
									this._action(i);
									const e = this._callbacks.shift();
									e && e();
								}
								this._pendingData = 0, this._bufferOffset = 2147483647, this._isSyncWriting = !1, this._syncCalls = 0;
							}
							write(e, t) {
								if (this._pendingData > 5e7) throw new Error("write data discarded, use flow control to avoid losing data");
								if (!this._writeBuffer.length) {
									if (this._bufferOffset = 0, this._didUserInput) return this._didUserInput = !1, this._pendingData += e.length, this._writeBuffer.push(e), this._callbacks.push(t), void this._innerWrite();
									setTimeout((() => this._innerWrite()));
								}
								this._pendingData += e.length, this._writeBuffer.push(e), this._callbacks.push(t);
							}
							_innerWrite(e = 0, t = !0) {
								const i = e || performance.now();
								for (; this._writeBuffer.length > this._bufferOffset;) {
									const e = this._writeBuffer[this._bufferOffset], s = this._action(e, t);
									if (s) {
										const e = (e) => performance.now() - i >= 12 ? setTimeout((() => this._innerWrite(0, e))) : this._innerWrite(i, e);
										s.catch(((e) => (queueMicrotask((() => {
											throw e;
										})), Promise.resolve(!1)))).then(e);
										return;
									}
									const r = this._callbacks[this._bufferOffset];
									if (r && r(), this._bufferOffset++, this._pendingData -= e.length, performance.now() - i >= 12) break;
								}
								this._writeBuffer.length > this._bufferOffset ? (this._bufferOffset > 50 && (this._writeBuffer = this._writeBuffer.slice(this._bufferOffset), this._callbacks = this._callbacks.slice(this._bufferOffset), this._bufferOffset = 0), setTimeout((() => this._innerWrite()))) : (this._writeBuffer.length = 0, this._callbacks.length = 0, this._pendingData = 0, this._bufferOffset = 0), this._onWriteParsed.fire();
							}
						}
						t.WriteBuffer = n;
					},
					8693: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.parseColor = function(e) {
							if (!e) return;
							let t = e.toLowerCase();
							if (0 === t.indexOf("rgb:")) {
								t = t.slice(4);
								const e = i.exec(t);
								if (e) {
									const t = e[1] ? 15 : e[4] ? 255 : e[7] ? 4095 : 65535;
									return [
										Math.round(parseInt(e[1] || e[4] || e[7] || e[10], 16) / t * 255),
										Math.round(parseInt(e[2] || e[5] || e[8] || e[11], 16) / t * 255),
										Math.round(parseInt(e[3] || e[6] || e[9] || e[12], 16) / t * 255)
									];
								}
							} else if (0 === t.indexOf("#") && (t = t.slice(1), s.exec(t) && [
								3,
								6,
								9,
								12
							].includes(t.length))) {
								const e = t.length / 3, i = [
									0,
									0,
									0
								];
								for (let s = 0; s < 3; ++s) {
									const r = parseInt(t.slice(e * s, e * s + e), 16);
									i[s] = 1 === e ? r << 4 : 2 === e ? r : 3 === e ? r >> 4 : r >> 8;
								}
								return i;
							}
						}, t.toRgbString = function(e, t = 16) {
							const [i, s, n] = e;
							return `rgb:${r(i, t)}/${r(s, t)}/${r(n, t)}`;
						};
						const i = /^([\da-f])\/([\da-f])\/([\da-f])$|^([\da-f]{2})\/([\da-f]{2})\/([\da-f]{2})$|^([\da-f]{3})\/([\da-f]{3})\/([\da-f]{3})$|^([\da-f]{4})\/([\da-f]{4})\/([\da-f]{4})$/, s = /^[\da-f]+$/;
						function r(e, t) {
							const i = e.toString(16), s = i.length < 2 ? "0" + i : i;
							switch (t) {
								case 4: return i[0];
								case 8: return s;
								case 12: return (s + s).slice(0, 3);
								default: return s + s;
							}
						}
					},
					1263: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.PAYLOAD_LIMIT = void 0, t.PAYLOAD_LIMIT = 1e7;
					},
					9823: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.DcsHandler = t.DcsParser = void 0;
						const s = i(726), r = i(7262), n = i(1263), o = [];
						t.DcsParser = class {
							constructor() {
								this._handlers = Object.create(null), this._active = o, this._ident = 0, this._handlerFb = () => {}, this._stack = {
									paused: !1,
									loopPosition: 0,
									fallThrough: !1
								};
							}
							dispose() {
								this._handlers = Object.create(null), this._handlerFb = () => {}, this._active = o;
							}
							registerHandler(e, t) {
								void 0 === this._handlers[e] && (this._handlers[e] = []);
								const i = this._handlers[e];
								return i.push(t), { dispose: () => {
									const e = i.indexOf(t);
									-1 !== e && i.splice(e, 1);
								} };
							}
							clearHandler(e) {
								this._handlers[e] && delete this._handlers[e];
							}
							setHandlerFallback(e) {
								this._handlerFb = e;
							}
							reset() {
								if (this._active.length) for (let e = this._stack.paused ? this._stack.loopPosition - 1 : this._active.length - 1; e >= 0; --e) this._active[e].unhook(!1);
								this._stack.paused = !1, this._active = o, this._ident = 0;
							}
							hook(e, t) {
								if (this.reset(), this._ident = e, this._active = this._handlers[e] || o, this._active.length) for (let e = this._active.length - 1; e >= 0; e--) this._active[e].hook(t);
								else this._handlerFb(this._ident, "HOOK", t);
							}
							put(e, t, i) {
								if (this._active.length) for (let s = this._active.length - 1; s >= 0; s--) this._active[s].put(e, t, i);
								else this._handlerFb(this._ident, "PUT", (0, s.utf32ToString)(e, t, i));
							}
							unhook(e, t = !0) {
								if (this._active.length) {
									let i = !1, s = this._active.length - 1, r = !1;
									if (this._stack.paused && (s = this._stack.loopPosition - 1, i = t, r = this._stack.fallThrough, this._stack.paused = !1), !r && !1 === i) {
										for (; s >= 0 && (i = this._active[s].unhook(e), !0 !== i); s--) if (i instanceof Promise) return this._stack.paused = !0, this._stack.loopPosition = s, this._stack.fallThrough = !1, i;
										s--;
									}
									for (; s >= 0; s--) if (i = this._active[s].unhook(!1), i instanceof Promise) return this._stack.paused = !0, this._stack.loopPosition = s, this._stack.fallThrough = !0, i;
								} else this._handlerFb(this._ident, "UNHOOK", e);
								this._active = o, this._ident = 0;
							}
						};
						const a = new r.Params();
						a.addParam(0), t.DcsHandler = class {
							constructor(e) {
								this._handler = e, this._data = "", this._params = a, this._hitLimit = !1;
							}
							hook(e) {
								this._params = e.length > 1 || e.params[0] ? e.clone() : a, this._data = "", this._hitLimit = !1;
							}
							put(e, t, i) {
								this._hitLimit || (this._data += (0, s.utf32ToString)(e, t, i), this._data.length > n.PAYLOAD_LIMIT && (this._data = "", this._hitLimit = !0));
							}
							unhook(e) {
								let t = !1;
								if (this._hitLimit) t = !1;
								else if (e && (t = this._handler(this._data, this._params), t instanceof Promise)) return t.then(((e) => (this._params = a, this._data = "", this._hitLimit = !1, e)));
								return this._params = a, this._data = "", this._hitLimit = !1, t;
							}
						};
					},
					6717: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.EscapeSequenceParser = t.VT500_TRANSITION_TABLE = t.TransitionTable = void 0;
						const s = i(7150), r = i(7262), n = i(1346), o = i(9823);
						class a {
							constructor(e) {
								this.table = new Uint8Array(e);
							}
							setDefault(e, t) {
								this.table.fill(e << 4 | t);
							}
							add(e, t, i, s) {
								this.table[t << 8 | e] = i << 4 | s;
							}
							addMany(e, t, i, s) {
								for (let r = 0; r < e.length; r++) this.table[t << 8 | e[r]] = i << 4 | s;
							}
						}
						t.TransitionTable = a;
						const l = 160;
						t.VT500_TRANSITION_TABLE = function() {
							const e = new a(4095), t = Array.apply(null, Array(256)).map(((e, t) => t)), i = (e, i) => t.slice(e, i), s = i(32, 127), r = i(0, 24);
							r.push(25), r.push.apply(r, i(28, 32));
							const n = i(0, 14);
							let o;
							for (o in e.setDefault(1, 0), e.addMany(s, 0, 2, 0), n) e.addMany([
								24,
								26,
								153,
								154
							], o, 3, 0), e.addMany(i(128, 144), o, 3, 0), e.addMany(i(144, 152), o, 3, 0), e.add(156, o, 0, 0), e.add(27, o, 11, 1), e.add(157, o, 4, 8), e.addMany([
								152,
								158,
								159
							], o, 0, 7), e.add(155, o, 11, 3), e.add(144, o, 11, 9);
							return e.addMany(r, 0, 3, 0), e.addMany(r, 1, 3, 1), e.add(127, 1, 0, 1), e.addMany(r, 8, 0, 8), e.addMany(r, 3, 3, 3), e.add(127, 3, 0, 3), e.addMany(r, 4, 3, 4), e.add(127, 4, 0, 4), e.addMany(r, 6, 3, 6), e.addMany(r, 5, 3, 5), e.add(127, 5, 0, 5), e.addMany(r, 2, 3, 2), e.add(127, 2, 0, 2), e.add(93, 1, 4, 8), e.addMany(s, 8, 5, 8), e.add(127, 8, 5, 8), e.addMany([
								156,
								27,
								24,
								26,
								7
							], 8, 6, 0), e.addMany(i(28, 32), 8, 0, 8), e.addMany([
								88,
								94,
								95
							], 1, 0, 7), e.addMany(s, 7, 0, 7), e.addMany(r, 7, 0, 7), e.add(156, 7, 0, 0), e.add(127, 7, 0, 7), e.add(91, 1, 11, 3), e.addMany(i(64, 127), 3, 7, 0), e.addMany(i(48, 60), 3, 8, 4), e.addMany([
								60,
								61,
								62,
								63
							], 3, 9, 4), e.addMany(i(48, 60), 4, 8, 4), e.addMany(i(64, 127), 4, 7, 0), e.addMany([
								60,
								61,
								62,
								63
							], 4, 0, 6), e.addMany(i(32, 64), 6, 0, 6), e.add(127, 6, 0, 6), e.addMany(i(64, 127), 6, 0, 0), e.addMany(i(32, 48), 3, 9, 5), e.addMany(i(32, 48), 5, 9, 5), e.addMany(i(48, 64), 5, 0, 6), e.addMany(i(64, 127), 5, 7, 0), e.addMany(i(32, 48), 4, 9, 5), e.addMany(i(32, 48), 1, 9, 2), e.addMany(i(32, 48), 2, 9, 2), e.addMany(i(48, 127), 2, 10, 0), e.addMany(i(48, 80), 1, 10, 0), e.addMany(i(81, 88), 1, 10, 0), e.addMany([
								89,
								90,
								92
							], 1, 10, 0), e.addMany(i(96, 127), 1, 10, 0), e.add(80, 1, 11, 9), e.addMany(r, 9, 0, 9), e.add(127, 9, 0, 9), e.addMany(i(28, 32), 9, 0, 9), e.addMany(i(32, 48), 9, 9, 12), e.addMany(i(48, 60), 9, 8, 10), e.addMany([
								60,
								61,
								62,
								63
							], 9, 9, 10), e.addMany(r, 11, 0, 11), e.addMany(i(32, 128), 11, 0, 11), e.addMany(i(28, 32), 11, 0, 11), e.addMany(r, 10, 0, 10), e.add(127, 10, 0, 10), e.addMany(i(28, 32), 10, 0, 10), e.addMany(i(48, 60), 10, 8, 10), e.addMany([
								60,
								61,
								62,
								63
							], 10, 0, 11), e.addMany(i(32, 48), 10, 9, 12), e.addMany(r, 12, 0, 12), e.add(127, 12, 0, 12), e.addMany(i(28, 32), 12, 0, 12), e.addMany(i(32, 48), 12, 9, 12), e.addMany(i(48, 64), 12, 0, 11), e.addMany(i(64, 127), 12, 12, 13), e.addMany(i(64, 127), 10, 12, 13), e.addMany(i(64, 127), 9, 12, 13), e.addMany(r, 13, 13, 13), e.addMany(s, 13, 13, 13), e.add(127, 13, 0, 13), e.addMany([
								27,
								156,
								24,
								26
							], 13, 14, 0), e.add(l, 0, 2, 0), e.add(l, 8, 5, 8), e.add(l, 6, 0, 6), e.add(l, 11, 0, 11), e.add(l, 13, 13, 13), e;
						}();
						class h extends s.Disposable {
							constructor(e = t.VT500_TRANSITION_TABLE) {
								super(), this._transitions = e, this._parseStack = {
									state: 0,
									handlers: [],
									handlerPos: 0,
									transition: 0,
									chunkPos: 0
								}, this.initialState = 0, this.currentState = this.initialState, this._params = new r.Params(), this._params.addParam(0), this._collect = 0, this.precedingJoinState = 0, this._printHandlerFb = (e, t, i) => {}, this._executeHandlerFb = (e) => {}, this._csiHandlerFb = (e, t) => {}, this._escHandlerFb = (e) => {}, this._errorHandlerFb = (e) => e, this._printHandler = this._printHandlerFb, this._executeHandlers = Object.create(null), this._csiHandlers = Object.create(null), this._escHandlers = Object.create(null), this._register((0, s.toDisposable)((() => {
									this._csiHandlers = Object.create(null), this._executeHandlers = Object.create(null), this._escHandlers = Object.create(null);
								}))), this._oscParser = this._register(new n.OscParser()), this._dcsParser = this._register(new o.DcsParser()), this._errorHandler = this._errorHandlerFb, this.registerEscHandler({ final: "\\" }, (() => !0));
							}
							_identifier(e, t = [64, 126]) {
								let i = 0;
								if (e.prefix) {
									if (e.prefix.length > 1) throw new Error("only one byte as prefix supported");
									if (i = e.prefix.charCodeAt(0), i && 60 > i || i > 63) throw new Error("prefix must be in range 0x3c .. 0x3f");
								}
								if (e.intermediates) {
									if (e.intermediates.length > 2) throw new Error("only two bytes as intermediates are supported");
									for (let t = 0; t < e.intermediates.length; ++t) {
										const s = e.intermediates.charCodeAt(t);
										if (32 > s || s > 47) throw new Error("intermediate must be in range 0x20 .. 0x2f");
										i <<= 8, i |= s;
									}
								}
								if (1 !== e.final.length) throw new Error("final must be a single byte");
								const s = e.final.charCodeAt(0);
								if (t[0] > s || s > t[1]) throw new Error(`final must be in range ${t[0]} .. ${t[1]}`);
								return i <<= 8, i |= s, i;
							}
							identToString(e) {
								const t = [];
								for (; e;) t.push(String.fromCharCode(255 & e)), e >>= 8;
								return t.reverse().join("");
							}
							setPrintHandler(e) {
								this._printHandler = e;
							}
							clearPrintHandler() {
								this._printHandler = this._printHandlerFb;
							}
							registerEscHandler(e, t) {
								const i = this._identifier(e, [48, 126]);
								void 0 === this._escHandlers[i] && (this._escHandlers[i] = []);
								const s = this._escHandlers[i];
								return s.push(t), { dispose: () => {
									const e = s.indexOf(t);
									-1 !== e && s.splice(e, 1);
								} };
							}
							clearEscHandler(e) {
								this._escHandlers[this._identifier(e, [48, 126])] && delete this._escHandlers[this._identifier(e, [48, 126])];
							}
							setEscHandlerFallback(e) {
								this._escHandlerFb = e;
							}
							setExecuteHandler(e, t) {
								this._executeHandlers[e.charCodeAt(0)] = t;
							}
							clearExecuteHandler(e) {
								this._executeHandlers[e.charCodeAt(0)] && delete this._executeHandlers[e.charCodeAt(0)];
							}
							setExecuteHandlerFallback(e) {
								this._executeHandlerFb = e;
							}
							registerCsiHandler(e, t) {
								const i = this._identifier(e);
								void 0 === this._csiHandlers[i] && (this._csiHandlers[i] = []);
								const s = this._csiHandlers[i];
								return s.push(t), { dispose: () => {
									const e = s.indexOf(t);
									-1 !== e && s.splice(e, 1);
								} };
							}
							clearCsiHandler(e) {
								this._csiHandlers[this._identifier(e)] && delete this._csiHandlers[this._identifier(e)];
							}
							setCsiHandlerFallback(e) {
								this._csiHandlerFb = e;
							}
							registerDcsHandler(e, t) {
								return this._dcsParser.registerHandler(this._identifier(e), t);
							}
							clearDcsHandler(e) {
								this._dcsParser.clearHandler(this._identifier(e));
							}
							setDcsHandlerFallback(e) {
								this._dcsParser.setHandlerFallback(e);
							}
							registerOscHandler(e, t) {
								return this._oscParser.registerHandler(e, t);
							}
							clearOscHandler(e) {
								this._oscParser.clearHandler(e);
							}
							setOscHandlerFallback(e) {
								this._oscParser.setHandlerFallback(e);
							}
							setErrorHandler(e) {
								this._errorHandler = e;
							}
							clearErrorHandler() {
								this._errorHandler = this._errorHandlerFb;
							}
							reset() {
								this.currentState = this.initialState, this._oscParser.reset(), this._dcsParser.reset(), this._params.reset(), this._params.addParam(0), this._collect = 0, this.precedingJoinState = 0, 0 !== this._parseStack.state && (this._parseStack.state = 2, this._parseStack.handlers = []);
							}
							_preserveStack(e, t, i, s, r) {
								this._parseStack.state = e, this._parseStack.handlers = t, this._parseStack.handlerPos = i, this._parseStack.transition = s, this._parseStack.chunkPos = r;
							}
							parse(e, t, i) {
								let s, r = 0, n = 0, o = 0;
								if (this._parseStack.state) if (2 === this._parseStack.state) this._parseStack.state = 0, o = this._parseStack.chunkPos + 1;
								else {
									if (void 0 === i || 1 === this._parseStack.state) throw this._parseStack.state = 1, /* @__PURE__ */ new Error("improper continuation due to previous async handler, giving up parsing");
									const t = this._parseStack.handlers;
									let n = this._parseStack.handlerPos - 1;
									switch (this._parseStack.state) {
										case 3:
											if (!1 === i && n > -1) {
												for (; n >= 0 && (s = t[n](this._params), !0 !== s); n--) if (s instanceof Promise) return this._parseStack.handlerPos = n, s;
											}
											this._parseStack.handlers = [];
											break;
										case 4:
											if (!1 === i && n > -1) {
												for (; n >= 0 && (s = t[n](), !0 !== s); n--) if (s instanceof Promise) return this._parseStack.handlerPos = n, s;
											}
											this._parseStack.handlers = [];
											break;
										case 6:
											if (r = e[this._parseStack.chunkPos], s = this._dcsParser.unhook(24 !== r && 26 !== r, i), s) return s;
											27 === r && (this._parseStack.transition |= 1), this._params.reset(), this._params.addParam(0), this._collect = 0;
											break;
										case 5:
											if (r = e[this._parseStack.chunkPos], s = this._oscParser.end(24 !== r && 26 !== r, i), s) return s;
											27 === r && (this._parseStack.transition |= 1), this._params.reset(), this._params.addParam(0), this._collect = 0;
									}
									this._parseStack.state = 0, o = this._parseStack.chunkPos + 1, this.precedingJoinState = 0, this.currentState = 15 & this._parseStack.transition;
								}
								for (let i = o; i < t; ++i) {
									switch (r = e[i], n = this._transitions.table[this.currentState << 8 | (r < 160 ? r : l)], n >> 4) {
										case 2:
											for (let s = i + 1;; ++s) {
												if (s >= t || (r = e[s]) < 32 || r > 126 && r < l) {
													this._printHandler(e, i, s), i = s - 1;
													break;
												}
												if (++s >= t || (r = e[s]) < 32 || r > 126 && r < l) {
													this._printHandler(e, i, s), i = s - 1;
													break;
												}
												if (++s >= t || (r = e[s]) < 32 || r > 126 && r < l) {
													this._printHandler(e, i, s), i = s - 1;
													break;
												}
												if (++s >= t || (r = e[s]) < 32 || r > 126 && r < l) {
													this._printHandler(e, i, s), i = s - 1;
													break;
												}
											}
											break;
										case 3:
											this._executeHandlers[r] ? this._executeHandlers[r]() : this._executeHandlerFb(r), this.precedingJoinState = 0;
											break;
										case 0: break;
										case 1:
											if (this._errorHandler({
												position: i,
												code: r,
												currentState: this.currentState,
												collect: this._collect,
												params: this._params,
												abort: !1
											}).abort) return;
											break;
										case 7:
											const o = this._csiHandlers[this._collect << 8 | r];
											let a = o ? o.length - 1 : -1;
											for (; a >= 0 && (s = o[a](this._params), !0 !== s); a--) if (s instanceof Promise) return this._preserveStack(3, o, a, n, i), s;
											a < 0 && this._csiHandlerFb(this._collect << 8 | r, this._params), this.precedingJoinState = 0;
											break;
										case 8:
											do
												switch (r) {
													case 59:
														this._params.addParam(0);
														break;
													case 58:
														this._params.addSubParam(-1);
														break;
													default: this._params.addDigit(r - 48);
												}
											while (++i < t && (r = e[i]) > 47 && r < 60);
											i--;
											break;
										case 9:
											this._collect <<= 8, this._collect |= r;
											break;
										case 10:
											const h = this._escHandlers[this._collect << 8 | r];
											let c = h ? h.length - 1 : -1;
											for (; c >= 0 && (s = h[c](), !0 !== s); c--) if (s instanceof Promise) return this._preserveStack(4, h, c, n, i), s;
											c < 0 && this._escHandlerFb(this._collect << 8 | r), this.precedingJoinState = 0;
											break;
										case 11:
											this._params.reset(), this._params.addParam(0), this._collect = 0;
											break;
										case 12:
											this._dcsParser.hook(this._collect << 8 | r, this._params);
											break;
										case 13:
											for (let s = i + 1;; ++s) if (s >= t || 24 === (r = e[s]) || 26 === r || 27 === r || r > 127 && r < l) {
												this._dcsParser.put(e, i, s), i = s - 1;
												break;
											}
											break;
										case 14:
											if (s = this._dcsParser.unhook(24 !== r && 26 !== r), s) return this._preserveStack(6, [], 0, n, i), s;
											27 === r && (n |= 1), this._params.reset(), this._params.addParam(0), this._collect = 0, this.precedingJoinState = 0;
											break;
										case 4:
											this._oscParser.start();
											break;
										case 5:
											for (let s = i + 1;; s++) if (s >= t || (r = e[s]) < 32 || r > 127 && r < l) {
												this._oscParser.put(e, i, s), i = s - 1;
												break;
											}
											break;
										case 6:
											if (s = this._oscParser.end(24 !== r && 26 !== r), s) return this._preserveStack(5, [], 0, n, i), s;
											27 === r && (n |= 1), this._params.reset(), this._params.addParam(0), this._collect = 0, this.precedingJoinState = 0;
									}
									this.currentState = 15 & n;
								}
							}
						}
						t.EscapeSequenceParser = h;
					},
					1346: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.OscHandler = t.OscParser = void 0;
						const s = i(1263), r = i(726), n = [];
						t.OscParser = class {
							constructor() {
								this._state = 0, this._active = n, this._id = -1, this._handlers = Object.create(null), this._handlerFb = () => {}, this._stack = {
									paused: !1,
									loopPosition: 0,
									fallThrough: !1
								};
							}
							registerHandler(e, t) {
								void 0 === this._handlers[e] && (this._handlers[e] = []);
								const i = this._handlers[e];
								return i.push(t), { dispose: () => {
									const e = i.indexOf(t);
									-1 !== e && i.splice(e, 1);
								} };
							}
							clearHandler(e) {
								this._handlers[e] && delete this._handlers[e];
							}
							setHandlerFallback(e) {
								this._handlerFb = e;
							}
							dispose() {
								this._handlers = Object.create(null), this._handlerFb = () => {}, this._active = n;
							}
							reset() {
								if (2 === this._state) for (let e = this._stack.paused ? this._stack.loopPosition - 1 : this._active.length - 1; e >= 0; --e) this._active[e].end(!1);
								this._stack.paused = !1, this._active = n, this._id = -1, this._state = 0;
							}
							_start() {
								if (this._active = this._handlers[this._id] || n, this._active.length) for (let e = this._active.length - 1; e >= 0; e--) this._active[e].start();
								else this._handlerFb(this._id, "START");
							}
							_put(e, t, i) {
								if (this._active.length) for (let s = this._active.length - 1; s >= 0; s--) this._active[s].put(e, t, i);
								else this._handlerFb(this._id, "PUT", (0, r.utf32ToString)(e, t, i));
							}
							start() {
								this.reset(), this._state = 1;
							}
							put(e, t, i) {
								if (3 !== this._state) {
									if (1 === this._state) for (; t < i;) {
										const i = e[t++];
										if (59 === i) {
											this._state = 2, this._start();
											break;
										}
										if (i < 48 || 57 < i) return void (this._state = 3);
										-1 === this._id && (this._id = 0), this._id = 10 * this._id + i - 48;
									}
									2 === this._state && i - t > 0 && this._put(e, t, i);
								}
							}
							end(e, t = !0) {
								if (0 !== this._state) {
									if (3 !== this._state) if (1 === this._state && this._start(), this._active.length) {
										let i = !1, s = this._active.length - 1, r = !1;
										if (this._stack.paused && (s = this._stack.loopPosition - 1, i = t, r = this._stack.fallThrough, this._stack.paused = !1), !r && !1 === i) {
											for (; s >= 0 && (i = this._active[s].end(e), !0 !== i); s--) if (i instanceof Promise) return this._stack.paused = !0, this._stack.loopPosition = s, this._stack.fallThrough = !1, i;
											s--;
										}
										for (; s >= 0; s--) if (i = this._active[s].end(!1), i instanceof Promise) return this._stack.paused = !0, this._stack.loopPosition = s, this._stack.fallThrough = !0, i;
									} else this._handlerFb(this._id, "END", e);
									this._active = n, this._id = -1, this._state = 0;
								}
							}
						}, t.OscHandler = class {
							constructor(e) {
								this._handler = e, this._data = "", this._hitLimit = !1;
							}
							start() {
								this._data = "", this._hitLimit = !1;
							}
							put(e, t, i) {
								this._hitLimit || (this._data += (0, r.utf32ToString)(e, t, i), this._data.length > s.PAYLOAD_LIMIT && (this._data = "", this._hitLimit = !0));
							}
							end(e) {
								let t = !1;
								if (this._hitLimit) t = !1;
								else if (e && (t = this._handler(this._data), t instanceof Promise)) return t.then(((e) => (this._data = "", this._hitLimit = !1, e)));
								return this._data = "", this._hitLimit = !1, t;
							}
						};
					},
					7262: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.Params = void 0;
						const i = 2147483647;
						class s {
							static fromArray(e) {
								const t = new s();
								if (!e.length) return t;
								for (let i = Array.isArray(e[0]) ? 1 : 0; i < e.length; ++i) {
									const s = e[i];
									if (Array.isArray(s)) for (let e = 0; e < s.length; ++e) t.addSubParam(s[e]);
									else t.addParam(s);
								}
								return t;
							}
							constructor(e = 32, t = 32) {
								if (this.maxLength = e, this.maxSubParamsLength = t, t > 256) throw new Error("maxSubParamsLength must not be greater than 256");
								this.params = new Int32Array(e), this.length = 0, this._subParams = new Int32Array(t), this._subParamsLength = 0, this._subParamsIdx = new Uint16Array(e), this._rejectDigits = !1, this._rejectSubDigits = !1, this._digitIsSub = !1;
							}
							clone() {
								const e = new s(this.maxLength, this.maxSubParamsLength);
								return e.params.set(this.params), e.length = this.length, e._subParams.set(this._subParams), e._subParamsLength = this._subParamsLength, e._subParamsIdx.set(this._subParamsIdx), e._rejectDigits = this._rejectDigits, e._rejectSubDigits = this._rejectSubDigits, e._digitIsSub = this._digitIsSub, e;
							}
							toArray() {
								const e = [];
								for (let t = 0; t < this.length; ++t) {
									e.push(this.params[t]);
									const i = this._subParamsIdx[t] >> 8, s = 255 & this._subParamsIdx[t];
									s - i > 0 && e.push(Array.prototype.slice.call(this._subParams, i, s));
								}
								return e;
							}
							reset() {
								this.length = 0, this._subParamsLength = 0, this._rejectDigits = !1, this._rejectSubDigits = !1, this._digitIsSub = !1;
							}
							addParam(e) {
								if (this._digitIsSub = !1, this.length >= this.maxLength) this._rejectDigits = !0;
								else {
									if (e < -1) throw new Error("values lesser than -1 are not allowed");
									this._subParamsIdx[this.length] = this._subParamsLength << 8 | this._subParamsLength, this.params[this.length++] = e > i ? i : e;
								}
							}
							addSubParam(e) {
								if (this._digitIsSub = !0, this.length) if (this._rejectDigits || this._subParamsLength >= this.maxSubParamsLength) this._rejectSubDigits = !0;
								else {
									if (e < -1) throw new Error("values lesser than -1 are not allowed");
									this._subParams[this._subParamsLength++] = e > i ? i : e, this._subParamsIdx[this.length - 1]++;
								}
							}
							hasSubParams(e) {
								return (255 & this._subParamsIdx[e]) - (this._subParamsIdx[e] >> 8) > 0;
							}
							getSubParams(e) {
								const t = this._subParamsIdx[e] >> 8, i = 255 & this._subParamsIdx[e];
								return i - t > 0 ? this._subParams.subarray(t, i) : null;
							}
							getSubParamsAll() {
								const e = {};
								for (let t = 0; t < this.length; ++t) {
									const i = this._subParamsIdx[t] >> 8, s = 255 & this._subParamsIdx[t];
									s - i > 0 && (e[t] = this._subParams.slice(i, s));
								}
								return e;
							}
							addDigit(e) {
								let t;
								if (this._rejectDigits || !(t = this._digitIsSub ? this._subParamsLength : this.length) || this._digitIsSub && this._rejectSubDigits) return;
								const s = this._digitIsSub ? this._subParams : this.params, r = s[t - 1];
								s[t - 1] = ~r ? Math.min(10 * r + e, i) : e;
							}
						}
						t.Params = s;
					},
					3027: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.AddonManager = void 0, t.AddonManager = class {
							constructor() {
								this._addons = [];
							}
							dispose() {
								for (let e = this._addons.length - 1; e >= 0; e--) this._addons[e].instance.dispose();
							}
							loadAddon(e, t) {
								const i = {
									instance: t,
									dispose: t.dispose,
									isDisposed: !1
								};
								this._addons.push(i), t.dispose = () => this._wrappedAddonDispose(i), t.activate(e);
							}
							_wrappedAddonDispose(e) {
								if (e.isDisposed) return;
								let t = -1;
								for (let i = 0; i < this._addons.length; i++) if (this._addons[i] === e) {
									t = i;
									break;
								}
								if (-1 === t) throw new Error("Could not dispose an addon that has not been loaded");
								e.isDisposed = !0, e.dispose.apply(e.instance), this._addons.splice(t, 1);
							}
						};
					},
					3235: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.BufferApiView = void 0;
						const s = i(793), r = i(3055);
						t.BufferApiView = class {
							constructor(e, t) {
								this._buffer = e, this.type = t;
							}
							init(e) {
								return this._buffer = e, this;
							}
							get cursorY() {
								return this._buffer.y;
							}
							get cursorX() {
								return this._buffer.x;
							}
							get viewportY() {
								return this._buffer.ydisp;
							}
							get baseY() {
								return this._buffer.ybase;
							}
							get length() {
								return this._buffer.lines.length;
							}
							getLine(e) {
								const t = this._buffer.lines.get(e);
								if (t) return new s.BufferLineApiView(t);
							}
							getNullCell() {
								return new r.CellData();
							}
						};
					},
					793: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.BufferLineApiView = void 0;
						const s = i(3055);
						t.BufferLineApiView = class {
							constructor(e) {
								this._line = e;
							}
							get isWrapped() {
								return this._line.isWrapped;
							}
							get length() {
								return this._line.length;
							}
							getCell(e, t) {
								if (!(e < 0 || e >= this._line.length)) return t ? (this._line.loadCell(e, t), t) : this._line.loadCell(e, new s.CellData());
							}
							translateToString(e, t, i) {
								return this._line.translateToString(e, t, i);
							}
						};
					},
					5101: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.BufferNamespaceApi = void 0;
						const s = i(3235), r = i(7150), n = i(802);
						class o extends r.Disposable {
							constructor(e) {
								super(), this._core = e, this._onBufferChange = this._register(new n.Emitter()), this.onBufferChange = this._onBufferChange.event, this._normal = new s.BufferApiView(this._core.buffers.normal, "normal"), this._alternate = new s.BufferApiView(this._core.buffers.alt, "alternate"), this._core.buffers.onBufferActivate((() => this._onBufferChange.fire(this.active)));
							}
							get active() {
								if (this._core.buffers.active === this._core.buffers.normal) return this.normal;
								if (this._core.buffers.active === this._core.buffers.alt) return this.alternate;
								throw new Error("Active buffer is neither normal nor alternate");
							}
							get normal() {
								return this._normal.init(this._core.buffers.normal);
							}
							get alternate() {
								return this._alternate.init(this._core.buffers.alt);
							}
						}
						t.BufferNamespaceApi = o;
					},
					6097: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.ParserApi = void 0, t.ParserApi = class {
							constructor(e) {
								this._core = e;
							}
							registerCsiHandler(e, t) {
								return this._core.registerCsiHandler(e, ((e) => t(e.toArray())));
							}
							addCsiHandler(e, t) {
								return this.registerCsiHandler(e, t);
							}
							registerDcsHandler(e, t) {
								return this._core.registerDcsHandler(e, ((e, i) => t(e, i.toArray())));
							}
							addDcsHandler(e, t) {
								return this.registerDcsHandler(e, t);
							}
							registerEscHandler(e, t) {
								return this._core.registerEscHandler(e, t);
							}
							addEscHandler(e, t) {
								return this.registerEscHandler(e, t);
							}
							registerOscHandler(e, t) {
								return this._core.registerOscHandler(e, t);
							}
							addOscHandler(e, t) {
								return this.registerOscHandler(e, t);
							}
						};
					},
					4335: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.UnicodeApi = void 0, t.UnicodeApi = class {
							constructor(e) {
								this._core = e;
							}
							register(e) {
								this._core.unicodeService.register(e);
							}
							get versions() {
								return this._core.unicodeService.versions;
							}
							get activeVersion() {
								return this._core.unicodeService.activeVersion;
							}
							set activeVersion(e) {
								this._core.unicodeService.activeVersion = e;
							}
						};
					},
					9640: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.BufferService = t.MINIMUM_ROWS = t.MINIMUM_COLS = void 0;
						const n = i(7150), o = i(4097), a = i(6501), l = i(802);
						t.MINIMUM_COLS = 2, t.MINIMUM_ROWS = 1;
						let h = class extends n.Disposable {
							get buffer() {
								return this.buffers.active;
							}
							constructor(e) {
								super(), this.isUserScrolling = !1, this._onResize = this._register(new l.Emitter()), this.onResize = this._onResize.event, this._onScroll = this._register(new l.Emitter()), this.onScroll = this._onScroll.event, this.cols = Math.max(e.rawOptions.cols || 0, t.MINIMUM_COLS), this.rows = Math.max(e.rawOptions.rows || 0, t.MINIMUM_ROWS), this.buffers = this._register(new o.BufferSet(e, this)), this._register(this.buffers.onBufferActivate(((e) => {
									this._onScroll.fire(e.activeBuffer.ydisp);
								})));
							}
							resize(e, t) {
								const i = this.cols !== e, s = this.rows !== t;
								this.cols = e, this.rows = t, this.buffers.resize(e, t), this._onResize.fire({
									cols: e,
									rows: t,
									colsChanged: i,
									rowsChanged: s
								});
							}
							reset() {
								this.buffers.reset(), this.isUserScrolling = !1;
							}
							scroll(e, t = !1) {
								const i = this.buffer;
								let s;
								s = this._cachedBlankLine, s && s.length === this.cols && s.getFg(0) === e.fg && s.getBg(0) === e.bg || (s = i.getBlankLine(e, t), this._cachedBlankLine = s), s.isWrapped = t;
								const r = i.ybase + i.scrollTop, n = i.ybase + i.scrollBottom;
								if (0 === i.scrollTop) {
									const e = i.lines.isFull;
									n === i.lines.length - 1 ? e ? i.lines.recycle().copyFrom(s) : i.lines.push(s.clone()) : i.lines.splice(n + 1, 0, s.clone()), e ? this.isUserScrolling && (i.ydisp = Math.max(i.ydisp - 1, 0)) : (i.ybase++, this.isUserScrolling || i.ydisp++);
								} else {
									const e = n - r + 1;
									i.lines.shiftElements(r + 1, e - 1, -1), i.lines.set(n, s.clone());
								}
								this.isUserScrolling || (i.ydisp = i.ybase), this._onScroll.fire(i.ydisp);
							}
							scrollLines(e, t) {
								const i = this.buffer;
								if (e < 0) {
									if (0 === i.ydisp) return;
									this.isUserScrolling = !0;
								} else e + i.ydisp >= i.ybase && (this.isUserScrolling = !1);
								const s = i.ydisp;
								i.ydisp = Math.max(Math.min(i.ydisp + e, i.ybase), 0), s !== i.ydisp && (t || this._onScroll.fire(i.ydisp));
							}
						};
						t.BufferService = h, t.BufferService = h = s([r(0, a.IOptionsService)], h);
					},
					5746: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.CharsetService = void 0, t.CharsetService = class {
							constructor() {
								this.glevel = 0, this._charsets = [];
							}
							reset() {
								this.charset = void 0, this._charsets = [], this.glevel = 0;
							}
							setgLevel(e) {
								this.glevel = e, this.charset = this._charsets[e];
							}
							setgCharset(e, t) {
								this._charsets[e] = t, this.glevel === e && (this.charset = t);
							}
						};
					},
					7792: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.CoreMouseService = void 0;
						const n = i(6501), o = i(7150), a = i(802), l = {
							NONE: {
								events: 0,
								restrict: () => !1
							},
							X10: {
								events: 1,
								restrict: (e) => 4 !== e.button && 1 === e.action && (e.ctrl = !1, e.alt = !1, e.shift = !1, !0)
							},
							VT200: {
								events: 19,
								restrict: (e) => 32 !== e.action
							},
							DRAG: {
								events: 23,
								restrict: (e) => 32 !== e.action || 3 !== e.button
							},
							ANY: {
								events: 31,
								restrict: (e) => !0
							}
						};
						function h(e, t) {
							let i = (e.ctrl ? 16 : 0) | (e.shift ? 4 : 0) | (e.alt ? 8 : 0);
							return 4 === e.button ? (i |= 64, i |= e.action) : (i |= 3 & e.button, 4 & e.button && (i |= 64), 8 & e.button && (i |= 128), 32 === e.action ? i |= 32 : 0 !== e.action || t || (i |= 3)), i;
						}
						const c = String.fromCharCode, d = {
							DEFAULT: (e) => {
								const t = [
									h(e, !1) + 32,
									e.col + 32,
									e.row + 32
								];
								return t[0] > 255 || t[1] > 255 || t[2] > 255 ? "" : `[M${c(t[0])}${c(t[1])}${c(t[2])}`;
							},
							SGR: (e) => {
								const t = 0 === e.action && 4 !== e.button ? "m" : "M";
								return `[<${h(e, !0)};${e.col};${e.row}${t}`;
							},
							SGR_PIXELS: (e) => {
								const t = 0 === e.action && 4 !== e.button ? "m" : "M";
								return `[<${h(e, !0)};${e.x};${e.y}${t}`;
							}
						};
						let u = class extends o.Disposable {
							constructor(e, t, i) {
								super(), this._bufferService = e, this._coreService = t, this._optionsService = i, this._protocols = {}, this._encodings = {}, this._activeProtocol = "", this._activeEncoding = "", this._lastEvent = null, this._wheelPartialScroll = 0, this._onProtocolChange = this._register(new a.Emitter()), this.onProtocolChange = this._onProtocolChange.event;
								for (const e of Object.keys(l)) this.addProtocol(e, l[e]);
								for (const e of Object.keys(d)) this.addEncoding(e, d[e]);
								this.reset();
							}
							addProtocol(e, t) {
								this._protocols[e] = t;
							}
							addEncoding(e, t) {
								this._encodings[e] = t;
							}
							get activeProtocol() {
								return this._activeProtocol;
							}
							get areMouseEventsActive() {
								return 0 !== this._protocols[this._activeProtocol].events;
							}
							set activeProtocol(e) {
								if (!this._protocols[e]) throw new Error(`unknown protocol "${e}"`);
								this._activeProtocol = e, this._onProtocolChange.fire(this._protocols[e].events);
							}
							get activeEncoding() {
								return this._activeEncoding;
							}
							set activeEncoding(e) {
								if (!this._encodings[e]) throw new Error(`unknown encoding "${e}"`);
								this._activeEncoding = e;
							}
							reset() {
								this.activeProtocol = "NONE", this.activeEncoding = "DEFAULT", this._lastEvent = null, this._wheelPartialScroll = 0;
							}
							consumeWheelEvent(e, t, i) {
								if (0 === e.deltaY || e.shiftKey) return 0;
								if (void 0 === t || void 0 === i) return 0;
								const s = t / i;
								let r = this._applyScrollModifier(e.deltaY, e);
								return e.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? (r /= s + 0, Math.abs(e.deltaY) < 50 && (r *= .3), this._wheelPartialScroll += r, r = Math.floor(Math.abs(this._wheelPartialScroll)) * (this._wheelPartialScroll > 0 ? 1 : -1), this._wheelPartialScroll %= 1) : e.deltaMode === WheelEvent.DOM_DELTA_PAGE && (r *= this._bufferService.rows), r;
							}
							_applyScrollModifier(e, t) {
								return t.altKey || t.ctrlKey || t.shiftKey ? e * this._optionsService.rawOptions.fastScrollSensitivity * this._optionsService.rawOptions.scrollSensitivity : e * this._optionsService.rawOptions.scrollSensitivity;
							}
							triggerMouseEvent(e) {
								if (e.col < 0 || e.col >= this._bufferService.cols || e.row < 0 || e.row >= this._bufferService.rows) return !1;
								if (4 === e.button && 32 === e.action) return !1;
								if (3 === e.button && 32 !== e.action) return !1;
								if (4 !== e.button && (2 === e.action || 3 === e.action)) return !1;
								if (e.col++, e.row++, 32 === e.action && this._lastEvent && this._equalEvents(this._lastEvent, e, "SGR_PIXELS" === this._activeEncoding)) return !1;
								if (!this._protocols[this._activeProtocol].restrict(e)) return !1;
								const t = this._encodings[this._activeEncoding](e);
								return t && ("DEFAULT" === this._activeEncoding ? this._coreService.triggerBinaryEvent(t) : this._coreService.triggerDataEvent(t, !0)), this._lastEvent = e, !0;
							}
							explainEvents(e) {
								return {
									down: !!(1 & e),
									up: !!(2 & e),
									drag: !!(4 & e),
									move: !!(8 & e),
									wheel: !!(16 & e)
								};
							}
							_equalEvents(e, t, i) {
								if (i) {
									if (e.x !== t.x) return !1;
									if (e.y !== t.y) return !1;
								} else {
									if (e.col !== t.col) return !1;
									if (e.row !== t.row) return !1;
								}
								return e.button === t.button && e.action === t.action && e.ctrl === t.ctrl && e.alt === t.alt && e.shift === t.shift;
							}
						};
						t.CoreMouseService = u, t.CoreMouseService = u = s([
							r(0, n.IBufferService),
							r(1, n.ICoreService),
							r(2, n.IOptionsService)
						], u);
					},
					4071: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.CoreService = void 0;
						const n = i(7453), o = i(7150), a = i(6501), l = i(802), h = Object.freeze({ insertMode: !1 }), c = Object.freeze({
							applicationCursorKeys: !1,
							applicationKeypad: !1,
							bracketedPasteMode: !1,
							cursorBlink: void 0,
							cursorStyle: void 0,
							origin: !1,
							reverseWraparound: !1,
							sendFocus: !1,
							synchronizedOutput: !1,
							wraparound: !0
						});
						let d = class extends o.Disposable {
							constructor(e, t, i) {
								super(), this._bufferService = e, this._logService = t, this._optionsService = i, this.isCursorInitialized = !1, this.isCursorHidden = !1, this._onData = this._register(new l.Emitter()), this.onData = this._onData.event, this._onUserInput = this._register(new l.Emitter()), this.onUserInput = this._onUserInput.event, this._onBinary = this._register(new l.Emitter()), this.onBinary = this._onBinary.event, this._onRequestScrollToBottom = this._register(new l.Emitter()), this.onRequestScrollToBottom = this._onRequestScrollToBottom.event, this.modes = (0, n.clone)(h), this.decPrivateModes = (0, n.clone)(c);
							}
							reset() {
								this.modes = (0, n.clone)(h), this.decPrivateModes = (0, n.clone)(c);
							}
							triggerDataEvent(e, t = !1) {
								if (this._optionsService.rawOptions.disableStdin) return;
								const i = this._bufferService.buffer;
								t && this._optionsService.rawOptions.scrollOnUserInput && i.ybase !== i.ydisp && this._onRequestScrollToBottom.fire(), t && this._onUserInput.fire(), this._logService.debug(`sending data "${e}"`), this._logService.trace("sending data (codes)", (() => e.split("").map(((e) => e.charCodeAt(0))))), this._onData.fire(e);
							}
							triggerBinaryEvent(e) {
								this._optionsService.rawOptions.disableStdin || (this._logService.debug(`sending binary "${e}"`), this._logService.trace("sending binary (codes)", (() => e.split("").map(((e) => e.charCodeAt(0))))), this._onBinary.fire(e));
							}
						};
						t.CoreService = d, t.CoreService = d = s([
							r(0, a.IBufferService),
							r(1, a.ILogService),
							r(2, a.IOptionsService)
						], d);
					},
					4720: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.DecorationService = void 0;
						const s = i(4103), r = i(7150), n = i(3087), o = i(802);
						let a = 0, l = 0;
						class h extends r.Disposable {
							get decorations() {
								return this._decorations.values();
							}
							constructor() {
								super(), this._decorations = new n.SortedList(((e) => e?.marker.line)), this._onDecorationRegistered = this._register(new o.Emitter()), this.onDecorationRegistered = this._onDecorationRegistered.event, this._onDecorationRemoved = this._register(new o.Emitter()), this.onDecorationRemoved = this._onDecorationRemoved.event, this._register((0, r.toDisposable)((() => this.reset())));
							}
							registerDecoration(e) {
								if (e.marker.isDisposed) return;
								const t = new c(e);
								if (t) {
									const e = t.marker.onDispose((() => t.dispose())), i = t.onDispose((() => {
										i.dispose(), t && (this._decorations.delete(t) && this._onDecorationRemoved.fire(t), e.dispose());
									}));
									this._decorations.insert(t), this._onDecorationRegistered.fire(t);
								}
								return t;
							}
							reset() {
								for (const e of this._decorations.values()) e.dispose();
								this._decorations.clear();
							}
							*getDecorationsAtCell(e, t, i) {
								let s = 0, r = 0;
								for (const n of this._decorations.getKeyIterator(t)) s = n.options.x ?? 0, r = s + (n.options.width ?? 1), e >= s && e < r && (!i || (n.options.layer ?? "bottom") === i) && (yield n);
							}
							forEachDecorationAtCell(e, t, i, s) {
								this._decorations.forEachByKey(t, ((t) => {
									a = t.options.x ?? 0, l = a + (t.options.width ?? 1), e >= a && e < l && (!i || (t.options.layer ?? "bottom") === i) && s(t);
								}));
							}
						}
						t.DecorationService = h;
						class c extends r.DisposableStore {
							get backgroundColorRGB() {
								return null === this._cachedBg && (this.options.backgroundColor ? this._cachedBg = s.css.toColor(this.options.backgroundColor) : this._cachedBg = void 0), this._cachedBg;
							}
							get foregroundColorRGB() {
								return null === this._cachedFg && (this.options.foregroundColor ? this._cachedFg = s.css.toColor(this.options.foregroundColor) : this._cachedFg = void 0), this._cachedFg;
							}
							constructor(e) {
								super(), this.options = e, this.onRenderEmitter = this.add(new o.Emitter()), this.onRender = this.onRenderEmitter.event, this._onDispose = this.add(new o.Emitter()), this.onDispose = this._onDispose.event, this._cachedBg = null, this._cachedFg = null, this.marker = e.marker, this.options.overviewRulerOptions && !this.options.overviewRulerOptions.position && (this.options.overviewRulerOptions.position = "full");
							}
							dispose() {
								this._onDispose.fire(), super.dispose();
							}
						}
					},
					6025: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.InstantiationService = t.ServiceCollection = void 0;
						const s = i(6501), r = i(6201);
						class n {
							constructor(...e) {
								this._entries = /* @__PURE__ */ new Map();
								for (const [t, i] of e) this.set(t, i);
							}
							set(e, t) {
								const i = this._entries.get(e);
								return this._entries.set(e, t), i;
							}
							forEach(e) {
								for (const [t, i] of this._entries.entries()) e(t, i);
							}
							has(e) {
								return this._entries.has(e);
							}
							get(e) {
								return this._entries.get(e);
							}
						}
						t.ServiceCollection = n, t.InstantiationService = class {
							constructor() {
								this._services = new n(), this._services.set(s.IInstantiationService, this);
							}
							setService(e, t) {
								this._services.set(e, t);
							}
							getService(e) {
								return this._services.get(e);
							}
							createInstance(e, ...t) {
								const i = (0, r.getServiceDependencies)(e).sort(((e, t) => e.index - t.index)), s = [];
								for (const t of i) {
									const i = this._services.get(t.id);
									if (!i) throw new Error(`[createInstance] ${e.name} depends on UNKNOWN service ${t.id._id}.`);
									s.push(i);
								}
								const n = i.length > 0 ? i[0].index : t.length;
								if (t.length !== n) throw new Error(`[createInstance] First service dependency of ${e.name} at position ${n + 1} conflicts with ${t.length} static arguments`);
								return new e(...[...t, ...s]);
							}
						};
					},
					7276: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.LogService = void 0, t.setTraceLogger = function(e) {
							l = e;
						}, t.traceCall = function(e, t, i) {
							if ("function" != typeof i.value) throw new Error("not supported");
							const s = i.value;
							i.value = function(...e) {
								if (l.logLevel !== o.LogLevelEnum.TRACE) return s.apply(this, e);
								l.trace(`GlyphRenderer#${s.name}(${e.map(((e) => JSON.stringify(e))).join(", ")})`);
								const t = s.apply(this, e);
								return l.trace(`GlyphRenderer#${s.name} return`, t), t;
							};
						};
						const n = i(7150), o = i(6501), a = {
							trace: o.LogLevelEnum.TRACE,
							debug: o.LogLevelEnum.DEBUG,
							info: o.LogLevelEnum.INFO,
							warn: o.LogLevelEnum.WARN,
							error: o.LogLevelEnum.ERROR,
							off: o.LogLevelEnum.OFF
						};
						let l, h = class extends n.Disposable {
							get logLevel() {
								return this._logLevel;
							}
							constructor(e) {
								super(), this._optionsService = e, this._logLevel = o.LogLevelEnum.OFF, this._updateLogLevel(), this._register(this._optionsService.onSpecificOptionChange("logLevel", (() => this._updateLogLevel()))), l = this;
							}
							_updateLogLevel() {
								this._logLevel = a[this._optionsService.rawOptions.logLevel];
							}
							_evalLazyOptionalParams(e) {
								for (let t = 0; t < e.length; t++) "function" == typeof e[t] && (e[t] = e[t]());
							}
							_log(e, t, i) {
								this._evalLazyOptionalParams(i), e.call(console, (this._optionsService.options.logger ? "" : "xterm.js: ") + t, ...i);
							}
							trace(e, ...t) {
								this._logLevel <= o.LogLevelEnum.TRACE && this._log(this._optionsService.options.logger?.trace.bind(this._optionsService.options.logger) ?? console.log, e, t);
							}
							debug(e, ...t) {
								this._logLevel <= o.LogLevelEnum.DEBUG && this._log(this._optionsService.options.logger?.debug.bind(this._optionsService.options.logger) ?? console.log, e, t);
							}
							info(e, ...t) {
								this._logLevel <= o.LogLevelEnum.INFO && this._log(this._optionsService.options.logger?.info.bind(this._optionsService.options.logger) ?? console.info, e, t);
							}
							warn(e, ...t) {
								this._logLevel <= o.LogLevelEnum.WARN && this._log(this._optionsService.options.logger?.warn.bind(this._optionsService.options.logger) ?? console.warn, e, t);
							}
							error(e, ...t) {
								this._logLevel <= o.LogLevelEnum.ERROR && this._log(this._optionsService.options.logger?.error.bind(this._optionsService.options.logger) ?? console.error, e, t);
							}
						};
						t.LogService = h, t.LogService = h = s([r(0, o.IOptionsService)], h);
					},
					56: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.OptionsService = t.DEFAULT_OPTIONS = void 0;
						const s = i(7150), r = i(701), n = i(802);
						t.DEFAULT_OPTIONS = {
							cols: 80,
							rows: 24,
							cursorBlink: !1,
							cursorStyle: "block",
							cursorWidth: 1,
							cursorInactiveStyle: "outline",
							customGlyphs: !0,
							drawBoldTextInBrightColors: !0,
							documentOverride: null,
							fastScrollModifier: "alt",
							fastScrollSensitivity: 5,
							fontFamily: "monospace",
							fontSize: 15,
							fontWeight: "normal",
							fontWeightBold: "bold",
							ignoreBracketedPasteMode: !1,
							lineHeight: 1,
							letterSpacing: 0,
							linkHandler: null,
							logLevel: "info",
							logger: null,
							scrollback: 1e3,
							scrollOnEraseInDisplay: !1,
							scrollOnUserInput: !0,
							scrollSensitivity: 1,
							screenReaderMode: !1,
							smoothScrollDuration: 0,
							macOptionIsMeta: !1,
							macOptionClickForcesSelection: !1,
							minimumContrastRatio: 1,
							disableStdin: !1,
							allowProposedApi: !1,
							allowTransparency: !1,
							tabStopWidth: 8,
							theme: {},
							reflowCursorLine: !1,
							rescaleOverlappingGlyphs: !1,
							rightClickSelectsWord: r.isMac,
							windowOptions: {},
							windowsMode: !1,
							windowsPty: {},
							wordSeparator: " ()[]{}',\"`",
							altClickMovesCursor: !0,
							convertEol: !1,
							termName: "xterm",
							cancelEvents: !1,
							overviewRuler: {}
						};
						const o = [
							"normal",
							"bold",
							"100",
							"200",
							"300",
							"400",
							"500",
							"600",
							"700",
							"800",
							"900"
						];
						class a extends s.Disposable {
							constructor(e) {
								super(), this._onOptionChange = this._register(new n.Emitter()), this.onOptionChange = this._onOptionChange.event;
								const i = { ...t.DEFAULT_OPTIONS };
								for (const t in e) if (t in i) try {
									const s = e[t];
									i[t] = this._sanitizeAndValidateOption(t, s);
								} catch (e) {
									console.error(e);
								}
								this.rawOptions = i, this.options = { ...i }, this._setupOptions(), this._register((0, s.toDisposable)((() => {
									this.rawOptions.linkHandler = null, this.rawOptions.documentOverride = null;
								})));
							}
							onSpecificOptionChange(e, t) {
								return this.onOptionChange(((i) => {
									i === e && t(this.rawOptions[e]);
								}));
							}
							onMultipleOptionChange(e, t) {
								return this.onOptionChange(((i) => {
									-1 !== e.indexOf(i) && t();
								}));
							}
							_setupOptions() {
								const e = (e) => {
									if (!(e in t.DEFAULT_OPTIONS)) throw new Error(`No option with key "${e}"`);
									return this.rawOptions[e];
								}, i = (e, i) => {
									if (!(e in t.DEFAULT_OPTIONS)) throw new Error(`No option with key "${e}"`);
									i = this._sanitizeAndValidateOption(e, i), this.rawOptions[e] !== i && (this.rawOptions[e] = i, this._onOptionChange.fire(e));
								};
								for (const t in this.rawOptions) {
									const s = {
										get: e.bind(this, t),
										set: i.bind(this, t)
									};
									Object.defineProperty(this.options, t, s);
								}
							}
							_sanitizeAndValidateOption(e, i) {
								switch (e) {
									case "cursorStyle":
										if (i || (i = t.DEFAULT_OPTIONS[e]), !function(e) {
											return "block" === e || "underline" === e || "bar" === e;
										}(i)) throw new Error(`"${i}" is not a valid value for ${e}`);
										break;
									case "wordSeparator":
										i || (i = t.DEFAULT_OPTIONS[e]);
										break;
									case "fontWeight":
									case "fontWeightBold":
										if ("number" == typeof i && 1 <= i && i <= 1e3) break;
										i = o.includes(i) ? i : t.DEFAULT_OPTIONS[e];
										break;
									case "cursorWidth": i = Math.floor(i);
									case "lineHeight":
									case "tabStopWidth":
										if (i < 1) throw new Error(`${e} cannot be less than 1, value: ${i}`);
										break;
									case "minimumContrastRatio":
										i = Math.max(1, Math.min(21, Math.round(10 * i) / 10));
										break;
									case "scrollback":
										if ((i = Math.min(i, 4294967295)) < 0) throw new Error(`${e} cannot be less than 0, value: ${i}`);
										break;
									case "fastScrollSensitivity":
									case "scrollSensitivity":
										if (i <= 0) throw new Error(`${e} cannot be less than or equal to 0, value: ${i}`);
										break;
									case "rows":
									case "cols":
										if (!i && 0 !== i) throw new Error(`${e} must be numeric, value: ${i}`);
										break;
									case "windowsPty": i = i ?? {};
								}
								return i;
							}
						}
						t.OptionsService = a;
					},
					8811: function(e, t, i) {
						var s = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, r = this && this.__param || function(e, t) {
							return function(i, s) {
								t(i, s, e);
							};
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.OscLinkService = void 0;
						const n = i(6501);
						let o = class {
							constructor(e) {
								this._bufferService = e, this._nextId = 1, this._entriesWithId = /* @__PURE__ */ new Map(), this._dataByLinkId = /* @__PURE__ */ new Map();
							}
							registerLink(e) {
								const t = this._bufferService.buffer;
								if (void 0 === e.id) {
									const i = t.addMarker(t.ybase + t.y), s = {
										data: e,
										id: this._nextId++,
										lines: [i]
									};
									return i.onDispose((() => this._removeMarkerFromLink(s, i))), this._dataByLinkId.set(s.id, s), s.id;
								}
								const i = e, s = this._getEntryIdKey(i), r = this._entriesWithId.get(s);
								if (r) return this.addLineToLink(r.id, t.ybase + t.y), r.id;
								const n = t.addMarker(t.ybase + t.y), o = {
									id: this._nextId++,
									key: this._getEntryIdKey(i),
									data: i,
									lines: [n]
								};
								return n.onDispose((() => this._removeMarkerFromLink(o, n))), this._entriesWithId.set(o.key, o), this._dataByLinkId.set(o.id, o), o.id;
							}
							addLineToLink(e, t) {
								const i = this._dataByLinkId.get(e);
								if (i && i.lines.every(((e) => e.line !== t))) {
									const e = this._bufferService.buffer.addMarker(t);
									i.lines.push(e), e.onDispose((() => this._removeMarkerFromLink(i, e)));
								}
							}
							getLinkData(e) {
								return this._dataByLinkId.get(e)?.data;
							}
							_getEntryIdKey(e) {
								return `${e.id};;${e.uri}`;
							}
							_removeMarkerFromLink(e, t) {
								const i = e.lines.indexOf(t);
								-1 !== i && (e.lines.splice(i, 1), 0 === e.lines.length && (void 0 !== e.data.id && this._entriesWithId.delete(e.key), this._dataByLinkId.delete(e.id)));
							}
						};
						t.OscLinkService = o, t.OscLinkService = o = s([r(0, n.IBufferService)], o);
					},
					6201: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.serviceRegistry = void 0, t.getServiceDependencies = function(e) {
							return e[s] || [];
						}, t.createDecorator = function(e) {
							if (t.serviceRegistry.has(e)) return t.serviceRegistry.get(e);
							const r = function(e, t, n) {
								if (3 !== arguments.length) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
								(function(e, t, r) {
									t[i] === t ? t[s].push({
										id: e,
										index: r
									}) : (t[s] = [{
										id: e,
										index: r
									}], t[i] = t);
								})(r, e, n);
							};
							return r._id = e, t.serviceRegistry.set(e, r), r;
						};
						const i = "di$target", s = "di$dependencies";
						t.serviceRegistry = /* @__PURE__ */ new Map();
					},
					6501: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.IDecorationService = t.IUnicodeService = t.IOscLinkService = t.IOptionsService = t.ILogService = t.LogLevelEnum = t.IInstantiationService = t.ICharsetService = t.ICoreService = t.ICoreMouseService = t.IBufferService = void 0;
						const s = i(6201);
						var r;
						t.IBufferService = (0, s.createDecorator)("BufferService"), t.ICoreMouseService = (0, s.createDecorator)("CoreMouseService"), t.ICoreService = (0, s.createDecorator)("CoreService"), t.ICharsetService = (0, s.createDecorator)("CharsetService"), t.IInstantiationService = (0, s.createDecorator)("InstantiationService"), function(e) {
							e[e.TRACE = 0] = "TRACE", e[e.DEBUG = 1] = "DEBUG", e[e.INFO = 2] = "INFO", e[e.WARN = 3] = "WARN", e[e.ERROR = 4] = "ERROR", e[e.OFF = 5] = "OFF";
						}(r || (t.LogLevelEnum = r = {})), t.ILogService = (0, s.createDecorator)("LogService"), t.IOptionsService = (0, s.createDecorator)("OptionsService"), t.IOscLinkService = (0, s.createDecorator)("OscLinkService"), t.IUnicodeService = (0, s.createDecorator)("UnicodeService"), t.IDecorationService = (0, s.createDecorator)("DecorationService");
					},
					6415: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.UnicodeService = void 0;
						const s = i(7428), r = i(802);
						class n {
							static extractShouldJoin(e) {
								return !!(1 & e);
							}
							static extractWidth(e) {
								return e >> 1 & 3;
							}
							static extractCharKind(e) {
								return e >> 3;
							}
							static createPropertyValue(e, t, i = !1) {
								return (16777215 & e) << 3 | (3 & t) << 1 | (i ? 1 : 0);
							}
							constructor() {
								this._providers = Object.create(null), this._active = "", this._onChange = new r.Emitter(), this.onChange = this._onChange.event;
								const e = new s.UnicodeV6();
								this.register(e), this._active = e.version, this._activeProvider = e;
							}
							dispose() {
								this._onChange.dispose();
							}
							get versions() {
								return Object.keys(this._providers);
							}
							get activeVersion() {
								return this._active;
							}
							set activeVersion(e) {
								if (!this._providers[e]) throw new Error(`unknown Unicode version "${e}"`);
								this._active = e, this._activeProvider = this._providers[e], this._onChange.fire(e);
							}
							register(e) {
								this._providers[e.version] = e;
							}
							wcwidth(e) {
								return this._activeProvider.wcwidth(e);
							}
							getStringCellWidth(e) {
								let t = 0, i = 0;
								const s = e.length;
								for (let r = 0; r < s; ++r) {
									let o = e.charCodeAt(r);
									if (55296 <= o && o <= 56319) {
										if (++r >= s) return t + this.wcwidth(o);
										const i = e.charCodeAt(r);
										56320 <= i && i <= 57343 ? o = 1024 * (o - 55296) + i - 56320 + 65536 : t += this.wcwidth(i);
									}
									const a = this.charProperties(o, i);
									let l = n.extractWidth(a);
									n.extractShouldJoin(a) && (l -= n.extractWidth(i)), t += l, i = a;
								}
								return t;
							}
							charProperties(e, t) {
								return this._activeProvider.charProperties(e, t);
							}
						}
						t.UnicodeService = n;
					},
					4333: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.isAndroid = t.isElectron = t.isWebkitWebView = t.isSafari = t.isChrome = t.isWebKit = t.isFirefox = t.onDidChangeFullscreen = t.onDidChangeZoomLevel = void 0, t.addMatchMediaChangeListener = o, t.setZoomLevel = function(e, t) {
							n.INSTANCE.setZoomLevel(e, t);
						}, t.getZoomLevel = function(e) {
							return n.INSTANCE.getZoomLevel(e);
						}, t.getZoomFactor = function(e) {
							return n.INSTANCE.getZoomFactor(e);
						}, t.setZoomFactor = function(e, t) {
							n.INSTANCE.setZoomFactor(e, t);
						}, t.setFullscreen = function(e, t) {
							n.INSTANCE.setFullscreen(e, t);
						}, t.isFullscreen = function(e) {
							return n.INSTANCE.isFullscreen(e);
						}, t.isStandalone = function() {
							return l;
						}, t.isWCOEnabled = function() {
							return navigator?.windowControlsOverlay?.visible;
						}, t.getWCOBoundingRect = function() {
							return navigator?.windowControlsOverlay?.getTitlebarAreaRect();
						};
						const s = i(4693), r = i(802);
						class n {
							constructor() {
								this.mapWindowIdToZoomLevel = /* @__PURE__ */ new Map(), this._onDidChangeZoomLevel = new r.Emitter(), this.onDidChangeZoomLevel = this._onDidChangeZoomLevel.event, this.mapWindowIdToZoomFactor = /* @__PURE__ */ new Map(), this._onDidChangeFullscreen = new r.Emitter(), this.onDidChangeFullscreen = this._onDidChangeFullscreen.event, this.mapWindowIdToFullScreen = /* @__PURE__ */ new Map();
							}
							static {
								this.INSTANCE = new n();
							}
							getZoomLevel(e) {
								return this.mapWindowIdToZoomLevel.get(this.getWindowId(e)) ?? 0;
							}
							setZoomLevel(e, t) {
								if (this.getZoomLevel(t) === e) return;
								const i = this.getWindowId(t);
								this.mapWindowIdToZoomLevel.set(i, e), this._onDidChangeZoomLevel.fire(i);
							}
							getZoomFactor(e) {
								return this.mapWindowIdToZoomFactor.get(this.getWindowId(e)) ?? 1;
							}
							setZoomFactor(e, t) {
								this.mapWindowIdToZoomFactor.set(this.getWindowId(t), e);
							}
							setFullscreen(e, t) {
								if (this.isFullscreen(t) === e) return;
								const i = this.getWindowId(t);
								this.mapWindowIdToFullScreen.set(i, e), this._onDidChangeFullscreen.fire(i);
							}
							isFullscreen(e) {
								return !!this.mapWindowIdToFullScreen.get(this.getWindowId(e));
							}
							getWindowId(e) {
								return e.vscodeWindowId;
							}
						}
						function o(e, t, i) {
							"string" == typeof t && (t = e.matchMedia(t)), t.addEventListener("change", i);
						}
						t.onDidChangeZoomLevel = n.INSTANCE.onDidChangeZoomLevel, t.onDidChangeFullscreen = n.INSTANCE.onDidChangeFullscreen;
						const a = "object" == typeof navigator ? navigator.userAgent : "";
						t.isFirefox = a.indexOf("Firefox") >= 0, t.isWebKit = a.indexOf("AppleWebKit") >= 0, t.isChrome = a.indexOf("Chrome") >= 0, t.isSafari = !t.isChrome && a.indexOf("Safari") >= 0, t.isWebkitWebView = !t.isChrome && !t.isSafari && t.isWebKit, t.isElectron = a.indexOf("Electron/") >= 0, t.isAndroid = a.indexOf("Android") >= 0;
						let l = !1;
						if ("function" == typeof s.mainWindow.matchMedia) {
							const e = s.mainWindow.matchMedia("(display-mode: standalone) or (display-mode: window-controls-overlay)"), t = s.mainWindow.matchMedia("(display-mode: fullscreen)");
							l = e.matches, o(s.mainWindow, e, (({ matches: e }) => {
								l && t.matches || (l = e);
							}));
						}
					},
					7745: function(e, t, i) {
						var s = this && this.__createBinding || (Object.create ? function(e, t, i, s) {
							void 0 === s && (s = i);
							var r = Object.getOwnPropertyDescriptor(t, i);
							r && !("get" in r ? !t.__esModule : r.writable || r.configurable) || (r = {
								enumerable: !0,
								get: function() {
									return t[i];
								}
							}), Object.defineProperty(e, s, r);
						} : function(e, t, i, s) {
							void 0 === s && (s = i), e[s] = t[i];
						}), r = this && this.__setModuleDefault || (Object.create ? function(e, t) {
							Object.defineProperty(e, "default", {
								enumerable: !0,
								value: t
							});
						} : function(e, t) {
							e.default = t;
						}), n = this && this.__importStar || function(e) {
							if (e && e.__esModule) return e;
							var t = {};
							if (null != e) for (var i in e) "default" !== i && Object.prototype.hasOwnProperty.call(e, i) && s(t, e, i);
							return r(t, e), t;
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.BrowserFeatures = t.KeyboardSupport = void 0;
						const o = n(i(4333)), a = i(4693), l = n(i(8163));
						var h;
						(function(e) {
							e[e.Always = 0] = "Always", e[e.FullScreen = 1] = "FullScreen", e[e.None = 2] = "None";
						})(h || (t.KeyboardSupport = h = {}));
						const c = "object" == typeof navigator ? navigator : {};
						t.BrowserFeatures = {
							clipboard: {
								writeText: l.isNative || document.queryCommandSupported && document.queryCommandSupported("copy") || !!(c && c.clipboard && c.clipboard.writeText),
								readText: l.isNative || !!(c && c.clipboard && c.clipboard.readText)
							},
							keyboard: l.isNative || o.isStandalone() ? h.Always : c.keyboard || o.isSafari ? h.FullScreen : h.None,
							touch: "ontouchstart" in a.mainWindow || c.maxTouchPoints > 0,
							pointerEvents: a.mainWindow.PointerEvent && ("ontouchstart" in a.mainWindow || navigator.maxTouchPoints > 0)
						};
					},
					7093: function(e, t, i) {
						var s, r = this && this.__createBinding || (Object.create ? function(e, t, i, s) {
							void 0 === s && (s = i);
							var r = Object.getOwnPropertyDescriptor(t, i);
							r && !("get" in r ? !t.__esModule : r.writable || r.configurable) || (r = {
								enumerable: !0,
								get: function() {
									return t[i];
								}
							}), Object.defineProperty(e, s, r);
						} : function(e, t, i, s) {
							void 0 === s && (s = i), e[s] = t[i];
						}), n = this && this.__setModuleDefault || (Object.create ? function(e, t) {
							Object.defineProperty(e, "default", {
								enumerable: !0,
								value: t
							});
						} : function(e, t) {
							e.default = t;
						}), o = this && this.__importStar || function(e) {
							if (e && e.__esModule) return e;
							var t = {};
							if (null != e) for (var i in e) "default" !== i && Object.prototype.hasOwnProperty.call(e, i) && r(t, e, i);
							return n(t, e), t;
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.SafeTriangle = t.DragAndDropObserver = t.ModifierKeyEmitter = t.DetectedFullscreenMode = t.Namespace = t.EventHelper = t.EventType = t.sharedMutationObserver = t.Dimension = t.WindowIntervalTimer = t.scheduleAtNextAnimationFrame = t.runAtThisOrScheduleAtNextAnimationFrame = t.WindowIdleValue = t.addStandardDisposableGenericMouseUpListener = t.addStandardDisposableGenericMouseDownListener = t.addStandardDisposableListener = t.onDidUnregisterWindow = t.onWillUnregisterWindow = t.onDidRegisterWindow = t.hasWindow = t.getWindowById = t.getWindowId = t.getWindowsCount = t.getWindows = t.getDocument = t.getWindow = t.registerWindow = void 0, t.clearNode = function(e) {
							for (; e.firstChild;) e.firstChild.remove();
						}, t.clearNodeRecursively = function e(t) {
							for (; t.firstChild;) {
								const i = t.firstChild;
								i.remove(), e(i);
							}
						}, t.addDisposableListener = C, t.addDisposableGenericMouseDownListener = w, t.addDisposableGenericMouseMoveListener = function(e, i, s) {
							return C(e, g.isIOS && l.BrowserFeatures.pointerEvents ? t.EventType.POINTER_MOVE : t.EventType.MOUSE_MOVE, i, s);
						}, t.addDisposableGenericMouseUpListener = E, t.runWhenWindowIdle = function(e, t, i) {
							return (0, d._runWhenIdle)(e, t, i);
						}, t.disposableWindowInterval = function(e, t, i, s) {
							let r = 0;
							const n = e.setInterval((() => {
								r++, ("number" == typeof s && r >= s || !0 === t()) && o.dispose();
							}), i), o = (0, p.toDisposable)((() => {
								e.clearInterval(n);
							}));
							return o;
						}, t.measure = function(e, i) {
							return (0, t.scheduleAtNextAnimationFrame)(e, i, 1e4);
						}, t.modify = function(e, i) {
							return (0, t.scheduleAtNextAnimationFrame)(e, i, -1e4);
						}, t.addDisposableThrottledListener = function(e, t, i, s, r) {
							return new T(e, t, i, s, r);
						}, t.getComputedStyle = k, t.getClientArea = function e(i, s) {
							const r = (0, t.getWindow)(i), n = r.document;
							if (i !== n.body) return new O(i.clientWidth, i.clientHeight);
							if (g.isIOS && r?.visualViewport) return new O(r.visualViewport.width, r.visualViewport.height);
							if (r?.innerWidth && r.innerHeight) return new O(r.innerWidth, r.innerHeight);
							if (n.body && n.body.clientWidth && n.body.clientHeight) return new O(n.body.clientWidth, n.body.clientHeight);
							if (n.documentElement && n.documentElement.clientWidth && n.documentElement.clientHeight) return new O(n.documentElement.clientWidth, n.documentElement.clientHeight);
							if (s) return e(s);
							throw new Error("Unable to figure out browser width and height");
						}, t.getTopLeftOffset = I, t.size = function(e, t, i) {
							"number" == typeof t && (e.style.width = `${t}px`), "number" == typeof i && (e.style.height = `${i}px`);
						}, t.position = function(e, t, i, s, r, n = "absolute") {
							"number" == typeof t && (e.style.top = `${t}px`), "number" == typeof i && (e.style.right = `${i}px`), "number" == typeof s && (e.style.bottom = `${s}px`), "number" == typeof r && (e.style.left = `${r}px`), e.style.position = n;
						}, t.getDomNodePagePosition = function(e) {
							const i = e.getBoundingClientRect(), s = (0, t.getWindow)(e);
							return {
								left: i.left + s.scrollX,
								top: i.top + s.scrollY,
								width: i.width,
								height: i.height
							};
						}, t.getDomNodeZoomLevel = function(e) {
							let t = e, i = 1;
							do {
								const e = k(t).zoom;
								null != e && "1" !== e && (i *= e), t = t.parentElement;
							} while (null !== t && t !== t.ownerDocument.documentElement);
							return i;
						}, t.getTotalWidth = P, t.getContentWidth = function(e) {
							const t = M.getBorderLeftWidth(e) + M.getBorderRightWidth(e), i = M.getPaddingLeft(e) + M.getPaddingRight(e);
							return e.offsetWidth - t - i;
						}, t.getTotalScrollWidth = x, t.getContentHeight = function(e) {
							const t = M.getBorderTopWidth(e) + M.getBorderBottomWidth(e), i = M.getPaddingTop(e) + M.getPaddingBottom(e);
							return e.offsetHeight - t - i;
						}, t.getTotalHeight = function(e) {
							const t = M.getMarginTop(e) + M.getMarginBottom(e);
							return e.offsetHeight + t;
						}, t.getLargestChildWidth = function(e, t) {
							const i = t.map(((t) => Math.max(x(t), P(t)) + function(e, t) {
								if (null === e) return 0;
								const i = I(e), s = I(t);
								return i.left - s.left;
							}(t, e) || 0));
							return Math.max(...i);
						}, t.isAncestor = B, t.setParentFlowTo = function(e, t) {
							e.dataset[N] = t.id;
						}, t.isAncestorUsingFlowTo = function(e, t) {
							let i = e;
							for (; i;) {
								if (i === t) return !0;
								if (Q(i)) {
									const e = U(i);
									if (e) {
										i = e;
										continue;
									}
								}
								i = i.parentNode;
							}
							return !1;
						}, t.findParentWithClass = F, t.hasParentWithClass = function(e, t, i) {
							return !!F(e, t, i);
						}, t.isShadowRoot = W, t.isInShadowDOM = function(e) {
							return !!H(e);
						}, t.getShadowRoot = H, t.getActiveElement = K, t.isActiveElement = function(e) {
							return K() === e;
						}, t.isAncestorOfActiveElement = function(e) {
							return B(K(), e);
						}, t.isActiveDocument = function(e) {
							return e.ownerDocument === z();
						}, t.getActiveDocument = z, t.getActiveWindow = function() {
							return z().defaultView?.window ?? v.mainWindow;
						}, t.isGlobalStylesheet = function(e) {
							return j.has(e);
						}, t.createStyleSheet2 = function() {
							return new $();
						}, t.createStyleSheet = V, t.cloneGlobalStylesheets = function(e) {
							const t = new p.DisposableStore();
							for (const [i, s] of j) t.add(G(i, s, e));
							return t;
						}, t.createMetaElement = function(e = v.mainWindow.document.head) {
							return q("meta", e);
						}, t.createLinkElement = function(e = v.mainWindow.document.head) {
							return q("link", e);
						}, t.createCSSRule = function e(t, i, s = Y()) {
							if (s && i) {
								s.sheet?.insertRule(`${t} {${i}}`, 0);
								for (const r of j.get(s) ?? []) e(t, i, r);
							}
						}, t.removeCSSRulesContainingSelector = function e(t, i = Y()) {
							if (!i) return;
							const s = Z(i), r = [];
							for (let e = 0; e < s.length; e++) {
								const i = s[e];
								J(i) && -1 !== i.selectorText.indexOf(t) && r.push(e);
							}
							for (let e = r.length - 1; e >= 0; e--) i.sheet?.deleteRule(r[e]);
							for (const s of j.get(i) ?? []) e(t, s);
						}, t.isHTMLElement = Q, t.isHTMLAnchorElement = function(e) {
							return e instanceof HTMLAnchorElement || e instanceof (0, t.getWindow)(e).HTMLAnchorElement;
						}, t.isHTMLSpanElement = function(e) {
							return e instanceof HTMLSpanElement || e instanceof (0, t.getWindow)(e).HTMLSpanElement;
						}, t.isHTMLTextAreaElement = function(e) {
							return e instanceof HTMLTextAreaElement || e instanceof (0, t.getWindow)(e).HTMLTextAreaElement;
						}, t.isHTMLInputElement = function(e) {
							return e instanceof HTMLInputElement || e instanceof (0, t.getWindow)(e).HTMLInputElement;
						}, t.isHTMLButtonElement = function(e) {
							return e instanceof HTMLButtonElement || e instanceof (0, t.getWindow)(e).HTMLButtonElement;
						}, t.isHTMLDivElement = function(e) {
							return e instanceof HTMLDivElement || e instanceof (0, t.getWindow)(e).HTMLDivElement;
						}, t.isSVGElement = function(e) {
							return e instanceof SVGElement || e instanceof (0, t.getWindow)(e).SVGElement;
						}, t.isMouseEvent = function(e) {
							return e instanceof MouseEvent || e instanceof (0, t.getWindow)(e).MouseEvent;
						}, t.isKeyboardEvent = function(e) {
							return e instanceof KeyboardEvent || e instanceof (0, t.getWindow)(e).KeyboardEvent;
						}, t.isPointerEvent = function(e) {
							return e instanceof PointerEvent || e instanceof (0, t.getWindow)(e).PointerEvent;
						}, t.isDragEvent = function(e) {
							return e instanceof DragEvent || e instanceof (0, t.getWindow)(e).DragEvent;
						}, t.isEventLike = function(e) {
							const t = e;
							return !(!t || "function" != typeof t.preventDefault || "function" != typeof t.stopPropagation);
						}, t.saveParentsScrollTop = function(e) {
							const t = [];
							for (let i = 0; e && e.nodeType === e.ELEMENT_NODE; i++) t[i] = e.scrollTop, e = e.parentNode;
							return t;
						}, t.restoreParentsScrollTop = function(e, t) {
							for (let i = 0; e && e.nodeType === e.ELEMENT_NODE; i++) e.scrollTop !== t[i] && (e.scrollTop = t[i]), e = e.parentNode;
						}, t.trackFocus = function(e) {
							return new ee(e);
						}, t.after = function(e, t) {
							return e.after(t), t;
						}, t.append = te, t.prepend = function(e, t) {
							return e.insertBefore(t, e.firstChild), t;
						}, t.reset = function(e, ...t) {
							e.innerText = "", te(e, ...t);
						}, t.$ = ne, t.join = function(e, t) {
							const i = [];
							return e.forEach(((e, s) => {
								s > 0 && (t instanceof Node ? i.push(t.cloneNode()) : i.push(document.createTextNode(t))), i.push(e);
							})), i;
						}, t.setVisibility = function(e, ...t) {
							e ? oe(...t) : ae(...t);
						}, t.show = oe, t.hide = ae, t.removeTabIndexAndUpdateFocus = function(e) {
							if (e && e.hasAttribute("tabIndex")) {
								if (e.ownerDocument.activeElement === e) (function(e) {
									for (; e && e.nodeType === e.ELEMENT_NODE;) {
										if (Q(e) && e.hasAttribute("tabIndex")) return e;
										e = e.parentNode;
									}
									return null;
								})(e.parentElement)?.focus();
								e.removeAttribute("tabindex");
							}
						}, t.finalHandler = function(e) {
							return (t) => {
								t.preventDefault(), t.stopPropagation(), e(t);
							};
						}, t.domContentLoaded = function(e) {
							return new Promise(((t) => {
								if ("complete" === e.document.readyState || e.document && null !== e.document.body) t(void 0);
								else {
									const i = () => {
										e.window.removeEventListener("DOMContentLoaded", i, !1), t();
									};
									e.window.addEventListener("DOMContentLoaded", i, !1);
								}
							}));
						}, t.computeScreenAwareSize = function(e, t) {
							const i = e.devicePixelRatio * t;
							return Math.max(1, Math.floor(i)) / e.devicePixelRatio;
						}, t.windowOpenNoOpener = function(e) {
							v.mainWindow.open(e, "_blank", "noopener");
						}, t.windowOpenPopup = function(e) {
							const t = Math.floor(v.mainWindow.screenLeft + v.mainWindow.innerWidth / 2 - le / 2), i = Math.floor(v.mainWindow.screenTop + v.mainWindow.innerHeight / 2 - he / 2);
							v.mainWindow.open(e, "_blank", `width=${le},height=${he},top=${i},left=${t}`);
						}, t.windowOpenWithSuccess = function(e, t = !0) {
							const i = v.mainWindow.open();
							return !!i && (t && (i.opener = null), i.location.href = e, !0);
						}, t.animate = function(e, i) {
							const s = () => {
								i(), r = (0, t.scheduleAtNextAnimationFrame)(e, s);
							};
							let r = (0, t.scheduleAtNextAnimationFrame)(e, s);
							return (0, p.toDisposable)((() => r.dispose()));
						}, t.asCSSPropertyValue = function(e) {
							return `'${e.replace(/'/g, "%27")}'`;
						}, t.asCssValueWithDefault = function e(t, i) {
							if (void 0 !== t) {
								const s = t.match(/^\s*var\((.+)\)$/);
								if (s) {
									const t = s[1].split(",", 2);
									return 2 === t.length && (i = e(t[1].trim(), i)), `var(${t[0]}, ${i})`;
								}
								return t;
							}
							return i;
						}, t.detectFullscreen = function(e) {
							return e.document.fullscreenElement || e.document.webkitFullscreenElement || e.document.webkitIsFullScreen ? {
								mode: ce.DOCUMENT,
								guess: !1
							} : e.innerHeight === e.screen.height ? {
								mode: ce.BROWSER,
								guess: !1
							} : (g.isMacintosh || g.isLinux) && e.outerHeight === e.screen.height && e.outerWidth === e.screen.width ? {
								mode: ce.BROWSER,
								guess: !0
							} : null;
						}, t.multibyteAwareBtoa = function(e) {
							return btoa(function(e) {
								const t = new Uint16Array(e.length);
								for (let i = 0; i < t.length; i++) t[i] = e.charCodeAt(i);
								let i = "";
								const s = new Uint8Array(t.buffer);
								for (let e = 0; e < s.length; e++) i += String.fromCharCode(s[e]);
								return i;
							}(e));
						}, t.getCookieValue = function(e) {
							const t = document.cookie.match("(^|[^;]+)\\s*" + e + "\\s*=\\s*([^;]+)");
							return t ? t.pop() : void 0;
						}, t.h = function(e, ...t) {
							let i, s;
							Array.isArray(t[0]) ? (i = {}, s = t[0]) : (i = t[0] || {}, s = t[1]);
							const r = _e.exec(e);
							if (!r || !r.groups) throw new Error("Bad use of h");
							const n = r.groups.tag || "div", o = document.createElement(n);
							r.groups.id && (o.id = r.groups.id);
							const a = [];
							if (r.groups.class) for (const e of r.groups.class.split(".")) "" !== e && a.push(e);
							if (void 0 !== i.className) for (const e of i.className.split(".")) "" !== e && a.push(e);
							a.length > 0 && (o.className = a.join(" "));
							const l = {};
							if (r.groups.name && (l[r.groups.name] = o), s) for (const e of s) Q(e) ? o.appendChild(e) : "string" == typeof e ? o.append(e) : "root" in e && (Object.assign(l, e), o.appendChild(e.root));
							for (const [e, t] of Object.entries(i)) if ("className" !== e) if ("style" === e) for (const [e, i] of Object.entries(t)) o.style.setProperty(fe(e), "number" == typeof i ? i + "px" : "" + i);
							else "tabIndex" === e ? o.tabIndex = t : o.setAttribute(fe(e), t.toString());
							return l.root = o, l;
						}, t.svgElem = function(e, ...t) {
							let i, s;
							Array.isArray(t[0]) ? (i = {}, s = t[0]) : (i = t[0] || {}, s = t[1]);
							const r = _e.exec(e);
							if (!r || !r.groups) throw new Error("Bad use of h");
							const n = r.groups.tag || "div", o = document.createElementNS("http://www.w3.org/2000/svg", n);
							r.groups.id && (o.id = r.groups.id);
							const a = [];
							if (r.groups.class) for (const e of r.groups.class.split(".")) "" !== e && a.push(e);
							if (void 0 !== i.className) for (const e of i.className.split(".")) "" !== e && a.push(e);
							a.length > 0 && (o.className = a.join(" "));
							const l = {};
							if (r.groups.name && (l[r.groups.name] = o), s) for (const e of s) Q(e) ? o.appendChild(e) : "string" == typeof e ? o.append(e) : "root" in e && (Object.assign(l, e), o.appendChild(e.root));
							for (const [e, t] of Object.entries(i)) if ("className" !== e) if ("style" === e) for (const [e, i] of Object.entries(t)) o.style.setProperty(fe(e), "number" == typeof i ? i + "px" : "" + i);
							else "tabIndex" === e ? o.tabIndex = t : o.setAttribute(fe(e), t.toString());
							return l.root = o, l;
						}, t.copyAttributes = pe, t.trackAttributes = function(e, i, s) {
							pe(e, i, s);
							const r = new p.DisposableStore();
							return r.add(t.sharedMutationObserver.observe(e, r, {
								attributes: !0,
								attributeFilter: s
							})(((t) => {
								for (const s of t) "attributes" === s.type && s.attributeName && ge(e, i, s.attributeName);
							}))), r;
						};
						const a = o(i(4333)), l = i(7745), h = i(5394), c = i(5964), d = i(1758), u = i(9807), _ = o(i(802)), f = i(7883), p = i(7150), g = o(i(8163)), m = i(6304), v = i(4693), S = i(7704);
						s = function() {
							const e = /* @__PURE__ */ new Map();
							(0, v.ensureCodeWindow)(v.mainWindow, 1);
							const i = {
								window: v.mainWindow,
								disposables: new p.DisposableStore()
							};
							e.set(v.mainWindow.vscodeWindowId, i);
							const s = new _.Emitter(), r = new _.Emitter(), n = new _.Emitter();
							return {
								onDidRegisterWindow: s.event,
								onWillUnregisterWindow: n.event,
								onDidUnregisterWindow: r.event,
								registerWindow(i) {
									if (e.has(i.vscodeWindowId)) return p.Disposable.None;
									const o = new p.DisposableStore(), a = {
										window: i,
										disposables: o.add(new p.DisposableStore())
									};
									return e.set(i.vscodeWindowId, a), o.add((0, p.toDisposable)((() => {
										e.delete(i.vscodeWindowId), r.fire(i);
									}))), o.add(C(i, t.EventType.BEFORE_UNLOAD, (() => {
										n.fire(i);
									}))), s.fire(a), o;
								},
								getWindows: () => e.values(),
								getWindowsCount: () => e.size,
								getWindowId: (e) => e.vscodeWindowId,
								hasWindow: (t) => e.has(t),
								getWindowById: function(t, s) {
									return ("number" == typeof t ? e.get(t) : void 0) ?? (s ? i : void 0);
								},
								getWindow(e) {
									const t = e;
									if (t?.ownerDocument?.defaultView) return t.ownerDocument.defaultView.window;
									const i = e;
									return i?.view ? i.view.window : v.mainWindow;
								},
								getDocument(e) {
									const i = e;
									return (0, t.getWindow)(i).document;
								}
							};
						}(), t.registerWindow = s.registerWindow, t.getWindow = s.getWindow, t.getDocument = s.getDocument, t.getWindows = s.getWindows, t.getWindowsCount = s.getWindowsCount, t.getWindowId = s.getWindowId, t.getWindowById = s.getWindowById, t.hasWindow = s.hasWindow, t.onDidRegisterWindow = s.onDidRegisterWindow, t.onWillUnregisterWindow = s.onWillUnregisterWindow, t.onDidUnregisterWindow = s.onDidUnregisterWindow;
						class b {
							constructor(e, t, i, s) {
								this._node = e, this._type = t, this._handler = i, this._options = s || !1, this._node.addEventListener(this._type, this._handler, this._options);
							}
							dispose() {
								this._handler && (this._node.removeEventListener(this._type, this._handler, this._options), this._node = null, this._handler = null);
							}
						}
						function C(e, t, i, s) {
							return new b(e, t, i, s);
						}
						function y(e, t) {
							return function(i) {
								return t(new c.StandardMouseEvent(e, i));
							};
						}
						function w(e, i, s) {
							return C(e, g.isIOS && l.BrowserFeatures.pointerEvents ? t.EventType.POINTER_DOWN : t.EventType.MOUSE_DOWN, i, s);
						}
						function E(e, i, s) {
							return C(e, g.isIOS && l.BrowserFeatures.pointerEvents ? t.EventType.POINTER_UP : t.EventType.MOUSE_UP, i, s);
						}
						t.addStandardDisposableListener = function(e, i, s, r) {
							let n = s;
							return "click" === i || "mousedown" === i || "contextmenu" === i ? n = y((0, t.getWindow)(e), s) : "keydown" !== i && "keypress" !== i && "keyup" !== i || (n = function(e) {
								return function(t) {
									return e(new h.StandardKeyboardEvent(t));
								};
							}(s)), C(e, i, n, r);
						}, t.addStandardDisposableGenericMouseDownListener = function(e, i, s) {
							return w(e, y((0, t.getWindow)(e), i), s);
						}, t.addStandardDisposableGenericMouseUpListener = function(e, i, s) {
							return E(e, y((0, t.getWindow)(e), i), s);
						};
						class D extends d.AbstractIdleValue {
							constructor(e, t) {
								super(e, t);
							}
						}
						t.WindowIdleValue = D;
						class L extends d.IntervalTimer {
							constructor(e) {
								super(), this.defaultTarget = e && (0, t.getWindow)(e);
							}
							cancelAndSet(e, t, i) {
								return super.cancelAndSet(e, t, i ?? this.defaultTarget);
							}
						}
						t.WindowIntervalTimer = L;
						class R {
							constructor(e, t = 0) {
								this._runner = e, this.priority = t, this._canceled = !1;
							}
							dispose() {
								this._canceled = !0;
							}
							execute() {
								if (!this._canceled) try {
									this._runner();
								} catch (e) {
									(0, u.onUnexpectedError)(e);
								}
							}
							static sort(e, t) {
								return t.priority - e.priority;
							}
						}
						(function() {
							const e = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
							t.scheduleAtNextAnimationFrame = (n, o, a = 0) => {
								const l = (0, t.getWindowId)(n), h = new R(o, a);
								let c = e.get(l);
								return c || (c = [], e.set(l, c)), c.push(h), s.get(l) || (s.set(l, !0), n.requestAnimationFrame((() => ((t) => {
									s.set(t, !1);
									const n = e.get(t) ?? [];
									for (i.set(t, n), e.set(t, []), r.set(t, !0); n.length > 0;) n.sort(R.sort), n.shift().execute();
									r.set(t, !1);
								})(l)))), h;
							}, t.runAtThisOrScheduleAtNextAnimationFrame = (e, s, n) => {
								const o = (0, t.getWindowId)(e);
								if (r.get(o)) {
									const e = new R(s, n);
									let t = i.get(o);
									return t || (t = [], i.set(o, t)), t.push(e), e;
								}
								return (0, t.scheduleAtNextAnimationFrame)(e, s, n);
							};
						})();
						const A = function(e, t) {
							return t;
						};
						class T extends p.Disposable {
							constructor(e, t, i, s = A, r = 8) {
								super();
								let n = null, o = 0;
								const a = this._register(new d.TimeoutTimer()), l = () => {
									o = (/* @__PURE__ */ new Date()).getTime(), i(n), n = null;
								};
								this._register(C(e, t, ((e) => {
									n = s(n, e);
									const t = (/* @__PURE__ */ new Date()).getTime() - o;
									t >= r ? (a.cancel(), l()) : a.setIfNotSet(l, r - t);
								})));
							}
						}
						function k(e) {
							return (0, t.getWindow)(e).getComputedStyle(e, null);
						}
						class M {
							static convertToPixels(e, t) {
								return parseFloat(t) || 0;
							}
							static getDimension(e, t, i) {
								const s = k(e), r = s ? s.getPropertyValue(t) : "0";
								return M.convertToPixels(e, r);
							}
							static getBorderLeftWidth(e) {
								return M.getDimension(e, "border-left-width", "borderLeftWidth");
							}
							static getBorderRightWidth(e) {
								return M.getDimension(e, "border-right-width", "borderRightWidth");
							}
							static getBorderTopWidth(e) {
								return M.getDimension(e, "border-top-width", "borderTopWidth");
							}
							static getBorderBottomWidth(e) {
								return M.getDimension(e, "border-bottom-width", "borderBottomWidth");
							}
							static getPaddingLeft(e) {
								return M.getDimension(e, "padding-left", "paddingLeft");
							}
							static getPaddingRight(e) {
								return M.getDimension(e, "padding-right", "paddingRight");
							}
							static getPaddingTop(e) {
								return M.getDimension(e, "padding-top", "paddingTop");
							}
							static getPaddingBottom(e) {
								return M.getDimension(e, "padding-bottom", "paddingBottom");
							}
							static getMarginLeft(e) {
								return M.getDimension(e, "margin-left", "marginLeft");
							}
							static getMarginTop(e) {
								return M.getDimension(e, "margin-top", "marginTop");
							}
							static getMarginRight(e) {
								return M.getDimension(e, "margin-right", "marginRight");
							}
							static getMarginBottom(e) {
								return M.getDimension(e, "margin-bottom", "marginBottom");
							}
						}
						class O {
							static {
								this.None = new O(0, 0);
							}
							constructor(e, t) {
								this.width = e, this.height = t;
							}
							with(e = this.width, t = this.height) {
								return e !== this.width || t !== this.height ? new O(e, t) : this;
							}
							static is(e) {
								return "object" == typeof e && "number" == typeof e.height && "number" == typeof e.width;
							}
							static lift(e) {
								return e instanceof O ? e : new O(e.width, e.height);
							}
							static equals(e, t) {
								return e === t || !(!e || !t) && e.width === t.width && e.height === t.height;
							}
						}
						function I(e) {
							let t = e.offsetParent, i = e.offsetTop, s = e.offsetLeft;
							for (; null !== (e = e.parentNode) && e !== e.ownerDocument.body && e !== e.ownerDocument.documentElement;) {
								i -= e.scrollTop;
								const r = W(e) ? null : k(e);
								r && (s -= "rtl" !== r.direction ? e.scrollLeft : -e.scrollLeft), e === t && (s += M.getBorderLeftWidth(e), i += M.getBorderTopWidth(e), i += e.offsetTop, s += e.offsetLeft, t = e.offsetParent);
							}
							return {
								left: s,
								top: i
							};
						}
						function P(e) {
							const t = M.getMarginLeft(e) + M.getMarginRight(e);
							return e.offsetWidth + t;
						}
						function x(e) {
							const t = M.getMarginLeft(e) + M.getMarginRight(e);
							return e.scrollWidth + t;
						}
						function B(e, t) {
							return Boolean(t?.contains(e));
						}
						t.Dimension = O;
						const N = "parentFlowToElementId";
						function U(e) {
							const t = e.dataset[N];
							return "string" == typeof t ? e.ownerDocument.getElementById(t) : null;
						}
						function F(e, t, i) {
							for (; e && e.nodeType === e.ELEMENT_NODE;) {
								if (e.classList.contains(t)) return e;
								if (i) {
									if ("string" == typeof i) {
										if (e.classList.contains(i)) return null;
									} else if (e === i) return null;
								}
								e = e.parentNode;
							}
							return null;
						}
						function W(e) {
							return e && !!e.host && !!e.mode;
						}
						function H(e) {
							for (; e.parentNode;) {
								if (e === e.ownerDocument?.body) return null;
								e = e.parentNode;
							}
							return W(e) ? e : null;
						}
						function K() {
							let e = z().activeElement;
							for (; e?.shadowRoot;) e = e.shadowRoot.activeElement;
							return e;
						}
						function z() {
							return (0, t.getWindowsCount)() <= 1 ? v.mainWindow.document : Array.from((0, t.getWindows)()).map((({ window: e }) => e.document)).find(((e) => e.hasFocus())) ?? v.mainWindow.document;
						}
						const j = /* @__PURE__ */ new Map();
						class $ {
							constructor() {
								this._currentCssStyle = "", this._styleSheet = void 0;
							}
							setStyle(e) {
								e !== this._currentCssStyle && (this._currentCssStyle = e, this._styleSheet ? this._styleSheet.innerText = e : this._styleSheet = V(v.mainWindow.document.head, ((t) => t.innerText = e)));
							}
							dispose() {
								this._styleSheet && (this._styleSheet.remove(), this._styleSheet = void 0);
							}
						}
						function V(e = v.mainWindow.document.head, i, s) {
							const r = document.createElement("style");
							if (r.type = "text/css", r.media = "screen", i?.(r), e.appendChild(r), s && s.add((0, p.toDisposable)((() => r.remove()))), e === v.mainWindow.document.head) {
								const e = /* @__PURE__ */ new Set();
								j.set(r, e);
								for (const { window: i, disposables: n } of (0, t.getWindows)()) {
									if (i === v.mainWindow) continue;
									const t = n.add(G(r, e, i));
									s?.add(t);
								}
							}
							return r;
						}
						function G(e, i, s) {
							const r = new p.DisposableStore(), n = e.cloneNode(!0);
							s.document.head.appendChild(n), r.add((0, p.toDisposable)((() => n.remove())));
							for (const t of Z(e)) n.sheet?.insertRule(t.cssText, n.sheet?.cssRules.length);
							return r.add(t.sharedMutationObserver.observe(e, r, { childList: !0 })((() => {
								n.textContent = e.textContent;
							}))), i.add(n), r.add((0, p.toDisposable)((() => i.delete(n)))), r;
						}
						function q(e, t = v.mainWindow.document.head) {
							const i = document.createElement(e);
							return t.appendChild(i), i;
						}
						t.sharedMutationObserver = new class {
							constructor() {
								this.mutationObservers = /* @__PURE__ */ new Map();
							}
							observe(e, t, i) {
								let s = this.mutationObservers.get(e);
								s || (s = /* @__PURE__ */ new Map(), this.mutationObservers.set(e, s));
								const r = (0, m.hash)(i);
								let n = s.get(r);
								if (n) n.users += 1;
								else {
									const o = new _.Emitter(), a = new MutationObserver(((e) => o.fire(e)));
									a.observe(e, i);
									const l = n = {
										users: 1,
										observer: a,
										onDidMutate: o.event
									};
									t.add((0, p.toDisposable)((() => {
										l.users -= 1, 0 === l.users && (o.dispose(), a.disconnect(), s?.delete(r), 0 === s?.size && this.mutationObservers.delete(e));
									}))), s.set(r, n);
								}
								return n.onDidMutate;
							}
						}();
						let X = null;
						function Y() {
							return X || (X = V()), X;
						}
						function Z(e) {
							return e?.sheet?.rules ? e.sheet.rules : e?.sheet?.cssRules ? e.sheet.cssRules : [];
						}
						function J(e) {
							return "string" == typeof e.selectorText;
						}
						function Q(e) {
							return e instanceof HTMLElement || e instanceof (0, t.getWindow)(e).HTMLElement;
						}
						t.EventType = {
							CLICK: "click",
							AUXCLICK: "auxclick",
							DBLCLICK: "dblclick",
							MOUSE_UP: "mouseup",
							MOUSE_DOWN: "mousedown",
							MOUSE_OVER: "mouseover",
							MOUSE_MOVE: "mousemove",
							MOUSE_OUT: "mouseout",
							MOUSE_ENTER: "mouseenter",
							MOUSE_LEAVE: "mouseleave",
							MOUSE_WHEEL: "wheel",
							POINTER_UP: "pointerup",
							POINTER_DOWN: "pointerdown",
							POINTER_MOVE: "pointermove",
							POINTER_LEAVE: "pointerleave",
							CONTEXT_MENU: "contextmenu",
							WHEEL: "wheel",
							KEY_DOWN: "keydown",
							KEY_PRESS: "keypress",
							KEY_UP: "keyup",
							LOAD: "load",
							BEFORE_UNLOAD: "beforeunload",
							UNLOAD: "unload",
							PAGE_SHOW: "pageshow",
							PAGE_HIDE: "pagehide",
							PASTE: "paste",
							ABORT: "abort",
							ERROR: "error",
							RESIZE: "resize",
							SCROLL: "scroll",
							FULLSCREEN_CHANGE: "fullscreenchange",
							WK_FULLSCREEN_CHANGE: "webkitfullscreenchange",
							SELECT: "select",
							CHANGE: "change",
							SUBMIT: "submit",
							RESET: "reset",
							FOCUS: "focus",
							FOCUS_IN: "focusin",
							FOCUS_OUT: "focusout",
							BLUR: "blur",
							INPUT: "input",
							STORAGE: "storage",
							DRAG_START: "dragstart",
							DRAG: "drag",
							DRAG_ENTER: "dragenter",
							DRAG_LEAVE: "dragleave",
							DRAG_OVER: "dragover",
							DROP: "drop",
							DRAG_END: "dragend",
							ANIMATION_START: a.isWebKit ? "webkitAnimationStart" : "animationstart",
							ANIMATION_END: a.isWebKit ? "webkitAnimationEnd" : "animationend",
							ANIMATION_ITERATION: a.isWebKit ? "webkitAnimationIteration" : "animationiteration"
						}, t.EventHelper = { stop: (e, t) => (e.preventDefault(), t && e.stopPropagation(), e) };
						class ee extends p.Disposable {
							static hasFocusWithin(e) {
								if (Q(e)) {
									const t = H(e);
									return B(t ? t.activeElement : e.ownerDocument.activeElement, e);
								}
								{
									const t = e;
									return B(t.document.activeElement, t.document);
								}
							}
							constructor(e) {
								super(), this._onDidFocus = this._register(new _.Emitter()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new _.Emitter()), this.onDidBlur = this._onDidBlur.event;
								let i = ee.hasFocusWithin(e), s = !1;
								const r = () => {
									s = !1, i || (i = !0, this._onDidFocus.fire());
								}, n = () => {
									i && (s = !0, (Q(e) ? (0, t.getWindow)(e) : e).setTimeout((() => {
										s && (s = !1, i = !1, this._onDidBlur.fire());
									}), 0));
								};
								this._refreshStateHandler = () => {
									ee.hasFocusWithin(e) !== i && (i ? n() : r());
								}, this._register(C(e, t.EventType.FOCUS, r, !0)), this._register(C(e, t.EventType.BLUR, n, !0)), Q(e) && (this._register(C(e, t.EventType.FOCUS_IN, (() => this._refreshStateHandler()))), this._register(C(e, t.EventType.FOCUS_OUT, (() => this._refreshStateHandler()))));
							}
							refreshState() {
								this._refreshStateHandler();
							}
						}
						function te(e, ...t) {
							if (e.append(...t), 1 === t.length && "string" != typeof t[0]) return t[0];
						}
						const ie = /([\w\-]+)?(#([\w\-]+))?((\.([\w\-]+))*)/;
						var se;
						function re(e, t, i, ...s) {
							const r = ie.exec(t);
							if (!r) throw new Error("Bad use of emmet");
							const n = r[1] || "div";
							let o;
							return o = e !== se.HTML ? document.createElementNS(e, n) : document.createElement(n), r[3] && (o.id = r[3]), r[4] && (o.className = r[4].replace(/\./g, " ").trim()), i && Object.entries(i).forEach((([e, t]) => {
								void 0 !== t && (/^on\w+$/.test(e) ? o[e] = t : "selected" === e ? t && o.setAttribute(e, "true") : o.setAttribute(e, t));
							})), o.append(...s), o;
						}
						function ne(e, t, ...i) {
							return re(se.HTML, e, t, ...i);
						}
						function oe(...e) {
							for (const t of e) t.style.display = "", t.removeAttribute("aria-hidden");
						}
						function ae(...e) {
							for (const t of e) t.style.display = "none", t.setAttribute("aria-hidden", "true");
						}
						(function(e) {
							e.HTML = "http://www.w3.org/1999/xhtml", e.SVG = "http://www.w3.org/2000/svg";
						})(se || (t.Namespace = se = {})), ne.SVG = function(e, t, ...i) {
							return re(se.SVG, e, t, ...i);
						};
						const le = 780, he = 640;
						var ce;
						(function(e) {
							e[e.DOCUMENT = 1] = "DOCUMENT", e[e.BROWSER = 2] = "BROWSER";
						})(ce || (t.DetectedFullscreenMode = ce = {}));
						class de extends _.Emitter {
							constructor() {
								super(), this._subscriptions = new p.DisposableStore(), this._keyStatus = {
									altKey: !1,
									shiftKey: !1,
									ctrlKey: !1,
									metaKey: !1
								}, this._subscriptions.add(_.Event.runAndSubscribe(t.onDidRegisterWindow, (({ window: e, disposables: t }) => this.registerListeners(e, t)), {
									window: v.mainWindow,
									disposables: this._subscriptions
								}));
							}
							registerListeners(e, t) {
								t.add(C(e, "keydown", ((e) => {
									if (e.defaultPrevented) return;
									const t = new h.StandardKeyboardEvent(e);
									if (t.keyCode !== f.KeyCode.Alt || !e.repeat) {
										if (e.altKey && !this._keyStatus.altKey) this._keyStatus.lastKeyPressed = "alt";
										else if (e.ctrlKey && !this._keyStatus.ctrlKey) this._keyStatus.lastKeyPressed = "ctrl";
										else if (e.metaKey && !this._keyStatus.metaKey) this._keyStatus.lastKeyPressed = "meta";
										else if (e.shiftKey && !this._keyStatus.shiftKey) this._keyStatus.lastKeyPressed = "shift";
										else {
											if (t.keyCode === f.KeyCode.Alt) return;
											this._keyStatus.lastKeyPressed = void 0;
										}
										this._keyStatus.altKey = e.altKey, this._keyStatus.ctrlKey = e.ctrlKey, this._keyStatus.metaKey = e.metaKey, this._keyStatus.shiftKey = e.shiftKey, this._keyStatus.lastKeyPressed && (this._keyStatus.event = e, this.fire(this._keyStatus));
									}
								}), !0)), t.add(C(e, "keyup", ((e) => {
									e.defaultPrevented || (!e.altKey && this._keyStatus.altKey ? this._keyStatus.lastKeyReleased = "alt" : !e.ctrlKey && this._keyStatus.ctrlKey ? this._keyStatus.lastKeyReleased = "ctrl" : !e.metaKey && this._keyStatus.metaKey ? this._keyStatus.lastKeyReleased = "meta" : !e.shiftKey && this._keyStatus.shiftKey ? this._keyStatus.lastKeyReleased = "shift" : this._keyStatus.lastKeyReleased = void 0, this._keyStatus.lastKeyPressed !== this._keyStatus.lastKeyReleased && (this._keyStatus.lastKeyPressed = void 0), this._keyStatus.altKey = e.altKey, this._keyStatus.ctrlKey = e.ctrlKey, this._keyStatus.metaKey = e.metaKey, this._keyStatus.shiftKey = e.shiftKey, this._keyStatus.lastKeyReleased && (this._keyStatus.event = e, this.fire(this._keyStatus)));
								}), !0)), t.add(C(e.document.body, "mousedown", (() => {
									this._keyStatus.lastKeyPressed = void 0;
								}), !0)), t.add(C(e.document.body, "mouseup", (() => {
									this._keyStatus.lastKeyPressed = void 0;
								}), !0)), t.add(C(e.document.body, "mousemove", ((e) => {
									e.buttons && (this._keyStatus.lastKeyPressed = void 0);
								}), !0)), t.add(C(e, "blur", (() => {
									this.resetKeyStatus();
								})));
							}
							get keyStatus() {
								return this._keyStatus;
							}
							get isModifierPressed() {
								return this._keyStatus.altKey || this._keyStatus.ctrlKey || this._keyStatus.metaKey || this._keyStatus.shiftKey;
							}
							resetKeyStatus() {
								this.doResetKeyStatus(), this.fire(this._keyStatus);
							}
							doResetKeyStatus() {
								this._keyStatus = {
									altKey: !1,
									shiftKey: !1,
									ctrlKey: !1,
									metaKey: !1
								};
							}
							static getInstance() {
								return de.instance || (de.instance = new de()), de.instance;
							}
							dispose() {
								super.dispose(), this._subscriptions.dispose();
							}
						}
						t.ModifierKeyEmitter = de;
						class ue extends p.Disposable {
							constructor(e, t) {
								super(), this.element = e, this.callbacks = t, this.counter = 0, this.dragStartTime = 0, this.registerListeners();
							}
							registerListeners() {
								this.callbacks.onDragStart && this._register(C(this.element, t.EventType.DRAG_START, ((e) => {
									this.callbacks.onDragStart?.(e);
								}))), this.callbacks.onDrag && this._register(C(this.element, t.EventType.DRAG, ((e) => {
									this.callbacks.onDrag?.(e);
								}))), this._register(C(this.element, t.EventType.DRAG_ENTER, ((e) => {
									this.counter++, this.dragStartTime = e.timeStamp, this.callbacks.onDragEnter?.(e);
								}))), this._register(C(this.element, t.EventType.DRAG_OVER, ((e) => {
									e.preventDefault(), this.callbacks.onDragOver?.(e, e.timeStamp - this.dragStartTime);
								}))), this._register(C(this.element, t.EventType.DRAG_LEAVE, ((e) => {
									this.counter--, 0 === this.counter && (this.dragStartTime = 0, this.callbacks.onDragLeave?.(e));
								}))), this._register(C(this.element, t.EventType.DRAG_END, ((e) => {
									this.counter = 0, this.dragStartTime = 0, this.callbacks.onDragEnd?.(e);
								}))), this._register(C(this.element, t.EventType.DROP, ((e) => {
									this.counter = 0, this.dragStartTime = 0, this.callbacks.onDrop?.(e);
								})));
							}
						}
						t.DragAndDropObserver = ue;
						const _e = /(?<tag>[\w\-]+)?(?:#(?<id>[\w\-]+))?(?<class>(?:\.(?:[\w\-]+))*)(?:@(?<name>(?:[\w\_])+))?/;
						function fe(e) {
							return e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
						}
						function pe(e, t, i) {
							for (const { name: s, value: r } of e.attributes) i && !i.includes(s) || t.setAttribute(s, r);
						}
						function ge(e, t, i) {
							const s = e.getAttribute(i);
							s ? t.setAttribute(i, s) : t.removeAttribute(i);
						}
						t.SafeTriangle = class {
							constructor(e, t, i) {
								this.originX = e, this.originY = t, this.triangles = [];
								const { top: s, left: r, right: n, bottom: o } = i.getBoundingClientRect(), a = this.triangles;
								let l = 0;
								a[l++] = r, a[l++] = s, a[l++] = n, a[l++] = s, a[l++] = r, a[l++] = s, a[l++] = r, a[l++] = o, a[l++] = n, a[l++] = s, a[l++] = n, a[l++] = o, a[l++] = r, a[l++] = o, a[l++] = n, a[l++] = o;
							}
							contains(e, t) {
								const { triangles: i, originX: s, originY: r } = this;
								for (let n = 0; n < 4; n++) if ((0, S.isPointWithinTriangle)(e, t, s, r, i[2 * n], i[2 * n + 1], i[2 * n + 2], i[2 * n + 3])) return !0;
								return !1;
							}
						};
					},
					9675: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.FastDomNode = void 0, t.createFastDomNode = function(e) {
							return new i(e);
						};
						class i {
							constructor(e) {
								this.domNode = e, this._maxWidth = "", this._width = "", this._height = "", this._top = "", this._left = "", this._bottom = "", this._right = "", this._paddingTop = "", this._paddingLeft = "", this._paddingBottom = "", this._paddingRight = "", this._fontFamily = "", this._fontWeight = "", this._fontSize = "", this._fontStyle = "", this._fontFeatureSettings = "", this._fontVariationSettings = "", this._textDecoration = "", this._lineHeight = "", this._letterSpacing = "", this._className = "", this._display = "", this._position = "", this._visibility = "", this._color = "", this._backgroundColor = "", this._layerHint = !1, this._contain = "none", this._boxShadow = "";
							}
							setMaxWidth(e) {
								const t = s(e);
								this._maxWidth !== t && (this._maxWidth = t, this.domNode.style.maxWidth = this._maxWidth);
							}
							setWidth(e) {
								const t = s(e);
								this._width !== t && (this._width = t, this.domNode.style.width = this._width);
							}
							setHeight(e) {
								const t = s(e);
								this._height !== t && (this._height = t, this.domNode.style.height = this._height);
							}
							setTop(e) {
								const t = s(e);
								this._top !== t && (this._top = t, this.domNode.style.top = this._top);
							}
							setLeft(e) {
								const t = s(e);
								this._left !== t && (this._left = t, this.domNode.style.left = this._left);
							}
							setBottom(e) {
								const t = s(e);
								this._bottom !== t && (this._bottom = t, this.domNode.style.bottom = this._bottom);
							}
							setRight(e) {
								const t = s(e);
								this._right !== t && (this._right = t, this.domNode.style.right = this._right);
							}
							setPaddingTop(e) {
								const t = s(e);
								this._paddingTop !== t && (this._paddingTop = t, this.domNode.style.paddingTop = this._paddingTop);
							}
							setPaddingLeft(e) {
								const t = s(e);
								this._paddingLeft !== t && (this._paddingLeft = t, this.domNode.style.paddingLeft = this._paddingLeft);
							}
							setPaddingBottom(e) {
								const t = s(e);
								this._paddingBottom !== t && (this._paddingBottom = t, this.domNode.style.paddingBottom = this._paddingBottom);
							}
							setPaddingRight(e) {
								const t = s(e);
								this._paddingRight !== t && (this._paddingRight = t, this.domNode.style.paddingRight = this._paddingRight);
							}
							setFontFamily(e) {
								this._fontFamily !== e && (this._fontFamily = e, this.domNode.style.fontFamily = this._fontFamily);
							}
							setFontWeight(e) {
								this._fontWeight !== e && (this._fontWeight = e, this.domNode.style.fontWeight = this._fontWeight);
							}
							setFontSize(e) {
								const t = s(e);
								this._fontSize !== t && (this._fontSize = t, this.domNode.style.fontSize = this._fontSize);
							}
							setFontStyle(e) {
								this._fontStyle !== e && (this._fontStyle = e, this.domNode.style.fontStyle = this._fontStyle);
							}
							setFontFeatureSettings(e) {
								this._fontFeatureSettings !== e && (this._fontFeatureSettings = e, this.domNode.style.fontFeatureSettings = this._fontFeatureSettings);
							}
							setFontVariationSettings(e) {
								this._fontVariationSettings !== e && (this._fontVariationSettings = e, this.domNode.style.fontVariationSettings = this._fontVariationSettings);
							}
							setTextDecoration(e) {
								this._textDecoration !== e && (this._textDecoration = e, this.domNode.style.textDecoration = this._textDecoration);
							}
							setLineHeight(e) {
								const t = s(e);
								this._lineHeight !== t && (this._lineHeight = t, this.domNode.style.lineHeight = this._lineHeight);
							}
							setLetterSpacing(e) {
								const t = s(e);
								this._letterSpacing !== t && (this._letterSpacing = t, this.domNode.style.letterSpacing = this._letterSpacing);
							}
							setClassName(e) {
								this._className !== e && (this._className = e, this.domNode.className = this._className);
							}
							toggleClassName(e, t) {
								this.domNode.classList.toggle(e, t), this._className = this.domNode.className;
							}
							setDisplay(e) {
								this._display !== e && (this._display = e, this.domNode.style.display = this._display);
							}
							setPosition(e) {
								this._position !== e && (this._position = e, this.domNode.style.position = this._position);
							}
							setVisibility(e) {
								this._visibility !== e && (this._visibility = e, this.domNode.style.visibility = this._visibility);
							}
							setColor(e) {
								this._color !== e && (this._color = e, this.domNode.style.color = this._color);
							}
							setBackgroundColor(e) {
								this._backgroundColor !== e && (this._backgroundColor = e, this.domNode.style.backgroundColor = this._backgroundColor);
							}
							setLayerHinting(e) {
								this._layerHint !== e && (this._layerHint = e, this.domNode.style.transform = this._layerHint ? "translate3d(0px, 0px, 0px)" : "");
							}
							setBoxShadow(e) {
								this._boxShadow !== e && (this._boxShadow = e, this.domNode.style.boxShadow = e);
							}
							setContain(e) {
								this._contain !== e && (this._contain = e, this.domNode.style.contain = this._contain);
							}
							setAttribute(e, t) {
								this.domNode.setAttribute(e, t);
							}
							removeAttribute(e) {
								this.domNode.removeAttribute(e);
							}
							appendChild(e) {
								this.domNode.appendChild(e.domNode);
							}
							removeChild(e) {
								this.domNode.removeChild(e.domNode);
							}
						}
						function s(e) {
							return "number" == typeof e ? `${e}px` : e;
						}
						t.FastDomNode = i;
					},
					8328: function(e, t, i) {
						var s = this && this.__createBinding || (Object.create ? function(e, t, i, s) {
							void 0 === s && (s = i);
							var r = Object.getOwnPropertyDescriptor(t, i);
							r && !("get" in r ? !t.__esModule : r.writable || r.configurable) || (r = {
								enumerable: !0,
								get: function() {
									return t[i];
								}
							}), Object.defineProperty(e, s, r);
						} : function(e, t, i, s) {
							void 0 === s && (s = i), e[s] = t[i];
						}), r = this && this.__setModuleDefault || (Object.create ? function(e, t) {
							Object.defineProperty(e, "default", {
								enumerable: !0,
								value: t
							});
						} : function(e, t) {
							e.default = t;
						}), n = this && this.__importStar || function(e) {
							if (e && e.__esModule) return e;
							var t = {};
							if (null != e) for (var i in e) "default" !== i && Object.prototype.hasOwnProperty.call(e, i) && s(t, e, i);
							return r(t, e), t;
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.GlobalPointerMoveMonitor = void 0;
						const o = n(i(7093)), a = i(7150);
						t.GlobalPointerMoveMonitor = class {
							constructor() {
								this._hooks = new a.DisposableStore(), this._pointerMoveCallback = null, this._onStopCallback = null;
							}
							dispose() {
								this.stopMonitoring(!1), this._hooks.dispose();
							}
							stopMonitoring(e, t) {
								if (!this.isMonitoring()) return;
								this._hooks.clear(), this._pointerMoveCallback = null;
								const i = this._onStopCallback;
								this._onStopCallback = null, e && i && i(t);
							}
							isMonitoring() {
								return !!this._pointerMoveCallback;
							}
							startMonitoring(e, t, i, s, r) {
								this.isMonitoring() && this.stopMonitoring(!1), this._pointerMoveCallback = s, this._onStopCallback = r;
								let n = e;
								try {
									e.setPointerCapture(t), this._hooks.add((0, a.toDisposable)((() => {
										try {
											e.releasePointerCapture(t);
										} catch (e) {}
									})));
								} catch (t) {
									n = o.getWindow(e);
								}
								this._hooks.add(o.addDisposableListener(n, o.EventType.POINTER_MOVE, ((e) => {
									e.buttons === i ? (e.preventDefault(), this._pointerMoveCallback(e)) : this.stopMonitoring(!0);
								}))), this._hooks.add(o.addDisposableListener(n, o.EventType.POINTER_UP, ((e) => this.stopMonitoring(!0))));
							}
						};
					},
					6609: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.IframeUtils = void 0, t.parentOriginHash = async function(e, t) {
							if (!crypto.subtle) throw new Error("'crypto.subtle' is not available so webviews will not work. This is likely because the editor is not running in a secure context (https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts).");
							const i = JSON.stringify({
								parentOrigin: e,
								salt: t
							}), s = new TextEncoder().encode(i);
							return function(e) {
								const t = Array.from(new Uint8Array(e)).map(((e) => e.toString(16).padStart(2, "0"))).join("");
								return BigInt(`0x${t}`).toString(32).padStart(52, "0");
							}(await crypto.subtle.digest("sha-256", s));
						};
						const i = /* @__PURE__ */ new WeakMap();
						function s(e) {
							if (!e.parent || e.parent === e) return null;
							try {
								const t = e.location, i = e.parent.location;
								if ("null" !== t.origin && "null" !== i.origin && t.origin !== i.origin) return null;
							} catch (e) {
								return null;
							}
							return e.parent;
						}
						t.IframeUtils = class {
							static getSameOriginWindowChain(e) {
								let t = i.get(e);
								if (!t) {
									t = [], i.set(e, t);
									let r, n = e;
									do
										r = s(n), r ? t.push({
											window: new WeakRef(n),
											iframeElement: n.frameElement || null
										}) : t.push({
											window: new WeakRef(n),
											iframeElement: null
										}), n = r;
									while (n);
								}
								return t.slice(0);
							}
							static getPositionOfChildWindowRelativeToAncestorWindow(e, t) {
								if (!t || e === t) return {
									top: 0,
									left: 0
								};
								let i = 0, s = 0;
								const r = this.getSameOriginWindowChain(e);
								for (const e of r) {
									const r = e.window.deref();
									if (i += r?.scrollY ?? 0, s += r?.scrollX ?? 0, r === t) break;
									if (!e.iframeElement) break;
									const n = e.iframeElement.getBoundingClientRect();
									i += n.top, s += n.left;
								}
								return {
									top: i,
									left: s
								};
							}
						};
					},
					5394: function(e, t, i) {
						var s = this && this.__createBinding || (Object.create ? function(e, t, i, s) {
							void 0 === s && (s = i);
							var r = Object.getOwnPropertyDescriptor(t, i);
							r && !("get" in r ? !t.__esModule : r.writable || r.configurable) || (r = {
								enumerable: !0,
								get: function() {
									return t[i];
								}
							}), Object.defineProperty(e, s, r);
						} : function(e, t, i, s) {
							void 0 === s && (s = i), e[s] = t[i];
						}), r = this && this.__setModuleDefault || (Object.create ? function(e, t) {
							Object.defineProperty(e, "default", {
								enumerable: !0,
								value: t
							});
						} : function(e, t) {
							e.default = t;
						}), n = this && this.__importStar || function(e) {
							if (e && e.__esModule) return e;
							var t = {};
							if (null != e) for (var i in e) "default" !== i && Object.prototype.hasOwnProperty.call(e, i) && s(t, e, i);
							return r(t, e), t;
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.StandardKeyboardEvent = void 0, t.printKeyboardEvent = function(e) {
							const t = [];
							return e.ctrlKey && t.push("ctrl"), e.shiftKey && t.push("shift"), e.altKey && t.push("alt"), e.metaKey && t.push("meta"), `modifiers: [${t.join(",")}], code: ${e.code}, keyCode: ${e.keyCode}, key: ${e.key}`;
						}, t.printStandardKeyboardEvent = function(e) {
							const t = [];
							return e.ctrlKey && t.push("ctrl"), e.shiftKey && t.push("shift"), e.altKey && t.push("alt"), e.metaKey && t.push("meta"), `modifiers: [${t.join(",")}], code: ${e.code}, keyCode: ${e.keyCode} ('${a.KeyCodeUtils.toString(e.keyCode)}')`;
						};
						const o = n(i(4333)), a = i(7883), l = i(2811), h = n(i(8163)), c = h.isMacintosh ? a.KeyMod.WinCtrl : a.KeyMod.CtrlCmd, d = a.KeyMod.Alt, u = a.KeyMod.Shift, _ = h.isMacintosh ? a.KeyMod.CtrlCmd : a.KeyMod.WinCtrl;
						t.StandardKeyboardEvent = class {
							constructor(e) {
								this._standardKeyboardEventBrand = !0;
								const t = e;
								this.browserEvent = t, this.target = t.target, this.ctrlKey = t.ctrlKey, this.shiftKey = t.shiftKey, this.altKey = t.altKey, this.metaKey = t.metaKey, this.altGraphKey = t.getModifierState?.("AltGraph"), this.keyCode = function(e) {
									if (e.charCode) {
										const t = String.fromCharCode(e.charCode).toUpperCase();
										return a.KeyCodeUtils.fromString(t);
									}
									const t = e.keyCode;
									if (3 === t) return a.KeyCode.PauseBreak;
									if (o.isFirefox) switch (t) {
										case 59: return a.KeyCode.Semicolon;
										case 60:
											if (h.isLinux) return a.KeyCode.IntlBackslash;
											break;
										case 61: return a.KeyCode.Equal;
										case 107: return a.KeyCode.NumpadAdd;
										case 109: return a.KeyCode.NumpadSubtract;
										case 173: return a.KeyCode.Minus;
										case 224: if (h.isMacintosh) return a.KeyCode.Meta;
									}
									else if (o.isWebKit) {
										if (h.isMacintosh && 93 === t) return a.KeyCode.Meta;
										if (!h.isMacintosh && 92 === t) return a.KeyCode.Meta;
									}
									return a.EVENT_KEY_CODE_MAP[t] || a.KeyCode.Unknown;
								}(t), this.code = t.code, this.ctrlKey = this.ctrlKey || this.keyCode === a.KeyCode.Ctrl, this.altKey = this.altKey || this.keyCode === a.KeyCode.Alt, this.shiftKey = this.shiftKey || this.keyCode === a.KeyCode.Shift, this.metaKey = this.metaKey || this.keyCode === a.KeyCode.Meta, this._asKeybinding = this._computeKeybinding(), this._asKeyCodeChord = this._computeKeyCodeChord();
							}
							preventDefault() {
								this.browserEvent && this.browserEvent.preventDefault && this.browserEvent.preventDefault();
							}
							stopPropagation() {
								this.browserEvent && this.browserEvent.stopPropagation && this.browserEvent.stopPropagation();
							}
							toKeyCodeChord() {
								return this._asKeyCodeChord;
							}
							equals(e) {
								return this._asKeybinding === e;
							}
							_computeKeybinding() {
								let e = a.KeyCode.Unknown;
								this.keyCode !== a.KeyCode.Ctrl && this.keyCode !== a.KeyCode.Shift && this.keyCode !== a.KeyCode.Alt && this.keyCode !== a.KeyCode.Meta && (e = this.keyCode);
								let t = 0;
								return this.ctrlKey && (t |= c), this.altKey && (t |= d), this.shiftKey && (t |= u), this.metaKey && (t |= _), t |= e, t;
							}
							_computeKeyCodeChord() {
								let e = a.KeyCode.Unknown;
								return this.keyCode !== a.KeyCode.Ctrl && this.keyCode !== a.KeyCode.Shift && this.keyCode !== a.KeyCode.Alt && this.keyCode !== a.KeyCode.Meta && (e = this.keyCode), new l.KeyCodeChord(this.ctrlKey, this.shiftKey, this.altKey, this.metaKey, e);
							}
						};
					},
					5964: function(e, t, i) {
						var s = this && this.__createBinding || (Object.create ? function(e, t, i, s) {
							void 0 === s && (s = i);
							var r = Object.getOwnPropertyDescriptor(t, i);
							r && !("get" in r ? !t.__esModule : r.writable || r.configurable) || (r = {
								enumerable: !0,
								get: function() {
									return t[i];
								}
							}), Object.defineProperty(e, s, r);
						} : function(e, t, i, s) {
							void 0 === s && (s = i), e[s] = t[i];
						}), r = this && this.__setModuleDefault || (Object.create ? function(e, t) {
							Object.defineProperty(e, "default", {
								enumerable: !0,
								value: t
							});
						} : function(e, t) {
							e.default = t;
						}), n = this && this.__importStar || function(e) {
							if (e && e.__esModule) return e;
							var t = {};
							if (null != e) for (var i in e) "default" !== i && Object.prototype.hasOwnProperty.call(e, i) && s(t, e, i);
							return r(t, e), t;
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.StandardWheelEvent = t.DragMouseEvent = t.StandardMouseEvent = void 0;
						const o = n(i(4333)), a = i(6609), l = n(i(8163));
						class h {
							constructor(e, t) {
								this.timestamp = Date.now(), this.browserEvent = t, this.leftButton = 0 === t.button, this.middleButton = 1 === t.button, this.rightButton = 2 === t.button, this.buttons = t.buttons, this.target = t.target, this.detail = t.detail || 1, "dblclick" === t.type && (this.detail = 2), this.ctrlKey = t.ctrlKey, this.shiftKey = t.shiftKey, this.altKey = t.altKey, this.metaKey = t.metaKey, "number" == typeof t.pageX ? (this.posx = t.pageX, this.posy = t.pageY) : (this.posx = t.clientX + this.target.ownerDocument.body.scrollLeft + this.target.ownerDocument.documentElement.scrollLeft, this.posy = t.clientY + this.target.ownerDocument.body.scrollTop + this.target.ownerDocument.documentElement.scrollTop);
								const i = a.IframeUtils.getPositionOfChildWindowRelativeToAncestorWindow(e, t.view);
								this.posx -= i.left, this.posy -= i.top;
							}
							preventDefault() {
								this.browserEvent.preventDefault();
							}
							stopPropagation() {
								this.browserEvent.stopPropagation();
							}
						}
						t.StandardMouseEvent = h, t.DragMouseEvent = class extends h {
							constructor(e, t) {
								super(e, t), this.dataTransfer = t.dataTransfer;
							}
						}, t.StandardWheelEvent = class {
							constructor(e, t = 0, i = 0) {
								this.browserEvent = e || null, this.target = e ? e.target || e.targetNode || e.srcElement : null, this.deltaY = i, this.deltaX = t;
								let s = !1;
								if (o.isChrome) {
									const e = navigator.userAgent.match(/Chrome\/(\d+)/);
									s = (e ? parseInt(e[1]) : 123) <= 122;
								}
								if (e) {
									const t = e, i = e, r = e.view?.devicePixelRatio || 1;
									if (void 0 !== t.wheelDeltaY) this.deltaY = s ? t.wheelDeltaY / (120 * r) : t.wheelDeltaY / 120;
									else if (void 0 !== i.VERTICAL_AXIS && i.axis === i.VERTICAL_AXIS) this.deltaY = -i.detail / 3;
									else if ("wheel" === e.type) {
										const t = e;
										t.deltaMode === t.DOM_DELTA_LINE ? o.isFirefox && !l.isMacintosh ? this.deltaY = -e.deltaY / 3 : this.deltaY = -e.deltaY : this.deltaY = -e.deltaY / 40;
									}
									if (void 0 !== t.wheelDeltaX) o.isSafari && l.isWindows ? this.deltaX = -t.wheelDeltaX / 120 : this.deltaX = s ? t.wheelDeltaX / (120 * r) : t.wheelDeltaX / 120;
									else if (void 0 !== i.HORIZONTAL_AXIS && i.axis === i.HORIZONTAL_AXIS) this.deltaX = -e.detail / 3;
									else if ("wheel" === e.type) {
										const t = e;
										t.deltaMode === t.DOM_DELTA_LINE ? o.isFirefox && !l.isMacintosh ? this.deltaX = -e.deltaX / 3 : this.deltaX = -e.deltaX : this.deltaX = -e.deltaX / 40;
									}
									0 === this.deltaY && 0 === this.deltaX && e.wheelDelta && (this.deltaY = s ? e.wheelDelta / (120 * r) : e.wheelDelta / 120);
								}
							}
							preventDefault() {
								this.browserEvent?.preventDefault();
							}
							stopPropagation() {
								this.browserEvent?.stopPropagation();
							}
						};
					},
					8594: function(e, t, i) {
						var s = this && this.__createBinding || (Object.create ? function(e, t, i, s) {
							void 0 === s && (s = i);
							var r = Object.getOwnPropertyDescriptor(t, i);
							r && !("get" in r ? !t.__esModule : r.writable || r.configurable) || (r = {
								enumerable: !0,
								get: function() {
									return t[i];
								}
							}), Object.defineProperty(e, s, r);
						} : function(e, t, i, s) {
							void 0 === s && (s = i), e[s] = t[i];
						}), r = this && this.__setModuleDefault || (Object.create ? function(e, t) {
							Object.defineProperty(e, "default", {
								enumerable: !0,
								value: t
							});
						} : function(e, t) {
							e.default = t;
						}), n = this && this.__decorate || function(e, t, i, s) {
							var r, n = arguments.length, o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
							if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
							else for (var a = e.length - 1; a >= 0; a--) (r = e[a]) && (o = (n < 3 ? r(o) : n > 3 ? r(t, i, o) : r(t, i)) || o);
							return n > 3 && o && Object.defineProperty(t, i, o), o;
						}, o = this && this.__importStar || function(e) {
							if (e && e.__esModule) return e;
							var t = {};
							if (null != e) for (var i in e) "default" !== i && Object.prototype.hasOwnProperty.call(e, i) && s(t, e, i);
							return r(t, e), t;
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.Gesture = t.EventType = void 0;
						const a = o(i(7093)), l = i(4693), h = o(i(3058)), c = i(4838), d = i(802), u = i(7150), _ = i(6317);
						var f;
						(function(e) {
							e.Tap = "-xterm-gesturetap", e.Change = "-xterm-gesturechange", e.Start = "-xterm-gesturestart", e.End = "-xterm-gesturesend", e.Contextmenu = "-xterm-gesturecontextmenu";
						})(f || (t.EventType = f = {}));
						class p extends u.Disposable {
							static {
								this.SCROLL_FRICTION = -.005;
							}
							static {
								this.HOLD_DELAY = 700;
							}
							static {
								this.CLEAR_TAP_COUNT_TIME = 400;
							}
							constructor() {
								super(), this.dispatched = !1, this.targets = new _.LinkedList(), this.ignoreTargets = new _.LinkedList(), this.activeTouches = {}, this.handle = null, this._lastSetTapCountTime = 0, this._register(d.Event.runAndSubscribe(a.onDidRegisterWindow, (({ window: e, disposables: t }) => {
									t.add(a.addDisposableListener(e.document, "touchstart", ((e) => this.onTouchStart(e)), { passive: !1 })), t.add(a.addDisposableListener(e.document, "touchend", ((t) => this.onTouchEnd(e, t)))), t.add(a.addDisposableListener(e.document, "touchmove", ((e) => this.onTouchMove(e)), { passive: !1 }));
								}), {
									window: l.mainWindow,
									disposables: this._store
								}));
							}
							static addTarget(e) {
								if (!p.isTouchDevice()) return u.Disposable.None;
								p.INSTANCE || (p.INSTANCE = (0, u.markAsSingleton)(new p()));
								const t = p.INSTANCE.targets.push(e);
								return (0, u.toDisposable)(t);
							}
							static ignoreTarget(e) {
								if (!p.isTouchDevice()) return u.Disposable.None;
								p.INSTANCE || (p.INSTANCE = (0, u.markAsSingleton)(new p()));
								const t = p.INSTANCE.ignoreTargets.push(e);
								return (0, u.toDisposable)(t);
							}
							static isTouchDevice() {
								return "ontouchstart" in l.mainWindow || navigator.maxTouchPoints > 0;
							}
							dispose() {
								this.handle && (this.handle.dispose(), this.handle = null), super.dispose();
							}
							onTouchStart(e) {
								const t = Date.now();
								this.handle && (this.handle.dispose(), this.handle = null);
								for (let i = 0, s = e.targetTouches.length; i < s; i++) {
									const s = e.targetTouches.item(i);
									this.activeTouches[s.identifier] = {
										id: s.identifier,
										initialTarget: s.target,
										initialTimeStamp: t,
										initialPageX: s.pageX,
										initialPageY: s.pageY,
										rollingTimestamps: [t],
										rollingPageX: [s.pageX],
										rollingPageY: [s.pageY]
									};
									const r = this.newGestureEvent(f.Start, s.target);
									r.pageX = s.pageX, r.pageY = s.pageY, this.dispatchEvent(r);
								}
								this.dispatched && (e.preventDefault(), e.stopPropagation(), this.dispatched = !1);
							}
							onTouchEnd(e, t) {
								const i = Date.now(), s = Object.keys(this.activeTouches).length;
								for (let r = 0, n = t.changedTouches.length; r < n; r++) {
									const n = t.changedTouches.item(r);
									if (!this.activeTouches.hasOwnProperty(String(n.identifier))) {
										console.warn("move of an UNKNOWN touch", n);
										continue;
									}
									const o = this.activeTouches[n.identifier], a = Date.now() - o.initialTimeStamp;
									if (a < p.HOLD_DELAY && Math.abs(o.initialPageX - h.tail(o.rollingPageX)) < 30 && Math.abs(o.initialPageY - h.tail(o.rollingPageY)) < 30) {
										const e = this.newGestureEvent(f.Tap, o.initialTarget);
										e.pageX = h.tail(o.rollingPageX), e.pageY = h.tail(o.rollingPageY), this.dispatchEvent(e);
									} else if (a >= p.HOLD_DELAY && Math.abs(o.initialPageX - h.tail(o.rollingPageX)) < 30 && Math.abs(o.initialPageY - h.tail(o.rollingPageY)) < 30) {
										const e = this.newGestureEvent(f.Contextmenu, o.initialTarget);
										e.pageX = h.tail(o.rollingPageX), e.pageY = h.tail(o.rollingPageY), this.dispatchEvent(e);
									} else if (1 === s) {
										const t = h.tail(o.rollingPageX), s = h.tail(o.rollingPageY), r = h.tail(o.rollingTimestamps) - o.rollingTimestamps[0], n = t - o.rollingPageX[0], a = s - o.rollingPageY[0], l = [...this.targets].filter(((e) => o.initialTarget instanceof Node && e.contains(o.initialTarget)));
										this.inertia(e, l, i, Math.abs(n) / r, n > 0 ? 1 : -1, t, Math.abs(a) / r, a > 0 ? 1 : -1, s);
									}
									this.dispatchEvent(this.newGestureEvent(f.End, o.initialTarget)), delete this.activeTouches[n.identifier];
								}
								this.dispatched && (t.preventDefault(), t.stopPropagation(), this.dispatched = !1);
							}
							newGestureEvent(e, t) {
								const i = document.createEvent("CustomEvent");
								return i.initEvent(e, !1, !0), i.initialTarget = t, i.tapCount = 0, i;
							}
							dispatchEvent(e) {
								if (e.type === f.Tap) {
									const t = (/* @__PURE__ */ new Date()).getTime();
									let i = 0;
									i = t - this._lastSetTapCountTime > p.CLEAR_TAP_COUNT_TIME ? 1 : 2, this._lastSetTapCountTime = t, e.tapCount = i;
								} else e.type !== f.Change && e.type !== f.Contextmenu || (this._lastSetTapCountTime = 0);
								if (e.initialTarget instanceof Node) {
									for (const t of this.ignoreTargets) if (t.contains(e.initialTarget)) return;
									const t = [];
									for (const i of this.targets) if (i.contains(e.initialTarget)) {
										let s = 0, r = e.initialTarget;
										for (; r && r !== i;) s++, r = r.parentElement;
										t.push([s, i]);
									}
									t.sort(((e, t) => e[0] - t[0]));
									for (const [i, s] of t) s.dispatchEvent(e), this.dispatched = !0;
								}
							}
							inertia(e, t, i, s, r, n, o, l, h) {
								this.handle = a.scheduleAtNextAnimationFrame(e, (() => {
									const a = Date.now(), c = a - i;
									let d = 0, u = 0, _ = !0;
									s += p.SCROLL_FRICTION * c, o += p.SCROLL_FRICTION * c, s > 0 && (_ = !1, d = r * s * c), o > 0 && (_ = !1, u = l * o * c);
									const g = this.newGestureEvent(f.Change);
									g.translationX = d, g.translationY = u, t.forEach(((e) => e.dispatchEvent(g))), _ || this.inertia(e, t, a, s, r, n + d, o, l, h + u);
								}));
							}
							onTouchMove(e) {
								const t = Date.now();
								for (let i = 0, s = e.changedTouches.length; i < s; i++) {
									const s = e.changedTouches.item(i);
									if (!this.activeTouches.hasOwnProperty(String(s.identifier))) {
										console.warn("end of an UNKNOWN touch", s);
										continue;
									}
									const r = this.activeTouches[s.identifier], n = this.newGestureEvent(f.Change, r.initialTarget);
									n.translationX = s.pageX - h.tail(r.rollingPageX), n.translationY = s.pageY - h.tail(r.rollingPageY), n.pageX = s.pageX, n.pageY = s.pageY, this.dispatchEvent(n), r.rollingPageX.length > 3 && (r.rollingPageX.shift(), r.rollingPageY.shift(), r.rollingTimestamps.shift()), r.rollingPageX.push(s.pageX), r.rollingPageY.push(s.pageY), r.rollingTimestamps.push(t);
								}
								this.dispatched && (e.preventDefault(), e.stopPropagation(), this.dispatched = !1);
							}
						}
						t.Gesture = p, n([c.memoize], p, "isTouchDevice", null);
					},
					8801: function(e, t, i) {
						var s = this && this.__createBinding || (Object.create ? function(e, t, i, s) {
							void 0 === s && (s = i);
							var r = Object.getOwnPropertyDescriptor(t, i);
							r && !("get" in r ? !t.__esModule : r.writable || r.configurable) || (r = {
								enumerable: !0,
								get: function() {
									return t[i];
								}
							}), Object.defineProperty(e, s, r);
						} : function(e, t, i, s) {
							void 0 === s && (s = i), e[s] = t[i];
						}), r = this && this.__setModuleDefault || (Object.create ? function(e, t) {
							Object.defineProperty(e, "default", {
								enumerable: !0,
								value: t
							});
						} : function(e, t) {
							e.default = t;
						}), n = this && this.__importStar || function(e) {
							if (e && e.__esModule) return e;
							var t = {};
							if (null != e) for (var i in e) "default" !== i && Object.prototype.hasOwnProperty.call(e, i) && s(t, e, i);
							return r(t, e), t;
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.AbstractScrollbar = void 0;
						const o = n(i(7093)), a = i(9675), l = i(8328), h = i(8974), c = i(79), d = i(8286), u = n(i(8163));
						class _ extends d.Widget {
							constructor(e) {
								super(), this._lazyRender = e.lazyRender, this._host = e.host, this._scrollable = e.scrollable, this._scrollByPage = e.scrollByPage, this._scrollbarState = e.scrollbarState, this._visibilityController = this._register(new c.ScrollbarVisibilityController(e.visibility, "visible scrollbar " + e.extraScrollbarClassName, "invisible scrollbar " + e.extraScrollbarClassName)), this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._pointerMoveMonitor = this._register(new l.GlobalPointerMoveMonitor()), this._shouldRender = !0, this.domNode = (0, a.createFastDomNode)(document.createElement("div")), this.domNode.setAttribute("role", "presentation"), this.domNode.setAttribute("aria-hidden", "true"), this._visibilityController.setDomNode(this.domNode), this.domNode.setPosition("absolute"), this._register(o.addDisposableListener(this.domNode.domNode, o.EventType.POINTER_DOWN, ((e) => this._domNodePointerDown(e))));
							}
							_createArrow(e) {
								const t = this._register(new h.ScrollbarArrow(e));
								this.domNode.domNode.appendChild(t.bgDomNode), this.domNode.domNode.appendChild(t.domNode);
							}
							_createSlider(e, t, i, s) {
								this.slider = (0, a.createFastDomNode)(document.createElement("div")), this.slider.setClassName("slider"), this.slider.setPosition("absolute"), this.slider.setTop(e), this.slider.setLeft(t), "number" == typeof i && this.slider.setWidth(i), "number" == typeof s && this.slider.setHeight(s), this.slider.setLayerHinting(!0), this.slider.setContain("strict"), this.domNode.domNode.appendChild(this.slider.domNode), this._register(o.addDisposableListener(this.slider.domNode, o.EventType.POINTER_DOWN, ((e) => {
									0 === e.button && (e.preventDefault(), this._sliderPointerDown(e));
								}))), this.onclick(this.slider.domNode, ((e) => {
									e.leftButton && e.stopPropagation();
								}));
							}
							_onElementSize(e) {
								return this._scrollbarState.setVisibleSize(e) && (this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._shouldRender = !0, this._lazyRender || this.render()), this._shouldRender;
							}
							_onElementScrollSize(e) {
								return this._scrollbarState.setScrollSize(e) && (this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._shouldRender = !0, this._lazyRender || this.render()), this._shouldRender;
							}
							_onElementScrollPosition(e) {
								return this._scrollbarState.setScrollPosition(e) && (this._visibilityController.setIsNeeded(this._scrollbarState.isNeeded()), this._shouldRender = !0, this._lazyRender || this.render()), this._shouldRender;
							}
							beginReveal() {
								this._visibilityController.setShouldBeVisible(!0);
							}
							beginHide() {
								this._visibilityController.setShouldBeVisible(!1);
							}
							render() {
								this._shouldRender && (this._shouldRender = !1, this._renderDomNode(this._scrollbarState.getRectangleLargeSize(), this._scrollbarState.getRectangleSmallSize()), this._updateSlider(this._scrollbarState.getSliderSize(), this._scrollbarState.getArrowSize() + this._scrollbarState.getSliderPosition()));
							}
							_domNodePointerDown(e) {
								e.target === this.domNode.domNode && this._onPointerDown(e);
							}
							delegatePointerDown(e) {
								const t = this.domNode.domNode.getClientRects()[0].top, i = t + this._scrollbarState.getSliderPosition(), s = t + this._scrollbarState.getSliderPosition() + this._scrollbarState.getSliderSize(), r = this._sliderPointerPosition(e);
								i <= r && r <= s ? 0 === e.button && (e.preventDefault(), this._sliderPointerDown(e)) : this._onPointerDown(e);
							}
							_onPointerDown(e) {
								let t, i;
								if (e.target === this.domNode.domNode && "number" == typeof e.offsetX && "number" == typeof e.offsetY) t = e.offsetX, i = e.offsetY;
								else {
									const s = o.getDomNodePagePosition(this.domNode.domNode);
									t = e.pageX - s.left, i = e.pageY - s.top;
								}
								const s = this._pointerDownRelativePosition(t, i);
								this._setDesiredScrollPositionNow(this._scrollByPage ? this._scrollbarState.getDesiredScrollPositionFromOffsetPaged(s) : this._scrollbarState.getDesiredScrollPositionFromOffset(s)), 0 === e.button && (e.preventDefault(), this._sliderPointerDown(e));
							}
							_sliderPointerDown(e) {
								if (!(e.target && e.target instanceof Element)) return;
								const t = this._sliderPointerPosition(e), i = this._sliderOrthogonalPointerPosition(e), s = this._scrollbarState.clone();
								this.slider.toggleClassName("active", !0), this._pointerMoveMonitor.startMonitoring(e.target, e.pointerId, e.buttons, ((e) => {
									const r = this._sliderOrthogonalPointerPosition(e), n = Math.abs(r - i);
									if (u.isWindows && n > 140) return void this._setDesiredScrollPositionNow(s.getScrollPosition());
									const o = this._sliderPointerPosition(e) - t;
									this._setDesiredScrollPositionNow(s.getDesiredScrollPositionFromDelta(o));
								}), (() => {
									this.slider.toggleClassName("active", !1), this._host.onDragEnd();
								})), this._host.onDragStart();
							}
							_setDesiredScrollPositionNow(e) {
								const t = {};
								this.writeScrollPosition(t, e), this._scrollable.setScrollPositionNow(t);
							}
							updateScrollbarSize(e) {
								this._updateScrollbarSize(e), this._scrollbarState.setScrollbarSize(e), this._shouldRender = !0, this._lazyRender || this.render();
							}
							isNeeded() {
								return this._scrollbarState.isNeeded();
							}
						}
						t.AbstractScrollbar = _;
					},
					151: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.HorizontalScrollbar = void 0;
						const s = i(8801), r = i(8245), n = i(9881);
						class o extends s.AbstractScrollbar {
							constructor(e, t, i) {
								const s = e.getScrollDimensions(), o = e.getCurrentScrollPosition();
								if (super({
									lazyRender: t.lazyRender,
									host: i,
									scrollbarState: new r.ScrollbarState(t.horizontalHasArrows ? t.arrowSize : 0, t.horizontal === n.ScrollbarVisibility.Hidden ? 0 : t.horizontalScrollbarSize, t.vertical === n.ScrollbarVisibility.Hidden ? 0 : t.verticalScrollbarSize, s.width, s.scrollWidth, o.scrollLeft),
									visibility: t.horizontal,
									extraScrollbarClassName: "horizontal",
									scrollable: e,
									scrollByPage: t.scrollByPage
								}), t.horizontalHasArrows) throw new Error("horizontalHasArrows is not supported in xterm.js");
								this._createSlider(Math.floor((t.horizontalScrollbarSize - t.horizontalSliderSize) / 2), 0, void 0, t.horizontalSliderSize);
							}
							_updateSlider(e, t) {
								this.slider.setWidth(e), this.slider.setLeft(t);
							}
							_renderDomNode(e, t) {
								this.domNode.setWidth(e), this.domNode.setHeight(t), this.domNode.setLeft(0), this.domNode.setBottom(0);
							}
							onDidScroll(e) {
								return this._shouldRender = this._onElementScrollSize(e.scrollWidth) || this._shouldRender, this._shouldRender = this._onElementScrollPosition(e.scrollLeft) || this._shouldRender, this._shouldRender = this._onElementSize(e.width) || this._shouldRender, this._shouldRender;
							}
							_pointerDownRelativePosition(e, t) {
								return e;
							}
							_sliderPointerPosition(e) {
								return e.pageX;
							}
							_sliderOrthogonalPointerPosition(e) {
								return e.pageY;
							}
							_updateScrollbarSize(e) {
								this.slider.setHeight(e);
							}
							writeScrollPosition(e, t) {
								e.scrollLeft = t;
							}
							updateOptions(e) {
								this.updateScrollbarSize(e.horizontal === n.ScrollbarVisibility.Hidden ? 0 : e.horizontalScrollbarSize), this._scrollbarState.setOppositeScrollbarSize(e.vertical === n.ScrollbarVisibility.Hidden ? 0 : e.verticalScrollbarSize), this._visibilityController.setVisibility(e.horizontal), this._scrollByPage = e.scrollByPage;
							}
						}
						t.HorizontalScrollbar = o;
					},
					8234: function(e, t, i) {
						var s = this && this.__createBinding || (Object.create ? function(e, t, i, s) {
							void 0 === s && (s = i);
							var r = Object.getOwnPropertyDescriptor(t, i);
							r && !("get" in r ? !t.__esModule : r.writable || r.configurable) || (r = {
								enumerable: !0,
								get: function() {
									return t[i];
								}
							}), Object.defineProperty(e, s, r);
						} : function(e, t, i, s) {
							void 0 === s && (s = i), e[s] = t[i];
						}), r = this && this.__setModuleDefault || (Object.create ? function(e, t) {
							Object.defineProperty(e, "default", {
								enumerable: !0,
								value: t
							});
						} : function(e, t) {
							e.default = t;
						}), n = this && this.__importStar || function(e) {
							if (e && e.__esModule) return e;
							var t = {};
							if (null != e) for (var i in e) "default" !== i && Object.prototype.hasOwnProperty.call(e, i) && s(t, e, i);
							return r(t, e), t;
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.DomScrollableElement = t.SmoothScrollableElement = t.ScrollableElement = t.AbstractScrollableElement = t.MouseWheelClassifier = void 0;
						const o = i(4333), a = n(i(7093)), l = i(9675), h = i(5964), c = i(151), d = i(5473), u = i(8286), _ = i(1758), f = i(802), p = i(7150), g = n(i(8163)), m = i(9881);
						class v {
							constructor(e, t, i) {
								this.timestamp = e, this.deltaX = t, this.deltaY = i, this.score = 0;
							}
						}
						class S {
							static {
								this.INSTANCE = new S();
							}
							constructor() {
								this._capacity = 5, this._memory = [], this._front = -1, this._rear = -1;
							}
							isPhysicalMouseWheel() {
								if (-1 === this._front && -1 === this._rear) return !1;
								let e = 1, t = 0, i = 1, s = this._rear;
								for (;;) {
									const r = s === this._front ? e : Math.pow(2, -i);
									if (e -= r, t += this._memory[s].score * r, s === this._front) break;
									s = (this._capacity + s - 1) % this._capacity, i++;
								}
								return t <= .5;
							}
							acceptStandardWheelEvent(e) {
								if (o.isChrome) {
									const t = a.getWindow(e.browserEvent), i = (0, o.getZoomFactor)(t);
									this.accept(Date.now(), e.deltaX * i, e.deltaY * i);
								} else this.accept(Date.now(), e.deltaX, e.deltaY);
							}
							accept(e, t, i) {
								let s = null;
								const r = new v(e, t, i);
								-1 === this._front && -1 === this._rear ? (this._memory[0] = r, this._front = 0, this._rear = 0) : (s = this._memory[this._rear], this._rear = (this._rear + 1) % this._capacity, this._rear === this._front && (this._front = (this._front + 1) % this._capacity), this._memory[this._rear] = r), r.score = this._computeScore(r, s);
							}
							_computeScore(e, t) {
								if (Math.abs(e.deltaX) > 0 && Math.abs(e.deltaY) > 0) return 1;
								let i = .5;
								if (this._isAlmostInt(e.deltaX) && this._isAlmostInt(e.deltaY) || (i += .25), t) {
									const s = Math.abs(e.deltaX), r = Math.abs(e.deltaY), n = Math.abs(t.deltaX), o = Math.abs(t.deltaY), a = Math.max(Math.min(s, n), 1), l = Math.max(Math.min(r, o), 1), h = Math.max(s, n), c = Math.max(r, o);
									h % a == 0 && c % l == 0 && (i -= .5);
								}
								return Math.min(Math.max(i, 0), 1);
							}
							_isAlmostInt(e) {
								return Math.abs(Math.round(e) - e) < .01;
							}
						}
						t.MouseWheelClassifier = S;
						class b extends u.Widget {
							get options() {
								return this._options;
							}
							constructor(e, t, i) {
								super(), this._onScroll = this._register(new f.Emitter()), this.onScroll = this._onScroll.event, this._onWillScroll = this._register(new f.Emitter()), this.onWillScroll = this._onWillScroll.event, this._options = function(e) {
									const t = {
										lazyRender: void 0 !== e.lazyRender && e.lazyRender,
										className: void 0 !== e.className ? e.className : "",
										useShadows: void 0 === e.useShadows || e.useShadows,
										handleMouseWheel: void 0 === e.handleMouseWheel || e.handleMouseWheel,
										flipAxes: void 0 !== e.flipAxes && e.flipAxes,
										consumeMouseWheelIfScrollbarIsNeeded: void 0 !== e.consumeMouseWheelIfScrollbarIsNeeded && e.consumeMouseWheelIfScrollbarIsNeeded,
										alwaysConsumeMouseWheel: void 0 !== e.alwaysConsumeMouseWheel && e.alwaysConsumeMouseWheel,
										scrollYToX: void 0 !== e.scrollYToX && e.scrollYToX,
										mouseWheelScrollSensitivity: void 0 !== e.mouseWheelScrollSensitivity ? e.mouseWheelScrollSensitivity : 1,
										fastScrollSensitivity: void 0 !== e.fastScrollSensitivity ? e.fastScrollSensitivity : 5,
										scrollPredominantAxis: void 0 === e.scrollPredominantAxis || e.scrollPredominantAxis,
										mouseWheelSmoothScroll: void 0 === e.mouseWheelSmoothScroll || e.mouseWheelSmoothScroll,
										arrowSize: void 0 !== e.arrowSize ? e.arrowSize : 11,
										listenOnDomNode: void 0 !== e.listenOnDomNode ? e.listenOnDomNode : null,
										horizontal: void 0 !== e.horizontal ? e.horizontal : m.ScrollbarVisibility.Auto,
										horizontalScrollbarSize: void 0 !== e.horizontalScrollbarSize ? e.horizontalScrollbarSize : 10,
										horizontalSliderSize: void 0 !== e.horizontalSliderSize ? e.horizontalSliderSize : 0,
										horizontalHasArrows: void 0 !== e.horizontalHasArrows && e.horizontalHasArrows,
										vertical: void 0 !== e.vertical ? e.vertical : m.ScrollbarVisibility.Auto,
										verticalScrollbarSize: void 0 !== e.verticalScrollbarSize ? e.verticalScrollbarSize : 10,
										verticalHasArrows: void 0 !== e.verticalHasArrows && e.verticalHasArrows,
										verticalSliderSize: void 0 !== e.verticalSliderSize ? e.verticalSliderSize : 0,
										scrollByPage: void 0 !== e.scrollByPage && e.scrollByPage
									};
									return t.horizontalSliderSize = void 0 !== e.horizontalSliderSize ? e.horizontalSliderSize : t.horizontalScrollbarSize, t.verticalSliderSize = void 0 !== e.verticalSliderSize ? e.verticalSliderSize : t.verticalScrollbarSize, g.isMacintosh && (t.className += " mac"), t;
								}(t), this._scrollable = i, this._register(this._scrollable.onScroll(((e) => {
									this._onWillScroll.fire(e), this._onDidScroll(e), this._onScroll.fire(e);
								})));
								const s = {
									onMouseWheel: (e) => this._onMouseWheel(e),
									onDragStart: () => this._onDragStart(),
									onDragEnd: () => this._onDragEnd()
								};
								this._verticalScrollbar = this._register(new d.VerticalScrollbar(this._scrollable, this._options, s)), this._horizontalScrollbar = this._register(new c.HorizontalScrollbar(this._scrollable, this._options, s)), this._domNode = document.createElement("div"), this._domNode.className = "xterm-scrollable-element " + this._options.className, this._domNode.setAttribute("role", "presentation"), this._domNode.style.position = "relative", this._domNode.appendChild(e), this._domNode.appendChild(this._horizontalScrollbar.domNode.domNode), this._domNode.appendChild(this._verticalScrollbar.domNode.domNode), this._options.useShadows ? (this._leftShadowDomNode = (0, l.createFastDomNode)(document.createElement("div")), this._leftShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._leftShadowDomNode.domNode), this._topShadowDomNode = (0, l.createFastDomNode)(document.createElement("div")), this._topShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._topShadowDomNode.domNode), this._topLeftShadowDomNode = (0, l.createFastDomNode)(document.createElement("div")), this._topLeftShadowDomNode.setClassName("shadow"), this._domNode.appendChild(this._topLeftShadowDomNode.domNode)) : (this._leftShadowDomNode = null, this._topShadowDomNode = null, this._topLeftShadowDomNode = null), this._listenOnDomNode = this._options.listenOnDomNode || this._domNode, this._mouseWheelToDispose = [], this._setListeningToMouseWheel(this._options.handleMouseWheel), this.onmouseover(this._listenOnDomNode, ((e) => this._onMouseOver(e))), this.onmouseleave(this._listenOnDomNode, ((e) => this._onMouseLeave(e))), this._hideTimeout = this._register(new _.TimeoutTimer()), this._isDragging = !1, this._mouseIsOver = !1, this._shouldRender = !0, this._revealOnScroll = !0;
							}
							dispose() {
								this._mouseWheelToDispose = (0, p.dispose)(this._mouseWheelToDispose), super.dispose();
							}
							getDomNode() {
								return this._domNode;
							}
							getOverviewRulerLayoutInfo() {
								return {
									parent: this._domNode,
									insertBefore: this._verticalScrollbar.domNode.domNode
								};
							}
							delegateVerticalScrollbarPointerDown(e) {
								this._verticalScrollbar.delegatePointerDown(e);
							}
							getScrollDimensions() {
								return this._scrollable.getScrollDimensions();
							}
							setScrollDimensions(e) {
								this._scrollable.setScrollDimensions(e, !1);
							}
							updateClassName(e) {
								this._options.className = e, g.isMacintosh && (this._options.className += " mac"), this._domNode.className = "xterm-scrollable-element " + this._options.className;
							}
							updateOptions(e) {
								void 0 !== e.handleMouseWheel && (this._options.handleMouseWheel = e.handleMouseWheel, this._setListeningToMouseWheel(this._options.handleMouseWheel)), void 0 !== e.mouseWheelScrollSensitivity && (this._options.mouseWheelScrollSensitivity = e.mouseWheelScrollSensitivity), void 0 !== e.fastScrollSensitivity && (this._options.fastScrollSensitivity = e.fastScrollSensitivity), void 0 !== e.scrollPredominantAxis && (this._options.scrollPredominantAxis = e.scrollPredominantAxis), void 0 !== e.horizontal && (this._options.horizontal = e.horizontal), void 0 !== e.vertical && (this._options.vertical = e.vertical), void 0 !== e.horizontalScrollbarSize && (this._options.horizontalScrollbarSize = e.horizontalScrollbarSize), void 0 !== e.verticalScrollbarSize && (this._options.verticalScrollbarSize = e.verticalScrollbarSize), void 0 !== e.scrollByPage && (this._options.scrollByPage = e.scrollByPage), this._horizontalScrollbar.updateOptions(this._options), this._verticalScrollbar.updateOptions(this._options), this._options.lazyRender || this._render();
							}
							setRevealOnScroll(e) {
								this._revealOnScroll = e;
							}
							delegateScrollFromMouseWheelEvent(e) {
								this._onMouseWheel(new h.StandardWheelEvent(e));
							}
							_setListeningToMouseWheel(e) {
								if (this._mouseWheelToDispose.length > 0 !== e && (this._mouseWheelToDispose = (0, p.dispose)(this._mouseWheelToDispose), e)) {
									const e = (e) => {
										this._onMouseWheel(new h.StandardWheelEvent(e));
									};
									this._mouseWheelToDispose.push(a.addDisposableListener(this._listenOnDomNode, a.EventType.MOUSE_WHEEL, e, { passive: !1 }));
								}
							}
							_onMouseWheel(e) {
								if (e.browserEvent?.defaultPrevented) return;
								const t = S.INSTANCE;
								t.acceptStandardWheelEvent(e);
								let i = !1;
								if (e.deltaY || e.deltaX) {
									let s = e.deltaY * this._options.mouseWheelScrollSensitivity, r = e.deltaX * this._options.mouseWheelScrollSensitivity;
									this._options.scrollPredominantAxis && (this._options.scrollYToX && r + s === 0 ? r = s = 0 : Math.abs(s) >= Math.abs(r) ? r = 0 : s = 0), this._options.flipAxes && ([s, r] = [r, s]);
									const n = !g.isMacintosh && e.browserEvent && e.browserEvent.shiftKey;
									!this._options.scrollYToX && !n || r || (r = s, s = 0), e.browserEvent && e.browserEvent.altKey && (r *= this._options.fastScrollSensitivity, s *= this._options.fastScrollSensitivity);
									const o = this._scrollable.getFutureScrollPosition();
									let a = {};
									if (s) {
										const e = 50 * s, t = o.scrollTop - (e < 0 ? Math.floor(e) : Math.ceil(e));
										this._verticalScrollbar.writeScrollPosition(a, t);
									}
									if (r) {
										const e = 50 * r, t = o.scrollLeft - (e < 0 ? Math.floor(e) : Math.ceil(e));
										this._horizontalScrollbar.writeScrollPosition(a, t);
									}
									a = this._scrollable.validateScrollPosition(a), (o.scrollLeft !== a.scrollLeft || o.scrollTop !== a.scrollTop) && (this._options.mouseWheelSmoothScroll && t.isPhysicalMouseWheel() ? this._scrollable.setScrollPositionSmooth(a) : this._scrollable.setScrollPositionNow(a), i = !0);
								}
								let s = i;
								!s && this._options.alwaysConsumeMouseWheel && (s = !0), !s && this._options.consumeMouseWheelIfScrollbarIsNeeded && (this._verticalScrollbar.isNeeded() || this._horizontalScrollbar.isNeeded()) && (s = !0), s && (e.preventDefault(), e.stopPropagation());
							}
							_onDidScroll(e) {
								this._shouldRender = this._horizontalScrollbar.onDidScroll(e) || this._shouldRender, this._shouldRender = this._verticalScrollbar.onDidScroll(e) || this._shouldRender, this._options.useShadows && (this._shouldRender = !0), this._revealOnScroll && this._reveal(), this._options.lazyRender || this._render();
							}
							renderNow() {
								if (!this._options.lazyRender) throw new Error("Please use `lazyRender` together with `renderNow`!");
								this._render();
							}
							_render() {
								if (this._shouldRender && (this._shouldRender = !1, this._horizontalScrollbar.render(), this._verticalScrollbar.render(), this._options.useShadows)) {
									const e = this._scrollable.getCurrentScrollPosition(), t = e.scrollTop > 0, i = e.scrollLeft > 0, s = i ? " left" : "", r = t ? " top" : "", n = i || t ? " top-left-corner" : "";
									this._leftShadowDomNode.setClassName(`shadow${s}`), this._topShadowDomNode.setClassName(`shadow${r}`), this._topLeftShadowDomNode.setClassName(`shadow${n}${r}${s}`);
								}
							}
							_onDragStart() {
								this._isDragging = !0, this._reveal();
							}
							_onDragEnd() {
								this._isDragging = !1, this._hide();
							}
							_onMouseLeave(e) {
								this._mouseIsOver = !1, this._hide();
							}
							_onMouseOver(e) {
								this._mouseIsOver = !0, this._reveal();
							}
							_reveal() {
								this._verticalScrollbar.beginReveal(), this._horizontalScrollbar.beginReveal(), this._scheduleHide();
							}
							_hide() {
								this._mouseIsOver || this._isDragging || (this._verticalScrollbar.beginHide(), this._horizontalScrollbar.beginHide());
							}
							_scheduleHide() {
								this._mouseIsOver || this._isDragging || this._hideTimeout.cancelAndSet((() => this._hide()), 500);
							}
						}
						t.AbstractScrollableElement = b, t.ScrollableElement = class extends b {
							constructor(e, t) {
								(t = t || {}).mouseWheelSmoothScroll = !1;
								const i = new m.Scrollable({
									forceIntegerValues: !0,
									smoothScrollDuration: 0,
									scheduleAtNextAnimationFrame: (t) => a.scheduleAtNextAnimationFrame(a.getWindow(e), t)
								});
								super(e, t, i), this._register(i);
							}
							setScrollPosition(e) {
								this._scrollable.setScrollPositionNow(e);
							}
							getScrollPosition() {
								return this._scrollable.getCurrentScrollPosition();
							}
						}, t.SmoothScrollableElement = class extends b {
							constructor(e, t, i) {
								super(e, t, i);
							}
							setScrollPosition(e) {
								e.reuseAnimation ? this._scrollable.setScrollPositionSmooth(e, e.reuseAnimation) : this._scrollable.setScrollPositionNow(e);
							}
							getScrollPosition() {
								return this._scrollable.getCurrentScrollPosition();
							}
						}, t.DomScrollableElement = class extends b {
							constructor(e, t) {
								(t = t || {}).mouseWheelSmoothScroll = !1;
								const i = new m.Scrollable({
									forceIntegerValues: !1,
									smoothScrollDuration: 0,
									scheduleAtNextAnimationFrame: (t) => a.scheduleAtNextAnimationFrame(a.getWindow(e), t)
								});
								super(e, t, i), this._register(i), this._element = e, this._register(this.onScroll(((e) => {
									e.scrollTopChanged && (this._element.scrollTop = e.scrollTop), e.scrollLeftChanged && (this._element.scrollLeft = e.scrollLeft);
								}))), this.scanDomNode();
							}
							setScrollPosition(e) {
								this._scrollable.setScrollPositionNow(e);
							}
							getScrollPosition() {
								return this._scrollable.getCurrentScrollPosition();
							}
							scanDomNode() {
								this.setScrollDimensions({
									width: this._element.clientWidth,
									scrollWidth: this._element.scrollWidth,
									height: this._element.clientHeight,
									scrollHeight: this._element.scrollHeight
								}), this.setScrollPosition({
									scrollLeft: this._element.scrollLeft,
									scrollTop: this._element.scrollTop
								});
							}
						};
					},
					8974: function(e, t, i) {
						var s = this && this.__createBinding || (Object.create ? function(e, t, i, s) {
							void 0 === s && (s = i);
							var r = Object.getOwnPropertyDescriptor(t, i);
							r && !("get" in r ? !t.__esModule : r.writable || r.configurable) || (r = {
								enumerable: !0,
								get: function() {
									return t[i];
								}
							}), Object.defineProperty(e, s, r);
						} : function(e, t, i, s) {
							void 0 === s && (s = i), e[s] = t[i];
						}), r = this && this.__setModuleDefault || (Object.create ? function(e, t) {
							Object.defineProperty(e, "default", {
								enumerable: !0,
								value: t
							});
						} : function(e, t) {
							e.default = t;
						}), n = this && this.__importStar || function(e) {
							if (e && e.__esModule) return e;
							var t = {};
							if (null != e) for (var i in e) "default" !== i && Object.prototype.hasOwnProperty.call(e, i) && s(t, e, i);
							return r(t, e), t;
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.ScrollbarArrow = t.ARROW_IMG_SIZE = void 0;
						const o = i(8328), a = i(8286), l = i(1758), h = n(i(7093));
						t.ARROW_IMG_SIZE = 11;
						class c extends a.Widget {
							constructor(e) {
								super(), this._onActivate = e.onActivate, this.bgDomNode = document.createElement("div"), this.bgDomNode.className = "arrow-background", this.bgDomNode.style.position = "absolute", this.bgDomNode.style.width = e.bgWidth + "px", this.bgDomNode.style.height = e.bgHeight + "px", void 0 !== e.top && (this.bgDomNode.style.top = "0px"), void 0 !== e.left && (this.bgDomNode.style.left = "0px"), void 0 !== e.bottom && (this.bgDomNode.style.bottom = "0px"), void 0 !== e.right && (this.bgDomNode.style.right = "0px"), this.domNode = document.createElement("div"), this.domNode.className = e.className, this.domNode.style.position = "absolute", this.domNode.style.width = t.ARROW_IMG_SIZE + "px", this.domNode.style.height = t.ARROW_IMG_SIZE + "px", void 0 !== e.top && (this.domNode.style.top = e.top + "px"), void 0 !== e.left && (this.domNode.style.left = e.left + "px"), void 0 !== e.bottom && (this.domNode.style.bottom = e.bottom + "px"), void 0 !== e.right && (this.domNode.style.right = e.right + "px"), this._pointerMoveMonitor = this._register(new o.GlobalPointerMoveMonitor()), this._register(h.addStandardDisposableListener(this.bgDomNode, h.EventType.POINTER_DOWN, ((e) => this._arrowPointerDown(e)))), this._register(h.addStandardDisposableListener(this.domNode, h.EventType.POINTER_DOWN, ((e) => this._arrowPointerDown(e)))), this._pointerdownRepeatTimer = this._register(new h.WindowIntervalTimer()), this._pointerdownScheduleRepeatTimer = this._register(new l.TimeoutTimer());
							}
							_arrowPointerDown(e) {
								e.target && e.target instanceof Element && (this._onActivate(), this._pointerdownRepeatTimer.cancel(), this._pointerdownScheduleRepeatTimer.cancelAndSet((() => {
									this._pointerdownRepeatTimer.cancelAndSet((() => this._onActivate()), 1e3 / 24, h.getWindow(e));
								}), 200), this._pointerMoveMonitor.startMonitoring(e.target, e.pointerId, e.buttons, ((e) => {}), (() => {
									this._pointerdownRepeatTimer.cancel(), this._pointerdownScheduleRepeatTimer.cancel();
								})), e.preventDefault());
							}
						}
						t.ScrollbarArrow = c;
					},
					8245: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.ScrollbarState = void 0;
						class i {
							constructor(e, t, i, s, r, n) {
								this._scrollbarSize = Math.round(t), this._oppositeScrollbarSize = Math.round(i), this._arrowSize = Math.round(e), this._visibleSize = s, this._scrollSize = r, this._scrollPosition = n, this._computedAvailableSize = 0, this._computedIsNeeded = !1, this._computedSliderSize = 0, this._computedSliderRatio = 0, this._computedSliderPosition = 0, this._refreshComputedValues();
							}
							clone() {
								return new i(this._arrowSize, this._scrollbarSize, this._oppositeScrollbarSize, this._visibleSize, this._scrollSize, this._scrollPosition);
							}
							setVisibleSize(e) {
								const t = Math.round(e);
								return this._visibleSize !== t && (this._visibleSize = t, this._refreshComputedValues(), !0);
							}
							setScrollSize(e) {
								const t = Math.round(e);
								return this._scrollSize !== t && (this._scrollSize = t, this._refreshComputedValues(), !0);
							}
							setScrollPosition(e) {
								const t = Math.round(e);
								return this._scrollPosition !== t && (this._scrollPosition = t, this._refreshComputedValues(), !0);
							}
							setScrollbarSize(e) {
								this._scrollbarSize = Math.round(e);
							}
							setOppositeScrollbarSize(e) {
								this._oppositeScrollbarSize = Math.round(e);
							}
							static _computeValues(e, t, i, s, r) {
								const n = Math.max(0, i - e), o = Math.max(0, n - 2 * t), a = s > 0 && s > i;
								if (!a) return {
									computedAvailableSize: Math.round(n),
									computedIsNeeded: a,
									computedSliderSize: Math.round(o),
									computedSliderRatio: 0,
									computedSliderPosition: 0
								};
								const l = Math.round(Math.max(20, Math.floor(i * o / s))), h = (o - l) / (s - i), c = r * h;
								return {
									computedAvailableSize: Math.round(n),
									computedIsNeeded: a,
									computedSliderSize: Math.round(l),
									computedSliderRatio: h,
									computedSliderPosition: Math.round(c)
								};
							}
							_refreshComputedValues() {
								const e = i._computeValues(this._oppositeScrollbarSize, this._arrowSize, this._visibleSize, this._scrollSize, this._scrollPosition);
								this._computedAvailableSize = e.computedAvailableSize, this._computedIsNeeded = e.computedIsNeeded, this._computedSliderSize = e.computedSliderSize, this._computedSliderRatio = e.computedSliderRatio, this._computedSliderPosition = e.computedSliderPosition;
							}
							getArrowSize() {
								return this._arrowSize;
							}
							getScrollPosition() {
								return this._scrollPosition;
							}
							getRectangleLargeSize() {
								return this._computedAvailableSize;
							}
							getRectangleSmallSize() {
								return this._scrollbarSize;
							}
							isNeeded() {
								return this._computedIsNeeded;
							}
							getSliderSize() {
								return this._computedSliderSize;
							}
							getSliderPosition() {
								return this._computedSliderPosition;
							}
							getDesiredScrollPositionFromOffset(e) {
								if (!this._computedIsNeeded) return 0;
								const t = e - this._arrowSize - this._computedSliderSize / 2;
								return Math.round(t / this._computedSliderRatio);
							}
							getDesiredScrollPositionFromOffsetPaged(e) {
								if (!this._computedIsNeeded) return 0;
								const t = e - this._arrowSize;
								let i = this._scrollPosition;
								return t < this._computedSliderPosition ? i -= this._visibleSize : i += this._visibleSize, i;
							}
							getDesiredScrollPositionFromDelta(e) {
								if (!this._computedIsNeeded) return 0;
								const t = this._computedSliderPosition + e;
								return Math.round(t / this._computedSliderRatio);
							}
						}
						t.ScrollbarState = i;
					},
					79: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.ScrollbarVisibilityController = void 0;
						const s = i(1758), r = i(7150), n = i(9881);
						class o extends r.Disposable {
							constructor(e, t, i) {
								super(), this._visibility = e, this._visibleClassName = t, this._invisibleClassName = i, this._domNode = null, this._isVisible = !1, this._isNeeded = !1, this._rawShouldBeVisible = !1, this._shouldBeVisible = !1, this._revealTimer = this._register(new s.TimeoutTimer());
							}
							setVisibility(e) {
								this._visibility !== e && (this._visibility = e, this._updateShouldBeVisible());
							}
							setShouldBeVisible(e) {
								this._rawShouldBeVisible = e, this._updateShouldBeVisible();
							}
							_applyVisibilitySetting() {
								return this._visibility !== n.ScrollbarVisibility.Hidden && (this._visibility === n.ScrollbarVisibility.Visible || this._rawShouldBeVisible);
							}
							_updateShouldBeVisible() {
								const e = this._applyVisibilitySetting();
								this._shouldBeVisible !== e && (this._shouldBeVisible = e, this.ensureVisibility());
							}
							setIsNeeded(e) {
								this._isNeeded !== e && (this._isNeeded = e, this.ensureVisibility());
							}
							setDomNode(e) {
								this._domNode = e, this._domNode.setClassName(this._invisibleClassName), this.setShouldBeVisible(!1);
							}
							ensureVisibility() {
								this._isNeeded ? this._shouldBeVisible ? this._reveal() : this._hide(!0) : this._hide(!1);
							}
							_reveal() {
								this._isVisible || (this._isVisible = !0, this._revealTimer.setIfNotSet((() => {
									this._domNode?.setClassName(this._visibleClassName);
								}), 0));
							}
							_hide(e) {
								this._revealTimer.cancel(), this._isVisible && (this._isVisible = !1, this._domNode?.setClassName(this._invisibleClassName + (e ? " fade" : "")));
							}
						}
						t.ScrollbarVisibilityController = o;
					},
					5473: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.VerticalScrollbar = void 0;
						const s = i(8801), r = i(8245), n = i(9881);
						class o extends s.AbstractScrollbar {
							constructor(e, t, i) {
								const s = e.getScrollDimensions(), o = e.getCurrentScrollPosition();
								if (super({
									lazyRender: t.lazyRender,
									host: i,
									scrollbarState: new r.ScrollbarState(t.verticalHasArrows ? t.arrowSize : 0, t.vertical === n.ScrollbarVisibility.Hidden ? 0 : t.verticalScrollbarSize, 0, s.height, s.scrollHeight, o.scrollTop),
									visibility: t.vertical,
									extraScrollbarClassName: "vertical",
									scrollable: e,
									scrollByPage: t.scrollByPage
								}), t.verticalHasArrows) throw new Error("horizontalHasArrows is not supported in xterm.js");
								this._createSlider(0, Math.floor((t.verticalScrollbarSize - t.verticalSliderSize) / 2), t.verticalSliderSize, void 0);
							}
							_updateSlider(e, t) {
								this.slider.setHeight(e), this.slider.setTop(t);
							}
							_renderDomNode(e, t) {
								this.domNode.setWidth(t), this.domNode.setHeight(e), this.domNode.setRight(0), this.domNode.setTop(0);
							}
							onDidScroll(e) {
								return this._shouldRender = this._onElementScrollSize(e.scrollHeight) || this._shouldRender, this._shouldRender = this._onElementScrollPosition(e.scrollTop) || this._shouldRender, this._shouldRender = this._onElementSize(e.height) || this._shouldRender, this._shouldRender;
							}
							_pointerDownRelativePosition(e, t) {
								return t;
							}
							_sliderPointerPosition(e) {
								return e.pageY;
							}
							_sliderOrthogonalPointerPosition(e) {
								return e.pageX;
							}
							_updateScrollbarSize(e) {
								this.slider.setWidth(e);
							}
							writeScrollPosition(e, t) {
								e.scrollTop = t;
							}
							updateOptions(e) {
								this.updateScrollbarSize(e.vertical === n.ScrollbarVisibility.Hidden ? 0 : e.verticalScrollbarSize), this._scrollbarState.setOppositeScrollbarSize(0), this._visibilityController.setVisibility(e.vertical), this._scrollByPage = e.scrollByPage;
							}
						}
						t.VerticalScrollbar = o;
					},
					8286: function(e, t, i) {
						var s = this && this.__createBinding || (Object.create ? function(e, t, i, s) {
							void 0 === s && (s = i);
							var r = Object.getOwnPropertyDescriptor(t, i);
							r && !("get" in r ? !t.__esModule : r.writable || r.configurable) || (r = {
								enumerable: !0,
								get: function() {
									return t[i];
								}
							}), Object.defineProperty(e, s, r);
						} : function(e, t, i, s) {
							void 0 === s && (s = i), e[s] = t[i];
						}), r = this && this.__setModuleDefault || (Object.create ? function(e, t) {
							Object.defineProperty(e, "default", {
								enumerable: !0,
								value: t
							});
						} : function(e, t) {
							e.default = t;
						}), n = this && this.__importStar || function(e) {
							if (e && e.__esModule) return e;
							var t = {};
							if (null != e) for (var i in e) "default" !== i && Object.prototype.hasOwnProperty.call(e, i) && s(t, e, i);
							return r(t, e), t;
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.Widget = void 0;
						const o = n(i(7093)), a = i(5394), l = i(5964), h = i(8594), c = i(7150);
						class d extends c.Disposable {
							onclick(e, t) {
								this._register(o.addDisposableListener(e, o.EventType.CLICK, ((i) => t(new l.StandardMouseEvent(o.getWindow(e), i)))));
							}
							onmousedown(e, t) {
								this._register(o.addDisposableListener(e, o.EventType.MOUSE_DOWN, ((i) => t(new l.StandardMouseEvent(o.getWindow(e), i)))));
							}
							onmouseover(e, t) {
								this._register(o.addDisposableListener(e, o.EventType.MOUSE_OVER, ((i) => t(new l.StandardMouseEvent(o.getWindow(e), i)))));
							}
							onmouseleave(e, t) {
								this._register(o.addDisposableListener(e, o.EventType.MOUSE_LEAVE, ((i) => t(new l.StandardMouseEvent(o.getWindow(e), i)))));
							}
							onkeydown(e, t) {
								this._register(o.addDisposableListener(e, o.EventType.KEY_DOWN, ((e) => t(new a.StandardKeyboardEvent(e)))));
							}
							onkeyup(e, t) {
								this._register(o.addDisposableListener(e, o.EventType.KEY_UP, ((e) => t(new a.StandardKeyboardEvent(e)))));
							}
							oninput(e, t) {
								this._register(o.addDisposableListener(e, o.EventType.INPUT, t));
							}
							onblur(e, t) {
								this._register(o.addDisposableListener(e, o.EventType.BLUR, t));
							}
							onfocus(e, t) {
								this._register(o.addDisposableListener(e, o.EventType.FOCUS, t));
							}
							onchange(e, t) {
								this._register(o.addDisposableListener(e, o.EventType.CHANGE, t));
							}
							ignoreGesture(e) {
								return h.Gesture.ignoreTarget(e);
							}
						}
						t.Widget = d;
					},
					4693: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.mainWindow = void 0, t.ensureCodeWindow = function(e, t) {}, t.mainWindow = "object" == typeof window ? window : globalThis;
					},
					3058: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.Permutation = t.CallbackIterable = t.ArrayQueue = t.booleanComparator = t.numberComparator = t.CompareResult = void 0, t.tail = function(e, t = 0) {
							return e[e.length - (1 + t)];
						}, t.tail2 = function(e) {
							if (0 === e.length) throw new Error("Invalid tail call");
							return [e.slice(0, e.length - 1), e[e.length - 1]];
						}, t.equals = function(e, t, i = (e, t) => e === t) {
							if (e === t) return !0;
							if (!e || !t) return !1;
							if (e.length !== t.length) return !1;
							for (let s = 0, r = e.length; s < r; s++) if (!i(e[s], t[s])) return !1;
							return !0;
						}, t.removeFastWithoutKeepingOrder = function(e, t) {
							const i = e.length - 1;
							t < i && (e[t] = e[i]), e.pop();
						}, t.binarySearch = function(e, t, i) {
							return n(e.length, ((s) => i(e[s], t)));
						}, t.binarySearch2 = n, t.quickSelect = function e(t, i, s) {
							if ((t |= 0) >= i.length) throw new TypeError("invalid index");
							const r = i[Math.floor(i.length * Math.random())], n = [], o = [], a = [];
							for (const e of i) {
								const t = s(e, r);
								t < 0 ? n.push(e) : t > 0 ? o.push(e) : a.push(e);
							}
							return t < n.length ? e(t, n, s) : t < n.length + a.length ? a[0] : e(t - (n.length + a.length), o, s);
						}, t.groupBy = function(e, t) {
							const i = [];
							let s;
							for (const r of e.slice(0).sort(t)) s && 0 === t(s[0], r) ? s.push(r) : (s = [r], i.push(s));
							return i;
						}, t.groupAdjacentBy = function* (e, t) {
							let i, s;
							for (const r of e) void 0 !== s && t(s, r) ? i.push(r) : (i && (yield i), i = [r]), s = r;
							i && (yield i);
						}, t.forEachAdjacent = function(e, t) {
							for (let i = 0; i <= e.length; i++) t(0 === i ? void 0 : e[i - 1], i === e.length ? void 0 : e[i]);
						}, t.forEachWithNeighbors = function(e, t) {
							for (let i = 0; i < e.length; i++) t(0 === i ? void 0 : e[i - 1], e[i], i + 1 === e.length ? void 0 : e[i + 1]);
						}, t.sortedDiff = o, t.delta = function(e, t, i) {
							const s = o(e, t, i), r = [], n = [];
							for (const t of s) r.push(...e.slice(t.start, t.start + t.deleteCount)), n.push(...t.toInsert);
							return {
								removed: r,
								added: n
							};
						}, t.top = function(e, t, i) {
							if (0 === i) return [];
							const s = e.slice(0, i).sort(t);
							return a(e, t, s, i, e.length), s;
						}, t.topAsync = function(e, t, i, r, n) {
							return 0 === i ? Promise.resolve([]) : new Promise(((o, l) => {
								(async () => {
									const o = e.length, l = e.slice(0, i).sort(t);
									for (let h = i, c = Math.min(i + r, o); h < o; h = c, c = Math.min(c + r, o)) {
										if (h > i && await new Promise(((e) => setTimeout(e))), n && n.isCancellationRequested) throw new s.CancellationError();
										a(e, t, l, h, c);
									}
									return l;
								})().then(o, l);
							}));
						}, t.coalesce = function(e) {
							return e.filter(((e) => !!e));
						}, t.coalesceInPlace = function(e) {
							let t = 0;
							for (let i = 0; i < e.length; i++) e[i] && (e[t] = e[i], t += 1);
							e.length = t;
						}, t.move = function(e, t, i) {
							e.splice(i, 0, e.splice(t, 1)[0]);
						}, t.isFalsyOrEmpty = function(e) {
							return !Array.isArray(e) || 0 === e.length;
						}, t.isNonEmptyArray = function(e) {
							return Array.isArray(e) && e.length > 0;
						}, t.distinct = function(e, t = (e) => e) {
							const i = /* @__PURE__ */ new Set();
							return e.filter(((e) => {
								const s = t(e);
								return !i.has(s) && (i.add(s), !0);
							}));
						}, t.uniqueFilter = function(e) {
							const t = /* @__PURE__ */ new Set();
							return (i) => {
								const s = e(i);
								return !t.has(s) && (t.add(s), !0);
							};
						}, t.firstOrDefault = function(e, t) {
							return e.length > 0 ? e[0] : t;
						}, t.lastOrDefault = function(e, t) {
							return e.length > 0 ? e[e.length - 1] : t;
						}, t.commonPrefixLength = function(e, t, i = (e, t) => e === t) {
							let s = 0;
							for (let r = 0, n = Math.min(e.length, t.length); r < n && i(e[r], t[r]); r++) s++;
							return s;
						}, t.range = function(e, t) {
							let i = "number" == typeof t ? e : 0;
							"number" == typeof t ? i = e : (i = 0, t = e);
							const s = [];
							if (i <= t) for (let e = i; e < t; e++) s.push(e);
							else for (let e = i; e > t; e--) s.push(e);
							return s;
						}, t.index = function(e, t, i) {
							return e.reduce(((e, s) => (e[t(s)] = i ? i(s) : s, e)), Object.create(null));
						}, t.insert = function(e, t) {
							return e.push(t), () => l(e, t);
						}, t.remove = l, t.arrayInsert = function(e, t, i) {
							const s = e.slice(0, t), r = e.slice(t);
							return s.concat(i, r);
						}, t.shuffle = function(e, t) {
							let i;
							if ("number" == typeof t) {
								let e = t;
								i = () => {
									const t = 179426549 * Math.sin(e++);
									return t - Math.floor(t);
								};
							} else i = Math.random;
							for (let t = e.length - 1; t > 0; t -= 1) {
								const s = Math.floor(i() * (t + 1)), r = e[t];
								e[t] = e[s], e[s] = r;
							}
						}, t.pushToStart = function(e, t) {
							const i = e.indexOf(t);
							i > -1 && (e.splice(i, 1), e.unshift(t));
						}, t.pushToEnd = function(e, t) {
							const i = e.indexOf(t);
							i > -1 && (e.splice(i, 1), e.push(t));
						}, t.pushMany = function(e, t) {
							for (const i of t) e.push(i);
						}, t.mapArrayOrNot = function(e, t) {
							return Array.isArray(e) ? e.map(t) : t(e);
						}, t.asArray = function(e) {
							return Array.isArray(e) ? e : [e];
						}, t.getRandomElement = function(e) {
							return e[Math.floor(Math.random() * e.length)];
						}, t.insertInto = h, t.splice = function(e, t, i, s) {
							const r = c(e, t);
							let n = e.splice(r, i);
							return void 0 === n && (n = []), h(e, r, s), n;
						}, t.compareBy = function(e, t) {
							return (i, s) => t(e(i), e(s));
						}, t.tieBreakComparators = function(...e) {
							return (t, i) => {
								for (const s of e) {
									const e = s(t, i);
									if (!d.isNeitherLessOrGreaterThan(e)) return e;
								}
								return d.neitherLessOrGreaterThan;
							};
						}, t.reverseOrder = function(e) {
							return (t, i) => -e(t, i);
						};
						const s = i(9807), r = i(8297);
						function n(e, t) {
							let i = 0, s = e - 1;
							for (; i <= s;) {
								const e = (i + s) / 2 | 0, r = t(e);
								if (r < 0) i = e + 1;
								else {
									if (!(r > 0)) return e;
									s = e - 1;
								}
							}
							return -(i + 1);
						}
						function o(e, t, i) {
							const s = [];
							function r(e, t, i) {
								if (0 === t && 0 === i.length) return;
								const r = s[s.length - 1];
								r && r.start + r.deleteCount === e ? (r.deleteCount += t, r.toInsert.push(...i)) : s.push({
									start: e,
									deleteCount: t,
									toInsert: i
								});
							}
							let n = 0, o = 0;
							for (;;) {
								if (n === e.length) {
									r(n, 0, t.slice(o));
									break;
								}
								if (o === t.length) {
									r(n, e.length - n, []);
									break;
								}
								const s = e[n], a = t[o], l = i(s, a);
								0 === l ? (n += 1, o += 1) : l < 0 ? (r(n, 1, []), n += 1) : l > 0 && (r(n, 0, [a]), o += 1);
							}
							return s;
						}
						function a(e, t, i, s, n) {
							for (const o = i.length; s < n; s++) {
								const n = e[s];
								if (t(n, i[o - 1]) < 0) {
									i.pop();
									const e = (0, r.findFirstIdxMonotonousOrArrLen)(i, ((e) => t(n, e) < 0));
									i.splice(e, 0, n);
								}
							}
						}
						function l(e, t) {
							const i = e.indexOf(t);
							if (i > -1) return e.splice(i, 1), t;
						}
						function h(e, t, i) {
							const s = c(e, t), r = e.length, n = i.length;
							e.length = r + n;
							for (let t = r - 1; t >= s; t--) e[t + n] = e[t];
							for (let t = 0; t < n; t++) e[t + s] = i[t];
						}
						function c(e, t) {
							return t < 0 ? Math.max(t + e.length, 0) : Math.min(t, e.length);
						}
						var d;
						(function(e) {
							e.isLessThan = function(e) {
								return e < 0;
							}, e.isLessThanOrEqual = function(e) {
								return e <= 0;
							}, e.isGreaterThan = function(e) {
								return e > 0;
							}, e.isNeitherLessOrGreaterThan = function(e) {
								return 0 === e;
							}, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
						})(d || (t.CompareResult = d = {})), t.numberComparator = (e, t) => e - t, t.booleanComparator = (e, i) => (0, t.numberComparator)(e ? 1 : 0, i ? 1 : 0), t.ArrayQueue = class {
							constructor(e) {
								this.items = e, this.firstIdx = 0, this.lastIdx = this.items.length - 1;
							}
							get length() {
								return this.lastIdx - this.firstIdx + 1;
							}
							takeWhile(e) {
								let t = this.firstIdx;
								for (; t < this.items.length && e(this.items[t]);) t++;
								const i = t === this.firstIdx ? null : this.items.slice(this.firstIdx, t);
								return this.firstIdx = t, i;
							}
							takeFromEndWhile(e) {
								let t = this.lastIdx;
								for (; t >= 0 && e(this.items[t]);) t--;
								const i = t === this.lastIdx ? null : this.items.slice(t + 1, this.lastIdx + 1);
								return this.lastIdx = t, i;
							}
							peek() {
								if (0 !== this.length) return this.items[this.firstIdx];
							}
							peekLast() {
								if (0 !== this.length) return this.items[this.lastIdx];
							}
							dequeue() {
								const e = this.items[this.firstIdx];
								return this.firstIdx++, e;
							}
							removeLast() {
								const e = this.items[this.lastIdx];
								return this.lastIdx--, e;
							}
							takeCount(e) {
								const t = this.items.slice(this.firstIdx, this.firstIdx + e);
								return this.firstIdx += e, t;
							}
						};
						class u {
							static {
								this.empty = new u(((e) => {}));
							}
							constructor(e) {
								this.iterate = e;
							}
							forEach(e) {
								this.iterate(((t) => (e(t), !0)));
							}
							toArray() {
								const e = [];
								return this.iterate(((t) => (e.push(t), !0))), e;
							}
							filter(e) {
								return new u(((t) => this.iterate(((i) => !e(i) || t(i)))));
							}
							map(e) {
								return new u(((t) => this.iterate(((i) => t(e(i))))));
							}
							some(e) {
								let t = !1;
								return this.iterate(((i) => (t = e(i), !t))), t;
							}
							findFirst(e) {
								let t;
								return this.iterate(((i) => !e(i) || (t = i, !1))), t;
							}
							findLast(e) {
								let t;
								return this.iterate(((i) => (e(i) && (t = i), !0))), t;
							}
							findLastMaxBy(e) {
								let t, i = !0;
								return this.iterate(((s) => ((i || d.isGreaterThan(e(s, t))) && (i = !1, t = s), !0))), t;
							}
						}
						t.CallbackIterable = u;
						class _ {
							constructor(e) {
								this._indexMap = e;
							}
							static createSortPermutation(e, t) {
								const i = Array.from(e.keys()).sort(((i, s) => t(e[i], e[s])));
								return new _(i);
							}
							apply(e) {
								return e.map(((t, i) => e[this._indexMap[i]]));
							}
							inverse() {
								const e = this._indexMap.slice();
								for (let t = 0; t < this._indexMap.length; t++) e[this._indexMap[t]] = t;
								return new _(e);
							}
						}
						t.Permutation = _;
					},
					8297: (e, t) => {
						function i(e, t, i = e.length - 1) {
							for (let s = i; s >= 0; s--) if (t(e[s])) return s;
							return -1;
						}
						function s(e, t, i = 0, s = e.length) {
							let r = i, n = s;
							for (; r < n;) {
								const i = Math.floor((r + n) / 2);
								t(e[i]) ? r = i + 1 : n = i;
							}
							return r - 1;
						}
						function r(e, t, i = 0, s = e.length) {
							let r = i, n = s;
							for (; r < n;) {
								const i = Math.floor((r + n) / 2);
								t(e[i]) ? n = i : r = i + 1;
							}
							return r;
						}
						Object.defineProperty(t, "__esModule", { value: !0 }), t.MonotonousArray = void 0, t.findLast = function(e, t) {
							const s = i(e, t);
							if (-1 !== s) return e[s];
						}, t.findLastIdx = i, t.findLastMonotonous = function(e, t) {
							const i = s(e, t);
							return -1 === i ? void 0 : e[i];
						}, t.findLastIdxMonotonous = s, t.findFirstMonotonous = function(e, t) {
							const i = r(e, t);
							return i === e.length ? void 0 : e[i];
						}, t.findFirstIdxMonotonousOrArrLen = r, t.findFirstIdxMonotonous = function(e, t, i = 0, s = e.length) {
							const n = r(e, t, i, s);
							return n === e.length ? -1 : n;
						}, t.findFirstMax = o, t.findLastMax = function(e, t) {
							if (0 === e.length) return;
							let i = e[0];
							for (let s = 1; s < e.length; s++) {
								const r = e[s];
								t(r, i) >= 0 && (i = r);
							}
							return i;
						}, t.findFirstMin = function(e, t) {
							return o(e, ((e, i) => -t(e, i)));
						}, t.findMaxIdx = function(e, t) {
							if (0 === e.length) return -1;
							let i = 0;
							for (let s = 1; s < e.length; s++) t(e[s], e[i]) > 0 && (i = s);
							return i;
						}, t.mapFindFirst = function(e, t) {
							for (const i of e) {
								const e = t(i);
								if (void 0 !== e) return e;
							}
						};
						class n {
							static {
								this.assertInvariants = !1;
							}
							constructor(e) {
								this._array = e, this._findLastMonotonousLastIdx = 0;
							}
							findLastMonotonous(e) {
								if (n.assertInvariants) {
									if (this._prevFindLastPredicate) {
										for (const t of this._array) if (this._prevFindLastPredicate(t) && !e(t)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
									}
									this._prevFindLastPredicate = e;
								}
								const t = s(this._array, e, this._findLastMonotonousLastIdx);
								return this._findLastMonotonousLastIdx = t + 1, -1 === t ? void 0 : this._array[t];
							}
						}
						function o(e, t) {
							if (0 === e.length) return;
							let i = e[0];
							for (let s = 1; s < e.length; s++) {
								const r = e[s];
								t(r, i) > 0 && (i = r);
							}
							return i;
						}
						t.MonotonousArray = n;
					},
					1758: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.AsyncIterableSource = t.CancelableAsyncIterableObject = t.AsyncIterableObject = t.LazyStatefulPromise = t.StatefulPromise = t.Promises = t.DeferredPromise = t.IntervalCounter = t.TaskSequentializer = t.GlobalIdleValue = t.AbstractIdleValue = t._runWhenIdle = t.runWhenGlobalIdle = t.ThrottledWorker = t.RunOnceWorker = t.ProcessTimeRunOnceScheduler = t.RunOnceScheduler = t.IntervalTimer = t.TimeoutTimer = t.LimitedQueue = t.Queue = t.Limiter = t.AutoOpenBarrier = t.Barrier = t.ThrottledDelayer = t.Delayer = t.SequencerByKey = t.Sequencer = t.Throttler = void 0, t.isThenable = c, t.createCancelablePromise = d, t.raceCancellation = function(e, t, i) {
							return new Promise(((s, r) => {
								const n = t.onCancellationRequested((() => {
									n.dispose(), s(i);
								}));
								e.then(s, r).finally((() => n.dispose()));
							}));
						}, t.raceCancellationError = function(e, t) {
							return new Promise(((i, s) => {
								const n = t.onCancellationRequested((() => {
									n.dispose(), s(new r.CancellationError());
								}));
								e.then(i, s).finally((() => n.dispose()));
							}));
						}, t.raceCancellablePromises = async function(e) {
							let t = -1;
							const i = e.map(((e, i) => e.then(((e) => (t = i, e)))));
							try {
								return await Promise.race(i);
							} finally {
								e.forEach(((e, i) => {
									i !== t && e.cancel();
								}));
							}
						}, t.raceTimeout = function(e, t, i) {
							let s;
							const r = setTimeout((() => {
								s?.(void 0), i?.();
							}), t);
							return Promise.race([e.finally((() => clearTimeout(r))), new Promise(((e) => s = e))]);
						}, t.asPromise = function(e) {
							return new Promise(((t, i) => {
								const s = e();
								c(s) ? s.then(t, i) : t(s);
							}));
						}, t.promiseWithResolvers = u, t.timeout = g, t.disposableTimeout = function(e, t = 0, i) {
							const s = setTimeout((() => {
								e(), i && r.dispose();
							}), t), r = (0, o.toDisposable)((() => {
								clearTimeout(s), i?.deleteAndLeak(r);
							}));
							return i?.add(r), r;
						}, t.sequence = function(e) {
							const t = [];
							let i = 0;
							const s = e.length;
							return Promise.resolve(null).then((function r(n) {
								null != n && t.push(n);
								const o = i < s ? e[i++]() : null;
								return o ? o.then(r) : Promise.resolve(t);
							}));
						}, t.first = function(e, t = (e) => !!e, i = null) {
							let s = 0;
							const r = e.length, n = () => {
								if (s >= r) return Promise.resolve(i);
								const o = e[s++];
								return Promise.resolve(o()).then(((e) => t(e) ? Promise.resolve(e) : n()));
							};
							return n();
						}, t.firstParallel = function(e, t = (e) => !!e, i = null) {
							if (0 === e.length) return Promise.resolve(i);
							let s = e.length;
							const r = () => {
								s = -1;
								for (const t of e) t.cancel?.();
							};
							return new Promise(((n, o) => {
								for (const a of e) a.then(((e) => {
									--s >= 0 && t(e) ? (r(), n(e)) : 0 === s && n(i);
								})).catch(((e) => {
									--s >= 0 && (r(), o(e));
								}));
							}));
						}, t.retry = async function(e, t, i) {
							let s;
							for (let r = 0; r < i; r++) try {
								return await e();
							} catch (e) {
								s = e, await g(t);
							}
							throw s;
						}, t.createCancelableAsyncIterable = function(e) {
							const t = new s.CancellationTokenSource(), i = e(t.token);
							return new A(t, (async (e) => {
								const s = t.token.onCancellationRequested((() => {
									s.dispose(), t.dispose(), e.reject(new r.CancellationError());
								}));
								try {
									for await (const s of i) {
										if (t.token.isCancellationRequested) return;
										e.emitOne(s);
									}
									s.dispose(), t.dispose();
								} catch (i) {
									s.dispose(), t.dispose(), e.reject(i);
								}
							}));
						};
						const s = i(8447), r = i(9807), n = i(802), o = i(7150), a = i(8163), l = i(5015), h = i(626);
						function c(e) {
							return !!e && "function" == typeof e.then;
						}
						function d(e) {
							const t = new s.CancellationTokenSource(), i = e(t.token), n = new Promise(((e, s) => {
								const n = t.token.onCancellationRequested((() => {
									n.dispose(), s(new r.CancellationError());
								}));
								Promise.resolve(i).then(((i) => {
									n.dispose(), t.dispose(), e(i);
								}), ((e) => {
									n.dispose(), t.dispose(), s(e);
								}));
							}));
							return new class {
								cancel() {
									t.cancel(), t.dispose();
								}
								then(e, t) {
									return n.then(e, t);
								}
								catch(e) {
									return this.then(void 0, e);
								}
								finally(e) {
									return n.finally(e);
								}
							}();
						}
						function u() {
							let e, t;
							return {
								promise: new Promise(((i, s) => {
									e = i, t = s;
								})),
								resolve: e,
								reject: t
							};
						}
						class _ {
							constructor() {
								this.isDisposed = !1, this.activePromise = null, this.queuedPromise = null, this.queuedPromiseFactory = null;
							}
							queue(e) {
								if (this.isDisposed) return Promise.reject(/* @__PURE__ */ new Error("Throttler is disposed"));
								if (this.activePromise) {
									if (this.queuedPromiseFactory = e, !this.queuedPromise) {
										const e = () => {
											if (this.queuedPromise = null, this.isDisposed) return;
											const e = this.queue(this.queuedPromiseFactory);
											return this.queuedPromiseFactory = null, e;
										};
										this.queuedPromise = new Promise(((t) => {
											this.activePromise.then(e, e).then(t);
										}));
									}
									return new Promise(((e, t) => {
										this.queuedPromise.then(e, t);
									}));
								}
								return this.activePromise = e(), new Promise(((e, t) => {
									this.activePromise.then(((t) => {
										this.activePromise = null, e(t);
									}), ((e) => {
										this.activePromise = null, t(e);
									}));
								}));
							}
							dispose() {
								this.isDisposed = !0;
							}
						}
						t.Throttler = _, t.Sequencer = class {
							constructor() {
								this.current = Promise.resolve(null);
							}
							queue(e) {
								return this.current = this.current.then((() => e()), (() => e()));
							}
						}, t.SequencerByKey = class {
							constructor() {
								this.promiseMap = /* @__PURE__ */ new Map();
							}
							queue(e, t) {
								const i = (this.promiseMap.get(e) ?? Promise.resolve()).catch((() => {})).then(t).finally((() => {
									this.promiseMap.get(e) === i && this.promiseMap.delete(e);
								}));
								return this.promiseMap.set(e, i), i;
							}
						};
						class f {
							constructor(e) {
								this.defaultDelay = e, this.deferred = null, this.completionPromise = null, this.doResolve = null, this.doReject = null, this.task = null;
							}
							trigger(e, t = this.defaultDelay) {
								this.task = e, this.cancelTimeout(), this.completionPromise || (this.completionPromise = new Promise(((e, t) => {
									this.doResolve = e, this.doReject = t;
								})).then((() => {
									if (this.completionPromise = null, this.doResolve = null, this.task) {
										const e = this.task;
										return this.task = null, e();
									}
								})));
								const i = () => {
									this.deferred = null, this.doResolve?.(null);
								};
								return this.deferred = t === l.MicrotaskDelay ? ((e) => {
									let t = !0;
									return queueMicrotask((() => {
										t && (t = !1, e());
									})), {
										isTriggered: () => t,
										dispose: () => {
											t = !1;
										}
									};
								})(i) : ((e, t) => {
									let i = !0;
									const s = setTimeout((() => {
										i = !1, t();
									}), e);
									return {
										isTriggered: () => i,
										dispose: () => {
											clearTimeout(s), i = !1;
										}
									};
								})(t, i), this.completionPromise;
							}
							isTriggered() {
								return !!this.deferred?.isTriggered();
							}
							cancel() {
								this.cancelTimeout(), this.completionPromise && (this.doReject?.(new r.CancellationError()), this.completionPromise = null);
							}
							cancelTimeout() {
								this.deferred?.dispose(), this.deferred = null;
							}
							dispose() {
								this.cancel();
							}
						}
						t.Delayer = f, t.ThrottledDelayer = class {
							constructor(e) {
								this.delayer = new f(e), this.throttler = new _();
							}
							trigger(e, t) {
								return this.delayer.trigger((() => this.throttler.queue(e)), t);
							}
							isTriggered() {
								return this.delayer.isTriggered();
							}
							cancel() {
								this.delayer.cancel();
							}
							dispose() {
								this.delayer.dispose(), this.throttler.dispose();
							}
						};
						class p {
							constructor() {
								this._isOpen = !1, this._promise = new Promise(((e, t) => {
									this._completePromise = e;
								}));
							}
							isOpen() {
								return this._isOpen;
							}
							open() {
								this._isOpen = !0, this._completePromise(!0);
							}
							wait() {
								return this._promise;
							}
						}
						function g(e, t) {
							return t ? new Promise(((i, s) => {
								const n = setTimeout((() => {
									o.dispose(), i();
								}), e), o = t.onCancellationRequested((() => {
									clearTimeout(n), o.dispose(), s(new r.CancellationError());
								}));
							})) : d(((t) => g(e, t)));
						}
						t.Barrier = p, t.AutoOpenBarrier = class extends p {
							constructor(e) {
								super(), this._timeout = setTimeout((() => this.open()), e);
							}
							open() {
								clearTimeout(this._timeout), super.open();
							}
						};
						class m {
							constructor(e) {
								this._size = 0, this._isDisposed = !1, this.maxDegreeOfParalellism = e, this.outstandingPromises = [], this.runningPromises = 0, this._onDrained = new n.Emitter();
							}
							whenIdle() {
								return this.size > 0 ? n.Event.toPromise(this.onDrained) : Promise.resolve();
							}
							get onDrained() {
								return this._onDrained.event;
							}
							get size() {
								return this._size;
							}
							queue(e) {
								if (this._isDisposed) throw new Error("Object has been disposed");
								return this._size++, new Promise(((t, i) => {
									this.outstandingPromises.push({
										factory: e,
										c: t,
										e: i
									}), this.consume();
								}));
							}
							consume() {
								for (; this.outstandingPromises.length && this.runningPromises < this.maxDegreeOfParalellism;) {
									const e = this.outstandingPromises.shift();
									this.runningPromises++;
									const t = e.factory();
									t.then(e.c, e.e), t.then((() => this.consumed()), (() => this.consumed()));
								}
							}
							consumed() {
								this._isDisposed || (this.runningPromises--, 0 == --this._size && this._onDrained.fire(), this.outstandingPromises.length > 0 && this.consume());
							}
							clear() {
								if (this._isDisposed) throw new Error("Object has been disposed");
								this.outstandingPromises.length = 0, this._size = this.runningPromises;
							}
							dispose() {
								this._isDisposed = !0, this.outstandingPromises.length = 0, this._size = 0, this._onDrained.dispose();
							}
						}
						t.Limiter = m, t.Queue = class extends m {
							constructor() {
								super(1);
							}
						}, t.LimitedQueue = class {
							constructor() {
								this.sequentializer = new C(), this.tasks = 0;
							}
							queue(e) {
								return this.sequentializer.isRunning() ? this.sequentializer.queue((() => this.sequentializer.run(this.tasks++, e()))) : this.sequentializer.run(this.tasks++, e());
							}
						}, t.TimeoutTimer = class {
							constructor(e, t) {
								this._isDisposed = !1, this._token = -1, "function" == typeof e && "number" == typeof t && this.setIfNotSet(e, t);
							}
							dispose() {
								this.cancel(), this._isDisposed = !0;
							}
							cancel() {
								-1 !== this._token && (clearTimeout(this._token), this._token = -1);
							}
							cancelAndSet(e, t) {
								if (this._isDisposed) throw new r.BugIndicatingError("Calling 'cancelAndSet' on a disposed TimeoutTimer");
								this.cancel(), this._token = setTimeout((() => {
									this._token = -1, e();
								}), t);
							}
							setIfNotSet(e, t) {
								if (this._isDisposed) throw new r.BugIndicatingError("Calling 'setIfNotSet' on a disposed TimeoutTimer");
								-1 === this._token && (this._token = setTimeout((() => {
									this._token = -1, e();
								}), t));
							}
						}, t.IntervalTimer = class {
							constructor() {
								this.disposable = void 0, this.isDisposed = !1;
							}
							cancel() {
								this.disposable?.dispose(), this.disposable = void 0;
							}
							cancelAndSet(e, t, i = globalThis) {
								if (this.isDisposed) throw new r.BugIndicatingError("Calling 'cancelAndSet' on a disposed IntervalTimer");
								this.cancel();
								const s = i.setInterval((() => {
									e();
								}), t);
								this.disposable = (0, o.toDisposable)((() => {
									i.clearInterval(s), this.disposable = void 0;
								}));
							}
							dispose() {
								this.cancel(), this.isDisposed = !0;
							}
						};
						class v {
							constructor(e, t) {
								this.timeoutToken = -1, this.runner = e, this.timeout = t, this.timeoutHandler = this.onTimeout.bind(this);
							}
							dispose() {
								this.cancel(), this.runner = null;
							}
							cancel() {
								this.isScheduled() && (clearTimeout(this.timeoutToken), this.timeoutToken = -1);
							}
							schedule(e = this.timeout) {
								this.cancel(), this.timeoutToken = setTimeout(this.timeoutHandler, e);
							}
							get delay() {
								return this.timeout;
							}
							set delay(e) {
								this.timeout = e;
							}
							isScheduled() {
								return -1 !== this.timeoutToken;
							}
							flush() {
								this.isScheduled() && (this.cancel(), this.doRun());
							}
							onTimeout() {
								this.timeoutToken = -1, this.runner && this.doRun();
							}
							doRun() {
								this.runner?.();
							}
						}
						t.RunOnceScheduler = v, t.ProcessTimeRunOnceScheduler = class {
							constructor(e, t) {
								t % 1e3 != 0 && console.warn(`ProcessTimeRunOnceScheduler resolution is 1s, ${t}ms is not a multiple of 1000ms.`), this.runner = e, this.timeout = t, this.counter = 0, this.intervalToken = -1, this.intervalHandler = this.onInterval.bind(this);
							}
							dispose() {
								this.cancel(), this.runner = null;
							}
							cancel() {
								this.isScheduled() && (clearInterval(this.intervalToken), this.intervalToken = -1);
							}
							schedule(e = this.timeout) {
								e % 1e3 != 0 && console.warn(`ProcessTimeRunOnceScheduler resolution is 1s, ${e}ms is not a multiple of 1000ms.`), this.cancel(), this.counter = Math.ceil(e / 1e3), this.intervalToken = setInterval(this.intervalHandler, 1e3);
							}
							isScheduled() {
								return -1 !== this.intervalToken;
							}
							onInterval() {
								this.counter--, this.counter > 0 || (clearInterval(this.intervalToken), this.intervalToken = -1, this.runner?.());
							}
						}, t.RunOnceWorker = class extends v {
							constructor(e, t) {
								super(e, t), this.units = [];
							}
							work(e) {
								this.units.push(e), this.isScheduled() || this.schedule();
							}
							doRun() {
								const e = this.units;
								this.units = [], this.runner?.(e);
							}
							dispose() {
								this.units = [], super.dispose();
							}
						};
						class S extends o.Disposable {
							constructor(e, t) {
								super(), this.options = e, this.handler = t, this.pendingWork = [], this.throttler = this._register(new o.MutableDisposable()), this.disposed = !1;
							}
							get pending() {
								return this.pendingWork.length;
							}
							work(e) {
								if (this.disposed) return !1;
								if ("number" == typeof this.options.maxBufferedWork) {
									if (this.throttler.value) {
										if (this.pending + e.length > this.options.maxBufferedWork) return !1;
									} else if (this.pending + e.length - this.options.maxWorkChunkSize > this.options.maxBufferedWork) return !1;
								}
								for (const t of e) this.pendingWork.push(t);
								return this.throttler.value || this.doWork(), !0;
							}
							doWork() {
								this.handler(this.pendingWork.splice(0, this.options.maxWorkChunkSize)), this.pendingWork.length > 0 && (this.throttler.value = new v((() => {
									this.throttler.clear(), this.doWork();
								}), this.options.throttleDelay), this.throttler.value.schedule());
							}
							dispose() {
								super.dispose(), this.disposed = !0;
							}
						}
						t.ThrottledWorker = S, "function" != typeof globalThis.requestIdleCallback || "function" != typeof globalThis.cancelIdleCallback ? t._runWhenIdle = (e, t) => {
							(0, a.setTimeout0)((() => {
								if (i) return;
								const e = Date.now() + 15;
								t(Object.freeze({
									didTimeout: !0,
									timeRemaining: () => Math.max(0, e - Date.now())
								}));
							}));
							let i = !1;
							return { dispose() {
								i || (i = !0);
							} };
						} : t._runWhenIdle = (e, t, i) => {
							const s = e.requestIdleCallback(t, "number" == typeof i ? { timeout: i } : void 0);
							let r = !1;
							return { dispose() {
								r || (r = !0, e.cancelIdleCallback(s));
							} };
						}, t.runWhenGlobalIdle = (e) => (0, t._runWhenIdle)(globalThis, e);
						class b {
							constructor(e, i) {
								this._didRun = !1, this._executor = () => {
									try {
										this._value = i();
									} catch (e) {
										this._error = e;
									} finally {
										this._didRun = !0;
									}
								}, this._handle = (0, t._runWhenIdle)(e, (() => this._executor()));
							}
							dispose() {
								this._handle.dispose();
							}
							get value() {
								if (this._didRun || (this._handle.dispose(), this._executor()), this._error) throw this._error;
								return this._value;
							}
							get isInitialized() {
								return this._didRun;
							}
						}
						t.AbstractIdleValue = b, t.GlobalIdleValue = class extends b {
							constructor(e) {
								super(globalThis, e);
							}
						};
						class C {
							isRunning(e) {
								return "number" == typeof e ? this._running?.taskId === e : !!this._running;
							}
							get running() {
								return this._running?.promise;
							}
							cancelRunning() {
								this._running?.cancel();
							}
							run(e, t, i) {
								return this._running = {
									taskId: e,
									cancel: () => i?.(),
									promise: t
								}, t.then((() => this.doneRunning(e)), (() => this.doneRunning(e))), t;
							}
							doneRunning(e) {
								this._running && e === this._running.taskId && (this._running = void 0, this.runQueued());
							}
							runQueued() {
								if (this._queued) {
									const e = this._queued;
									this._queued = void 0, e.run().then(e.promiseResolve, e.promiseReject);
								}
							}
							queue(e) {
								if (this._queued) this._queued.run = e;
								else {
									const { promise: t, resolve: i, reject: s } = u();
									this._queued = {
										run: e,
										promise: t,
										promiseResolve: i,
										promiseReject: s
									};
								}
								return this._queued.promise;
							}
							hasQueued() {
								return !!this._queued;
							}
							async join() {
								return this._queued?.promise ?? this._running?.promise;
							}
						}
						var y, w, E;
						t.TaskSequentializer = C, t.IntervalCounter = class {
							constructor(e, t = () => Date.now()) {
								this.interval = e, this.nowFn = t, this.lastIncrementTime = 0, this.value = 0;
							}
							increment() {
								const e = this.nowFn();
								return e - this.lastIncrementTime > this.interval && (this.lastIncrementTime = e, this.value = 0), this.value++, this.value;
							}
						}, function(e) {
							e[e.Resolved = 0] = "Resolved", e[e.Rejected = 1] = "Rejected";
						}(y || (y = {}));
						class D {
							get isRejected() {
								return this.outcome?.outcome === y.Rejected;
							}
							get isResolved() {
								return this.outcome?.outcome === y.Resolved;
							}
							get isSettled() {
								return !!this.outcome;
							}
							get value() {
								return this.outcome?.outcome === y.Resolved ? this.outcome?.value : void 0;
							}
							constructor() {
								this.p = new Promise(((e, t) => {
									this.completeCallback = e, this.errorCallback = t;
								}));
							}
							complete(e) {
								return new Promise(((t) => {
									this.completeCallback(e), this.outcome = {
										outcome: y.Resolved,
										value: e
									}, t();
								}));
							}
							error(e) {
								return new Promise(((t) => {
									this.errorCallback(e), this.outcome = {
										outcome: y.Rejected,
										value: e
									}, t();
								}));
							}
							cancel() {
								return this.error(new r.CancellationError());
							}
						}
						t.DeferredPromise = D, function(e) {
							e.settled = async function(e) {
								let t;
								const i = await Promise.all(e.map(((e) => e.then(((e) => e), ((e) => {
									t || (t = e);
								})))));
								if (void 0 !== t) throw t;
								return i;
							}, e.withAsyncBody = function(e) {
								return new Promise((async (t, i) => {
									try {
										await e(t, i);
									} catch (e) {
										i(e);
									}
								}));
							};
						}(w || (t.Promises = w = {}));
						class L {
							get value() {
								return this._value;
							}
							get error() {
								return this._error;
							}
							get isResolved() {
								return this._isResolved;
							}
							constructor(e) {
								this._value = void 0, this._error = void 0, this._isResolved = !1, this.promise = e.then(((e) => (this._value = e, this._isResolved = !0, e)), ((e) => {
									throw this._error = e, this._isResolved = !0, e;
								}));
							}
							requireValue() {
								if (!this._isResolved) throw new r.BugIndicatingError("Promise is not resolved yet");
								if (this._error) throw this._error;
								return this._value;
							}
						}
						t.StatefulPromise = L, t.LazyStatefulPromise = class {
							constructor(e) {
								this._compute = e, this._promise = new h.Lazy((() => new L(this._compute())));
							}
							requireValue() {
								return this._promise.value.requireValue();
							}
							getPromise() {
								return this._promise.value.promise;
							}
							get currentValue() {
								return this._promise.rawValue?.value;
							}
						}, function(e) {
							e[e.Initial = 0] = "Initial", e[e.DoneOK = 1] = "DoneOK", e[e.DoneError = 2] = "DoneError";
						}(E || (E = {}));
						class R {
							static fromArray(e) {
								return new R(((t) => {
									t.emitMany(e);
								}));
							}
							static fromPromise(e) {
								return new R((async (t) => {
									t.emitMany(await e);
								}));
							}
							static fromPromises(e) {
								return new R((async (t) => {
									await Promise.all(e.map((async (e) => t.emitOne(await e))));
								}));
							}
							static merge(e) {
								return new R((async (t) => {
									await Promise.all(e.map((async (e) => {
										for await (const i of e) t.emitOne(i);
									})));
								}));
							}
							static {
								this.EMPTY = R.fromArray([]);
							}
							constructor(e, t) {
								this._state = E.Initial, this._results = [], this._error = null, this._onReturn = t, this._onStateChanged = new n.Emitter(), queueMicrotask((async () => {
									const t = {
										emitOne: (e) => this.emitOne(e),
										emitMany: (e) => this.emitMany(e),
										reject: (e) => this.reject(e)
									};
									try {
										await Promise.resolve(e(t)), this.resolve();
									} catch (e) {
										this.reject(e);
									} finally {
										t.emitOne = void 0, t.emitMany = void 0, t.reject = void 0;
									}
								}));
							}
							[Symbol.asyncIterator]() {
								let e = 0;
								return {
									next: async () => {
										for (;;) {
											if (this._state === E.DoneError) throw this._error;
											if (e < this._results.length) return {
												done: !1,
												value: this._results[e++]
											};
											if (this._state === E.DoneOK) return {
												done: !0,
												value: void 0
											};
											await n.Event.toPromise(this._onStateChanged.event);
										}
									},
									return: async () => (this._onReturn?.(), {
										done: !0,
										value: void 0
									})
								};
							}
							static map(e, t) {
								return new R((async (i) => {
									for await (const s of e) i.emitOne(t(s));
								}));
							}
							map(e) {
								return R.map(this, e);
							}
							static filter(e, t) {
								return new R((async (i) => {
									for await (const s of e) t(s) && i.emitOne(s);
								}));
							}
							filter(e) {
								return R.filter(this, e);
							}
							static coalesce(e) {
								return R.filter(e, ((e) => !!e));
							}
							coalesce() {
								return R.coalesce(this);
							}
							static async toPromise(e) {
								const t = [];
								for await (const i of e) t.push(i);
								return t;
							}
							toPromise() {
								return R.toPromise(this);
							}
							emitOne(e) {
								this._state === E.Initial && (this._results.push(e), this._onStateChanged.fire());
							}
							emitMany(e) {
								this._state === E.Initial && (this._results = this._results.concat(e), this._onStateChanged.fire());
							}
							resolve() {
								this._state === E.Initial && (this._state = E.DoneOK, this._onStateChanged.fire());
							}
							reject(e) {
								this._state === E.Initial && (this._state = E.DoneError, this._error = e, this._onStateChanged.fire());
							}
						}
						t.AsyncIterableObject = R;
						class A extends R {
							constructor(e, t) {
								super(t), this._source = e;
							}
							cancel() {
								this._source.cancel();
							}
						}
						t.CancelableAsyncIterableObject = A, t.AsyncIterableSource = class {
							constructor(e) {
								let t, i;
								this._deferred = new D(), this._asyncIterable = new R(((e) => {
									if (!t) return i && e.emitMany(i), this._errorFn = (t) => e.reject(t), this._emitFn = (t) => e.emitOne(t), this._deferred.p;
									e.reject(t);
								}), e), this._emitFn = (e) => {
									i || (i = []), i.push(e);
								}, this._errorFn = (e) => {
									t || (t = e);
								};
							}
							get asyncIterable() {
								return this._asyncIterable;
							}
							resolve() {
								this._deferred.complete();
							}
							reject(e) {
								this._errorFn(e), this._deferred.complete();
							}
							emitOne(e) {
								this._emitFn(e);
							}
						};
					},
					8447: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.CancellationTokenSource = t.CancellationToken = void 0, t.cancelOnDispose = function(e) {
							const t = new a();
							return e.add({ dispose() {
								t.cancel();
							} }), t.token;
						};
						const s = i(802), r = Object.freeze((function(e, t) {
							const i = setTimeout(e.bind(t), 0);
							return { dispose() {
								clearTimeout(i);
							} };
						}));
						var n;
						(function(e) {
							e.isCancellationToken = function(t) {
								return t === e.None || t === e.Cancelled || t instanceof o || !(!t || "object" != typeof t) && "boolean" == typeof t.isCancellationRequested && "function" == typeof t.onCancellationRequested;
							}, e.None = Object.freeze({
								isCancellationRequested: !1,
								onCancellationRequested: s.Event.None
							}), e.Cancelled = Object.freeze({
								isCancellationRequested: !0,
								onCancellationRequested: r
							});
						})(n || (t.CancellationToken = n = {}));
						class o {
							constructor() {
								this._isCancelled = !1, this._emitter = null;
							}
							cancel() {
								this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
							}
							get isCancellationRequested() {
								return this._isCancelled;
							}
							get onCancellationRequested() {
								return this._isCancelled ? r : (this._emitter || (this._emitter = new s.Emitter()), this._emitter.event);
							}
							dispose() {
								this._emitter && (this._emitter.dispose(), this._emitter = null);
							}
						}
						class a {
							constructor(e) {
								this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
							}
							get token() {
								return this._token || (this._token = new o()), this._token;
							}
							cancel() {
								this._token ? this._token instanceof o && this._token.cancel() : this._token = n.Cancelled;
							}
							dispose(e = !1) {
								e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof o && this._token.dispose() : this._token = n.None;
							}
						}
						t.CancellationTokenSource = a;
					},
					4869: (e, t) => {
						var i;
						Object.defineProperty(t, "__esModule", { value: !0 }), t.CharCode = void 0, function(e) {
							e[e.Null = 0] = "Null", e[e.Backspace = 8] = "Backspace", e[e.Tab = 9] = "Tab", e[e.LineFeed = 10] = "LineFeed", e[e.CarriageReturn = 13] = "CarriageReturn", e[e.Space = 32] = "Space", e[e.ExclamationMark = 33] = "ExclamationMark", e[e.DoubleQuote = 34] = "DoubleQuote", e[e.Hash = 35] = "Hash", e[e.DollarSign = 36] = "DollarSign", e[e.PercentSign = 37] = "PercentSign", e[e.Ampersand = 38] = "Ampersand", e[e.SingleQuote = 39] = "SingleQuote", e[e.OpenParen = 40] = "OpenParen", e[e.CloseParen = 41] = "CloseParen", e[e.Asterisk = 42] = "Asterisk", e[e.Plus = 43] = "Plus", e[e.Comma = 44] = "Comma", e[e.Dash = 45] = "Dash", e[e.Period = 46] = "Period", e[e.Slash = 47] = "Slash", e[e.Digit0 = 48] = "Digit0", e[e.Digit1 = 49] = "Digit1", e[e.Digit2 = 50] = "Digit2", e[e.Digit3 = 51] = "Digit3", e[e.Digit4 = 52] = "Digit4", e[e.Digit5 = 53] = "Digit5", e[e.Digit6 = 54] = "Digit6", e[e.Digit7 = 55] = "Digit7", e[e.Digit8 = 56] = "Digit8", e[e.Digit9 = 57] = "Digit9", e[e.Colon = 58] = "Colon", e[e.Semicolon = 59] = "Semicolon", e[e.LessThan = 60] = "LessThan", e[e.Equals = 61] = "Equals", e[e.GreaterThan = 62] = "GreaterThan", e[e.QuestionMark = 63] = "QuestionMark", e[e.AtSign = 64] = "AtSign", e[e.A = 65] = "A", e[e.B = 66] = "B", e[e.C = 67] = "C", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.G = 71] = "G", e[e.H = 72] = "H", e[e.I = 73] = "I", e[e.J = 74] = "J", e[e.K = 75] = "K", e[e.L = 76] = "L", e[e.M = 77] = "M", e[e.N = 78] = "N", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.Q = 81] = "Q", e[e.R = 82] = "R", e[e.S = 83] = "S", e[e.T = 84] = "T", e[e.U = 85] = "U", e[e.V = 86] = "V", e[e.W = 87] = "W", e[e.X = 88] = "X", e[e.Y = 89] = "Y", e[e.Z = 90] = "Z", e[e.OpenSquareBracket = 91] = "OpenSquareBracket", e[e.Backslash = 92] = "Backslash", e[e.CloseSquareBracket = 93] = "CloseSquareBracket", e[e.Caret = 94] = "Caret", e[e.Underline = 95] = "Underline", e[e.BackTick = 96] = "BackTick", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.c = 99] = "c", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.g = 103] = "g", e[e.h = 104] = "h", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.k = 107] = "k", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.p = 112] = "p", e[e.q = 113] = "q", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.v = 118] = "v", e[e.w = 119] = "w", e[e.x = 120] = "x", e[e.y = 121] = "y", e[e.z = 122] = "z", e[e.OpenCurlyBrace = 123] = "OpenCurlyBrace", e[e.Pipe = 124] = "Pipe", e[e.CloseCurlyBrace = 125] = "CloseCurlyBrace", e[e.Tilde = 126] = "Tilde", e[e.NoBreakSpace = 160] = "NoBreakSpace", e[e.U_Combining_Grave_Accent = 768] = "U_Combining_Grave_Accent", e[e.U_Combining_Acute_Accent = 769] = "U_Combining_Acute_Accent", e[e.U_Combining_Circumflex_Accent = 770] = "U_Combining_Circumflex_Accent", e[e.U_Combining_Tilde = 771] = "U_Combining_Tilde", e[e.U_Combining_Macron = 772] = "U_Combining_Macron", e[e.U_Combining_Overline = 773] = "U_Combining_Overline", e[e.U_Combining_Breve = 774] = "U_Combining_Breve", e[e.U_Combining_Dot_Above = 775] = "U_Combining_Dot_Above", e[e.U_Combining_Diaeresis = 776] = "U_Combining_Diaeresis", e[e.U_Combining_Hook_Above = 777] = "U_Combining_Hook_Above", e[e.U_Combining_Ring_Above = 778] = "U_Combining_Ring_Above", e[e.U_Combining_Double_Acute_Accent = 779] = "U_Combining_Double_Acute_Accent", e[e.U_Combining_Caron = 780] = "U_Combining_Caron", e[e.U_Combining_Vertical_Line_Above = 781] = "U_Combining_Vertical_Line_Above", e[e.U_Combining_Double_Vertical_Line_Above = 782] = "U_Combining_Double_Vertical_Line_Above", e[e.U_Combining_Double_Grave_Accent = 783] = "U_Combining_Double_Grave_Accent", e[e.U_Combining_Candrabindu = 784] = "U_Combining_Candrabindu", e[e.U_Combining_Inverted_Breve = 785] = "U_Combining_Inverted_Breve", e[e.U_Combining_Turned_Comma_Above = 786] = "U_Combining_Turned_Comma_Above", e[e.U_Combining_Comma_Above = 787] = "U_Combining_Comma_Above", e[e.U_Combining_Reversed_Comma_Above = 788] = "U_Combining_Reversed_Comma_Above", e[e.U_Combining_Comma_Above_Right = 789] = "U_Combining_Comma_Above_Right", e[e.U_Combining_Grave_Accent_Below = 790] = "U_Combining_Grave_Accent_Below", e[e.U_Combining_Acute_Accent_Below = 791] = "U_Combining_Acute_Accent_Below", e[e.U_Combining_Left_Tack_Below = 792] = "U_Combining_Left_Tack_Below", e[e.U_Combining_Right_Tack_Below = 793] = "U_Combining_Right_Tack_Below", e[e.U_Combining_Left_Angle_Above = 794] = "U_Combining_Left_Angle_Above", e[e.U_Combining_Horn = 795] = "U_Combining_Horn", e[e.U_Combining_Left_Half_Ring_Below = 796] = "U_Combining_Left_Half_Ring_Below", e[e.U_Combining_Up_Tack_Below = 797] = "U_Combining_Up_Tack_Below", e[e.U_Combining_Down_Tack_Below = 798] = "U_Combining_Down_Tack_Below", e[e.U_Combining_Plus_Sign_Below = 799] = "U_Combining_Plus_Sign_Below", e[e.U_Combining_Minus_Sign_Below = 800] = "U_Combining_Minus_Sign_Below", e[e.U_Combining_Palatalized_Hook_Below = 801] = "U_Combining_Palatalized_Hook_Below", e[e.U_Combining_Retroflex_Hook_Below = 802] = "U_Combining_Retroflex_Hook_Below", e[e.U_Combining_Dot_Below = 803] = "U_Combining_Dot_Below", e[e.U_Combining_Diaeresis_Below = 804] = "U_Combining_Diaeresis_Below", e[e.U_Combining_Ring_Below = 805] = "U_Combining_Ring_Below", e[e.U_Combining_Comma_Below = 806] = "U_Combining_Comma_Below", e[e.U_Combining_Cedilla = 807] = "U_Combining_Cedilla", e[e.U_Combining_Ogonek = 808] = "U_Combining_Ogonek", e[e.U_Combining_Vertical_Line_Below = 809] = "U_Combining_Vertical_Line_Below", e[e.U_Combining_Bridge_Below = 810] = "U_Combining_Bridge_Below", e[e.U_Combining_Inverted_Double_Arch_Below = 811] = "U_Combining_Inverted_Double_Arch_Below", e[e.U_Combining_Caron_Below = 812] = "U_Combining_Caron_Below", e[e.U_Combining_Circumflex_Accent_Below = 813] = "U_Combining_Circumflex_Accent_Below", e[e.U_Combining_Breve_Below = 814] = "U_Combining_Breve_Below", e[e.U_Combining_Inverted_Breve_Below = 815] = "U_Combining_Inverted_Breve_Below", e[e.U_Combining_Tilde_Below = 816] = "U_Combining_Tilde_Below", e[e.U_Combining_Macron_Below = 817] = "U_Combining_Macron_Below", e[e.U_Combining_Low_Line = 818] = "U_Combining_Low_Line", e[e.U_Combining_Double_Low_Line = 819] = "U_Combining_Double_Low_Line", e[e.U_Combining_Tilde_Overlay = 820] = "U_Combining_Tilde_Overlay", e[e.U_Combining_Short_Stroke_Overlay = 821] = "U_Combining_Short_Stroke_Overlay", e[e.U_Combining_Long_Stroke_Overlay = 822] = "U_Combining_Long_Stroke_Overlay", e[e.U_Combining_Short_Solidus_Overlay = 823] = "U_Combining_Short_Solidus_Overlay", e[e.U_Combining_Long_Solidus_Overlay = 824] = "U_Combining_Long_Solidus_Overlay", e[e.U_Combining_Right_Half_Ring_Below = 825] = "U_Combining_Right_Half_Ring_Below", e[e.U_Combining_Inverted_Bridge_Below = 826] = "U_Combining_Inverted_Bridge_Below", e[e.U_Combining_Square_Below = 827] = "U_Combining_Square_Below", e[e.U_Combining_Seagull_Below = 828] = "U_Combining_Seagull_Below", e[e.U_Combining_X_Above = 829] = "U_Combining_X_Above", e[e.U_Combining_Vertical_Tilde = 830] = "U_Combining_Vertical_Tilde", e[e.U_Combining_Double_Overline = 831] = "U_Combining_Double_Overline", e[e.U_Combining_Grave_Tone_Mark = 832] = "U_Combining_Grave_Tone_Mark", e[e.U_Combining_Acute_Tone_Mark = 833] = "U_Combining_Acute_Tone_Mark", e[e.U_Combining_Greek_Perispomeni = 834] = "U_Combining_Greek_Perispomeni", e[e.U_Combining_Greek_Koronis = 835] = "U_Combining_Greek_Koronis", e[e.U_Combining_Greek_Dialytika_Tonos = 836] = "U_Combining_Greek_Dialytika_Tonos", e[e.U_Combining_Greek_Ypogegrammeni = 837] = "U_Combining_Greek_Ypogegrammeni", e[e.U_Combining_Bridge_Above = 838] = "U_Combining_Bridge_Above", e[e.U_Combining_Equals_Sign_Below = 839] = "U_Combining_Equals_Sign_Below", e[e.U_Combining_Double_Vertical_Line_Below = 840] = "U_Combining_Double_Vertical_Line_Below", e[e.U_Combining_Left_Angle_Below = 841] = "U_Combining_Left_Angle_Below", e[e.U_Combining_Not_Tilde_Above = 842] = "U_Combining_Not_Tilde_Above", e[e.U_Combining_Homothetic_Above = 843] = "U_Combining_Homothetic_Above", e[e.U_Combining_Almost_Equal_To_Above = 844] = "U_Combining_Almost_Equal_To_Above", e[e.U_Combining_Left_Right_Arrow_Below = 845] = "U_Combining_Left_Right_Arrow_Below", e[e.U_Combining_Upwards_Arrow_Below = 846] = "U_Combining_Upwards_Arrow_Below", e[e.U_Combining_Grapheme_Joiner = 847] = "U_Combining_Grapheme_Joiner", e[e.U_Combining_Right_Arrowhead_Above = 848] = "U_Combining_Right_Arrowhead_Above", e[e.U_Combining_Left_Half_Ring_Above = 849] = "U_Combining_Left_Half_Ring_Above", e[e.U_Combining_Fermata = 850] = "U_Combining_Fermata", e[e.U_Combining_X_Below = 851] = "U_Combining_X_Below", e[e.U_Combining_Left_Arrowhead_Below = 852] = "U_Combining_Left_Arrowhead_Below", e[e.U_Combining_Right_Arrowhead_Below = 853] = "U_Combining_Right_Arrowhead_Below", e[e.U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below = 854] = "U_Combining_Right_Arrowhead_And_Up_Arrowhead_Below", e[e.U_Combining_Right_Half_Ring_Above = 855] = "U_Combining_Right_Half_Ring_Above", e[e.U_Combining_Dot_Above_Right = 856] = "U_Combining_Dot_Above_Right", e[e.U_Combining_Asterisk_Below = 857] = "U_Combining_Asterisk_Below", e[e.U_Combining_Double_Ring_Below = 858] = "U_Combining_Double_Ring_Below", e[e.U_Combining_Zigzag_Above = 859] = "U_Combining_Zigzag_Above", e[e.U_Combining_Double_Breve_Below = 860] = "U_Combining_Double_Breve_Below", e[e.U_Combining_Double_Breve = 861] = "U_Combining_Double_Breve", e[e.U_Combining_Double_Macron = 862] = "U_Combining_Double_Macron", e[e.U_Combining_Double_Macron_Below = 863] = "U_Combining_Double_Macron_Below", e[e.U_Combining_Double_Tilde = 864] = "U_Combining_Double_Tilde", e[e.U_Combining_Double_Inverted_Breve = 865] = "U_Combining_Double_Inverted_Breve", e[e.U_Combining_Double_Rightwards_Arrow_Below = 866] = "U_Combining_Double_Rightwards_Arrow_Below", e[e.U_Combining_Latin_Small_Letter_A = 867] = "U_Combining_Latin_Small_Letter_A", e[e.U_Combining_Latin_Small_Letter_E = 868] = "U_Combining_Latin_Small_Letter_E", e[e.U_Combining_Latin_Small_Letter_I = 869] = "U_Combining_Latin_Small_Letter_I", e[e.U_Combining_Latin_Small_Letter_O = 870] = "U_Combining_Latin_Small_Letter_O", e[e.U_Combining_Latin_Small_Letter_U = 871] = "U_Combining_Latin_Small_Letter_U", e[e.U_Combining_Latin_Small_Letter_C = 872] = "U_Combining_Latin_Small_Letter_C", e[e.U_Combining_Latin_Small_Letter_D = 873] = "U_Combining_Latin_Small_Letter_D", e[e.U_Combining_Latin_Small_Letter_H = 874] = "U_Combining_Latin_Small_Letter_H", e[e.U_Combining_Latin_Small_Letter_M = 875] = "U_Combining_Latin_Small_Letter_M", e[e.U_Combining_Latin_Small_Letter_R = 876] = "U_Combining_Latin_Small_Letter_R", e[e.U_Combining_Latin_Small_Letter_T = 877] = "U_Combining_Latin_Small_Letter_T", e[e.U_Combining_Latin_Small_Letter_V = 878] = "U_Combining_Latin_Small_Letter_V", e[e.U_Combining_Latin_Small_Letter_X = 879] = "U_Combining_Latin_Small_Letter_X", e[e.LINE_SEPARATOR = 8232] = "LINE_SEPARATOR", e[e.PARAGRAPH_SEPARATOR = 8233] = "PARAGRAPH_SEPARATOR", e[e.NEXT_LINE = 133] = "NEXT_LINE", e[e.U_CIRCUMFLEX = 94] = "U_CIRCUMFLEX", e[e.U_GRAVE_ACCENT = 96] = "U_GRAVE_ACCENT", e[e.U_DIAERESIS = 168] = "U_DIAERESIS", e[e.U_MACRON = 175] = "U_MACRON", e[e.U_ACUTE_ACCENT = 180] = "U_ACUTE_ACCENT", e[e.U_CEDILLA = 184] = "U_CEDILLA", e[e.U_MODIFIER_LETTER_LEFT_ARROWHEAD = 706] = "U_MODIFIER_LETTER_LEFT_ARROWHEAD", e[e.U_MODIFIER_LETTER_RIGHT_ARROWHEAD = 707] = "U_MODIFIER_LETTER_RIGHT_ARROWHEAD", e[e.U_MODIFIER_LETTER_UP_ARROWHEAD = 708] = "U_MODIFIER_LETTER_UP_ARROWHEAD", e[e.U_MODIFIER_LETTER_DOWN_ARROWHEAD = 709] = "U_MODIFIER_LETTER_DOWN_ARROWHEAD", e[e.U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING = 722] = "U_MODIFIER_LETTER_CENTRED_RIGHT_HALF_RING", e[e.U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING = 723] = "U_MODIFIER_LETTER_CENTRED_LEFT_HALF_RING", e[e.U_MODIFIER_LETTER_UP_TACK = 724] = "U_MODIFIER_LETTER_UP_TACK", e[e.U_MODIFIER_LETTER_DOWN_TACK = 725] = "U_MODIFIER_LETTER_DOWN_TACK", e[e.U_MODIFIER_LETTER_PLUS_SIGN = 726] = "U_MODIFIER_LETTER_PLUS_SIGN", e[e.U_MODIFIER_LETTER_MINUS_SIGN = 727] = "U_MODIFIER_LETTER_MINUS_SIGN", e[e.U_BREVE = 728] = "U_BREVE", e[e.U_DOT_ABOVE = 729] = "U_DOT_ABOVE", e[e.U_RING_ABOVE = 730] = "U_RING_ABOVE", e[e.U_OGONEK = 731] = "U_OGONEK", e[e.U_SMALL_TILDE = 732] = "U_SMALL_TILDE", e[e.U_DOUBLE_ACUTE_ACCENT = 733] = "U_DOUBLE_ACUTE_ACCENT", e[e.U_MODIFIER_LETTER_RHOTIC_HOOK = 734] = "U_MODIFIER_LETTER_RHOTIC_HOOK", e[e.U_MODIFIER_LETTER_CROSS_ACCENT = 735] = "U_MODIFIER_LETTER_CROSS_ACCENT", e[e.U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR = 741] = "U_MODIFIER_LETTER_EXTRA_HIGH_TONE_BAR", e[e.U_MODIFIER_LETTER_HIGH_TONE_BAR = 742] = "U_MODIFIER_LETTER_HIGH_TONE_BAR", e[e.U_MODIFIER_LETTER_MID_TONE_BAR = 743] = "U_MODIFIER_LETTER_MID_TONE_BAR", e[e.U_MODIFIER_LETTER_LOW_TONE_BAR = 744] = "U_MODIFIER_LETTER_LOW_TONE_BAR", e[e.U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR = 745] = "U_MODIFIER_LETTER_EXTRA_LOW_TONE_BAR", e[e.U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK = 746] = "U_MODIFIER_LETTER_YIN_DEPARTING_TONE_MARK", e[e.U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK = 747] = "U_MODIFIER_LETTER_YANG_DEPARTING_TONE_MARK", e[e.U_MODIFIER_LETTER_UNASPIRATED = 749] = "U_MODIFIER_LETTER_UNASPIRATED", e[e.U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD = 751] = "U_MODIFIER_LETTER_LOW_DOWN_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_UP_ARROWHEAD = 752] = "U_MODIFIER_LETTER_LOW_UP_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD = 753] = "U_MODIFIER_LETTER_LOW_LEFT_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD = 754] = "U_MODIFIER_LETTER_LOW_RIGHT_ARROWHEAD", e[e.U_MODIFIER_LETTER_LOW_RING = 755] = "U_MODIFIER_LETTER_LOW_RING", e[e.U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT = 756] = "U_MODIFIER_LETTER_MIDDLE_GRAVE_ACCENT", e[e.U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT = 757] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_GRAVE_ACCENT", e[e.U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT = 758] = "U_MODIFIER_LETTER_MIDDLE_DOUBLE_ACUTE_ACCENT", e[e.U_MODIFIER_LETTER_LOW_TILDE = 759] = "U_MODIFIER_LETTER_LOW_TILDE", e[e.U_MODIFIER_LETTER_RAISED_COLON = 760] = "U_MODIFIER_LETTER_RAISED_COLON", e[e.U_MODIFIER_LETTER_BEGIN_HIGH_TONE = 761] = "U_MODIFIER_LETTER_BEGIN_HIGH_TONE", e[e.U_MODIFIER_LETTER_END_HIGH_TONE = 762] = "U_MODIFIER_LETTER_END_HIGH_TONE", e[e.U_MODIFIER_LETTER_BEGIN_LOW_TONE = 763] = "U_MODIFIER_LETTER_BEGIN_LOW_TONE", e[e.U_MODIFIER_LETTER_END_LOW_TONE = 764] = "U_MODIFIER_LETTER_END_LOW_TONE", e[e.U_MODIFIER_LETTER_SHELF = 765] = "U_MODIFIER_LETTER_SHELF", e[e.U_MODIFIER_LETTER_OPEN_SHELF = 766] = "U_MODIFIER_LETTER_OPEN_SHELF", e[e.U_MODIFIER_LETTER_LOW_LEFT_ARROW = 767] = "U_MODIFIER_LETTER_LOW_LEFT_ARROW", e[e.U_GREEK_LOWER_NUMERAL_SIGN = 885] = "U_GREEK_LOWER_NUMERAL_SIGN", e[e.U_GREEK_TONOS = 900] = "U_GREEK_TONOS", e[e.U_GREEK_DIALYTIKA_TONOS = 901] = "U_GREEK_DIALYTIKA_TONOS", e[e.U_GREEK_KORONIS = 8125] = "U_GREEK_KORONIS", e[e.U_GREEK_PSILI = 8127] = "U_GREEK_PSILI", e[e.U_GREEK_PERISPOMENI = 8128] = "U_GREEK_PERISPOMENI", e[e.U_GREEK_DIALYTIKA_AND_PERISPOMENI = 8129] = "U_GREEK_DIALYTIKA_AND_PERISPOMENI", e[e.U_GREEK_PSILI_AND_VARIA = 8141] = "U_GREEK_PSILI_AND_VARIA", e[e.U_GREEK_PSILI_AND_OXIA = 8142] = "U_GREEK_PSILI_AND_OXIA", e[e.U_GREEK_PSILI_AND_PERISPOMENI = 8143] = "U_GREEK_PSILI_AND_PERISPOMENI", e[e.U_GREEK_DASIA_AND_VARIA = 8157] = "U_GREEK_DASIA_AND_VARIA", e[e.U_GREEK_DASIA_AND_OXIA = 8158] = "U_GREEK_DASIA_AND_OXIA", e[e.U_GREEK_DASIA_AND_PERISPOMENI = 8159] = "U_GREEK_DASIA_AND_PERISPOMENI", e[e.U_GREEK_DIALYTIKA_AND_VARIA = 8173] = "U_GREEK_DIALYTIKA_AND_VARIA", e[e.U_GREEK_DIALYTIKA_AND_OXIA = 8174] = "U_GREEK_DIALYTIKA_AND_OXIA", e[e.U_GREEK_VARIA = 8175] = "U_GREEK_VARIA", e[e.U_GREEK_OXIA = 8189] = "U_GREEK_OXIA", e[e.U_GREEK_DASIA = 8190] = "U_GREEK_DASIA", e[e.U_IDEOGRAPHIC_FULL_STOP = 12290] = "U_IDEOGRAPHIC_FULL_STOP", e[e.U_LEFT_CORNER_BRACKET = 12300] = "U_LEFT_CORNER_BRACKET", e[e.U_RIGHT_CORNER_BRACKET = 12301] = "U_RIGHT_CORNER_BRACKET", e[e.U_LEFT_BLACK_LENTICULAR_BRACKET = 12304] = "U_LEFT_BLACK_LENTICULAR_BRACKET", e[e.U_RIGHT_BLACK_LENTICULAR_BRACKET = 12305] = "U_RIGHT_BLACK_LENTICULAR_BRACKET", e[e.U_OVERLINE = 8254] = "U_OVERLINE", e[e.UTF8_BOM = 65279] = "UTF8_BOM", e[e.U_FULLWIDTH_SEMICOLON = 65307] = "U_FULLWIDTH_SEMICOLON", e[e.U_FULLWIDTH_COMMA = 65292] = "U_FULLWIDTH_COMMA";
						}(i || (t.CharCode = i = {}));
					},
					9087: (e, t) => {
						var i;
						Object.defineProperty(t, "__esModule", { value: !0 }), t.SetWithKey = void 0, t.groupBy = function(e, t) {
							const i = Object.create(null);
							for (const s of e) {
								const e = t(s);
								let r = i[e];
								r || (r = i[e] = []), r.push(s);
							}
							return i;
						}, t.diffSets = function(e, t) {
							const i = [], s = [];
							for (const s of e) t.has(s) || i.push(s);
							for (const i of t) e.has(i) || s.push(i);
							return {
								removed: i,
								added: s
							};
						}, t.diffMaps = function(e, t) {
							const i = [], s = [];
							for (const [s, r] of e) t.has(s) || i.push(r);
							for (const [i, r] of t) e.has(i) || s.push(r);
							return {
								removed: i,
								added: s
							};
						}, t.intersection = function(e, t) {
							const i = /* @__PURE__ */ new Set();
							for (const s of t) e.has(s) && i.add(s);
							return i;
						};
						class s {
							static {
								i = Symbol.toStringTag;
							}
							constructor(e, t) {
								this.toKey = t, this._map = /* @__PURE__ */ new Map(), this[i] = "SetWithKey";
								for (const t of e) this.add(t);
							}
							get size() {
								return this._map.size;
							}
							add(e) {
								const t = this.toKey(e);
								return this._map.set(t, e), this;
							}
							delete(e) {
								return this._map.delete(this.toKey(e));
							}
							has(e) {
								return this._map.has(this.toKey(e));
							}
							*entries() {
								for (const e of this._map.values()) yield [e, e];
							}
							keys() {
								return this.values();
							}
							*values() {
								for (const e of this._map.values()) yield e;
							}
							clear() {
								this._map.clear();
							}
							forEach(e, t) {
								this._map.forEach(((i) => e.call(t, i, i, this)));
							}
							[Symbol.iterator]() {
								return this.values();
							}
						}
						t.SetWithKey = s;
					},
					4838: (e, t) => {
						function i(e) {
							return (t, i, s) => {
								let r = null, n = null;
								if ("function" == typeof s.value ? (r = "value", n = s.value) : "function" == typeof s.get && (r = "get", n = s.get), !n) throw new Error("not supported");
								s[r] = e(n, i);
							};
						}
						Object.defineProperty(t, "__esModule", { value: !0 }), t.memoize = function(e, t, i) {
							let s = null, r = null;
							if ("function" == typeof i.value ? (s = "value", r = i.value, 0 !== r.length && console.warn("Memoize should only be used in functions with zero parameters")) : "function" == typeof i.get && (s = "get", r = i.get), !r) throw new Error("not supported");
							const n = `$memoize$${t}`;
							i[s] = function(...e) {
								return this.hasOwnProperty(n) || Object.defineProperty(this, n, {
									configurable: !1,
									enumerable: !1,
									writable: !1,
									value: r.apply(this, e)
								}), this[n];
							};
						}, t.debounce = function(e, t, s) {
							return i(((i, r) => {
								const n = `$debounce$${r}`, o = `$debounce$result$${r}`;
								return function(...r) {
									this[o] || (this[o] = s ? s() : void 0), clearTimeout(this[n]), t && (this[o] = t(this[o], ...r), r = [this[o]]), this[n] = setTimeout((() => {
										i.apply(this, r), this[o] = s ? s() : void 0;
									}), e);
								};
							}));
						}, t.throttle = function(e, t, s) {
							return i(((i, r) => {
								const n = `$throttle$timer$${r}`, o = `$throttle$result$${r}`, a = `$throttle$lastRun$${r}`, l = `$throttle$pending$${r}`;
								return function(...r) {
									if (this[o] || (this[o] = s ? s() : void 0), null !== this[a] && void 0 !== this[a] || (this[a] = -Number.MAX_VALUE), t && (this[o] = t(this[o], ...r)), this[l]) return;
									const h = this[a] + e;
									h <= Date.now() ? (this[a] = Date.now(), i.apply(this, [this[o]]), this[o] = s ? s() : void 0) : (this[l] = !0, this[n] = setTimeout((() => {
										this[l] = !1, this[a] = Date.now(), i.apply(this, [this[o]]), this[o] = s ? s() : void 0;
									}), h - Date.now()));
								};
							}));
						};
					},
					9807: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.BugIndicatingError = t.ErrorNoTelemetry = t.ExpectedError = t.NotSupportedError = t.NotImplementedError = t.ReadonlyError = t.CancellationError = t.errorHandler = t.ErrorHandler = void 0, t.setUnexpectedErrorHandler = function(e) {
							t.errorHandler.setUnexpectedErrorHandler(e);
						}, t.isSigPipeError = function(e) {
							if (!e || "object" != typeof e) return !1;
							const t = e;
							return "EPIPE" === t.code && "WRITE" === t.syscall?.toUpperCase();
						}, t.onUnexpectedError = function(e) {
							r(e) || t.errorHandler.onUnexpectedError(e);
						}, t.onUnexpectedExternalError = function(e) {
							r(e) || t.errorHandler.onUnexpectedExternalError(e);
						}, t.transformErrorForSerialization = function(e) {
							if (e instanceof Error) {
								const { name: t, message: i } = e;
								return {
									$isError: !0,
									name: t,
									message: i,
									stack: e.stacktrace || e.stack,
									noTelemetry: c.isErrorNoTelemetry(e)
								};
							}
							return e;
						}, t.transformErrorFromSerialization = function(e) {
							let t;
							return e.noTelemetry ? t = new c() : (t = /* @__PURE__ */ new Error(), t.name = e.name), t.message = e.message, t.stack = e.stack, t;
						}, t.isCancellationError = r, t.canceled = function() {
							const e = new Error(s);
							return e.name = e.message, e;
						}, t.illegalArgument = function(e) {
							return e ? /* @__PURE__ */ new Error(`Illegal argument: ${e}`) : /* @__PURE__ */ new Error("Illegal argument");
						}, t.illegalState = function(e) {
							return e ? /* @__PURE__ */ new Error(`Illegal state: ${e}`) : /* @__PURE__ */ new Error("Illegal state");
						}, t.getErrorMessage = function(e) {
							return e ? e.message ? e.message : e.stack ? e.stack.split("\n")[0] : String(e) : "Error";
						};
						class i {
							constructor() {
								this.listeners = [], this.unexpectedErrorHandler = function(e) {
									setTimeout((() => {
										if (e.stack) {
											if (c.isErrorNoTelemetry(e)) throw new c(e.message + "\n\n" + e.stack);
											throw new Error(e.message + "\n\n" + e.stack);
										}
										throw e;
									}), 0);
								};
							}
							addListener(e) {
								return this.listeners.push(e), () => {
									this._removeListener(e);
								};
							}
							emit(e) {
								this.listeners.forEach(((t) => {
									t(e);
								}));
							}
							_removeListener(e) {
								this.listeners.splice(this.listeners.indexOf(e), 1);
							}
							setUnexpectedErrorHandler(e) {
								this.unexpectedErrorHandler = e;
							}
							getUnexpectedErrorHandler() {
								return this.unexpectedErrorHandler;
							}
							onUnexpectedError(e) {
								this.unexpectedErrorHandler(e), this.emit(e);
							}
							onUnexpectedExternalError(e) {
								this.unexpectedErrorHandler(e);
							}
						}
						t.ErrorHandler = i, t.errorHandler = new i();
						const s = "Canceled";
						function r(e) {
							return e instanceof n || e instanceof Error && e.name === s && e.message === s;
						}
						class n extends Error {
							constructor() {
								super(s), this.name = this.message;
							}
						}
						t.CancellationError = n;
						class o extends TypeError {
							constructor(e) {
								super(e ? `${e} is read-only and cannot be changed` : "Cannot change read-only property");
							}
						}
						t.ReadonlyError = o;
						class a extends Error {
							constructor(e) {
								super("NotImplemented"), e && (this.message = e);
							}
						}
						t.NotImplementedError = a;
						class l extends Error {
							constructor(e) {
								super("NotSupported"), e && (this.message = e);
							}
						}
						t.NotSupportedError = l;
						class h extends Error {
							constructor() {
								super(...arguments), this.isExpected = !0;
							}
						}
						t.ExpectedError = h;
						class c extends Error {
							constructor(e) {
								super(e), this.name = "CodeExpectedError";
							}
							static fromError(e) {
								if (e instanceof c) return e;
								const t = new c();
								return t.message = e.message, t.stack = e.stack, t;
							}
							static isErrorNoTelemetry(e) {
								return "CodeExpectedError" === e.name;
							}
						}
						t.ErrorNoTelemetry = c;
						class d extends Error {
							constructor(e) {
								super(e || "An unexpected bug occurred."), Object.setPrototypeOf(this, d.prototype);
							}
						}
						t.BugIndicatingError = d;
					},
					802: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.ValueWithChangeEvent = t.Relay = t.EventBufferer = t.DynamicListEventMultiplexer = t.EventMultiplexer = t.MicrotaskEmitter = t.DebounceEmitter = t.PauseableEmitter = t.AsyncEmitter = t.createEventDeliveryQueue = t.Emitter = t.ListenerRefusalError = t.ListenerLeakError = t.EventProfiling = t.Event = void 0, t.setGlobalLeakWarningThreshold = function(e) {
							const t = c;
							return c = e, { dispose() {
								c = t;
							} };
						};
						const s = i(9807), r = i(8841), n = i(7150), o = i(6317), a = i(9725);
						var l;
						(function(e) {
							function t(e) {
								return (t, i = null, s) => {
									let r, n = !1;
									return r = e(((e) => {
										if (!n) return r ? r.dispose() : n = !0, t.call(i, e);
									}), null, s), n && r.dispose(), r;
								};
							}
							function i(e, t, i) {
								return r(((i, s = null, r) => e(((e) => i.call(s, t(e))), null, r)), i);
							}
							function s(e, t, i) {
								return r(((i, s = null, r) => e(((e) => t(e) && i.call(s, e)), null, r)), i);
							}
							function r(e, t) {
								let i;
								const s = new m({
									onWillAddFirstListener() {
										i = e(s.fire, s);
									},
									onDidRemoveLastListener() {
										i?.dispose();
									}
								});
								return t?.add(s), s.event;
							}
							function o(e, t, i = 100, s = !1, r = !1, n, o) {
								let a, l, h, c, d = 0;
								const u = new m({
									leakWarningThreshold: n,
									onWillAddFirstListener() {
										a = e(((e) => {
											d++, l = t(l, e), s && !h && (u.fire(l), l = void 0), c = () => {
												const e = l;
												l = void 0, h = void 0, (!s || d > 1) && u.fire(e), d = 0;
											}, "number" == typeof i ? (clearTimeout(h), h = setTimeout(c, i)) : void 0 === h && (h = 0, queueMicrotask(c));
										}));
									},
									onWillRemoveListener() {
										r && d > 0 && c?.();
									},
									onDidRemoveLastListener() {
										c = void 0, a.dispose();
									}
								});
								return o?.add(u), u.event;
							}
							e.None = () => n.Disposable.None, e.defer = function(e, t) {
								return o(e, (() => {}), 0, void 0, !0, void 0, t);
							}, e.once = t, e.map = i, e.forEach = function(e, t, i) {
								return r(((i, s = null, r) => e(((e) => {
									t(e), i.call(s, e);
								}), null, r)), i);
							}, e.filter = s, e.signal = function(e) {
								return e;
							}, e.any = function(...e) {
								return (t, i = null, s) => {
									return r = (0, n.combinedDisposable)(...e.map(((e) => e(((e) => t.call(i, e)))))), (o = s) instanceof Array ? o.push(r) : o && o.add(r), r;
									var r, o;
								};
							}, e.reduce = function(e, t, s, r) {
								let n = s;
								return i(e, ((e) => (n = t(n, e), n)), r);
							}, e.debounce = o, e.accumulate = function(t, i = 0, s) {
								return e.debounce(t, ((e, t) => e ? (e.push(t), e) : [t]), i, void 0, !0, void 0, s);
							}, e.latch = function(e, t = (e, t) => e === t, i) {
								let r, n = !0;
								return s(e, ((e) => {
									const i = n || !t(e, r);
									return n = !1, r = e, i;
								}), i);
							}, e.split = function(t, i, s) {
								return [e.filter(t, i, s), e.filter(t, ((e) => !i(e)), s)];
							}, e.buffer = function(e, t = !1, i = [], s) {
								let r = i.slice(), n = e(((e) => {
									r ? r.push(e) : a.fire(e);
								}));
								s && s.add(n);
								const o = () => {
									r?.forEach(((e) => a.fire(e))), r = null;
								}, a = new m({
									onWillAddFirstListener() {
										n || (n = e(((e) => a.fire(e))), s && s.add(n));
									},
									onDidAddFirstListener() {
										r && (t ? setTimeout(o) : o());
									},
									onDidRemoveLastListener() {
										n && n.dispose(), n = null;
									}
								});
								return s && s.add(a), a.event;
							}, e.chain = function(e, t) {
								return (i, s, r) => {
									const n = t(new l());
									return e((function(e) {
										const t = n.evaluate(e);
										t !== a && i.call(s, t);
									}), void 0, r);
								};
							};
							const a = Symbol("HaltChainable");
							class l {
								constructor() {
									this.steps = [];
								}
								map(e) {
									return this.steps.push(e), this;
								}
								forEach(e) {
									return this.steps.push(((t) => (e(t), t))), this;
								}
								filter(e) {
									return this.steps.push(((t) => e(t) ? t : a)), this;
								}
								reduce(e, t) {
									let i = t;
									return this.steps.push(((t) => (i = e(i, t), i))), this;
								}
								latch(e = (e, t) => e === t) {
									let t, i = !0;
									return this.steps.push(((s) => {
										const r = i || !e(s, t);
										return i = !1, t = s, r ? s : a;
									})), this;
								}
								evaluate(e) {
									for (const t of this.steps) if ((e = t(e)) === a) break;
									return e;
								}
							}
							e.fromNodeEventEmitter = function(e, t, i = (e) => e) {
								const s = (...e) => r.fire(i(...e)), r = new m({
									onWillAddFirstListener: () => e.on(t, s),
									onDidRemoveLastListener: () => e.removeListener(t, s)
								});
								return r.event;
							}, e.fromDOMEventEmitter = function(e, t, i = (e) => e) {
								const s = (...e) => r.fire(i(...e)), r = new m({
									onWillAddFirstListener: () => e.addEventListener(t, s),
									onDidRemoveLastListener: () => e.removeEventListener(t, s)
								});
								return r.event;
							}, e.toPromise = function(e) {
								return new Promise(((i) => t(e)(i)));
							}, e.fromPromise = function(e) {
								const t = new m();
								return e.then(((e) => {
									t.fire(e);
								}), (() => {
									t.fire(void 0);
								})).finally((() => {
									t.dispose();
								})), t.event;
							}, e.forward = function(e, t) {
								return e(((e) => t.fire(e)));
							}, e.runAndSubscribe = function(e, t, i) {
								return t(i), e(((e) => t(e)));
							};
							class h {
								constructor(e, t) {
									this._observable = e, this._counter = 0, this._hasChanged = !1;
									const i = {
										onWillAddFirstListener: () => {
											e.addObserver(this);
										},
										onDidRemoveLastListener: () => {
											e.removeObserver(this);
										}
									};
									this.emitter = new m(i), t && t.add(this.emitter);
								}
								beginUpdate(e) {
									this._counter++;
								}
								handlePossibleChange(e) {}
								handleChange(e, t) {
									this._hasChanged = !0;
								}
								endUpdate(e) {
									this._counter--, 0 === this._counter && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
								}
							}
							e.fromObservable = function(e, t) {
								return new h(e, t).emitter.event;
							}, e.fromObservableLight = function(e) {
								return (t, i, s) => {
									let r = 0, o = !1;
									const a = {
										beginUpdate() {
											r++;
										},
										endUpdate() {
											r--, 0 === r && (e.reportChanges(), o && (o = !1, t.call(i)));
										},
										handlePossibleChange() {},
										handleChange() {
											o = !0;
										}
									};
									e.addObserver(a), e.reportChanges();
									const l = { dispose() {
										e.removeObserver(a);
									} };
									return s instanceof n.DisposableStore ? s.add(l) : Array.isArray(s) && s.push(l), l;
								};
							};
						})(l || (t.Event = l = {}));
						class h {
							static {
								this.all = /* @__PURE__ */ new Set();
							}
							static {
								this._idPool = 0;
							}
							constructor(e) {
								this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${e}_${h._idPool++}`, h.all.add(this);
							}
							start(e) {
								this._stopWatch = new a.StopWatch(), this.listenerCount = e;
							}
							stop() {
								if (this._stopWatch) {
									const e = this._stopWatch.elapsed();
									this.durations.push(e), this.elapsedOverall += e, this.invocationCount += 1, this._stopWatch = void 0;
								}
							}
						}
						t.EventProfiling = h;
						let c = -1;
						class d {
							static {
								this._idPool = 1;
							}
							constructor(e, t, i = (d._idPool++).toString(16).padStart(3, "0")) {
								this._errorHandler = e, this.threshold = t, this.name = i, this._warnCountdown = 0;
							}
							dispose() {
								this._stacks?.clear();
							}
							check(e, t) {
								const i = this.threshold;
								if (i <= 0 || t < i) return;
								this._stacks || (this._stacks = /* @__PURE__ */ new Map());
								const s = this._stacks.get(e.value) || 0;
								if (this._stacks.set(e.value, s + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
									this._warnCountdown = .5 * i;
									const [e, s] = this.getMostFrequentStack(), r = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${s}):`;
									console.warn(r), console.warn(e);
									const n = new _(r, e);
									this._errorHandler(n);
								}
								return () => {
									const t = this._stacks.get(e.value) || 0;
									this._stacks.set(e.value, t - 1);
								};
							}
							getMostFrequentStack() {
								if (!this._stacks) return;
								let e, t = 0;
								for (const [i, s] of this._stacks) (!e || t < s) && (e = [i, s], t = s);
								return e;
							}
						}
						class u {
							static create() {
								return new u((/* @__PURE__ */ new Error()).stack ?? "");
							}
							constructor(e) {
								this.value = e;
							}
							print() {
								console.warn(this.value.split("\n").slice(2).join("\n"));
							}
						}
						class _ extends Error {
							constructor(e, t) {
								super(e), this.name = "ListenerLeakError", this.stack = t;
							}
						}
						t.ListenerLeakError = _;
						class f extends Error {
							constructor(e, t) {
								super(e), this.name = "ListenerRefusalError", this.stack = t;
							}
						}
						t.ListenerRefusalError = f;
						let p = 0;
						class g {
							constructor(e) {
								this.value = e, this.id = p++;
							}
						}
						class m {
							constructor(e) {
								this._size = 0, this._options = e, this._leakageMon = c > 0 || this._options?.leakWarningThreshold ? new d(e?.onListenerError ?? s.onUnexpectedError, this._options?.leakWarningThreshold ?? c) : void 0, this._perfMon = this._options?._profName ? new h(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
							}
							dispose() {
								this._disposed || (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners && (this._listeners = void 0, this._size = 0), this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose());
							}
							get event() {
								return this._event ??= (e, t, i) => {
									if (this._leakageMon && this._size > this._leakageMon.threshold ** 2) {
										const e = `[${this._leakageMon.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${this._leakageMon.threshold})`;
										console.warn(e);
										const t = this._leakageMon.getMostFrequentStack() ?? ["UNKNOWN stack", -1], i = new f(`${e}. HINT: Stack shows most frequent listener (${t[1]}-times)`, t[0]);
										return (this._options?.onListenerError || s.onUnexpectedError)(i), n.Disposable.None;
									}
									if (this._disposed) return n.Disposable.None;
									t && (e = e.bind(t));
									const r = new g(e);
									let o;
									this._leakageMon && this._size >= Math.ceil(.2 * this._leakageMon.threshold) && (r.stack = u.create(), o = this._leakageMon.check(r.stack, this._size + 1)), this._listeners ? this._listeners instanceof g ? (this._deliveryQueue ??= new v(), this._listeners = [this._listeners, r]) : this._listeners.push(r) : (this._options?.onWillAddFirstListener?.(this), this._listeners = r, this._options?.onDidAddFirstListener?.(this)), this._size++;
									const a = (0, n.toDisposable)((() => {
										o?.(), this._removeListener(r);
									}));
									return i instanceof n.DisposableStore ? i.add(a) : Array.isArray(i) && i.push(a), a;
								}, this._event;
							}
							_removeListener(e) {
								if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
								if (1 === this._size) return this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), void (this._size = 0);
								const t = this._listeners, i = t.indexOf(e);
								if (-1 === i) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), /* @__PURE__ */ new Error("Attempted to dispose unknown listener");
								this._size--, t[i] = void 0;
								const s = this._deliveryQueue.current === this;
								if (2 * this._size <= t.length) {
									let e = 0;
									for (let i = 0; i < t.length; i++) t[i] ? t[e++] = t[i] : s && (this._deliveryQueue.end--, e < this._deliveryQueue.i && this._deliveryQueue.i--);
									t.length = e;
								}
							}
							_deliver(e, t) {
								if (!e) return;
								const i = this._options?.onListenerError || s.onUnexpectedError;
								if (i) try {
									e.value(t);
								} catch (e) {
									i(e);
								}
								else e.value(t);
							}
							_deliverQueue(e) {
								const t = e.current._listeners;
								for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
								e.reset();
							}
							fire(e) {
								if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof g) this._deliver(this._listeners, e);
								else {
									const t = this._deliveryQueue;
									t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
								}
								this._perfMon?.stop();
							}
							hasListeners() {
								return this._size > 0;
							}
						}
						t.Emitter = m, t.createEventDeliveryQueue = () => new v();
						class v {
							constructor() {
								this.i = -1, this.end = 0;
							}
							enqueue(e, t, i) {
								this.i = 0, this.end = i, this.current = e, this.value = t;
							}
							reset() {
								this.i = this.end, this.current = void 0, this.value = void 0;
							}
						}
						t.AsyncEmitter = class extends m {
							async fireAsync(e, t, i) {
								if (this._listeners) for (this._asyncDeliveryQueue || (this._asyncDeliveryQueue = new o.LinkedList()), ((e, t) => {
									if (e instanceof g) t(e);
									else for (let i = 0; i < e.length; i++) {
										const s = e[i];
										s && t(s);
									}
								})(this._listeners, ((t) => this._asyncDeliveryQueue.push([t.value, e]))); this._asyncDeliveryQueue.size > 0 && !t.isCancellationRequested;) {
									const [e, r] = this._asyncDeliveryQueue.shift(), n = [], o = {
										...r,
										token: t,
										waitUntil: (t) => {
											if (Object.isFrozen(n)) throw new Error("waitUntil can NOT be called asynchronous");
											i && (t = i(t, e)), n.push(t);
										}
									};
									try {
										e(o);
									} catch (e) {
										(0, s.onUnexpectedError)(e);
										continue;
									}
									Object.freeze(n), await Promise.allSettled(n).then(((e) => {
										for (const t of e) "rejected" === t.status && (0, s.onUnexpectedError)(t.reason);
									}));
								}
							}
						};
						class S extends m {
							get isPaused() {
								return 0 !== this._isPaused;
							}
							constructor(e) {
								super(e), this._isPaused = 0, this._eventQueue = new o.LinkedList(), this._mergeFn = e?.merge;
							}
							pause() {
								this._isPaused++;
							}
							resume() {
								if (0 !== this._isPaused && 0 == --this._isPaused) if (this._mergeFn) {
									if (this._eventQueue.size > 0) {
										const e = Array.from(this._eventQueue);
										this._eventQueue.clear(), super.fire(this._mergeFn(e));
									}
								} else for (; !this._isPaused && 0 !== this._eventQueue.size;) super.fire(this._eventQueue.shift());
							}
							fire(e) {
								this._size && (0 !== this._isPaused ? this._eventQueue.push(e) : super.fire(e));
							}
						}
						t.PauseableEmitter = S, t.DebounceEmitter = class extends S {
							constructor(e) {
								super(e), this._delay = e.delay ?? 100;
							}
							fire(e) {
								this._handle || (this.pause(), this._handle = setTimeout((() => {
									this._handle = void 0, this.resume();
								}), this._delay)), super.fire(e);
							}
						}, t.MicrotaskEmitter = class extends m {
							constructor(e) {
								super(e), this._queuedEvents = [], this._mergeFn = e?.merge;
							}
							fire(e) {
								this.hasListeners() && (this._queuedEvents.push(e), 1 === this._queuedEvents.length && queueMicrotask((() => {
									this._mergeFn ? super.fire(this._mergeFn(this._queuedEvents)) : this._queuedEvents.forEach(((e) => super.fire(e))), this._queuedEvents = [];
								})));
							}
						};
						class b {
							constructor() {
								this.hasListeners = !1, this.events = [], this.emitter = new m({
									onWillAddFirstListener: () => this.onFirstListenerAdd(),
									onDidRemoveLastListener: () => this.onLastListenerRemove()
								});
							}
							get event() {
								return this.emitter.event;
							}
							add(e) {
								const t = {
									event: e,
									listener: null
								};
								return this.events.push(t), this.hasListeners && this.hook(t), (0, n.toDisposable)((0, r.createSingleCallFunction)((() => {
									this.hasListeners && this.unhook(t);
									const e = this.events.indexOf(t);
									this.events.splice(e, 1);
								})));
							}
							onFirstListenerAdd() {
								this.hasListeners = !0, this.events.forEach(((e) => this.hook(e)));
							}
							onLastListenerRemove() {
								this.hasListeners = !1, this.events.forEach(((e) => this.unhook(e)));
							}
							hook(e) {
								e.listener = e.event(((e) => this.emitter.fire(e)));
							}
							unhook(e) {
								e.listener?.dispose(), e.listener = null;
							}
							dispose() {
								this.emitter.dispose();
								for (const e of this.events) e.listener?.dispose();
								this.events = [];
							}
						}
						t.EventMultiplexer = b, t.DynamicListEventMultiplexer = class {
							constructor(e, t, i, s) {
								this._store = new n.DisposableStore();
								const r = this._store.add(new b()), o = this._store.add(new n.DisposableMap());
								function a(e) {
									o.set(e, r.add(s(e)));
								}
								for (const t of e) a(t);
								this._store.add(t(((e) => {
									a(e);
								}))), this._store.add(i(((e) => {
									o.deleteAndDispose(e);
								}))), this.event = r.event;
							}
							dispose() {
								this._store.dispose();
							}
						}, t.EventBufferer = class {
							constructor() {
								this.data = [];
							}
							wrapEvent(e, t, i) {
								return (s, r, n) => e(((e) => {
									const n = this.data[this.data.length - 1];
									if (!t) return void (n ? n.buffers.push((() => s.call(r, e))) : s.call(r, e));
									const o = n;
									o ? (o.items ??= [], o.items.push(e), 0 === o.buffers.length && n.buffers.push((() => {
										o.reducedResult ??= i ? o.items.reduce(t, i) : o.items.reduce(t), s.call(r, o.reducedResult);
									}))) : s.call(r, t(i, e));
								}), void 0, n);
							}
							bufferEvents(e) {
								const t = { buffers: new Array() };
								this.data.push(t);
								const i = e();
								return this.data.pop(), t.buffers.forEach(((e) => e())), i;
							}
						}, t.Relay = class {
							constructor() {
								this.listening = !1, this.inputEvent = l.None, this.inputEventListener = n.Disposable.None, this.emitter = new m({
									onDidAddFirstListener: () => {
										this.listening = !0, this.inputEventListener = this.inputEvent(this.emitter.fire, this.emitter);
									},
									onDidRemoveLastListener: () => {
										this.listening = !1, this.inputEventListener.dispose();
									}
								}), this.event = this.emitter.event;
							}
							set input(e) {
								this.inputEvent = e, this.listening && (this.inputEventListener.dispose(), this.inputEventListener = e(this.emitter.fire, this.emitter));
							}
							dispose() {
								this.inputEventListener.dispose(), this.emitter.dispose();
							}
						}, t.ValueWithChangeEvent = class {
							static const(e) {
								return new C(e);
							}
							constructor(e) {
								this._value = e, this._onDidChange = new m(), this.onDidChange = this._onDidChange.event;
							}
							get value() {
								return this._value;
							}
							set value(e) {
								e !== this._value && (this._value = e, this._onDidChange.fire(void 0));
							}
						};
						class C {
							constructor(e) {
								this.value = e, this.onDidChange = l.None;
							}
						}
					},
					8841: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.createSingleCallFunction = function(e, t) {
							const i = this;
							let s, r = !1;
							return function() {
								if (r) return s;
								if (r = !0, t) try {
									s = e.apply(i, arguments);
								} finally {
									t();
								}
								else s = e.apply(i, arguments);
								return s;
							};
						};
					},
					6304: function(e, t, i) {
						var s = this && this.__createBinding || (Object.create ? function(e, t, i, s) {
							void 0 === s && (s = i);
							var r = Object.getOwnPropertyDescriptor(t, i);
							r && !("get" in r ? !t.__esModule : r.writable || r.configurable) || (r = {
								enumerable: !0,
								get: function() {
									return t[i];
								}
							}), Object.defineProperty(e, s, r);
						} : function(e, t, i, s) {
							void 0 === s && (s = i), e[s] = t[i];
						}), r = this && this.__setModuleDefault || (Object.create ? function(e, t) {
							Object.defineProperty(e, "default", {
								enumerable: !0,
								value: t
							});
						} : function(e, t) {
							e.default = t;
						}), n = this && this.__importStar || function(e) {
							if (e && e.__esModule) return e;
							var t = {};
							if (null != e) for (var i in e) "default" !== i && Object.prototype.hasOwnProperty.call(e, i) && s(t, e, i);
							return r(t, e), t;
						};
						Object.defineProperty(t, "__esModule", { value: !0 }), t.StringSHA1 = t.Hasher = void 0, t.hash = function(e) {
							return a(e, 0);
						}, t.doHash = a, t.numberHash = l, t.stringHash = h, t.toHexString = _;
						const o = n(i(1316));
						function a(e, t) {
							switch (typeof e) {
								case "object": return null === e ? l(349, t) : Array.isArray(e) ? (i = e, s = l(104579, s = t), i.reduce(((e, t) => a(t, e)), s)) : function(e, t) {
									return t = l(181387, t), Object.keys(e).sort().reduce(((t, i) => (t = h(i, t), a(e[i], t))), t);
								}(e, t);
								case "string": return h(e, t);
								case "boolean": return function(e, t) {
									return l(e ? 433 : 863, t);
								}(e, t);
								case "number": return l(e, t);
								case "undefined": return l(937, t);
								default: return l(617, t);
							}
							var i, s;
						}
						function l(e, t) {
							return (t << 5) - t + e | 0;
						}
						function h(e, t) {
							t = l(149417, t);
							for (let i = 0, s = e.length; i < s; i++) t = l(e.charCodeAt(i), t);
							return t;
						}
						var c;
						function d(e, t, i = 32) {
							const s = i - t;
							return (e << t | (~((1 << s) - 1) & e) >>> s) >>> 0;
						}
						function u(e, t = 0, i = e.byteLength, s = 0) {
							for (let r = 0; r < i; r++) e[t + r] = s;
						}
						function _(e, t = 32) {
							return e instanceof ArrayBuffer ? Array.from(new Uint8Array(e)).map(((e) => e.toString(16).padStart(2, "0"))).join("") : function(e, t, i = "0") {
								for (; e.length < t;) e = i + e;
								return e;
							}((e >>> 0).toString(16), t / 4);
						}
						t.Hasher = class {
							constructor() {
								this._value = 0;
							}
							get value() {
								return this._value;
							}
							hash(e) {
								return this._value = a(e, this._value), this._value;
							}
						}, function(e) {
							e[e.BLOCK_SIZE = 64] = "BLOCK_SIZE", e[e.UNICODE_REPLACEMENT = 65533] = "UNICODE_REPLACEMENT";
						}(c || (c = {}));
						class f {
							static {
								this._bigBlock32 = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(320));
							}
							constructor() {
								this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(c.BLOCK_SIZE + 3), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
							}
							update(e) {
								const t = e.length;
								if (0 === t) return;
								const i = this._buff;
								let s, r, n = this._buffLen, a = this._leftoverHighSurrogate;
								for (0 !== a ? (s = a, r = -1, a = 0) : (s = e.charCodeAt(0), r = 0);;) {
									let l = s;
									if (o.isHighSurrogate(s)) {
										if (!(r + 1 < t)) {
											a = s;
											break;
										}
										{
											const t = e.charCodeAt(r + 1);
											o.isLowSurrogate(t) ? (r++, l = o.computeCodePoint(s, t)) : l = c.UNICODE_REPLACEMENT;
										}
									} else o.isLowSurrogate(s) && (l = c.UNICODE_REPLACEMENT);
									if (n = this._push(i, n, l), r++, !(r < t)) break;
									s = e.charCodeAt(r);
								}
								this._buffLen = n, this._leftoverHighSurrogate = a;
							}
							_push(e, t, i) {
								return i < 128 ? e[t++] = i : i < 2048 ? (e[t++] = 192 | (1984 & i) >>> 6, e[t++] = 128 | (63 & i) >>> 0) : i < 65536 ? (e[t++] = 224 | (61440 & i) >>> 12, e[t++] = 128 | (4032 & i) >>> 6, e[t++] = 128 | (63 & i) >>> 0) : (e[t++] = 240 | (1835008 & i) >>> 18, e[t++] = 128 | (258048 & i) >>> 12, e[t++] = 128 | (4032 & i) >>> 6, e[t++] = 128 | (63 & i) >>> 0), t >= c.BLOCK_SIZE && (this._step(), t -= c.BLOCK_SIZE, this._totalLen += c.BLOCK_SIZE, e[0] = e[c.BLOCK_SIZE + 0], e[1] = e[c.BLOCK_SIZE + 1], e[2] = e[c.BLOCK_SIZE + 2]), t;
							}
							digest() {
								return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, c.UNICODE_REPLACEMENT)), this._totalLen += this._buffLen, this._wrapUp()), _(this._h0) + _(this._h1) + _(this._h2) + _(this._h3) + _(this._h4);
							}
							_wrapUp() {
								this._buff[this._buffLen++] = 128, u(this._buff, this._buffLen), this._buffLen > 56 && (this._step(), u(this._buff));
								const e = 8 * this._totalLen;
								this._buffDV.setUint32(56, Math.floor(e / 4294967296), !1), this._buffDV.setUint32(60, e % 4294967296, !1), this._step();
							}
							_step() {
								const e = f._bigBlock32, t = this._buffDV;
								for (let i = 0; i < 64; i += 4) e.setUint32(i, t.getUint32(i, !1), !1);
								for (let t = 64; t < 320; t += 4) e.setUint32(t, d(e.getUint32(t - 12, !1) ^ e.getUint32(t - 32, !1) ^ e.getUint32(t - 56, !1) ^ e.getUint32(t - 64, !1), 1), !1);
								let i, s, r, n = this._h0, o = this._h1, a = this._h2, l = this._h3, h = this._h4;
								for (let t = 0; t < 80; t++) t < 20 ? (i = o & a | ~o & l, s = 1518500249) : t < 40 ? (i = o ^ a ^ l, s = 1859775393) : t < 60 ? (i = o & a | o & l | a & l, s = 2400959708) : (i = o ^ a ^ l, s = 3395469782), r = d(n, 5) + i + h + s + e.getUint32(4 * t, !1) & 4294967295, h = l, l = a, a = d(o, 30), o = n, n = r;
								this._h0 = this._h0 + n & 4294967295, this._h1 = this._h1 + o & 4294967295, this._h2 = this._h2 + a & 4294967295, this._h3 = this._h3 + l & 4294967295, this._h4 = this._h4 + h & 4294967295;
							}
						}
						t.StringSHA1 = f;
					},
					4218: (e, t) => {
						var i;
						Object.defineProperty(t, "__esModule", { value: !0 }), t.Iterable = void 0, function(e) {
							function t(e) {
								return e && "object" == typeof e && "function" == typeof e[Symbol.iterator];
							}
							e.is = t;
							const i = Object.freeze([]);
							function* s(e) {
								yield e;
							}
							e.empty = function() {
								return i;
							}, e.single = s, e.wrap = function(e) {
								return t(e) ? e : s(e);
							}, e.from = function(e) {
								return e || i;
							}, e.reverse = function* (e) {
								for (let t = e.length - 1; t >= 0; t--) yield e[t];
							}, e.isEmpty = function(e) {
								return !e || !0 === e[Symbol.iterator]().next().done;
							}, e.first = function(e) {
								return e[Symbol.iterator]().next().value;
							}, e.some = function(e, t) {
								let i = 0;
								for (const s of e) if (t(s, i++)) return !0;
								return !1;
							}, e.find = function(e, t) {
								for (const i of e) if (t(i)) return i;
							}, e.filter = function* (e, t) {
								for (const i of e) t(i) && (yield i);
							}, e.map = function* (e, t) {
								let i = 0;
								for (const s of e) yield t(s, i++);
							}, e.flatMap = function* (e, t) {
								let i = 0;
								for (const s of e) yield* t(s, i++);
							}, e.concat = function* (...e) {
								for (const t of e) yield* t;
							}, e.reduce = function(e, t, i) {
								let s = i;
								for (const i of e) s = t(s, i);
								return s;
							}, e.slice = function* (e, t, i = e.length) {
								for (t < 0 && (t += e.length), i < 0 ? i += e.length : i > e.length && (i = e.length); t < i; t++) yield e[t];
							}, e.consume = function(t, i = Number.POSITIVE_INFINITY) {
								const s = [];
								if (0 === i) return [s, t];
								const r = t[Symbol.iterator]();
								for (let t = 0; t < i; t++) {
									const t = r.next();
									if (t.done) return [s, e.empty()];
									s.push(t.value);
								}
								return [s, { [Symbol.iterator]: () => r }];
							}, e.asyncToArray = async function(e) {
								const t = [];
								for await (const i of e) t.push(i);
								return Promise.resolve(t);
							};
						}(i || (t.Iterable = i = {}));
					},
					7883: (e, t) => {
						var i, s;
						Object.defineProperty(t, "__esModule", { value: !0 }), t.KeyMod = t.KeyCodeUtils = t.ScanCodeUtils = t.NATIVE_WINDOWS_KEY_CODE_TO_KEY_CODE = t.EVENT_KEY_CODE_MAP = t.ScanCode = t.KeyCode = void 0, t.KeyChord = function(e, t) {
							return (e | (65535 & t) << 16 >>> 0) >>> 0;
						}, function(e) {
							e[e.DependsOnKbLayout = -1] = "DependsOnKbLayout", e[e.Unknown = 0] = "Unknown", e[e.Backspace = 1] = "Backspace", e[e.Tab = 2] = "Tab", e[e.Enter = 3] = "Enter", e[e.Shift = 4] = "Shift", e[e.Ctrl = 5] = "Ctrl", e[e.Alt = 6] = "Alt", e[e.PauseBreak = 7] = "PauseBreak", e[e.CapsLock = 8] = "CapsLock", e[e.Escape = 9] = "Escape", e[e.Space = 10] = "Space", e[e.PageUp = 11] = "PageUp", e[e.PageDown = 12] = "PageDown", e[e.End = 13] = "End", e[e.Home = 14] = "Home", e[e.LeftArrow = 15] = "LeftArrow", e[e.UpArrow = 16] = "UpArrow", e[e.RightArrow = 17] = "RightArrow", e[e.DownArrow = 18] = "DownArrow", e[e.Insert = 19] = "Insert", e[e.Delete = 20] = "Delete", e[e.Digit0 = 21] = "Digit0", e[e.Digit1 = 22] = "Digit1", e[e.Digit2 = 23] = "Digit2", e[e.Digit3 = 24] = "Digit3", e[e.Digit4 = 25] = "Digit4", e[e.Digit5 = 26] = "Digit5", e[e.Digit6 = 27] = "Digit6", e[e.Digit7 = 28] = "Digit7", e[e.Digit8 = 29] = "Digit8", e[e.Digit9 = 30] = "Digit9", e[e.KeyA = 31] = "KeyA", e[e.KeyB = 32] = "KeyB", e[e.KeyC = 33] = "KeyC", e[e.KeyD = 34] = "KeyD", e[e.KeyE = 35] = "KeyE", e[e.KeyF = 36] = "KeyF", e[e.KeyG = 37] = "KeyG", e[e.KeyH = 38] = "KeyH", e[e.KeyI = 39] = "KeyI", e[e.KeyJ = 40] = "KeyJ", e[e.KeyK = 41] = "KeyK", e[e.KeyL = 42] = "KeyL", e[e.KeyM = 43] = "KeyM", e[e.KeyN = 44] = "KeyN", e[e.KeyO = 45] = "KeyO", e[e.KeyP = 46] = "KeyP", e[e.KeyQ = 47] = "KeyQ", e[e.KeyR = 48] = "KeyR", e[e.KeyS = 49] = "KeyS", e[e.KeyT = 50] = "KeyT", e[e.KeyU = 51] = "KeyU", e[e.KeyV = 52] = "KeyV", e[e.KeyW = 53] = "KeyW", e[e.KeyX = 54] = "KeyX", e[e.KeyY = 55] = "KeyY", e[e.KeyZ = 56] = "KeyZ", e[e.Meta = 57] = "Meta", e[e.ContextMenu = 58] = "ContextMenu", e[e.F1 = 59] = "F1", e[e.F2 = 60] = "F2", e[e.F3 = 61] = "F3", e[e.F4 = 62] = "F4", e[e.F5 = 63] = "F5", e[e.F6 = 64] = "F6", e[e.F7 = 65] = "F7", e[e.F8 = 66] = "F8", e[e.F9 = 67] = "F9", e[e.F10 = 68] = "F10", e[e.F11 = 69] = "F11", e[e.F12 = 70] = "F12", e[e.F13 = 71] = "F13", e[e.F14 = 72] = "F14", e[e.F15 = 73] = "F15", e[e.F16 = 74] = "F16", e[e.F17 = 75] = "F17", e[e.F18 = 76] = "F18", e[e.F19 = 77] = "F19", e[e.F20 = 78] = "F20", e[e.F21 = 79] = "F21", e[e.F22 = 80] = "F22", e[e.F23 = 81] = "F23", e[e.F24 = 82] = "F24", e[e.NumLock = 83] = "NumLock", e[e.ScrollLock = 84] = "ScrollLock", e[e.Semicolon = 85] = "Semicolon", e[e.Equal = 86] = "Equal", e[e.Comma = 87] = "Comma", e[e.Minus = 88] = "Minus", e[e.Period = 89] = "Period", e[e.Slash = 90] = "Slash", e[e.Backquote = 91] = "Backquote", e[e.BracketLeft = 92] = "BracketLeft", e[e.Backslash = 93] = "Backslash", e[e.BracketRight = 94] = "BracketRight", e[e.Quote = 95] = "Quote", e[e.OEM_8 = 96] = "OEM_8", e[e.IntlBackslash = 97] = "IntlBackslash", e[e.Numpad0 = 98] = "Numpad0", e[e.Numpad1 = 99] = "Numpad1", e[e.Numpad2 = 100] = "Numpad2", e[e.Numpad3 = 101] = "Numpad3", e[e.Numpad4 = 102] = "Numpad4", e[e.Numpad5 = 103] = "Numpad5", e[e.Numpad6 = 104] = "Numpad6", e[e.Numpad7 = 105] = "Numpad7", e[e.Numpad8 = 106] = "Numpad8", e[e.Numpad9 = 107] = "Numpad9", e[e.NumpadMultiply = 108] = "NumpadMultiply", e[e.NumpadAdd = 109] = "NumpadAdd", e[e.NUMPAD_SEPARATOR = 110] = "NUMPAD_SEPARATOR", e[e.NumpadSubtract = 111] = "NumpadSubtract", e[e.NumpadDecimal = 112] = "NumpadDecimal", e[e.NumpadDivide = 113] = "NumpadDivide", e[e.KEY_IN_COMPOSITION = 114] = "KEY_IN_COMPOSITION", e[e.ABNT_C1 = 115] = "ABNT_C1", e[e.ABNT_C2 = 116] = "ABNT_C2", e[e.AudioVolumeMute = 117] = "AudioVolumeMute", e[e.AudioVolumeUp = 118] = "AudioVolumeUp", e[e.AudioVolumeDown = 119] = "AudioVolumeDown", e[e.BrowserSearch = 120] = "BrowserSearch", e[e.BrowserHome = 121] = "BrowserHome", e[e.BrowserBack = 122] = "BrowserBack", e[e.BrowserForward = 123] = "BrowserForward", e[e.MediaTrackNext = 124] = "MediaTrackNext", e[e.MediaTrackPrevious = 125] = "MediaTrackPrevious", e[e.MediaStop = 126] = "MediaStop", e[e.MediaPlayPause = 127] = "MediaPlayPause", e[e.LaunchMediaPlayer = 128] = "LaunchMediaPlayer", e[e.LaunchMail = 129] = "LaunchMail", e[e.LaunchApp2 = 130] = "LaunchApp2", e[e.Clear = 131] = "Clear", e[e.MAX_VALUE = 132] = "MAX_VALUE";
						}(i || (t.KeyCode = i = {})), function(e) {
							e[e.DependsOnKbLayout = -1] = "DependsOnKbLayout", e[e.None = 0] = "None", e[e.Hyper = 1] = "Hyper", e[e.Super = 2] = "Super", e[e.Fn = 3] = "Fn", e[e.FnLock = 4] = "FnLock", e[e.Suspend = 5] = "Suspend", e[e.Resume = 6] = "Resume", e[e.Turbo = 7] = "Turbo", e[e.Sleep = 8] = "Sleep", e[e.WakeUp = 9] = "WakeUp", e[e.KeyA = 10] = "KeyA", e[e.KeyB = 11] = "KeyB", e[e.KeyC = 12] = "KeyC", e[e.KeyD = 13] = "KeyD", e[e.KeyE = 14] = "KeyE", e[e.KeyF = 15] = "KeyF", e[e.KeyG = 16] = "KeyG", e[e.KeyH = 17] = "KeyH", e[e.KeyI = 18] = "KeyI", e[e.KeyJ = 19] = "KeyJ", e[e.KeyK = 20] = "KeyK", e[e.KeyL = 21] = "KeyL", e[e.KeyM = 22] = "KeyM", e[e.KeyN = 23] = "KeyN", e[e.KeyO = 24] = "KeyO", e[e.KeyP = 25] = "KeyP", e[e.KeyQ = 26] = "KeyQ", e[e.KeyR = 27] = "KeyR", e[e.KeyS = 28] = "KeyS", e[e.KeyT = 29] = "KeyT", e[e.KeyU = 30] = "KeyU", e[e.KeyV = 31] = "KeyV", e[e.KeyW = 32] = "KeyW", e[e.KeyX = 33] = "KeyX", e[e.KeyY = 34] = "KeyY", e[e.KeyZ = 35] = "KeyZ", e[e.Digit1 = 36] = "Digit1", e[e.Digit2 = 37] = "Digit2", e[e.Digit3 = 38] = "Digit3", e[e.Digit4 = 39] = "Digit4", e[e.Digit5 = 40] = "Digit5", e[e.Digit6 = 41] = "Digit6", e[e.Digit7 = 42] = "Digit7", e[e.Digit8 = 43] = "Digit8", e[e.Digit9 = 44] = "Digit9", e[e.Digit0 = 45] = "Digit0", e[e.Enter = 46] = "Enter", e[e.Escape = 47] = "Escape", e[e.Backspace = 48] = "Backspace", e[e.Tab = 49] = "Tab", e[e.Space = 50] = "Space", e[e.Minus = 51] = "Minus", e[e.Equal = 52] = "Equal", e[e.BracketLeft = 53] = "BracketLeft", e[e.BracketRight = 54] = "BracketRight", e[e.Backslash = 55] = "Backslash", e[e.IntlHash = 56] = "IntlHash", e[e.Semicolon = 57] = "Semicolon", e[e.Quote = 58] = "Quote", e[e.Backquote = 59] = "Backquote", e[e.Comma = 60] = "Comma", e[e.Period = 61] = "Period", e[e.Slash = 62] = "Slash", e[e.CapsLock = 63] = "CapsLock", e[e.F1 = 64] = "F1", e[e.F2 = 65] = "F2", e[e.F3 = 66] = "F3", e[e.F4 = 67] = "F4", e[e.F5 = 68] = "F5", e[e.F6 = 69] = "F6", e[e.F7 = 70] = "F7", e[e.F8 = 71] = "F8", e[e.F9 = 72] = "F9", e[e.F10 = 73] = "F10", e[e.F11 = 74] = "F11", e[e.F12 = 75] = "F12", e[e.PrintScreen = 76] = "PrintScreen", e[e.ScrollLock = 77] = "ScrollLock", e[e.Pause = 78] = "Pause", e[e.Insert = 79] = "Insert", e[e.Home = 80] = "Home", e[e.PageUp = 81] = "PageUp", e[e.Delete = 82] = "Delete", e[e.End = 83] = "End", e[e.PageDown = 84] = "PageDown", e[e.ArrowRight = 85] = "ArrowRight", e[e.ArrowLeft = 86] = "ArrowLeft", e[e.ArrowDown = 87] = "ArrowDown", e[e.ArrowUp = 88] = "ArrowUp", e[e.NumLock = 89] = "NumLock", e[e.NumpadDivide = 90] = "NumpadDivide", e[e.NumpadMultiply = 91] = "NumpadMultiply", e[e.NumpadSubtract = 92] = "NumpadSubtract", e[e.NumpadAdd = 93] = "NumpadAdd", e[e.NumpadEnter = 94] = "NumpadEnter", e[e.Numpad1 = 95] = "Numpad1", e[e.Numpad2 = 96] = "Numpad2", e[e.Numpad3 = 97] = "Numpad3", e[e.Numpad4 = 98] = "Numpad4", e[e.Numpad5 = 99] = "Numpad5", e[e.Numpad6 = 100] = "Numpad6", e[e.Numpad7 = 101] = "Numpad7", e[e.Numpad8 = 102] = "Numpad8", e[e.Numpad9 = 103] = "Numpad9", e[e.Numpad0 = 104] = "Numpad0", e[e.NumpadDecimal = 105] = "NumpadDecimal", e[e.IntlBackslash = 106] = "IntlBackslash", e[e.ContextMenu = 107] = "ContextMenu", e[e.Power = 108] = "Power", e[e.NumpadEqual = 109] = "NumpadEqual", e[e.F13 = 110] = "F13", e[e.F14 = 111] = "F14", e[e.F15 = 112] = "F15", e[e.F16 = 113] = "F16", e[e.F17 = 114] = "F17", e[e.F18 = 115] = "F18", e[e.F19 = 116] = "F19", e[e.F20 = 117] = "F20", e[e.F21 = 118] = "F21", e[e.F22 = 119] = "F22", e[e.F23 = 120] = "F23", e[e.F24 = 121] = "F24", e[e.Open = 122] = "Open", e[e.Help = 123] = "Help", e[e.Select = 124] = "Select", e[e.Again = 125] = "Again", e[e.Undo = 126] = "Undo", e[e.Cut = 127] = "Cut", e[e.Copy = 128] = "Copy", e[e.Paste = 129] = "Paste", e[e.Find = 130] = "Find", e[e.AudioVolumeMute = 131] = "AudioVolumeMute", e[e.AudioVolumeUp = 132] = "AudioVolumeUp", e[e.AudioVolumeDown = 133] = "AudioVolumeDown", e[e.NumpadComma = 134] = "NumpadComma", e[e.IntlRo = 135] = "IntlRo", e[e.KanaMode = 136] = "KanaMode", e[e.IntlYen = 137] = "IntlYen", e[e.Convert = 138] = "Convert", e[e.NonConvert = 139] = "NonConvert", e[e.Lang1 = 140] = "Lang1", e[e.Lang2 = 141] = "Lang2", e[e.Lang3 = 142] = "Lang3", e[e.Lang4 = 143] = "Lang4", e[e.Lang5 = 144] = "Lang5", e[e.Abort = 145] = "Abort", e[e.Props = 146] = "Props", e[e.NumpadParenLeft = 147] = "NumpadParenLeft", e[e.NumpadParenRight = 148] = "NumpadParenRight", e[e.NumpadBackspace = 149] = "NumpadBackspace", e[e.NumpadMemoryStore = 150] = "NumpadMemoryStore", e[e.NumpadMemoryRecall = 151] = "NumpadMemoryRecall", e[e.NumpadMemoryClear = 152] = "NumpadMemoryClear", e[e.NumpadMemoryAdd = 153] = "NumpadMemoryAdd", e[e.NumpadMemorySubtract = 154] = "NumpadMemorySubtract", e[e.NumpadClear = 155] = "NumpadClear", e[e.NumpadClearEntry = 156] = "NumpadClearEntry", e[e.ControlLeft = 157] = "ControlLeft", e[e.ShiftLeft = 158] = "ShiftLeft", e[e.AltLeft = 159] = "AltLeft", e[e.MetaLeft = 160] = "MetaLeft", e[e.ControlRight = 161] = "ControlRight", e[e.ShiftRight = 162] = "ShiftRight", e[e.AltRight = 163] = "AltRight", e[e.MetaRight = 164] = "MetaRight", e[e.BrightnessUp = 165] = "BrightnessUp", e[e.BrightnessDown = 166] = "BrightnessDown", e[e.MediaPlay = 167] = "MediaPlay", e[e.MediaRecord = 168] = "MediaRecord", e[e.MediaFastForward = 169] = "MediaFastForward", e[e.MediaRewind = 170] = "MediaRewind", e[e.MediaTrackNext = 171] = "MediaTrackNext", e[e.MediaTrackPrevious = 172] = "MediaTrackPrevious", e[e.MediaStop = 173] = "MediaStop", e[e.Eject = 174] = "Eject", e[e.MediaPlayPause = 175] = "MediaPlayPause", e[e.MediaSelect = 176] = "MediaSelect", e[e.LaunchMail = 177] = "LaunchMail", e[e.LaunchApp2 = 178] = "LaunchApp2", e[e.LaunchApp1 = 179] = "LaunchApp1", e[e.SelectTask = 180] = "SelectTask", e[e.LaunchScreenSaver = 181] = "LaunchScreenSaver", e[e.BrowserSearch = 182] = "BrowserSearch", e[e.BrowserHome = 183] = "BrowserHome", e[e.BrowserBack = 184] = "BrowserBack", e[e.BrowserForward = 185] = "BrowserForward", e[e.BrowserStop = 186] = "BrowserStop", e[e.BrowserRefresh = 187] = "BrowserRefresh", e[e.BrowserFavorites = 188] = "BrowserFavorites", e[e.ZoomToggle = 189] = "ZoomToggle", e[e.MailReply = 190] = "MailReply", e[e.MailForward = 191] = "MailForward", e[e.MailSend = 192] = "MailSend", e[e.MAX_VALUE = 193] = "MAX_VALUE";
						}(s || (t.ScanCode = s = {}));
						class r {
							constructor() {
								this._keyCodeToStr = [], this._strToKeyCode = Object.create(null);
							}
							define(e, t) {
								this._keyCodeToStr[e] = t, this._strToKeyCode[t.toLowerCase()] = e;
							}
							keyCodeToStr(e) {
								return this._keyCodeToStr[e];
							}
							strToKeyCode(e) {
								return this._strToKeyCode[e.toLowerCase()] || i.Unknown;
							}
						}
						const n = new r(), o = new r(), a = new r();
						t.EVENT_KEY_CODE_MAP = new Array(230), t.NATIVE_WINDOWS_KEY_CODE_TO_KEY_CODE = {};
						const l = [], h = Object.create(null), c = Object.create(null);
						var d, u;
						t.ScanCodeUtils = {
							lowerCaseToEnum: (e) => c[e] || s.None,
							toEnum: (e) => h[e] || s.None,
							toString: (e) => l[e] || "None"
						}, function(e) {
							e.toString = function(e) {
								return n.keyCodeToStr(e);
							}, e.fromString = function(e) {
								return n.strToKeyCode(e);
							}, e.toUserSettingsUS = function(e) {
								return o.keyCodeToStr(e);
							}, e.toUserSettingsGeneral = function(e) {
								return a.keyCodeToStr(e);
							}, e.fromUserSettings = function(e) {
								return o.strToKeyCode(e) || a.strToKeyCode(e);
							}, e.toElectronAccelerator = function(e) {
								if (e >= i.Numpad0 && e <= i.NumpadDivide) return null;
								switch (e) {
									case i.UpArrow: return "Up";
									case i.DownArrow: return "Down";
									case i.LeftArrow: return "Left";
									case i.RightArrow: return "Right";
								}
								return n.keyCodeToStr(e);
							};
						}(d || (t.KeyCodeUtils = d = {})), function(e) {
							e[e.CtrlCmd = 2048] = "CtrlCmd", e[e.Shift = 1024] = "Shift", e[e.Alt = 512] = "Alt", e[e.WinCtrl = 256] = "WinCtrl";
						}(u || (t.KeyMod = u = {}));
					},
					2811: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.ResolvedKeybinding = t.ResolvedChord = t.Keybinding = t.ScanCodeChord = t.KeyCodeChord = void 0, t.decodeKeybinding = function(e, t) {
							if ("number" == typeof e) {
								if (0 === e) return null;
								const i = (65535 & e) >>> 0, s = (4294901760 & e) >>> 16;
								return new c(0 !== s ? [a(i, t), a(s, t)] : [a(i, t)]);
							}
							{
								const i = [];
								for (let s = 0; s < e.length; s++) i.push(a(e[s], t));
								return new c(i);
							}
						}, t.createSimpleKeybinding = a;
						const s = i(9807), r = i(7883), n = i(8163);
						var o;
						function a(e, t) {
							const i = !!(e & o.CtrlCmd), s = !!(e & o.WinCtrl), r = t === n.OperatingSystem.Macintosh ? s : i, a = !!(e & o.Shift), h = !!(e & o.Alt), c = t === n.OperatingSystem.Macintosh ? i : s, d = e & o.KeyCode;
							return new l(r, a, h, c, d);
						}
						(function(e) {
							e[e.CtrlCmd = 2048] = "CtrlCmd", e[e.Shift = 1024] = "Shift", e[e.Alt = 512] = "Alt", e[e.WinCtrl = 256] = "WinCtrl", e[e.KeyCode = 255] = "KeyCode";
						})(o || (o = {}));
						class l {
							constructor(e, t, i, s, r) {
								this.ctrlKey = e, this.shiftKey = t, this.altKey = i, this.metaKey = s, this.keyCode = r;
							}
							equals(e) {
								return e instanceof l && this.ctrlKey === e.ctrlKey && this.shiftKey === e.shiftKey && this.altKey === e.altKey && this.metaKey === e.metaKey && this.keyCode === e.keyCode;
							}
							getHashCode() {
								return `K${this.ctrlKey ? "1" : "0"}${this.shiftKey ? "1" : "0"}${this.altKey ? "1" : "0"}${this.metaKey ? "1" : "0"}${this.keyCode}`;
							}
							isModifierKey() {
								return this.keyCode === r.KeyCode.Unknown || this.keyCode === r.KeyCode.Ctrl || this.keyCode === r.KeyCode.Meta || this.keyCode === r.KeyCode.Alt || this.keyCode === r.KeyCode.Shift;
							}
							toKeybinding() {
								return new c([this]);
							}
							isDuplicateModifierCase() {
								return this.ctrlKey && this.keyCode === r.KeyCode.Ctrl || this.shiftKey && this.keyCode === r.KeyCode.Shift || this.altKey && this.keyCode === r.KeyCode.Alt || this.metaKey && this.keyCode === r.KeyCode.Meta;
							}
						}
						t.KeyCodeChord = l;
						class h {
							constructor(e, t, i, s, r) {
								this.ctrlKey = e, this.shiftKey = t, this.altKey = i, this.metaKey = s, this.scanCode = r;
							}
							equals(e) {
								return e instanceof h && this.ctrlKey === e.ctrlKey && this.shiftKey === e.shiftKey && this.altKey === e.altKey && this.metaKey === e.metaKey && this.scanCode === e.scanCode;
							}
							getHashCode() {
								return `S${this.ctrlKey ? "1" : "0"}${this.shiftKey ? "1" : "0"}${this.altKey ? "1" : "0"}${this.metaKey ? "1" : "0"}${this.scanCode}`;
							}
							isDuplicateModifierCase() {
								return this.ctrlKey && (this.scanCode === r.ScanCode.ControlLeft || this.scanCode === r.ScanCode.ControlRight) || this.shiftKey && (this.scanCode === r.ScanCode.ShiftLeft || this.scanCode === r.ScanCode.ShiftRight) || this.altKey && (this.scanCode === r.ScanCode.AltLeft || this.scanCode === r.ScanCode.AltRight) || this.metaKey && (this.scanCode === r.ScanCode.MetaLeft || this.scanCode === r.ScanCode.MetaRight);
							}
						}
						t.ScanCodeChord = h;
						class c {
							constructor(e) {
								if (0 === e.length) throw (0, s.illegalArgument)("chords");
								this.chords = e;
							}
							getHashCode() {
								let e = "";
								for (let t = 0, i = this.chords.length; t < i; t++) 0 !== t && (e += ";"), e += this.chords[t].getHashCode();
								return e;
							}
							equals(e) {
								if (null === e) return !1;
								if (this.chords.length !== e.chords.length) return !1;
								for (let t = 0; t < this.chords.length; t++) if (!this.chords[t].equals(e.chords[t])) return !1;
								return !0;
							}
						}
						t.Keybinding = c, t.ResolvedChord = class {
							constructor(e, t, i, s, r, n) {
								this.ctrlKey = e, this.shiftKey = t, this.altKey = i, this.metaKey = s, this.keyLabel = r, this.keyAriaLabel = n;
							}
						}, t.ResolvedKeybinding = class {};
					},
					626: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.Lazy = void 0, t.Lazy = class {
							constructor(e) {
								this.executor = e, this._didRun = !1;
							}
							get hasValue() {
								return this._didRun;
							}
							get value() {
								if (!this._didRun) try {
									this._value = this.executor();
								} catch (e) {
									this._error = e;
								} finally {
									this._didRun = !0;
								}
								if (this._error) throw this._error;
								return this._value;
							}
							get rawValue() {
								return this._value;
							}
						};
					},
					7150: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.DisposableMap = t.ImmortalReference = t.AsyncReferenceCollection = t.ReferenceCollection = t.SafeDisposable = t.RefCountedDisposable = t.MandatoryMutableDisposable = t.MutableDisposable = t.Disposable = t.DisposableStore = t.DisposableTracker = void 0, t.setDisposableTracker = function(e) {
							l = e;
						}, t.trackDisposable = c, t.markAsDisposed = d, t.markAsSingleton = function(e) {
							return l?.markAsSingleton(e), e;
						}, t.isDisposable = _, t.dispose = f, t.disposeIfDisposable = function(e) {
							for (const t of e) _(t) && t.dispose();
							return [];
						}, t.combinedDisposable = function(...e) {
							const t = p((() => f(e)));
							return function(e, t) {
								if (l) for (const i of e) l.setParent(i, t);
							}(e, t), t;
						}, t.toDisposable = p, t.disposeOnReturn = function(e) {
							const t = new g();
							try {
								e(t);
							} finally {
								t.dispose();
							}
						};
						const s = i(3058), r = i(9087), n = i(2608), o = i(8841), a = i(4218);
						let l = null;
						class h {
							constructor() {
								this.livingDisposables = /* @__PURE__ */ new Map();
							}
							static {
								this.idx = 0;
							}
							getDisposableData(e) {
								let t = this.livingDisposables.get(e);
								return t || (t = {
									parent: null,
									source: null,
									isSingleton: !1,
									value: e,
									idx: h.idx++
								}, this.livingDisposables.set(e, t)), t;
							}
							trackDisposable(e) {
								const t = this.getDisposableData(e);
								t.source || (t.source = (/* @__PURE__ */ new Error()).stack);
							}
							setParent(e, t) {
								this.getDisposableData(e).parent = t;
							}
							markAsDisposed(e) {
								this.livingDisposables.delete(e);
							}
							markAsSingleton(e) {
								this.getDisposableData(e).isSingleton = !0;
							}
							getRootParent(e, t) {
								const i = t.get(e);
								if (i) return i;
								const s = e.parent ? this.getRootParent(this.getDisposableData(e.parent), t) : e;
								return t.set(e, s), s;
							}
							getTrackedDisposables() {
								const e = /* @__PURE__ */ new Map();
								return [...this.livingDisposables.entries()].filter((([, t]) => null !== t.source && !this.getRootParent(t, e).isSingleton)).flatMap((([e]) => e));
							}
							computeLeakingDisposables(e = 10, t) {
								let i;
								if (t) i = t;
								else {
									const e = /* @__PURE__ */ new Map(), t = [...this.livingDisposables.values()].filter(((t) => null !== t.source && !this.getRootParent(t, e).isSingleton));
									if (0 === t.length) return;
									const s = new Set(t.map(((e) => e.value)));
									if (i = t.filter(((e) => !(e.parent && s.has(e.parent)))), 0 === i.length) throw new Error("There are cyclic diposable chains!");
								}
								if (!i) return;
								function o(e) {
									const t = e.source.split("\n").map(((e) => e.trim().replace("at ", ""))).filter(((e) => "" !== e));
									return function(e, t) {
										for (; e.length > 0 && t.some(((t) => "string" == typeof t ? t === e[0] : e[0].match(t)));) e.shift();
									}(t, [
										"Error",
										/^trackDisposable \(.*\)$/,
										/^DisposableTracker.trackDisposable \(.*\)$/
									]), t.reverse();
								}
								const a = new n.SetMap();
								for (const e of i) {
									const t = o(e);
									for (let i = 0; i <= t.length; i++) a.add(t.slice(0, i).join("\n"), e);
								}
								i.sort((0, s.compareBy)(((e) => e.idx), s.numberComparator));
								let l = "", h = 0;
								for (const t of i.slice(0, e)) {
									h++;
									const e = o(t), s = [];
									for (let t = 0; t < e.length; t++) {
										let n = e[t];
										n = `(shared with ${a.get(e.slice(0, t + 1).join("\n")).size}/${i.length} leaks) at ${n}`;
										const l = a.get(e.slice(0, t).join("\n")), h = (0, r.groupBy)([...l].map(((e) => o(e)[t])), ((e) => e));
										delete h[e[t]];
										for (const [e, t] of Object.entries(h)) s.unshift(`    - stacktraces of ${t.length} other leaks continue with ${e}`);
										s.unshift(n);
									}
									l += `\n\n\n==================== Leaking disposable ${h}/${i.length}: ${t.value.constructor.name} ====================\n${s.join("\n")}\n============================================================\n\n`;
								}
								return i.length > e && (l += `\n\n\n... and ${i.length - e} more leaking disposables\n\n`), {
									leaks: i,
									details: l
								};
							}
						}
						function c(e) {
							return l?.trackDisposable(e), e;
						}
						function d(e) {
							l?.markAsDisposed(e);
						}
						function u(e, t) {
							l?.setParent(e, t);
						}
						function _(e) {
							return "object" == typeof e && null !== e && "function" == typeof e.dispose && 0 === e.dispose.length;
						}
						function f(e) {
							if (a.Iterable.is(e)) {
								const t = [];
								for (const i of e) if (i) try {
									i.dispose();
								} catch (e) {
									t.push(e);
								}
								if (1 === t.length) throw t[0];
								if (t.length > 1) throw new AggregateError(t, "Encountered errors while disposing of store");
								return Array.isArray(e) ? [] : e;
							}
							if (e) return e.dispose(), e;
						}
						function p(e) {
							const t = c({ dispose: (0, o.createSingleCallFunction)((() => {
								d(t), e();
							})) });
							return t;
						}
						t.DisposableTracker = h;
						class g {
							static {
								this.DISABLE_DISPOSED_WARNING = !1;
							}
							constructor() {
								this._toDispose = /* @__PURE__ */ new Set(), this._isDisposed = !1, c(this);
							}
							dispose() {
								this._isDisposed || (d(this), this._isDisposed = !0, this.clear());
							}
							get isDisposed() {
								return this._isDisposed;
							}
							clear() {
								if (0 !== this._toDispose.size) try {
									f(this._toDispose);
								} finally {
									this._toDispose.clear();
								}
							}
							add(e) {
								if (!e) return e;
								if (e === this) throw new Error("Cannot register a disposable on itself!");
								return u(e, this), this._isDisposed ? g.DISABLE_DISPOSED_WARNING || console.warn((/* @__PURE__ */ new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!")).stack) : this._toDispose.add(e), e;
							}
							delete(e) {
								if (e) {
									if (e === this) throw new Error("Cannot dispose a disposable on itself!");
									this._toDispose.delete(e), e.dispose();
								}
							}
							deleteAndLeak(e) {
								e && this._toDispose.has(e) && (this._toDispose.delete(e), u(e, null));
							}
						}
						t.DisposableStore = g;
						class m {
							static {
								this.None = Object.freeze({ dispose() {} });
							}
							constructor() {
								this._store = new g(), c(this), u(this._store, this);
							}
							dispose() {
								d(this), this._store.dispose();
							}
							_register(e) {
								if (e === this) throw new Error("Cannot register a disposable on itself!");
								return this._store.add(e);
							}
						}
						t.Disposable = m;
						class v {
							constructor() {
								this._isDisposed = !1, c(this);
							}
							get value() {
								return this._isDisposed ? void 0 : this._value;
							}
							set value(e) {
								this._isDisposed || e === this._value || (this._value?.dispose(), e && u(e, this), this._value = e);
							}
							clear() {
								this.value = void 0;
							}
							dispose() {
								this._isDisposed = !0, d(this), this._value?.dispose(), this._value = void 0;
							}
							clearAndLeak() {
								const e = this._value;
								return this._value = void 0, e && u(e, null), e;
							}
						}
						t.MutableDisposable = v, t.MandatoryMutableDisposable = class {
							constructor(e) {
								this._disposable = new v(), this._isDisposed = !1, this._disposable.value = e;
							}
							get value() {
								return this._disposable.value;
							}
							set value(e) {
								this._isDisposed || e === this._disposable.value || (this._disposable.value = e);
							}
							dispose() {
								this._isDisposed = !0, this._disposable.dispose();
							}
						}, t.RefCountedDisposable = class {
							constructor(e) {
								this._disposable = e, this._counter = 1;
							}
							acquire() {
								return this._counter++, this;
							}
							release() {
								return 0 == --this._counter && this._disposable.dispose(), this;
							}
						}, t.SafeDisposable = class {
							constructor() {
								this.dispose = () => {}, this.unset = () => {}, this.isset = () => !1, c(this);
							}
							set(e) {
								let t = e;
								return this.unset = () => t = void 0, this.isset = () => void 0 !== t, this.dispose = () => {
									t && (t(), t = void 0, d(this));
								}, this;
							}
						}, t.ReferenceCollection = class {
							constructor() {
								this.references = /* @__PURE__ */ new Map();
							}
							acquire(e, ...t) {
								let i = this.references.get(e);
								i || (i = {
									counter: 0,
									object: this.createReferencedObject(e, ...t)
								}, this.references.set(e, i));
								const { object: s } = i, r = (0, o.createSingleCallFunction)((() => {
									0 == --i.counter && (this.destroyReferencedObject(e, i.object), this.references.delete(e));
								}));
								return i.counter++, {
									object: s,
									dispose: r
								};
							}
						}, t.AsyncReferenceCollection = class {
							constructor(e) {
								this.referenceCollection = e;
							}
							async acquire(e, ...t) {
								const i = this.referenceCollection.acquire(e, ...t);
								try {
									return {
										object: await i.object,
										dispose: () => i.dispose()
									};
								} catch (e) {
									throw i.dispose(), e;
								}
							}
						}, t.ImmortalReference = class {
							constructor(e) {
								this.object = e;
							}
							dispose() {}
						};
						class S {
							constructor() {
								this._store = /* @__PURE__ */ new Map(), this._isDisposed = !1, c(this);
							}
							dispose() {
								d(this), this._isDisposed = !0, this.clearAndDisposeAll();
							}
							clearAndDisposeAll() {
								if (this._store.size) try {
									f(this._store.values());
								} finally {
									this._store.clear();
								}
							}
							has(e) {
								return this._store.has(e);
							}
							get size() {
								return this._store.size;
							}
							get(e) {
								return this._store.get(e);
							}
							set(e, t, i = !1) {
								this._isDisposed && console.warn((/* @__PURE__ */ new Error("Trying to add a disposable to a DisposableMap that has already been disposed of. The added object will be leaked!")).stack), i || this._store.get(e)?.dispose(), this._store.set(e, t);
							}
							deleteAndDispose(e) {
								this._store.get(e)?.dispose(), this._store.delete(e);
							}
							deleteAndLeak(e) {
								const t = this._store.get(e);
								return this._store.delete(e), t;
							}
							keys() {
								return this._store.keys();
							}
							values() {
								return this._store.values();
							}
							[Symbol.iterator]() {
								return this._store[Symbol.iterator]();
							}
						}
						t.DisposableMap = S;
					},
					6317: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.LinkedList = void 0;
						class i {
							static {
								this.Undefined = new i(void 0);
							}
							constructor(e) {
								this.element = e, this.next = i.Undefined, this.prev = i.Undefined;
							}
						}
						class s {
							constructor() {
								this._first = i.Undefined, this._last = i.Undefined, this._size = 0;
							}
							get size() {
								return this._size;
							}
							isEmpty() {
								return this._first === i.Undefined;
							}
							clear() {
								let e = this._first;
								for (; e !== i.Undefined;) {
									const t = e.next;
									e.prev = i.Undefined, e.next = i.Undefined, e = t;
								}
								this._first = i.Undefined, this._last = i.Undefined, this._size = 0;
							}
							unshift(e) {
								return this._insert(e, !1);
							}
							push(e) {
								return this._insert(e, !0);
							}
							_insert(e, t) {
								const s = new i(e);
								if (this._first === i.Undefined) this._first = s, this._last = s;
								else if (t) {
									const e = this._last;
									this._last = s, s.prev = e, e.next = s;
								} else {
									const e = this._first;
									this._first = s, s.next = e, e.prev = s;
								}
								this._size += 1;
								let r = !1;
								return () => {
									r || (r = !0, this._remove(s));
								};
							}
							shift() {
								if (this._first !== i.Undefined) {
									const e = this._first.element;
									return this._remove(this._first), e;
								}
							}
							pop() {
								if (this._last !== i.Undefined) {
									const e = this._last.element;
									return this._remove(this._last), e;
								}
							}
							_remove(e) {
								if (e.prev !== i.Undefined && e.next !== i.Undefined) {
									const t = e.prev;
									t.next = e.next, e.next.prev = t;
								} else e.prev === i.Undefined && e.next === i.Undefined ? (this._first = i.Undefined, this._last = i.Undefined) : e.next === i.Undefined ? (this._last = this._last.prev, this._last.next = i.Undefined) : e.prev === i.Undefined && (this._first = this._first.next, this._first.prev = i.Undefined);
								this._size -= 1;
							}
							*[Symbol.iterator]() {
								let e = this._first;
								for (; e !== i.Undefined;) yield e.element, e = e.next;
							}
						}
						t.LinkedList = s;
					},
					2608: (e, t) => {
						var i;
						Object.defineProperty(t, "__esModule", { value: !0 }), t.SetMap = t.BidirectionalMap = t.CounterSet = t.Touch = void 0, t.getOrSet = function(e, t, i) {
							let s = e.get(t);
							return void 0 === s && (s = i, e.set(t, s)), s;
						}, t.mapToString = function(e) {
							const t = [];
							return e.forEach(((e, i) => {
								t.push(`${i} => ${e}`);
							})), `Map(${e.size}) {${t.join(", ")}}`;
						}, t.setToString = function(e) {
							const t = [];
							return e.forEach(((e) => {
								t.push(e);
							})), `Set(${e.size}) {${t.join(", ")}}`;
						}, t.mapsStrictEqualIgnoreOrder = function(e, t) {
							if (e === t) return !0;
							if (e.size !== t.size) return !1;
							for (const [i, s] of e) if (!t.has(i) || t.get(i) !== s) return !1;
							for (const [i] of t) if (!e.has(i)) return !1;
							return !0;
						}, function(e) {
							e[e.None = 0] = "None", e[e.AsOld = 1] = "AsOld", e[e.AsNew = 2] = "AsNew";
						}(i || (t.Touch = i = {})), t.CounterSet = class {
							constructor() {
								this.map = /* @__PURE__ */ new Map();
							}
							add(e) {
								return this.map.set(e, (this.map.get(e) || 0) + 1), this;
							}
							delete(e) {
								let t = this.map.get(e) || 0;
								return 0 !== t && (t--, 0 === t ? this.map.delete(e) : this.map.set(e, t), !0);
							}
							has(e) {
								return this.map.has(e);
							}
						}, t.BidirectionalMap = class {
							constructor(e) {
								if (this._m1 = /* @__PURE__ */ new Map(), this._m2 = /* @__PURE__ */ new Map(), e) for (const [t, i] of e) this.set(t, i);
							}
							clear() {
								this._m1.clear(), this._m2.clear();
							}
							set(e, t) {
								this._m1.set(e, t), this._m2.set(t, e);
							}
							get(e) {
								return this._m1.get(e);
							}
							getKey(e) {
								return this._m2.get(e);
							}
							delete(e) {
								const t = this._m1.get(e);
								return void 0 !== t && (this._m1.delete(e), this._m2.delete(t), !0);
							}
							forEach(e, t) {
								this._m1.forEach(((i, s) => {
									e.call(t, i, s, this);
								}));
							}
							keys() {
								return this._m1.keys();
							}
							values() {
								return this._m1.values();
							}
						}, t.SetMap = class {
							constructor() {
								this.map = /* @__PURE__ */ new Map();
							}
							add(e, t) {
								let i = this.map.get(e);
								i || (i = /* @__PURE__ */ new Set(), this.map.set(e, i)), i.add(t);
							}
							delete(e, t) {
								const i = this.map.get(e);
								i && (i.delete(t), 0 === i.size && this.map.delete(e));
							}
							forEach(e, t) {
								const i = this.map.get(e);
								i && i.forEach(t);
							}
							get(e) {
								return this.map.get(e) || /* @__PURE__ */ new Set();
							}
						};
					},
					7704: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.SlidingWindowAverage = t.MovingAverage = t.Counter = void 0, t.clamp = function(e, t, i) {
							return Math.min(Math.max(e, t), i);
						}, t.rot = function(e, t) {
							return (t + e % t) % t;
						}, t.isPointWithinTriangle = function(e, t, i, s, r, n, o, a) {
							const l = o - i, h = a - s, c = r - i, d = n - s, u = e - i, _ = t - s, f = l * l + h * h, p = l * c + h * d, g = l * u + h * _, m = c * c + d * d, v = c * u + d * _, S = 1 / (f * m - p * p), b = (m * g - p * v) * S, C = (f * v - p * g) * S;
							return b >= 0 && C >= 0 && b + C < 1;
						}, t.Counter = class {
							constructor() {
								this._next = 0;
							}
							getNext() {
								return this._next++;
							}
						}, t.MovingAverage = class {
							constructor() {
								this._n = 1, this._val = 0;
							}
							update(e) {
								return this._val = this._val + (e - this._val) / this._n, this._n += 1, this._val;
							}
							get value() {
								return this._val;
							}
						}, t.SlidingWindowAverage = class {
							constructor(e) {
								this._n = 0, this._val = 0, this._values = [], this._index = 0, this._sum = 0, this._values = new Array(e), this._values.fill(0, 0, e);
							}
							update(e) {
								const t = this._values[this._index];
								return this._values[this._index] = e, this._index = (this._index + 1) % this._values.length, this._sum -= t, this._sum += e, this._n < this._values.length && (this._n += 1), this._val = this._sum / this._n, this._val;
							}
							get value() {
								return this._val;
							}
						};
					},
					8163: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.isAndroid = t.isEdge = t.isSafari = t.isFirefox = t.isChrome = t.OS = t.OperatingSystem = t.setTimeout0 = t.setTimeout0IsFaster = t.translationsConfigFile = t.platformLocale = t.locale = t.Language = t.language = t.userAgent = t.platform = t.isCI = t.isMobile = t.isIOS = t.webWorkerOrigin = t.isWebWorker = t.isWeb = t.isElectron = t.isNative = t.isLinuxSnap = t.isLinux = t.isMacintosh = t.isWindows = t.Platform = t.LANGUAGE_DEFAULT = void 0, t.PlatformToString = function(e) {
							switch (e) {
								case C.Web: return "Web";
								case C.Mac: return "Mac";
								case C.Linux: return "Linux";
								case C.Windows: return "Windows";
							}
						}, t.isLittleEndian = function() {
							if (!L) {
								L = !0;
								const e = /* @__PURE__ */ new Uint8Array(2);
								e[0] = 1, e[1] = 2;
								D = 513 === new Uint16Array(e.buffer)[0];
							}
							return D;
						}, t.isBigSurOrNewer = function(e) {
							return parseFloat(e) >= 20;
						}, t.LANGUAGE_DEFAULT = "en";
						let i, s, r, n = !1, o = !1, a = !1, l = !1, h = !1, c = !1, d = !1, u = !1, _ = !1, f = !1, p = t.LANGUAGE_DEFAULT, g = t.LANGUAGE_DEFAULT;
						const m = globalThis;
						let v;
						void 0 !== m.vscode && void 0 !== m.vscode.process ? v = m.vscode.process : "undefined" != typeof process && "string" == typeof process?.versions?.node && (v = process);
						const S = "string" == typeof v?.versions?.electron, b = S && "renderer" === v?.type;
						if ("object" == typeof v) {
							n = "win32" === v.platform, o = "darwin" === v.platform, a = "linux" === v.platform, l = a && !!v.env.SNAP && !!v.env.SNAP_REVISION, d = S, _ = !!v.env.CI || !!v.env.BUILD_ARTIFACTSTAGINGDIRECTORY, i = t.LANGUAGE_DEFAULT, p = t.LANGUAGE_DEFAULT;
							const e = v.env.VSCODE_NLS_CONFIG;
							if (e) try {
								const r = JSON.parse(e);
								i = r.userLocale, g = r.osLocale, p = r.resolvedLanguage || t.LANGUAGE_DEFAULT, s = r.languagePack?.translationsConfigFile;
							} catch (e) {}
							h = !0;
						} else "object" != typeof navigator || b ? console.error("Unable to resolve platform.") : (r = navigator.userAgent, n = r.indexOf("Windows") >= 0, o = r.indexOf("Macintosh") >= 0, u = (r.indexOf("Macintosh") >= 0 || r.indexOf("iPad") >= 0 || r.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, a = r.indexOf("Linux") >= 0, f = r?.indexOf("Mobi") >= 0, c = !0, p = globalThis._VSCODE_NLS_LANGUAGE || t.LANGUAGE_DEFAULT, i = navigator.language.toLowerCase(), g = i);
						var C;
						(function(e) {
							e[e.Web = 0] = "Web", e[e.Mac = 1] = "Mac", e[e.Linux = 2] = "Linux", e[e.Windows = 3] = "Windows";
						})(C || (t.Platform = C = {}));
						let y = C.Web;
						var w, E;
						o ? y = C.Mac : n ? y = C.Windows : a && (y = C.Linux), t.isWindows = n, t.isMacintosh = o, t.isLinux = a, t.isLinuxSnap = l, t.isNative = h, t.isElectron = d, t.isWeb = c, t.isWebWorker = c && "function" == typeof m.importScripts, t.webWorkerOrigin = t.isWebWorker ? m.origin : void 0, t.isIOS = u, t.isMobile = f, t.isCI = _, t.platform = y, t.userAgent = r, t.language = p, function(e) {
							e.value = function() {
								return t.language;
							}, e.isDefaultVariant = function() {
								return 2 === t.language.length ? "en" === t.language : t.language.length >= 3 && "e" === t.language[0] && "n" === t.language[1] && "-" === t.language[2];
							}, e.isDefault = function() {
								return "en" === t.language;
							};
						}(w || (t.Language = w = {})), t.locale = i, t.platformLocale = g, t.translationsConfigFile = s, t.setTimeout0IsFaster = "function" == typeof m.postMessage && !m.importScripts, t.setTimeout0 = (() => {
							if (t.setTimeout0IsFaster) {
								const e = [];
								m.addEventListener("message", ((t) => {
									if (t.data && t.data.vscodeScheduleAsyncWork) for (let i = 0, s = e.length; i < s; i++) {
										const s = e[i];
										if (s.id === t.data.vscodeScheduleAsyncWork) return e.splice(i, 1), void s.callback();
									}
								}));
								let t = 0;
								return (i) => {
									const s = ++t;
									e.push({
										id: s,
										callback: i
									}), m.postMessage({ vscodeScheduleAsyncWork: s }, "*");
								};
							}
							return (e) => setTimeout(e);
						})(), function(e) {
							e[e.Windows = 1] = "Windows", e[e.Macintosh = 2] = "Macintosh", e[e.Linux = 3] = "Linux";
						}(E || (t.OperatingSystem = E = {})), t.OS = o || u ? E.Macintosh : n ? E.Windows : E.Linux;
						let D = !0, L = !1;
						t.isChrome = !!(t.userAgent && t.userAgent.indexOf("Chrome") >= 0), t.isFirefox = !!(t.userAgent && t.userAgent.indexOf("Firefox") >= 0), t.isSafari = !!(!t.isChrome && t.userAgent && t.userAgent.indexOf("Safari") >= 0), t.isEdge = !!(t.userAgent && t.userAgent.indexOf("Edg/") >= 0), t.isAndroid = !!(t.userAgent && t.userAgent.indexOf("Android") >= 0);
					},
					9881: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.SmoothScrollingOperation = t.SmoothScrollingUpdate = t.Scrollable = t.ScrollState = t.ScrollbarVisibility = void 0;
						const s = i(802), r = i(7150);
						var n;
						(function(e) {
							e[e.Auto = 1] = "Auto", e[e.Hidden = 2] = "Hidden", e[e.Visible = 3] = "Visible";
						})(n || (t.ScrollbarVisibility = n = {}));
						class o {
							constructor(e, t, i, s, r, n, o) {
								this._forceIntegerValues = e, this._scrollStateBrand = void 0, this._forceIntegerValues && (t |= 0, i |= 0, s |= 0, r |= 0, n |= 0, o |= 0), this.rawScrollLeft = s, this.rawScrollTop = o, t < 0 && (t = 0), s + t > i && (s = i - t), s < 0 && (s = 0), r < 0 && (r = 0), o + r > n && (o = n - r), o < 0 && (o = 0), this.width = t, this.scrollWidth = i, this.scrollLeft = s, this.height = r, this.scrollHeight = n, this.scrollTop = o;
							}
							equals(e) {
								return this.rawScrollLeft === e.rawScrollLeft && this.rawScrollTop === e.rawScrollTop && this.width === e.width && this.scrollWidth === e.scrollWidth && this.scrollLeft === e.scrollLeft && this.height === e.height && this.scrollHeight === e.scrollHeight && this.scrollTop === e.scrollTop;
							}
							withScrollDimensions(e, t) {
								return new o(this._forceIntegerValues, void 0 !== e.width ? e.width : this.width, void 0 !== e.scrollWidth ? e.scrollWidth : this.scrollWidth, t ? this.rawScrollLeft : this.scrollLeft, void 0 !== e.height ? e.height : this.height, void 0 !== e.scrollHeight ? e.scrollHeight : this.scrollHeight, t ? this.rawScrollTop : this.scrollTop);
							}
							withScrollPosition(e) {
								return new o(this._forceIntegerValues, this.width, this.scrollWidth, void 0 !== e.scrollLeft ? e.scrollLeft : this.rawScrollLeft, this.height, this.scrollHeight, void 0 !== e.scrollTop ? e.scrollTop : this.rawScrollTop);
							}
							createScrollEvent(e, t) {
								const i = this.width !== e.width, s = this.scrollWidth !== e.scrollWidth, r = this.scrollLeft !== e.scrollLeft, n = this.height !== e.height, o = this.scrollHeight !== e.scrollHeight, a = this.scrollTop !== e.scrollTop;
								return {
									inSmoothScrolling: t,
									oldWidth: e.width,
									oldScrollWidth: e.scrollWidth,
									oldScrollLeft: e.scrollLeft,
									width: this.width,
									scrollWidth: this.scrollWidth,
									scrollLeft: this.scrollLeft,
									oldHeight: e.height,
									oldScrollHeight: e.scrollHeight,
									oldScrollTop: e.scrollTop,
									height: this.height,
									scrollHeight: this.scrollHeight,
									scrollTop: this.scrollTop,
									widthChanged: i,
									scrollWidthChanged: s,
									scrollLeftChanged: r,
									heightChanged: n,
									scrollHeightChanged: o,
									scrollTopChanged: a
								};
							}
						}
						t.ScrollState = o;
						class a extends r.Disposable {
							constructor(e) {
								super(), this._scrollableBrand = void 0, this._onScroll = this._register(new s.Emitter()), this.onScroll = this._onScroll.event, this._smoothScrollDuration = e.smoothScrollDuration, this._scheduleAtNextAnimationFrame = e.scheduleAtNextAnimationFrame, this._state = new o(e.forceIntegerValues, 0, 0, 0, 0, 0, 0), this._smoothScrolling = null;
							}
							dispose() {
								this._smoothScrolling && (this._smoothScrolling.dispose(), this._smoothScrolling = null), super.dispose();
							}
							setSmoothScrollDuration(e) {
								this._smoothScrollDuration = e;
							}
							validateScrollPosition(e) {
								return this._state.withScrollPosition(e);
							}
							getScrollDimensions() {
								return this._state;
							}
							setScrollDimensions(e, t) {
								const i = this._state.withScrollDimensions(e, t);
								this._setState(i, Boolean(this._smoothScrolling)), this._smoothScrolling?.acceptScrollDimensions(this._state);
							}
							getFutureScrollPosition() {
								return this._smoothScrolling ? this._smoothScrolling.to : this._state;
							}
							getCurrentScrollPosition() {
								return this._state;
							}
							setScrollPositionNow(e) {
								const t = this._state.withScrollPosition(e);
								this._smoothScrolling && (this._smoothScrolling.dispose(), this._smoothScrolling = null), this._setState(t, !1);
							}
							setScrollPositionSmooth(e, t) {
								if (0 === this._smoothScrollDuration) return this.setScrollPositionNow(e);
								if (this._smoothScrolling) {
									e = {
										scrollLeft: void 0 === e.scrollLeft ? this._smoothScrolling.to.scrollLeft : e.scrollLeft,
										scrollTop: void 0 === e.scrollTop ? this._smoothScrolling.to.scrollTop : e.scrollTop
									};
									const i = this._state.withScrollPosition(e);
									if (this._smoothScrolling.to.scrollLeft === i.scrollLeft && this._smoothScrolling.to.scrollTop === i.scrollTop) return;
									let s;
									s = t ? new c(this._smoothScrolling.from, i, this._smoothScrolling.startTime, this._smoothScrolling.duration) : this._smoothScrolling.combine(this._state, i, this._smoothScrollDuration), this._smoothScrolling.dispose(), this._smoothScrolling = s;
								} else {
									const t = this._state.withScrollPosition(e);
									this._smoothScrolling = c.start(this._state, t, this._smoothScrollDuration);
								}
								this._smoothScrolling.animationFrameDisposable = this._scheduleAtNextAnimationFrame((() => {
									this._smoothScrolling && (this._smoothScrolling.animationFrameDisposable = null, this._performSmoothScrolling());
								}));
							}
							hasPendingScrollAnimation() {
								return Boolean(this._smoothScrolling);
							}
							_performSmoothScrolling() {
								if (!this._smoothScrolling) return;
								const e = this._smoothScrolling.tick(), t = this._state.withScrollPosition(e);
								this._setState(t, !0), this._smoothScrolling && (e.isDone ? (this._smoothScrolling.dispose(), this._smoothScrolling = null) : this._smoothScrolling.animationFrameDisposable = this._scheduleAtNextAnimationFrame((() => {
									this._smoothScrolling && (this._smoothScrolling.animationFrameDisposable = null, this._performSmoothScrolling());
								})));
							}
							_setState(e, t) {
								const i = this._state;
								i.equals(e) || (this._state = e, this._onScroll.fire(this._state.createScrollEvent(i, t)));
							}
						}
						t.Scrollable = a;
						class l {
							constructor(e, t, i) {
								this.scrollLeft = e, this.scrollTop = t, this.isDone = i;
							}
						}
						function h(e, t) {
							const i = t - e;
							return function(t) {
								return e + i * (1 - (s = 1 - t, Math.pow(s, 3)));
								var s;
							};
						}
						t.SmoothScrollingUpdate = l;
						class c {
							constructor(e, t, i, s) {
								this.from = e, this.to = t, this.duration = s, this.startTime = i, this.animationFrameDisposable = null, this._initAnimations();
							}
							_initAnimations() {
								this.scrollLeft = this._initAnimation(this.from.scrollLeft, this.to.scrollLeft, this.to.width), this.scrollTop = this._initAnimation(this.from.scrollTop, this.to.scrollTop, this.to.height);
							}
							_initAnimation(e, t, i) {
								if (Math.abs(e - t) > 2.5 * i) {
									let o, a;
									return e < t ? (o = e + .75 * i, a = t - .75 * i) : (o = e - .75 * i, a = t + .75 * i), s = h(e, o), r = h(a, t), n = .33, function(e) {
										return e < n ? s(e / n) : r((e - n) / (1 - n));
									};
								}
								var s, r, n;
								return h(e, t);
							}
							dispose() {
								null !== this.animationFrameDisposable && (this.animationFrameDisposable.dispose(), this.animationFrameDisposable = null);
							}
							acceptScrollDimensions(e) {
								this.to = e.withScrollPosition(this.to), this._initAnimations();
							}
							tick() {
								return this._tick(Date.now());
							}
							_tick(e) {
								const t = (e - this.startTime) / this.duration;
								if (t < 1) {
									const e = this.scrollLeft(t), i = this.scrollTop(t);
									return new l(e, i, !1);
								}
								return new l(this.to.scrollLeft, this.to.scrollTop, !0);
							}
							combine(e, t, i) {
								return c.start(e, t, i);
							}
							static start(e, t, i) {
								i += 10;
								const s = Date.now() - 10;
								return new c(e, t, s, i);
							}
						}
						t.SmoothScrollingOperation = c;
					},
					9725: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.StopWatch = void 0;
						const i = globalThis.performance && "function" == typeof globalThis.performance.now;
						class s {
							static create(e) {
								return new s(e);
							}
							constructor(e) {
								this._now = i && !1 === e ? Date.now : globalThis.performance.now.bind(globalThis.performance), this._startTime = this._now(), this._stopTime = -1;
							}
							stop() {
								this._stopTime = this._now();
							}
							reset() {
								this._startTime = this._now(), this._stopTime = -1;
							}
							elapsed() {
								return -1 !== this._stopTime ? this._stopTime - this._startTime : this._now() - this._startTime;
							}
						}
						t.StopWatch = s;
					},
					1316: (e, t, i) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.noBreakWhitespace = t.CodePointIterator = void 0, t.isFalsyOrWhitespace = function(e) {
							return !e || "string" != typeof e || 0 === e.trim().length;
						}, t.format = function(e, ...t) {
							return 0 === t.length ? e : e.replace(n, (function(e, i) {
								const s = parseInt(i, 10);
								return isNaN(s) || s < 0 || s >= t.length ? e : t[s];
							}));
						}, t.format2 = function(e, t) {
							return 0 === Object.keys(t).length ? e : e.replace(o, ((e, i) => t[i] ?? e));
						}, t.htmlAttributeEncodeValue = function(e) {
							return e.replace(/[<>"'&]/g, ((e) => {
								switch (e) {
									case "<": return "&lt;";
									case ">": return "&gt;";
									case "\"": return "&quot;";
									case "'": return "&apos;";
									case "&": return "&amp;";
								}
								return e;
							}));
						}, t.escape = function(e) {
							return e.replace(/[<>&]/g, (function(e) {
								switch (e) {
									case "<": return "&lt;";
									case ">": return "&gt;";
									case "&": return "&amp;";
									default: return e;
								}
							}));
						}, t.escapeRegExpCharacters = a, t.count = function(e, t) {
							let i = 0, s = e.indexOf(t);
							for (; -1 !== s;) i++, s = e.indexOf(t, s + t.length);
							return i;
						}, t.truncate = function(e, t, i = "…") {
							return e.length <= t ? e : `${e.substr(0, t)}${i}`;
						}, t.truncateMiddle = function(e, t, i = "…") {
							if (e.length <= t) return e;
							const s = Math.ceil(t / 2) - i.length / 2, r = Math.floor(t / 2) - i.length / 2;
							return `${e.substr(0, s)}${i}${e.substr(e.length - r)}`;
						}, t.trim = function(e, t = " ") {
							return h(l(e, t), t);
						}, t.ltrim = l, t.rtrim = h, t.convertSimple2RegExpPattern = function(e) {
							return e.replace(/[\-\\\{\}\+\?\|\^\$\.\,\[\]\(\)\#\s]/g, "\\$&").replace(/[\*]/g, ".*");
						}, t.stripWildcards = function(e) {
							return e.replace(/\*/g, "");
						}, t.createRegExp = function(e, t, i = {}) {
							if (!e) throw new Error("Cannot create regex from empty string");
							t || (e = a(e)), i.wholeWord && (/\B/.test(e.charAt(0)) || (e = "\\b" + e), /\B/.test(e.charAt(e.length - 1)) || (e += "\\b"));
							let s = "";
							return i.global && (s += "g"), i.matchCase || (s += "i"), i.multiline && (s += "m"), i.unicode && (s += "u"), new RegExp(e, s);
						}, t.regExpLeadsToEndlessLoop = function(e) {
							return "^" !== e.source && "^$" !== e.source && "$" !== e.source && "^\\s*$" !== e.source && !(!e.exec("") || 0 !== e.lastIndex);
						}, t.splitLines = function(e) {
							return e.split(/\r\n|\r|\n/);
						}, t.splitLinesIncludeSeparators = function(e) {
							const t = [], i = e.split(/(\r\n|\r|\n)/);
							for (let e = 0; e < Math.ceil(i.length / 2); e++) t.push(i[2 * e] + (i[2 * e + 1] ?? ""));
							return t;
						}, t.firstNonWhitespaceIndex = function(e) {
							for (let t = 0, i = e.length; t < i; t++) {
								const i = e.charCodeAt(t);
								if (i !== s.CharCode.Space && i !== s.CharCode.Tab) return t;
							}
							return -1;
						}, t.getLeadingWhitespace = function(e, t = 0, i = e.length) {
							for (let r = t; r < i; r++) {
								const i = e.charCodeAt(r);
								if (i !== s.CharCode.Space && i !== s.CharCode.Tab) return e.substring(t, r);
							}
							return e.substring(t, i);
						}, t.lastNonWhitespaceIndex = function(e, t = e.length - 1) {
							for (let i = t; i >= 0; i--) {
								const t = e.charCodeAt(i);
								if (t !== s.CharCode.Space && t !== s.CharCode.Tab) return i;
							}
							return -1;
						}, t.replaceAsync = function(e, t, i) {
							const s = [];
							let r = 0;
							for (const n of e.matchAll(t)) {
								if (s.push(e.slice(r, n.index)), void 0 === n.index) throw new Error("match.index should be defined");
								r = n.index + n[0].length, s.push(i(n[0], ...n.slice(1), n.index, e, n.groups));
							}
							return s.push(e.slice(r)), Promise.all(s).then(((e) => e.join("")));
						}, t.compare = function(e, t) {
							return e < t ? -1 : e > t ? 1 : 0;
						}, t.compareSubstring = c, t.compareIgnoreCase = function(e, t) {
							return d(e, t, 0, e.length, 0, t.length);
						}, t.compareSubstringIgnoreCase = d, t.isAsciiDigit = function(e) {
							return e >= s.CharCode.Digit0 && e <= s.CharCode.Digit9;
						}, t.isLowerAsciiLetter = u, t.isUpperAsciiLetter = function(e) {
							return e >= s.CharCode.A && e <= s.CharCode.Z;
						}, t.equalsIgnoreCase = function(e, t) {
							return e.length === t.length && 0 === d(e, t);
						}, t.startsWithIgnoreCase = function(e, t) {
							const i = t.length;
							return !(t.length > e.length) && 0 === d(e, t, 0, i);
						}, t.commonPrefixLength = function(e, t) {
							const i = Math.min(e.length, t.length);
							let s = 0;
							for (; s < i; s++) if (e.charCodeAt(s) !== t.charCodeAt(s)) return s;
							return i;
						}, t.commonSuffixLength = function(e, t) {
							const i = Math.min(e.length, t.length);
							let s;
							const r = e.length - 1, n = t.length - 1;
							for (s = 0; s < i; s++) if (e.charCodeAt(r - s) !== t.charCodeAt(n - s)) return s;
							return i;
						}, t.isHighSurrogate = _, t.isLowSurrogate = f, t.computeCodePoint = p, t.getNextCodePoint = g;
						const s = i(4869), r = i(8960), n = /{(\d+)}/g, o = /{([^}]+)}/g;
						function a(e) {
							return e.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
						}
						function l(e, t) {
							if (!e || !t) return e;
							const i = t.length;
							if (0 === i || 0 === e.length) return e;
							let s = 0;
							for (; e.indexOf(t, s) === s;) s += i;
							return e.substring(s);
						}
						function h(e, t) {
							if (!e || !t) return e;
							const i = t.length, s = e.length;
							if (0 === i || 0 === s) return e;
							let r = s, n = -1;
							for (; n = e.lastIndexOf(t, r - 1), -1 !== n && n + i === r;) {
								if (0 === n) return "";
								r = n;
							}
							return e.substring(0, r);
						}
						function c(e, t, i = 0, s = e.length, r = 0, n = t.length) {
							for (; i < s && r < n; i++, r++) {
								const s = e.charCodeAt(i), n = t.charCodeAt(r);
								if (s < n) return -1;
								if (s > n) return 1;
							}
							const o = s - i, a = n - r;
							return o < a ? -1 : o > a ? 1 : 0;
						}
						function d(e, t, i = 0, s = e.length, r = 0, n = t.length) {
							for (; i < s && r < n; i++, r++) {
								let o = e.charCodeAt(i), a = t.charCodeAt(r);
								if (o === a) continue;
								if (o >= 128 || a >= 128) return c(e.toLowerCase(), t.toLowerCase(), i, s, r, n);
								u(o) && (o -= 32), u(a) && (a -= 32);
								const l = o - a;
								if (0 !== l) return l;
							}
							const o = s - i, a = n - r;
							return o < a ? -1 : o > a ? 1 : 0;
						}
						function u(e) {
							return e >= s.CharCode.a && e <= s.CharCode.z;
						}
						function _(e) {
							return 55296 <= e && e <= 56319;
						}
						function f(e) {
							return 56320 <= e && e <= 57343;
						}
						function p(e, t) {
							return t - 56320 + (e - 55296 << 10) + 65536;
						}
						function g(e, t, i) {
							const s = e.charCodeAt(i);
							if (_(s) && i + 1 < t) {
								const t = e.charCodeAt(i + 1);
								if (f(t)) return p(s, t);
							}
							return s;
						}
						t.CodePointIterator = class {
							get offset() {
								return this._offset;
							}
							constructor(e, t = 0) {
								this._str = e, this._len = e.length, this._offset = t;
							}
							setOffset(e) {
								this._offset = e;
							}
							prevCodePoint() {
								const e = function(e, t) {
									const i = e.charCodeAt(t - 1);
									if (f(i) && t > 1) {
										const s = e.charCodeAt(t - 2);
										if (_(s)) return p(s, i);
									}
									return i;
								}(this._str, this._offset);
								return this._offset -= e >= r.Constants.UNICODE_SUPPLEMENTARY_PLANE_BEGIN ? 2 : 1, e;
							}
							nextCodePoint() {
								const e = g(this._str, this._len, this._offset);
								return this._offset += e >= r.Constants.UNICODE_SUPPLEMENTARY_PLANE_BEGIN ? 2 : 1, e;
							}
							eol() {
								return this._offset >= this._len;
							}
						}, t.noBreakWhitespace = "\xA0";
					},
					5015: (e, t) => {
						Object.defineProperty(t, "__esModule", { value: !0 }), t.MicrotaskDelay = void 0, t.MicrotaskDelay = Symbol("MicrotaskDelay");
					},
					8960: (e, t) => {
						var i;
						Object.defineProperty(t, "__esModule", { value: !0 }), t.Constants = void 0, t.toUint8 = function(e) {
							return e < 0 ? 0 : e > i.MAX_UINT_8 ? i.MAX_UINT_8 : 0 | e;
						}, t.toUint32 = function(e) {
							return e < 0 ? 0 : e > i.MAX_UINT_32 ? i.MAX_UINT_32 : 0 | e;
						}, function(e) {
							e[e.MAX_SAFE_SMALL_INTEGER = 1073741824] = "MAX_SAFE_SMALL_INTEGER", e[e.MIN_SAFE_SMALL_INTEGER = -1073741824] = "MIN_SAFE_SMALL_INTEGER", e[e.MAX_UINT_8 = 255] = "MAX_UINT_8", e[e.MAX_UINT_16 = 65535] = "MAX_UINT_16", e[e.MAX_UINT_32 = 4294967295] = "MAX_UINT_32", e[e.UNICODE_SUPPLEMENTARY_PLANE_BEGIN = 65536] = "UNICODE_SUPPLEMENTARY_PLANE_BEGIN";
						}(i || (t.Constants = i = {}));
					}
				}, t = {};
				function i(s) {
					var r = t[s];
					if (void 0 !== r) return r.exports;
					var n = t[s] = { exports: {} };
					return e[s].call(n.exports, n, n.exports, i), n.exports;
				}
				var s = {};
				return (() => {
					var e = s;
					Object.defineProperty(e, "__esModule", { value: !0 }), e.Terminal = void 0;
					const t = i(7721), r = i(1718), n = i(7150), o = i(3027), a = i(5101), l = i(6097), h = i(4335), c = ["cols", "rows"];
					let d = 0;
					class u extends n.Disposable {
						constructor(e) {
							super(), this._core = this._register(new r.CoreBrowserTerminal(e)), this._addonManager = this._register(new o.AddonManager()), this._publicOptions = { ...this._core.options };
							const t = (e) => this._core.options[e], i = (e, t) => {
								this._checkReadonlyOptions(e), this._core.options[e] = t;
							};
							for (const e in this._core.options) {
								const s = {
									get: t.bind(this, e),
									set: i.bind(this, e)
								};
								Object.defineProperty(this._publicOptions, e, s);
							}
						}
						_checkReadonlyOptions(e) {
							if (c.includes(e)) throw new Error(`Option "${e}" can only be set in the constructor`);
						}
						_checkProposedApi() {
							if (!this._core.optionsService.rawOptions.allowProposedApi) throw new Error("You must set the allowProposedApi option to true to use proposed API");
						}
						get onBell() {
							return this._core.onBell;
						}
						get onBinary() {
							return this._core.onBinary;
						}
						get onCursorMove() {
							return this._core.onCursorMove;
						}
						get onData() {
							return this._core.onData;
						}
						get onKey() {
							return this._core.onKey;
						}
						get onLineFeed() {
							return this._core.onLineFeed;
						}
						get onRender() {
							return this._core.onRender;
						}
						get onResize() {
							return this._core.onResize;
						}
						get onScroll() {
							return this._core.onScroll;
						}
						get onSelectionChange() {
							return this._core.onSelectionChange;
						}
						get onTitleChange() {
							return this._core.onTitleChange;
						}
						get onWriteParsed() {
							return this._core.onWriteParsed;
						}
						get element() {
							return this._core.element;
						}
						get parser() {
							return this._parser || (this._parser = new l.ParserApi(this._core)), this._parser;
						}
						get unicode() {
							return this._checkProposedApi(), new h.UnicodeApi(this._core);
						}
						get textarea() {
							return this._core.textarea;
						}
						get rows() {
							return this._core.rows;
						}
						get cols() {
							return this._core.cols;
						}
						get buffer() {
							return this._buffer || (this._buffer = this._register(new a.BufferNamespaceApi(this._core))), this._buffer;
						}
						get markers() {
							return this._checkProposedApi(), this._core.markers;
						}
						get modes() {
							const e = this._core.coreService.decPrivateModes;
							let t = "none";
							switch (this._core.coreMouseService.activeProtocol) {
								case "X10":
									t = "x10";
									break;
								case "VT200":
									t = "vt200";
									break;
								case "DRAG":
									t = "drag";
									break;
								case "ANY": t = "any";
							}
							return {
								applicationCursorKeysMode: e.applicationCursorKeys,
								applicationKeypadMode: e.applicationKeypad,
								bracketedPasteMode: e.bracketedPasteMode,
								insertMode: this._core.coreService.modes.insertMode,
								mouseTrackingMode: t,
								originMode: e.origin,
								reverseWraparoundMode: e.reverseWraparound,
								sendFocusMode: e.sendFocus,
								synchronizedOutputMode: e.synchronizedOutput,
								wraparoundMode: e.wraparound
							};
						}
						get options() {
							return this._publicOptions;
						}
						set options(e) {
							for (const t in e) this._publicOptions[t] = e[t];
						}
						blur() {
							this._core.blur();
						}
						focus() {
							this._core.focus();
						}
						input(e, t = !0) {
							this._core.input(e, t);
						}
						resize(e, t) {
							this._verifyIntegers(e, t), this._core.resize(e, t);
						}
						open(e) {
							this._core.open(e);
						}
						attachCustomKeyEventHandler(e) {
							this._core.attachCustomKeyEventHandler(e);
						}
						attachCustomWheelEventHandler(e) {
							this._core.attachCustomWheelEventHandler(e);
						}
						registerLinkProvider(e) {
							return this._core.registerLinkProvider(e);
						}
						registerCharacterJoiner(e) {
							return this._checkProposedApi(), this._core.registerCharacterJoiner(e);
						}
						deregisterCharacterJoiner(e) {
							this._checkProposedApi(), this._core.deregisterCharacterJoiner(e);
						}
						registerMarker(e = 0) {
							return this._verifyIntegers(e), this._core.registerMarker(e);
						}
						registerDecoration(e) {
							return this._checkProposedApi(), this._verifyPositiveIntegers(e.x ?? 0, e.width ?? 0, e.height ?? 0), this._core.registerDecoration(e);
						}
						hasSelection() {
							return this._core.hasSelection();
						}
						select(e, t, i) {
							this._verifyIntegers(e, t, i), this._core.select(e, t, i);
						}
						getSelection() {
							return this._core.getSelection();
						}
						getSelectionPosition() {
							return this._core.getSelectionPosition();
						}
						clearSelection() {
							this._core.clearSelection();
						}
						selectAll() {
							this._core.selectAll();
						}
						selectLines(e, t) {
							this._verifyIntegers(e, t), this._core.selectLines(e, t);
						}
						dispose() {
							super.dispose();
						}
						scrollLines(e) {
							this._verifyIntegers(e), this._core.scrollLines(e);
						}
						scrollPages(e) {
							this._verifyIntegers(e), this._core.scrollPages(e);
						}
						scrollToTop() {
							this._core.scrollToTop();
						}
						scrollToBottom() {
							this._core.scrollToBottom();
						}
						scrollToLine(e) {
							this._verifyIntegers(e), this._core.scrollToLine(e);
						}
						clear() {
							this._core.clear();
						}
						write(e, t) {
							this._core.write(e, t);
						}
						writeln(e, t) {
							this._core.write(e), this._core.write("\r\n", t);
						}
						paste(e) {
							this._core.paste(e);
						}
						refresh(e, t) {
							this._verifyIntegers(e, t), this._core.refresh(e, t);
						}
						reset() {
							this._core.reset();
						}
						clearTextureAtlas() {
							this._core.clearTextureAtlas();
						}
						loadAddon(e) {
							this._addonManager.loadAddon(this, e);
						}
						static get strings() {
							return {
								get promptLabel() {
									return t.promptLabel.get();
								},
								set promptLabel(e) {
									t.promptLabel.set(e);
								},
								get tooMuchOutput() {
									return t.tooMuchOutput.get();
								},
								set tooMuchOutput(e) {
									t.tooMuchOutput.set(e);
								}
							};
						}
						_verifyIntegers(...e) {
							for (d of e) if (d === 1 / 0 || isNaN(d) || d % 1 != 0) throw new Error("This API only accepts integers");
						}
						_verifyPositiveIntegers(...e) {
							for (d of e) if (d && (d === 1 / 0 || isNaN(d) || d % 1 != 0 || d < 0)) throw new Error("This API only accepts positive integers");
						}
					}
					e.Terminal = u;
				})(), s;
			})()));
		}));
		// src/client/TerminalView.tsx
		var import_addon_fit = require_addon_fit();
		var import_xterm = require_xterm();
		/** 侧边栏拖宽会连续触发尺寸变化：80ms 合并一次，既跟手又不至于每像素都 fit。 */
		const FIT_DEBOUNCE_MS = 80;
		/** 深色：宿主主题变量读不到时的回落色，也是 themeMode: "dark" 的配色。 */
		const DARK_PALETTE = {
			background: "#101418",
			foreground: "#d6dde4",
			cursor: "#7aa2f7",
			selectionBackground: "#2a3441"
		};
		/** 浅色：与 DSH 亮色主题同观感的黑白配。 */
		const LIGHT_PALETTE = {
			background: "#ffffff",
			foreground: "#1f2328",
			cursor: "#0969da",
			selectionBackground: "#cfe0f5"
		};
		/** follow 模式按顺序读这些宿主变量，取到第一个非空值就用它（变量名来自宿主 Web GUI 主题）。 */
		const FOLLOW_VARS = {
			background: ["--dsw-alias-bg-base", "--dsw-alias-bg-layer-1"],
			foreground: ["--dsw-alias-label-primary"],
			cursor: ["--dsw-alias-brand-primary", "--dsw-alias-label-secondary"],
			selectionBackground: ["--dsw-alias-interactive-bg-hover", "--dsw-alias-bg-layer-2"]
		};
		/** 依次尝试候选变量；一个都读不到就用 fallback。 */
		function firstVariable(style, names, fallback) {
			for (const name of names) {
				const value = style.getPropertyValue(name).trim();
				if (value !== "") return value;
			}
			return fallback;
		}
		/** follow：主题变量挂在 document.documentElement 上；读不到就回落深色，终端永远有可见配色。 */
		function followPalette() {
			if (typeof document === "undefined") return DARK_PALETTE;
			const style = getComputedStyle(document.documentElement);
			return {
				background: firstVariable(style, FOLLOW_VARS.background, DARK_PALETTE.background),
				foreground: firstVariable(style, FOLLOW_VARS.foreground, DARK_PALETTE.foreground),
				cursor: firstVariable(style, FOLLOW_VARS.cursor, DARK_PALETTE.cursor),
				selectionBackground: firstVariable(style, FOLLOW_VARS.selectionBackground, DARK_PALETTE.selectionBackground)
			};
		}
		/** themeMode → xterm 主题：custom 用给定四色，dark / light 用内置，follow 读宿主变量。 */
		function resolveTheme(appearance) {
			switch (appearance.themeMode) {
				case "dark": return DARK_PALETTE;
				case "light": return LIGHT_PALETTE;
				case "custom": return {
					background: appearance.background,
					foreground: appearance.foreground,
					cursor: appearance.cursor,
					selectionBackground: appearance.selectionBackground
				};
				case "follow": return followPalette();
			}
		}
		/** 把外观写进活着的 terminal：5 个 options 与契约字段一一对应。 */
		function applyAppearance(terminal, appearance) {
			terminal.options.fontFamily = appearance.fontFamily;
			terminal.options.fontSize = appearance.fontSize;
			terminal.options.lineHeight = appearance.lineHeight;
			terminal.options.letterSpacing = appearance.letterSpacing;
			terminal.options.theme = resolveTheme(appearance);
		}
		/** 终端视图：xterm 只认 /api/uniterminal/ws/:id 的 JSON 消息协议（input / resize / data）。 */
		function TerminalView({ sessionId, wsUrl, onNotice, appearance }) {
			const hostRef = (0, react.useRef)(null);
			/** 终端与 fit 单独存 ref：外观走另一条 effect，改外观绝不能重建终端（会断 WS、丢回滚）。 */
			const terminalRef = (0, react.useRef)(null);
			const fitRef = (0, react.useRef)(null);
			/** 已经应用到终端上的外观：建终端时读它，变化时用来判断要不要重新 fit。 */
			const appearanceRef = (0, react.useRef)(appearance);
			(0, react.useEffect)(() => {
				const host = hostRef.current;
				if (host === null) return;
				ensureUniterminalCss();
				const terminal = new import_xterm.Terminal({
					convertEol: true,
					scrollback: 5e3
				});
				const fit = new import_addon_fit.FitAddon();
				terminal.loadAddon(fit);
				const initialAppearance = appearanceRef.current;
				if (initialAppearance !== void 0) applyAppearance(terminal, initialAppearance);
				terminalRef.current = terminal;
				fitRef.current = fit;
				terminal.open(host);
				const fitNow = () => {
					try {
						fit.fit();
						terminal.refresh(0, terminal.rows - 1);
					} catch {}
				};
				let fitTimer;
				const scheduleFit = () => {
					if (fitTimer !== void 0) clearTimeout(fitTimer);
					fitTimer = setTimeout(() => {
						fitTimer = void 0;
						fitNow();
					}, FIT_DEBOUNCE_MS);
				};
				fitNow();
				terminal.focus();
				const socket = new WebSocket(wsUrl);
				reportClient("client.ws-open", {
					sessionId,
					url: socket.url
				});
				socket.onopen = () => {
					reportClient("client.ws-opened", { sessionId });
					socket.send(JSON.stringify({
						type: "resize",
						cols: terminal.cols,
						rows: terminal.rows
					}));
				};
				socket.binaryType = "arraybuffer";
				socket.onmessage = (event) => {
					if (typeof event.data !== "string") {
						if (event.data instanceof ArrayBuffer) terminal.write(new Uint8Array(event.data));
						return;
					}
					let message;
					try {
						message = JSON.parse(event.data);
					} catch {
						return;
					}
					if (message.type === "data" && message.data !== void 0) terminal.write(Uint8Array.from(atob(message.data), (char) => char.charCodeAt(0)));
				};
				socket.onerror = () => {
					reportClient("client.ws-error", {
						sessionId,
						readyState: socket.readyState
					});
					onNotice("终端连接失败");
				};
				socket.onclose = (event) => {
					reportClient("client.ws-closed", {
						sessionId,
						code: event.code,
						reason: event.reason,
						wasClean: event.wasClean
					});
					onNotice("终端连接已断开");
				};
				const dataSubscription = terminal.onData((chunk) => {
					if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify({
						type: "input",
						data: chunk
					}));
				});
				const resizeSubscription = terminal.onResize(({ cols, rows }) => {
					if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify({
						type: "resize",
						cols,
						rows
					}));
				});
				const observer = new ResizeObserver(() => scheduleFit());
				observer.observe(host);
				const onWindowResize = () => scheduleFit();
				window.addEventListener("resize", onWindowResize);
				return () => {
					observer.disconnect();
					if (fitTimer !== void 0) {
						clearTimeout(fitTimer);
						fitTimer = void 0;
					}
					window.removeEventListener("resize", onWindowResize);
					dataSubscription.dispose();
					resizeSubscription.dispose();
					terminalRef.current = null;
					fitRef.current = null;
					socket.close();
					terminal.dispose();
				};
			}, [
				sessionId,
				wsUrl,
				onNotice
			]);
			(0, react.useEffect)(() => {
				const terminal = terminalRef.current;
				if (terminal === null || appearance === void 0) return;
				const previous = appearanceRef.current;
				appearanceRef.current = appearance;
				applyAppearance(terminal, appearance);
				const metricsChanged = previous === void 0 || previous.fontFamily !== appearance.fontFamily || previous.fontSize !== appearance.fontSize || previous.lineHeight !== appearance.lineHeight || previous.letterSpacing !== appearance.letterSpacing;
				const fit = fitRef.current;
				if (!metricsChanged || fit === null) return;
				try {
					fit.fit();
					terminal.refresh(0, terminal.rows - 1);
				} catch {}
			}, [appearance]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				ref: hostRef,
				className: "uniterminal-terminal"
			});
		}
		// src/client/ui.ts
		/**
		* 共享的控件样式。
		*
		* ## 为什么样式常量要共用一份
		*
		* TunnelPanel 与 AppearancePanel 各写了一份几乎一样的 SELECT_STYLE：
		* 两处都在手写"和面板按钮同一个观感"的下拉框（padding / font / color /
		* background / border / borderRadius），改一处就得记得改另一处——
		* 而 select 不在 tab.module.css 的覆盖范围内，改 CSS 根本救不了它。
		*
		* 这里导出**一份**，取值与现状逐字一致（见 test/client/api.test.ts 的锁定断言），
		* 下一轮把两个面板改成导入即可，界面观感不会变。
		*/
		/** select 不在 tab.module.css 的样式覆盖范围内，这里按同样的观感内联。 */
		const SELECT_STYLE = {
			padding: "4px 6px",
			font: "inherit",
			color: "inherit",
			background: "transparent",
			border: "1px solid var(--ut-border)",
			borderRadius: 4
		};
		// src/client/TunnelPanel.tsx
		const TUNNELS_ENDPOINT = "/api/uniterminal/tunnels";
		const TUNNEL_STOP_ENDPOINT = "/api/uniterminal/tunnels/stop";
		/** 后端只接受回环监听：界面不给改的机会，也不替用户猜别的值。 */
		const BIND_HOST = "127.0.0.1";
		const BIND_HOST_NOTE = "只监听本机回环，局域网其他机器无法访问";
		/** -R 的远端监听在停止隧道时撤不掉（只有会话关闭才回收），必须让用户知道。 */
		const REMOTE_RELEASE_NOTE = "远端端口在会话关闭时才会释放";
		const SOCKS_NO_DEST_NOTE = "动态代理无需目标：目标由每个 SOCKS5 请求自己决定";
		/**
		* 隧道模式的**唯一一份**定义：下拉选项与列表里的模式名都从这里取。
		* 原来 MODE_LABEL 与 MODE_OPTIONS 各写一遍同样的文案，改一处漏一处就会漂移。
		*/
		const MODE_OPTIONS = [
			{
				value: "local",
				label: "本地转发 -L"
			},
			{
				value: "remote",
				label: "远程转发 -R"
			},
			{
				value: "socks",
				label: "动态 SOCKS5 -D"
			}
		];
		/** 列表里的模式名：从下拉选项推导，显示文本与选项逐字一致。 */
		const MODE_LABEL = Object.fromEntries(MODE_OPTIONS.map((option) => [option.value, option.label]));
		const asMode = (value) => value === "remote" || value === "socks" ? value : "local";
		/** 1..65535 的整数端口；非法返回 undefined，由调用方给出文案（不发请求）。 */
		function parsePort(text) {
			const raw = text.trim();
			if (!/^\d+$/.test(raw)) return void 0;
			const value = Number(raw);
			if (!Number.isInteger(value) || value < 1 || value > 65535) return void 0;
			return value;
		}
		/** 建好后可直接复制的地址：本地监听（-D 是 SOCKS5 代理入口）。 */
		const addressOf = (tunnel) => tunnel.bindHost + ":" + String(tunnel.bindPort);
		const targetOf = (tunnel) => tunnel.destHost === null || tunnel.destPort === null ? "—" : tunnel.destHost + ":" + String(tunnel.destPort);
		/**
		* 隧道面板（M3-4b）：只看/只建本会话的 -L / -R / -D 转发，后端 engine/tunnel.ts 已就绪。
		* 所有 JSON 请求都走共享的 api.ts（失败是结构化的，永不抛错）；端口在这里先校验一遍，非法就不发请求。
		*/
		function TunnelPanel({ sessionId }) {
			const [tunnels, setTunnels] = (0, react.useState)([]);
			const [loading, setLoading] = (0, react.useState)(false);
			const [listError, setListError] = (0, react.useState)(void 0);
			const [reloadKey, setReloadKey] = (0, react.useState)(0);
			const [stoppingId, setStoppingId] = (0, react.useState)(void 0);
			const [mode, setMode] = (0, react.useState)("local");
			const [bindPortText, setBindPortText] = (0, react.useState)("");
			const [destHostText, setDestHostText] = (0, react.useState)("127.0.0.1");
			const [destPortText, setDestPortText] = (0, react.useState)("");
			const [busy, setBusy] = (0, react.useState)(false);
			const [formError, setFormError] = (0, react.useState)(void 0);
			/** 刚建好的那条：地址要能一眼看到并复制。 */
			const [created, setCreated] = (0, react.useState)(void 0);
			const [copyNotice, setCopyNotice] = (0, react.useState)(void 0);
			(0, react.useEffect)(() => {
				let cancelled = false;
				setLoading(true);
				setListError(void 0);
				(async () => {
					try {
						const res = await api.get(TUNNELS_ENDPOINT);
						if (cancelled) return;
						if (!res.ok) {
							setTunnels([]);
							setListError(res.error.message);
							return;
						}
						setTunnels(res.data.tunnels ?? []);
					} catch (caught) {
						if (!cancelled) {
							setTunnels([]);
							setListError(String(caught));
						}
					} finally {
						if (!cancelled) setLoading(false);
					}
				})();
				return () => {
					cancelled = true;
				};
			}, [sessionId, reloadKey]);
			async function copyAddress(address) {
				try {
					await navigator.clipboard.writeText(address);
					setCopyNotice("已复制 " + address);
				} catch {
					setCopyNotice("复制失败：请手动选中地址复制");
				}
			}
			/** 建立一条隧道：端口与目标先在前端校验，非法时一个请求都不发。 */
			async function createTunnel() {
				if (busy) return;
				setFormError(void 0);
				setCopyNotice(void 0);
				setCreated(void 0);
				const bindPort = parsePort(bindPortText);
				if (bindPort === void 0) {
					setFormError((mode === "remote" ? "远端监听端口" : "本地端口") + "必须是 1..65535 之间的整数");
					return;
				}
				let destHost;
				let destPort;
				if (mode !== "socks") {
					const host = destHostText.trim();
					if (host === "" || /\s/.test(host)) {
						setFormError("目标主机必须是主机名或 IP（不能为空、不能含空白）");
						return;
					}
					destHost = host;
					destPort = parsePort(destPortText);
					if (destPort === void 0) {
						setFormError("目标端口必须是 1..65535 之间的整数");
						return;
					}
				}
				const body = {
					sessionId,
					mode,
					bindHost: BIND_HOST,
					bindPort
				};
				if (destHost !== void 0 && destPort !== void 0) {
					body.destHost = destHost;
					body.destPort = destPort;
				}
				setBusy(true);
				try {
					const res = await api.post(TUNNELS_ENDPOINT, body);
					if (!res.ok) {
						setFormError(res.error.message);
						return;
					}
					const tunnel = res.data.tunnel;
					if (tunnel === void 0) {
						reportClient("client.tunnel-create-failed", { reason: "missing-tunnel" });
						setFormError("建立失败：服务返回异常，请重试");
						return;
					}
					setCreated(tunnel);
					setBindPortText("");
					setDestPortText("");
					setReloadKey((key) => key + 1);
				} catch (caught) {
					setFormError(String(caught));
				} finally {
					setBusy(false);
				}
			}
			async function stopTunnel(id) {
				if (stoppingId !== void 0) return;
				setStoppingId(id);
				setListError(void 0);
				setCopyNotice(void 0);
				try {
					const res = await api.post(TUNNEL_STOP_ENDPOINT, { id });
					if (!res.ok) {
						setListError(res.error.message);
						return;
					}
					setCreated((current) => current !== void 0 && current.id === id ? void 0 : current);
					setReloadKey((key) => key + 1);
				} catch (caught) {
					setListError(String(caught));
				} finally {
					setStoppingId(void 0);
				}
			}
			const visible = tunnels.filter((tunnel) => tunnel.sessionId === sessionId);
			const bindPortLabel = mode === "remote" ? "远端监听端口" : "本地端口";
			const destHostLabel = mode === "remote" ? "本地目标主机" : "目标主机";
			const destPortLabel = mode === "remote" ? "本地目标端口" : "目标端口";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "uniterminal-col-gap uniterminal-flex-auto uniterminal-fill",
				style: { overflow: "auto" },
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-row",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-body uniterminal-strong",
								children: "本次会话的隧道"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: loading || stoppingId !== void 0,
								onClick: () => setReloadKey((key) => key + 1),
								children: "刷新"
							}),
							loading && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-hint",
								children: "加载中…"
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-fixed",
						style: {
							border: "1px solid var(--ut-border)",
							borderRadius: 4,
							overflow: "auto",
							maxHeight: 220
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-small",
								style: {
									display: "flex",
									gap: 8,
									padding: "4px 8px",
									opacity: .7,
									borderBottom: "1px solid var(--ut-border)"
								},
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-col-mode",
										children: "模式"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-col-local",
										children: "本地地址"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-grow",
										children: "目标"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-col-state",
										children: "状态"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-right uniterminal-col-state",
										children: "操作"
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								...noticeLiveProps("error"),
								className: "uniterminal-live",
								children: listError !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "uniterminal-notice uniterminal-break",
									style: { padding: 8 },
									children: listError
								})
							}),
							listError === void 0 && !loading && visible.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "uniterminal-hint",
								style: { padding: 8 },
								children: "本次会话还没有隧道"
							}),
							visible.map((tunnel) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-row",
								style: {
									padding: "4px 8px",
									borderBottom: "1px solid rgba(128, 128, 128, 0.16)"
								},
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-col-mode",
										children: MODE_LABEL[tunnel.mode]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "uniterminal-ellipsis uniterminal-col-local",
										children: [addressOf(tunnel), tunnel.mode === "remote" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "uniterminal-hint",
											children: "（服务端监听）"
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-grow uniterminal-ellipsis",
										title: tunnel.mode === "socks" ? SOCKS_NO_DEST_NOTE : void 0,
										children: targetOf(tunnel)
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-col-state",
										children: tunnel.state === "active" ? "运行中" : "已停止"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-col-state",
										style: {
											display: "flex",
											justifyContent: "flex-end"
										},
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											style: { padding: "1px 6px" },
											disabled: stoppingId !== void 0 || tunnel.state !== "active",
											onClick: () => void stopTunnel(tunnel.id),
											children: "停止"
										})
									})
								]
							}, tunnel.id))
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-col-gap",
						style: {
							borderTop: "1px solid rgba(128, 128, 128, 0.16)",
							paddingTop: 8
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-body uniterminal-strong",
								children: "新建隧道"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["模式", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								style: {
									...SELECT_STYLE,
									padding: 0,
									border: "none",
									alignSelf: "flex-start",
									minWidth: 180,
									pointerEvents: busy ? "none" : void 0,
									opacity: busy ? .5 : void 0
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SelectField, {
									label: "模式",
									value: mode,
									options: MODE_OPTIONS,
									onChange: (value) => {
										if (busy) return;
										setMode(asMode(value));
										setFormError(void 0);
										setCopyNotice(void 0);
									}
								})
							})] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["监听地址（固定）", /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-row uniterminal-wrap",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									value: BIND_HOST,
									readOnly: true,
									"aria-readonly": "true",
									style: {
										width: 140,
										opacity: .8
									}
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "uniterminal-hint",
									children: BIND_HOST_NOTE
								})]
							})] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [bindPortLabel, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								value: bindPortText,
								disabled: busy,
								inputMode: "numeric",
								placeholder: "例如 8080",
								style: { width: 140 },
								onChange: (event) => setBindPortText(event.target.value)
							})] }),
							mode === "remote" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "uniterminal-hint",
								children: [REMOTE_RELEASE_NOTE, "（后端限制：会话级的远端监听撤不掉）"]
							}),
							mode === "socks" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "uniterminal-hint",
								children: SOCKS_NO_DEST_NOTE
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [destHostLabel, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								value: destHostText,
								disabled: busy,
								placeholder: "例如 10.0.0.5 或 db.internal",
								onChange: (event) => setDestHostText(event.target.value)
							})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [destPortLabel, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								value: destPortText,
								disabled: busy,
								inputMode: "numeric",
								placeholder: "例如 5432",
								style: { width: 140 },
								onChange: (event) => setDestPortText(event.target.value)
							})] })] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: busy,
								onClick: () => void createTunnel(),
								children: busy ? "建立中…" : "建立隧道"
							}),
							created !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-row uniterminal-wrap uniterminal-body",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "已建立，可直接复制：" }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
										style: {
											fontFamily: "monospace",
											userSelect: "text"
										},
										children: addressOf(created)
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										style: { padding: "1px 6px" },
										onClick: () => void copyAddress(addressOf(created)),
										children: "复制地址"
									}),
									copyNotice !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-hint",
										children: copyNotice
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								...noticeLiveProps("error"),
								className: "uniterminal-live",
								children: formError !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "uniterminal-notice",
									children: formError
								})
							})
						]
					})
				]
			});
		}
		// src/client/UniterminalTab.tsx
		/** 连接进度文案的地址部分：user@host:port，缺哪段就省哪段。 */
		function connectTargetText(user, host, port) {
			return (user === "" ? "" : user + "@") + host + ":" + port;
		}
		/** 孤儿会话那一行的地址文案：user@host:port，缺哪段就省哪段。 */
		function sessionEndpointText(session) {
			const user = session.user === void 0 || session.user === "" ? "" : session.user + "@";
			const host = session.host === void 0 || session.host === "" ? "(未知主机)" : session.host;
			return session.port === void 0 ? user + host : user + host + ":" + String(session.port);
		}
		/** 创建时间：取不到或不是有限数就留空，绝不让一行坏数据把整块列表打断。 */
		function sessionCreatedText(createdAt) {
			if (createdAt === void 0 || !Number.isFinite(createdAt)) return "";
			const date = new Date(createdAt);
			return Number.isNaN(date.getTime()) ? "" : date.toLocaleString();
		}
		const orphanSummary = (count) => "发现 " + String(count) + " 个未接管的会话";
		/** 与 routes.ts 的两条 D10 文案对应：命中就翻译成用户能照做的动作。 */
		const PASSWORD_REQUIRED = "password required";
		const VAULT_LOCKED = "vault is locked";
		/** 与 routes.ts 的两条私钥文案对应；后端原文里已经带上了「切回密码 + 保存配置」这条出路。 */
		const IDENTITY_NOT_READABLE = "私钥文件读不到";
		const NO_PRIVATE_KEY = "no private key configured";
		/** 私钥类失败的用户文案；命中不到返回 undefined，由调用点沿用后端原文。 */
		function mapKeyAuthError(message) {
			if (message.includes(IDENTITY_NOT_READABLE)) return message;
			if (message.includes(NO_PRIVATE_KEY)) return "尚未配置私钥：请填写路径或粘贴私钥内容";
		}
		const SECURITY_CLEAR_ENDPOINT = "/api/uniterminal/security/clear-legacy";
		/** 横幅标题：只陈述事实（旧格式已停用），不提任何已取消的能力。 */
		const LEGACY_BANNER_TITLE = "旧版凭据文件（该格式已停用）";
		const CLEAR_LEGACY_LABEL = "清理旧版凭据（不影响已保存的密码）";
		const CLEAR_LEGACY_NOTE = "旧版凭据文件已停用，不能再被读取。清理只删掉那个旧文件；明文库里已记住的密码不受影响。";
		const CLEAR_LEGACY_CONFIRM = "将删除旧版凭据文件。旧档里读不出来的那份密码需要重新输入一次，明文库里已记住的密码不受影响。确定清理吗？";
		/**
		* 凭据存在哪：常驻表单页的那一句小字，**按后端变化**。
		*
		* - 文件后端：验收单锁定的那句原文——那时密码确实在本机文件里，这句判据不许被改写；
		* - 系统密码箱：密码交给操作系统保管（服务端按平台给一句准确的话）；
		* - 降级：密码箱这一刻用不了，已临时改用本机文件保存。
		*
		* 「加密」「主密码」「解锁」「锁定」这四个词**不许出现在界面文案里**
		* （docs/acceptance-m2a.md 判据 3）——描述的是操作系统密码箱，不是本插件自造的档位。
		*/
		const PLAIN_STORAGE_NOTE = "密码以明文保存在本机凭据文件，受 Windows 账户权限保护";
		/** 降级时的那一句：如实告诉用户"为什么现在不在密码箱里"。 */
		const STORAGE_DEGRADED_NOTE = "系统密码箱暂时不可用，已临时改用本机文件保存";
		/** 服务端没给出具体平台时的一句兜底。 */
		const STORAGE_KEYCHAIN_NOTE = "密码保存在系统密码箱";
		/** 宿主拒绝未知指纹时的旧文案形态，见 store/known-hosts.ts 的 decideHostKey。 */
		const UNKNOWN_HOST_KEY = /unknown host key for (.+):(\d+) \(([^)]+)\)/;
		/**
		* 未知主机指纹：两段式。
		*
		* ① 结构化字段优先：后端把 hostkey 的 error 文案改成了中文，正则再也匹配不上，
		*    host / port / fingerprint 三元组才是可靠来源（宿主在 code === "hostkey" 时才给这三个字段）。
		* ② 读不到才退回旧正则：兼容只回英文原文的老宿主——这段必须留着，不能删。
		*
		* 三者缺一不可：缺任何一个都返回 undefined，界面上就不出现「信任该主机并重试」按钮。
		*/
		function parseUnknownHostKey(payload) {
			const structured = structuredHostKey(payload);
			if (structured !== void 0) return structured;
			return messageHostKey(typeof payload?.error === "string" ? payload.error : "");
		}
		/** 结构化三元组：host 非空字符串、port 是数字或可转的数字串、fingerprint 非空字符串。 */
		function structuredHostKey(payload) {
			if (payload === void 0) return void 0;
			const host = typeof payload.host === "string" ? payload.host.trim() : "";
			const fingerprint = typeof payload.fingerprint === "string" ? payload.fingerprint.trim() : "";
			if (host === "" || fingerprint === "") return void 0;
			const port = hostPortNumber(payload.port);
			if (port === void 0) return void 0;
			return {
				host,
				port,
				fingerprint
			};
		}
		/** port 允许数字，也允许能转成数字的数字串；转不成就不算结构化三元组。 */
		function hostPortNumber(value) {
			if (typeof value === "number") return Number.isFinite(value) ? value : void 0;
			if (typeof value === "string") {
				const trimmed = value.trim();
				if (trimmed === "") return void 0;
				const parsed = Number(trimmed);
				return Number.isFinite(parsed) ? parsed : void 0;
			}
		}
		/**
		* 建会话请求里的跳板链（P0-9）：存档里的 proxyJump 原样透传成请求里的 proxyChain。
		*
		* - 字段名必须是 proxyChain：宿主只认这个名字（routes.ts 的 parseProfile 读的就是它）；
		* - 只有非空数组才带：绝不发空数组——后端缺省即直连（与主机列表保存档案时的做法一致）；
		* - 原样透传：跳板项就是 "user@host:port" 字符串，客户端不重新拼；
		* - 手动连接没有跳板链（selected 为空），返回 undefined = 请求里不带这个字段。
		*/
		function proxyChainFor(profile) {
			const hops = profile?.proxyJump;
			if (hops === void 0 || hops.length === 0) return void 0;
			return hops;
		}
		/**
		* 复制会话的跳板链：快照里的 proxyJump 原样转成请求里的 proxyChain。
		*
		* 与主路（proxyChainFor）同一个约定：
		* - 字段名必须是 proxyChain（宿主只认它，routes.ts 的 parseProfile 读的就是它）；
		* - 只有非空数组才带：绝不发空数组，后端缺省即直连；
		* - 原样透传：跳板项就是 "user@host:port" 字符串，客户端不重新拼。
		*
		* 快照本身已经过白名单校验（sanitizeProfileSnapshot），这里再挡一次：
		* 手改过的存档里混进非字符串项就当没有跳板链，绝不把坏链发给宿主。
		*/
		function snapshotProxyChainFor(snapshot) {
			const hops = snapshot?.proxyJump;
			if (!Array.isArray(hops) || hops.length === 0) return void 0;
			for (const hop of hops) if (typeof hop !== "string" || hop.trim() === "") return void 0;
			return hops;
		}
		/** 旧宿主：只有英文原文，从原文里抠三元组。 */
		function messageHostKey(message) {
			const matched = UNKNOWN_HOST_KEY.exec(message);
			if (matched === null) return void 0;
			const host = matched[1];
			const port = matched[2];
			const fingerprint = matched[3];
			if (host === void 0 || port === void 0 || fingerprint === void 0) return void 0;
			const parsed = hostPortNumber(port);
			if (parsed === void 0) return void 0;
			return {
				host,
				port: parsed,
				fingerprint
			};
		}
		/**
		* 初始会话集（M9-4）：本机原生右栏只给插件一个不透明标签，所以改成一个标签里装多条会话。
		* 两条来源：旧版本遗留的会话标签（标签 id 就是会话 id）把它自己那条当成会话栏的第一条；
		* 其余情况读本标签的会话集存档，刷新后照样接得回来。
		*/
		function initialSessionSet(tabId, legacyId, legacyProfile) {
			if (legacyId !== void 0) {
				const entry = {
					id: legacyId,
					title: snapshotTitle(legacyProfile ?? {}, "SSH 会话")
				};
				if (legacyProfile !== void 0) entry.profile = legacyProfile;
				return {
					entries: [entry],
					activeId: legacyId
				};
			}
			return readPersistedSessionSet(tabId) ?? { entries: [] };
		}
		/** 宿主回报的一条会话 → ws 回环地址；缺字段一律当作「这条接不回来」。 */
		function sessionWsUrl(session) {
			const endpoint = session.ws;
			if (endpoint?.host === void 0 || endpoint.port === void 0 || endpoint.path === void 0) return void 0;
			return "ws://" + endpoint.host + ":" + String(endpoint.port) + endpoint.path;
		}
		/**
		* 给一条刚建立的连接补开 Agent 通道：同一个 profile 再开一条 SSH 会话（独立 PTY），
		* 由宿主标记 channel=agent，Agent 的工具只认这条通道。
		*/
		async function requestAgentChannel(profileRequest) {
			try {
				const res = await api.post("/api/uniterminal/sessions", {
					profile: profileRequest,
					channel: "agent"
				});
				if (!res.ok) return {
					ok: false,
					message: res.error.message
				};
				const id = res.data.session?.id;
				const wsUrl = sessionWsUrl({ ws: res.data.ws });
				if (id === void 0 || wsUrl === void 0) return {
					ok: false,
					message: "服务返回异常，请重试"
				};
				return {
					ok: true,
					id,
					wsUrl
				};
			} catch (error) {
				return {
					ok: false,
					message: String(error)
				};
			}
		}
		/** 会话标签的标题：user@host:port，缺哪段就省哪段。 */
		/**
		* 会话标题：**优先用主机配置里的名字**（用户实报：标签上显示 root@ip:22，而不是他配的 "xxx-AI_Agent"）。
		* 名字缺失才退回 user@host:port；两者都没有才用兜底文案。
		*/
		function snapshotTitle(snapshot, fallback) {
			const name = snapshot.name === void 0 ? "" : snapshot.name.trim();
			if (name !== "") return name;
			const user = snapshot.user === void 0 || snapshot.user === "" ? "" : snapshot.user + "@";
			const host = snapshot.host ?? "";
			const port = snapshot.port === void 0 ? "" : ":" + String(snapshot.port);
			const text = user + host + port;
			return text === "" ? fallback : text;
		}
		/**
		* 右栏标签：本插件自己画一条会话栏，一个标签里同时跑多条会话（M9-4）。
		*
		* 会话集是纯数据（tab-state.ts 的 SessionSet），组件只负责把它画出来——
		* 关键是每条会话的终端**只隐藏、不卸载**：卸载会丢终端缓冲与 socket，切回来要重放。
		*/
		function UniterminalTab(props = {}) {
			/**
			* 旧版本把会话身份放在标签 id 里（`uniterminal:<sessionId>`）。那条路已证明不可行
			* （原生右栏只给一个不透明 id），保留解析只为接回遗留标签：它那条会话就是会话栏里的第一条。
			*/
			const legacySessionId = parseSessionIdFromTabId(props.tab?.id);
			/** 会话集存档按标签 id 分开：每个侧边栏标签有自己的会话栏。 */
			const tabId = typeof props.tab?.id === "string" ? props.tab.id : "";
			/** 非活动标签必须停掉轮询：宿主会同时保留多个标签，看不见的那些不该继续打扰服务器。 */
			const tabVisible = props.visible !== false;
			const [legacyProfile] = (0, react.useState)(() => legacySessionId === void 0 ? void 0 : parseSessionTabMeta(props.tab?.meta) ?? readProfileSnapshot(legacySessionId));
			/** 会话栏的全部状态：条目顺序就是显示顺序，activeId 是当前会话。 */
			const [sessions, setSessions] = (0, react.useState)(() => initialSessionSet(tabId, legacySessionId, legacyProfile));
			const activeId = sessions.activeId;
			const activeEntry = sessions.entries.find((entry) => entry.id === activeId);
			/** 启动器（主机列表 / 连接表单）是否占着主区域；会话一条都不卸载，只是被藏起来。 */
			const [launcherOpen, setLauncherOpen] = (0, react.useState)(() => sessions.entries.length === 0);
			const launcherVisible = launcherOpen || sessions.entries.length === 0;
			/** 「接回会话」的重试计数：变化即重新向宿主索取一次地址。 */
			const [reattachKey, setReattachKey] = (0, react.useState)(0);
			/** 「复制会话」请求中：按钮禁用，防止连点开出两条连接。 */
			const [duplicating, setDuplicating] = (0, react.useState)(false);
			const [view, setView] = (0, react.useState)("list");
			/**
			* 会话栏空了就回主机列表。
			* 断开最后一条会话时 launcherVisible 会重新变成 true，但 view 还停在 "form"，
			* 于是用户被扔回「刚才那台主机的连接表单」——那不是他点的东西（用户实报）。
			*/
			(0, react.useEffect)(() => {
				if (sessions.entries.length === 0) setView("list");
			}, [sessions.entries.length]);
			const [refreshKey, setRefreshKey] = (0, react.useState)(0);
			const [selected, setSelected] = (0, react.useState)(void 0);
			const [selectedRemembered, setSelectedRemembered] = (0, react.useState)(false);
			/** 左侧「会话连接」里显示的已保存连接；从 /profiles 读取，不含凭据。 */
			const [savedProfiles, setSavedProfiles] = (0, react.useState)([]);
			const [profilesKey, setProfilesKey] = (0, react.useState)(0);
			const [pendingDeleteProfile, setPendingDeleteProfile] = (0, react.useState)(void 0);
			/** 点「连接」后先走 selectHost 把表单状态铺好，下一次渲染的 effect 再调用 connect。 */
			const pendingAutoConnect = (0, react.useRef)(false);
			/** 左侧连接卡上正在连接的那一条。 */
			const [connectingProfileId, setConnectingProfileId] = (0, react.useState)(void 0);
			/** 连接失败后留在连接卡上的提示；下一次连接开始即清掉。 */
			const [connectionFailure, setConnectionFailure] = (0, react.useState)(void 0);
			const wasConnecting = (0, react.useRef)(false);
			/** 左侧「＋ 添加」菜单（详情展开）与请求主机列表表单用的序号。 */
			const savedAddMenuRef = (0, react.useRef)(null);
			const [hostListAddRequest, setHostListAddRequest] = (0, react.useState)(void 0);
			const addSeqRef = (0, react.useRef)(0);
			(0, react.useEffect)(() => {
				let cancelled = false;
				(async () => {
					try {
						const res = await api.get("/api/uniterminal/profiles");
						if (!cancelled && res.ok) setSavedProfiles(Array.isArray(res.data.profiles) ? res.data.profiles : []);
					} catch {}
				})();
				return () => {
					cancelled = true;
				};
			}, [
				launcherVisible,
				refreshKey,
				profilesKey,
				sessions.entries.length
			]);
			(0, react.useEffect)(() => {
				if (!pendingAutoConnect.current) return;
				pendingAutoConnect.current = false;
				connect();
			});
			/**
			* 一次性提示走共享模型（notice.ts）：成功是绿、失败是红，6 秒过期规则由那一个来源统一负责。
			* 「终端连接已断开」这类信息会一直挂在标题下，久看成干扰；真正需要长期呈现的是状态本身
			* （终端还在、会话栏还在），不是这句一次性的提示。
			*/
			const { notice, setNotice, setOk, clear } = useNotice();
			(0, react.useEffect)(() => {
				const onError = (event) => {
					reportClient("client.error", { message: String(event.message).slice(0, 200) });
				};
				const onRejection = (event) => {
					reportClient("client.unhandled-rejection", { reason: String(event.reason).slice(0, 200) });
				};
				window.addEventListener("error", onError);
				window.addEventListener("unhandledrejection", onRejection);
				return () => {
					window.removeEventListener("error", onError);
					window.removeEventListener("unhandledrejection", onRejection);
				};
			}, []);
			const [pendingTrust, setPendingTrust] = (0, react.useState)(void 0);
			const [connecting, setConnecting] = (0, react.useState)(false);
			/** 连接真正结束（connecting true→false）后，按会话是否有存活条目决定成功或失败。 */
			(0, react.useEffect)(() => {
				const finished = wasConnecting.current && !connecting;
				wasConnecting.current = connecting;
				if (!finished) return;
				const id = connectingProfileId;
				if (id === void 0) return;
				const live = sessions.entries.some((entry) => entry.profile?.id === id && entry.ended !== true);
				setConnectionFailure(live ? void 0 : {
					id,
					message: notice?.kind === "error" ? notice.text : "连接失败，请重试"
				});
				setConnectingProfileId(void 0);
			}, [
				connecting,
				connectingProfileId,
				notice,
				sessions.entries
			]);
			const connectCountdown = useConnectCountdown(connecting);
			/** 当前会话的视图（M3-4a/4b）：默认终端；「文件」复用同一会话的 SFTP，「隧道」看本会话的端口转发。 */
			const [paneView, setPaneView] = (0, react.useState)("terminal");
			/** 待确认断开的会话：× 与「断开连接」都先问一句，避免误触把会话关掉。 */
			const [pendingClose, setPendingClose] = (0, react.useState)();
			/** 确认弹框居中用的锚点：整个侧栏面板（不是整个窗口）。 */
			const mainPaneRef = (0, react.useRef)(null);
			/**
			* 访问过的视图：首次点进去才挂载，之后**只隐藏不卸载**。
			* 卸载会丢掉 SftpPanel 的上传/下载进度（XHR 还在跑，界面却没了），
			* 也会丢掉当前目录、选中项与隧道列表。
			*/
			const [visitedViews, setVisitedViews] = (0, react.useState)(() => /* @__PURE__ */ new Set(["terminal"]));
			(0, react.useEffect)(() => {
				setVisitedViews((current) => current.has(paneView) ? current : new Set(current).add(paneView));
			}, [paneView]);
			const [host, setHost] = (0, react.useState)("127.0.0.1");
			const [user, setUser] = (0, react.useState)("root");
			const [port, setPort] = (0, react.useState)("22");
			const [password, setPassword] = (0, react.useState)("");
			const [remember, setRemember] = (0, react.useState)(true);
			/** 是否把私钥**路径**写进存档；取消勾选并保存会清掉已存路径（私钥文件本身不动）。 */
			const [rememberKeyPath, setRememberKeyPath] = (0, react.useState)(false);
			/** 保存前的确认：非空即弹框，列出这次会丢掉的已存项。 */
			const [saveConfirm, setSaveConfirm] = (0, react.useState)(void 0);
			/** 弹框居中用的锚点：连接表单这一块。 */
			const formRef = (0, react.useRef)(null);
			const [passwordVisible, setPasswordVisible] = (0, react.useState)(false);
			const [passwordRevealBusy, setPasswordRevealBusy] = (0, react.useState)(false);
			/** 认证方式（M2d-2）：密码与私钥各有一个开关，可以同时用，切换立刻影响下一次连接。 */
			const [usePassword, setUsePassword] = (0, react.useState)(true);
			const [useKey, setUseKey] = (0, react.useState)(false);
			const [identityPath, setIdentityPath] = (0, react.useState)("");
			/** 「粘贴私钥内容」是否已展开；内容本身只在内存里活到提交成功那一刻。 */
			const [keyPasteOpen, setKeyPasteOpen] = (0, react.useState)(false);
			const [privateKeyText, setPrivateKeyText] = (0, react.useState)("");
			const [passphrase, setPassphrase] = (0, react.useState)("");
			const [passphraseVisible, setPassphraseVisible] = (0, react.useState)(false);
			const [security, setSecurity] = (0, react.useState)(void 0);
			const [resetBusy, setResetBusy] = (0, react.useState)(false);
			/** true = 已点过一次按钮，正在等用户二次确认（不用原生弹窗：嵌入面板里它可能被直接吞掉）。 */
			const [resetPending, setResetPending] = (0, react.useState)(false);
			const [resetError, setResetError] = (0, react.useState)(void 0);
			/** 「保存配置」请求中：按钮禁用，防止连点重复 upsert。 */
			const [saving, setSaving] = (0, react.useState)(false);
			/** 宿主上活着、但本页没有跟踪的会话（M4-1）：刷新后它们原先只能变成孤儿，占着服务器连接配额。 */
			const [orphans, setOrphans] = (0, react.useState)([]);
			const [orphanBusy, setOrphanBusy] = (0, react.useState)(false);
			/**
			* 外观（M6-2）：这份 state 就是终端预览值——面板每次改动都写回这里，TerminalView 立刻跟着变；
			* 只有面板里的「保存」才会 POST 到宿主。
			*/
			const [appearance, setAppearance] = (0, react.useState)(DEFAULT_APPEARANCE);
			const [appearanceOpen, setAppearanceOpen] = (0, react.useState)(false);
			/** 打开面板时的外观快照：未保存就关闭时回滚到它（编辑期间的实时预览不受影响）。 */
			const [appearanceSnapshot, setAppearanceSnapshot] = (0, react.useState)(void 0);
			(0, react.useEffect)(() => {
				ensureUniterminalCss();
			}, []);
			/**
			* 遗留会话标签（M9-2）挂载即认领：启动器的泄漏保险据此知道「这标签确实开了」。
			* M9-4 不再开新标签，这一条只剩接回旧标签的作用。
			*/
			(0, react.useEffect)(() => {
				if (legacySessionId === void 0) return;
				claimSessionTab(legacySessionId);
			}, [legacySessionId]);
			/** 会话栏落档：每次变化写一份，面板容器卸载或刷新页面后按同一份接回来。 */
			(0, react.useEffect)(() => {
				writePersistedSessionSet(tabId, sessions);
			}, [tabId, sessions]);
			/**
			* M4-1：进入启动器时问一次宿主还活着哪些会话。差集就是孤儿——
			* 刷新页面后原先那批「界面看不到、也接不回」的会话。本会话栏里的不算孤儿。
			*/
			(0, react.useEffect)(() => {
				if (!launcherVisible) return;
				let cancelled = false;
				const owned = /* @__PURE__ */ new Set();
				for (const entry of sessions.entries) {
					owned.add(entry.id);
					if (entry.agent !== void 0) owned.add(entry.agent.id);
				}
				(async () => {
					try {
						const res = await api.get("/api/uniterminal/sessions");
						if (cancelled) return;
						if (!res.ok) {
							reportClient("client.sessions-failed", {
								status: res.error.status,
								error: res.error.message.slice(0, 200)
							});
							return;
						}
						setOrphans((res.data.sessions ?? []).filter((item) => typeof item.id === "string" && item.id !== "" && item.channel !== "agent" && !owned.has(item.id)));
					} catch (error) {
						if (!cancelled) reportClient("client.sessions-failed", { error: String(error).slice(0, 200) });
					}
				})();
				return () => {
					cancelled = true;
				};
			}, [
				launcherVisible,
				refreshKey,
				sessions.entries.length
			]);
			/**
			* 刷新 / 面板重挂载后的恢复（M9-4）：会话集里缺回环地址的条目问一次宿主，
			* 宿主还活着的补上地址直接重连，宿主里没有的标记「会话已结束」——
			* 而不是把一条连不回来的终端当成还在用。已经连上的条目一个字都不动。
			*/
			const needsReattach = sessions.entries.some((entry) => entry.ended !== true && entry.wsUrl === void 0 || entry.agent !== void 0 && entry.agent.ended !== true && entry.agent.wsUrl === void 0);
			(0, react.useEffect)(() => {
				if (!needsReattach) return;
				let cancelled = false;
				(async () => {
					try {
						const res = await api.get("/api/uniterminal/sessions");
						if (cancelled) return;
						if (!res.ok) {
							reportClient("client.session-reattach-failed", {
								status: res.error.status,
								error: res.error.message.slice(0, 200)
							});
							return;
						}
						const alive = /* @__PURE__ */ new Map();
						for (const item of res.data.sessions ?? []) {
							const id = item.id;
							const url = sessionWsUrl(item);
							if (typeof id !== "string" || id === "" || url === void 0) continue;
							alive.set(id, url);
						}
						setSessions((prev) => adoptHostSessions(prev, alive));
						reportClient("client.session-reattached", { alive: alive.size });
					} catch (error) {
						if (!cancelled) reportClient("client.session-reattach-failed", { error: String(error).slice(0, 200) });
					}
				})();
				return () => {
					cancelled = true;
				};
			}, [needsReattach, reattachKey]);
			(0, react.useEffect)(() => {
				let cancelled = false;
				(async () => {
					try {
						const res = await api.get("/api/uniterminal/security");
						if (cancelled) return;
						if (!res.ok) {
							reportClient("client.security-failed", {
								status: res.error.status,
								error: res.error.message.slice(0, 200)
							});
							return;
						}
						setSecurity({
							mode: "plain",
							legacy: res.data.legacy === true,
							storage: res.data.storage,
							storageLabel: res.data.storageLabel,
							degraded: res.data.degraded === true
						});
					} catch (error) {
						if (!cancelled) reportClient("client.security-failed", { error: String(error).slice(0, 200) });
					}
				})();
				return () => {
					cancelled = true;
				};
			}, []);
			/**
			* 外观（M6-2）：挂载时问一次宿主当前值，作为面板与终端的初值。
			* 失败（503/404/离线）静默用默认值——只记诊断，绝不出提示、绝不打断终端。
			*/
			(0, react.useEffect)(() => {
				let cancelled = false;
				(async () => {
					try {
						const res = await api.get(APPEARANCE_ENDPOINT);
						if (cancelled) return;
						if (!res.ok) {
							reportClient("client.appearance-failed", {
								status: res.error.status,
								error: res.error.message.slice(0, 200)
							});
							return;
						}
						setAppearance(normalizeAppearance(res.data.appearance));
					} catch (error) {
						if (!cancelled) reportClient("client.appearance-failed", { error: String(error).slice(0, 200) });
					}
				})();
				return () => {
					cancelled = true;
				};
			}, []);
			const backToList = (0, react.useCallback)(() => {
				setView("list");
				clear();
				setPendingTrust(void 0);
				setRefreshKey((key) => key + 1);
			}, []);
			/** ＋ / 会话栏末尾的新建入口：回到启动器。会话一条都不卸载，只是把主区域让给主机列表。 */
			const openLauncher = (0, react.useCallback)(() => {
				setLauncherOpen(true);
				setView("list");
				clear();
				setPendingTrust(void 0);
				setHostListAddRequest(void 0);
				setRefreshKey((key) => key + 1);
			}, []);
			/** 点会话栏里的条目：切到那条会话并收起启动器。 */
			const showSession = (0, react.useCallback)((id) => {
				setSessions((prev) => activateSession(prev, id));
				setLauncherOpen(false);
			}, []);
			/**
			* 断开一条会话（会话栏的 × 与工具栏的「断开连接」都走这里）：先把它从会话栏拿掉，
			* 再去关宿主会话。宿主关没关都以界面为准——用户已经明确要它消失，失败只补一条提示，
			* 绝不把已经点掉的条目再塞回去。
			*/
			const closeSessionEntry = (0, react.useCallback)(async (id) => {
				const entry = sessions.entries.find((item) => item.id === id);
				await closeSession(id, {
					notifyFailure: true,
					failedEvent: "client.close-failed",
					closedEvent: "client.session-closed",
					removeFromBar: true,
					removeOrphanRow: false
				});
				if (entry?.agent !== void 0 && entry.agent.ended !== true) await closeSession(entry.agent.id, {
					notifyFailure: true,
					failedEvent: "client.close-failed",
					closedEvent: "client.agent-session-closed",
					removeFromBar: false,
					removeOrphanRow: false
				});
			}, [sessions.entries]);
			/** 断开连接的三条路共用这一份实现：三条路的差别只由参数表达，不各写一份复制品。 */
			async function closeSession(id, options) {
				if (options.removeFromBar) {
					setSessions((prev) => removeSession(prev, id));
					forgetSessionTab(id);
				}
				try {
					const res = await api.post("/api/uniterminal/sessions/close", { id });
					if (!res.ok) {
						if (options.notifyFailure) setNotice("断开连接失败：" + res.error.message);
						reportClient(options.failedEvent, {
							id,
							status: res.error.status,
							error: res.error.message.slice(0, 200)
						});
						return;
					}
					if (options.removeOrphanRow) setOrphans((items) => items.filter((item) => item.id !== id));
					reportClient(options.closedEvent, {
						id,
						closed: res.data.closed === true
					});
				} catch (error) {
					if (options.notifyFailure) setNotice("断开连接失败：" + String(error));
					reportClient(options.failedEvent, {
						id,
						error: String(error).slice(0, 200)
					});
				}
			}
			/**
			* 关掉一条会话（复制会话的失败路径用）：只发关闭请求，
			* 不碰会话栏、也不打扰用户——失败只记诊断。
			*/
			async function closeSessionById(sessionId) {
				await closeSession(sessionId, {
					notifyFailure: false,
					failedEvent: "client.close-failed",
					closedEvent: "client.session-closed",
					removeFromBar: false,
					removeOrphanRow: false
				});
			}
			/**
			* 复制会话（M9-4）：用当前会话的快照新开一条连接，直接加进会话栏并激活。
			* 快照只含白名单字段（sanitizeProfileSnapshot），口令 / 私钥 / 口令短语永远由宿主凭据库提供，
			* 请求里一个都不会出现。失败不改变现状：会话栏里一条都不多、也不少。
			*/
			const duplicateSession = (0, react.useCallback)(async () => {
				if (activeEntry === void 0 || duplicating) return;
				const snapshot = activeEntry.profile;
				if (snapshot === void 0) {
					setNotice("缺少连接快照，无法复制会话：请从主机列表重新连接一次");
					return;
				}
				setDuplicating(true);
				clear();
				try {
					const request = { kind: "ssh" };
					if (snapshot.id !== void 0) request["id"] = snapshot.id;
					if (snapshot.host !== void 0) request["host"] = snapshot.host;
					if (snapshot.port !== void 0) request["port"] = snapshot.port;
					if (snapshot.user !== void 0) request["user"] = snapshot.user;
					if (snapshot.auth !== void 0) request["auth"] = snapshot.auth;
					const proxyChain = snapshotProxyChainFor(snapshot);
					if (proxyChain !== void 0) request["proxyChain"] = proxyChain;
					const res = await api.post("/api/uniterminal/sessions", {
						profile: request,
						channel: "user"
					});
					if (!res.ok) {
						const reason = res.error.message;
						setNotice(mapKeyAuthError(reason) ?? reason);
						reportClient("client.duplicate-failed", {
							status: res.error.status,
							error: reason.slice(0, 200)
						});
						return;
					}
					const payload = res.data;
					const id = payload.session?.id;
					if (id === void 0) {
						setNotice("复制会话失败：服务返回异常，请重试");
						reportClient("client.duplicate-failed", { reason: "session id missing" });
						return;
					}
					const endpoint = payload.ws;
					const url = endpoint === void 0 ? void 0 : sessionWsUrl({ ws: endpoint });
					if (url === void 0) {
						await closeSessionById(id);
						setNotice("复制会话失败：服务返回异常，请重试");
						reportClient("client.duplicate-failed", { reason: "missing-ws" });
						return;
					}
					const agentChannel = await requestAgentChannel(request);
					if (!agentChannel.ok) {
						await closeSessionById(id);
						setNotice("Agent 通道连接失败：" + agentChannel.message);
						reportClient("client.duplicate-agent-failed", {
							id,
							error: agentChannel.message.slice(0, 200)
						});
						return;
					}
					const entry = {
						id,
						wsUrl: url,
						title: snapshotTitle(snapshot, "SSH 会话"),
						profile: snapshot,
						agent: {
							id: agentChannel.id,
							wsUrl: agentChannel.wsUrl
						}
					};
					setSessions((prev) => addSession(prev, {
						...entry,
						title: uniqueSessionTitle(prev.entries.map((item) => item.title), entry.title)
					}));
					setLauncherOpen(false);
					setPaneView("terminal");
					reportClient("client.session-duplicated", {
						from: activeEntry.id,
						id
					});
				} catch (error) {
					setNotice("复制会话失败：" + String(error));
				} finally {
					setDuplicating(false);
				}
			}, [activeEntry, duplicating]);
			/**
			* 接管一个孤儿会话（M4-1）：直接用它自己的 ws 进会话栏，不需要密码——
			* 宿主侧这条连接早就建好了，ws bridge 只按会话 id 回放缓冲。
			*/
			const adoptSession = (0, react.useCallback)((session) => {
				const id = session.id;
				const url = sessionWsUrl(session);
				if (id === void 0 || url === void 0) {
					setNotice("接管失败：服务返回异常，请重试");
					reportClient("client.adopt-failed", {
						id: String(session.id ?? ""),
						reason: id === void 0 ? "session id missing" : "missing-ws"
					});
					return;
				}
				setSessions((prev) => addSession(prev, {
					id,
					wsUrl: url,
					title: uniqueSessionTitle(prev.entries.map((item) => item.title), sessionEndpointText(session))
				}));
				setLauncherOpen(false);
				setPaneView("terminal");
				clear();
				setPendingTrust(void 0);
				setOrphans((items) => items.filter((item) => item.id !== id));
				reportClient("client.session-adopted", { id });
			}, []);
			/** 关闭一个孤儿会话：释放宿主上的连接配额；端点失败时保留该行，绝不假装关掉了。 */
			const closeOrphanSession = (0, react.useCallback)(async (session) => {
				const id = session.id;
				if (id === void 0) return;
				setOrphanBusy(true);
				try {
					await closeSession(id, {
						notifyFailure: true,
						failedEvent: "client.orphan-close-failed",
						closedEvent: "client.orphan-closed",
						removeFromBar: false,
						removeOrphanRow: true
					});
				} finally {
					setOrphanBusy(false);
				}
			}, []);
			const selectHost = (0, react.useCallback)((profile, remembered) => {
				setSelected(profile);
				setSelectedRemembered(remembered);
				setHost(profile.host ?? profile.name);
				setUser(profile.user ?? "");
				setPort(profile.port === void 0 ? "22" : String(profile.port));
				setPassword("");
				setPasswordVisible(false);
				setRemember(true);
				const initialAuth = initialAuthSelection(profile.auth?.kind);
				setUseKey(initialAuth.useKey);
				setUsePassword(initialAuth.usePassword);
				setIdentityPath(profile.auth?.identityPath ?? "");
				setRememberKeyPath((profile.auth?.identityPath ?? "").trim() !== "");
				setKeyPasteOpen(false);
				setPrivateKeyText("");
				setPassphrase("");
				setPassphraseVisible(false);
				clear();
				setPendingTrust(void 0);
				setView("form");
			}, []);
			const manualConnect = (0, react.useCallback)(() => {
				setSelected(void 0);
				setSelectedRemembered(false);
				setHost("127.0.0.1");
				setUser("root");
				setPort("22");
				setPassword("");
				setPasswordVisible(false);
				setRemember(true);
				setUsePassword(true);
				setUseKey(false);
				setIdentityPath("");
				setKeyPasteOpen(false);
				setPrivateKeyText("");
				setPassphrase("");
				setPassphraseVisible(false);
				clear();
				setPendingTrust(void 0);
				setView("form");
			}, []);
			/**
			* 已记住的密码本来只留在宿主凭据库里：用户点「显示」时才按需读回，
			* 填进当前表单的密码框并切换成明文。读不到就留在隐藏状态并给出提示。
			*/
			async function revealSavedPassword() {
				if (selected === void 0 || passwordRevealBusy) return;
				setPasswordRevealBusy(true);
				try {
					const result = await api.post("/api/uniterminal/profiles/reveal-password", { profileId: selected.id });
					if (!result.ok) {
						setNotice("读取已保存密码失败：" + result.error.message);
						return;
					}
					const saved = result.data.password;
					if (typeof saved !== "string" || saved === "") {
						setNotice("没有找到已保存的密码，请重新输入。");
						return;
					}
					setPassword(saved);
					setPasswordVisible(true);
				} catch (error) {
					setNotice("读取已保存密码失败：" + String(error));
				} finally {
					setPasswordRevealBusy(false);
				}
			}
			/**
			* D10：宿主只认 profiles.json 里的 remember 真值，会话请求里的 remember 并不落库。
			* 勾选时先把档案写成 remember:true——空密码也照写，否则这条主机永远没有地方存口令；
			* 取消勾选则写回 false，免得下次仍被当成「已记住」。档案已对齐时一个请求都不发。
			* identity 永远不含口令：/profiles 会拒绝任何口令字段。任何失败只记诊断，绝不挡住连接。
			*/
			async function syncRemember(identity, wanted) {
				try {
					const listed = await api.get("/api/uniterminal/profiles");
					if (!listed.ok) return;
					const stored = (listed.data.profiles ?? []).find((item) => item.id === identity.id);
					if (stored?.remember === wanted) return;
					if (stored === void 0 && !wanted) return;
					const res = await api.post("/api/uniterminal/profiles", { profile: {
						...stored ?? identity,
						remember: wanted
					} });
					if (!res.ok) reportClient("client.remember-failed", {
						id: identity.id,
						status: res.error.status,
						error: res.error.message.slice(0, 200)
					});
				} catch (error) {
					reportClient("client.remember-failed", {
						id: identity.id,
						error: String(error).slice(0, 200)
					});
				}
			}
			/** 取一份存档原样：upsert 是整条替换，不带着已有字段回写就会丢分组与名称。 */
			async function fetchStoredProfile(id) {
				try {
					const res = await api.get("/api/uniterminal/profiles");
					if (!res.ok) return void 0;
					const found = (res.data.profiles ?? []).find((item) => item.id === id);
					return found === void 0 ? void 0 : { ...found };
				} catch {
					return;
				}
			}
			/** 界面上的认证选择 → 这次请求要发的 auth 块；路径空串时整个字段都不带（后端把它当非法输入）。 */
			function authBlockFor() {
				const path = identityPath.trim();
				const kind = requestKindForSelection(usePassword, useKey);
				return useKey && path !== "" ? {
					kind,
					identityPath: path
				} : { kind };
			}
			/**
			* 界面的选择 → 写进 profiles.json 的 auth 块（存档层只能表达单方法）。
			* 勾了私钥就写 {kind:'key',identityPath}；没勾私钥就返回 undefined（auth 整个删掉，回落到密码）。
			* 两个都勾时存档只能记住私钥这一半：密码那一半靠「记住密码」与每次连接输入的明文，永不进 profiles.json。
			*/
			function storedAuthFor() {
				const kind = storedKindForSelection(usePassword, useKey);
				if (kind === void 0) return void 0;
				const path = rememberKeyPath ? identityPath.trim() : "";
				return path === "" ? { kind } : {
					kind,
					identityPath: path
				};
			}
			/** 从存档（unknown 形状）里取出私钥路径，取不到就是 undefined。 */
			function storedKeyPathOf(stored) {
				const auth = stored?.auth;
				if (typeof auth !== "object" || auth === null) return void 0;
				const path = auth.identityPath;
				return typeof path === "string" ? path : void 0;
			}
			/** 取消"记住密码"后清掉已存口令；失败只是留下 diag，不影响"配置已保存"这条主流程。 */
			/**
			* 把用户刚输入的口令立刻写进凭据库。
			*
			* 从前只有「连接成功」才写（后端 rememberPassword），于是勾了「记住密码」再点
			* 「保存配置」时，界面说"已保存配置"、凭据库里却什么都没有——用户回头一测，
			* 收到的是 password required（用户实报）。写库失败必须如实说：静默失败会让下一次
			* 测试莫名其妙地失败，而且用户会以为是自己密码记错了。
			*
			* 返回值是失败原因（成功为 undefined）：调用方用它决定提示哪句话。
			*/
			async function rememberStoredPassword(profileId, secret) {
				try {
					const res = await api.post("/api/uniterminal/profiles/remember-password", {
						profileId,
						password: secret
					});
					if (!res.ok) return res.error.message;
					return;
				} catch (error) {
					return String(error);
				}
			}
			async function forgetStoredPassword(profileId) {
				try {
					await api.post("/api/uniterminal/profiles/forget-password", { profileId });
				} catch {}
			}
			/** 整份 upsert（upsert 是整条替换，调用方负责先取存档再合并）。 */
			async function saveProfileRecord(record) {
				try {
					const res = await api.post("/api/uniterminal/profiles", { profile: record });
					if (!res.ok) {
						const reason = res.error.message;
						setNotice(mapKeyAuthError(reason) ?? reason);
						reportClient("client.profile-save-failed", {
							status: res.error.status,
							error: reason.slice(0, 200)
						});
						return;
					}
					return {
						id: res.data.profile?.id ?? String(record.id ?? ""),
						warning: res.data.warning
					};
				} catch (error) {
					setNotice(String(error));
					return;
				}
			}
			/**
			* 私钥方式的准备：profiles.json 只拿 auth（方式 + 路径），私钥内容只能走 /profiles/key。
			* 顺序固定：先把档案落库拿到 id，再存密钥——否则凭据库里的 key:<id> 找不到宿主。
			* 粘贴的私钥要**先**进凭据库再写 auth：服务端会拒收「既没有路径、凭据库里也没有密钥」的空私钥配置。
			* 返回档案 id；undefined 表示准备失败，提示已经写好。
			*/
			async function prepareKeyAuth(base) {
				const auth = storedAuthFor() ?? { kind: "key" };
				const pasted = identityPath.trim() === "" && privateKeyText !== "";
				const record = { ...await fetchStoredProfile(base.id) ?? base };
				if (pasted) delete record.auth;
				else record.auth = auth;
				const saved = await saveProfileRecord(record);
				if (saved === void 0) return void 0;
				if (pasted) {
					if (!await storePastedKey(saved.id)) return void 0;
					if (await saveProfileRecord({
						...record,
						id: saved.id,
						auth
					}) === void 0) return void 0;
				}
				setPrivateKeyText("");
				setPassphrase("");
				setKeyPasteOpen(false);
				return saved.id;
			}
			/**
			* 粘贴的私钥内容只在这条路径上提交（M2b 的硬约束）：profiles.json 永远只有方式与路径。
			* 成功后立刻清空组件状态；失败返回 false，提示已经写好。
			*/
			async function storePastedKey(profileId) {
				const body = passphrase === "" ? {
					profileId,
					privateKey: privateKeyText
				} : {
					profileId,
					privateKey: privateKeyText,
					passphrase
				};
				const res = await api.post("/api/uniterminal/profiles/key", body);
				if (!res.ok) {
					const reason = res.error.message;
					setNotice(mapKeyAuthError(reason) ?? "保存私钥失败：" + reason);
					reportClient("client.key-store-failed", {
						id: profileId,
						status: res.error.status,
						error: reason.slice(0, 200)
					});
					return false;
				}
				setPrivateKeyText("");
				setPassphrase("");
				setKeyPasteOpen(false);
				return true;
			}
			/** 清理旧版凭据：二次确认之后的那一步，删掉已停用的旧档文件（**不动明文库里已记住的密码**）。 */
			async function clearLegacy() {
				setResetPending(false);
				setResetError(void 0);
				setResetBusy(true);
				try {
					const res = await api.post(SECURITY_CLEAR_ENDPOINT, { confirm: true });
					if (!res.ok) {
						setResetError(res.error.message);
						return;
					}
					setSecurity((prev) => ({
						...prev ?? { mode: "plain" },
						legacy: false
					}));
					setOk("旧版凭据已清理");
					reportClient("client.security-legacy-cleared", {});
				} catch (error) {
					setResetError(String(error));
				} finally {
					setResetBusy(false);
				}
			}
			/**
			* 左侧「会话连接」：连接 — 把已保存档案的状态铺好，马上直接连接。
			* 不把 launcher/view 切到连接表单：已添加的服务器点「连接」不应该先弹一下表单。
			*/
			function connectSavedProfile(profile) {
				if (connecting || pendingAutoConnect.current) return;
				setConnectionFailure(void 0);
				setConnectingProfileId(profile.id);
				selectHost(profile, profile.remember === true);
				setView("list");
				pendingAutoConnect.current = true;
			}
			/** 左侧「会话连接」：编辑 — 打开已预填的连接表单，用户保存后写回档案。 */
			function editSavedProfile(profile) {
				selectHost(profile, profile.remember === true);
				setLauncherOpen(true);
			}
			/** 左侧连接卡上的「连接」：已有该档案的会话就切过去（多个时轮换），没有才发起新连接。 */
			function openSavedConnection(profile) {
				const live = sessions.entries.filter((entry) => entry.profile?.id === profile.id && entry.ended !== true);
				if (live.length === 0) {
					connectSavedProfile(profile);
					return;
				}
				const current = live.findIndex((entry) => entry.id === activeId);
				const next = current < 0 ? live[0] : live[(current + 1) % live.length];
				if (next !== void 0) showSession(next.id);
			}
			async function removeSavedProfile(profile) {
				try {
					const res = await api.del("/api/uniterminal/profiles/" + encodeURIComponent(profile.id));
					if (!res.ok) {
						setNotice("删除失败：" + res.error.message);
						return;
					}
					setSavedProfiles((prev) => prev.filter((item) => item.id !== profile.id));
					setProfilesKey((key) => key + 1);
					setRefreshKey((key) => key + 1);
					setNotice("已删除连接 " + (profile.name || profile.host || profile.id));
				} catch (error) {
					setNotice("删除失败：" + String(error));
				} finally {
					setPendingDeleteProfile(void 0);
				}
			}
			async function connect() {
				setConnecting(true);
				setConnectingProfileId(selected?.id);
				setConnectionFailure(void 0);
				clear();
				setPendingTrust(void 0);
				try {
					if (!usePassword && !useKey) {
						setNotice("请至少选择一种认证方式");
						return;
					}
					const identity = {
						id: selected?.id ?? host,
						kind: "ssh",
						host,
						port: Number(port),
						user: user === "" ? void 0 : user,
						remember
					};
					let profileId = identity.id;
					if (useKey) {
						const ready = await prepareKeyAuth(identity);
						if (ready === void 0) return;
						profileId = ready;
					}
					if (usePassword) await syncRemember(identity, remember);
					const auth = authBlockFor();
					const profile = {
						id: profileId,
						kind: "ssh",
						host,
						port: Number(port),
						user: identity.user,
						auth
					};
					const proxyChain = proxyChainFor(selected);
					if (proxyChain !== void 0) profile.proxyChain = proxyChain;
					if (usePassword && password !== "") profile.password = password;
					try {
						const res = await api.post("/api/uniterminal/sessions", {
							profile,
							channel: "user"
						});
						if (!res.ok) {
							const reason = res.error.message;
							const payload = res.error.payload;
							setPendingTrust(parseUnknownHostKey(payload));
							if (reason.includes(VAULT_LOCKED)) {
								setSecurity((prev) => ({
									...prev ?? { mode: "plain" },
									legacy: true
								}));
								setNotice("本机凭据当前不可读：请先清理旧版凭据后重试");
								reportClient("client.credentials-unreadable", { id: identity.id });
								return;
							}
							if (reason.includes(PASSWORD_REQUIRED)) {
								setNotice("该主机尚未保存密码，请输入一次并连接，之后会自动记住");
								reportClient("client.password-required", { id: identity.id });
								return;
							}
							const mapped = mapKeyAuthError(reason);
							if (mapped !== void 0) {
								setNotice(mapped);
								reportClient("client.key-auth-failed", {
									id: identity.id,
									status: res.error.status,
									error: reason.slice(0, 200)
								});
								return;
							}
							setNotice(reason);
							reportClient("client.create-failed", {
								status: res.error.status,
								error: reason.slice(0, 200)
							});
							return;
						}
						const payload = res.data;
						const id = payload.session?.id;
						if (id === void 0) {
							setNotice("连接失败：服务返回异常，请重试");
							reportClient("client.create-failed", { reason: "session id missing" });
							return;
						}
						const info = payload.ws;
						if (info?.host === void 0 || info.port === void 0 || info.path === void 0) {
							setNotice("连接失败：服务返回异常，请重试");
							reportClient("client.create-failed", { reason: "missing-ws" });
							return;
						}
						const url = "ws://" + info.host + ":" + String(info.port) + info.path;
						const agentChannel = await requestAgentChannel(profile);
						if (!agentChannel.ok) {
							await closeSessionById(id);
							setNotice("Agent 通道连接失败：" + agentChannel.message);
							reportClient("client.agent-channel-failed", {
								id,
								error: agentChannel.message.slice(0, 200)
							});
							return;
						}
						const nextSnapshot = sanitizeProfileSnapshot({
							id: profileId,
							kind: "ssh",
							...selected?.name === void 0 ? {} : { name: selected.name },
							host,
							port: Number(port),
							user: identity.user,
							remember,
							auth,
							...selected?.proxyJump === void 0 ? {} : { proxyJump: selected.proxyJump }
						});
						const nextEntry = {
							id,
							wsUrl: url,
							title: snapshotTitle(nextSnapshot ?? {}, connectTargetText(user, host, port)),
							agent: {
								id: agentChannel.id,
								wsUrl: agentChannel.wsUrl
							}
						};
						if (nextSnapshot !== void 0) nextEntry.profile = nextSnapshot;
						setSessions((prev) => addSession(prev, {
							...nextEntry,
							title: uniqueSessionTitle(prev.entries.map((item) => item.title), nextEntry.title)
						}));
						setLauncherOpen(false);
						setPaneView("terminal");
						clear();
						setPendingTrust(void 0);
						setPassword("");
						setPrivateKeyText("");
						setPassphrase("");
						setKeyPasteOpen(false);
					} catch (error) {
						setNotice("连接失败：" + String(error));
					}
				} finally {
					setConnecting(false);
				}
			}
			/**
			* 「保存配置」（M2d）：把这屏表单的配置写进 profiles.json，认证方式以界面为准。
			* upsert 是整条替换，所以先 GET 存档再 {...存档, 表单字段}，否则会丢分组、名称、标签。
			* 选「密码」就把 auth 字段整个删掉（不写 kind:'password' 占位），选「私钥」才写 auth 块。
			* 口令与私钥内容永远不进 profiles.json：私钥内容只走 /profiles/key。
			*/
			async function saveProfile() {
				if (saving) return;
				setSaving(true);
				clear();
				const id = selected?.id ?? host;
				try {
					const portNumber = port.trim() === "" ? void 0 : Number(port);
					if (portNumber !== void 0 && !Number.isInteger(portNumber)) {
						setNotice("保存配置失败：端口必须是整数");
						return;
					}
					const stored = await fetchStoredProfile(id);
					const drops = droppedSecrets({
						rememberedPassword: stored?.remember === true,
						storedKeyPath: storedKeyPathOf(stored)
					}, {
						usePassword,
						remember,
						useKey,
						rememberKeyPath,
						identityPath
					});
					if (drops.length > 0 && saveConfirm === void 0) {
						setSaveConfirm(drops);
						setSaving(false);
						return;
					}
					setSaveConfirm(void 0);
					const next = { ...stored ?? {
						id,
						kind: "ssh",
						name: host === "" ? id : host
					} };
					next.host = host;
					next.user = user === "" ? void 0 : user;
					next.port = portNumber;
					next.remember = usePassword && remember;
					const auth = storedAuthFor();
					const pasted = useKey && identityPath.trim() === "" && privateKeyText !== "";
					if (auth === void 0) delete next.auth;
					else if (pasted) delete next.auth;
					else next.auth = auth;
					const first = await saveProfileRecord(next);
					if (first === void 0) return;
					let profileId = first.id;
					let warning = first.warning;
					if (pasted) {
						if (!await storePastedKey(profileId)) return;
						const settled = await saveProfileRecord({
							...next,
							id: profileId,
							auth
						});
						if (settled === void 0) return;
						warning = settled.warning;
						profileId = settled.id;
					}
					if (!next.remember) await forgetStoredPassword(profileId);
					let rememberError;
					if (next.remember === true && usePassword && password !== "") {
						rememberError = await rememberStoredPassword(profileId, password);
						if (rememberError !== void 0) reportClient("client.password-remember-failed", {
							id: profileId,
							error: rememberError.slice(0, 200)
						});
					}
					if (warning !== void 0) setNotice(warning);
					else if (rememberError !== void 0) setNotice("配置已保存，但密码没写进凭据库：" + rememberError);
					else setOk("已保存配置");
					setRefreshKey((key) => key + 1);
					reportClient("client.profile-saved", {
						id: profileId,
						usePassword,
						useKey,
						warning: warning !== void 0
					});
				} catch (error) {
					setNotice("保存配置失败：" + String(error));
				} finally {
					setSaving(false);
				}
			}
			async function trustAndRetry() {
				if (pendingTrust === void 0) return;
				clear();
				try {
					const res = await api.post("/api/uniterminal/hosts/trust", pendingTrust);
					if (!res.ok) {
						setNotice("信任主机失败：" + res.error.message);
						return;
					}
					setPendingTrust(void 0);
					reportClient("client.host-trusted", {
						host: pendingTrust.host,
						port: pendingTrust.port
					});
					await connect();
				} catch (error) {
					setNotice("信任主机失败：" + String(error));
				}
			}
			/**
			* 常驻小字：密码存在哪。
			*
			* 服务端给的是一句人话（storageLabel）：系统密码箱按平台各不相同
			* （Windows 凭据管理器 / macOS 钥匙串 / Linux Secret Service）。
			* 文件后端下要保留验收单锁定的那句原文——那时密码确实在本机文件里。
			* 降级时如实说"密码箱这一刻用不了，已临时改用本机文件保存"。
			*/
			const storageNote = () => {
				if (security === void 0) return PLAIN_STORAGE_NOTE;
				if (security.degraded === true) return STORAGE_DEGRADED_NOTE;
				if (security.storage === "keychain") return security.storageLabel ?? STORAGE_KEYCHAIN_NOTE;
				return PLAIN_STORAGE_NOTE;
			};
			const legacyBanner = security?.legacy === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "uniterminal-col uniterminal-banner",
				style: {
					gap: 6,
					background: "rgba(214, 158, 46, 0.14)"
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "uniterminal-body uniterminal-strong",
						children: LEGACY_BANNER_TITLE
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "uniterminal-hint",
						children: CLEAR_LEGACY_NOTE
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-row",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: resetBusy,
							className: "uniterminal-self-center",
							onClick: () => setResetPending(true),
							children: CLEAR_LEGACY_LABEL
						}), resetPending && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-small",
								children: CLEAR_LEGACY_CONFIRM
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "uniterminal-self-center",
								disabled: resetBusy,
								onClick: () => void clearLegacy(),
								children: "清理旧版凭据"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "uniterminal-self-center",
								onClick: () => setResetPending(false),
								children: "取消"
							})
						] })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						...noticeLiveProps("error"),
						className: "uniterminal-live",
						children: resetError !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "uniterminal-notice",
							children: resetError
						})
					})
				]
			}) : void 0;
			/**
			* M4-1 孤儿会话区：宿主上活着但本页没跟踪的会话。一行一个，接管直接进终端，关闭释放连接。
			* 只在确实有孤儿时出现——没有孤儿就一个像素都不占。
			*/
			const orphanBanner = orphans.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "uniterminal-col uniterminal-banner",
				style: {
					gap: 6,
					background: "rgba(214, 158, 46, 0.14)"
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "uniterminal-body uniterminal-strong",
						children: orphanSummary(orphans.length)
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "uniterminal-hint",
						children: "这些会话仍在宿主上运行（多半是刷新页面留下的）：接管可直接回到终端，关闭会释放主机连接。"
					}),
					orphans.map((session) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-row uniterminal-wrap",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-body",
								children: sessionEndpointText(session)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-hint",
								children: sessionCreatedText(session.createdAt)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "uniterminal-self-center",
								onClick: () => adoptSession(session),
								children: "接管"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "uniterminal-self-center",
								disabled: orphanBusy,
								onClick: () => void closeOrphanSession(session),
								children: "关闭"
							})
						]
					}, session.id ?? sessionEndpointText(session)))
				]
			}) : void 0;
			const closeSavedAddMenu = () => {
				if (savedAddMenuRef.current !== null) savedAddMenuRef.current.open = false;
			};
			function openManualConnectFromSidebar() {
				closeSavedAddMenu();
				openLauncher();
				manualConnect();
			}
			function requestSidebarAddForm(kind) {
				closeSavedAddMenu();
				openLauncher();
				addSeqRef.current += 1;
				setHostListAddRequest({
					kind,
					seq: addSeqRef.current
				});
			}
			/**
			* 左侧连接栏：按保存的连接去重，同一台主机只出现一次；
			* 顶部只有一个「＋ 添加」菜单，手动连接 / 添加主机 / 新建分组都在里面，
			* 主机列表顶栏不再重复一个「＋ 添加」。
			*/
			const sessionBar = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				role: "navigation",
				"aria-label": "会话连接",
				className: "uniterminal-connection-list",
				style: { gap: 6 },
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "uniterminal-connection-headline",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "uniterminal-connection-heading",
						children: "会话连接"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
						className: "uniterminal-add-menu",
						ref: savedAddMenuRef,
						onBlur: (event) => {
							if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
						},
						onKeyDown: (event) => {
							if (event.key === "Escape") event.currentTarget.open = false;
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("summary", {
							className: "uniterminal-add-summary",
							"aria-label": "添加连接",
							children: "＋ 添加"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "uniterminal-add-menu-panel",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: connecting,
									onClick: openManualConnectFromSidebar,
									children: "手动连接"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: connecting,
									onClick: () => requestSidebarAddForm("host"),
									children: "添加主机"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: connecting,
									onClick: () => requestSidebarAddForm("group"),
									children: "新建分组"
								})
							]
						})]
					})]
				}), savedProfiles.map((profile) => {
					const live = sessions.entries.filter((entry) => entry.profile?.id === profile.id && entry.ended !== true).length;
					const isConnecting = connectingProfileId === profile.id;
					const failed = connectionFailure?.id === profile.id && !isConnecting;
					const label = profile.name || profile.host || profile.id;
					return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-connection-card",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-connection-card-name",
								title: label,
								children: label
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "uniterminal-connection-card-actions",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: live > 0 ? "uniterminal-connection-connected" : isConnecting ? "uniterminal-connection-connecting" : failed ? "uniterminal-connection-failed" : void 0,
										disabled: isConnecting,
										"aria-busy": isConnecting || void 0,
										title: isConnecting ? "正在连接…" : live > 0 ? "已连接" + (live > 1 ? " · " + String(live) + " 个会话" : "") + "（点击切换）" : failed ? "连接失败，点击重试" : "连接 " + label,
										onClick: () => openSavedConnection(profile),
										children: isConnecting ? "连接中…" : live > 0 ? "已连接" : failed ? "重试" : "连接"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										title: "编辑 " + label,
										onClick: () => editSavedProfile(profile),
										children: "编辑"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										title: "删除 " + label,
										onClick: () => setPendingDeleteProfile(profile),
										children: "删除"
									})
								]
							}),
							failed && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "uniterminal-connection-card-error",
								title: connectionFailure?.message,
								children: "连接失败"
							})
						]
					}, profile.id);
				})]
			});
			/** 当前会话的工具栏：没有会话、或启动器占着主区域时不出现。 */
			const sessionToolbar = activeEntry === void 0 || launcherVisible ? void 0 : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "uniterminal-row uniterminal-wrap uniterminal-fixed",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "uniterminal-hint",
						children: activeEntry.title
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "uniterminal-viewtab",
						"aria-pressed": paneView === "terminal",
						onClick: () => setPaneView("terminal"),
						children: "终端"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "uniterminal-viewtab",
						"aria-pressed": paneView === "files",
						onClick: () => setPaneView("files"),
						children: "文件"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "uniterminal-viewtab",
						"aria-pressed": paneView === "tunnels",
						onClick: () => setPaneView("tunnels"),
						children: "隧道"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "uniterminal-viewtab",
						"aria-pressed": appearanceOpen,
						onClick: () => {
							if (!appearanceOpen) setAppearanceSnapshot(appearance);
							setAppearanceOpen((open) => !open);
						},
						children: "外观"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: duplicating || activeEntry.profile === void 0,
						title: activeEntry.profile === void 0 ? "缺少连接快照，无法复制" : void 0,
						onClick: () => void duplicateSession(),
						children: "复制会话"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "uniterminal-viewtab",
						"aria-label": "断开连接",
						title: "断开连接",
						style: { color: COLOR_DANGER },
						onClick: () => {
							reportClient("client.close-requested", {
								from: "toolbar",
								id: activeEntry.id
							});
							setPendingClose({
								id: activeEntry.id,
								title: activeEntry.title
							});
						},
						children: "断开连接"
					})
				]
			});
			const connectForm = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "uniterminal-overlay",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "uniterminal-overlay-panel",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-pane",
						ref: formRef,
						children: [
							legacyBanner,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "uniterminal-hint",
								children: selected === void 0 ? "手动连接" : "连接 " + selected.name
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["主机", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								value: host,
								onChange: (event) => setHost(event.target.value)
							})] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["用户", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								value: user,
								onChange: (event) => setUser(event.target.value)
							})] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["端口", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								value: port,
								onChange: (event) => setPort(event.target.value)
							})] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-row-tight uniterminal-wrap",
								style: { gap: 16 },
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: "uniterminal-check",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: usePassword,
											onChange: (event) => setUsePassword(event.target.checked)
										}), "使用密码"]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: "uniterminal-check",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: useKey,
											onChange: (event) => setUseKey(event.target.checked)
										}), "使用私钥"]
									}),
									usePassword && useKey && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-hint",
										children: "两种都试，由 SSH 自己按顺序尝试"
									}),
									!usePassword && !useKey && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-hint",
										children: "请至少选择一种认证方式"
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-col-gap",
								style: { opacity: usePassword ? 1 : .55 },
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-small uniterminal-strong",
										children: "密码"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-strong",
										style: selected !== void 0 && selectedRemembered ? { color: COLOR_SUCCESS } : void 0,
										children: selected !== void 0 && selectedRemembered ? "密码（已记住）" : "密码"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "uniterminal-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: passwordVisible ? "text" : "password",
											autoComplete: "off",
											disabled: !usePassword,
											className: selected !== void 0 && selectedRemembered && password === "" ? "uniterminal-masked uniterminal-flex-auto" : "uniterminal-flex-auto",
											placeholder: selected !== void 0 && selectedRemembered ? "已保存密码无需输入直接连接" : "输入密码",
											value: password,
											onChange: (event) => setPassword(event.target.value)
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: !usePassword || passwordRevealBusy,
											className: "uniterminal-self-center uniterminal-compact-wide",
											"aria-label": passwordVisible ? "隐藏密码" : "显示密码",
											title: passwordVisible ? "隐藏密码" : "显示密码",
											"aria-pressed": passwordVisible,
											onClick: () => {
												if (passwordVisible) {
													setPasswordVisible(false);
													return;
												}
												if (selectedRemembered && password === "") {
													revealSavedPassword();
													return;
												}
												setPasswordVisible(true);
											},
											children: passwordRevealBusy ? "读取中…" : passwordVisible ? "隐藏" : "显示"
										})]
									})] }),
									selected !== void 0 && selectedRemembered && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "uniterminal-hint",
										children: "已记住这台主机的密码：密码框留空直接点「连接」即可。若输入新密码，连接成功后会用新密码覆盖旧密码。"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: "uniterminal-check",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: remember,
											disabled: !usePassword,
											onChange: (event) => setRemember(event.target.checked)
										}), "记住密码"]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "uniterminal-hint",
										children: storageNote()
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-col-gap",
								style: { opacity: useKey ? 1 : .55 },
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "uniterminal-small uniterminal-strong",
										children: "私钥"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["私钥文件路径", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										value: identityPath,
										disabled: !useKey,
										placeholder: "C:\\Users\\you\\.ssh\\id_ed25519",
										onChange: (event) => setIdentityPath(event.target.value)
									})] }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: "uniterminal-check",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: rememberKeyPath,
											disabled: !useKey,
											onChange: (event) => setRememberKeyPath(event.target.checked)
										}), "保存私钥路径"]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "uniterminal-hint",
										children: "勾选后路径写进本机配置；取消勾选并保存会清掉已存路径（私钥文件本身不会被删除）；留空则用下面粘贴的私钥。"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "uniterminal-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: !useKey,
											className: "uniterminal-self-center",
											onClick: () => setKeyPasteOpen((open) => !open),
											children: "粘贴私钥内容"
										}), privateKeyText !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "uniterminal-hint",
											children: [
												"已粘贴 ",
												String(privateKeyText.length),
												" 字符：提交成功后立即清空"
											]
										})]
									}),
									keyPasteOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["私钥内容", /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
											rows: 6,
											value: privateKeyText,
											autoComplete: "off",
											spellCheck: false,
											disabled: !useKey,
											placeholder: "粘贴私钥文件全文（含首尾 BEGIN / END 两行）",
											onChange: (event) => setPrivateKeyText(event.target.value),
											className: "uniterminal-body",
											style: {
												padding: "4px 6px",
												fontFamily: "monospace",
												color: "inherit",
												background: "transparent",
												border: "1px solid var(--ut-border)",
												borderRadius: 4,
												resize: "vertical"
											}
										})] }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: ["私钥口令（可选）", /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "uniterminal-row",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
												type: passphraseVisible ? "text" : "password",
												autoComplete: "off",
												disabled: !useKey,
												placeholder: "私钥没有口令就留空",
												value: passphrase,
												onChange: (event) => setPassphrase(event.target.value),
												className: "uniterminal-flex-auto"
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: !useKey,
												className: "uniterminal-self-center uniterminal-compact-wide",
												"aria-label": passphraseVisible ? "隐藏私钥口令" : "显示私钥口令",
												title: passphraseVisible ? "隐藏私钥口令" : "显示私钥口令",
												"aria-pressed": passphraseVisible,
												onClick: () => setPassphraseVisible((visible) => !visible),
												children: passphraseVisible ? "隐藏" : "显示"
											})]
										})] }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: "uniterminal-hint",
											children: "私钥内容只随本次提交发给本机凭据文件，不写进主机配置；提交成功后这里会立即清空。"
										})
									] }),
									usePassword && useKey && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "uniterminal-hint",
										children: "私钥坏了也能用密码：两个都勾时两条路一起交给 SSH，私钥读不到会自动用密码。"
									}),
									useKey && !usePassword && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "uniterminal-hint",
										children: "只使用私钥。私钥读不到会报错；如需密码登录请勾选「使用密码」。"
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-row",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "uniterminal-self-center",
										disabled: connecting,
										onClick: () => void connect(),
										children: connecting ? "连接中…" : "连接"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "uniterminal-self-center",
										disabled: saving,
										onClick: () => void saveProfile(),
										children: "保存配置"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "uniterminal-self-center",
										onClick: backToList,
										children: "返回主机列表"
									})
								]
							}),
							pendingTrust !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void trustAndRetry(),
								children: [
									"信任该主机并重试（",
									pendingTrust.host,
									":",
									pendingTrust.port,
									" ",
									pendingTrust.fingerprint,
									"）"
								]
							}),
							connecting && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-hint",
								children: ["正在连接 " + connectTargetText(user, host, port) + "…", connectCountdown.counting ? " 连接超时倒计时 " + connectCountdown.remainingSec + "s" : ""]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								...noticeLiveProps("ok"),
								className: "uniterminal-live",
								children: !connecting && notice !== void 0 && notice.kind === "ok" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: noticeClassName(notice.kind) + " uniterminal-left",
									children: notice.text
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								...noticeLiveProps("error"),
								className: "uniterminal-live",
								children: !connecting && notice !== void 0 && notice.kind === "error" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: noticeClassName(notice.kind) + " uniterminal-left",
									children: notice.text
								})
							}),
							saveConfirm !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfirmDialog, {
								title: "确认保存？",
								message: droppedSecretsMessage(saveConfirm),
								confirmLabel: "确定保存",
								danger: true,
								onCancel: () => setSaveConfirm(void 0),
								onConfirm: () => {
									setSaveConfirm(void 0);
									saveProfile();
								}
							})
						]
					})
				})
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "uniterminal-pane",
				ref: mainPaneRef,
				children: [
					pendingClose !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfirmDialog, {
						title: "断开连接",
						message: "关闭「" + pendingClose.title + "」？会话会断开，里面正在运行的任务会停止。",
						confirmLabel: "断开连接",
						danger: true,
						onCancel: () => setPendingClose(void 0),
						onConfirm: () => {
							const target = pendingClose;
							reportClient("client.close-confirmed", { id: target.id });
							setPendingClose(void 0);
							closeSessionEntry(target.id);
						}
					}),
					pendingDeleteProfile !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfirmDialog, {
						title: "删除连接",
						message: "从已保存连接中删除「" + (pendingDeleteProfile.name || pendingDeleteProfile.host || pendingDeleteProfile.id) + "」？已打开的会话不受影响。",
						confirmLabel: "删除",
						danger: true,
						onCancel: () => setPendingDeleteProfile(void 0),
						onConfirm: () => void removeSavedProfile(pendingDeleteProfile)
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						...noticeLiveProps("ok"),
						className: "uniterminal-live",
						children: !(launcherVisible && view === "form") && notice !== void 0 && notice.kind === "ok" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: noticeClassName(notice.kind),
							children: notice.text
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						...noticeLiveProps("error"),
						className: "uniterminal-live",
						children: !(launcherVisible && view === "form") && notice !== void 0 && notice.kind === "error" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: noticeClassName(notice.kind),
							children: notice.text
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "uniterminal-session-layout",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("aside", {
								className: "uniterminal-connection-sidebar",
								"aria-label": "会话连接",
								children: sessionBar
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-col-gap uniterminal-grow uniterminal-fill",
								style: { display: launcherVisible ? "none" : "flex" },
								children: [
									sessionToolbar,
									appearanceOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "uniterminal-overlay",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "uniterminal-overlay-panel",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: "uniterminal-row-tight uniterminal-between",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "外观" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
													type: "button",
													title: "关闭",
													"aria-label": "关闭外观面板",
													onClick: () => {
														if (appearanceSnapshot !== void 0) setAppearance(appearanceSnapshot);
														setAppearanceSnapshot(void 0);
														setAppearanceOpen(false);
													},
													children: "×"
												})]
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AppearancePanel, {
												value: appearance,
												onChange: setAppearance,
												onSaved: (next) => setAppearanceSnapshot(next)
											})]
										})
									}),
									sessions.entries.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "uniterminal-col uniterminal-grow uniterminal-fill",
										style: { display: entry.id === activeId && paneView === "terminal" ? "flex" : "none" },
										children: entry.ended === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "uniterminal-col-gap",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "uniterminal-hint",
												children: "会话已结束：宿主上已经没有这条会话（多半是宿主重启或被别处关闭）"
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: "uniterminal-self-center",
												onClick: () => void closeSessionEntry(entry.id),
												children: "关闭"
											})]
										}) : entry.wsUrl === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "uniterminal-col-gap",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: "uniterminal-hint",
												children: [
													"正在接回会话 ",
													entry.title,
													"…"
												]
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: "uniterminal-self-center",
												onClick: () => setReattachKey((key) => key + 1),
												children: "重试"
											})]
										}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [entry.agent === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TerminalView, {
											sessionId: entry.id,
											wsUrl: entry.wsUrl,
											onNotice: setNotice,
											appearance
										}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "uniterminal-dual",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
												className: "uniterminal-dual-pane",
												"aria-label": "用户通道",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													className: "uniterminal-channel-label",
													children: "用户通道"
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TerminalView, {
													sessionId: entry.id,
													wsUrl: entry.wsUrl,
													onNotice: setNotice,
													appearance
												})]
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
												className: "uniterminal-dual-pane",
												"aria-label": "Agent 通道",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													className: "uniterminal-channel-label",
													children: "Agent 通道"
												}), entry.agent.ended === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "uniterminal-hint",
													children: "Agent 通道已结束"
												}) : entry.agent.wsUrl === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "uniterminal-hint",
													children: "正在接回 Agent 通道…"
												}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TerminalView, {
													sessionId: entry.agent.id,
													wsUrl: entry.agent.wsUrl,
													onNotice: setNotice,
													appearance
												})]
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StatusBar, {
											sessionId: entry.id,
											active: paneView === "terminal" && tabVisible && entry.id === activeId
										})] })
									}, entry.id)),
									activeEntry !== void 0 && visitedViews.has("files") && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "uniterminal-col uniterminal-grow uniterminal-fill",
										style: { display: paneView === "files" ? "flex" : "none" },
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SftpPanel, { sessionId: activeEntry.id })
									}),
									activeEntry !== void 0 && visitedViews.has("tunnels") && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "uniterminal-col uniterminal-grow uniterminal-fill",
										style: { display: paneView === "tunnels" ? "flex" : "none" },
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "uniterminal-overlay",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: "uniterminal-overlay-panel",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: "uniterminal-row-tight uniterminal-between",
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "隧道" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														title: "关闭",
														"aria-label": "关闭隧道面板",
														onClick: () => setPaneView("terminal"),
														children: "×"
													})]
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TunnelPanel, { sessionId: activeEntry.id })]
											})
										})
									})
								]
							}),
							launcherVisible && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "uniterminal-col-gap uniterminal-grow uniterminal-fill",
								children: [
									legacyBanner,
									orphanBanner,
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "uniterminal-grow uniterminal-fill",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HostListView, {
											onSelect: selectHost,
											onManualConnect: manualConnect,
											refreshKey,
											addRequest: hostListAddRequest
										})
									}),
									view === "form" && connectForm
								]
							})
						]
					})
				]
			});
		}
		// src/client/index.ts
		const TAB_ID = TAB_TYPE;
		console.info("[uniterminal] client bundle loaded");
		/** 与真实客户端插件一致：声明依赖的服务名。 */
		const inject = ["slots", "locale"];
		const diag = {
			loaded: true,
			phase: "module",
			inject: ["slots", "locale"],
			services: {
				betterSidebar: "unknown",
				sidebarRightTabs: "unknown",
				inject: "unknown"
			},
			attempts: [],
			at: Date.now()
		};
		/** 最近一次成功的 tab 类型注册的注销器；停用插件（ctx.effect 清理）时撤销。 */
		let tabTypeDispose;
		globalThis.__UNITERMINAL__ = diag;
		function warn(ctx, message) {
			diag.attempts.push({
				target: "warn",
				ok: false,
				error: message
			});
			try {
				const logger = ctx["logger"];
				if (typeof logger === "object" && logger !== null) {
					const logWarn = logger["warn"];
					if (typeof logWarn === "function") {
						logWarn.call(logger, message);
						return;
					}
				}
			} catch {}
			console.warn(message);
		}
		function describe(ctx, key) {
			try {
				const value = ctx[key];
				if (value === void 0 || value === null) return "absent";
				return typeof value;
			} catch (error) {
				return "throws:" + String(error).slice(0, 60);
			}
		}
		function attempt(ctx) {
			const result = registerTab(ctx, {
				id: TAB_ID,
				title: () => "SSH 双通道",
				component: UniterminalTab,
				icon: terminalTabIcon,
				description: "SSH 双通道终端：用户通道 + Agent 通道并排"
			});
			if (result.ok && result.dispose !== void 0) tabTypeDispose = result.dispose;
			reportClient("client.tab-register", {
				ok: result.ok,
				target: result.target,
				error: result.error === void 0 ? null : result.error.slice(0, 240)
			});
			const entry = {
				target: result.target,
				ok: result.ok
			};
			if (result.error !== void 0) entry.error = result.error;
			diag.attempts.push(entry);
			return result;
		}
		/** 浏览器半边入口：注入样式 + 注册右栏 tab 类型；任何失败都只记录，绝不拖垮 web shell。 */
		function apply(ctx) {
			diag.phase = "apply";
			diag.services = {
				betterSidebar: describe(ctx, "betterSidebar"),
				sidebarRightTabs: describe(ctx, "sidebarRightTabs"),
				inject: typeof ctx["inject"]
			};
			console.info("[uniterminal] apply called, services seen:", diag.services);
			try {
				ensureUniterminalCss();
			} catch (error) {
				console.warn("uniterminal: style injection failed:", error);
			}
			const effect = ctx["effect"];
			if (typeof effect === "function") try {
				effect.call(ctx, () => () => {
					const dispose = tabTypeDispose;
					tabTypeDispose = void 0;
					let closed = 0;
					try {
						closed = closeOwnedSidebarTabs(ctx);
					} catch {}
					try {
						dispose?.();
					} catch {}
					reportClient("client.tab-cleanup", { closed });
				});
			} catch (error) {
				console.warn("uniterminal: cleanup hook failed:", error);
			}
			try {
				const first = attempt(ctx);
				if (first.ok) {
					diag.finalTarget = first.target;
					console.info("[uniterminal] tab type registered into " + first.target);
					return;
				}
				let settled = false;
				const finish = (ok, target, error) => {
					if (settled) return;
					settled = true;
					diag.finalTarget = target;
					if (!ok) {
						diag.finalError = String(error);
						console.info("[uniterminal] registration FAILED, target=" + target);
						warn(ctx, "uniterminal: right pane unavailable (" + target + "): " + String(error));
					} else console.info("[uniterminal] tab type registered into " + target + " (after waiting)");
				};
				const injectFn = ctx["inject"];
				if (typeof injectFn === "function") {
					const waitFor = (service) => {
						injectFn([service], (scoped) => {
							const result = attempt(scoped);
							finish(result.ok, result.target, result.error);
						});
					};
					waitFor("betterSidebar");
					waitFor("sidebarRight");
				}
				let attempts = 0;
				const timer = setInterval(() => {
					attempts += 1;
					const result = attempt(ctx);
					if (result.ok) {
						clearInterval(timer);
						finish(true, result.target);
						return;
					}
					if (attempts >= 10) {
						clearInterval(timer);
						finish(false, result.target, result.error);
					}
				}, 300);
			} catch (error) {
				diag.phase = "apply-failed";
				reportClient("client.apply-failed", { error: String(error).slice(0, 240) });
				console.warn("uniterminal: apply failed without breaking the shell:", error);
			}
		}
		exports.TAB_ID = TAB_ID;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
