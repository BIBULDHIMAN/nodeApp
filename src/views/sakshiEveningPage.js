const EVENING_STYLES = `
  :root {
    --twilight-top: #170d24;
    --twilight-mid: #2b1433;
    --twilight-bot: #4b1b35;
    --maroon: #7a1c33;
    --maroon-dark: #4f1021;
    --gold: #d4af37;
    --gold-soft: #fce6b0;
    --peach: #ffdfb8;
    --card: rgba(255, 250, 245, 0.97);
    --ink: #291820;
    --muted: #6f5660;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    -webkit-text-size-adjust: 100%;
  }

  body {
    min-height: 100vh;
    min-height: 100dvh;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    background: radial-gradient(circle at 20% 10%, rgba(212, 175, 55, 0.14), transparent 42%),
                radial-gradient(circle at 85% 25%, rgba(255, 168, 138, 0.16), transparent 45%),
                linear-gradient(165deg, var(--twilight-top) 0%, var(--twilight-mid) 52%, var(--twilight-bot) 100%);
    color: var(--ink);
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding: max(16px, env(safe-area-inset-top)) 14px max(36px, env(safe-area-inset-bottom));
    overflow-x: hidden;
    position: relative;
  }

  .twilight-stars {
    position: fixed;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 0;
  }

  .firefly {
    position: absolute;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: radial-gradient(circle, #ffe9b3 0%, rgba(212, 175, 55, 0) 72%);
    opacity: 0.65;
    animation: drift 8s ease-in-out infinite;
  }

  .container {
    width: 100%;
    max-width: 440px;
    position: relative;
    z-index: 1;
    margin: 0 auto;
  }

  .card {
    background: var(--card);
    border-radius: 28px;
    overflow: hidden;
    box-shadow: 0 24px 60px rgba(8, 3, 16, 0.55), 0 0 0 1px rgba(212, 175, 55, 0.35);
    animation: cardRise 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .hero {
    background: linear-gradient(145deg, #3a142d 0%, var(--maroon) 55%, var(--maroon-dark) 100%);
    color: #fff;
    padding: 24px 20px 22px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  .hero::before {
    content: "";
    position: absolute;
    top: -40px;
    right: -30px;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(252, 230, 176, 0.22) 0%, transparent 70%);
    pointer-events: none;
  }

  .hero::after {
    content: "";
    display: block;
    height: 3px;
    width: 100%;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
    position: absolute;
    bottom: 0;
    left: 0;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--gold-soft);
    background: rgba(255, 255, 255, 0.11);
    border: 1px solid rgba(212, 175, 55, 0.5);
    padding: 5px 12px;
    border-radius: 999px;
    margin-bottom: 12px;
    font-weight: 600;
  }

  h1 {
    font-size: 26px;
    line-height: 1.18;
    font-weight: 750;
    margin-bottom: 8px;
    letter-spacing: -0.01em;
  }

  .subtitle {
    font-size: 14px;
    color: rgba(255, 246, 240, 0.9);
    line-height: 1.5;
  }

  .content {
    padding: 18px 16px 24px;
  }

  /* Animated Video-Style Story Reel */
  .reel-section {
    margin-bottom: 20px;
  }

  .reel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 9px;
    padding: 0 2px;
  }

  .reel-title {
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--maroon);
  }

  .reel-hint {
    font-size: 11.5px;
    color: var(--muted);
  }

  .reel-frame {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 4;
    border-radius: 22px;
    overflow: hidden;
    background: #1c1020;
    border: 2.5px solid rgba(212, 175, 55, 0.78);
    box-shadow: 0 18px 38px rgba(79, 16, 33, 0.25);
    user-select: none;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }

  .reel-progress {
    position: absolute;
    top: 10px;
    left: 10px;
    right: 10px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 5px;
    z-index: 6;
  }

  .progress-track {
    height: 3.5px;
    background: rgba(255, 255, 255, 0.32);
    border-radius: 999px;
    overflow: hidden;
    backdrop-filter: blur(2px);
  }

  .progress-fill {
    height: 100%;
    width: 0%;
    background: linear-gradient(90deg, #ffe7a8, #ffffff);
    border-radius: 999px;
    transition: width 0.08s linear;
  }

  .reel-topbar {
    position: absolute;
    top: 22px;
    left: 12px;
    right: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 6;
    pointer-events: none;
  }

  .reel-tag {
    background: rgba(28, 12, 26, 0.68);
    color: #fff4d6;
    font-size: 11.5px;
    font-weight: 600;
    padding: 5px 11px;
    border-radius: 999px;
    border: 1px solid rgba(212, 175, 55, 0.65);
    backdrop-filter: blur(8px);
  }

  .reel-toggle {
    pointer-events: auto;
    border: 1px solid rgba(255, 255, 255, 0.35);
    background: rgba(28, 12, 26, 0.68);
    color: #fff;
    font-size: 11.5px;
    font-weight: 600;
    padding: 5px 11px;
    border-radius: 999px;
    cursor: pointer;
    backdrop-filter: blur(8px);
    -webkit-tap-highlight-color: transparent;
  }

  .reel-slides {
    position: relative;
    width: 100%;
    height: 100%;
  }

  .reel-slide {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity 0.95s ease-in-out;
    overflow: hidden;
  }

  .reel-slide.active {
    opacity: 1;
    z-index: 2;
  }

  .reel-slide img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 20%;
    display: block;
    will-change: transform;
  }

  .reel-slide.active[data-motion="zoom-in"] img {
    animation: kenZoomIn 5.2s ease-out forwards;
  }

  .reel-slide.active[data-motion="pan-right"] img {
    animation: kenPanRight 5.2s ease-out forwards;
  }

  .reel-slide.active[data-motion="zoom-out"] img {
    animation: kenZoomOut 5.2s ease-out forwards;
  }

  .reel-slide.active[data-motion="pan-up"] img {
    animation: kenPanUp 5.2s ease-out forwards;
  }

  .reel-frame.paused .reel-slide.active img {
    animation-play-state: paused;
  }

  .reel-vignette {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      rgba(16, 7, 22, 0.42) 0%,
      rgba(16, 7, 22, 0) 24%,
      rgba(16, 7, 22, 0) 56%,
      rgba(19, 7, 20, 0.88) 100%
    );
    z-index: 3;
    pointer-events: none;
  }

  .reel-sparkles {
    position: absolute;
    inset: 0;
    z-index: 4;
    pointer-events: none;
    overflow: hidden;
  }

  .reel-spark {
    position: absolute;
    bottom: -12px;
    font-size: 14px;
    opacity: 0;
    animation: sparkFloat 4.6s ease-in infinite;
  }

  .reel-caption-box {
    position: absolute;
    left: 14px;
    right: 14px;
    bottom: 14px;
    z-index: 6;
    color: #fff;
    pointer-events: none;
  }

  .reel-caption-pill {
    display: inline-block;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--gold-soft);
    margin-bottom: 5px;
  }

  .reel-caption-text {
    font-size: 14.5px;
    line-height: 1.45;
    font-weight: 500;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.65);
    animation: captionIn 0.45s ease;
  }

  .tap-zone {
    position: absolute;
    top: 56px;
    bottom: 0;
    width: 34%;
    z-index: 5;
    cursor: pointer;
  }

  .tap-prev { left: 0; }
  .tap-next { right: 0; }

  .reel-thumbs {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    margin-top: 10px;
  }

  .thumb-btn {
    border: 2px solid transparent;
    border-radius: 12px;
    overflow: hidden;
    padding: 0;
    height: 54px;
    cursor: pointer;
    background: #2b1433;
    opacity: 0.62;
    transition: opacity 0.2s ease, transform 0.15s ease, border-color 0.2s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .thumb-btn.active {
    opacity: 1;
    border-color: var(--maroon);
    box-shadow: 0 4px 12px rgba(122, 28, 51, 0.28);
    transform: translateY(-1px);
  }

  .thumb-btn img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 20%;
    display: block;
  }

  /* Statement Card */
  .statement {
    background: #fff8f0;
    border: 1px solid rgba(212, 175, 55, 0.48);
    border-radius: 18px;
    padding: 14px 15px;
    margin-bottom: 18px;
  }

  .section-head {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--maroon);
    margin-bottom: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .row {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 7px 0;
    border-top: 1px dashed rgba(122, 28, 51, 0.15);
    font-size: 13.5px;
  }

  .row:first-of-type {
    border-top: none;
    padding-top: 0;
  }

  .label {
    color: var(--muted);
  }

  .value {
    font-weight: 600;
    text-align: right;
    color: var(--ink);
  }

  .value.highlight {
    color: var(--maroon);
  }

  /* Mood Selector */
  .mood-card {
    background: #fff8f3;
    border: 1px solid rgba(212, 175, 55, 0.45);
    border-radius: 18px;
    padding: 14px 15px;
    margin-bottom: 18px;
  }

  .mood-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }

  .mood-btn {
    border: 1.5px solid rgba(122, 28, 51, 0.18);
    background: #fff;
    border-radius: 13px;
    padding: 11px 10px;
    font-size: 13.5px;
    font-weight: 600;
    color: var(--ink);
    cursor: pointer;
    transition: all 0.18s ease;
    text-align: center;
    -webkit-tap-highlight-color: transparent;
  }

  .mood-btn:active {
    transform: scale(0.97);
  }

  .mood-btn.selected {
    background: linear-gradient(135deg, var(--maroon) 0%, var(--maroon-dark) 100%);
    color: #fff;
    border-color: var(--gold);
    box-shadow: 0 8px 18px rgba(122, 28, 51, 0.25);
  }

  .mood-reply {
    margin-top: 11px;
    background: #fdf0f3;
    border-left: 4px solid var(--maroon);
    border-radius: 11px;
    padding: 11px 12px;
    font-size: 13.8px;
    line-height: 1.52;
    color: var(--maroon-dark);
    display: none;
    animation: cardRise 0.25s ease;
  }

  .mood-reply.visible {
    display: block;
  }

  /* Checklist */
  .checklist {
    background: #fff8f0;
    border: 1px solid rgba(212, 175, 55, 0.45);
    border-radius: 18px;
    padding: 14px 15px;
    margin-bottom: 18px;
  }

  .check-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 0;
    font-size: 14px;
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }

  .check-item input {
    width: 19px;
    height: 19px;
    accent-color: var(--maroon);
    cursor: pointer;
    flex-shrink: 0;
  }

  .check-item.checked span {
    color: var(--maroon);
    font-weight: 600;
  }

  /* Treat CTA Button */
  .btn {
    display: block;
    width: 100%;
    text-align: center;
    text-decoration: none;
    border: none;
    border-radius: 15px;
    padding: 15px 18px;
    font-size: 15px;
    font-weight: 700;
    color: #fff;
    background: linear-gradient(135deg, var(--maroon) 0%, var(--maroon-dark) 100%);
    box-shadow: 0 10px 24px rgba(122, 28, 51, 0.28), 0 0 0 1px rgba(212, 175, 55, 0.45);
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: transform 0.12s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .btn:active {
    transform: scale(0.98);
  }

  .btn::after {
    content: "";
    position: absolute;
    top: 0;
    left: -120%;
    width: 55%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 242, 204, 0.3), transparent);
    transform: skewX(-20deg);
    animation: shimmer 3s ease-in-out infinite;
  }

  .treat-box {
    margin-top: 12px;
    background: linear-gradient(135deg, #fff5e6 0%, #fdebe9 100%);
    border: 1.5px dashed var(--gold);
    border-radius: 14px;
    padding: 13px 14px;
    font-size: 14px;
    line-height: 1.5;
    color: var(--maroon-dark);
    font-weight: 600;
    text-align: center;
    display: none;
    animation: cardRise 0.25s ease;
  }

  .treat-box.visible {
    display: block;
  }

  .nav-links {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 18px;
    padding-top: 14px;
    border-top: 1px dashed rgba(122, 28, 51, 0.16);
    font-size: 13px;
  }

  .nav-link {
    color: var(--maroon);
    font-weight: 600;
    text-decoration: none;
  }

  .footer {
    text-align: center;
    font-size: 12px;
    color: rgba(255, 232, 214, 0.78);
    margin-top: 14px;
  }

  .floating-heart {
    position: fixed;
    font-size: 20px;
    pointer-events: none;
    z-index: 99;
    animation: floatUp 1.8s ease-out forwards;
  }

  @keyframes cardRise {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes kenZoomIn {
    0% { transform: scale(1) translate3d(0, 0, 0); }
    100% { transform: scale(1.11) translate3d(-1%, -1.5%, 0); }
  }

  @keyframes kenPanRight {
    0% { transform: scale(1.09) translate3d(-2.5%, 0, 0); }
    100% { transform: scale(1.03) translate3d(2.5%, -1%, 0); }
  }

  @keyframes kenZoomOut {
    0% { transform: scale(1.12) translate3d(0, -1%, 0); }
    100% { transform: scale(1) translate3d(0, 0, 0); }
  }

  @keyframes kenPanUp {
    0% { transform: scale(1.08) translate3d(0, 2%, 0); }
    100% { transform: scale(1.04) translate3d(0, -2%, 0); }
  }

  @keyframes sparkFloat {
    0% { transform: translateY(0) scale(0.8); opacity: 0; }
    20% { opacity: 0.75; }
    80% { opacity: 0.5; }
    100% { transform: translateY(-340px) scale(1.2); opacity: 0; }
  }

  @keyframes captionIn {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes shimmer {
    0% { left: -120%; }
    55%, 100% { left: 160%; }
  }

  @keyframes drift {
    0%, 100% { transform: translateY(0) scale(0.9); opacity: 0.35; }
    50% { transform: translateY(-16px) scale(1.3); opacity: 0.9; }
  }

  @keyframes floatUp {
    0% { opacity: 1; transform: translateY(0) scale(1); }
    100% { opacity: 0; transform: translateY(-135px) scale(1.4); }
  }
`;

