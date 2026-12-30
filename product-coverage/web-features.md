本文件是 HagiCode Web 应用的功能清单与 Docs 对照表，仅供内部核对文档与源码是否一致，不发布。生成日期为 2026-12-24，本轮已修正 12 处过时说法，补写 1 处缺失说明，相应状态已改为一致。对照的 Web 源码提交为 repos/web 的 b35494c04。状态含义：一致 表示 Docs 描述了该功能，且没有与源码矛盾之处。过时 表示 Docs 描述了该功能，但其中某项具体说法（名称、路径、默认值、限制、步骤或界面文案）与当前源码不符，不符之处写在源码依据列分号之后。缺失 表示没有 Docs 页面覆盖该功能，或只有一句带过。对应 Docs 页面 中标注〔另一 worker〕的页面不在本轮编辑范围内。

2026-12-26 追加 4 行（Agent 调度、标准用语入口、新提案跳过 specs、额度暂停），对照 web `dbe685ec5`、hagicode-core `a13bf4fa`、cli `57f6a75`，只查了中文页面：一致 1 项，缺失 3 项。

2026-12-27 同步批次：超级燃烧整体移除、由额度调度接替。对照 web `f1da8d498`、hagicode-core `fcd5ba48`（移除提交：web `4e8082519`、`ce44fa0b6`、`9ca7abe8d`、`b70d8e92c`、`186dd6fa8`、`52d85077d`，core `c07ecf63`、`4878f587`），cli `9dbc785`。中文与 9 种译文已同步。web 与 core 的其他提交未对照。

2026-12-27 手机端同步批次：“新提案跳过 specs”补进 Docs，改为一致。本批只按 web `f8dbba19d` 核对手机端（结果在 `platform-and-scenarios.md` 第十四节）和这一项，本表其余行没有重新核对，基线仍是 `b35494c04`。

2026-12-27 Web 非手机端同步批次：按提交标题走查 `b35494c04..f8dbba19d`（不含 `mobile`），对有用户可见变化的部分核对源码并修改中文与 9 种译文（提交 `76d92705de`、`88dd3c1c44`、`f72cd8f335`、`f9d96efb5b`）。表中其余行没有逐行重新核对。无需文档：行内批注、常用评论设置与 Smart Scope 的移除（Docs 现行页面没有相关描述），其他项目的星系视图、矩阵版式、Mermaid 深色配色（只改外观），TurboEngine Ultra 槽位图（已定结论），`X-Hagi-Client` 请求头与组件库替换（内部改动）。web 演示导览均有对应的 TryDemo 按钮，译文位置一致。

2026-12-27 复核批次：全表基线改为 web `f8dbba19d`。做法是对比 `b35494c04..f8dbba19d` 中各行源码依据的文件差异和简体中文界面文案差异，对影响行为的改动读源码，再按提交标题核对有没有漏行。结论：源码依据文件没有变化的行沿用原状态；文件有变化但界面文案和行为没有变化的行（多为换用 `@hagicode/ui` 组件、删除无人引用的代码）沿用原状态，这类文件没有逐行通读；其余行已按上述差异改正或补行。改正：修正 3 处已不存在的源码路径；“快捷输入框”一行原指已移除的聊天坞，改为右键菜单输入框；`views.mdx` 两条泳道补上“已暂停”（`41c2507db9`）；`proposals.mdx` 导入一节的“提交标注”改为在审阅阶段发消息（`d34bb317be`），这两处含 9 种译文。截图本批没有重拍，顶栏视图切换器移位和 Agent 调度改版之前拍的图可能与现界面不一致。手机端见 `platform-and-scenarios.md` 第十四节。

2026-12-28 核对批次：web `f8dbba19d..15b8eb398`，全表基线改为 `15b8eb398`。Loop 账本与设置改版（`4325625c5`）写入 `loop.mdx`，规划方向新增 5 个写入 `proposals.mdx` 和 `settings.mdx`，中文与 9 种译文同步。无需文档：“全部”星系中心改为随机行星、说明文字去掉数量（`9e903843e`，只改外观），演示数据增加 Agent（`fe3b6d211`），去掉对没有规划方向目录的旧服务端和旧本地快照的兼容（`15b8eb398`，界面操作不变）。设置页的规划方向截图拍于新增方向之前，需要重拍。

2026-12-29 同步批次：逐提交核对 web `f8dbba19d..6091f6422`、hagicode-core `92643594..e3606168`、cli `39e77ee..55fe383`、hagicode-desktop `d1cb253..b0d6080`，全表基线改为 web `6091f6422`、hagicode-core `e3606168`、cli `55fe383`、hagicode-desktop `b0d6080`。新增页面 `adjutant.mdx` 与 `session-events.mdx`，中文与 9 种译文同步，本批新增行见表末。无需文档：“全部”星系的金色效果与主题扫描脚本（`adb8c17bc`、`22176a22b`，只改外观或内部），`@hagicode/ui` 升级与生成代码，新建会话对话框的性能改动（`e8d45a7f7`），web-demo 启动图与演示数据（`700f199b1`、`fe3b6d211`），内置头像换图与画廊标题修正（`1c1955ce6`、`c00dbf06f`，只改画面与术语），Loop 轮次折叠消息改为显示结尾（`108781892`，页面未描述预览内容），旧服务端规划方向兼容移除（`15b8eb398`，界面操作不变）。截图本批没有重拍：Agent 调度页、状态栏、内置头像和项目矩阵的旧图可能与现界面不一致。此行以上各批次中“基线”的旧提交号只是当时的记录。

2026-12-29 第二批：web `6091f6422..ac2091eac`、hagicode-core `e3606168..0bb08499`，cli、hagicode-desktop 无新提交，全表基线改为 web `fd2a01df4`、hagicode-core `0bb08499`。Agent 调度演示导览（`ac2091eac`）和其后的副官导览（`fd2a01df4`，按钮加到 `adjutant.mdx`，基线记到 `fd2a01df4`）的 TryDemo 按钮加到 `usage-and-quota.mdx` 的额度调度一节，中文与 9 种译文同步；同一提交只在应用里加了导览定位属性。无需文档：kimi 系列立绘（`0bb08499`，只改画面）。

2026-12-29 截图批次：按 web `fd2a01df4` 的 web demo 重拍了顶栏视图切换器移位、Agent 调度改版、状态栏、内置头像、项目矩阵和规划方向相关的截图，`desktop/02` 按 hagicode-desktop `b0d6080` 的 desktop demo 重拍，中文与 9 种译文的图片说明已同步。上面各批次提到的待重拍项已处理。当时遗留的桌面端旧图在下面的“桌面端与头像截图批次”处理。

2026-12-29 第三批：web `fd2a01df4..c50081715`、hagicode-core `0bb08499..777776e0`，cli、hagicode-desktop 无新提交，全表基线改为 web `c50081715`、hagicode-core `777776e0`。会话事件演示导览（`c50081715`）的 TryDemo 按钮加到 `session-events.mdx`，中文与 9 种译文同步；同一提交只在应用里加了导览定位属性。无需文档：豆包系列头像与立绘（`777776e0`，新增一套内置画面，没有操作变化，Docs 不逐一列举内置头像系列）。

