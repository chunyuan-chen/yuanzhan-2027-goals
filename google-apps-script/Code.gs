/**
 * 住商不動產 高雄明華河堤加盟店 × 遠展不動產
 * 2027 年度目標表單 — Google Apps Script 自動寫入 Google 試算表與 Email 通知腳本
 *
 * 使用方式：
 * 1. 開啟一個新的 Google 試算表，點選上方選單「擴充功能」→「Apps Script」。
 * 2. 將本檔案全部內容貼上並儲存。
 * 3. 若要收到新填答的 Email 通知，請將下方 NOTIFY_EMAIL 改成您的信箱（留空則不寄信）。
 * 4. 點選右上角「部署」→「新增部署」→ 類型選「網頁應用程式」：
 *    - 執行身分：我
 *    - 誰可以存取：所有人
 * 5. 複製產生的「網頁應用程式網址」，貼到 index.html 內的 CONFIG.GAS_WEBAPP_URL 即可！
 */

const SHEET_NAME = "2027年度目標回覆";
const NOTIFY_EMAIL = ""; // 選填：例如 "manager@example.com"

const HEADERS = [
  "提交時間",
  "姓名",
  "一、2026年工作收穫",
  "二、檢討與2027年蛻變",
  "三、對公司制度建議與協助",
  "四、值得學習或感謝的夥伴",
  "五、2027年年度目標設定",
  "六、房仲定位類型",
  "2027年願望①",
  "2027年願望②",
  "2027年願望③"
];

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length)
        .setBackground("#0F3D2E")
        .setFontColor("#FFFFFF")
        .setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    const row = [
      data.submittedAt || Utilities.formatDate(new Date(), "Asia/Taipei", "yyyy/MM/dd HH:mm:ss"),
      data.agentName || "",
      data.q1Gains || "",
      data.q2Reflection || "",
      data.q3Suggestions || "",
      data.q4Gratitude || "",
      data.q5Target || "",
      data.q6Positioning || "",
      data.wish1 || "",
      data.wish2 || "",
      data.wish3 || ""
    ];

    sheet.appendRow(row);

    if (NOTIFY_EMAIL) {
      sendNotificationEmail_(data);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function sendNotificationEmail_(data) {
  const subject = "【2027年度目標新填答】" + (data.agentName || "夥伴") + " — 目標 " + (data.q5Target || "");
  const body = [
    "住商明華河堤 × 遠展不動產 2027 年度目標表單收到一筆新回覆：",
    "",
    "姓名：" + (data.agentName || ""),
    "2027 年度目標：" + (data.q5Target || ""),
    "房仲定位：" + (data.q6Positioning || "（未填）"),
    "",
    "一、2026年工作收穫：",
    data.q1Gains || "",
    "",
    "二、檢討與2027年蛻變：",
    data.q2Reflection || "",
    "",
    "三、對公司制度建議與協助：",
    data.q3Suggestions || "",
    "",
    "四、值得學習或感謝的夥伴：",
    data.q4Gratitude || "（未填）",
    "",
    "2027 三大願望：",
    "① " + (data.wish1 || ""),
    "② " + (data.wish2 || ""),
    "③ " + (data.wish3 || "")
  ].join("\n");

  MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
}
