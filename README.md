# open-slide — 藝術與美感 期末成果報告

把 `../簡報.md`（Marp 格式）改寫成 [open-slide](https://open-slide.dev) 的 React 簡報。
每一頁都是 `slides/class-report/index.tsx` 裡的一個 React 元件，畫布固定 1920×1080。

## 快速開始

```sh
cd open-slide
npm install      # 第一次才需要
npm run dev      # http://localhost:5173
```

在首頁點 **class-report** 就會進到這份簡報。

## 操作

| 按鍵 | 功能 |
| --- | --- |
| `→` `←` / `PageUp` `PageDown` | 換頁 |
| `F` | 全螢幕播放；播放中 `Space` / `→` 下一頁、`←` 上一頁、`Esc` 離開 |
| 左側縮圖列 | 直接跳頁 |
| `A` | 開啟 agent 面板（有裝 Claude Code / Codex CLI 時） |
| `C` | 留言模式，對頁面元素下註解 |

輸出靜態檔：`npm run build`（產物在 `dist/`，可直接丟 Vercel / Netlify / Cloudflare Pages）。

## 檔案結構

```
open-slide/
├── slides/class-report/index.tsx   # 整份簡報（58 頁，全部頁面元件都在這裡）
├── slides/class-report/assets/     # 這份簡報用到的圖片（原檔名改成 ASCII）
├── open-slide.config.ts            # 可設 port / slidesDir
├── package.json
└── dist/                           # npm run build 產物（已 gitignore）
```

## 內容對應

`簡報.md` 的 58 頁一頁對一頁搬過來，沒有合併或刪減：

| 原稿 | 這個版本 |
| --- | --- |
| `# 藝術與美感` 封面頁（`_class: cover`） | `P01Cover`，沿用原稿的 #7b3f2e 底色 |
| 各組員分隔頁（`_class: divider`） | `P03Divider`、`P11Divider`… 米色底＋大字姓名 |
| `### 03 拍賣模擬` 等內容頁 | `Frame`（頁首、色塊標題、頁碼）＋圖文或純文字版面 |
| 只有標題、還沒有內容的頁 | 保留空白，右下角加大字淡色頁碼當裝飾 |
| 原稿 `style:` 區塊的配色／字體 | `design` 常數（`var(--osd-*)`）＋ `ink` 延伸色 |

圖片是原本 `簡報.md` 引用的 21 張圖，複製到 `slides/class-report/assets/` 並改成英文檔名
（例如 `xiao-polo-tang.png`），在 `index.tsx` 開頭用 `import` 載入。

## 修改方式

- 改文字／換圖：直接編輯 `slides/class-report/index.tsx` 對應頁面的元件，存檔即熱更新。
- 調色：改 `export const design` 的 `palette`，或 `ink` 裡的延伸色。
- 字太小／太大：每頁的 `fontSize` 是依內容量估出來的固定值，直接改該頁的數字即可。
- 新增頁面：在 `index.tsx` 加一個 `const Pxx: Page = () => (...)`，並放進檔尾的 `export default [...]` 陣列。
- 想留講稿：在 `index.tsx` 加 `export const notes: (string | undefined)[]`，索引對齊頁面陣列，講者模式會顯示。

## 與原本 Marp 版的差異

- 版面是 1920×1080（原 Marp 是 1280×720），所以字級、間距放大約 1.5 倍。
- 原稿用 `<!-- _header: ... -->` 換頁首；這裡內容頁固定顯示「藝術與美感 期末成果報告」，分隔頁顯示組員的班級學號。
- 圖文並排改成固定兩欄（圖 600px、文 1016px），不再用 CSS float 環繞。
- 頁碼由 `useSlidePageNumber()` 提供，不是寫死的。
