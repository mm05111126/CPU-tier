# CPU 天梯

桌上型與筆電處理器的互動式效能天梯圖，純 HTML／CSS／JS，可直接放在 GitHub Pages。

| 檔案 | 用途 |
|---|---|
| `index.html` | 頁面 |
| `assets/data.js` | 桌上型 CPU 資料（分數、規格、價格與來源說明） |
| `assets/laptop.js` | 筆電 CPU 資料（Geekbench 6 原始分數與規格） |
| `assets/app.js` | 天梯圖、排行榜、篩選、比較 |
| `assets/comments.js` | 討論區（Giscus），設定好後把 ID 填在最上面 |
| `assets/style.css` | 外觀，改顏色改最上面的變數 |

## 更新資料
- 桌上型：見 `assets/data.js` 開頭的說明（TechPowerUp 評測換算、原價屋價格）。
- 筆電：見 `assets/laptop.js` 開頭的說明（Notebookcheck Geekbench 6）。
- 改完記得更新 `data.js` 裡的 `DATA_UPDATED`。
