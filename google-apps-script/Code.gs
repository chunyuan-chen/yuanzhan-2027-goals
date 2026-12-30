/**
 * 住商不動產 高雄明華河堤加盟店 × 遠展不動產
 * 2027 年度目標表單 — Google Apps Script（自動寫入 Google 試算表 + 店長全店統整讀取 API）
 *
 * 對應試算表 ID: 1W8RH9KOsUM1D6xiKGA8n0T49FcYhBGGx8tDm0O9p1Nw
 */

const SPREADSHEET_ID = "1W8RH9KOsUM1D6xiKGA8n0T49FcYhBGGx8tDm0O9p1Nw";
const SHEET_NAME = "2027年度目標回覆";
const ADMIN_PASSCODE = "20278888"; // 店長統整頁通關密碼（可自行修改）
const NOTIFY_EMAIL = ""; // 選填：若要收到新回覆 Email 通知，可填入信箱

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

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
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
  return sheet;
}

/**
 * 接收夥伴提交表單（POST）並自動寫入試算表
 */
function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);
    const sheet = getOrCreateSheet_();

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

/**
 * 店長統整頁讀取全店填答名單（GET）
 * 需帶入參數 ?key=20278888（亦支援 JSONP ?callback=xxx）
 */
function doGet(e) {
  try {
    const params = (e && e.parameter) ? e.parameter : {};
    const key = String(params.key || "");
    const callback = String(params.callback || "").replace(/[^a-zA-Z0-9_$.]/g, "");

    if (key !== ADMIN_PASSCODE) {
      return buildGetResponse_({ ok: false, error: "通關密碼錯誤" }, callback);
    }

    const sheet = getOrCreateSheet_();
    const values = sheet.getDataRange().getValues();
    const rows = [];

    for (let i = 1; i < values.length; i++) {
      const r = values[i];
      if (!r[1] && !r[6]) continue; // 跳過完全空白列
      rows.push({
        rowIndex: i + 1,
        submittedAt: formatCellDate_(r[0]),
        agentName: String(r[1] || ""),
        q1Gains: String(r[2] || ""),
        q2Reflection: String(r[3] || ""),
        q3Suggestions: String(r[4] || ""),
        q4Gratitude: String(r[5] || ""),
        q5Target: String(r[6] || ""),
        q6Positioning: String(r[7] || ""),
        wish1: String(r[8] || ""),
        wish2: String(r[9] || ""),
        wish3: String(r[10] || "")
      });
    }

    // 最新的排在最前面
    rows.reverse();
    return buildGetResponse_({ ok: true, count: rows.length, items: rows }, callback);
  } catch (err) {
    return buildGetResponse_({ ok: false, error: String(err) }, "");
  }
}

function buildGetResponse_(obj, callback) {
  const json = JSON.stringify(obj);
  if (callback) {
    return ContentService
      .createTextOutput(callback + "(" + json + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService
    .createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}

function formatCellDate_(val) {
  if (val instanceof Date) {
    return Utilities.formatDate(val, "Asia/Taipei", "yyyy/MM/dd HH:mm:ss");
  }
  return String(val || "");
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
