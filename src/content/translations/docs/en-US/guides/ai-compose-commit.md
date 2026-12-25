---
title: Super Commit usage guide
description: Learn when to use Super Commit, how to start it, its confirmation flow and its limits, and how it keeps Git commit messages consistent and high quality.
---

## Overview

### What is Super Commit

Super Commit reads your current code changes and generates commit messages that follow Conventional Commits. The goal is simple: spend less time writing commits, and keep the history clearer.

Use it first in these situations:
- You have many code changes to commit quickly
- You want commit messages to keep a consistent format
- You need to commit several related files together
- You work in a multi-repository project managed with MonoSpecs

### Comparison with manual commits

| Aspect | Manual commit | Super Commit |
|------|-------------|-------------------|
| **Commit quality** | Depends on personal experience and habits, quality varies | Generated from best practices, stable quality |
| **Commit speed** | Needs careful thought and wording | One click to start, AI analyzes and generates |
| **Consistency** | Style tends to vary | Follows a unified format, keeps style consistent |
| **Multi-repository handling** | Commit to each repository separately | Automatically identifies and commits to the right repository |
| **Commit grouping** | You decide which changes go together | AI analyzes and groups commits sensibly |

### Main advantages

- **Saves time**: no need to write commit messages by hand, one click completes the commit
- **Better quality**: generated from the context of the code changes, reflecting what changed more accurately
- **Consistent style**: follows Conventional Commits automatically, keeping the commit history tidy
- **Smart grouping**: AI recognizes related changes and organizes them into sensible separate commits
- **Multi-repository support**: in projects managed with MonoSpecs, changes are committed to the correct child repository automatically
- **Traceability**: automatically appends the currently effective Co-Authored-By trailer, and supports a custom name and email at the project or global level

## Quick start

### Trigger the feature

In the Git tab of HagiCode, find the **Super Commit** button and click it.

![Super Commit button](../../img/screenshots/product/git-super-commit/original.avif)

The button sits in a prominent position in the Git actions area, usually next to the regular commit action.

**Important**: Super Commit covers uncommitted changes in the selected repository (both staged and unstaged files are included), and it really creates the commits. To undo them, use Git yourself.

Super Commit works on the repository that is currently focused in the Git tab.

### Confirm before starting

Clicking the button does not run anything right away. It first opens the **Super Commit confirmation** drawer, which summarizes the number of repositories with changes and lets you confirm the options for this run. If the selected repository has no uncommitted changes, the **Super Commit** button is disabled and shows the reason *Super Commit needs uncommitted changes in this repository.*

![Super Commit confirmation drawer](../../img/screenshots/guides/super-commit-confirmation/original.avif)

