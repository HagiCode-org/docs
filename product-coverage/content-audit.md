# 中文基准页盘点

内部清单，不发布。自动项由脚本生成；描述和截图的核对见 `content-audit-findings.md`。

- 缺页：九种语言各 104/104，无缺页（`pnpm run report:translation`）。博客 15 篇九种语言齐全。
- 过期译文：按 `node translations/discover.mjs --locale <locale> --pending`（比较 git 提交时间），是否真的漏译见下面“过期译文核对”。下表“过期译文”一列只是时间比较结果。
- AI 腔：`ai_tone_scan.py` 的 A 级命中数；扫描器查不出的句式由人工核对补充。

## 过期译文核对（2027-01-01）

按“每份译文最后一次提交之后，中文页还有哪些提交”逐页比较，并读过这些提交的改动：

- 本轮改过的页面（sessions、vault、hagi-cli、loop、usage-and-quota、adjutant、settings、security-and-keys、privacy-policy）：按批翻译。
- llm-guide/index 的 de-DE 漏了“最近测试时间”一句：已用 my-translator 补上。
- installation/offline、release-notes/index、guides/scenarios/fix-a-bug 和 onboard-codebase、user-guide/agents：译文内容已与中文一致，不用重译。
- 其余页面没有晚于译文的中文改动。

## 页面清单

