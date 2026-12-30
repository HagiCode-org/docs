# 平台与场景功能清单

本文件是 HagiCode 安装与部署、Desktop、手机应用、hagi 命令行、内置技能、DLC 与套件、服务端配置与集成，以及常见需求场景的功能清单与 Docs 对照表，仅供内部核对文档与源码是否一致，不发布。

生成日期为 2026-12-24。第一步记录的是修改前的状态，第四步会把状态更新为最终结果。状态含义与 `web-features.md` 相同。一致表示 Docs 描述了该功能，且没有与源码矛盾之处。过时表示 Docs 中某项具体说法与当前源码不符，不符之处写在源码依据列之后。缺失表示没有 Docs 页面覆盖该功能，或只有一句带过。

2026-12-26 追加 10 行（手机应用 8 项、`hagi activity list`、TurboEngine Ultra），对照 web `dbe685ec5`、cli `57f6a75`、hagicode-core `a13bf4fa`，只查了中文页面。

2026-12-27 同步批次，对照 cli `8758ef8..9dbc785`（含超级燃烧移除 `649a510`）、hagicode-desktop `58960a3..8eb58ad`、web `f1da8d498`、hagicode-core `fcd5ba48`。本批逐项结果见第十三节，中文与 9 种译文已同步。

2026-12-27 手机端同步批次：补齐 9 个缺失项（含 `web-features.md` 的 1 项），并核对手机端 web `b35494c04..f8dbba19d` 中影响手机应用的提交；逐项结果见第十四节，中文与 9 种译文已同步。web 的非手机端与 hagicode-core 的其余变更仍未核对，web 整体基线仍是 `b35494c04`。cli 核对到 `39e77ee`，hagicode-desktop 核对到 `d1cb253`：两段提交（cli 文档、锁附带会话 ID、gRPC 桩；desktop 依赖升级、资源声明）没有需要写的页面，`hagi-cli.mdx` 已覆盖 `activity`、`loop`、`resource` 三组命令（`loop` 一行本批补上了 `rounds`、`convert` 和启停类命令）。

2026-12-29 起的源码基线：hagicode-desktop `72f64506`，web `337c44055`，hagicode-core `1be244f8`，cli `3056cbc`（见第二十二节）。此前批次对照的源码提交：hagicode-desktop `58960a3`，web `07939d935`，hagicode-core `92643594`（`33375939..92643594` 的核对结果见第十五节；之后到 `5677841f` 的核对见第十六节），cli `8758ef8`，built-in-skills `2b5101d`，hagiscript `f24b2b4`，docker-compose-builder-web `40812c3`，hagicode-release `558bb16`，index `bb1967c`，win_store_packer `e142984`。

对应 Docs 页面中标注〔另一 worker〕的页面不在本轮编辑范围内。

## 一、安装与部署方式

| 功能 | 解决什么问题 | 源码依据 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- | --- |
| Windows 安装包（NSIS .exe） | Windows 用户下载并安装 Desktop | hagicode-desktop `forge.config.js`；`.github/workflows/build.yml:199-205` | installation/desktop.mdx | 一致 |
| Windows MSIX 包 | 以应用包形式安装 | `forge.config.js`；`build.yml:199-205` | installation/desktop.mdx | 一致 |
| macOS 安装包（.dmg / .zip） | Mac 用户安装 Desktop | `.github/workflows/build.yml:242-262, 395-397`（标注 PAUSED，已注释） | installation/desktop.mdx:95；faq/index.mdx:20；faq/steam-distribution-status.mdx:53 | 一致（本轮已修正：页面标注 CI 暂停） |
| Linux AppImage | Linux 用户安装 Desktop | `reusable-build-unix.yml:36-60`；`build.yml:227-241`（只有 x64） | installation/desktop.mdx:96 | 一致（本轮已修正：仅 x64） |
| Linux tar.gz 包 | 不使用 AppImage 的 Linux 用户 | `build.yml`（tar.gz 的 `release_upload_enabled` 为 false，不上传发布） | installation/desktop.mdx:96；faq/index.mdx:20 | 一致（本轮已修正：不再列为下载项） |
| 平台概述（Windows、macOS、Linux 均可用） | 说明适用平台 | 同上 | installation/index.mdx:19；installation/desktop.mdx:12-13, 27；product-overview.mdx:17, 163, 213 | 一致（本轮已修正） |
| Microsoft Store 版 | 从商店安装，由商店更新，可见捐赠与赞助入口 | `hagicode-desktop/config/store-package.json`；`forge.store-config.json:25`（最低 Windows 1809） | installation/windows-store.mdx | 一致 |
| Steam 版 | Steam 玩家安装 | 只有代码路径（`src/types/distribution-mode.ts`），没有构建与发布流水线 | faq/steam-distribution-status.mdx | 一致 |
| Docker 镜像部署（版本号标签，amd64 与 arm64） | 在服务器或 NAS 上用容器运行服务 | hagicode-release `pybuild/docker_ops.py:26-32, 81`；`docker_deployment/docker-entrypoint.sh` | installation/docker.mdx；faq/limits-and-caveats.mdx | 一致 |
| Docker Compose 在线生成器 | 在网页上生成 `docker-compose.yml` | docker-compose-builder-web `src/components/ServiceNotice.tsx:16`；`src/i18n/locales/zh-CN/common.yml:28-30`（已暂停） | installation/docker.mdx:44-46 | 一致（本轮已修正：加暂停提示） |
| Docker 页面中的生成器说明（三处） | 用户按说明理解部署路径 | 同上 | faq/limits-and-caveats.mdx:15, 27, 41, 61；faq/index.mdx:66, 220-222 | 一致（本轮已修正） |
| Docker 默认值（端口 45000、时区 Asia/Shanghai、code-server 本机地址） | 手写或核对配置 | docker-compose-builder-web `src/lib/docker-compose/defaultConfig.ts:6`；`generator.ts:386-459` | installation/docker.mdx；user-guide/server-configuration.mdx:137 | 一致 |
| hagiscript 命令行安装与运维 | 无界面安装并管理托管运行时与服务 | hagiscript `src/commands/*.ts`；`runtime/manifest.yaml` | installation/hagiscript.mdx | 一致 |
| hagiscript 运行时组件与 Node 24 要求（退出码 37） | 排查 Node 版本问题 | hagiscript `runtime/manifest.yaml:19, 24-60`；cli `src/runtime/node-version.ts:6, 15` | installation/hagiscript.mdx:81, 360；installation/desktop.mdx:322 | 一致 |
| hagiscript 服务配置（127.0.0.1:39150） | 说明 hagiscript 启动的服务地址 | hagiscript `runtime/manifest.yaml:60` | user-guide/server-configuration.mdx:82 | 一致 |
| Web 与 Desktop 在线演示（web-demo、desktop-demo.hagicode.com） | 安装前先在浏览器里试用界面 | `web/web/docs/web-demo.md`；`hagicode-desktop/docs/web-demo.md` | product-overview.mdx（三步开始） | 一致（本轮已补充） |

不计入本清单：`hagicode-local-deployment` 的发布与验证脚本只供开发者内部使用，README 说明它不依赖 hagiscript，用户文档不需要介绍。

## 二、Desktop

