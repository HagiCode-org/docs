---
title: Super Commit 使用指南
description: 了解 Super Commit 的适用场景、触发方式、确认流程与使用限制，提升 Git 提交信息的一致性与质量。
---

## 概述

### 什么是 Super Commit

Super Commit 会读取当前代码变更，并按 Conventional Commits 生成提交信息。目标很直接：少花时间写提交，同时让历史更清楚。

这些场景可优先用它：
- 大量代码变更需要快速提交
- 希望保持提交信息的规范格式
- 需要处理多个相关文件的组合提交
- 使用 monospecs 管理的多仓库项目

### 与传统手动提交的对比

| 特性 | 传统手动提交 | Super Commit |
|------|-------------|-------------------|
| **提交质量** | 依赖个人经验和习惯，质量参差不齐 | 基于最佳实践自动生成，质量稳定 |
| **提交速度** | 需要仔细思考和组织语言 | 一键触发，AI 自动分析生成 |
| **一致性** | 容易出现风格不一致的问题 | 遵循统一格式，保持风格一致 |
| **多仓库处理** | 需要分别提交到各仓库 | 自动识别并提交到正确的仓库 |
| **提交分组** | 手动决定哪些变更放在一起 | AI 智能分析，合理分组提交 |

### 主要优势

- **节省时间**：无需手动编写提交信息，一键即可完成提交
- **提高质量**：基于代码变更的上下文智能生成，更准确反映变更内容
- **统一风格**：自动遵循 Conventional Commits 规范，保持提交历史整洁
- **智能分组**：AI 能够识别相关变更，将其组织成合理的多个提交
- **多仓库支持**：在 monospecs 管理的项目中，自动将变更提交到正确的子仓库
- **可追溯性**：自动追加当前生效的 Co-Authored-By 标签，并支持按项目级、全局级配置自定义名称与邮箱

## 快速开始

### 触发功能

在 HagiCode 的 Git 标签页中，找到“超级提交”（Super Commit）按钮并点击。

![Super Commit 按钮](../img/screenshots/product/git-super-commit/original.avif)

这个按钮位于 Git 操作区域的显著位置，通常在常规提交操作旁边。

**重要提示**：Super Commit 面向所选仓库中未提交的变更（已暂存和未暂存的文件都包括在内），并会真正创建提交。如需撤销，请自行使用 Git 处理。

Super Commit 作用于 Git 标签页中当前聚焦的仓库。

### 启动前确认

点击按钮后不会立刻执行，而是先打开“Super Commit 确认”抽屉，汇总有变更的仓库数量，并让你确认本次运行的选项。如果所选仓库没有未提交的变更，**Super Commit** 按钮会被禁用，并显示原因“Super Commit 需要此仓库存在未提交的变更。”。

![Super Commit 确认抽屉](../img/screenshots/guides/super-commit-confirmation/original.avif)

