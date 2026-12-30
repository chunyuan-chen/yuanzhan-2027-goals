/**
 * 住商不動產 高雄明華河堤加盟店 × 遠展不動產
 * 共用「2027 年度目標宣言卡」1080x1350 Canvas 繪製模組與全域設定
 */
(function (global) {
  const YUANZHAN_CONFIG = {
    // 部署完成 Google Apps Script 網頁應用程式後，將網址貼於此處（index.html 與 admin.html 會自動共用）
    GAS_WEBAPP_URL: "https://script.google.com/macros/s/AKfycbyfegdBux02u4rgvLMNYKMDIea2WfIaDJ6I2HU0JQgvuarI6s23mIsCMSSawpxePmGA/exec",
    SPREADSHEET_URL: "https://docs.google.com/spreadsheets/d/1W8RH9KOsUM1D6xiKGA8n0T49FcYhBGGx8tDm0O9p1Nw/edit",
    DEFAULT_PASSCODE: "20278888",
    STORAGE_KEY: "yuanzhan_2027_goals_draft_v1",
    ENDPOINT_STORAGE_KEY: "yuanzhan_2027_gas_endpoint_v1",
    BRAND_NAME: "住商不動產 高雄明華河堤加盟店 × 遠展不動產"
  };

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const chars = Array.from(String(text || ""));
    let line = "";
    let lineCount = 0;
    let currentY = y;

    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (ch === "\n") {
        ctx.fillText(line, x, currentY);
        line = "";
        lineCount++;
        currentY += lineHeight;
        if (lineCount >= maxLines) return currentY;
        continue;
      }
      const testLine = line + ch;
      if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
        lineCount++;
        if (lineCount >= maxLines) {
          ctx.fillText(line.slice(0, -1) + "…", x, currentY);
          return currentY + lineHeight;
        }
        ctx.fillText(line, x, currentY);
        line = ch;
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, currentY);
      currentY += lineHeight;
    }
    return currentY;
  }

  function drawDeclarationCard(canvas, payload) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    // Background: Deep Forest Emerald
    ctx.fillStyle = "#0F3D2E";
    ctx.fillRect(0, 0, W, H);

    // Subtle outer gold frame
    ctx.strokeStyle = "#C9A45C";
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    ctx.strokeStyle = "rgba(201, 164, 92, 0.35)";
    ctx.lineWidth = 1;
    ctx.strokeRect(56, 56, W - 112, H - 112);

    // Top Eyebrow
    ctx.fillStyle = "#C9A45C";
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillText("YEAR-END DECLARATION · 2027", W / 2, 126);

    // Brand Name
    ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
    ctx.font = '500 24px "Noto Sans TC", "PingFang TC", sans-serif';
    ctx.fillText(YUANZHAN_CONFIG.BRAND_NAME, W / 2, 168);

    // Divider
    ctx.strokeStyle = "rgba(201, 164, 92, 0.55)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 140, 204);
    ctx.lineTo(W / 2 + 140, 204);
    ctx.stroke();

    // Main Title
    ctx.fillStyle = "#FFFFFF";
    ctx.font = '700 58px "Outfit", "Noto Sans TC", sans-serif';
    ctx.fillText("2027 年度目標宣言", W / 2, 286);

    // Agent Name
    const nameStr = (payload.agentName || "夥伴").trim();
    ctx.fillStyle = "#E5C77B";
    ctx.font = '600 34px "Noto Sans TC", "PingFang TC", sans-serif';
    ctx.fillText(nameStr + "  專員", W / 2, 348);

    // Inner Warm Paper Card
    const cardX = 96;
    const cardY = 400;
    const cardW = W - 192;
    const cardH = 770;
    const r = 24;

    ctx.fillStyle = "#FBF9F4";
    ctx.beginPath();
    ctx.moveTo(cardX + r, cardY);
    ctx.arcTo(cardX + cardW, cardY, cardX + cardW, cardY + cardH, r);
    ctx.arcTo(cardX + cardW, cardY + cardH, cardX, cardY + cardH, r);
    ctx.arcTo(cardX, cardY + cardH, cardX, cardY, r);
    ctx.arcTo(cardX, cardY, cardX + cardW, cardY, r);
    ctx.closePath();
    ctx.fill();

    // Target Block
    ctx.textAlign = "left";
    let cursorY = cardY + 68;
    const padX = cardX + 56;
    const contentW = cardW - 112;

    ctx.fillStyle = "#A8833B";
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText("2027 ANNUAL TARGET", padX, cursorY);

    cursorY += 58;
    ctx.fillStyle = "#0F3D2E";
    ctx.font = '700 52px "Outfit", "Noto Sans TC", sans-serif';
    ctx.fillText(payload.q5Target || "—", padX, cursorY);

    // Positioning
    cursorY += 52;
    ctx.strokeStyle = "#E2DDD2";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padX, cursorY);
    ctx.lineTo(padX + contentW, cursorY);
    ctx.stroke();

    cursorY += 44;
    ctx.fillStyle = "#A8833B";
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText("AGENT POSITIONING", padX, cursorY);

    cursorY += 40;
    ctx.fillStyle = "#2B2B2B";
    ctx.font = '500 25px "Noto Sans TC", "PingFang TC", sans-serif';
    cursorY = drawWrappedText(ctx, payload.q6Positioning || "專注專業，穩健深耕", padX, cursorY, contentW, 38, 2);

    // Wishes
    cursorY += 26;
    ctx.strokeStyle = "#E2DDD2";
    ctx.beginPath();
    ctx.moveTo(padX, cursorY);
    ctx.lineTo(padX + contentW, cursorY);
    ctx.stroke();

    cursorY += 44;
    ctx.fillStyle = "#A8833B";
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText("2027 THREE WISHES", padX, cursorY);

    const wishes = [
      { num: "01", text: payload.wish1 || "—" },
      { num: "02", text: payload.wish2 || "—" },
      { num: "03", text: payload.wish3 || "—" }
    ];

    cursorY += 44;
    wishes.forEach((w) => {
      ctx.fillStyle = "#0F3D2E";
      ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillText(w.num, padX, cursorY);

      ctx.fillStyle = "#2B2B2B";
      ctx.font = '500 25px "Noto Sans TC", "PingFang TC", sans-serif';
      const nextY = drawWrappedText(ctx, w.text, padX + 48, cursorY, contentW - 48, 36, 2);
      cursorY = nextY + 18;
    });

    // Bottom Footer
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255, 255, 255, 0.68)";
    ctx.font = '400 20px "JetBrains Mono", monospace';
    const dateText = payload.submittedAt || new Date().toLocaleDateString("zh-TW");
    ctx.fillText("SIGNED ON " + dateText, W / 2, H - 96);
  }

  function downloadDeclarationPng(canvas, agentName) {
    const safeName = String(agentName || "夥伴").replace(/[\\/:*?"<>|]/g, "").trim() || "夥伴";
    const link = document.createElement("a");
    link.download = "2027年度目標宣言_" + safeName + ".png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function getActiveEndpoint() {
    const urlParams = new URLSearchParams(window.location.search);
    const fromUrl = (urlParams.get("endpoint") || "").trim();
    if (fromUrl) {
      try {
        localStorage.setItem(YUANZHAN_CONFIG.ENDPOINT_STORAGE_KEY, fromUrl);
      } catch (e) {}
      return fromUrl;
    }
    if (YUANZHAN_CONFIG.GAS_WEBAPP_URL) {
      return YUANZHAN_CONFIG.GAS_WEBAPP_URL.trim();
    }
    try {
      return (localStorage.getItem(YUANZHAN_CONFIG.ENDPOINT_STORAGE_KEY) || "").trim();
    } catch (e) {
      return "";
    }
  }

  global.YuanzhanGoals = {
    CONFIG: YUANZHAN_CONFIG,
    drawDeclarationCard,
    downloadDeclarationPng,
    getActiveEndpoint
  };
})(window);