| 功能 | 解决什么问题 | 源码依据 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- | --- |
| 仪表盘启动、停止、重启服务 | 管理本机 Web 服务 | `src/renderer/components/SystemManagementView.tsx`；`WebServiceStatusCard.tsx` | installation/desktop.mdx；user-guide/desktop.mdx | 一致 |
| 端口 36556 与监听地址 | 知道访问地址，决定是否允许局域网访问 | `src/types/web-service-network.ts:1-2, 60-61`；`WebServiceStatusCard.tsx` | user-guide/desktop.mdx:407 起 | 一致 |
| 启动后自动打开仪表盘 | 启动后直接进入界面 | `src/main/main.ts:1296-1307` | user-guide/desktop.mdx:131 | 一致 |
| 版本安装、激活与切换，安装后不自动激活 | 切换服务端版本而不误切换 | `src/main/version-manager.ts:795-799, 1094-1099`；`webServiceThunks.ts:456-460` | installation/desktop.mdx（版本管理节） | 一致 |
| 后台预下载与归档保留（默认 5 个） | 减少切换等待 | `src/main/config.ts:61-64`；`version-update-manager.ts:17` | installation/desktop.mdx（版本管理节） | 一致 |
| 更新源覆盖变量 `UPDATE_SOURCE_OVERRIDE` | 高级用户切换更新源 | `src/main/package-source-config-manager.ts:352-361, 412-470` | installation/desktop.mdx（环境变量节） | 一致 |
| 依赖管理与可选开发者工具（Tokscale、Impeccable） | 按需安装 Agent CLI 与工具 | `src/shared/npm-managed-packages.ts:118-155`（分类为 developer-tool，可选） | user-guide/desktop.mdx:325；installation/desktop.mdx | 一致（本轮已修正） |
| 键盘控制台（Ctrl/Cmd+Alt+Shift+K） | 不打开界面也能执行 service 等命令 | `src/main/console-manager.ts:5`；`command-executor.ts:27-36` | user-guide/desktop.mdx（键盘节） | 一致 |
| 菜单、快捷键与 DevTools | 菜单操作 | `src/main/menu-template.ts:34-84`；`main.ts:676, 991, 1018` | user-guide/desktop.mdx | 一致 |
| 关闭窗口时最小化到托盘（非 macOS）；托盘只有标题与退出 | 关闭窗口后服务继续运行 | `src/main/main.ts:729-734, 2913-2918`；`src/main/tray.ts:86-98` | user-guide/desktop.mdx | 一致 |
| 遥测与错误上报（采样 0.1，每次最多 5 条错误） | 说明收集哪些数据 | `src/main/telemetry/config.ts:3, 7-9, 19`；`heartbeat.ts:1`；`error-reporter.ts:6` | user-guide/desktop.mdx:624-653 | 一致 |
| 评分提示（安装满 7 天，可永久关闭）与捐赠项（满 3 天，仅商店版） | 说明仪表盘提示何时出现 | `src/renderer/lib/msstore-rating-prompt.ts`；`HomeStoreRatingPrompt.tsx`（desktop `34c7e35`） | user-guide/desktop.mdx；installation/windows-store.mdx | 一致 |
| 首页导览 | 新用户引导 | `src/renderer/.../homepageInteractiveTour.ts:72-97` | user-guide/desktop.mdx:64 | 一致 |
| 商店版与 Steam 版隐藏版本管理 | 说明侧栏差异 | `src/shared/distribution-mode.ts:9-12`；`pages.yml:256` | user-guide/desktop.mdx:298-301 | 一致（本轮已修正：补便携版说明） |

## 三、手机应用

| 功能 | 解决什么问题 | 源码依据 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- | --- |
| 扫码配对，无账号登录 | 把手机连到本机服务 | `repos/web/mobile/src/lib/scan-check.ts`；`address-entry.ts`；`web/lib/src/url/typed-address.ts:186-187` | user-guide/mobile.mdx | 一致 |
| 会话标题与描述编辑 | 在手机上改会话信息 | `web/lib/src/sessions/session-info-rules.ts:76-83`；mobile session-info 页面 | user-guide/mobile.mdx:282-291, 474 | 一致 |
| Android 安装包来源 | 下载并安装 APK | `web/.gitea/workflows/mobile-android-build.yml`（现行）；`web/.github/workflows/mobile-build-and-draft-release.yml:61, 115-124`（EAS 构建 `if: false`，已暂停） | user-guide/mobile.mdx:30 | 一致（本轮已修正） |
| iOS 安装 | iOS 用户能否使用 | `mobile/app.json`；没有 `ios/` 目录，构建已推迟 | user-guide/mobile.mdx | 一致（页面写明只提供 Android） |
| 提案阶段进度（9 个阶段、4 组） | 在手机上查看提案进度 | `web/lib/src/sessions/proposal-stage-rail.ts`；`mobile/src/components/proposal-stage-rail.tsx` | user-guide/mobile.mdx（提案） | 一致（本批改为纵向阶段列表，去掉“第 N 步”计数） |
| Saga 工作组与文件面板 | 在手机上查看 Saga | `mobile/App.tsx:226`；`mobile/src/screens/session-detail-screen.tsx` | user-guide/mobile.mdx（仅表格一行，第 485 行） | 一致（本轮已修正：新增 Saga 小节） |
| 远程输入（手机发文字到电脑）的 15 秒无回应提示 | 发送失败时知道原因 | `web/lib/src/signalr/remote-voice-input.ts:9` | scenarios/on-the-go.mdx:253 | 一致 |
| 本机用量提醒 | 手机收到用量提醒 | `mobile/src/hooks/use-token-usage-alerts.ts`；`mobile/app.json` | product-overview.mdx:160 | 一致 |
| 远程推送通知 | 应用在后台时收到推送 | `mobile/app.json`（`enableRemoteNotifications` 为 false） | product-overview.mdx:160 | 一致（本轮已修正） |
| 手机可修改的设置与会话信息、导出 | 说明手机端能做什么 | `mobile/src/screens/session-detail-screen.tsx`（挂载 SessionInfoPage、SessionExportPage） | guides/scenarios/on-the-go.mdx:59 | 一致（本轮已修正） |
| 保存的服务器页上限 10 个，会话列表 50 个 | 说明手机端上限 | `mobile/src/lib/saved-pages.ts:6`；`session-list-view.ts:4` | faq/index.mdx；faq/limits-and-caveats.mdx | 一致 |
| 手机端 Agent Loop 浏览与决定 | 在手机上查看 Loop 并回答待决定事项 | `repos/web/mobile/src/components/loops-screen.tsx`；`repos/web/mobile/src/components/loop-decisions-screen.tsx` | user-guide/mobile.mdx（Loop） | 一致 |
| 手机端定时发送、清除上下文与选下一步 | 在手机上定时发消息、清空上下文、点选后续建议 | `repos/web/mobile/src/components/scheduled-send-sheet.tsx`；`repos/web/mobile/src/components/clear-context-action.tsx`；`repos/web/mobile/src/components/next-step-card.tsx` | user-guide/mobile.mdx（定时发送、清除上下文、选下一步） | 一致 |
| 手机端运行信息条与 Agent 工作列表 | 运行中看状态、用时、Agent、模型和子任务 | `repos/web/mobile/src/components/run-information.tsx` | user-guide/mobile.mdx（运行信息与 Agent 工作） | 一致 |
| 手机端变更文件与只读差异 | 在手机上查看本会话改了哪些文件 | `repos/web/mobile/src/components/changed-files-page.tsx` | user-guide/mobile.mdx（变更文件与只读差异）；user-guide/session-files-and-diff.mdx | 一致 |
| 手机端最近输入 | 从本会话最近发过的十条消息里取回内容 | `repos/web/mobile/src/components/recent-inputs-sheet.tsx` | user-guide/mobile.mdx（最近输入） | 一致 |
| 手机端会话搜索与项目筛选 | 在手机上按项目筛选、搜索已加载的会话 | `repos/web/mobile/src/components/session-filter-row.tsx`；`repos/web/mobile/src/screens/sessions-screen.tsx` | user-guide/mobile.mdx（会话列表） | 一致 |
| 手机端导入 OpenSpec 变更为提案 | 把项目里未关联的变更导入为提案 | `repos/web/mobile/src/components/openspec-import-page.tsx` | user-guide/mobile.mdx | 一致（本轮已修正） |
| 手机端生成时选探索模式与规划方向 | 生成规划前按本次需要调整探索模式和方向 | `repos/web/mobile/src/components/planning-directions-row.tsx` | user-guide/mobile.mdx（提案面板的操作） | 一致 |
| 手机端局域网 APK 与设置里的检查更新 | 在应用内下载并安装新版本 | `mobile/src/screens/settings-screen.tsx`；`mobile/modules/lan-updates/`；`deploy/mobile-updates/README.md`（更新地址在构建时写入） | user-guide/mobile.mdx（获取与安装） | 一致 |
| 手机端运行与等待数量 | 不翻列表就知道有几个在运行、等待、排队 | `mobile/src/hooks/use-session-activity.ts`；`lib/src/signalr/session-activity.ts` | user-guide/mobile.mdx（会话列表） | 一致 |
| 手机端节律卡片的今日视图 | 按小时看今天的用量 | `mobile/src/components/token-monitor-rhythm.tsx`；`mobile/src/lib/token-monitor-insights.ts` | user-guide/mobile.mdx（用量） | 一致 |
| 手机端已暂停会话按完成处理 | 暂停的会话能归档 | `lib/src/sessions/session-status.ts`；`mobile/src/lib/session-row-status.ts`、`session-info-rules.ts` | user-guide/mobile.mdx（会话列表、批量操作） | 一致 |
| 手机端从变更目录更正提案名称 | 不打字就能改对名称 | `mobile/src/components/proposal-name-form.tsx` | user-guide/mobile.mdx（修正提案名称） | 一致 |
| 手机端创建时的缺项提示 | 知道创建按钮还差什么 | `mobile/src/lib/creation-gaps.ts` | user-guide/mobile.mdx（新建会话） | 一致 |
| 手机端会话额度方案选择器（已移除） | 随会话额度档案整体移除 | web `fedf44e28` | user-guide/mobile.mdx（从未收录） | 已移除 |