const REEL_SLIDES = [
  {
    src: '/sakshi-evening-couple.jpg',
    alt: 'Bibul and Sakshi smiling together',
    tag: '📸 Our Real Moment',
    label: 'Scene 1 of 4 • Welcome Home',
    caption: 'No matter how long the queue at PNB was, coming back to us makes everything feel lighter. ❤️',
    motion: 'zoom-in',
  },
  {
    src: '/sakshi-evening-couple-ghibli.jpg',
    alt: 'Ghibli evening illustration of Bibul and Sakshi drinking chai under fairy lights',
    tag: '✨ Twilight Chai',
    label: 'Scene 2 of 4 • Sunset Unwind',
    caption: 'Our evening rule: warm chai, golden fairy lights, and zero bank talk allowed. ☕✨',
    motion: 'pan-right',
  },
  {
    src: '/sakshi-cozy-home.jpg',
    alt: 'Sakshi in her cozy knit sweater and plaid pajamas',
    tag: '🧸 Cozy Mode',
    label: 'Scene 3 of 4 • Pure Comfort',
    caption: 'Slip into your coziest sweater & PJs, take a deep breath—you crushed another whole day. 🥰',
    motion: 'zoom-out',
  },
  {
    src: '/sakshi-evening-cozy-ghibli.jpg',
    alt: 'Ghibli illustration of Sakshi relaxing with a warm mug by the twilight window',
    tag: '🌙 Peace & Warmth',
    label: 'Scene 4 of 4 • All Yours Tonight',
    caption: 'Rest your tired feet, sip something warm, and let Bibul spoil you tonight. 💛',
    motion: 'pan-up',
  },
];

