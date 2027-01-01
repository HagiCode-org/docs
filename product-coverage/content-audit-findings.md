# 中文基准页盘点：描述与截图

内部清单，不发布。自动项见 `content-audit.md`。

做法：功能清单（`web-features.md`、`platform-and-scenarios.md`）已逐条核对到 2026-12-29 第五批（web `f55d748e6`、hagicode-core `6cd90a7f`、cli `ddd14a6`、hagicode-desktop `72f64506`）。本表只对照这四个基线之后的 feat/fix 提交，用搜索确认中文页是否写到。依据列是提交号，改页面时再读对应源码。

## 描述

| 批次 | 页面 | 现状 | 应改成什么 | 依据 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 1 | user-guide/mobile.mdx 489-573 | 写“只发送用量提醒”“没有会话事件推送” | 会话变化通知（按类型开关）、列表显示会话在等什么、未读标记与已读清除、服务端通知作为系统条目、图表显示 | web 89f731618、ab6a7dc49、973ee7dc0、bd879db1e、c58937843 | 中文已改（3aa15c90），九种译文已发布 |
| 1 | guides/scenarios/on-the-go.mdx | 与上面同一说法相关 | 随手机端页面一起改 | 同上 | 中文已改（3aa15c90），九种译文已发布 |
| 1 | user-guide/sessions.mdx | 没有回复里的图表代码块（只有 Mermaid）、待处理的会话操作、回复引用的本地图片 | 补写 | web c58937843、907026560、945a33774 | 中文已改（3aa15c90），译文缺 ru-RU，翻译已暂停 |
| 1 | user-guide/sessions.mdx 112 | 归档只写“移入 Archived 泳道” | 补上归档会停止运行并丢弃排队消息（只按提交标题判断，改前读源码） | core 17e41040 | 中文已改（3aa15c90），译文缺 ru-RU，翻译已暂停 |
| 2 | user-guide/vault.mdx | 没有数据保险库（账本、运行状态、数据表）和仓库声明的只读 Vault | 补写 | web 931ee616a、0ea0f60d1；core bd685a61、06bb7b99 | 中文已改（9f809907），术语已生效，翻译已暂停；截图已用 web demo 重拍 |
| 2 | user-guide/hagi-cli.mdx | 没有 `hagi data`、`hagi batch`、各写命令的 `--batch`，未读、头像、事件回调命令待核对 | 补写 | cli 6297b05、deb2142 等 `--batch` 提交、a07f86e | 中文已改（9f809907），术语已生效，翻译已暂停；该页没有截图 |
| 3 | user-guide/loop.mdx | 没有 Loop 的命名阶段（第 97 行的“阶段”是轮次状态，两回事）；目标已达成的 Loop 可重新开启 | 补写 | web 476fa4e0c、177bf22a7；core 097f9099、900c38b6 | 中文已改，翻译已暂停 |
| 3 | user-guide/usage-and-quota.mdx | 额度看板没有消耗速度和判断结论 | 补写 | web e58b55076；core 568ab512、d3493612 | 中文已改，翻译已暂停 |
| 3 | user-guide/adjutant.mdx | 没有受保护目标 | 补写，并核对额度节奏各选项 | web cd021d917；core cebea5c4、5efc4879 | 中文已改，翻译已暂停 |
| 4 | user-guide/settings.mdx 581 | “选择一种语言并点击确认” | 选中即生效并保存，加载失败时对话框保留重试按钮 | web 08f248fff | 中文已改，翻译已暂停；语言对话框截图已重拍 |
| 4 | faq/security-and-keys.mdx 186 | 网页端遥测只列 Clarity 和 Application Insights | 写明前端监控只在用户自己配置后生效，OpenObserve 是可选项之一 | web f6192a987、`web/src/services/rumTelemetry.ts`；core 7f7b889d | 中文已改，翻译已暂停 |
| - | legal/privacy-policy.mdx | 是否需要提到上一项 | 按用户答复写明：前端监控只在用户自己配置后生效 | 同上 | 中文已改，翻译已暂停 |