## 四、hagi 命令行

| 功能 | 解决什么问题 | 源码依据 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- | --- |
| 全局选项与配置文件（`--base-url`、`HAGI_API_BASE_URL`、配置文件路径） | 配置 CLI 连接的后端 | `cli/src/runtime/apiRuntime.ts:29, 70, 84, 88`；`runtime/commandContext.ts:94-103` | user-guide/hagi-cli.mdx（配置节） | 一致 |
| 退出码（2、30、31、32、37、60 等） | 脚本判断失败原因 | `cli/src/runtime/errors.ts:5-30` | user-guide/hagi-cli.mdx；faq/troubleshooting.mdx | 一致 |
| 危险命令的确认参数（如 `system app reset --confirm RESET`） | 防止误删数据 | `cli/src/commands/system.ts:258-263`；`hero/delete.ts:14`；`vault/delete.ts:15` | user-guide/hagi-cli.mdx | 一致 |
| 命令族总览 | 找到对应的命令族 | `cli/src/main.ts:66, 72`；`cli/src/commands/loop.ts`；`cli/src/commands/quota.ts` | user-guide/hagi-cli.mdx:112-138 | 一致（本轮已修正：加 loop、quota） |
| `scan-repos` 扫描深度 | 限制仓库扫描范围 | `cli/src/commands/project/extras.ts:15-17`；hagicode-core `ProjectAppService.cs:666`（后端只接受 10 以内） | user-guide/hagi-cli.mdx:156, 756 | 一致（CLI 帮助写 1 至 20，属代码问题，文档不改） |
| 提交计划的 `--allow` 参数与 Commits Incomplete（退出码 30） | 提交前放行某条检查，或处理未归组文件 | `cli/src/commands/commit/apply.ts:146, 151, 190, 193`；`inspect.ts:10` | guides/ai-compose-commit.md:242-243 | 一致（本轮已修正） |
| 提交描述 140 字符上限 | 排查提交失败 | `cli/src/commands/commit/validate.ts:9` | faq/troubleshooting.mdx | 一致 |
| 提交身份参数 | 指定作者与尾注 | `cli/src/commands/commit/identity.ts:87-91` | scenarios/review-ai-changes.mdx:195 | 一致 |
| Agent 锁（退出码 31、32；默认等待 900 秒；requisition 理由 1 至 200 字） | 并行 Agent 排队与接管 | `cli/src/runtime/errors.ts:5-30`；`runtime/lockWait.ts:4`；`agent/lock/requisition.ts:18` | scenarios/parallel-agents.mdx | 一致 |
| 额度等待（`usage limits --wait-until-above --max-wait`） | 脚本里等额度恢复 | `cli/src/commands/usage.ts:21-36` | scenarios/parallel-agents.mdx:275 | 一致 |
| Backlog 写入失败的退出码 | 计划写入被拒后的处理 | `cli/src/commands/backlog/writeSupport.ts:185-210` | scenarios/plan-a-release-with-backlog.mdx:251 | 一致（本轮已修正：去掉退出码 29） |
| 指定 Agent 与执行方式（`hero`、`chat create --executor-type`、`hagitask create --hero-selection-mode`） | 为任务选 Agent | `cli/src/commands/hero/*.ts`；`chat/create.ts:24`；`hagitask/create.ts:138-142` | scenarios/choose-agents-and-models.mdx | 一致 |
| Saga 命令（`amend`、`release`、`archive --force`） | Saga 的修正与收尾 | `cli/src/commands/saga.ts:113-129`；`saga/write.ts:220` | scenarios/long-goal-with-saga.mdx；scenarios/parallel-agents.mdx | 一致 |
| 活动记录（`hagi activity list`） | 分两个列表查看你做过的事和 Agent 做过的事，只含摘要 | `cli/src/commands/activity.ts` | user-guide/hagi-cli.mdx（配置与系统） | 一致 |

## 五、内置技能、套件与 HagiTask