The drawer contains the following options:
- **Git Profile**: required. Choose a valid saved Git identity. It is written into the AI prompt as the author of this commit. If no valid profile exists, create one first in [Git settings](/en-US/user-guide/settings#git).
- **Target branch strategy**: keep using the current branch, or create a new branch based on it. The new branch can use a name you type (if the name is already taken, the confirm button is disabled and the message *Branch name already exists, choose another one* appears), or AI can generate a kebab-case name from the changes.
- **Push to remote after commit**: optional. The current branch gets a fast-forward safety check; a new branch tries a first publish and sets the upstream branch.
- **Git Pull --rebase Before Push**: requires push to be on. It applies only to *Keep current branch*, and it does not run when you choose a new branch.
- **Signed-off-by** (this run only): when on, this run adds a standard Git Signed-off-by trailer based on the selected Git Profile. The default is set in Git settings; the switch here only affects this run.
- **Co-Authored-By**: the attribution for this run. See [Per-run attribution](#per-run-attribution) below.
- **Execution Assignee**: you can assign an agent for this run. If you do not, Super Commit uses its current fallback executor.
- **Confirm and Start Processing**: after you confirm, the task continues in the background, and you can close the drawer to keep working.

For the first use, check the repository scope, target branch and push options before you start processing.

### Check the results

After you confirm, the task runs in the background. The run bar at the top of the Git tab shows the progress of checking the repository and starting the task. When the task finishes, the commit has been created, and you can check the result in one of the ways below.

**Note**: Super Commit runs the Git commit command for you, so you do not need to run `git commit` yourself. To check the result, you can:

1. Look at the commit history in the Git tab
2. Run `git log` in a terminal to see the detailed commit messages
3. Run `git show <commit-hash>` to see the full content of a single commit

## Feature details

### AI analysis logic

Super Commit analyzes your code changes in these steps:

1. **Read the working tree changes**: the system collects all modified, added and deleted files
2. **Analyze file contents**: AI works out what changed in each file
3. **Find related changes**: based on the change content and file paths, it identifies which changes belong together
4. **Build the commit structure**: it groups the changes into several logical commits, each representing one independent feature or fix
5. **Write commit messages**: it generates a descriptive message for each commit that follows Conventional Commits

### Commit message format

AI-generated commit messages follow Conventional Commits, in this format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

- **type**: the commit type, such as feat, fix, docs, style, refactor, test or chore
- **scope**: the area affected (optional)
- **subject**: a short description of the change
- **body**: a detailed explanation of the change (optional)
- **footer**: a breaking-change note or linked issues (optional)

Example:
```
feat(auth): add user login functionality

Implemented OAuth2 authentication with Google and GitHub providers.
The login component now supports:
- Google OAuth integration
- GitHub OAuth integration
- Session management with JWT tokens

Co-Authored-By: Hagicode <noreply@hagicode.com>
```

### Child repository support

In projects managed with MonoSpecs, Super Commit can:

1. **Read .hagicode/monospecs.yaml**: automatically identify all child repository configurations in the project
2. **Match file paths**: match each changed file to its child repository
3. **Group by repository**: group the changes by child repository, so each commit contains changes from only one repository
4. **Commit separately**: create an independent commit in each child repository, keeping each repository's history independent

Each sub-repository is handled by its own session, whose title starts with `ACC ·`. Within one repository, the AI can still split the changes into several commits.

For example, if your changes involve two child repositories, `repos/frontend` and `repos/backend`, the AI will:

- analyze the frontend changes and create one commit in `repos/frontend`
- analyze the backend changes and create one commit in `repos/backend`
- make sure both commit messages accurately reflect their own changes

### Push and Pull --rebase

The **Push to remote after commit** option in the confirmation drawer decides whether to push after the commit:

- **Current branch**: a fast-forward safety check runs before pushing. If the remote branch is already ahead, the check fails and nothing is pushed.
- **New branch**: tries a first publish and sets the upstream branch.
- **Git Pull --rebase Before Push**: rebases the current branch onto its upstream before pushing. It requires push to be on, and it applies only to *Keep current branch*.

The starting values of these options in the Git settings are: push after commit is off by default, and pull --rebase before push is on by default but only applies when push is on. So by default, Super Commit creates local commits only and does not push.

The **Push**, **Pull** and **Rebase Upstream** buttons in the Git tab can also run these operations on their own. Before a rebase, the working tree must be clean. If a conflict occurs during **Rebase Upstream**, HagiCode aborts the rebase and restores the repository. Super Commit's **Pull --rebase** works differently: when the rebase fails, the run does not push, and the result notes that the push was skipped along with Git's error message. Super Commit does not abort the rebase, so the repository may stay in a rebase in progress. Resolve the conflict in a terminal, or run `git rebase --abort`. For the full Git tab workflow, see [Git Panel](/en-US/user-guide/git).

### Per-run attribution

Super Commit adds a `Co-Authored-By` trailer to each generated commit. The **Co-Authored-By** option in the confirmation drawer lets you pick the attribution method for this run only:

| Option | Effect |
| --- | --- |
| **Default** | Uses the default attribution in settings. See the resolution rules below. |
| **Custom** | This run uses the name and email you enter, without changing any configuration. |
| **None** | Commits from this run have no `Co-Authored-By` trailer. |

Editing Co-Authored-By requires the Turbo Engine DLC. If it is not enabled, this option cannot be edited for the current run, and the default options in Git settings cannot be edited either.

### Co-Authored-By trailer

Super Commit appends the currently effective `Co-Authored-By` trailer to each generated commit. Interactive Git commits and the OpenSpec v1 archive prompts reuse the same resolution rules, so your team only needs to maintain one set of conventions.

The resolution priority is fixed as follows:

1. **Project level**: the local Git configuration of the current repository (`git config --local`)
2. **Global level**: the global Git configuration of the current user (`git config --global`)
3. **Built-in default**: `Hagicode <noreply@hagicode.com>`

If a level is missing `name` or `email`, or its email format is invalid, the system falls back to the next level directly, so it never generates a malformed trailer.

The default output format is:

```
Co-Authored-By: Hagicode <noreply@hagicode.com>
```

To override the default attribution for the current repository, run these commands in the repository root:

```bash
git config --local coAuthoredBy.name "Platform Bot"
git config --local coAuthoredBy.email "platform-bot@example.com"
```

To set one default for all repositories, run:

```bash
git config --global coAuthoredBy.name "Hagicode"
git config --global coAuthoredBy.email "noreply@hagicode.com"
```

After the configuration takes effect, the generated trailer becomes:

```text
Co-Authored-By: Platform Bot <platform-bot@example.com>
```

This trailer serves these purposes:
- **Identifies contributors**: it clearly marks that AI took part in the commit
- **Follows conventions**: it matches Git's standard for attributing contributions in multi-person collaboration
- **Version traceability**: it makes it easier to trace which version produced the AI-generated content
- **Copyright notice**: in some open source projects, this trailer helps meet contribution statement requirements

Additional notes:
- If the commit message already contains the same resolved `Co-Authored-By`, the system does not append it again
- If the message already has another collaborator's `Co-Authored-By`, the current AI attribution is still appended
- Teams should agree on repository-level attribution first and treat personal global configuration as a fallback, so the same repository does not end up with conflicting rules

### Signed-off-by trailer

The **Signed-off-by** switch in the confirmation drawer adds a standard Git `Signed-off-by` trailer for this run, with content taken from the selected Git Profile. It is independent of `Co-Authored-By`, and both can appear in the same commit message.

### Run in a Vault

In the detail panel of a [Vault](/en-US/user-guide/vault), a **Super Commit** button is available. Clicking it opens the confirmation drawer. After you confirm, it creates a session for that Vault whose title starts with `ACC ·`, and runs the commit in that session.

### Command line: hagi commit

When you do not want to open the HagiCode interface, or when a script or an agent drives the commits, you can use the `hagi commit` command. It does the same Git work as Super Commit, but it does not create a Super Commit session:

| Command | Purpose |
| --- | --- |
| `hagi commit plan` | Lists uncommitted changes, suggested grouping, recent commit style and branch information. It is read-only: it does not call the backend or modify the repository. |
| `hagi commit apply --commits <file\|->` | Creates commits from a JSON commit plan supplied by the caller: validates the plan, creates a branch if needed, commits group by group as planned, and pushes when needed. Supports `--dry-run` for validation only. |
| `hagi commit auto` | The backend makes one AI call to group the changes and write the commit messages, then runs the same checks and Git operations as `apply`. Requires backend support for the commit plan interface. |

The results of `apply` and `auto` are printed as a Super Commit result block. When the result is `## Commits Incomplete`, the exit code is 30. The `--need-push` and `--pull-rebase` options of `apply`, and `--target-branch-mode` and `--target-branch-name`, correspond to the push, Pull --rebase and target branch options described above, respectively.

## Notes

### Usage limits

Super Commit has the following limits:

1. **Network dependency**: it needs a connection to the AI service, so keep your network connection stable
2. **File size**: for very large files or a large number of changes, processing may take longer
3. **Complex logic**: for extremely complex business logic changes, the AI may not fully understand the context
4. **Git Profile**: at least one valid Git Profile is required before you start, otherwise the confirm button is unavailable
5. **Repository state**: Super Commit processes the uncommitted changes in the selected repository, including staged and unstaged files. The AI decides the grouping. Files that the AI does not put into any group are not committed and stay in the working tree. When an agent commits through `hagi commit apply`, the result shows `## Commits Incomplete` and ends with exit code 30. Add `--allow-partial` only when you have confirmed those files should not be committed. Once added, they are only listed in the result and no longer count as incomplete
6. **Sensitive content check**: Super Commit tells the agent to commit through `hagi commit`, and that path checks the content to be committed. By default, a private key, a token in a known format or a `.env` file with values blocks the commit, and a value that looks like a secret assignment only produces a warning. To let one through after you have confirmed it is safe, use `hagi commit apply --allow <id>`, where the id has the form `<rule>:<path>`, and copy it from the `findings` in `hagi commit plan --json`. `--allow` lets through only that one finding. If the id matches none of the findings in the plan, the command reports an error. A repository can also change or switch off rules in `.hagicode/git.yaml`. The checks do not recognise every credential, and they do not apply if the agent ignores the instruction and runs Git commands itself. Check the changes yourself before you push.

### When not to use it

Consider committing manually instead of using the AI feature in these cases:

1. **Sensitive changes**: critical changes involving security, privacy or compliance
2. **Detailed explanation needed**: commits that need a detailed message or that link to several issues
3. **Urgent fixes**: a bug that needs a quick fix, and you do not want to wait for the AI
4. **Code review**: your team's code review process may require a specific commit message format
5. **Rollback risk**: if you do not want the AI to commit automatically, and you need to keep uncommitted changes for rollback

### Best practices

To get the best results from Super Commit, follow these practices:

1. **Keep changes focused**: keep each commit's changes related, and avoid mixing unrelated edits
2. **Write clear code comments**: add comments to key code to help the AI understand your intent
3. **Name files sensibly**: use clear file naming conventions so the AI can tell what each file is for
4. **Review regularly**: check the AI-generated commit messages and adjust them when needed
5. **Combine with manual commits**: for important milestone commits, consider writing the message by hand

### More tips for good results

- **Commit in small batches**: use the AI feature when the amount of change is moderate, and split large changes into several runs
- **Commit promptly**: commit once a feature unit is done, so changes do not pile up
- **Use descriptive variable names**: clear variable and function names help the AI understand the code's intent
- **Add necessary comments**: for complex business logic, comments help the AI understand it better

## FAQ

### FAQ

**Q: Will Super Commit change my code?**

A: No. It does not change file contents. It reads the changes, generates the commit message and creates the commit. If you have enabled push, it also pushes to the remote.

**Q: Can I edit the generated commit message?**

A: Yes. After the AI creates a commit, you can use `git commit --amend` or `git rebase` to change the commit message.

**Q: Do I need to pay to use Super Commit?**

A: Editing Co-Authored-By requires the Turbo Engine DLC, both for a single run and for the default options in Git settings. For the other options, follow the prompts in the interface.

**Q: What do I need to prepare for the first use?**

A: Make sure the project is added to HagiCode, create at least one Git Profile in [Git settings](/en-US/user-guide/settings#git), and make sure the repository has uncommitted changes.

**Q: How long does it take to process a large number of changes?**

A: Processing time depends on the number of changes and network conditions. Typical changes finish in a few seconds to a few dozen seconds.

**Q: What if the AI-generated commit message is inaccurate?**

A: You can edit the commit message by hand, or improve the code's naming and comments before the next use to help the AI understand it better.

**Q: Can I use Super Commit to commit staged files?**

A: Yes. The AI analyzes both staged and unstaged changes. We suggest staging the related files before you commit to get more accurate grouping.

### Troubleshooting

**Problem: nothing happens after clicking the button**

- The **Super Commit** button is disabled and shows *Super Commit needs uncommitted changes in this repository.*: the selected repository has no uncommitted changes, so Super Commit does not start.
- The message *the repository status could not be read* appears: check that the repository path exists and that it is a valid Git repository.
- The confirm button in the drawer is unavailable: create or fix a Git Profile in [Git settings](/en-US/user-guide/settings#git).

**Problem: processing takes too long**

- Check the number and size of the changed files
- Make sure the network connection is stable
- The task runs in the background, so you can close the drawer and keep working. When there are many changes, consider committing in batches

**Problem: you are prompted to create a Git Profile**

- Create at least one Git Profile in [Git settings](/en-US/user-guide/settings#git), and make sure it is not in the *Needs attention* state.

**Problem: no Co-Authored-By trailer after committing**

- Use `git log --format=full` to see the full commit message
- Confirm the commit was generated by the AI feature
- Commits you edited by hand do not include this trailer
- If the project-level configuration is invalid, the system automatically falls back to the global configuration or the default attribution
