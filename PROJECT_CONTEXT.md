# 網站脈絡

內惟國小數位教學工具提供公開、非商業的數位教學與 AI 科普資源。各工具最初分開製作，後來整合至 ChatGPT Sites。目前四個入口共用同一份網站原始碼，透過 GitHub Pages 發布。

## 整體架構與導覽

React 由 [src/main.jsx](src/main.jsx) 啟動。[src/App.jsx](src/App.jsx) 管理首頁、四個工具入口、子項目及返回行為。精細指標裝置可用滑鼠預覽，觸控以點選進入。研習大綱以雜湊支援直連，其餘入口由首頁切換。首頁教室動畫以 iframe 載入 [public/classroom-animation](public/classroom-animation)。各工具自行管理操作狀態，共用 [src/styles.css](src/styles.css) 的版面、控制列及焦點樣式。各工具的樣式再依可用寬高、容器大小、指標能力和減少動態效果偏好調整。

## 數學教學工具

目前可操作「面積 → 長方形」。教師可調整長寬、沿格線或自行畫線切割、拖曳拼接、縮放與還原，觀察圖塊面積守恆。[MathVisualization.jsx](src/math/MathVisualization.jsx) 管理 SVG 工作區與操作，[geometry.js](src/math/geometry.js) 與 [workspace.js](src/math/workspace.js) 處理圖形及視窗座標。其他概念與面積模板目前僅展示入口。

## 國語筆順練習

[HanziPractice.jsx](src/hanzi/HanziPractice.jsx) 管理輸入、字序、換字及完成畫面。[WritingBoard.jsx](src/hanzi/WritingBoard.jsx) 使用 Hanzi Writer 比對筆畫，[HanziGlyph.jsx](src/hanzi/HanziGlyph.jsx) 顯示字形。[hanziData.js](src/hanzi/hanziData.js) 依 Unicode 碼位載入並快取 [正式字形資料](public/hanzi-data/moe) 的 6,063 份 JSON。輸入可包含多個漢字，空白會忽略，非漢字與資料集未收錄的字無法練習。

資料來自中華民國教育部《國字標準字體筆順學習網》，適用 CC BY-NC-ND 3.0 臺灣。來源、技術格式轉換與授權條件見 [筆順資料文件](docs/hanzi-moe-corpus.md)，隨站保留[授權聲明](public/hanzi-data/moe/NOTICE.txt)。

## AI 二三事

第一彈有 8 篇科普漫畫。[batches.js](src/ai-stories/batches.js) 註冊有內容的批次，[first-batch.json](src/ai-stories/first-batch.json) 保存標題、兩段說明、圖片路徑、尺寸及替代文字，正式圖檔位於 [public/ai-stories](public/ai-stories)。新增批次時，以相同欄位提供資料及圖片，並給批次唯一識別碼。閱讀器依該批篇數產生導覽。

[AiStories.jsx](src/ai-stories/AiStories.jsx) 以原比例顯示單篇漫畫。左右箭頭、篇數和定位點同步，首尾不循環，空間不足時以篇章選單代替定位點。桌面可用指標與鍵盤，觸控可橫滑翻頁，按住說明入口閱讀，放開或取消便關閉。說明浮在畫面上並逐字呈現，減少動態效果模式直接顯示全文。直向觸控裝置會顯示橫向建議，方向鎖定能否成功由瀏覽器決定。

## 研習資訊

[Workshop.jsx](src/workshop/Workshop.jsx) 提供 2026 年 12 月 2 日 Codex 研習大綱、授課段落和參考範例區。34 張教學圖卡位於 [public/workshop/images](public/workshop/images)，其中「01 帳號登入」包含 M365／Copilot 登入、Google 帳號登入 ChatGPT、平台及帳號辨識三張圖卡。「03 個人化自訂指令」另有 ChatGPT／Copilot 設定圖卡；「07 下載與登入」依序提供官方下載、安裝與登入、介面導覽、模式辨識、開啟資料夾及權限與安全六張圖卡。介面導覽、模式辨識及開啟資料夾採用已確認的精簡版。桌面懸停使用 WebP 預覽，點選開啟 PNG 大圖。[workshop.css](src/workshop/workshop.css) 定義 A4 列印樣式，可用瀏覽器列印或另存 PDF。目前參考範例區尚無確認可公開的項目。

「03 個人化自訂指令」維持簡潔大綱，依序為個人化設定、下載指令檔案、指令說明、ChatGPT 設定及 Copilot 設定；不恢復「如何設定」。「指令說明」沿用圖卡放大機制；「下載指令檔案」開啟可直接存取與重新整理的 `#workshop-instructions` 獨立頁面，提供全文閱讀、複製、TXT 下載及返回研習大綱。[CustomInstructions.jsx](src/workshop/CustomInstructions.jsx) 仍以 [general-custom-instructions.txt](public/workshop/files/general-custom-instructions.txt) 作為單一來源，原文與圖卡均未變更。[.gitattributes](.gitattributes) 保留此 TXT 的原始位元組與換行。

2026 年 12 月 1 日，「08 Agent 與額度」第四項改為可點選的「AGENTS.md 設定」，原有項目順序不變。英文原文獨立頁為 `#workshop-agents`，中文參考頁為 `#workshop-agents-cn`；兩頁共用既有指令頁元件、版面與複製／下載／返回功能，可切換語言及直接存取。內容分別來自使用者提供的 [AGENTS.md](public/workshop/files/AGENTS.md) 與 [AGENTS_CN.md](public/workshop/files/AGENTS_CN.md)，保留原始檔名、Markdown 與位元組，不將附件當成本專案的工作指令。兩個公開檔案以 `.gitattributes` 的 `-text` 保留換行，與專案根目錄的工作規則檔用途不同。中文檔僅供對照參考，頁面提醒實際使用時下載英文原文並保留 `AGENTS.md` 檔名。

2026 年 12 月 2 日，以使用者再次提供的最新兩份附件取代前版。閱讀與下載使用檔案 SHA256 前八碼作為網址版本參數，更新附件時應一併更新 `Workshop.jsx` 對應的版本參數；下載檔名仍維持 `AGENTS.md` 與 `AGENTS_CN.md`。本次明確不執行關機，取代前一工作階段的關機要求。

研習日最後指定改版僅交換 03 的「下載指令檔案」與「指令說明」順序，並新增圖卡 31–34：08 的本機檔案操作、任務自主執行、額度檢視，以及 09 的專案設定。後三張使用教師提供的實際權限、用量、建立專案截圖；用量數字明確標為當時範例，權限卡區分自動核准與完整存取範圍。四張均為 3200×1800 PNG，配對 640×360 WebP，沿用既有預覽與放大檢視，不變動其他圖卡或指令原文。

本機檔案操作圖卡依使用者追加修正版，以教師、擬人化 Codex 助手及同一台電腦中的資料夾與倒數計時器成果呈現，強調「這台電腦／本地端資料夾」，不出現雲端、第二台電腦或伺服器。中央插圖以內建 imagegen 生成，文字使用既有原生排版流程，網站仍沿用 `31-local-file-operations` 檔名。