| 功能 | 解决什么问题 | 源码依据 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- | --- |
| 核心套件（19 个成员，保留名 `default`） | 每个 Agent 都有的基础技能 | `hagicode-core/src/PCode.Application/Services/SkillKitStore.cs:9-45` | guides/built-in-skills.mdx；guides/skills.mdx | 一致 |
| 内置技能 338 个（上游 195、HagiCode 143）、46 个非核心套件、核心套件 20 个 | 找到内置技能 | built-in-skills `2b5101d`：`content/` 下每个非点号目录算一个技能，与 `built-in-skills.lock.json` 一一对应（`source.type` 为 `github` 的算上游），整个目录随服务端发布；套件见 `.kits/*/kit.json`，核心套件见 hagicode-core `SkillKitStore.cs` | guides/built-in-skills.mdx；guides/skills.mdx、user-guide/skill-kits.mdx（核心套件数） | 一致（第十六节：新增 live2d 套件、7 个 hyperframes 视频技能和 5 个 `planning-*`） |
| 套件表的说明（"全部 44 个"） | 读懂套件表的范围 | 同上 | guides/built-in-skills.mdx:127 | 一致（本轮已修正） |
| 自定义技能库扫描：深度 6、2000 个文件夹、200 个技能 | 管理自己的技能库 | `RecursiveSkillFolderScanner.cs:16-25` | guides/skills.mdx | 一致 |
| 扫描排除目录 | 说明哪些目录会被跳过 | `RecursiveSkillFolderScanner.cs:31-44` | guides/skills.mdx:38 | 一致（本轮已修正） |
| 按最近 `.git` 归组扫描套件 | 多仓库的技能库 | `hagicode-core/src/PCode.Application/Services/SkillGitScopes.cs:4` | guides/skills.mdx:55 | 一致 |
| 动态套件预算（150）与按提示自动挑选 | 按需加载技能，控制数量 | `DynamicKit/DynamicSkillKitOptions.cs:28`；`DynamicKitSelector.cs:383-386, 598-600` | guides/built-in-skills.mdx；scenarios/design-to-ui.mdx:102-104 | 一致（本轮已修正） |
| 会话遥测中的已加载技能字段 | 查看本次运行加载了哪些技能 | `cli/src/runtime/hagiApi.ts:1599`（字段为 `loadedSkills`） | guides/skills.mdx:228 | 一致（本轮已修正） |
| 内置技能的加载方式：Claude Code 与 Copilot 用插件目录，Codex 用额外技能根目录，Grok Build 用自身配置 | 判断各 Agent 能否用技能 | `ClaudeCodeCliProvider.cs:726-728`；`CopilotAIProvider.cs:944-968`；`GrokCliProvider.cs:539`；`IBuiltInSkillLaunchResolver.cs:123-124`；`CodexCliProvider.cs` 的 `ResolveSkillRoots`（core `fd9cd58c`） | scenarios/bring-your-cli-setup.mdx:24 | 一致（本轮已修正） |
| Codex 加载自我进化技能（全局与项目级），与内置技能、用户技能一起作为额外技能根目录 | 判断 Codex 能否用上回顾会话写出的技能 | hagicode-core `92643594`（改动为 `fd9cd58c`）：`src/PCode.Web/Resources/SystemPresets/agent-cli-presets.yaml`（`CodexCli` 声明 `self_evolution_skills`）；`src/PCode.Application/Services/BuiltInSkillLaunchResolver.cs`（`ResolveUserPart`）；`src/PCode.ClaudeHelper/AI/Providers/CodexCliProvider.cs`（`ResolveSkillRoots`） | user-guide/skill-kits.mdx#自我进化self-evolution；guides/skills.mdx；guides/scenarios/bring-your-cli-setup.mdx；guides/built-in-skills.mdx（正文没有针对 Codex 的说法） | 一致（中文页与 9 种译文无需改动） |
| Antigravity 通过 `--add-dir .agents/skills` 加载技能 | 判断 Antigravity 能否用技能 | `hagicode-core/src/PCode.ClaudeHelper/AI/Providers/AntigravityCliProvider.cs:487` | scenarios/bring-your-cli-setup.mdx:24 | 一致（本轮已修正） |
| Claude 会话不注入 MCP 配置 | 说明 MCP 能力边界 | `ClaudeCodeCliProvider.cs`（无 `McpServers` 赋值） | scenarios/bring-your-cli-setup.mdx:25, 85 | 一致 |
| 只读模式的 Bash 读命令白名单（如 `cat`、`ls`、`find`） | 说明只读模式允许什么 | `hagicode-core/src/PCode.Orleans/Grains/ClaudeCodeGrain.cs:500-525` | scenarios/fix-a-bug.mdx:27；scenarios/large-refactor.mdx:145 | 一致（本轮已修正） |
| 中文去 AI 味扫描（`ai_tone_scan.py`） | 写作后的文风检查 | `built-in-skills/content/chinese-writing-style/scripts/ai_tone_scan.py` | scenarios/writing-and-promotion.mdx:206 | 一致 |
| 标准用词与 `standard_words.yaml`、`.user.yaml` | 统一项目用词 | `hagicode-core/src/PCode.Application/Services/ProjectStandardWordsStore.cs:33-34` | scenarios/writing-and-promotion.mdx:132 | 一致 |
| 标准用词入口（设置中的"标准用词配置"） | 找到配置入口 | `web/web/src/locales/zh-CN/config.yml:40, 49`；`common/settings.yml:761` | scenarios/writing-and-promotion.mdx:132 | 一致（核对后撤回：页面路径正确，仅去掉英文括注） |
| MonoSpecs 配置（`commit_when_archive` 默认 false，`monospecs.local.yaml` 覆盖） | 管理多仓库清单 | `hagicode-core/src/PCode.Models/MonoSpecs/MonoSpecsConfig.cs:27-28`；`MonoSpecsLocalOverrides.cs:21, 164-176` | guides/monospecs.mdx | 一致 |
| HagiTask 社区网关（缓存 3 分钟，包 32 MB，文档 4 MB） | 安装社区任务前了解限制 | `hagicode-core/src/PCode.Application/Options/HagiTaskCommunityGalleryOptions.cs:15, 25, 35, 40` | guides/hagitask/installation.mdx:32-34 | 一致 |
| HagiTask 社区包 8 个 taskId | 引用规范的 ID | `repos/hagitask-community-packages/data/*/manifest.json` | guides/hagitask/community.mdx:41-54 | 一致 |
| 社区包图标 256 KiB 上限 | 发布前校验 | `repos/hagitask/src/validation/package-validator.ts:282` | guides/hagitask/community.mdx:93 | 一致 |
| 社区任务安装与使用的错误文案 | 排查安装失败 | `HagiTaskCommunityGalleryService.cs:208-209, 242`；`CommunityPresetInstallationService.cs:284, 316` | guides/hagitask/installation.mdx；usage.mdx | 一致 |
| 豆包语音输入已退役 | 说明它不再可用 | `web/web/src/types/settings.ts:186-240`；`hagicode-core/.../FrontendConfigStore.cs:584-588, 1572` | guides/voice-recognition/doubao.mdx | 一致 |

## 六、DLC、套件与捆绑包

| 功能 | 解决什么问题 | 源码依据 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- | --- |
| TurboEngine：会话上限 3 到 32，七项门控功能 | 了解购买后能解锁什么 | `hagicode-core/src/PCode.ConcurrencyExtensionDlc/dlc.json`、`grant.json:6`；`web/web/src/store/slices/dlcAccessSlice.ts:4-14` | dlc/turbo-engine-dlc.mdx | 一致 |
| TurboEngine Ultra：并发上限 256 | 需要更高并发时用的 DLC；目前要手动开启开关，桌面版与商店版不启用 | `hagicode-core/src/PCode.TurboEngineUltraDlc/dlc.json`；`hagicode-core/src/PCode.TurboEngineUltraDlc/grant.json`；`web/web/src/components/resource/AgentOverview.tsx` | 不写页面：没有购买或领取渠道，Desktop 与商店版不设置开关，只能由部署者手动设置 `DlcProgramOptions__TurboEngineUltra__Enabled`（`appsettings.Local.example.yml`；`DlcEffectiveCatalogService.cs` 默认视为停用），且授权提交不在 `v0.2.14` 等现有发布标签中（core `92643594`） | 无需文档 |
| TurboEngine 超频冷却的起点 | 知道下一次超频何时可用 | `ConcurrencyOverclockConstants.cs:6-8`；`SessionManagerGrain.cs:744-747` | dlc/turbo-engine-dlc.mdx:63 | 一致（本轮已修正） |
| Turbo 生效时超频不可用 | 说明两者的关系 | `hagicode-core/src/PCode.HttpApi/Services/PlatformAppServices.cs:194-199` | dlc/turbo-engine-dlc.mdx | 一致 |
| TurboEngine 与赞助者计划的商店 ID（9NSD809W18Z6、9N0BTGWV23M1） | 在商店找到对应页面 | `hagicode-desktop/src/types/turboengine-license.ts:11`；`subscription.ts:20` | dlc/turbo-engine-dlc.mdx；dlc/sponsor-pack.mdx | 一致 |
| 赞助者计划的商店名称 | 在商店搜到正确名称 | `hagicode-desktop/src/types/subscription.ts:20` | dlc/sponsor-pack.mdx:8；product-overview.mdx:216-217 | 一致（上架名已用商店目录核对） |
| 赞助者成就（`desktop.msstore-sponsor.detected`） | 赞助者在成就面板看到的变化 | `hagicode-core/.../DesktopSponsorAchievementBootstrapService.cs:84`；`DailyAchievementContracts.cs:494` | dlc/sponsor-pack.mdx:8 | 一致（本轮已修正） |
| 订阅与许可同步周期（6 小时） | 知道状态多久刷新 | `hagicode-desktop/src/main/main.ts:113-114, 2869-2877` | dlc/turbo-engine-dlc.mdx；dlc/sponsor-pack.mdx | 一致 |
| 变更 Turbo 后重启后端 | 知道何时生效 | `hagicode-desktop/src/main/main.ts:912-927` | dlc/turbo-engine-dlc.mdx | 一致 |
| Hagicode Plus 捆绑包已退役 | 说明它不能再购买 | `ConcurrencyOverclockConstants.cs:9-11`；`web/web/src` 无界面引用 | bundles/hagicode-plus.mdx | 一致 |

## 七、服务端配置与集成

