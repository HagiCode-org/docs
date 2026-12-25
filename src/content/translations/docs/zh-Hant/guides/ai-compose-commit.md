---
title: Super Commit 使用指南
description: 了解 Super Commit 的適用情境、觸發方式、確認流程與使用限制，提升 Git 提交訊息的一致性與品質。
---

## 概述

### 什麼是 Super Commit

Super Commit 會讀取目前的程式碼變更，並依 Conventional Commits 產生提交訊息。目標很直接：減少撰寫提交的時間，同時讓歷史紀錄更清楚。

這些情境可優先使用它：
- 大量程式碼變更需要快速提交
- 希望維持提交訊息的規範格式
- 需要處理多個相關檔案的組合提交
- 使用 monospecs 管理的多儲存庫專案

### 與傳統手動提交的比較

| 特性 | 傳統手動提交 | Super Commit |
|------|-------------|-------------------|
| **提交品質** | 依賴個人經驗和習慣，品質參差不齊 | 基於最佳實踐自動產生，品質穩定 |
| **提交速度** | 需要仔細思考和組織語言 | 一鍵觸發，AI 自動分析產生 |
| **一致性** | 容易出現風格不一致的問題 | 遵循統一格式，保持風格一致 |
| **多儲存庫處理** | 需要分別提交到各儲存庫 | 自動識別並提交到正確的儲存庫 |
| **提交分組** | 手動決定哪些變更放在一起 | AI 智慧分析，合理分組提交 |

### 主要優勢

- **節省時間**：無需手動撰寫提交訊息，一鍵即可完成提交
- **提高品質**：基於程式碼變更的上下文智慧產生，更準確反映變更內容
- **統一風格**：自動遵循 Conventional Commits 規範，保持提交歷史整潔
- **智慧分組**：AI 能夠識別相關變更，將其組織成合理的多個提交
- **多儲存庫支援**：在 monospecs 管理的專案中，自動將變更提交到正確的子儲存庫
- **可追溯性**：自動附加目前生效的 Co-Authored-By 標籤，並支援依專案層級、全域層級設定自訂名稱與電子郵件

## 快速開始

### 觸發功能

在 HagiCode 的 Git 分頁中，找到「超級提交」（Super Commit）按鈕並點擊。

![Super Commit 按鈕](../../img/screenshots/product/git-super-commit/original.avif)

這個按鈕位於 Git 操作區域的顯眼位置，通常在一般提交操作旁邊。

**重要提示**：Super Commit 面向所選儲存庫中未提交的變更（已暫存和未暫存的檔案都包括在內），並會真正建立提交。如需復原，請自行使用 Git 處理。

Super Commit 作用於 Git 分頁中目前聚焦的儲存庫。

### 啟動前確認

點擊按鈕後不會立即執行，而是先開啟「Super Commit 確認」抽屜，彙總有變更的儲存庫數量，並讓你確認本次執行的選項。如果所選儲存庫沒有未提交的變更，**Super Commit** 按鈕會被停用，並顯示原因「Super Commit 需要此儲存庫存在未提交的變更。」。

![Super Commit 確認抽屜](../../img/screenshots/guides/super-commit-confirmation/original.avif)