2026-12-29 桌面端与头像截图批次：桌面端按 hagicode-desktop `b0d6080` 的 desktop demo 重拍 `desktop/01`、`03`、`04`、`05`、`06`、`07`，原图都带有已移除的侧栏相关站点区块（`e68158d`），其中 `07` 的区块在引导遮罩后面。web 端按 `c50081715` 的 web demo 重拍 `agents/02`、`11` 和 `skill-kits/03`：内置头像已换图（`1c1955ce6`），`02` 的新建抽屉布局也已改版。中文与 9 种译文的图片说明同步改了两类内容，`02` 改为描述现在的装备槽布局，`11` 和 `03` 换成图中 demo Agent 的名字（Ember、Harbor）。`agents/16` 当时保留，处理见下一段。仍未重拍：等 web demo 数据修好后再拍的 `backlog/01`（图中的 No longer exists 标签来自 demo 数据）。名单以外的图片本批没有检查。

2026-12-29 第四批：web `c50081715..b1d8d67a9`、hagicode-core `777776e0..aa522dcd`、cli `55fe383..87213f2`，hagicode-desktop 无新提交，全表基线改为 web `b1d8d67a9`、hagicode-core `aa522dcd`、cli `87213f2`。新增的 `hagi quota` 子命令（`b0048a9`）写入 `hagi-cli.mdx`，中文与 9 种译文同步，记录见 `platform-and-scenarios.md` 第十七节。无需文档：状态栏演示导览加一步指向 Agent 负载面板（`b1d8d67a9`，`status-bar-and-progress.mdx` 已有 TryDemo 按钮和面板说明），千问系列头像与立绘（`aa522dcd`，只增加内置画面），gRPC 桩代码（`87213f2`）。

2026-12-29 `agents/16` 补拍：web demo 没有给 GitHub Copilot 下发模型分支，模型列表因此没有分组。在 web `b1d8d67a9` 的导出副本里给 demo 加上这一分支，数据取自 hagicode-core 内置目录 `secondary-professions.index.json`（含 `preferenceGroup`），据此重拍，中文与 9 种译文的图片说明改为图中的 Agent 名和分组数量。这处 demo 数据改动还没有提交到 `repos/web`，公开的 web demo 目前看不到分组。

2026-12-29 第五批：web `b1d8d67a9..f55d748e6`、hagicode-core `aa522dcd..6cd90a7f`、cli `87213f2..ddd14a6`、hagicode-desktop `b0d6080..72f64506`，全表基线改为这四个提交。新增行见表末。副官职责列表和资源卡片的截图本批没有重拍，可能与现界面不一致。

2026-12-29 第六批：web `f55d748e6..f7ebc0163`、hagicode-core `6cd90a7f..66d2c497`、cli `ddd14a6..9904308`，全表基线改为这三个提交。归档 Loop 与主控会话的联动、浏览器监控和遥测配置记在 `platform-and-scenarios.md` 第十九节。

2026-12-29 第七批：web `f7ebc0163..542cf903f`、hagicode-core `66d2c497..18815520`，cli 无新提交，全表基线改为 web `542cf903f`、hagicode-core `18815520`。无需文档，逐项记在 `platform-and-scenarios.md` 第二十节。第五批遗留的截图项已复查：`adjutant.mdx` 没有截图；Agent 调度页的 `status/15-agent-scheduling.avif` 不用重拍，web demo 的资源数据没有显示名称、说明和标签，资源卡片的画面不变。

2026-12-29 第八批：web `542cf903f..1e4169911`、hagicode-core `18815520..bbabbef0`，cli 无新提交，全表基线改为 web `1e4169911`、hagicode-core `bbabbef0`。逐项记在 `platform-and-scenarios.md` 第二十一节。

2026-12-29 第九批：web `1e4169911..337c44055`、hagicode-core `bbabbef0..1be244f8`、cli `9904308..3056cbc`，hagicode-desktop 无新提交，全表基线改为 web `337c44055`、hagicode-core `1be244f8`、cli `3056cbc`。副官的唤醒记录、值班设置改版和 `hagi adjutant` 命令写入 `adjutant.mdx` 与 `hagi-cli.mdx`，中文与 9 种译文同步，逐项记在 `platform-and-scenarios.md` 第二十二节。

2026-12-29 复核：web `1e4169911`、hagicode-core `bbabbef0`、cli `9904308`、hagicode-desktop `72f64506` 之后没有新提交。“编辑 Agent”一节写明灵魂文本框在“更多”面板里（`HeroManagementEditorContent.tsx`），中文与 9 种译文一致。