| 功能 | 解决什么问题 | 源码依据 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- | --- |
| 服务端监听地址（35167）与 Desktop 端口（36556）的区别 | 知道去哪里改端口 | `hagicode-core/src/PCode.Web/appsettings.yml:74-110`；`web-service-network.ts` | user-guide/server-configuration.mdx | 一致 |
| 日志滚动（每个文件 1 MB、保留 640 MB）与日志级别 | 排查问题与控制磁盘 | `appsettings.Production.yml`；`appsettings.yml:2-40` | user-guide/server-configuration.mdx；faq/disk-usage.mdx | 一致 |
| 消息归档（14 天，6 小时运行一次，启动后 10 分钟） | 控制磁盘占用 | `MessageStorageOptions.cs:21, 24, 27` | faq/disk-usage.mdx；faq/troubleshooting.mdx | 一致 |
| `HAGICODE_LOG_FORMAT` 与 `HAGICODE_LANGUAGE` | 容器日志格式与首次语言 | `PCodeWebHostBootstrap.cs:461-466`；`FrontendConfigStore.cs:226-260`；desktop `src/main/web-service-env.ts:86-93` | user-guide/server-configuration.mdx | 一致 |
| 会话并发上限（正式 3，开发 20） | 知道同时能运行几个会话 | `appsettings.Production.yml:41`；`appsettings.Development.yml:57` | scenarios/parallel-agents.mdx:107 | 一致（本轮已修正） |
| `HAGICODE_AGENT_CLI_PATH` | 指定 Agent CLI 的路径 | `hagicode-core/src/PCode.ClaudeHelper/Utils/BundledHagiPath.cs:87` | faq/desktop-node-environment.mdx | 一致（本轮已修正） |
| 配置目录 `apps/installed/<版本>/config/` 放置 `appsettings.Local.yml` | 放置本地覆盖配置 | `hagicode-desktop/src/main/path-manager.ts:367` | user-guide/server-configuration.mdx:56-62 | 一致（服务端读取逻辑已核实，见第十一节） |
| Docker 容器端口 5000，生成器默认 45000 | 容器部署的端口 | `hagicode-release/docker_deployment/Dockerfile.template:140`；docker-compose-builder-web `generator.ts:389` | user-guide/server-configuration.mdx:76, 137 | 一致 |
| 超级冲刺（Super Burn）额度模式（已移除） | 功能整体移除，由额度调度接替 | cli `649a510`；hagicode-core `c07ecf63`、`4878f587` | product-overview.mdx 等已改为额度调度 | 已移除 |
| 超级冲刺仅限 Claude Code 与 Codex（已移除） | 随功能移除；额度策略覆盖 Claude Code、Codex、GitHub Copilot、Grok、Antigravity | `QuotaEvaluator.cs` | related-software-installation/ai-agent-cli/index.mdx | 已移除 |
| Magpie 模型路由覆盖的 Agent | 说明模型从哪里来 | `hagicode-core/src/PCode.ClaudeHelper/AI/Providers/`（仅 Codex、OpenCode、Copilot、Grok 等经 Magpie） | product-overview.mdx:124 | 一致（本轮已修正） |
| Agent CLI 数量 16 | 概览中的数字 | `hagicode-core/src/PCode.Models/AIProviderType.cs`；`PCode.ClaudeHelper/AI/AIProviderTypeExtensions.cs:150-160`（三个兼容项不计入） | product-overview.mdx:17, 38, 78；related-software-installation/ai-agent-cli/index.mdx:11 | 一致 |
| Agent CLI 版本下限与推荐版本 | 安装前知道要哪个版本 | `hagicode-core/metadata/agent-cli-metadata.json` | related-software-installation/ai-agent-cli/index.mdx | 一致 |
| OmniRoute 已移除 | 说明不再支持 OmniRoute | `hagicode-core` 测试 `ConfigGrpcTests.cs:300-320` | related-software-installation/omniroute/index.mdx；faq/limits-and-caveats.mdx | 一致（limits-and-caveats 的提及待核对） |
| AI 预设中智谱、阿里云 DashScope、火山引擎已移除（2026-12-21） | 不再选择已移除的服务商 | `index/public/presets/index.json`；提交 `65f464b` | ai-service-subscriptions/index.mdx:18 及三个详情页 | 一致 |
| 智谱 GLM 5 的模板残留 | 说明智谱是否还能用 | `web/web/src/locales/zh-CN/common/hero.yml:1079`；`web/web/src/components/hero/forms/heroConfigurationSerializer.ts:22-35` | scenarios/choose-agents-and-models.mdx:91, 166 | 一致（本轮已修正：删去矛盾说法） |
| MiniMax 预设（模型映射与认证变量） | 接入 MiniMax | `index/public/presets/claude-code/providers/minimax.json` | ai-service-subscriptions/minimax.mdx | 一致 |

## 八、常见需求场景

| 场景 | 解决什么需求 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- |
| 接入自己的 Agent CLI | 装好 CLI，确认登录，让 HagiCode 检测到 | guides/scenarios/bring-your-cli-setup.mdx | 一致（本轮已修正） |
| 选择 Agent 与模型 | 为任务挑 Agent、模型与额度策略 | guides/scenarios/choose-agents-and-models.mdx | 一致（本轮已修正） |
| 设计稿转 UI | 把设计稿变成界面，附图，加载设计类技能 | guides/scenarios/design-to-ui.mdx | 一致（本轮已修正） |
| 文档翻译 | 用技能做文档本地化 | guides/scenarios/docs-and-translation.mdx | 一致（本轮已修正：删去与 README 矛盾的重试说法） |
| 修复一个 bug | 只读定位，再编辑和验证 | guides/scenarios/fix-a-bug.mdx | 一致（本轮已补充只读读命令说明） |
| 大型重构 | 分阶段、提案化地改动大量代码 | guides/scenarios/large-refactor.mdx | 一致 |
| 长目标（Saga） | 跨多次会话推进一个长目标 | guides/scenarios/long-goal-with-saga.mdx | 一致 |
| 多项目总览 | 在看板、矩阵、指挥视图中看多个项目 | guides/scenarios/multi-project-overview.mdx | 一致（核对后无需修改） |
| 并行 Agent | 多个 Agent 同时工作，排队与额度等待 | guides/scenarios/parallel-agents.mdx | 一致（本轮已修正） |
| 多仓库功能 | 一个功能跨多个仓库推进 | guides/scenarios/multi-repo-feature.mdx | 一致 |
| 上手陌生代码库 | 让 Agent 带你读懂仓库 | guides/scenarios/onboard-codebase.mdx | 一致 |
| 外出使用（手机） | 手机看进度、发消息、收提醒 | guides/scenarios/on-the-go.mdx | 一致（本轮已修正） |
| 发布计划与 Backlog | 用 Backlog 安排发布 | guides/scenarios/plan-a-release-with-backlog.mdx | 一致（本轮已修正） |
| 审阅 AI 改动 | 审阅 diff、提交、推送 | guides/scenarios/review-ai-changes.mdx | 一致（删去未核实的只读细节） |
| 团队约定 | 把团队规范写进仓库供 Agent 读取 | guides/scenarios/team-conventions.mdx | 一致 |
| 无人值守夜间运行 | 定时运行 HagiTask、额度门控、看报告 | guides/scenarios/unattended-night-runs.mdx | 一致（本轮已修正） |
| 使用参考文档 | 让 Agent 参考 Vault 中的资料 | guides/scenarios/use-reference-docs.mdx | 一致（删去未核实的 Vault 句） |
| 写作与推广 | 用标准用词与去 AI 味技能写文章 | guides/scenarios/writing-and-promotion.mdx | 一致（核对后撤回：路径正确） |
| 提交与超级提交（AI 提交） | 让 AI 分组提交并推送 | guides/ai-compose-commit.md | 一致（本轮已修正） |
| 持续保持文档准确（Loop） | 用 Agent Loop 维护文档准确 | guides/scenarios/keep-docs-accurate-with-loop.mdx | 一致（第 1 轮按源码编写） |

## 九、FAQ 与排查

