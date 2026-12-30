# Design System: 住商明華河堤 × 遠展不動產｜2027年度目標

## 1. Visual Theme & Atmosphere
Warm editorial executive-reflection aesthetic tailored for a premier Taiwan real estate brokerage ("住商不動產 高雄明華河堤加盟店 × 遠展不動產有限公司"). Calm, dignified, paper-crafted warmth that invites team members at year-end to slow down, reflect on 2026 achievements, and declare their 2027 performance goals and three wishes with clarity and ceremony.

## 2. Color Palette & Roles
* **Deep Forest Emerald (`#0F3D2E`)**: Primary brand color for the sticky editorial header, section badges, primary submit CTA, active focus rings, and progress bar fill.
* **Botanical Emerald (`#1E5631`)**: Hover state for primary buttons, completed section checkmarks, and subtle positive indicators.
* **Champagne Gold (`#C9A45C`)**: Signature 2px hairline accent beneath the header, year emblem (`2027`), milestone highlights, and card flourishes.
* **Burnished Gold (`#A8833B`)**: High-contrast gold for numeric targets, selected tags, and refined borders on light paper surfaces.
* **Warm Alabaster (`#FBF9F4`)**: Primary page canvas background with subtle paper warmth.
* **Warm Stone Canvas (`#F7F5F0`)**: Secondary surface tint for hero/footer framing.
* **Warm Linen (`#EFECE4`)**: Muted fill for unselected quick-pick chips, subtle dividers, and inactive progress tracks.
* **Pure Paper (`#FFFFFF`)**: Elevated question cards and summary surfaces.
* **Hairline Sand (`#E2DDD2`)**: 1px crisp structural border for cards and inputs.
* **Charcoal Ink (`#2B2B2B`)**: High-contrast primary copy (pure black `#000000` is strictly avoided).
* **Muted Stone (`#666662`)**: Helper descriptions, placeholders, and metadata.
* **Muted Terracotta (`#C86432`)**: Restrained alert tone for required asterisks, inline validation errors, and error summary banners.

## 3. Typography Rules
* **Display & UI Sans**: `Outfit` paired with `Noto Sans TC` for crisp Traditional Chinese readability. Headings use semibold/bold weights (600–700) with comfortable line-height (1.5–1.7).
* **Tabular Numbers**: `JetBrains Mono` with `font-variant-numeric: tabular-nums` for `2026` / `2027`, question indices (`01`–`06`), completion counters, and revenue target figures.
* **Iconography**: Crisp 1.5px stroke minimalist SVG line icons only. Strictly zero emojis anywhere.

## 4. Component Stylings
* **Header**: Sticky Deep Forest Emerald (`#0F3D2E`) top bar with a 2px Champagne Gold (`#C9A45C`) bottom rule, geometric brand badge, dual-line brokerage title, and a live completion progress pill (`0 / 8 必填`).
* **Editorial Hero Card**: Warm paper framing with subtle architectural hairline border, `YEAR-END REFLECTION · 2027` gold eyebrow, bold title `2027 年度目標設定`, and the reflective intro copy ("又到了歲末年終，利用下面幾個簡單的問題，靜下心好好思考一下。").
* **Grouped Reflection Cards**: Pure Paper (`#FFFFFF`) cards with 16px rounded corners, 1px Hairline Sand borders, whisper-soft shadow (`0 4px 20px rgba(15, 61, 46, 0.04)`), organized cleanly into 4 chapters:
  1. 基本資料（姓名）
  2. 2026 回顧與感謝（收穫、檢討與蛻變、公司建議、感謝夥伴）
  3. 2027 業績目標與房仲定位（年度目標金額＋快速單位選取、房仲定位＋靈感標籤）
  4. 2027 三大願望（願望 ① ② ③ 獨立卡片）
* **Inputs & Touch Targets**: Minimum 44×44px interactive controls, visible labels above every input, inline validation on blur, focusable error summary on failed submit, and auto-saved draft indicator.
* **Completion Certificate Card**: Upon submission, reveals a frame-worthy "2027 年度目標宣言卡" in Deep Forest Emerald & Champagne Gold that can be downloaded as a crisp PNG image.

## 5. Layout Principles
* **Editorial Single-Column Reading Rhythm**: Centered max-width `760px` container with generous vertical breathing room (24px–32px card gaps) and mobile-first responsive padding so agents can fill it comfortably on either phone or desktop.

## 6. Design System Notes for Stitch Generation
Use a warm editorial wealth-advisory aesthetic for a Taiwan real estate brokerage ("住商不動產 高雄明華河堤加盟店 × 遠展不動產").
- Palette: Warm Alabaster `#FBF9F4` page background, Pure Paper `#FFFFFF` cards with 1px Hairline Sand `#E2DDD2` borders and 16px radius, Deep Forest Emerald `#0F3D2E` sticky header & primary CTA buttons, Champagne Gold `#C9A45C` 2px header bottom border & accent badges, Charcoal Ink `#2B2B2B` text (no pure black), Muted Stone `#666662` helper text, Muted Terracotta `#C86432` required asterisks.
- Typography: Outfit + Noto Sans TC, JetBrains Mono for numbers (2026, 2027, 01-06). Zero emojis; use minimalist 1.5px stroke line icons only.
- Layout: Clean single-column editorial questionnaire (max-width 760px) with sticky emerald header showing completion progress, calm year-end reflection hero, grouped section cards, quick-select chips for agent positioning and revenue units, 3 distinct wish cards, and a refined primary submit bar.