/**
 * Page 3 (GET /api/sakshi/evening): Mobile-first evening return page with animated photo story reel.
 * @returns {string}
 */
export function renderEveningPage() {
  const slidesMarkup = REEL_SLIDES.map(
    (slide, idx) => `
      <div class="reel-slide${idx === 0 ? ' active' : ''}" data-motion="${slide.motion}">
        <img src="${slide.src}" alt="${slide.alt}" loading="${idx === 0 ? 'eager' : 'lazy'}" />
      </div>`
  ).join('');

  const progressMarkup = REEL_SLIDES.map(
    (_, idx) => `
      <div class="progress-track">
        <div class="progress-fill" data-progress="${idx}"></div>
      </div>`
  ).join('');

  const thumbsMarkup = REEL_SLIDES.map(
    (slide, idx) => `
      <button class="thumb-btn${idx === 0 ? ' active' : ''}" type="button" data-thumb="${idx}" aria-label="Show scene ${idx + 1}">
        <img src="${slide.src}" alt="" />
      </button>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta property="og:title" content="Welcome Back From PNB, Sakshi 🌙❤️" />
  <meta property="og:description" content="An evening memory reel & cozy unwind note from Bibul after your day at the bank." />
  <meta property="og:image" content="https://sakshidhiman.indiasouthcentral.cloudapp.azure.com/sakshi-evening-couple-ghibli.jpg" />
  <title>Welcome Home, Sakshi 🌙❤️ | Evening Unwind</title>
  <style>${EVENING_STYLES}</style>
</head>
<body>
  <div class="twilight-stars" aria-hidden="true">
    <span class="firefly" style="top:12%;left:14%;animation-delay:0s"></span>
    <span class="firefly" style="top:24%;left:82%;animation-delay:1.4s"></span>
    <span class="firefly" style="top:48%;left:9%;animation-delay:2.6s"></span>
    <span class="firefly" style="top:65%;left:88%;animation-delay:0.8s"></span>
    <span class="firefly" style="top:84%;left:22%;animation-delay:3.2s"></span>
  </div>

  <main class="container">
    <section class="card">
      <header class="hero">
        <span class="badge">🌙 PNB Branch Closed &bull; Evening Edition</span>
        <h1>Welcome Back, Sakshi ❤️</h1>
        <p class="subtitle">You handled another busy day at the bank like a star. Leave the stress at the branch—tonight is for relaxing with Bibul.</p>
      </header>

      <div class="content">
        <div class="reel-section">
          <div class="reel-header">
            <span class="reel-title">🎬 Your Evening Memory Reel</span>
            <span class="reel-hint">Tap sides to skip</span>
          </div>

          <div class="reel-frame" id="reelFrame">
            <div class="reel-progress">${progressMarkup}</div>

            <div class="reel-topbar">
              <span class="reel-tag" id="reelTag">${REEL_SLIDES[0].tag}</span>
              <button class="reel-toggle" id="reelToggle" type="button">⏸ Pause</button>
            </div>

            <div class="reel-slides">${slidesMarkup}</div>
            <div class="reel-vignette"></div>

            <div class="reel-sparkles" aria-hidden="true">
              <span class="reel-spark" style="left:16%;animation-delay:0s">✨</span>
              <span class="reel-spark" style="left:45%;animation-delay:1.5s">💛</span>
              <span class="reel-spark" style="left:74%;animation-delay:2.8s">✨</span>
              <span class="reel-spark" style="left:88%;animation-delay:0.9s">❤️</span>
            </div>

            <div class="tap-zone tap-prev" id="tapPrev" aria-label="Previous scene"></div>
            <div class="tap-zone tap-next" id="tapNext" aria-label="Next scene"></div>

            <div class="reel-caption-box">
              <div class="reel-caption-pill" id="reelLabel">${REEL_SLIDES[0].label}</div>
              <p class="reel-caption-text" id="reelCaption">${REEL_SLIDES[0].caption}</p>
            </div>
          </div>

          <div class="reel-thumbs">${thumbsMarkup}</div>
        </div>

        <div class="statement">
          <div class="section-head">
            <span>End-of-Day Closing Statement</span>
            <span>🏦 Off-Duty</span>
          </div>
          <div class="row">
            <span class="label">Branch Status</span>
            <span class="value">Closed &amp; Signed Out ✨</span>
          </div>
          <div class="row">
            <span class="label">Hard Work Effort</span>
            <span class="value">100% — So Proud 🏆</span>
          </div>
          <div class="row">
            <span class="label">Evening Stress Allowed</span>
            <span class="value">₹0.00 (Auto-Waived)</span>
          </div>
          <div class="row">
            <span class="label">Hugs &amp; Pampering Due</span>
            <span class="value highlight">Immediate &amp; Unlimited ❤️</span>
          </div>
        </div>

        <div class="mood-card">
          <div class="section-head">
            <span>How Was Your Day at PNB?</span>
            <span>Tap One 💭</span>
          </div>
          <div class="mood-grid">
            <button class="mood-btn" type="button" data-mood="tired">😴 Exhausted</button>
            <button class="mood-btn" type="button" data-mood="hectic">🤯 Super Hectic</button>
            <button class="mood-btn" type="button" data-mood="boss">💪 Crushed It!</button>
            <button class="mood-btn" type="button" data-mood="hugs">🤗 Need Hugs</button>
          </div>
          <div class="mood-reply" id="moodReply" aria-live="polite"></div>
        </div>

        <div class="checklist">
          <div class="section-head">
            <span>Evening Unwind Checklist</span>
            <span>🌙 Just Breathe</span>
          </div>
          <label class="check-item"><input type="checkbox" /> <span>Work thoughts &amp; branch stress OFF 📵</span></label>
          <label class="check-item"><input type="checkbox" /> <span>Comfy home clothes / PJs ON 🧸</span></label>
          <label class="check-item"><input type="checkbox" /> <span>Warm chai, coffee, or dinner ☕</span></label>
          <label class="check-item"><input type="checkbox" /> <span>Tell Bibul all about your day ❤️</span></label>
        </div>

        <button class="btn" id="treatBtn" type="button">Claim Tonight's Reward From Bibul 🎁</button>
        <div class="treat-box" id="treatBox" aria-live="polite"></div>

        <div class="nav-links">
          <a class="nav-link" href="/api/sakshi">&larr; Morning Welcome</a>
          <a class="nav-link" href="/api/sakshi/surprise">Morning Surprise &rarr;</a>
        </div>
      </div>
    </section>

    <p class="footer">Built with love by Bibul &bull; Welcome Home, Sakshi</p>
  </main>

  <script>
    const SLIDES_DATA = ${JSON.stringify(
      REEL_SLIDES.map(({ tag, label, caption }) => ({ tag, label, caption }))
    )};
    const DURATION_MS = 4800;
    const TICK_MS = 60;

    const reelFrame = document.getElementById('reelFrame');
    const slideEls = Array.from(document.querySelectorAll('.reel-slide'));
    const progressEls = Array.from(document.querySelectorAll('.progress-fill'));
    const thumbEls = Array.from(document.querySelectorAll('.thumb-btn'));
    const tagEl = document.getElementById('reelTag');
    const labelEl = document.getElementById('reelLabel');
    const captionEl = document.getElementById('reelCaption');
    const toggleBtn = document.getElementById('reelToggle');

    let current = 0;
    let elapsed = 0;
    let paused = false;

    function showSlide(index) {
      current = (index + slideEls.length) % slideEls.length;
      elapsed = 0;

      slideEls.forEach((el, i) => {
        el.classList.toggle('active', i === current);
      });
      thumbEls.forEach((el, i) => {
        el.classList.toggle('active', i === current);
      });
      progressEls.forEach((el, i) => {
        el.style.width = i < current ? '100%' : '0%';
      });

      const meta = SLIDES_DATA[current];
      tagEl.textContent = meta.tag;
      labelEl.textContent = meta.label;
      captionEl.textContent = meta.caption;
    }

    setInterval(() => {
      if (paused) return;
      elapsed += TICK_MS;
      const pct = Math.min(100, (elapsed / DURATION_MS) * 100);
      progressEls[current].style.width = pct + '%';
      if (elapsed >= DURATION_MS) {
        showSlide(current + 1);
      }
    }, TICK_MS);

    toggleBtn.addEventListener('click', () => {
      paused = !paused;
      reelFrame.classList.toggle('paused', paused);
      toggleBtn.textContent = paused ? '▶ Play' : '⏸ Pause';
    });

    document.getElementById('tapPrev').addEventListener('click', () => showSlide(current - 1));
    document.getElementById('tapNext').addEventListener('click', () => showSlide(current + 1));
    thumbEls.forEach((btn, i) => btn.addEventListener('click', () => showSlide(i)));

    function spawnHearts(x, y) {
      const icons = ['❤️', '💛', '✨', '🌙', '🥰'];
      for (let i = 0; i < 7; i++) {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = icons[Math.floor(Math.random() * icons.length)];
        heart.style.left = (x + (Math.random() * 90 - 45)) + 'px';
        heart.style.top = (y - 10) + 'px';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1800);
      }
    }

    const MOOD_MESSAGES = {
      tired: "Come sit down and put your feet up, jaan. You worked so hard today—I wish I could hand you a hot cup of chai and take all that tiredness away right now. ❤️",
      hectic: "Long queues and nonstop branch rush can drain anyone, yet you handled it all with grace. Let it all go now—I'm right here to listen to every single story. 🫖💛",
      boss: "That's my PNB Star Banker! So proud of how effortlessly you shine every single day. Now let's celebrate your win with cozy rest tonight. 🏆✨",
      hugs: "Sending you the tightest, longest, warmest virtual hug right now—plus unlimited real hugs and forehead kisses waiting for you! 🤗❤️",
    };

    const moodReply = document.getElementById('moodReply');
    const moodBtns = Array.from(document.querySelectorAll('.mood-btn'));
    moodBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        moodBtns.forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        moodReply.textContent = MOOD_MESSAGES[btn.dataset.mood];
        moodReply.classList.add('visible');
        const rect = btn.getBoundingClientRect();
        spawnHearts(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top);
      });
    });

    document.querySelectorAll('.check-item input').forEach((checkbox) => {
      checkbox.addEventListener('change', (e) => {
        checkbox.closest('.check-item').classList.toggle('checked', checkbox.checked);
        if (checkbox.checked) {
          const rect = checkbox.getBoundingClientRect();
          spawnHearts(rect.left + 12, rect.top);
        }
      });
    });

    const TREATS = [
      '🎟️ Voucher #1: Unlimited tight hugs & 1,000 forehead kisses from Bibul tonight! ❤️',
      '☕ Voucher #2: Cozy chai / coffee or your favorite comfort dinner—Bibul’s treat! 🍜',
      '💆‍♀️ Voucher #3: 15-minute relaxing shoulder & head massage, zero chores allowed! ✨',
      '🗣️ Voucher #4: Uninterrupted rant session where Bibul listens to your entire bank day! 🥰',
    ];
    let treatIndex = 0;
    const treatBtn = document.getElementById('treatBtn');
    const treatBox = document.getElementById('treatBox');

    treatBtn.addEventListener('click', (e) => {
      treatBox.textContent = TREATS[treatIndex % TREATS.length];
      treatBox.classList.add('visible');
      treatIndex += 1;
      const rect = treatBtn.getBoundingClientRect();
      spawnHearts(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top);
    });
  </script>
</body>
</html>`;
}