| 功能或说法 | 解决什么问题 | 源码依据 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- | --- |
| 技能校验错误文案 | 排查技能无法加载 | `cli/src/runtime/skillFolderCheck.ts:42-94`；`web/web/src/locales/zh-CN/common/header.yml:368` | faq/troubleshooting.mdx（约 441-447 行） | 一致（本轮已修正） |
| 限制页的操作系统列表与 macOS 暂停 | 判断能否在 Mac 上安装 | `build.yml`（macOS 暂停） | faq/limits-and-caveats.mdx:12-14 | 一致（本轮已修正） |
| 安全与密钥：Claude 编辑与只读白名单，Codex 默认 `danger-full-access` | 了解权限边界 | `ClaudeCodeGrain.cs:494-530`；`hagicode-core/src/PCode.Web/appsettings.yml:690` | faq/security-and-keys.mdx | 一致（本轮已补 dir） |
| 磁盘占用说明（日志与消息归档） | 找到占用空间的原因 | 见第七节 | faq/disk-usage.mdx | 一致 |
| 节律上限（50 / 8 / 8）与调度 tick（30 秒） | 知道定时任务的限制 | `hagicode-core/.../Trigger.cs:344-352`；`CadenceOptions.cs:12` | faq/limits-and-caveats.mdx | 一致 |
| 预检运行时（node、python、bash，超时 1 至 300 秒，默认 30 秒） | HagiTask 预检 | `hagicode-core/src/PCode.Models/Cadence/PreflightRuntimes.cs:9, 23, 26, 29` | scenarios/unattended-night-runs.mdx:266 | 一致 |
| Desktop 下载页的 Linux 与 macOS 说明 | 下载正确的安装包 | 见第一节 | faq/index.mdx:20；faq/steam-distribution-status.mdx:53 | 一致（本轮已修正） |
| Desktop 版本与 Docker 说明中的生成器状态 | 判断在线生成器能否用 | 见第一节 | faq/index.mdx:66, 220-222 | 一致（本轮已修正） |

## 十、补充缺失的内容（由第三步处理）

| 功能 | 解决什么问题 | 源码依据 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- | --- |
| Agent Loop（长时运行目标） | 让 Agent 长时间自动推进一个目标 | `hagi loop` 命令族（`cli/src/commands/loop.ts`）；`hagicode-core/src/PCode.Models/Loop/LoopConstants.cs`；`web/web/src/locales/zh-CN/common/loop.yml` | product-overview.mdx（未收录）；user-guide/loop.mdx〔另一 worker〕 | 一致（本轮已修正：ef762a7） |
| 看板布局：backlog 与 cadence | 在总览中知道有哪些布局 | `web/web/src/store/slices/layoutSlice.ts:5, 7` | product-overview.mdx:67 | 一致（本轮已修正） |

## 十一、未核实、需决定与已删去的说法

复核结果（2026-12-24，对照源码与公开接口）：

- 超级燃烧模式的执行器限制：该功能已于本批移除，这条结论作废。
- 随包 OpenSpec 版本 2.3.0：属实（hagibuild `deployment/openspec-cli.json`）。hagiscript 清单里的 1.3.1 只用于 hagiscript 托管的运行时与 Docker 工具同步。
- 随包 Skills CLI：hagibuild 提交 `cd50b1c`（2026-12-22）起不再打包，Desktop、FAQ 与 Steam 分发页已改正。
- Microsoft Store 上架名（公开目录接口 displaycatalog）：`9N0BTGWV23M1` 中文为“hagicode 赞助者计划”，英文为“Hagicode Sponsorship Program”，赞助页已改正。`9N3PM0N3SVDW` 与 `9NSD809W18Z6` 的商店页 ID 属实。
- `faq/index.mdx` 的 `ANTHROPIC_BASE_URL` 与 `ANTHROPIC_AUTH_TOKEN`：Claude Code 的原生变量，服务端启动 CLI 时继承进程环境，说法成立。
- `guides/skills.mdx` 的“覆盖 Claude Code 和 Copilot 的运行”：属实（Hagicode.Libs 的两个遥测提取器）。动态套件加载的技能另由服务端记录。
- Pi 要求 Node.js 22.19.0：属实（npm 包 `@earendil-works/pi-coding-agent@1.10.0` 的 `engines`）。
- Node.js 24：属实（hagi CLI）。Windows 10 64 位：仓库里没有显式声明，属于 Electron 44 的平台下限，保留。

后续复核（同日，对照源码）：

- iOS：`user-guide/mobile.mdx` 已写明目前只提供 Android 版本。
- 版本目录下的 `config/appsettings.Local.yml`：服务端读取程序目录上一级的 `config`（`PCodeWebHostBootstrap.cs:119-176`），说法成立。
- 提案优化重试间隔 5、10、15 秒：属实（`ProposalCreationAutomation.cs:30-35`）。
- 会话标题 200 字：属实（`PCodeDbContext.cs:60`）。
- Windows 商店版评分提示位于仪表盘：与第二节的源码依据一致。

仍无法由源码验证：

- `llm-guide/model-comparison-evaluation.mdx` 的模型对比与评测结论属于观点或基准数据。
- 文档翻译技能的其他文件仍写“把 `attempts` 改回 0 即可重试”，需在该技能所在仓库修正，不在 Docs 范围内。

已删去的未核实说法（页面中已不再出现）：

- `guides/scenarios/parallel-agents.mdx`：锁持有 24 小时、排队 32 人、排队存活 60 秒、120 秒心跳。
- `guides/scenarios/plan-a-release-with-backlog.mdx`：到期段最多列 5 条。（同时删去的“完成列只保留最近 7 天”后来核实属实，见 web `backlogRules.ts` 的 `BOARD_DONE_WINDOW_DAYS`，已恢复。）
- `guides/scenarios/review-ai-changes.mdx`：Codex 只读沙箱的行为；CodeBuddy 与 Hermes 只读开关不生效的说法。
- `guides/scenarios/use-reference-docs.mdx`：系统维护的 Vault 在提案中只能作为参考。
- `guides/scenarios/unattended-night-runs.mdx`：“设置 → General”的路径。
- `user-guide/hagi-cli.mdx`：版本号 0.2.15，已改为“跟随服务端版本”。
- `faq/troubleshooting.mdx`：三句英文报错，已改为 `hagi skills check` 的检查规则文案。

已核实、从未核实转为一致：多项目总览中的“经典”布局即 `layout.classic` 的显示名；矩阵的归档行规则与项目行默认按钮有源码依据（`matrixModel.ts:191-202`，`config.yml:776`）。

- `user-guide/skill-kits.mdx` 写自我进化技能“始终加载到每个 Agent 上”（`guides/skills.mdx` 写“总是加载”）。预设里只有 Claude Code、Codex、GitHub Copilot、OpenCode、Pi、omp、Antigravity、Grok 声明了 `self_evolution_skills`，其余 Agent CLI 没有声明。已在 `skill-kits`、`concepts`、`guides/skills` 的中文页与 9 种译文加上这个限定。

## 十二、统计

- 清单条目：一至十节共 131 项（含第八节的 20 个场景）。
- 修改前状态（第一步记录）：一致 81 项，过时 34 项，缺失 11 项。
- 最终状态（复核后）：一致 131 项，过时 0 项，缺失 0 项。
- 2026-12-26 追加 10 项后：清单条目 141 项，一致 132 项，过时 0 项，缺失 9 项。
- 2026-12-27 批次后（一至十节的 141 项）：一致 131 项，缺失 8 项（手机应用 7 项、TurboEngine Ultra 1 项），已移除 2 项。第十三节另记本批 21 项。
- 2026-12-27 手机端批次后（新增手机应用 7 项，一至十节共 148 项）：一致 144 项，缺失 0 项，无需文档 1 项（TurboEngine Ultra），已移除 3 项。第十四节另记本批核对结果。

## 十三、2026-12-27 同步批次