抽屉中包含以下选项：
- **Git Profile**（Git 作者资料）：必选。选择一个有效的已保存 Git 身份，它会被写入 AI 的提示词，作为本次提交的作者。没有有效资料时，需要先到 [Git 设置](/user-guide/settings#git) 中创建。
- **Target branch strategy**（目标分支策略）：继续使用当前分支，或基于当前分支新建分支。新分支可以使用你输入的名称（名称已存在时，确认按钮不可用，并提示“分支名已存在，请更换名称”），也可以由 AI 根据变更生成 kebab-case 名称。
- **Push to remote after commit**（提交后推送到远端）：可选。当前分支会做快进安全检查。新分支会尝试首次发布并设置上游分支。
- **Git Pull --rebase Before Push**（推送前先 pull --rebase）：需要先开启推送。它只对“保持当前分支”生效，选择新建分支时不会执行。
- **Signed-off-by**（仅本次运行）：开启后，本次运行会按所选 Git Profile 生成 Git 标准的 Signed-off-by 尾注。默认值在 Git 设置中配置，这里的开关只影响本次运行。
- **Co-Authored-By**：本次运行的署名方式，见下文[单次运行的署名](#单次运行的署名)。
- **Execution Assignee**（执行 Agent）：可以为本次运行指定 Agent。不指定时，使用 Super Commit 当前的备用执行器。
- **Confirm and Start Processing**（确认并开始处理）：确认后任务在后台继续，可以关闭抽屉继续工作。

建议首次使用时先确认仓库范围、目标分支和推送选项，再开始处理。

### 查看结果

确认后，任务在后台运行。Git 标签页顶部的运行条会显示检查仓库和启动任务的进度。任务结束后，提交已经创建，可以按下面的方法查看结果。

**注意**：Super Commit 会自动执行 Git 提交命令，无需你再手动执行任何 `git commit` 操作。如果需要查看提交结果，可以：

1. 在 Git 标签页查看生成的提交历史
2. 在终端使用 `git log` 命令查看详细提交信息
3. 使用 `git show <commit-hash>` 查看单个提交的完整内容

## 功能详解

### AI 分析逻辑

Super Commit 通过以下步骤分析你的代码变更：

1. **读取工作区变更**：系统收集所有已修改、新增和删除的文件
2. **分析文件内容**：AI 深入理解每个文件的变更内容
3. **识别变更关联性**：根据变更内容和文件路径，识别哪些变更应该组合在一起
4. **生成提交结构**：将变更分组为多个逻辑提交，每个提交代表一个独立的功能或修复
5. **编写提交信息**：为每个提交生成符合 Conventional Commits 规范的描述性信息

### 提交信息格式

AI 生成的提交信息遵循 Conventional Commits 规范，格式如下：

```
<type>(<scope>): <subject>

<body>

<footer>
```

- **type**：提交类型（如 feat、fix、docs、style、refactor、test、chore）
- **scope**：影响范围（可选）
- **subject**：简短的变更描述
- **body**：详细的变更说明（可选）
- **footer**：破坏性变更说明或关联 issues（可选）

示例：
```
feat(auth): add user login functionality

Implemented OAuth2 authentication with Google and GitHub providers.
The login component now supports:
- Google OAuth integration
- GitHub OAuth integration
- Session management with JWT tokens

Co-Authored-By: Hagicode <noreply@hagicode.com>
```

### 子仓库支持

在使用 monospecs 管理的项目中，Super Commit 能够：

1. **读取 .hagicode/monospecs.yaml**：自动识别项目中的所有子仓库配置
2. **匹配文件路径**：将每个变更文件匹配到对应的子仓库
3. **智能分组**：根据子仓库将变更分组，确保每个提交只包含单一仓库的变更
4. **分别提交**：在每个子仓库中创建独立的提交，保持仓库历史的独立性

每个子仓库由一个独立的会话处理，会话标题以 `ACC ·` 开头。同一个仓库里，AI 仍可能分成多个提交。

例如，你的修改涉及 `repos/frontend` 和 `repos/backend` 两个子仓库，AI 会：

- 分析前端的变更，生成一个提交提交到 `repos/frontend`
- 分析后端的变更，生成一个提交提交到 `repos/backend`
- 确保两个仓库的提交信息都准确反映各自的变更内容

### 推送与 Pull --rebase

确认抽屉中的 **Push to remote after commit** 决定提交完成后是否推送：

- **当前分支**：推送前做快进（fast-forward）安全检查。如果远端分支已经领先，快进检查会失败，推送不会执行。
- **新建的分支**：尝试首次发布，并设置上游分支。
- **Git Pull --rebase Before Push**：推送前先把当前分支 rebase 到上游分支。它需要先开启推送，并且只对“保持当前分支”生效。

这几个开关在 Git 设置里的初始值是：提交后推送默认关闭，推送前 `pull --rebase` 默认开启，但只在推送开启时生效。所以默认情况下，超级提交只创建本地提交，不推送。

Git 标签页的 **Push**、**Pull** 和 **Rebase Upstream** 按钮也能单独执行这些操作。Rebase 前工作区必须是干净的。在 **Rebase Upstream** 中如果出现冲突，HagiCode 会中止 rebase 并恢复仓库。超级提交中的 Pull --rebase 不同：rebase 失败时本次不推送，结果中会注明推送已跳过，并附上 Git 的失败信息。超级提交不会自动中止 rebase，仓库可能停留在 rebase 进行中的状态。需要你在终端里解决冲突，或执行 `git rebase --abort`。Git 面板的完整操作见 [Git 面板](/user-guide/git)。

### 单次运行的署名

Super Commit 为每个生成的提交追加一个 `Co-Authored-By` 标签。确认抽屉中的 **Co-Authored-By** 选项可以为本次运行临时选择方式：

| 方式 | 效果 |
| --- | --- |
| **Default**（默认） | 使用设置中的默认署名，见下文的解析规则。 |
| **Custom**（自定义） | 本次运行使用你填写的名称和邮箱，不改动任何配置。 |
| **None**（无） | 本次运行的提交不带 `Co-Authored-By` 标签。 |

编辑 Co-Authored-By 需要启用 Turbo Engine DLC。未启用时，单次运行中的这个选项不可编辑，Git 设置里的默认选项也一样。

### Co-Authored-By 标签

Super Commit 会为每个生成的提交追加当前生效的 `Co-Authored-By` 标签。交互式 Git 提交和 OpenSpec v1 归档提示词也会复用同一套解析规则，因此团队只需要维护一套配置约定。

解析优先级固定如下：

1. **项目级配置**：当前仓库的本地 Git 配置（`git config --local`）
2. **全局级配置**：当前用户的全局 Git 配置（`git config --global`）
3. **内置默认值**：`Hagicode <noreply@hagicode.com>`

如果某一层缺少 `name`、缺少 `email`，或邮箱格式无效，系统会直接回退到下一层，不会生成畸形 trailer。

默认输出格式如下：

```
Co-Authored-By: Hagicode <noreply@hagicode.com>
```

如果你希望针对当前仓库覆盖默认署名，可以在仓库根目录执行：

```bash
git config --local coAuthoredBy.name "Platform Bot"
git config --local coAuthoredBy.email "platform-bot@example.com"
```

如果你想为所有仓库设置统一默认值，可以执行：

```bash
git config --global coAuthoredBy.name "Hagicode"
git config --global coAuthoredBy.email "noreply@hagicode.com"
```

配置生效后，生成的 trailer 会变成：

```text
Co-Authored-By: Platform Bot <platform-bot@example.com>
```

这个标签的作用包括：
- **明确贡献者**：清晰标注 AI 参与了此次提交
- **遵循规范**：符合 Git 对多人协作的贡献标注标准
- **版本追溯**：便于追踪 AI 生成的内容版本
- **版权说明**：在某些开源项目中，此标签有助于满足贡献声明要求

补充说明：
- 如果提交消息里已经包含当前解析后的同一条 `Co-Authored-By`，系统不会重复追加
- 如果消息里已经有其他协作者的 `Co-Authored-By`，当前 AI 署名仍会继续追加
- 建议团队先约定仓库级署名，再把个人全局配置当成回退值，避免同一仓库同时维护冲突规则

### Signed-off-by 尾注

确认抽屉中的 **Signed-off-by** 开关会为本次运行追加 Git 标准的 `Signed-off-by` 尾注，内容来自所选 Git Profile。它与 `Co-Authored-By` 相互独立，两者可以同时出现在同一条提交信息中。

### 在 Vault 中运行

在 [Vault](/user-guide/vault) 的详情面板中，有一个 **Super Commit** 按钮。点击后会先打开确认抽屉，确认后为该 Vault 创建一个标题以 `ACC ·` 开头的会话，并在其中执行提交。

### 命令行：hagi commit

不想打开 HagiCode 界面，或者由脚本与 Agent 驱动提交时，可以使用 `hagi commit` 命令。它完成的是与 Super Commit 相同的 Git 工作，但不创建 Super Commit 会话：

| 命令 | 作用 |
| --- | --- |
| `hagi commit plan` | 只读。列出未提交的变更、建议的分组、最近的提交风格以及分支信息。不调用后端，也不修改仓库。 |
| `hagi commit apply --commits <file\|->` | 按调用方给出的 JSON 提交计划创建提交：校验计划、必要时创建分支、按计划逐组提交，并在需要时推送。支持 `--dry-run` 只做校验。 |
| `hagi commit auto` | 由后端的一次 AI 调用完成分组与提交信息的编写，然后执行与 `apply` 相同的检查和 Git 操作。需要后端支持提交计划接口。 |

`apply` 与 `auto` 的结果以 Super Commit 结果块的形式输出。结果为 `## Commits Incomplete`（提交不完整）时，退出码为 30。`apply` 的 `--need-push` 和 `--pull-rebase`，以及 `--target-branch-mode` 与 `--target-branch-name`，分别对应上文的推送、Pull --rebase 和目标分支选项。

## 注意事项

### 使用限制

Super Commit 功能存在以下限制：

1. **网络依赖**：需要连接到 AI 服务才能使用，确保网络连接稳定
2. **文件大小**：对于特别大的文件或大量变更，处理时间可能较长
3. **复杂逻辑**：对于极度复杂的业务逻辑变更，AI 可能无法完全理解上下文
4. **Git Profile**：开始前需要至少一个有效的 Git Profile，否则确认按钮不可用
5. **仓库状态**：Super Commit 处理所选仓库中未提交的变更，包括已暂存和未暂存的文件。分组由 AI 决定。AI 没有放进任何一组的文件不会被提交，会留在工作区；Agent 通过 `hagi commit apply` 提交时，运行结果会显示 `## Commits Incomplete` 并以退出码 30 结束。确认这些文件本来就不该提交时，才加 `--allow-partial`。加了之后它们只会列在结果里，不再算作未完成
6. **敏感内容检查**：超级提交要求 Agent 通过 `hagi commit` 提交，这条路径会检查待提交的内容。私钥、已知格式的令牌和有值的 `.env` 文件默认会阻止提交，疑似密钥的赋值默认只给出警告。确认无误要放行时，用 `hagi commit apply --allow <id>` 单独指定，id 形如 `<规则>:<路径>`，从 `hagi commit plan --json` 的 `findings` 中复制。`--allow` 只放行这一条发现，id 与计划中的任何发现都对不上时命令会报错；仓库也可以在 `.hagicode/git.yaml` 里调整或关闭规则。这些检查识别不出所有凭据，Agent 如果不按要求、直接运行 Git 命令，也不会经过检查。推送前仍要自己看一眼。

### 不适用的场景

以下情况建议手动提交而非使用 AI 功能：

1. **敏感变更**：涉及安全、隐私或合规性的关键变更
2. **需要详细说明**：需要特别详细的提交说明或关联多个 issues
3. **紧急修复**：需要快速修复 bug，不想等待 AI 处理
4. **代码审查**：在团队代码审查流程中，可能需要特定的提交信息格式
5. **回滚风险**：如果不希望 AI 自动提交，需要保留未提交的变更用于回滚

### 最佳实践

为了获得最佳的 Super Commit 效果，建议遵循以下实践：

1. **保持变更专注**：每次提交尽量保持变更的相关性，避免混杂不相关的修改
2. **清晰的代码注释**：在关键代码中添加注释，帮助 AI 理解你的意图
3. **合理的文件命名**：使用清晰的文件命名约定，便于 AI 识别文件用途
4. **定期 review**：定期检查 AI 生成的提交信息，必要时进行微调
5. **结合手动提交**：对于重要的里程碑提交，可以考虑手动编写提交信息

### 获得最佳效果的建议

- **小批量提交**：建议在变更量适中时使用 AI 功能，大批量变更可以分多次处理
- **及时提交**：在完成一个功能单元后及时提交，避免变更堆积
- **使用描述性变量名**：清晰的变量和函数名有助于 AI 理解代码意图
- **添加必要的注释**：对于复杂的业务逻辑，添加注释可以帮助 AI 更好地理解

## 常见问题

### FAQ

**Q：Super Commit 会修改我的代码吗？**

A：不会修改文件内容。它读取变更、生成提交信息并创建提交。若勾选了推送，还会推送到远端。

**Q：生成的提交信息可以修改吗？**

A：可以。AI 生成提交后，你可以使用 `git commit --amend` 或 `git rebase` 来修改提交信息。

**Q：使用 Super Commit 需要付费吗？**

A：修改 Co-Authored-By 需要启用 Turbo Engine DLC，包括单次运行中的选项和 Git 设置里的默认选项。其他选项以界面中的提示为准。

**Q：首次使用需要准备什么？**

A：确保已将项目添加到 HagiCode，在 [Git 设置](/user-guide/settings#git) 中创建至少一个 Git Profile，并且仓库中有未提交的变更。

**Q：处理大量变更需要多久？**

A：处理时间取决于变更数量和网络状况。一般情况下的变更可以在几秒到几十秒内完成。

**Q：如果 AI 生成的提交信息不准确怎么办？**

A：你可以手动修改提交信息，或在下次使用前尝试优化代码的命名和注释，帮助 AI 更好地理解。

**Q：可以使用 Super Commit 提交已暂存的文件吗？**

A：可以。AI 会同时分析已暂存和未暂存的变更，建议在提交前先暂存相关文件以获得更准确的分组结果。

### 故障排除

**问题：点击按钮后没有反应**

- **Super Commit** 按钮不可用，并显示“Super Commit 需要此仓库存在未提交的变更。”：所选仓库没有未提交的变更，Super Commit 不会启动。
- 提示 *the repository status could not be read*（无法读取仓库状态）：检查仓库路径是否存在，并确认它是有效的 Git 仓库。
- 确认抽屉的确认按钮不可用：在 [Git 设置](/user-guide/settings#git) 中创建或修复 Git Profile。

**问题：处理时间过长**

- 检查变更文件的数量和大小
- 确认网络连接稳定
- 任务在后台运行，可以关闭抽屉继续工作。变更很多时，建议分批次提交

**问题：提示需要创建 Git Profile**

- 在 [Git 设置](/user-guide/settings#git) 中创建至少一个 Git Profile，并确认它不处于 *Needs attention*（需要处理）状态。

**问题：提交后看不到 Co-Authored-By 标签**

- 使用 `git log --format=full` 查看完整提交信息
- 确认提交是由 AI 功能生成的
- 手动修改的提交不会包含此标签
- 如果项目级配置无效，系统会自动回退到全局配置或默认署名