| 页面 | 图片引用 | AI 腔 A 级命中 | 过期译文 |
| --- | --- | --- | --- |
| adventure-team-introduction.mdx | 2 | - | 全部 9 种 |
| ai-service-subscriptions/aliyun.mdx | 0 | - | 全部 9 种 |
| ai-service-subscriptions/index.mdx | 0 | - | - |
| ai-service-subscriptions/minimax.mdx | 0 | - | - |
| ai-service-subscriptions/volcengine.mdx | 0 | - | - |
| ai-service-subscriptions/zai.mdx | 0 | - | 全部 9 种 |
| bundles/hagicode-plus.mdx | 0 | - | 全部 9 种 |
| dlc/sponsor-pack.mdx | 0 | - | - |
| dlc/turbo-engine-dlc.mdx | 0 | - | 全部 9 种 |
| faq/desktop-node-environment.mdx | 0 | - | 全部 9 种 |
| faq/disk-usage.mdx | 0 | - | - |
| faq/index.mdx | 0 | - | 全部 9 种 |
| faq/limits-and-caveats.mdx | 0 | - | - |
| faq/security-and-keys.mdx | 0 | - | - |
| faq/steam-distribution-status.mdx | 0 | - | 全部 9 种 |
| faq/troubleshooting.mdx | 0 | - | - |
| field-notes.mdx | 0 | - | - |
| guides/ai-compose-commit.md | 2 | - | 全部 9 种 |
| guides/built-in-skills.mdx | 0 | - | - |
| guides/hagitask/community.mdx | 0 | - | 全部 9 种 |
| guides/hagitask/installation.mdx | 0 | - | 全部 9 种 |
| guides/hagitask/introduction.mdx | 1 | - | 全部 9 种 |
| guides/hagitask/usage.mdx | 2 | - | - |
| guides/monospecs.mdx | 3 | - | 全部 9 种 |
| guides/scenarios/bring-your-cli-setup.mdx | 0 | - | - |
| guides/scenarios/choose-agents-and-models.mdx | 0 | - | - |
| guides/scenarios/design-to-ui.mdx | 0 | - | - |
| guides/scenarios/docs-and-translation.mdx | 0 | - | - |
| guides/scenarios/fix-a-bug.mdx | 1 | - | en-US、de-DE、fr-FR、es-ES、pt-BR |
| guides/scenarios/keep-docs-accurate-with-loop.mdx | 0 | - | - |
| guides/scenarios/large-refactor.mdx | 6 | - | - |
| guides/scenarios/long-goal-with-saga.mdx | 3 | - | - |
| guides/scenarios/multi-project-overview.mdx | 0 | - | - |
| guides/scenarios/multi-repo-feature.mdx | 0 | - | - |
| guides/scenarios/on-the-go.mdx | 0 | - | - |
| guides/scenarios/onboard-codebase.mdx | 0 | - | en-US、fr-FR、es-ES、pt-BR |
| guides/scenarios/parallel-agents.mdx | 2 | - | - |
| guides/scenarios/plan-a-release-with-backlog.mdx | 6 | - | - |
| guides/scenarios/review-ai-changes.mdx | 3 | - | - |
| guides/scenarios/team-conventions.mdx | 0 | - | - |
| guides/scenarios/unattended-night-runs.mdx | 0 | - | - |
| guides/scenarios/use-reference-docs.mdx | 3 | - | - |
| guides/scenarios/writing-and-promotion.mdx | 0 | - | - |
| guides/skills.mdx | 4 | - | en-US、zh-Hant、ja-JP、de-DE、fr-FR、es-ES、pt-BR、ru-RU |
| guides/voice-recognition/doubao.mdx | 0 | - | 全部 9 种 |
| installation/desktop.mdx | 7 | - | 全部 9 种 |
| installation/docker.mdx | 0 | - | - |
| installation/hagiscript.mdx | 0 | - | - |
| installation/index.mdx | 0 | - | - |
| installation/offline.mdx | 0 | - | 全部 9 种 |
| installation/windows-store.mdx | 0 | - | 全部 9 种 |
| legal/eula.mdx | 0 | - | - |
| legal/privacy-policy.mdx | 0 | - | - |
| llm-guide/index.mdx | 0 | - | - |
| llm-guide/model-comparison-evaluation.mdx | 0 | - | - |
| product-overview.mdx | 2 | - | 全部 9 种 |
| quick-start/automate-with-cadence.mdx | 3 | - | - |
| quick-start/conversation-session.mdx | 7 | - | 全部 9 种 |
| quick-start/index.mdx | 0 | - | - |
| quick-start/parallel-agents.mdx | 3 | - | - |
| quick-start/proposal-session.mdx | 3 | - | 全部 9 种 |
| quick-start/wizard-setup.mdx | 6 | - | 全部 9 种 |
| related-software-installation/ai-agent-cli/index.mdx | 0 | - | 全部 9 种 |
| related-software-installation/nodejs/installation.mdx | 0 | - | - |
| related-software-installation/omniroute/index.mdx | 0 | - | - |
| related-software-installation/openspec/intro-openspec.mdx | 0 | - | 全部 9 种 |
| related-software-installation/spec-kit/installation.mdx | 0 | - | 全部 9 种 |
| related-software-installation/spec-kit/vs-openspec.mdx | 0 | - | 全部 9 种 |
| release-notes/index.mdx | 0 | - | - |
| user-guide/adjutant.mdx | 0 | - | - |
| user-guide/agents.mdx | 16 | - | 全部 9 种 |
| user-guide/backlog.mdx | 7 | - | 全部 9 种 |
| user-guide/backup-and-migration.mdx | 0 | - | - |
| user-guide/cadence.mdx | 8 | - | - |
| user-guide/concepts.mdx | 0 | - | - |
| user-guide/data-management.mdx | 0 | - | - |
| user-guide/desktop.mdx | 6 | - | - |
| user-guide/git.mdx | 2 | - | - |
| user-guide/hagi-cli.mdx | 0 | - | 全部 9 种 |
| user-guide/index.mdx | 4 | - | 全部 9 种 |
| user-guide/keyboard-shortcuts.mdx | 3 | - | - |
| user-guide/loop.mdx | 0 | - | - |
| user-guide/magpie-gateway.mdx | 0 | - | - |
| user-guide/mobile.mdx | 0 | - | 全部 9 种 |
| user-guide/plugins.mdx | 0 | - | - |
| user-guide/projects.mdx | 15 | - | 全部 9 种 |
| user-guide/prompt-library.mdx | 1 | - | 全部 9 种 |
| user-guide/proposals.mdx | 0 | - | - |
| user-guide/research.mdx | 1 | - | 全部 9 种 |
| user-guide/sagas.mdx | 3 | - | 全部 9 种 |
| user-guide/scope-and-checklist.mdx | 2 | - | 全部 9 种 |
| user-guide/server-configuration.mdx | 0 | - | - |
| user-guide/session-events.mdx | 0 | - | - |
| user-guide/session-files-and-diff.mdx | 2 | - | 全部 9 种 |
| user-guide/sessions.mdx | 9 | - | 全部 9 种 |
| user-guide/settings.mdx | 30 | - | 全部 9 种 |
| user-guide/skill-kits.mdx | 4 | - | - |
| user-guide/skills-and-hagitask.mdx | 8 | - | 全部 9 种 |
| user-guide/status-bar-and-progress.mdx | 11 | - | 全部 9 种 |
| user-guide/steer-and-answer.mdx | 1 | - | - |
| user-guide/usage-and-quota.mdx | 1 | - | - |
| user-guide/vault.mdx | 3 | - | 全部 9 种 |
| user-guide/views.mdx | 8 | - | 全部 9 种 |
| user-guide/voice-input.mdx | 1 | - | 全部 9 种 |

## 补充说明

- AI 腔：104 页 A 级命中为 0。其余命中以分号（526 处）和顿号三项并列（288 处）为主，多为清单式写法，按页处理时顺手改读着别扭的，不做全站替换。
- 博客（15 篇，按发布日期成文）九种语言齐全，本轮不改写正文。