| 变更 | 说明或不需要文档的原因 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- |
| `hagi system paths` | 读取服务端实例的数据、配置、日志和监听路径 | user-guide/hagi-cli.mdx | 一致 |
| `hagi agent resource` 命令族 | 排队使用共享资源、记录运行结果 | user-guide/hagi-cli.mdx（资源队列） | 一致 |
| 锁与资源命令的 `--callback` | 排队时会话暂停，轮到时唤醒 | user-guide/hagi-cli.mdx；guides/scenarios/parallel-agents.mdx | 一致 |
| 排队时长 `--timeout` | 资源排队默认 900 秒，超时退出码 31；锁的 `--timeout` 此前已写 | user-guide/hagi-cli.mdx | 一致 |
| monospecs 同一 `url` 按不同分支声明 | CLI 本地校验按 url 加 branch 判重；后端清单没有 branch 字段，因此只写校验行为 | user-guide/hagi-cli.mdx | 一致 |
| OpenSpec 变更的产物、任务进度与提示输出 | `change-files` 与 `monospecs show` 的输出变多 | user-guide/hagi-cli.mdx | 一致 |
| `hagi usage extreme list/stop` 移除 | 随超级燃烧移除 | user-guide/hagi-cli.mdx；user-guide/usage-and-quota.mdx | 已移除 |
| `hagi proposal scope-suggest` 移除 | Docs 从未提及 | — | 无需文档 |
| 会话额度档案移除 | 此前提交 `090caee194` 已处理 | — | 无需改动 |
| `hagi proposal annotate` 的全局提示词 | 已写在 hagi-cli.mdx 与 proposals.mdx | user-guide/proposals.mdx | 一致 |
| Desktop 包索引 URL 可编辑、本地文件夹可扫描 | 源管理的官方索引、自定义索引与本地文件夹 | user-guide/desktop.mdx | 一致 |
| Desktop 重新安装前先确认 | 避免误删缓存和已安装版本 | user-guide/desktop.mdx | 一致 |
| Desktop 活动版本显示卸载按钮并解释原因 | 说明为什么不能卸载 | user-guide/desktop.mdx | 一致 |
| Desktop 诊断页的 Windows 代码页信息 | 排查乱码时查看 | user-guide/desktop.mdx | 一致 |
| Desktop 无活动版本时打开 Web App 日志的提示 | 只是错误原因写得更准确 | — | 无需文档 |
| Desktop 内嵌页面的后退、前进菜单修复 | Docs 已按可用描述，本次为缺陷修复 | — | 无需文档 |
| Desktop 启动失败提示翻译、首屏语言、同意条款文案、商店加载与失败标签、版本切换失败提示 | 界面文案与缺陷修复，没有新的操作步骤 | — | 无需文档 |
| Desktop 依赖未就绪提醒的判断条件 | Agent CLI 与开发工具不触发提醒，Docs 已这样写 | installation/desktop.mdx | 一致 |
| Desktop 侧栏移除“相关站点”区块 | Docs 从未描述该区块 | — | 无需文档 |
| 网页演示版的启动流程与 Open Hagicode 按钮 | Docs 只说明操作是模拟的，仍然成立 | — | 无需文档 |
| 依赖升级、gRPC 生成代码、会话 ID 请求头、技能文档、离线缓存与资源运行的内部修复 | 不改变用户操作 | — | 无需文档 |

## 十四、2026-12-27 手机端同步批次

对照 web `f8dbba19d`（范围 `b35494c04..f8dbba19d` 中影响手机应用的提交）。新增功能行见第三节。

| 变更 | 说明或不需要文档的原因 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- |
| 手机端能力变化后的过期说法 | 原文写手机端不能看差异、不能选编号步骤、不能导入变更、显示“处理中。” | guides/scenarios/on-the-go.mdx；faq/index.mdx；faq/limits-and-caveats.mdx；user-guide/proposals.mdx；user-guide/session-files-and-diff.mdx；user-guide/steer-and-answer.mdx | 一致 |
| 远程输入场景 | 批注场景随网页端移除，页面原本没写；补上研究输入 | user-guide/mobile.mdx | 一致 |
| Saga 与 Loop 会话排在普通会话之后 | 排序规则变化 | user-guide/mobile.mdx | 一致 |
| 会话动态提醒（`sessionAlerts` 文案） | 只有 10 种语言文案，没有任何代码使用，功能未实现（路线图写明 B3 未构建） | — | 无需文档 |
| 返回键先关输入框托盘、键盘打开时首次点击生效、重连与取消的竞态、批量全选范围等修复 | 缺陷修复，操作步骤不变 | — | 无需文档 |
| Android 构建 CPU 限制、安装包清理工作流、设计与验收记录 | 构建和内部文档 | — | 无需文档 |

## 十五、2026-12-27 hagicode-core 核对批次

对照 hagicode-core `33375939..92643594`（88 个提交，按提交主题筛选，对用户可见的项核对了源码或 `docs/agent-loop.md`）。

| 变更 | 说明或不需要文档的原因 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- |
| Codex 运行加载内置技能与用户技能（`fd9cd58c`） | 原文写 Codex 不加载内置技能 | guides/scenarios/bring-your-cli-setup.mdx | 一致 |
| 插话可带已上传的图片（`ad22247a`、`fecbd1d4`） | 原文写插话只能发纯文本 | user-guide/steer-and-answer.mdx；keyboard-shortcuts.mdx；guides/scenarios/review-ai-changes.mdx、design-to-ui.mdx | 一致 |
| Loop 休眠与唤醒规则（`00749902`） | 页面原先没写 | user-guide/loop.mdx | 一致 |
| Loop 之间不再占用仓库（`c2942cf9`） | 删去等待原因“有仓库正被占用” | user-guide/loop.mdx；guides/scenarios/keep-docs-accurate-with-loop.mdx | 一致 |
| Loop 显示等待回复的会话、归档时一并归档空闲 Worker（`6d64f4da`、`6884c67d`、`bd94a3d9`） | 页面原先没写 | user-guide/loop.mdx | 一致 |
| 子进程不继承服务端配置变量（`b325746d`） | 影响依赖这些变量的脚本和 Agent 运行 | user-guide/server-configuration.mdx | 一致 |
| Loop 项目模板、实例路径、资源队列与回调、额度调度、超级燃烧移除、跳过 specs | 此前批次已写，本次核对无矛盾 | user-guide/loop.mdx；hagi-cli.mdx；usage-and-quota.mdx；proposals.mdx | 一致 |
| 规划方向改从内置 Skill Kit 读取（`4ef5f558`） | 8 个方向与页面一致，操作不变 | user-guide/proposals.mdx | 无需改动 |
| 批注改为整份提案的指导（`6def62b0`） | 页面已按全局批注描述 | user-guide/proposals.mdx | 无需改动 |
| TurboEngine Ultra（`aee5145f`..`eb1cf22b`） | 见第六节结论 | — | 无需文档 |
| 手动暂停会话接口 `PauseSession`（`b7dfc0cc`） | Web 与 CLI 都没有调用入口 | — | 无需文档 |
| TokenMonitor 额度 REST 接口（`05a593de`） | Docs 没有 REST API 参考，界面与命令行行为不变 | — | 无需文档 |
| 移除 Smart Scope 与年度 DLC 授权处理（`339eff23`、`8cd557bf`）、看板右侧面板配置（`bad34eaf`） | Docs 从未提及对应设置或购买方式 | — | 无需文档 |
| 依赖、配置注释、gRPC 生成代码、Orleans 与配额修复、归档列表性能、CI 与资源声明 | 不改变用户操作 | — | 无需文档 |

## 十六、2026-12-28 核对批次

范围：hagicode-core `92643594..5677841f`（只有测试和 AGENTS.md，测试随内置规划方向增到 13 个而更新）、cli 无新提交（`39e77ee`）、hagicode-desktop `d1cb253..6d911fa`（只改 README 和 AGENTS.md）、built-in-skills `2adcf90..2b5101d`。web `f8dbba19d..15b8eb398` 的结果记在 `web-features.md`。

| 变更 | 影响 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- |
| 新增 5 个规划方向，其中“验收与授权”“待拍板事项”默认开启（built-in-skills `7e81b23`；hagicode-core `5677841f`）。已保存过默认值的 Agent CLI 只启用保存的那些方向（`ProposalPlanningDirectionDefaultsStore.cs`） | 生成提案时多 5 个选项，设置矩阵多 5 列 | user-guide/proposals.mdx；user-guide/settings.mdx；guides/built-in-skills.mdx | 一致 |
| 新增 live2d 套件（3 个技能），视频与动效套件增加 7 个 hyperframes 技能（built-in-skills `a8901c2`、`74de38c`、`c424230`） | 可装备和自动挑选的技能增加 | guides/built-in-skills.mdx | 一致 |
| 流程图方向去掉需求到任务的追溯图示例（`2b5101d`） | Docs 没有提到这个示例 | — | 无需文档 |
| 桌面端 README 与 AGENTS.md 订正（`6d911fa`） | 只面向仓库贡献者 | — | 无需文档 |