抽屜中包含以下選項：
- **Git Profile**（Git 作者資料）：必選。選擇一個有效的已儲存 Git 身分，它會被寫入 AI 的 prompt，作為本次提交的作者。沒有有效資料時，需要先到 [Git 設定](/zh-Hant/user-guide/settings#git) 中建立。
- **Target branch strategy**（目標分支策略）：繼續使用目前分支，或基於目前分支建立新分支。新分支可以使用你輸入的名稱（名稱已存在時，確認按鈕不可用，並提示「分支名已存在，請更換名稱」），也可以由 AI 根據變更產生 kebab-case 名稱。
- **Push to remote after commit**（提交後推送到遠端）：可選。目前分支會做快進安全檢查。新分支會嘗試首次發布並設定上游分支。
- **Git Pull --rebase Before Push**（推送前先 pull --rebase）：需要先開啟推送。它只對「保持目前分支」生效，選擇新建分支時不會執行。
- **Signed-off-by**（僅本次執行）：開啟後，本次執行會依所選 Git Profile 產生 Git 標準的 Signed-off-by 尾註。預設值可在 Git 設定中調整，這裡的開關只影響本次執行。
- **Co-Authored-By**：本次執行的署名方式，見下文[單次執行的署名](#單次執行的署名)。
- **Execution Assignee**（執行 Agent）：可以為本次執行指定 Agent。不指定時，使用 Super Commit 目前的備用執行器。
- **Confirm and Start Processing**（確認並開始處理）：確認後任務在背景繼續，可以關閉抽屜繼續工作。

建議首次使用時先確認儲存庫範圍、目標分支和推送選項，再開始處理。

### 查看結果

確認後，任務在背景執行。Git 分頁頂部的執行條會顯示檢查儲存庫和啟動任務的進度。任務結束後，提交已經建立，可以按下面的方法查看結果。

**注意**：Super Commit 會自動執行 Git 提交命令，無需你再手動執行任何 `git commit` 操作。如果需要查看提交結果，可以：

1. 在 Git 分頁查看產生的提交歷史
2. 在終端機使用 `git log` 命令查看詳細提交訊息
3. 使用 `git show <commit-hash>` 查看單一提交的完整內容

## 功能詳解

### AI 分析邏輯

Super Commit 透過以下步驟分析你的程式碼變更：

1. **讀取工作區變更**：系統收集所有已修改、新增和刪除的檔案
2. **分析檔案內容**：AI 深入理解每個檔案的變更內容
3. **識別變更關聯性**：根據變更內容和檔案路徑，識別哪些變更應該組合在一起
4. **產生提交結構**：將變更分組為多個邏輯提交，每個提交代表一個獨立的功能或修復
5. **撰寫提交訊息**：為每個提交產生符合 Conventional Commits 規範的描述性資訊

### 提交訊息格式

AI 產生的提交訊息遵循 Conventional Commits 規範，格式如下：

```
<type>(<scope>): <subject>

<body>

<footer>
```

- **type**：提交類型（如 feat、fix、docs、style、refactor、test、chore）
- **scope**：影響範圍（可選）
- **subject**：簡短的變更描述
- **body**：詳細的變更說明（可選）
- **footer**：破壞性變更說明或關聯 issues（可選）

範例：
```
feat(auth): add user login functionality

Implemented OAuth2 authentication with Google and GitHub providers.
The login component now supports:
- Google OAuth integration
- GitHub OAuth integration
- Session management with JWT tokens

Co-Authored-By: Hagicode <noreply@hagicode.com>
```

### 子儲存庫支援

在使用 monospecs 管理的專案中，Super Commit 能夠：

1. **讀取 .hagicode/monospecs.yaml**：自動識別專案中的所有子儲存庫設定
2. **比對檔案路徑**：將每個變更檔案比對到對應的子儲存庫
3. **智慧分組**：根據子儲存庫將變更分組，確保每個提交只包含單一儲存庫的變更
4. **分別提交**：在每個子儲存庫中建立獨立的提交，保持儲存庫歷史的獨立性

每個子儲存庫由一個獨立的會話處理，會話標題以 `ACC ·` 開頭。同一個儲存庫裡，AI 仍可能分成多個提交。

例如，你的修改涉及 `repos/frontend` 和 `repos/backend` 兩個子儲存庫，AI 會：

- 分析前端的變更，產生一個提交並提交到 `repos/frontend`
- 分析後端的變更，產生一個提交並提交到 `repos/backend`
- 確保兩個儲存庫的提交訊息都準確反映各自的變更內容

### 推送與 Pull --rebase

確認抽屜中的 **Push to remote after commit** 決定提交完成後是否推送：

- **目前分支**：推送前做快進（fast-forward）安全檢查。如果遠端分支已經領先，快進檢查會失敗，推送不會執行。
- **新建的分支**：嘗試首次發布，並設定上游分支。
- **Git Pull --rebase Before Push**：推送前先把目前分支 rebase 到上游分支。它需要先開啟推送，並且只對「保持目前分支」生效。

這幾個開關在 Git 設定裡的初始值是：提交後推送預設關閉，推送前 `pull --rebase` 預設開啟，但只在推送開啟時生效。所以預設情況下，超級提交只建立本地提交，不推送。

Git 分頁的 **Push**、**Pull** 和 **Rebase Upstream** 按鈕也能單獨執行這些操作。Rebase 前工作區必須是乾淨的。在 **Rebase Upstream** 中如果出現衝突，HagiCode 會中止 rebase 並復原儲存庫。**Super Commit** 中的 Pull --rebase 不同：rebase 失敗時本次不推送，結果中會註明推送已跳過，並附上 Git 的失敗資訊。**Super Commit** 不會自動中止 rebase，儲存庫可能停留在 rebase 進行中的狀態。需要你在終端機中解決衝突，或執行 `git rebase --abort`。Git 面板的完整操作見 [Git 面板](/zh-Hant/user-guide/git)。

### 單次執行的署名

Super Commit 為每個產生的提交附加一個 `Co-Authored-By` 標籤。確認抽屜中的 **Co-Authored-By** 選項可以為本次執行暫時選擇方式：

| 方式 | 效果 |
| --- | --- |
| **Default**（預設） | 使用設定中的預設署名，見下文的解析規則。 |
| **Custom**（自訂） | 本次執行使用你填寫的名稱和電子郵件，不改動任何設定。 |
| **None**（無） | 本次執行的提交不帶 `Co-Authored-By` 標籤。 |

編輯 Co-Authored-By 需要啟用 Turbo Engine DLC。未啟用時，單次執行中的這個選項不可編輯，Git 設定裡的預設選項也一樣。

### Co-Authored-By 標籤

Super Commit 會為每個產生的提交附加目前生效的 `Co-Authored-By` 標籤。互動式 Git 提交和 OpenSpec v1 歸檔 prompt 也會重用同一套解析規則，因此團隊只需要維護一套設定慣例。

解析優先順序固定如下：

1. **專案層級設定**：目前儲存庫的本機 Git 設定（`git config --local`）
2. **全域層級設定**：目前使用者的全域 Git 設定（`git config --global`）
3. **內建預設值**：`Hagicode <noreply@hagicode.com>`

如果某一層缺少 `name`、缺少 `email`，或電子郵件格式無效，系統會直接回退到下一層，不會產生格式錯誤的 trailer。

預設輸出格式如下：

```
Co-Authored-By: Hagicode <noreply@hagicode.com>
```

如果你希望針對目前儲存庫覆蓋預設署名，可以在儲存庫根目錄執行：

```bash
git config --local coAuthoredBy.name "Platform Bot"
git config --local coAuthoredBy.email "platform-bot@example.com"
```

如果你想為所有儲存庫設定統一預設值，可以執行：

```bash
git config --global coAuthoredBy.name "Hagicode"
git config --global coAuthoredBy.email "noreply@hagicode.com"
```

設定生效後，產生的 trailer 會變成：

```text
Co-Authored-By: Platform Bot <platform-bot@example.com>
```

這個標籤的作用包括：
- **明確貢獻者**：清楚標註 AI 參與了此次提交
- **遵循規範**：符合 Git 對多人協作的貢獻標註標準
- **版本追溯**：便於追蹤 AI 產生的內容版本
- **版權說明**：在某些開源專案中，此標籤有助於滿足貢獻聲明要求

補充說明：
- 如果提交訊息中已經包含目前解析後的同一條 `Co-Authored-By`，系統不會重複附加
- 如果訊息中已經有其他協作者的 `Co-Authored-By`，目前 AI 署名仍會繼續附加
- 建議團隊先約定儲存庫層級署名，再把個人全域設定當成回退值，避免同一儲存庫同時維護衝突規則

### Signed-off-by 尾註

確認抽屜中的 **Signed-off-by** 開關會為本次執行附加 Git 標準的 `Signed-off-by` 尾註，內容來自所選 Git Profile。它與 `Co-Authored-By` 相互獨立，兩者可以同時出現在同一條提交訊息中。

### 在 Vault 中執行

在 [Vault](/zh-Hant/user-guide/vault) 的詳情面板中，有一個 **Super Commit** 按鈕。點擊後會先開啟確認抽屜，確認後為該 Vault 建立一個標題以 `ACC ·` 開頭的會話，並在其中執行提交。

### 命令列：hagi commit

不想開啟 HagiCode 介面，或者由腳本與 Agent 驅動提交時，可以使用 `hagi commit` 命令。它完成的是與 Super Commit 相同的 Git 工作，但不建立 Super Commit 會話：

| 命令 | 作用 |
| --- | --- |
| `hagi commit plan` | 唯讀。列出未提交的變更、建議的分組、最近的提交風格以及分支資訊。不呼叫後端，也不修改儲存庫。 |
| `hagi commit apply --commits <file\|->` | 依呼叫方給出的 JSON 提交計畫建立提交：驗證計畫、必要時建立分支、依計畫逐組提交，並在需要時推送。支援 `--dry-run` 只做驗證。 |
| `hagi commit auto` | 由後端的一次 AI 呼叫完成分組與提交訊息的撰寫，然後執行與 `apply` 相同的檢查和 Git 操作。需要後端支援提交計畫介面。 |

`apply` 與 `auto` 的結果以 Super Commit 結果區塊的形式輸出。結果為 `## Commits Incomplete`（提交不完整）時，結束碼為 30。`apply` 的 `--need-push` 和 `--pull-rebase`，以及 `--target-branch-mode` 與 `--target-branch-name`，分別對應上文的推送、Pull --rebase 和目標分支選項。

## 注意事項

### 使用限制

Super Commit 功能存在以下限制：

1. **網路依賴**：需要連線到 AI 服務才能使用，確保網路連線穩定
2. **檔案大小**：對於特別大的檔案或大量變更，處理時間可能較長
3. **複雜邏輯**：對於極度複雜的業務邏輯變更，AI 可能無法完全理解上下文
4. **Git Profile**：開始前需要至少一個有效的 Git Profile，否則確認按鈕不可用
5. **儲存庫狀態**：Super Commit 處理所選儲存庫中未提交的變更，包括已暫存和未暫存的檔案。分組由 AI 決定。AI 沒有放進任何一組的檔案不會被提交，會留在工作區；Agent 透過 `hagi commit apply` 提交時，執行結果會顯示 `## Commits Incomplete` 並以退出碼 30 結束。確認這些檔案本來就不該提交時，才加 `--allow-partial`。加了之後它們只會列在結果裡，不再算作未完成
6. **敏感內容檢查**：Super Commit 要求 Agent 透過 `hagi commit` 提交，這條路徑會檢查待提交的內容。私鑰、已知格式的權杖，以及帶有值的 `.env` 檔案，預設會阻止提交。疑似密鑰的賦值只會給出警告。確認無誤要放行時，用 `hagi commit apply --allow <id>` 單獨指定，id 形如 `<規則>:<路徑>`，從 `hagi commit plan --json` 的 `findings` 中複製。`--allow` 只放行這一條發現，id 與計劃中的任何發現都對不上時命令會報錯；儲存庫也可以在 `.hagicode/git.yaml` 裡調整或關閉規則。這些檢查無法識別所有憑證。如果 Agent 不遵守要求、直接執行 Git 命令，檢查也不會生效。推送前仍要自己看一遍。

### 不適用的情境

以下情況建議手動提交而非使用 AI 功能：

1. **敏感變更**：涉及安全、隱私或合規性的關鍵變更
2. **需要詳細說明**：需要特別詳細的提交說明或關聯多個 issues
3. **緊急修復**：需要快速修復 bug，不想等待 AI 處理
4. **程式碼審查**：在團隊程式碼審查流程中，可能需要特定的提交訊息格式
5. **回滾風險**：如果不希望 AI 自動提交，需要保留未提交的變更用於回滾

### 最佳實踐

為了獲得最佳的 Super Commit 效果，建議遵循以下實踐：

1. **保持變更專注**：每次提交盡量保持變更的相關性，避免混雜不相關的修改
2. **清晰的程式碼註解**：在關鍵程式碼中加入註解，幫助 AI 理解你的意圖
3. **合理的檔案命名**：使用清晰的檔案命名慣例，便於 AI 識別檔案用途
4. **定期審查**：定期檢查 AI 產生的提交訊息，必要時進行微調
5. **結合手動提交**：對於重要的里程碑提交，可以考慮手動撰寫提交訊息

### 獲得最佳效果的建議

- **小批量提交**：建議在變更量適中時使用 AI 功能，大批量變更可以分多次處理
- **及時提交**：在完成一個功能單元後及時提交，避免變更堆積
- **使用描述性變數名稱**：清晰的變數和函式名稱有助於 AI 理解程式碼意圖
- **加入必要的註解**：對於複雜的業務邏輯，加入註解可以幫助 AI 更好地理解

## 常見問題

### FAQ

**Q：Super Commit 會修改我的程式碼嗎？**

A：不會修改檔案內容。它讀取變更、產生提交訊息並建立提交。若勾選了推送，還會推送到遠端。

**Q：產生的提交訊息可以修改嗎？**

A：可以。AI 產生提交後，你可以使用 `git commit --amend` 或 `git rebase` 來修改提交訊息。

**Q：使用 Super Commit 需要付費嗎？**

A：修改 Co-Authored-By 需要啟用 Turbo Engine DLC，包括單次執行中的選項和 Git 設定裡的預設選項。其他選項以介面中的提示為準。

**Q：首次使用需要準備什麼？**

A：確保已將專案加入 HagiCode，在 [Git 設定](/zh-Hant/user-guide/settings#git) 中建立至少一個 Git Profile，並且儲存庫中有未提交的變更。

**Q：處理大量變更需要多久？**

A：處理時間取決於變更數量和網路狀況。一般情況下的變更可以在幾秒到幾十秒內完成。

**Q：如果 AI 產生的提交訊息不準確怎麼辦？**

A：你可以手動修改提交訊息，或在下次使用前嘗試優化程式碼的命名和註解，幫助 AI 更好地理解。

**Q：可以使用 Super Commit 提交已暫存的檔案嗎？**

A：可以。AI 會同時分析已暫存和未暫存的變更，建議在提交前先暫存相關檔案以獲得更準確的分組結果。

### 疑難排解

**問題：點擊按鈕後沒有反應**

- **Super Commit** 按鈕不可用，並顯示「Super Commit 需要此儲存庫存在未提交的變更。」：所選儲存庫沒有未提交的變更，Super Commit 不會啟動。
- 提示 *the repository status could not be read*（無法讀取儲存庫狀態）：檢查儲存庫路徑是否存在，並確認它是有效的 Git 儲存庫。
- 確認抽屜的確認按鈕不可用：在 [Git 設定](/zh-Hant/user-guide/settings#git) 中建立或修復 Git Profile。

**問題：處理時間過長**

- 檢查變更檔案的數量和大小
- 確認網路連線穩定
- 任務在背景執行，可以關閉抽屜繼續工作。變更很多時，建議分批次提交

**問題：提示需要建立 Git Profile**

- 在 [Git 設定](/zh-Hant/user-guide/settings#git) 中建立至少一個 Git Profile，並確認它不處於 *Needs attention*（需要處理）狀態。

**問題：提交後看不到 Co-Authored-By 標籤**

- 使用 `git log --format=full` 查看完整提交訊息
- 確認提交是由 AI 功能產生的
- 手動修改的提交不會包含此標籤
- 如果專案層級設定無效，系統會自動回退到全域設定或預設署名