## 翻译暂停（2027-01-01）

应用户通知，本地翻译暂停，把本机内存和 GPU 让给其他任务。用户明确说恢复之前，不启动或部署 my-translator（含 `deploy/release.sh`），不提交翻译任务，也不换用本机模型。

恢复后要做的：

| 任务 | 内容 | 剩余 |
| --- | --- | --- |
| 1002 | user-guide/sessions 的 ru-RU | 1 条（中断后重新排队） |
| 1015 | 批次 3、4 的六页，九种语言 | 54 条 |
| 1081 | user-guide/vault、user-guide/hagi-cli，九种语言 | 18 条 |

## 截图

下表是按界面改动列出、随所在批次走查的图：

| 批次 | 图片 | 原因 |
| --- | --- | --- |
| 1 | img/user-guide/sessions/03、04 | 会话右侧栏图标下加了文字标签（web 6a0468ae8） |
| 2 | img/user-guide/vault/01-03 | Vault 页新增数据保险库浏览和只读标记（已用 web demo 重拍） |
| 3 | usage-and-quota 页与副官、Loop 相关图 | 额度看板、值班设置、Loop 阶段改版（已走查：usage-and-quota/01 与现行设置页一致，副官和 Loop 页没有图） |
| 4 | img/user-guide/status/08-language | 语言对话框改为选中即生效（已重拍） |

## 全量截图走查（第 12 轮）

中文页引用的 167 张图已拼版看过一遍（博客图和移动端图不在内）。下面按画面之间的差异和拍摄日期判断，还没有逐张对着运行中的 web demo 确认。表中没列的图没有看出过时迹象。

| 图片（img/ 下） | 现象 | 处理 |
| --- | --- | --- |
| user-guide/agents/01、03、05、06、08、09、10，screenshots/guides/agent-roster、agent-scenarios | Agents 工作台顶部没有 Skills 页签，同页较新的图有 | 已用线上 web demo 重拍（第 13 轮），图注和 alt 十种语言同步更新 |
| user-guide/skills/08、09、10 | 技能面板页签与 Agents 工作台里的技能页不一致，08 与 09、10 之间也不一致 | 已对照 web demo 重拍（第 14 轮），现行入口是 Agents 工作台的 Skills 页签；原图注和 alt 仍然准确 |
| screenshots/product/git-super-commit、agent-cli-monitoring，screenshots/guides/repository-hover-actions、skills-entry | 旧顶栏和旧测试数据 | 已处理：2027-01-01 用线上 web demo 重拍，元数据和不准确的 alt 一并改正 |
| user-guide/settings/14、32、33、34 | 设置侧栏是旧分组；14 的表格里露出一个未翻译的词条键（产品侧问题） | 14、32、34 已重拍（第 14 轮），34 的图注和 alt 十种语言改为现在的规则画面；33 在 web demo 里显示“本机不生效”的假数据，改为裁掉旧侧栏、保留原内容面板。14 里的词条键仍露出，属产品侧问题 |
| user-guide/status/01、02 | 已对照线上 web demo（2027-01-01） | 布局一致（仅演示数据不同），不重拍 |
| user-guide/wizard/01、02，quick-start/wizard-setup/01-06 | 已对照线上 web demo（2027-01-01） | 向导结构一致，不重拍 |
| quick-start/conversation-session/03、04、05 | 已对照线上 web demo | 仍准确，不重拍 |
| quick-start/conversation-session/01 | 旧图显示“Question / Notes”字段 | 已重拍；输入框标题按产品预设（hagitask normal-session）显示，web demo 自带预设写作“Message”，与产品不一致 |

## 文风

扫描器 A 级命中为 0。扫描器查不出的句式在改各批页面时通读处理。

## 本表没有覆盖的

- 基线之前的内容沿用功能清单的结论，没有重新核对。
- 移动端页面（user-guide/mobile、guides/scenarios/on-the-go）没有引用任何截图，无需走查。
- 博客配图不重拍：博客是带日期的历史文章，画面对应发布当时的版本。