## 十七、2026-12-29 同步批次

区间：web `f8dbba19d..6091f6422`，hagicode-core `92643594..e3606168`，cli `39e77ee..55fe383`，hagicode-desktop `d1cb253..b0d6080`。web 界面功能的行在 `web-features.md` 表末，本节记录 cli、服务端、Desktop 和手机端。

| 变更 | 说明或不需要文档的原因 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- |
| `hagi agent event` 命令族 | 订阅、取消、发信号、查看投递 | user-guide/session-events.mdx；user-guide/hagi-cli.mdx | 一致 |
| `hagi quota` 命令族 | 额度总览、发指令、结束指令、会话策略 | user-guide/hagi-cli.mdx；user-guide/usage-and-quota.mdx | 一致 |
| `hagi quota command preview`、`command template`、`policy set-agent`、`records`、`waits`（cli `b0048a9`） | 预览和保存指令、改 Agent 类型默认策略、查看记录与等待 | user-guide/hagi-cli.mdx | 一致 |
| `hagi system announce-restart` | 重启前通知订阅者 | user-guide/hagi-cli.mdx | 一致 |
| `hagi commit` 上报提交 | 供 `commit.completed` 事件使用 | user-guide/hagi-cli.mdx；user-guide/session-events.mdx | 一致 |
| `hagi loop create/convert --no-show-in-session-list` | 默认值改为显示在会话列表 | user-guide/loop.mdx | 一致 |
| 会话事件入站 Webhook | 外部系统触发 `webhook.received` | user-guide/session-events.mdx | 一致 |
| 资源回调在额度暂停线处推迟唤醒 | 此前已写 | user-guide/hagi-cli.mdx | 一致 |
| 手机端暂停标记与暂停原因 | 已暂停会话单独标记 | user-guide/mobile.mdx | 一致 |
| Desktop 首次启动内置协议摘要 | 离线且无缓存时仍可确认协议 | faq/troubleshooting.mdx；installation/offline.mdx | 一致 |
| 资源队列阻塞规则调整（`b799cf9b`） | 排队调度细节，Docs 未描述该规则 | — | 无需文档 |
| Loop 轮次结束方式记录（`2228c5cc`） | 只进入数据与事件，界面不显示 | — | 无需文档 |
| 编辑模式下不带 mode 发送消息的修复（`bc7a74bd`） | 缺陷修复 | — | 无需文档 |
| Desktop 演示站启动图（`12cc814`）与开发文档修正（`6d911fa`） | 只影响在线演示与开发者 | — | 无需文档 |
| gRPC 桩代码、proto、测试与仓库内开发文档 | 内部改动 | — | 无需文档 |

第二批：web `6091f6422..ac2091eac`（Agent 调度和副官演示导览，按钮已加到 usage-and-quota 页和 adjutant 页；后者为 `fd2a01df4`）和 hagicode-core `e3606168..0bb08499`（kimi 系列立绘，无需文档），记录见 `web-features.md` 头部。

## 十八、2026-12-29 第二次同步批次

区间：web `b1d8d67a9..f55d748e6`，hagicode-core `aa522dcd..6cd90a7f`，cli `87213f2..ddd14a6`，hagicode-desktop `b0d6080..72f64506`。web 界面功能的行在 `web-features.md` 表末，副官新职责也记在那里。

| 变更 | 说明或不需要文档的原因 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- |
| `hagi agent resource register --display-name/--description/--tag`、`list --tag`（cli `ddd14a6`） | 给资源加显示文字并按标签查找 | user-guide/hagi-cli.mdx | 一致 |
| `hagi loop wake`、`loop sleep`、`chat pause`（cli `ddd14a6`） | 在终端唤醒、休眠 Loop，暂停会话 | user-guide/hagi-cli.mdx | 一致 |
| minimax、glm、hunyuan、deepseek 等系列立绘 | 只改画面 | — | 无需文档 |
| 仓库内 `.hagicode/resources.yaml` 标签、AGENTS.md、README | 开发配置与内部文档 | — | 无需文档 |


## 十九、2026-12-29 第三次同步批次

区间：web `f55d748e6..f7ebc0163`，hagicode-core `6cd90a7f..66d2c497`，cli `ddd14a6..9904308`，hagicode-desktop 无新提交（`72f64506`）。以下中文与 9 种译文已同步。web、hagicode-core 工作区里未提交的遥测改动没有核对。

| 变更 | 说明或不需要文档的原因 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- |
| 归档 Loop 时一并归档主控会话；归档主控会话时一并归档 Loop（core `81ddf7f7`、`66d2c497`，web `f7ebc0163`） | 原页面写主控会话归档后 Loop 只是暂停 | user-guide/loop.mdx；user-guide/sessions.mdx | 一致 |
| `hagi agent resource release` 在持有者本机等持有进程退出（cli `9904308`） | 返回时后台的 acquire 已经结束 | user-guide/hagi-cli.mdx | 一致 |
| `HAGI_OTLP_ENDPOINT`、`HAGI_OTLP_HEADERS` 命令遥测（cli `70eb19e`） | 默认关闭，自部署者可接 OpenObserve | user-guide/hagi-cli.mdx | 一致 |
| 服务端日志导出与浏览器监控配置 `Telemetry:EnableLogs`、`Telemetry:Rum`（core `7f7b889d`，web `f6192a987`） | 默认关闭 | user-guide/server-configuration.mdx | 一致 |

## 二十、2026-12-29 第四次同步批次

区间：web `f7ebc0163..542cf903f`，hagicode-core `66d2c497..18815520`，cli、hagicode-desktop 无新提交。本批没有需要改页面的变更。hagicode-core 工作区里未提交的遥测降噪改动（`Telemetry:Grains:ReduceNoise`）没有核对，提交后再判断。

| 变更 | 说明或不需要文档的原因 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- |
| 浏览器监控不再上报 ResizeObserver 提示（web `542cf903f`） | 过滤无害的浏览器提示，配置和操作不变 | — | 无需文档 |
| Grain 链路与调用请求连成一条（core `95bc2549`） | 只改遥测数据的关联和命名，配置不变 | — | 无需文档 |
| Skill Kit 列表只读取一次技能底座（core `18815520`） | 性能优化 | — | 无需文档 |

## 二十一、2026-12-29 第五次同步批次

区间：web `542cf903f..1e4169911`，hagicode-core `18815520..bbabbef0`，cli、hagicode-desktop 无新提交。第二十节未核对的遥测降噪改动已提交，在本批核对。中文与 9 种译文已同步。

| 变更 | 说明或不需要文档的原因 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- |
| 链路降噪开关 `Telemetry:Grains:ReduceNoise`（core `bbabbef0`） | 默认开启，部分链路不再导出，自部署者需要知道怎样记录全部链路 | user-guide/server-configuration.mdx | 一致 |
| 会话详情加载失败后延迟重试（web `1e4169911`） | 故障修复，操作不变 | — | 无需文档 |

## 二十二、2026-12-29 第六次同步批次

区间：web `1e4169911..337c44055`，hagicode-core `bbabbef0..1be244f8`，cli `9904308..3056cbc`，hagicode-desktop 无新提交（仍是 `72f64506`）。web 界面功能的行在 `web-features.md` 表末。中文与 9 种译文已同步。

| 变更 | 说明或不需要文档的原因 | 对应 Docs 页面 | 状态 |
| --- | --- | --- | --- |
| `hagi adjutant report`、`hagi adjutant reports`（cli `0efcf8c`） | 副官提交状态，任何人读取记录 | user-guide/hagi-cli.mdx；user-guide/adjutant.mdx | 一致 |
| 内置 hagi 技能与 cli README 补副官命令（cli `4f77186`、`3056cbc`） | 仓库内文档 | — | 无需文档 |
| gRPC 生成代码与法语同形词白名单（web `d848ffd79`、`adc02b7bc`、cli `4dc5c14`、web 设计文档 `337c44055`） | 内部改动 | — | 无需文档 |
