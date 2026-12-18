# 03 繳交資料夾

繳交方式：上傳到老師提供的個人空間，資料夾名稱 `project`，首頁 `index.html`，網址形如 `/~student/project/`。GitHub repo 只作備份，不使用 GitHub Pages。

## 工作
1. 寫 `scripts/build-submission.py`，產生 `dist/project/`，只放網站執行需要的檔案；`dist/` 不進 git
2. 打包前先跑工作簿輸出與資料驗證，有錯就停止
3. 檢查 `dist/project/`：沒有絕對路徑、檔名大小寫和引用完全一致、沒有連到未包含的檔案
4. 用本機伺服器模擬 `/~student/project/`，實測六頁、酒款直達網址、收藏重新整理和篩選抽屜
5. 列出檔案數和總大小

推送到 GitHub 前先取得使用者同意。

## 驗收
- `python scripts/build-submission.py` 結束碼為 0
- 在 `/~student/project/` 下每一頁、CSS、JS、JSON、圖片都能載入，沒有 404 或主控台錯誤
- 直接開啟 `cocktail.html?id=negroni` 正常
- 收藏後重新整理仍在
- 390px 篩選抽屜可開啟、套用、關閉
