# 蓁人咖啡館 ZHEN REN COFFEE

以「自然、品質、手作」為核心的繁體中文咖啡館形象網站。網站以原生 HTML、CSS 與 JavaScript 製作，不需要安裝前端套件。

## 網站頁面

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 品牌首頁與今日推薦 |
| `about.html` | 品牌故事、理念與製作精神 |
| `coffee.html` | 咖啡商品目錄、分類篩選與詳情 |
| `dessert.html` | 甜點輕食目錄、分類篩選與詳情 |
| `brewing.html` | 互動式手沖步驟與沖煮知識 |
| `flavor.html` | 咖啡風味探索、偏好結果與雷達圖 |
| `budget.html` | 前端預算試算、商品搭配與建議組合 |
| `contact.html` | 聯絡資訊佔位、展示表單與常見問題 |

## 專案結構

```text
index.html
about.html
coffee.html
dessert.html
brewing.html
flavor.html
budget.html
contact.html
style.css
script.js
images/
  hero/hero.jpg
  about/interior.jpg
  brand/story.jpg
  coffee/*.jpg
  dessert/*.svg
```

`style.css` 集中管理品牌色彩、共用元件、各頁面樣式、響應式斷點與減少動態效果。`script.js` 管理導覽、商品詳情與篩選、沖煮步驟、風味探索、預算配對、聯絡表單、圖片替代顯示及 Footer 年份。

## 本機預覽

可直接以瀏覽器開啟 `index.html`，也可以使用 Visual Studio Code 的 Live Server。若已安裝 Python，可在專案資料夾執行：

```powershell
py -m http.server 8000
```

接著開啟 `http://localhost:8000/`。網站沒有外部套件依賴。

## 替換圖片

保留原檔名及相對路徑，直接替換 `images/` 中對應素材即可。咖啡商品圖片位於 `images/coffee/`，甜點插畫位於 `images/dessert/`；經典巴斯克乳酪蛋糕、伯爵茶戚風蛋糕、焦糖布丁、手作檸檬塔、肉桂捲、手作可麗露與香草雞肉可頌分別使用 `images/baskcake.jfif`、`images/Chiffon Cake.jfif`、`images/cake.jfif`、`images/lemoncake.jfif`、`images/swedish-cinnamon-roll-01.jpg`、`images/colilocake.jfif`、`images/chickcaso._Toa___`。首頁與品牌故事主視覺素材分別位於 `images/hero/`、`images/about/` 和 `images/brand/`。替換成不同主題的圖片時，也請更新相關 HTML 的 `alt` 文字及 `script.js` 商品資料的 `alt` 欄位。圖片載入失敗時，程式會嘗試使用 `images/hero/hero.jpg` 作為替代圖片。

## 修改商品與互動資料

- 商品名稱、價格、分類、介紹、圖片、替代文字與風味標籤：修改 `script.js` 開頭的 `products` 物件。首頁與商品目錄卡片會在 JavaScript 載入後同步使用這份資料；預算配對、建議組合及商品詳情也使用相同資料。
- 咖啡／甜點目錄分類：商品卡片目前以 `coffee.html`、`dessert.html` 的 `data-category` 和頁面篩選按鈕標記分類；新增商品時，同步新增商品資料、目錄卡片與分類標記。若商品要出現在預算配對頁，也要更新 `script.js` 中的 `coffeeIds` 或 `dessertIds`。
- 預算快捷金額、初始預算及搭配建議：修改 `budget.html` 的快捷按鈕，以及 `script.js` `setupBudgetMatcher()` 中的預設值與 `suggestions`。預算金額限 NT$50 至 NT$5,000，Undo／Redo 最多保留 30 次操作。
- 五個沖煮步驟：修改 `script.js` 的 `setupBrewingSteps()` 步驟資料陣列。
- 風味偏好選項與結果規則：選項文字和值在 `flavor.html`；選項標籤、六種風味結果及 `chooseProfile()` 判斷規則在 `script.js` 的 `setupFlavorExplorer()`。
- Footer 年份由 JavaScript 依目前年份更新。
- 品牌顏色與響應式樣式：修改 `style.css` 最前面的 CSS 變數；主要斷點為 1180px、980px、700px 與 390px。

商品與價格是網站展示示意，不代表實際供應資訊。預算配對僅在目前頁面記憶體中計算，不會儲存資料，也不是購物車、訂單、付款或庫存系統。

## 聯絡表單與未來後端

聯絡表單目前只在瀏覽器端驗證欄位並顯示展示完成狀態；訊息不會傳送或儲存。地址、電話、電子郵件、營業時間與社群帳號尚待正式資料確認，地圖區也是佔位內容。

正式上線前，如需收件或地圖，需先取得並確認正式聯絡資料，再設計經授權的後端/API、伺服器端驗證與錯誤處理、資料保護與隱私告知、濫用防護及地圖服務設定。不要把密鑰放在前端，也不要在未告知使用者前轉送表單內容。