| 功能 | 解决什么问题 | 源码依据 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- | --- |
| 布局切换器 | 在看板、矩阵、指挥、待办、节律和 Agent 调度之间切换 | components/layout/LayoutSwitcher.tsx；pages/MainLayout.tsx | user-guide/views.mdx；user-guide/keyboard-shortcuts.mdx | 一致 |
| 经典布局 | 保留传统的会话列表视图 | components/session/SessionList/ClassicView.tsx；store/slices/layoutSlice.ts | user-guide/views.mdx | 一致 |
| 执行流看板 | 按提案与审阅、执行、归档分泳道查看进度，是默认视图 | store/slices/layoutSlice.ts；utils/kanbanUtils.ts | user-guide/views.mdx | 一致 |
| 操作台看板 | 用待处理、进行中、已归档三列快速查看状态 | locales/zh-CN/common/kanban.yml；components/layout/LayoutSwitcher.tsx | user-guide/views.mdx | 一致 |
| 项目 × 状态矩阵 | 按项目与状态交叉查看会话 | components/kanban/matrix/matrixModel.ts | user-guide/views.mdx | 一致 |
| 指挥视图 | 用固定磁贴盯住关键会话 | components/kanban/command/usePinnedSessions.ts；types/kanbanViews.ts | user-guide/views.mdx | 一致 |
| 命令面板 | 搜索命令、页面、设置和已加载的会话 | components/shortcuts/CommandPalette.tsx；lib/palette/sources.ts | user-guide/keyboard-shortcuts.mdx | 一致 |
| 键盘快捷键面板 | 列出当前屏幕真正可用的快捷键 | components/shortcuts/ShortcutHelpPanel.tsx | user-guide/keyboard-shortcuts.mdx | 一致 |
| 顶栏页面快捷键 | 用 g 加字母跳转顶栏页面，超时 1.5 秒 | lib/shortcuts/catalog.ts；lib/shortcuts/sequence.ts；pages/MainLayout.tsx | user-guide/keyboard-shortcuts.mdx | 一致 |
| 会话列表快捷键 | j、k 移动焦点，c 新建普通会话（仅经典布局） | components/session/SessionList/ClassicView.tsx；components/session/SessionCreateButtonGroup.tsx | user-guide/keyboard-shortcuts.mdx | 一致 |
| 会话输入框快捷键 | 用 / 或 i 聚焦输入框，Esc 离开，Enter 发送，Shift+Enter 换行，Tab 切换编辑与只读 | components/conversation/ConversationInputArea.tsx；components/ConversationDetailPanel.tsx | user-guide/keyboard-shortcuts.mdx | 一致 |
| 下一步卡片数字键 | 用小键盘 1 至 9 选中后续建议 | components/conversation/useNextStepNumpadShortcuts.ts | user-guide/keyboard-shortcuts.mdx | 一致 |
| 创建对话框快捷键 | Ctrl 或 ⌘ 加 Enter 提交，套用最近组合的数字快捷键 | lib/shortcuts/platform.ts；components/proposal/create-dialog/RecentSetupsStrip.tsx | user-guide/keyboard-shortcuts.mdx；user-guide/sessions.mdx | 一致 |
| 文件差异页面快捷键 | 用 [ 与 ] 切换上一个、下一个变更文件 | pages/SessionFileDiffPage.tsx | user-guide/keyboard-shortcuts.mdx | 一致 |
| 顶栏页面入口 | 从顶栏进入 Agents（默认主题；其他主题显示各自的名称，如奇幻冒险主题为“冒险团”）、HagiTask、技能、Vault、设置向导和设置 | pages/MainLayout.tsx；locales/zh-CN/common/header.yml | user-guide/index.mdx；user-guide/keyboard-shortcuts.mdx | 一致 |
| 状态栏主要项目 | 底部显示 AI 通道状态、运行中会话、休息提醒、Loop 与版本等 | components/StatusBar.tsx；components/UnifiedAiMonitoringIndicator.tsx | user-guide/status-bar-and-progress.mdx | 一致 |
| Agent 调度（共享资源的占用、排队与资源池，`hagi agent resource`） | 查看哪个会话占着资源、谁在排队，必要时强制释放 | components/resource/ResourceLayoutPage.tsx；components/resource/board/；cli/src/commands/agent/resource/ | user-guide/status-bar-and-progress.mdx；user-guide/hagi-cli.mdx（资源队列） | 一致 |
| 版本与更新提醒 | 显示当前版本，发现新版本时弹出提示并可打开发布说明 | store/hooks/useUpdateInfo.ts；services/versionCheckService.ts | user-guide/status-bar-and-progress.mdx；user-guide/settings.mdx | 一致 |
| 休息提醒 | 定时提醒喝水、拉伸或站起活动，可设间隔与提醒主题 | components/configPanel/HydrationSettingsPanel.tsx；store/slices/hydrationReminderSlice.ts；status-bar-and-progress.mdx 第 78 行写间隔预设为 15、30、45 和 60 分钟，源码为 5、15、30、45 和 60 分钟（HydrationSettingsPanel.tsx 第 131 行） 〔本轮已修正〕 | user-guide/status-bar-and-progress.mdx；user-guide/settings.mdx | 一致 |
| 成就与奖杯殿堂 | 显示每日与全局成就，点击打开成就抽屉 | components/statusbar/achievementDrawer；components/statusbar/DailyAchievementPopover.tsx | user-guide/status-bar-and-progress.mdx；user-guide/settings.mdx | 一致 |
| 主题切换 | 按分类选择亮色或暗色主题，并可按时间自动轮换 | store/slices/themeSlice.ts；components/theme/themeCatalog.ts；store/slices/themeAutoSwitchSlice.ts | user-guide/settings.mdx | 一致 |
| 界面语言切换 | 在界面支持的语言之间切换 | components/LanguageSelectDialog.tsx；locales/locale-metadata.js | user-guide/settings.mdx；user-guide/index.mdx；quick-start/wizard-setup.mdx | 一致 |
| 初始化向导 | 首次使用时分步完成语言与主题、Hagicoder、项目和社区设置 | constants/wizard.ts；components/wizard/InitializationWizardDrawer.tsx | quick-start/wizard-setup.mdx；user-guide/index.mdx | 一致 |
| 设置分组与标签页 | 把设置项按主题分组，便于找到对应标签页 | components/configPanel/tabs.tsx；locales/zh-CN/config.yml | user-guide/settings.mdx | 一致 |
| 设置搜索 | 按名称、说明或关键词定位设置项 | components/configPanel/settingsSearch/matchSettings.ts；components/configPanel/settingsSearch/SettingsSearch.tsx | user-guide/settings.mdx | 一致 |
| 品牌自定义 | 替换顶栏 Logo、应用标题、跳转链接和浏览器标题 | components/settings/tabs/general/BrandCustomizationSettingsCard.tsx | user-guide/settings.mdx | 一致 |
| 字体连字 | 控制代码连字字形是否合并显示，默认开启 | components/settings/tabs/general/FontLigaturesSettingsCard.tsx；types/settings.ts | user-guide/settings.mdx | 一致 |
| 安装应用 | 把 HagiCode 安装为独立应用（PWA） | components/settings/tabs/general/PwaInstallSettingsCard.tsx；services/pwa/installPrompt.ts | user-guide/settings.mdx | 一致 |
| 路径链接 | 设定聊天消息中路径的打开方式 | components/settings/tabs/general/PathOpenModeSettingsCard.tsx；types/settings.ts | user-guide/settings.mdx | 一致 |
| 自动打开昨日战报 | 新的一天加载应用时决定是否自动弹出昨日战报 | components/settings/tabs/general/YesterdayBattleReportSettingsCard.tsx | user-guide/settings.mdx | 一致 |
| 无人值守时段 | 设定每日无人值守时段，供节律跳过人工确认 | components/settings/tabs/general/UnattendedHoursSettingsCard.tsx | user-guide/settings.mdx；user-guide/cadence.mdx | 一致 |
| 通知渠道与状态规则 | 控制会话状态提醒的总开关、Toast、浏览器、语音和音效 | components/settings/tabs/notifications/NotificationSettingsTab.tsx；store/slices/notificationsSlice.ts | user-guide/settings.mdx | 一致 |
| 全局通知规则 | 面向整个工作区的提醒规则及其参数范围 | components/settings/tabs/notifications/GlobalNotificationsSection.tsx | user-guide/settings.mdx | 一致 |
| 通知内容模板 | 按会话状态自定义通知标题与正文 | components/settings/tabs/notifications/NotificationTemplateEditor.tsx | user-guide/settings.mdx | 一致 |
| 重置通知 | 把通知页全部设置恢复为默认值 | components/settings/tabs/notifications/NotificationResetSection.tsx | user-guide/settings.mdx | 一致 |
| 确认提示 | 控制各类操作前的确认弹窗 | components/configPanel/ConfirmDialogSettings.tsx；store/slices/confirmDialogSlice.ts | user-guide/settings.mdx | 一致 |
| 关于与新版本提示 | 查看版本与构建信息，发现新版本时弹出对话框 | components/configPanel/AboutTabContent.tsx；components/update/UpdateDialog.tsx | user-guide/settings.mdx | 一致 |
| 启动画面 | 设定启动时插画的显示与选择方式 | components/settings/tabs/startup-splash/StartupSplashSettingsTab.tsx | user-guide/settings.mdx | 一致 |
| 状态栏滚动与推广 | 控制状态栏滚动区及其中的推广内容 | components/settings/tabs/status-bar-scroll/StatusBarScrollSettingsTab.tsx；store/slices/statusBarScrollSlice.ts | user-guide/settings.mdx | 一致 |
| 信息槽 | 在看板泳道等位置轮换显示用量、统计等简短摘要 | components/settings/tabs/ambient-slots/AmbientSlotsSettingsView.tsx；store/slices/ambientSlotsSlice.ts | user-guide/settings.mdx | 一致 |
| TokenMonitor 设置 | 配置状态栏今日用量、用量与限额来源、配额进度和网关地址 | components/settings/tabs/tokenmonitor/TokenMonitorSettingsTab.tsx | user-guide/settings.mdx | 一致 |
| Mermaid 图表外观 | 选择 Mermaid 图表的视觉预设 | components/settings/tabs/flow/MermaidAppearanceSettingsTab.tsx；store/slices/themeSlice.ts | user-guide/settings.mdx | 一致 |
| 视图通用 | 对所有视图生效的会话排序、归档显示和背景图 | components/settings/tabs/session-list/SessionListSettings.tsx；components/settings/tabs/session-background/SessionBackgroundImageSettingsTab.tsx | user-guide/settings.mdx | 一致 |
| 项目 × 状态矩阵创建按钮 | 设定矩阵每个项目行显示哪些创建按钮 | components/settings/tabs/kanban/MatrixViewSettingsTab.tsx；types/kanbanViews.ts | user-guide/settings.mdx | 一致 |
| 指挥视图设置 | 设定指挥墙的磁贴数、固定方式和布局 | components/settings/tabs/kanban/CommandViewSettingsTab.tsx；types/kanbanViews.ts | user-guide/settings.mdx | 一致 |
| 聊天视图设置 | 设定普通会话的编辑模式、历史工具调用折叠、回到顶部位置和默认发送动作 | components/settings/tabs/flow/ChatHistorySettingsTab.tsx；store/chatRunningDefaultActionStore.ts | user-guide/settings.mdx | 一致 |
| 智能体资源限制 | 限制每个智能体及其子进程的内存与 CPU，仅 Linux 显示 | components/settings/tabs/flow/AgentResourceLimitsTab.tsx；types/settings.ts | user-guide/settings.mdx | 一致 |
| 错误重试 | 终态失败后自动补发尝试的次数与间隔 | components/settings/tabs/flow/ProviderErrorRetryPanel.tsx；types/settings.ts | user-guide/settings.mdx | 一致 |
| 状态后续动作 | 会话进入指定状态后自动执行动作，例如归档 | components/settings/tabs/flow/PostStateActionsSettingsTab.tsx | user-guide/settings.mdx | 一致 |
| 快速操作 | 把常用项目命令做成按钮，执行后保留历史 | components/settings/tabs/quickActions/QuickActionForm.tsx；components/settings/tabs/quickActions/ExecutionHistory.tsx | user-guide/settings.mdx | 一致 |
| 常用短语 | 在消息框的 @ 选择器中插入路径和预存短语 | components/settings/tabs/flow/CommonPhrasesSettingsTab.tsx；components/path-reference/PathReferencePicker.tsx | user-guide/sessions.mdx；user-guide/settings.mdx | 一致 |
| Haginput 设置 | 选择输入模式，设置自动连接、提示音和远程输入测试框 | components/configPanel/VoiceRecognitionSettings.tsx；services/frontendConfigBootstrap.ts | user-guide/settings.mdx；user-guide/voice-input.mdx | 一致 |
| 普通会话创建 | 选择 Agent 后开始一次普通会话，或经对话框创建 | components/session/SessionCreateButtonGroup.tsx | user-guide/sessions.mdx；quick-start/conversation-session.mdx | 一致 |
| 新想法 | 用一段需求描述起草提案，可自动生成并进入审阅 | components/session/SessionCreateButtonGroup.tsx；components/proposal/create-dialog/StepRequirementPanel.tsx | user-guide/sessions.mdx | 一致 |
| 会话列表与会话卡片 | 按组查看会话，通过右键或菜单执行跳转仓库、归档、删除等操作 | components/session/SessionList/SessionListItemActions.tsx；components/session/SessionList.tsx | user-guide/sessions.mdx | 一致 |
| 批量操作 | 多选会话后批量发送消息、归档或删除 | components/session/SessionList.tsx；components/session/BulkSessionMessageDialog.tsx | user-guide/sessions.mdx | 一致 |
| 接续到新会话或新提案 | 把已有会话的摘要带到新会话或新提案中继续 | components/conversation/ContinuationDestinationDialog.tsx；components/conversation/ConversationDetailHeader.tsx | user-guide/sessions.mdx | 一致 |
| 最近组合 | 在创建对话框中一键套用最近用过的项目、Agent 与设置组合 | utils/proposalSetupMemory.ts；components/proposal/create-dialog/RecentSetupsStrip.tsx | user-guide/sessions.mdx | 一致 |
| 右键菜单快捷输入框 | 不打开会话，直接向它发一句话或插话（抽屉底部的聊天坞已移除，见文末对应行） | components/session/ContextMenuMessageInput.tsx；components/session/QuickSessionMessageInput.tsx | user-guide/sessions.mdx；user-guide/steer-and-answer.mdx | 一致 |
| 聊天消息与历史折叠 | 折叠长消息和较早的工具调用，便于阅读当前一轮 | components/conversation/MessageRenderer.tsx；components/conversation/HistoricalToolTally.tsx | user-guide/sessions.mdx；user-guide/settings.mdx | 一致 |
| 排队消息与定时发送 | 运行中排队发送，或定时在指定时间发送 | components/conversation/QueuePopover.tsx；components/conversation/ScheduledSendControl.tsx | user-guide/sessions.mdx；user-guide/steer-and-answer.mdx | 一致 |
| 运行中插话 | 运行中把新指示插入当前任务，不必等它结束 | utils/agentCliRegistry.ts；components/conversation/steerModel.ts | user-guide/steer-and-answer.mdx | 一致 |
| 运行中回答与提问 | Agent 提问时在卡片中作答，不必打断运行 | components/conversation/QuestionCard.tsx | user-guide/steer-and-answer.mdx | 一致 |
| 下一步卡片 | 把 Agent 给出的后续建议做成可选项，选中后一并采纳执行 | components/conversation/NextStepStepItem.tsx；components/conversation/nextStepSelection.ts | quick-start/conversation-session.mdx；user-guide/keyboard-shortcuts.mdx | 一致 |
| 会话文件与变更文件 | 查看本会话改动过的文件，区分新建与修改 | components/conversation/SessionChangedFilesPanel.tsx；components/conversation/changedFilesModel.ts | user-guide/session-files-and-diff.mdx | 一致 |
| 文件差异页面 | 在单独页面查看单个文件的改动，可切换范围与换行 | pages/SessionFileDiffPage.tsx；pages/sessionFileDiffViewPreference.ts | user-guide/session-files-and-diff.mdx | 一致 |
| 范围选择 | 为提案或任务选定可修改与只读参考的仓库、Vault 和项目 | components/proposal/MonoSpecsRepositorySelector/index.tsx；components/proposal/ProposalVaultSelector.tsx；components/scope-selection/OtherProjectsSelector.tsx | user-guide/scope-and-checklist.mdx | 一致 |
| 创建清单 | 提交前列出必填项，逐项完成后才允许提交 | components/creation-checklist/creationChecklist.ts；components/creation-checklist/CreationChecklistPanel.tsx | user-guide/scope-and-checklist.mdx | 一致 |
| 会话编辑与只读模式 | 切换 Agent 能否修改文件，默认值由会话类型和设置决定 | components/conversation/ConversationModeSwitch.tsx；utils/conversationModePreferenceStorage.ts | user-guide/sessions.mdx；user-guide/settings.mdx | 一致 |
| 提示词库 | 项目提示词以 Markdown 文件随 Git 共享，可分集合、建索引，并在 HagiTask 中作为文件输入 | components/prompt-library/PromptLibraryWorkspace.tsx；components/preset-task/presetTaskFileInput.ts | user-guide/prompt-library.mdx | 一致 |
| 并行代理 | 同时运行多个会话，在指挥视图中盯进度并就地回答提问 | components/kanban/command/KanbanCommandView.tsx；components/kanban/command/commandGroups.ts | quick-start/parallel-agents.mdx；user-guide/views.mdx | 一致 |
| 项目列表与添加项目 | 把本地文件夹登记为项目，并在项目栏中切换 | components/project/SingleProjectTab.tsx；components/ProjectList.tsx | user-guide/projects.mdx | 一致 |
| 项目详情 | 查看并修改项目信息、图标与各标签页 | components/project/ProjectDetailPanel.tsx | user-guide/projects.mdx | 一致 |
| 标准用语入口（项目详情的“标准用语”标签） | 找到配置入口 | components/project/ProjectDetailPanel.tsx | guides/scenarios/team-conventions.mdx | 一致 |
| 项目图标 | 为项目选择猫咪、文本缩写或上传图片，默认值在设置中设定 | components/project/ProjectIconSettings.tsx；components/settings/tabs/projects/ProjectIconModeSelector.tsx | user-guide/projects.mdx；user-guide/settings.mdx | 一致 |
| 仓库列表与仓库图标 | 查看项目内各仓库状态，并为仓库设置图标 | components/project/MonoSpecsManagementTab.tsx；components/repository-icons/LucideIconPickerDialog.tsx | user-guide/projects.mdx | 一致 |
| MonoSpecs 仓库选择器 | 提案创建时按最近与常用两行快速选择仓库 | components/proposal/MonoSpecsRepositorySelector/RepositorySelectionPanel.tsx | user-guide/proposals.mdx；user-guide/settings.mdx | 一致 |
| Agent（英雄）列表与设置 | 创建和编辑 Agent 的 CLI、模型、套件与出战状态 | components/hero/HeroConfigList.tsx；components/hero/HeroManagementPanel.tsx | user-guide/agents.mdx | 一致 |
| 执行器与模型选择 | 为 Agent 选择执行的 CLI，并在支持时设置推理强度 | types/heroReasoning.ts；components/hero/HeroModelSelector.tsx | user-guide/agents.mdx | 一致 |
| Magpie 模型目录 | 在模型选择器中显示 Magpie 的连接与目录状态 | components/hero/MagpieCatalogStatus.tsx；components/hero/useMagpieModelCatalog.ts | user-guide/agents.mdx；user-guide/magpie-gateway.mdx | 一致 |
| 执行场景 | 按提案、HagiTask、提示词等工作类型指定由哪些 Agent 执行 | components/hero/HeroScenarioRail.tsx；utils/scenarioNameResolver.ts | user-guide/agents.mdx | 一致 |
| 提案创建 | 填写需求并选定范围后创建提案，创建后自动优化，并可自动开始规划 | components/proposal/create-dialog/StepRequirementPanel.tsx；components/session/autoPlanningAfterOptimization.ts | user-guide/proposals.mdx；quick-start/proposal-session.mdx | 一致 |
| 提案阶段图 | 设置抽屉中阶段列表显示完整或精简两种详细程度 | components/settings/tabs/flow/ProposalStageDiagramSettingsTab.tsx | user-guide/settings.mdx | 一致 |
| 提案阶段与流程 | 说明提案从创建到归档经过的阶段与看板泳道 | components/proposal/proposalStageModel.ts；components/proposal/ProposalStageRail.tsx | user-guide/proposals.mdx；quick-start/proposal-session.mdx | 一致 |
| 规划方向 | 为每个 Agent CLI 设置默认规划方向，单个 Hero 可覆盖 | components/settings/tabs/flow/PlanningDirectionSettingsTab.tsx；utils/proposalExploreModePersistence.ts | user-guide/proposals.mdx；user-guide/settings.mdx | 一致 |
| 新提案跳过 specs | 在规划方向设置中控制生成提案时是否编写 OpenSpec 规格 | components/settings/tabs/flow/PlanningDirectionSettingsTab.tsx；hagicode-core `ProposalPlanningDirectionDefaultsStore.cs`（默认开启） | user-guide/settings.mdx；user-guide/proposals.mdx | 一致 |
| 探索模式 | 生成规划前让 Agent 先探查仓库现状，使计划贴近真实代码 | utils/proposalGenerateRequestResolver.ts；utils/proposalExploreModePersistence.ts | user-guide/proposals.mdx | 一致 |
| 提案归档与生成确认 | 生成规划、立即执行和归档前弹出确认框 | components/session/SessionDetailContent.tsx；store/slices/confirmDialogSlice.ts；页面写归档确认框说明“归档后提案会移至历史记录，无法再修改”，源码为“确定要将此规划归档吗？系统将通过 AI 执行 /openspec:archive，将规划文件移动到归档目录并更新状态。”（session.detail.archiveConfirmationMessage） 〔本轮已修正〕 | user-guide/proposals.mdx；quick-start/proposal-session.mdx | 一致 |
| 提案仓库范围 | 区分可编辑仓库、只读参考仓库和 Vault | components/proposal/ProposalVaultSelector.tsx；components/proposal/ProjectReferenceSelector.tsx | user-guide/proposals.mdx；quick-start/proposal-session.mdx | 一致 |
| 研究 | 用代码调研预设分析仓库，并把结果存入 CodeRef Vault | components/preset-task/CreatePresetTaskDrawer.tsx；components/research/ResearchVaultRoleSelector.tsx | user-guide/research.mdx；user-guide/agents.mdx | 一致 |
| 提案创建设置 | 设定最近与常用两行的卡片数量，以及描述优化后是否自动开始规划 | components/settings/tabs/flow/ProposalCreationSettingsTab.tsx；types/settings.ts；页面写“描述优化后自动开始规划”，源码为“描述优化成功后自动开始规划”（config.yml proposalCreation.autoStartPlanning.label） 〔本轮已修正〕 | user-guide/settings.mdx | 一致 |
| 节律看板 | 在画布上查看和编排节律中的 HagiTask、触发器与绑定 | components/cadence/board/CadenceBoard.tsx；components/cadence/board/useBoardViewport.ts | user-guide/cadence.mdx | 一致 |
| 节律触发器 | 定义何时唤醒任务，以及唤醒后的闸门与分派方式 | components/cadence/triggers/triggerForm.ts；components/cadence/triggers/WakeFields.tsx | user-guide/cadence.mdx | 一致 |
| 人工确认门控 | 任务执行前要求人工确认，设置超时，并可在无人值守时段跳过确认 | components/cadence/triggers/GatesEditor.tsx；components/cadence/triggers/triggerForm.ts | user-guide/cadence.mdx；user-guide/settings.mdx | 一致 |
| 节律运行记录 | 查看每次触发的结果及其去向 | locales/zh-CN/common/cadence.yml | user-guide/cadence.mdx | 一致 |
| 节律排期 | 按时钟和日期查看触发时间表 | components/cadence/schedule/ClockSchedule.tsx；components/cadence/schedule/RhythmGrid.tsx；cadence.mdx 第 74 行写“展开今天已过的触发”，源码标签为“展开今天已过”（ClockSchedule.tsx 第 244 行） 〔本轮已修正〕 | user-guide/cadence.mdx | 一致 |
| 待办看板 | 按状态列查看待办，并显示近期关闭的条目 | utils/backlogRules.ts；components/backlog/header/HeaderBacklogStatus.tsx | user-guide/backlog.mdx | 一致 |
| 待办条目与详情 | 创建、编辑和查看待办条目 | components/backlog/items/BacklogMilestoneDialog.tsx；locales/zh-CN/common/backlogDetail.yml | user-guide/backlog.mdx | 一致 |
| 待办归档 | 把已完成的条目移入归档 | components/backlog/items/BacklogMilestoneGroup.tsx | user-guide/backlog.mdx | 一致 |
| 待办链接与归属 | 把待办关联到提案或会话，并记录归属 | components/backlog/link/BacklogItemLinkField.tsx；locales/zh-CN/common/backlogOwnership.yml | user-guide/backlog.mdx | 一致 |
| Saga | 查看 Saga 的状态、进度、文件与会话，并在顶栏提示未完成数量 | components/saga/sagaPresentation.ts；components/layout/HeaderSagaStatus.tsx | user-guide/sagas.mdx | 一致 |
| HagiTask 列表与来源 | 按标签页列出 HagiTask 包、来源和社区市场 | components/hagitask/HagiTaskSourceList.tsx；locales/zh-CN/common/hagitask.yml | user-guide/skills-and-hagitask.mdx | 一致 |
| HagiTask 管理抽屉 | 调整顺序、查看详情、更改图标和管理来源 | components/hagitask/HagiTaskManagementDrawer.tsx；components/hagitask/HagiTaskDetailPanel.tsx | user-guide/skills-and-hagitask.mdx | 一致 |
| HagiTask 图标选择 | 为 HagiTask 选择或更换图标 | components/hagitask/HagiTaskIconChooserDrawer.tsx；未见独立说明；页面仅在管理抽屉的说明中一处提及“更改图标” 〔本轮已补写〕 | user-guide/skills-and-hagitask.mdx | 一致 |
| HagiTask 社区库 | 浏览并安装社区市场中的 HagiTask | components/hagitask/HagiTaskCommunityGalleryDetail.tsx | user-guide/skills-and-hagitask.mdx | 一致 |
| 预设任务 | 把表单内容另存为收藏，之后再加载 | components/preset-task/CreatePresetTaskDrawer.tsx；components/preset-task/favorites.ts；页面写加载确认为“加载“名称”会替换表单中当前已填写的内容。”，源码为“……会替换表单中当前已填写的值。” 〔本轮已修正〕 | user-guide/skills-and-hagitask.mdx | 一致 |
| 技能工作区 | 在套件、全部技能、来源三个标签页中查看和管理技能 | components/skills/SkillsWorkspacePanel.tsx；components/skills/SkillBaseLoadSummary.tsx；页面写“冲突：名称与内置技能重名，无法加载。”，源码为“冲突”后接“此名称也是内置技能的名称，因此该技能无法加载。”（SkillBaseLoadSummary.tsx 第 106 行） 〔本轮已修正〕 | user-guide/skills-and-hagitask.mdx | 一致 |
| 技能套件 | 把相关技能组成套件，并装备给 Agent | components/skills/SkillKitDialogs.tsx | user-guide/skill-kits.mdx | 一致 |
| 自定义技能库登记 | 把来源文件夹登记为自定义技能库 | store/slices/skillGallerySlice.ts；components/skills/UserSkillBasesPanel.tsx | user-guide/skills-and-hagitask.mdx | 一致 |
| 技能排除目录 | 把技能库中不需要搜索的文件夹排除在外 | components/skills/skillBaseExcludedFolders.ts；components/skills/SkillBaseExcludedFoldersEditor.tsx；页面写“排除的文件夹必须位于这个技能库目录内，未做任何修改。”，源码显示的是服务端英文原文（repos/hagicode-core/src/PCode.Application/Services/UserSkillBaseService.cs 第 135 行），web 中无对应中文文案 〔本轮已修正〕 | user-guide/skills-and-hagitask.mdx | 一致 |
| Git 面板 | 查看项目内各仓库的变更与同步状态，并推送、拉取、Rebase | components/git/GitTab.tsx；components/git/GitRepositoryBriefPane.tsx | user-guide/git.mdx | 一致 |
| Git 状态监控 | 定期刷新各仓库的 Git 状态 | components/settings/tabs/git/GitSettingsTab.tsx；store/slices/gitConfigSlice.ts | user-guide/settings.mdx；user-guide/git.mdx | 一致 |
| 超级提交 | 由 AI 把未提交改动分组提交，可选推送 | components/git/GitRepositoryBriefPane.tsx；components/git/AutoComposeConfirmDrawer.tsx | user-guide/git.mdx；guides/ai-compose-commit.md〔另一 worker〕 | 一致 |
| 提交身份 Git Profile | 为超级提交保存并选择作者名称与邮箱 | components/settings/tabs/git/GitProfileEditorDialog.tsx；components/settings/tabs/git/GitProfileList.tsx | user-guide/settings.mdx；user-guide/git.mdx | 一致 |
| 提交尾注 | 设置 Signed-off-by 与 Co-Authored-By 的默认值，未启用 Turbo Engine 时锁定 | components/settings/tabs/git/GitSettingsTab.tsx；store/slices/gitConfigSlice.ts | user-guide/settings.mdx；user-guide/git.mdx | 一致 |
| 超级提交的推送与变基默认 | 设定超级提交默认是否推送，以及推送前是否先 pull --rebase | store/slices/gitConfigSlice.ts；components/git/superCommitOptions.ts | user-guide/settings.mdx；user-guide/git.mdx | 一致 |
| 用量与额度显示 | 在状态栏和面板中查看今日用量、各额度窗口的已用与剩余比例及重置时间 | components/statusbar/TokenMonitorUsageIndicator.tsx；components/statusbar/TokenMonitorLimitsSection.tsx | user-guide/usage-and-quota.mdx；user-guide/status-bar-and-progress.mdx | 一致 |
| 用量来源与限额来源 | 分别选择用量与限额的读取来源，自动模式按固定顺序挑选 | components/settings/tabs/tokenmonitor/TokenMonitorSettingsTab.tsx；store/slices/tokenMonitorSlice.ts | user-guide/usage-and-quota.mdx；user-guide/settings.mdx；user-guide/magpie-gateway.mdx | 一致 |
| Agent CLI 额度探针 | 从本机已登录的 Agent CLI 读取额度窗口，读不到时给出原因 | components/statusbar/TokenMonitorLimitsSection.tsx | user-guide/usage-and-quota.mdx | 一致 |
| 超级燃烧模式（已移除） | 功能已从 Web、后端和 CLI 移除，由额度调度接替 | web `4e8082519` 等；hagicode-core `c07ecf63`、`4878f587` | 各页现行描述已删除（博客与发布说明保留） | 已移除 |
| 额度不足或撞限时暂停会话（“已暂停”状态与额度策略） | 旧的额度暂停已移除；现在由额度调度在暂停线暂停会话，撞限失败的会话在发现额度用尽时一并暂停，额度恢复后按策略逐个恢复；手动暂停不自动恢复 | components/resource/dispatch/；hagicode-core/src/PCode.Application/Services/QuotaDispatch/ | user-guide/usage-and-quota.mdx#额度调度 | 一致 |
| 额度调度：默认策略与会话单独设置 | 按 Agent 设定预警、偏低与剩余时的处理、重置后行为和暂停线；会话可继承或单独设置 | hagicode-core `Services/QuotaDispatch/`；web `components/resource/dispatch/` | user-guide/usage-and-quota.mdx#额度调度 | 一致 |
| 额度调度：发送指令、限时冲刺与调度记录 | 向当前会话发预设或自定义指令；冲刺的子会话上限与停止线；记录保留 30 天 | `QuotaCommandService.cs`；`QuotaSprintGuard.cs`；web `locales/zh-CN/common/resource.yml` | user-guide/usage-and-quota.mdx#发送指令 | 一致 |
| TokenMonitor 报表 | 查看按小时的用量历史、峰值与速度 | components/tokenMonitorReport/TokenMonitorReportScreen.tsx；components/statusbar/TokenMonitorUsageIndicator.tsx | user-guide/status-bar-and-progress.mdx；user-guide/usage-and-quota.mdx | 一致 |
| Magpie 网关设置 | 保存网关地址与密钥，自动保存，测试已存连接，刷新模型目录 | components/settings/tabs/magpie/MagpieSettingsTab.tsx；components/settings/tabs/magpie/useMagpieAutoSave.ts | user-guide/magpie-gateway.mdx；user-guide/settings.mdx | 一致 |
| Magpie 网关连接状态 | 显示网关可达性，以及各 Agent CLI 的连接与目录状态 | components/hero/MagpieCatalogStatus.tsx；页面写每个 CLI 行显示连接、安装和目录三类状态，源码健康时只显示“CLI 已连接 Magpie”，安装与目录状态仅在异常时追加 〔本轮已修正〕 | user-guide/magpie-gateway.mdx | 一致 |
| Tokscale 用量来源 | 用本机的 Tokscale 读取用量，未安装时给出提示 | components/settings/tabs/tokenmonitor/TokenMonitorSettingsTab.tsx | user-guide/usage-and-quota.mdx | 一致 |
| HostHub 或 TokenHub 近实时来源 | 填写地址与密钥后每 5 秒同步用量与限额 | components/settings/tabs/tokenmonitor/TokenMonitorSettingsTab.tsx | user-guide/usage-and-quota.mdx；user-guide/settings.mdx | 一致 |
| 保险库 | 把本地文件夹登记为资料库，供用户和 AI 浏览与预览 | components/vault/VaultListTab.tsx；components/research/ResearchVaultRoleSelector.tsx；vault.mdx 第 87 行写代码调研范围中为“系统 Vault”分组，源码为“系统维护 Vault（N）”（session.research.systemVaults） 〔本轮已修正〕 | user-guide/vault.mdx | 一致 |
| Vault 项目与类型 | 区分文件夹、代码引用和 Obsidian 三种登记类型，项目自带的 Vault 单独分组 | components/vault/VaultListTab.tsx；components/vault/ProjectVaultsGroup.tsx | user-guide/vault.mdx | 一致 |
| 语音输入 | 在支持的输入框中接收手机或副设备转发的文字，本地豆包语音已移除 | components/ui/HagicodeInput.tsx；types/settings.ts | user-guide/voice-input.mdx；user-guide/settings.mdx | 一致 |
| 远程语音输入页 | 在手机或副设备打开 /remote-voice-input，把文字发送到桌面端的接收者 | pages/RemoteVoiceInputPage.tsx；services/signalR/connection.ts | user-guide/voice-input.mdx | 一致 |
| 插件包 | 安装头像系列和语音提醒音插件，使其出现在头像画廊与提醒音选择中 | components/configPanel/SoundSettingsSection.tsx；locales/zh-CN/common/hero.yml | user-guide/plugins.mdx | 一致 |
| 语音提醒插件 | 为各会话状态选择提醒音，选择前可试听 | components/configPanel/SoundSettingsSection.tsx；components/settings/tabs/notifications/SoundPickerDialog.tsx | user-guide/plugins.mdx | 一致 |
| 数据管理 | 查看存档、数据库、消息分片和图片的位置与占用，并在工作区之间切换 | components/settings/tabs/data/DataManagementSettingsTab.tsx；components/settings/tabs/data/SaveCatalogPanel.tsx | user-guide/data-management.mdx；user-guide/settings.mdx | 一致 |
| 存档切换 | 把另一个已初始化的存档设为当前存档，并显示刷新或重启指引 | components/settings/tabs/data/SaveCatalogPanel.tsx | user-guide/data-management.mdx | 一致 |
| 数据清理 | 清理已归档会话在主数据库中的消息内容 | components/settings/tabs/data/CleanArchivedSection.tsx | user-guide/data-management.mdx | 一致 |
| 危险区域与重置系统数据 | 经两步确认后清除当前存档的数据，并恢复系统配置默认值 | components/settings/tabs/danger/SystemResetDialogs.tsx；components/settings/tabs/danger/DangerZoneSettingsTab.tsx；页面写确认框说明中写有“完成后建议重启”，源码中该句位于标签页说明（dangerZone.scope），确认框（dangerZone.confirm）中没有 〔本轮已修正〕 | user-guide/settings.mdx；user-guide/data-management.mdx | 一致 |
| 备份与换机迁移 | 说明 HagiCode 没有内置备份，需手动复制存档目录后在新机器上恢复 | components/settings/tabs/data/DataManagementSettingsTab.tsx | user-guide/backup-and-migration.mdx | 一致 |
| 调试设置 | 开发构建中提供 SignalR 事件日志开关和 DLC 强制启用开关 | components/configPanel/tabs.tsx；components/settings/tabs/debug/DebugSettingsTab.tsx | user-guide/settings.mdx | 一致 |
| 数据库与图片存储信息 | 显示主数据库、消息分片和图片的大小、文件数与路径 | components/settings/tabs/data/DatabaseInfoDisplay.tsx；components/settings/tabs/data/ImageStorageOverviewCard.tsx | user-guide/data-management.mdx | 一致 |
| Agent Loop 创建与转为 Loop | 让一个长期目标在主控会话中分轮推进，可从普通会话转换或新建 | components/loop/LoopCreateDialog.tsx；components/session/SessionList/loopSessions.ts | user-guide/loop.mdx | 一致 |
| Agent Loop 监控面板与顶栏入口 | 集中查看、运行、暂停和归档各 Loop，并设置间隔、超时与额度保留等参数 | components/loop/LoopMonitorPanel.tsx；components/loop/HeaderLoopButton.tsx（默认值见 repos/hagicode-core/src/PCode.Models/Loop/LoopConstants.cs） | user-guide/loop.mdx | 一致 |
| Agent Loop 账本与待你决定 | 记录目标、下一步与已完成事项，并接收你对待决定问题的答复 | components/loop/LoopLedgerTab.tsx | user-guide/loop.mdx | 一致 |
| Agent Loop 轮次与停止条件 | 显示每轮阶段与 Worker 会话，连续失败或无进展时自动暂停 | components/loop/LoopProgressTab.tsx；components/loop/loopPresentation.ts（阈值见 repos/hagicode-core/src/PCode.Models/Loop/LoopConstants.cs） | user-guide/loop.mdx | 一致 |
| 快捷聊天坞（已移除） | 原会话抽屉侧栏发送区 | web `dbe685ec5` | 各页现行描述已删除（博客与发布说明保留） | 已移除 |
| 插话携带图片 | 插话时一并送出已上传的图片 | components/conversation/steerModel.ts | user-guide/steer-and-answer.mdx；user-guide/sessions.mdx | 一致 |
| 会话资源等待显示 | 看出会话在排队等哪个共享资源 | components/resource/ResourceWait.tsx；locales/zh-CN/common/session.yml | user-guide/sessions.mdx | 一致 |
| Agent 调度时间轴 | 按泳道看各 Agent 额度与会话，放置指令、批量操作、查看调度记录 | components/resource/timeline/DispatchTimeline.tsx | user-guide/usage-and-quota.mdx#额度调度 | 一致 |
| Saga 与 Loop 会话行排序 | 排在普通会话之后 | web `ee6329516` | user-guide/views.mdx | 一致 |
| 返回会话视图按钮 | 在待办、节律、Agent 调度等功能面板上一键回到上次的会话视图 | components/layout/LayoutSwitcher.tsx；web `eb763aab9` | user-guide/views.mdx | 一致 |
| 已暂停会话在看板中的归属 | 操作台看板和矩阵归“待处理”，执行流看板归“执行”泳道 | utils/kanbanUtils.ts；web `ca263775d` | user-guide/views.mdx | 一致 |
| 从运行中会话进入 Agent 调度 | 点状态栏的运行中会话数打开调度页面 | components/StatusBar.tsx；web `d63b8e459` | user-guide/status-bar-and-progress.mdx；user-guide/usage-and-quota.mdx | 一致 |
| 项目面板（替换看板右区占位内容） | 选中项目后在右侧显示快速操作与仓库状态；“看板右区”设置项随之移除 | components/kanban/KanbanRightPanelContent.tsx；web `1e3659d5d` | user-guide/projects.mdx | 一致 |
| Codex 的内置技能与自演化技能声明 | Codex 的 Agent 也能启用这两类技能 | web `7fd29923c` | guides/scenarios/bring-your-cli-setup.mdx（内置技能）；内置技能页面归另一路 | 一致（只核对了内置技能的说明） |
| 行内批注、常用评注、智能范围、看板右区设置（已移除） | 审阅阶段改为直接在对话里发修订意见 | web `5c31b1264`、`b06609b2f`、`1e3659d5d` | user-guide/proposals.mdx（导入一节原写“提交标注”，本批已改） | 已移除 |
| Discord 邀请链接更换 | 旧链接过期 | web `3d2874ab9` | Docs 正文没有 Discord 链接 | 无需文档 |
| Loop 子会话的“返回 Loop”条、其他项目星系视图的暂停动画 | 界面内的导航与外观 | components/loop/；components/scope-selection/ | 无 | 无需文档 |
| 副官 | 让订阅额度在重置前用得不快不慢 | components/adjutant/；core Services/Adjutant/ | user-guide/adjutant.mdx；user-guide/usage-and-quota.mdx | 一致 |
| 会话事件订阅与事件通知 | 会话订阅事件，发生时收到通知或被唤醒 | components/conversation/SessionSubscriptionsPanel.tsx；core SessionEventCatalog.cs | user-guide/session-events.mdx；user-guide/sessions.mdx | 一致 |
| HagiTask 会话事件回调 | 创建任务时直接勾选要回调的事件 | components/preset-task/SessionEventCallbackPicker.tsx | user-guide/session-events.mdx；guides/hagitask/usage.mdx | 一致 |
| 已暂停状态与暂停原因 | 区分手动、额度和资源等待造成的暂停 | locales/zh-CN/common/resource.yml；utils/kanbanUtils.ts | user-guide/usage-and-quota.mdx；user-guide/views.mdx；user-guide/mobile.mdx | 一致 |
| Agent 调度页按额度与资源重排 | 在一页里看额度、资源占用并直接操作 | components/resource/board/ | user-guide/usage-and-quota.mdx；user-guide/status-bar-and-progress.mdx | 一致 |
| 状态栏 Agent 负载面板 | 同时看 Agent 就绪状态、运行数和内存 | components/statusbar/AgentLoadDeck.tsx | user-guide/status-bar-and-progress.mdx | 一致 |
| Agent 立绘 | 按会话状态显示角色大图，可按 Agent 或会话开关 | components/session/SessionPortrait.tsx；components/hero/portrait/ | user-guide/agents.mdx | 一致 |
| 会话未读标记 | 找出有新情况且还没看过的会话 | hooks/useSessionOnScreen.ts；core SessionGrain.Unread.cs | user-guide/sessions.mdx | 一致 |
| 子会话通知渠道 | 控制 Saga 与 Loop Worker 的通知 | components/settings/tabs/notifications/SubSessionNotificationsSection.tsx | user-guide/settings.mdx | 一致 |
| 矩阵项目窄栏 | 项目多时矩阵仍能放下会话 | components/kanban/matrix/useMatrixDensity.ts | user-guide/views.mdx | 一致 |
| 内置命令图标着色 | 按颜色区分内置命令 | themes/builtInIconTints.ts | user-guide/skills-and-hagitask.mdx | 一致 |
| Loop 默认显示在会话列表 | 主控会话默认可在列表里找到 | components/loop/LoopCreateDialog.tsx | user-guide/loop.mdx | 一致 |
| 副官新增的 6 项职责（启动 Loop、暂停 Loop、会话看护、计划任务、推进提案、推进待办） | 让副官代为处理 Loop、会话、触发器、提案和待办 | locales/zh-CN/common/adjutant.yml；web `577c19210`；core `bfd10d8a` | user-guide/adjutant.mdx | 一致 |
| 资源的显示名称、说明、标签与按标签筛选 | 在 Agent 调度页找到资源 | components/resource/board/ResourceColumn.tsx；web `577c19210` | user-guide/status-bar-and-progress.mdx | 一致 |
| Loop 单轮超时增加 480、720、1440 分钟常用值 | 少手动输入 | components/loop/LoopSettingsForm.tsx；web `577c19210` | user-guide/loop.mdx 已写范围 1 到 1440，不逐个列常用值 | 无需文档 |
| 模块改名与文档链接修正（`2f84f928d`、`f55d748e6`） | 构建修复和仓库内文档 | — | — | 无需文档 |
| 副官唤醒记录（`hagi adjutant report` 提交的状态报告，web `6fd462d4d`，core `ca7279d7`、`470b3223`、`1be244f8`） | 不读对话就能看出每次唤醒做了什么、有没有要处理的事 | components/adjutant/AdjutantReports.tsx；core Services/Adjutant/AdjutantReports.cs | user-guide/adjutant.mdx | 一致 |
| 副官值班设置铺满抽屉并分职责、基本、消息三个页签，职责分四组（web `6fd462d4d`） | 在大块区域里改设置 | components/adjutant/AdjutantSettings.tsx、AdjutantDutyList.tsx | user-guide/adjutant.mdx | 一致 |
