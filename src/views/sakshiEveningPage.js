import { renderMusicWidget } from './musicWidget.js';

const EVENING_STYLES = `
  :root {
    --bg-deep: #0b091a;
    --bg-mid: #171230;
    --bg-plum: #29183a;
    --glass: rgba(255, 255, 255, 0.065);
    --glass-strong: rgba(255, 255, 255, 0.11);
    --border: rgba(255, 218, 178, 0.18);
    --amber: #f7c588;
    --rose: #f6a6b8;
    --cream: #fff5ea;
    --muted: rgba(255, 236, 222, 0.72);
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
    color: var(--cream);
    background:
      radial-gradient(circle at 82% 8%, rgba(247, 197, 136, 0.2), transparent 36%),
      radial-gradient(circle at 12% 28%, rgba(246, 166, 184, 0.14), transparent 40%),
      radial-gradient(circle at 75% 78%, rgba(154, 124, 245, 0.14), transparent 44%),
      linear-gradient(170deg, var(--bg-deep) 0%, var(--bg-mid) 52%, var(--bg-plum) 100%);
    padding: max(18px, env(safe-area-inset-top)) 16px max(76px, calc(env(safe-area-inset-bottom) + 58px));
    overflow-x: hidden;
    position: relative;
  }

  .sky {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    overflow: hidden;
  }

  .star {
    position: absolute;
    border-radius: 50%;
    background: #fff2d6;
    box-shadow: 0 0 8px rgba(255, 232, 185, 0.85);
    animation: twinkle 4.5s ease-in-out infinite;
  }

  .shell {
    width: 100%;
    max-width: 430px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  /* Open Moonlit Header */
  .top-header {
    text-align: center;
    padding: 8px 6px 4px;
    animation: fadeSlide 0.55s ease;
  }

  .moon-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 14px;
    border-radius: 999px;
    background: rgba(247, 197, 136, 0.12);
    border: 1px solid rgba(247, 197, 136, 0.34);
    color: var(--amber);
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    margin-bottom: 12px;
    backdrop-filter: blur(10px);
  }

  h1 {
    font-size: 30px;
    line-height: 1.15;
    font-weight: 750;
    letter-spacing: -0.02em;
    background: linear-gradient(135deg, #fff8f0 0%, var(--amber) 55%, var(--rose) 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    margin-bottom: 8px;
  }

  .lead {
    font-size: 14.2px;
    line-height: 1.55;
    color: var(--muted);
    max-width: 360px;
    margin: 0 auto;
  }

  /* Glass Panels */
  .glass-panel {
    background: var(--glass);
    border: 1px solid var(--border);
    border-radius: 24px;
    padding: 16px;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    box-shadow: 0 18px 40px rgba(4, 2, 12, 0.36);
    animation: fadeSlide 0.6s ease;
  }

  .panel-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .panel-label {
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--amber);
  }

  .panel-sub {
    font-size: 11.5px;
    color: var(--muted);
  }

  /* Animated Ghibli Short Reel */
  .reel-wrap {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 4;
    border-radius: 22px;
    overflow: hidden;
    background: #120e24;
    border: 1px solid rgba(247, 197, 136, 0.4);
    box-shadow: 0 22px 46px rgba(4, 2, 14, 0.55);
    user-select: none;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }

  .reel-progress {
    position: absolute;
    top: 12px;
    left: 12px;
    right: 12px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
    z-index: 6;
  }

  .track {
    height: 3px;
    background: rgba(255, 255, 255, 0.25);
    border-radius: 999px;
    overflow: hidden;
  }

  .fill {
    height: 100%;
    width: 0%;
    background: linear-gradient(90deg, var(--amber), #fff);
    border-radius: 999px;
    transition: width 0.08s linear;
  }

  .reel-controls {
    position: absolute;
    top: 24px;
    left: 12px;
    right: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 6;
    pointer-events: none;
  }

  .scene-badge {
    background: rgba(11, 9, 26, 0.62);
    border: 1px solid rgba(247, 197, 136, 0.45);
    color: var(--amber);
    font-size: 11.5px;
    font-weight: 600;
    padding: 5px 12px;
    border-radius: 999px;
    backdrop-filter: blur(8px);
  }

  .play-btn {
    pointer-events: auto;
    background: rgba(11, 9, 26, 0.62);
    border: 1px solid rgba(255, 255, 255, 0.28);
    color: #fff;
    font-size: 11.5px;
    font-weight: 600;
    padding: 5px 12px;
    border-radius: 999px;
    cursor: pointer;
    backdrop-filter: blur(8px);
    -webkit-tap-highlight-color: transparent;
  }

  .slides {
    position: relative;
    width: 100%;
    height: 100%;
  }

  .slide {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity 1s ease-in-out;
    overflow: hidden;
  }

  .slide.active {
    opacity: 1;
    z-index: 2;
  }

  .slide img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 22%;
    display: block;
    will-change: transform;
  }

  .slide.active[data-motion="walk-glide"] img { animation: walkGlide 5.2s ease-in-out forwards; }
  .slide.active[data-motion="chai-sway"] img { animation: chaiSway 5.2s ease-in-out forwards; }
  .slide.active[data-motion="zoom-out"] img { animation: kenZoomOut 5.2s ease-out forwards; }
  .slide.active[data-motion="hug-breathe"] img { animation: hugBreathe 5.2s ease-in-out forwards; }

  .reel-wrap.paused .slide.active img,
  .reel-wrap.paused .slide.active .fx-layer * {
    animation-play-state: paused !important;
  }

  .fx-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 3;
    overflow: hidden;
  }

  .leaf {
    position: absolute;
    top: -20px;
    font-size: 14px;
    opacity: 0;
    animation: leafDrift 4.8s linear infinite;
  }

  .lamp-glow {
    position: absolute;
    width: 110px;
    height: 110px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 214, 130, 0.42) 0%, transparent 70%);
    animation: lampPulse 2.4s ease-in-out infinite;
  }

  .steam-wisp {
    position: absolute;
    width: 18px;
    height: 44px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 250, 240, 0.55) 0%, transparent 72%);
    filter: blur(4px);
    opacity: 0;
    animation: steamRise 3.2s ease-out infinite;
  }

  .bokeh-dot {
    position: absolute;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 224, 150, 0.85) 0%, transparent 72%);
    animation: twinkle 2.6s ease-in-out infinite;
  }

  .reel-shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      rgba(11, 9, 26, 0.45) 0%,
      rgba(11, 9, 26, 0) 24%,
      rgba(11, 9, 26, 0) 56%,
      rgba(11, 9, 26, 0.92) 100%
    );
    z-index: 3;
    pointer-events: none;
  }

  .reel-motes {
    position: absolute;
    inset: 0;
    z-index: 4;
    pointer-events: none;
    overflow: hidden;
  }

  .mote {
    position: absolute;
    bottom: -14px;
    font-size: 13px;
    opacity: 0;
    animation: moteRise 4.8s ease-in infinite;
  }

  .caption-area {
    position: absolute;
    left: 16px;
    right: 16px;
    bottom: 16px;
    z-index: 6;
    pointer-events: none;
  }

  .caption-step {
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: var(--rose);
    margin-bottom: 4px;
  }

  .caption-line {
    font-size: 14.5px;
    line-height: 1.45;
    font-weight: 500;
    color: #fff8f1;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.7);
  }

  .tap-area {
    position: absolute;
    top: 56px;
    bottom: 0;
    width: 34%;
    z-index: 5;
    cursor: pointer;
  }
  .tap-left { left: 0; }
  .tap-right { right: 0; }

  .thumbs {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    margin-top: 12px;
  }

  .thumb {
    border: 1.5px solid rgba(255, 255, 255, 0.14);
    border-radius: 13px;
    overflow: hidden;
    padding: 0;
    height: 52px;
    cursor: pointer;
    background: #141028;
    opacity: 0.5;
    transition: all 0.22s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .thumb.active {
    opacity: 1;
    border-color: var(--amber);
    box-shadow: 0 0 14px rgba(247, 197, 136, 0.32);
    transform: translateY(-2px);
  }

  .thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 22%;
    display: block;
  }

  /* Leave Work Stress Bubbles */
  .peace-bar-wrap {
    height: 7px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.1);
    overflow: hidden;
    margin-bottom: 12px;
  }

  .peace-bar {
    height: 100%;
    width: 0%;
    border-radius: 999px;
    background: linear-gradient(90deg, var(--rose), var(--amber));
    transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .worry-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 9px;
  }

  .worry-chip {
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: rgba(255, 255, 255, 0.05);
    color: var(--cream);
    border-radius: 14px;
    padding: 11px 10px;
    font-size: 13.2px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.22s ease;
    text-align: center;
    -webkit-tap-highlight-color: transparent;
  }

  .worry-chip:active {
    transform: scale(0.96);
  }

  .worry-chip.cleared {
    background: rgba(247, 197, 136, 0.14);
    border-color: rgba(247, 197, 136, 0.5);
    color: var(--amber);
  }

  .peace-msg {
    margin-top: 10px;
    font-size: 12.8px;
    color: var(--amber);
    text-align: center;
    min-height: 18px;
  }

  /* Mood Chat Bubble */
  .mood-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .mood-pill {
    flex: 1 1 calc(50% - 4px);
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: rgba(255, 255, 255, 0.05);
    color: var(--cream);
    border-radius: 999px;
    padding: 10px 12px;
    font-size: 13.5px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .mood-pill.selected {
    background: linear-gradient(135deg, rgba(246, 166, 184, 0.28), rgba(247, 197, 136, 0.24));
    border-color: var(--amber);
    color: #fff;
    box-shadow: 0 6px 18px rgba(246, 166, 184, 0.18);
  }

  .chat-bubble {
    margin-top: 12px;
    background: rgba(255, 245, 234, 0.09);
    border: 1px solid rgba(246, 166, 184, 0.35);
    border-radius: 18px 18px 18px 6px;
    padding: 13px 14px;
    display: none;
    animation: fadeSlide 0.28s ease;
  }

  .chat-bubble.visible {
    display: block;
  }

  .chat-sender {
    font-size: 11px;
    font-weight: 700;
    color: var(--rose);
    margin-bottom: 5px;
    letter-spacing: 0.04em;
  }

  .chat-text {
    font-size: 13.8px;
    line-height: 1.55;
    color: var(--cream);
  }

  /* Comfort Pass Ticket */
  .ticket {
    position: relative;
    background: linear-gradient(135deg, rgba(247, 197, 136, 0.16) 0%, rgba(246, 166, 184, 0.12) 100%);
    border: 1.5px dashed rgba(247, 197, 136, 0.55);
    border-radius: 22px;
    padding: 18px 18px 16px;
    text-align: center;
    overflow: hidden;
  }

  .ticket::before,
  .ticket::after {
    content: "";
    position: absolute;
    top: 50%;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--bg-mid);
    transform: translateY(-50%);
  }

  .ticket::before { left: -10px; }
  .ticket::after { right: -10px; }

  .ticket-kicker {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--amber);
    margin-bottom: 6px;
  }

  .ticket-title {
    font-size: 17px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 5px;
  }

  .ticket-desc {
    font-size: 13.2px;
    color: var(--muted);
    line-height: 1.45;
    margin-bottom: 14px;
  }

  .ticket-btn {
    width: 100%;
    border: none;
    border-radius: 14px;
    padding: 13px 16px;
    font-size: 14.5px;
    font-weight: 700;
    color: #1c1024;
    background: linear-gradient(135deg, var(--amber) 0%, #ffd8b0 100%);
    box-shadow: 0 10px 24px rgba(247, 197, 136, 0.28);
    cursor: pointer;
    transition: transform 0.12s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .ticket-btn:active {
    transform: scale(0.97);
  }

  /* Bottom Navigation Pills */
  .bottom-nav {
    display: flex;
    justify-content: center;
    gap: 10px;
    flex-wrap: wrap;
    padding-top: 4px;
  }

  .nav-pill {
    text-decoration: none;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--cream);
    background: rgba(255, 255, 255, 0.07);
    border: 1px solid rgba(255, 255, 255, 0.15);
    padding: 9px 15px;
    border-radius: 999px;
    transition: background 0.2s ease;
  }

  .credit {
    text-align: center;
    font-size: 12px;
    color: rgba(255, 236, 222, 0.55);
    padding-top: 2px;
  }

  .floating-heart {
    position: fixed;
    font-size: 20px;
    pointer-events: none;
    z-index: 99;
    animation: floatUp 1.8s ease-out forwards;
  }

  @keyframes fadeSlide {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes twinkle {
    0%, 100% { opacity: 0.25; transform: scale(0.85); }
    50% { opacity: 0.95; transform: scale(1.25); }
  }

  @keyframes walkGlide {
    0% { transform: scale(1.04) translate3d(0, 1%, 0); }
    25% { transform: scale(1.06) translate3d(-0.6%, 0.2%, 0); }
    50% { transform: scale(1.08) translate3d(0, 0.8%, 0); }
    75% { transform: scale(1.1) translate3d(0.6%, 0, 0); }
    100% { transform: scale(1.12) translate3d(0, -1%, 0); }
  }

  @keyframes chaiSway {
    0% { transform: scale(1.07) translate3d(-1.5%, 0.4%, 0); }
    50% { transform: scale(1.09) translate3d(0.5%, -0.4%, 0); }
    100% { transform: scale(1.05) translate3d(1.8%, -0.8%, 0); }
  }

  @keyframes kenZoomOut {
    0% { transform: scale(1.11) translate3d(0, -1%, 0); }
    100% { transform: scale(1) translate3d(0, 0, 0); }
  }

  @keyframes hugBreathe {
    0% { transform: scale(1.02) translate3d(0, 0.8%, 0); }
    50% { transform: scale(1.07) translate3d(0, -0.4%, 0); }
    100% { transform: scale(1.05) translate3d(0, -1%, 0); }
  }

  @keyframes leafDrift {
    0% { transform: translate3d(0, 0, 0) rotate(0deg); opacity: 0; }
    15% { opacity: 0.85; }
    85% { opacity: 0.7; }
    100% { transform: translate3d(42px, 340px, 0) rotate(220deg); opacity: 0; }
  }

  @keyframes lampPulse {
    0%, 100% { transform: scale(0.92); opacity: 0.45; }
    50% { transform: scale(1.18); opacity: 0.85; }
  }

  @keyframes steamRise {
    0% { transform: translateY(0) scaleX(0.9); opacity: 0; }
    30% { opacity: 0.65; }
    100% { transform: translateY(-65px) scaleX(1.35); opacity: 0; }
  }

  @keyframes moteRise {
    0% { transform: translateY(0) scale(0.8); opacity: 0; }
    20% { opacity: 0.78; }
    85% { opacity: 0.45; }
    100% { transform: translateY(-340px) scale(1.2); opacity: 0; }
  }

  @keyframes floatUp {
    0% { opacity: 1; transform: translateY(0) scale(1); }
    100% { opacity: 0; transform: translateY(-130px) scale(1.4); }
  }
`;

const GHIBLI_REEL = [
  {
    src: '/sakshi-evening-walk-ghibli.jpg',
    alt: 'Ghibli illustration of Bibul and Sakshi walking hand in hand under evening streetlamps',
    tag: '🌙 Evening Stroll',
    step: 'Scene 1 of 4 • Leaving Work Behind',
    caption: 'First rule after PNB closes: leave every worry at the gate and take my hand. 💛',
    motion: 'walk-glide',
    fx: `
      <div class="lamp-glow" style="top:30%;left:6%;"></div>
      <div class="lamp-glow" style="top:38%;right:2%;animation-delay:1.1s;"></div>
      <span class="leaf" style="left:18%;animation-delay:0s;">🍃</span>
      <span class="leaf" style="left:58%;animation-delay:1.6s;">🍂</span>
      <span class="leaf" style="left:78%;animation-delay:2.9s;">🍃</span>
    `,
  },
  {
    src: '/sakshi-evening-couple-ghibli.jpg',
    alt: 'Ghibli illustration of Bibul and Sakshi enjoying evening chai under fairy lights',
    tag: '☕ Sunset Chai',
    step: 'Scene 2 of 4 • Warmth & Talks',
    caption: 'Warm chai, golden balcony lights, and listening to every story from your day. ✨',
    motion: 'chai-sway',
    fx: `
      <div class="steam-wisp" style="bottom:32%;left:44%;animation-delay:0s;"></div>
      <div class="steam-wisp" style="bottom:28%;left:62%;animation-delay:1.3s;"></div>
      <div class="bokeh-dot" style="top:12%;left:26%;animation-delay:0.2s;"></div>
      <div class="bokeh-dot" style="top:10%;left:52%;animation-delay:1.2s;"></div>
      <div class="bokeh-dot" style="top:18%;left:78%;animation-delay:0.7s;"></div>
    `,
  },
  {
    src: '/sakshi-evening-cozy-ghibli.jpg',
    alt: 'Ghibli illustration of Sakshi relaxing comfortably in her floral sweater with a warm mug',
    tag: '🧸 Cozy Sweater Mode',
    step: 'Scene 3 of 4 • Pure Comfort',
    caption: 'Now curl up in your comfiest sweater and breathe—you did wonderfully today. 🌸',
    motion: 'zoom-out',
    fx: `
      <div class="steam-wisp" style="bottom:34%;left:58%;animation-delay:0.3s;"></div>
      <div class="bokeh-dot" style="top:14%;left:22%;animation-delay:0.5s;"></div>
      <div class="bokeh-dot" style="top:16%;left:45%;animation-delay:1.4s;"></div>
    `,
  },
  {
    src: '/sakshi-evening-hug-ghibli.jpg',
    alt: 'Ghibli illustration of Bibul and Sakshi in a peaceful warm evening hug',
    tag: '🤗 Home In My Arms',
    step: 'Scene 4 of 4 • Peace & Rest',
    caption: 'Rest your head right here—all tiredness is officially waived for the night. ❤️',
    motion: 'hug-breathe',
    fx: `
      <div class="bokeh-dot" style="top:14%;left:18%;animation-delay:0.2s;"></div>
      <div class="bokeh-dot" style="top:12%;left:48%;animation-delay:1.1s;"></div>
      <div class="lamp-glow" style="top:45%;left:5%;animation-delay:0.4s;"></div>
    `,
  },
];

/**
 * Page 3 (GET /api/sakshi/evening): Moonlit glassmorphic evening unwind page with Ghibli-only animated reel.
 * @returns {string}
 */
export function renderEveningPage() {
  const music = renderMusicWidget({ theme: 'evening' });
  const slidesMarkup = GHIBLI_REEL.map(
    (slide, idx) => `
      <div class="slide${idx === 0 ? ' active' : ''}" data-motion="${slide.motion}">
        <img src="${slide.src}" alt="${slide.alt}" loading="${idx === 0 ? 'eager' : 'lazy'}" />
        <div class="fx-layer" aria-hidden="true">${slide.fx}</div>
      </div>`
  ).join('');

  const progressMarkup = GHIBLI_REEL.map(
    (_, idx) => `
      <div class="track">
        <div class="fill" data-fill="${idx}"></div>
      </div>`
  ).join('');

  const thumbsMarkup = GHIBLI_REEL.map(
    (slide, idx) => `
      <button class="thumb${idx === 0 ? ' active' : ''}" type="button" data-thumb="${idx}" aria-label="Scene ${idx + 1}">
        <img src="${slide.src}" alt="" />
      </button>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta property="og:title" content="Good Evening, Sakshi 🌙❤️" />
  <meta property="og:description" content="A cozy moonlit Ghibli story reel & evening unwind space from Bibul after PNB." />
  <meta property="og:image" content="https://sakshidhiman.indiasouthcentral.cloudapp.azure.com/sakshi-evening-walk-ghibli.jpg" />
  <title>Good Evening, Sakshi 🌙❤️ | Unwind Space</title>
  ${music.head}
  <style>${EVENING_STYLES}${music.styles}</style>
</head>
<body>
  <div class="sky" aria-hidden="true">
    <span class="star" style="width:3px;height:3px;top:9%;left:14%;animation-delay:0s"></span>
    <span class="star" style="width:4px;height:4px;top:17%;left:84%;animation-delay:1.1s"></span>
    <span class="star" style="width:2.5px;height:2.5px;top:36%;left:7%;animation-delay:2.2s"></span>
    <span class="star" style="width:3.5px;height:3.5px;top:54%;left:92%;animation-delay:0.7s"></span>
    <span class="star" style="width:3px;height:3px;top:76%;left:18%;animation-delay:1.9s"></span>
    <span class="star" style="width:4px;height:4px;top:88%;left:79%;animation-delay:2.9s"></span>
  </div>

  <main class="shell">
    <header class="top-header">
      <span class="moon-pill">🌙 After-Hours Sanctuary</span>
      <h1>Good Evening, Sakshi</h1>
      <p class="lead">You handled another busy day at PNB with so much grace. Put your phone on cozy mode—tonight is all rest &amp; warmth.</p>
    </header>

    <section class="glass-panel">
      <div class="panel-top">
        <span class="panel-label">✨ Tonight's Ghibli Short</span>
        <span class="panel-sub">Tap sides to skip</span>
      </div>

      <div class="reel-wrap" id="reelWrap">
        <div class="reel-progress">${progressMarkup}</div>

        <div class="reel-controls">
          <span class="scene-badge" id="sceneTag">${GHIBLI_REEL[0].tag}</span>
          <button class="play-btn" id="playToggle" type="button">⏸ Pause</button>
        </div>

        <div class="slides">${slidesMarkup}</div>
        <div class="reel-shade"></div>

        <div class="reel-motes" aria-hidden="true">
          <span class="mote" style="left:15%;animation-delay:0s">✨</span>
          <span class="mote" style="left:46%;animation-delay:1.4s">💛</span>
          <span class="mote" style="left:75%;animation-delay:2.6s">✨</span>
          <span class="mote" style="left:88%;animation-delay:0.9s">🌙</span>
        </div>

        <div class="tap-area tap-left" id="tapLeft" aria-label="Previous scene"></div>
        <div class="tap-area tap-right" id="tapRight" aria-label="Next scene"></div>

        <div class="caption-area">
          <div class="caption-step" id="sceneStep">${GHIBLI_REEL[0].step}</div>
          <p class="caption-line" id="sceneCaption">${GHIBLI_REEL[0].caption}</p>
        </div>
      </div>

      <div class="thumbs">${thumbsMarkup}</div>
    </section>

    <section class="glass-panel">
      <div class="panel-top">
        <span class="panel-label">🫧 Tap to Drop Work Stress</span>
        <span class="panel-sub" id="peacePct">Peace: 0%</span>
      </div>
      <div class="peace-bar-wrap">
        <div class="peace-bar" id="peaceBar"></div>
      </div>
      <div class="worry-grid">
        <button class="worry-chip" type="button" data-orig="🏦 Long Queues">🏦 Long Queues</button>
        <button class="worry-chip" type="button" data-orig="📄 Endless Files">📄 Endless Files</button>
        <button class="worry-chip" type="button" data-orig="🦶 Tired Feet">🦶 Tired Feet</button>
        <button class="worry-chip" type="button" data-orig="⏰ Branch Rush">⏰ Branch Rush</button>
      </div>
      <p class="peace-msg" id="peaceMsg">Tap each chip to leave today's tiredness at the door.</p>
    </section>

    <section class="glass-panel">
      <div class="panel-top">
        <span class="panel-label">💭 How Are You Feeling?</span>
        <span class="panel-sub">Bibul is listening</span>
      </div>
      <div class="mood-pills">
        <button class="mood-pill" type="button" data-mood="sleepy">😴 Super Tired</button>
        <button class="mood-pill" type="button" data-mood="drained">🫠 Long Day</button>
        <button class="mood-pill" type="button" data-mood="proud">🏆 Crushed It</button>
        <button class="mood-pill" type="button" data-mood="hug">🤗 Need Hugs</button>
      </div>
      <div class="chat-bubble" id="chatBubble" aria-live="polite">
        <div class="chat-sender">Bibul ❤️ &bull; Just now</div>
        <p class="chat-text" id="chatText"></p>
      </div>
    </section>

    <section class="ticket">
      <div class="ticket-kicker">🎟️ Tonight's Comfort Pass</div>
      <h2 class="ticket-title" id="ticketTitle">Unlimited Warm Hugs &amp; Chai</h2>
      <p class="ticket-desc" id="ticketDesc">Redeemable immediately after work—no expiry, zero effort required from you.</p>
      <button class="ticket-btn" id="ticketBtn" type="button">Flip Next Comfort Pass ✨</button>
    </section>

    <nav class="bottom-nav" aria-label="Other pages">
      <a class="nav-pill" href="/api/sakshi">☀️ Morning Welcome</a>
      <a class="nav-pill" href="/api/sakshi/surprise">💌 Morning Surprise</a>
    </nav>

    <p class="credit">Made with love by Bibul &bull; Rest well tonight, Sakshi</p>
  </main>

  <script>
    const SCENES = ${JSON.stringify(
      GHIBLI_REEL.map(({ tag, step, caption }) => ({ tag, step, caption }))
    )};
    const DURATION = 4800;
    const TICK = 60;

    const reelWrap = document.getElementById('reelWrap');
    const slideEls = Array.from(document.querySelectorAll('.slide'));
    const fillEls = Array.from(document.querySelectorAll('.fill'));
    const thumbEls = Array.from(document.querySelectorAll('.thumb'));
    const tagEl = document.getElementById('sceneTag');
    const stepEl = document.getElementById('sceneStep');
    const captionEl = document.getElementById('sceneCaption');
    const playToggle = document.getElementById('playToggle');

    let idx = 0;
    let elapsed = 0;
    let paused = false;

    function goToScene(next) {
      idx = (next + slideEls.length) % slideEls.length;
      elapsed = 0;
      slideEls.forEach((el, i) => el.classList.toggle('active', i === idx));
      thumbEls.forEach((el, i) => el.classList.toggle('active', i === idx));
      fillEls.forEach((el, i) => {
        el.style.width = i < idx ? '100%' : '0%';
      });
      tagEl.textContent = SCENES[idx].tag;
      stepEl.textContent = SCENES[idx].step;
      captionEl.textContent = SCENES[idx].caption;
    }

    setInterval(() => {
      if (paused) return;
      elapsed += TICK;
      fillEls[idx].style.width = Math.min(100, (elapsed / DURATION) * 100) + '%';
      if (elapsed >= DURATION) goToScene(idx + 1);
    }, TICK);

    playToggle.addEventListener('click', () => {
      paused = !paused;
      reelWrap.classList.toggle('paused', paused);
      playToggle.textContent = paused ? '▶ Play' : '⏸ Pause';
    });

    document.getElementById('tapLeft').addEventListener('click', () => goToScene(idx - 1));
    document.getElementById('tapRight').addEventListener('click', () => goToScene(idx + 1));
    thumbEls.forEach((btn, i) => btn.addEventListener('click', () => goToScene(i)));

    function burst(x, y) {
      const icons = ['✨', '💛', '🌙', '❤️', '🌸'];
      for (let i = 0; i < 6; i++) {
        const node = document.createElement('span');
        node.className = 'floating-heart';
        node.textContent = icons[Math.floor(Math.random() * icons.length)];
        node.style.left = (x + (Math.random() * 84 - 42)) + 'px';
        node.style.top = (y - 8) + 'px';
        document.body.appendChild(node);
        setTimeout(() => node.remove(), 1800);
      }
    }

    const worryChips = Array.from(document.querySelectorAll('.worry-chip'));
    const peaceBar = document.getElementById('peaceBar');
    const peacePct = document.getElementById('peacePct');
    const peaceMsg = document.getElementById('peaceMsg');

    worryChips.forEach((chip) => {
      chip.addEventListener('click', (e) => {
        const nowCleared = !chip.classList.contains('cleared');
        chip.classList.toggle('cleared', nowCleared);
        chip.textContent = nowCleared ? '✨ Cleared!' : chip.dataset.orig;
        const done = worryChips.filter((c) => c.classList.contains('cleared')).length;
        const pct = Math.round((done / worryChips.length) * 100);
        peaceBar.style.width = pct + '%';
        peacePct.textContent = 'Peace: ' + pct + '%';
        peaceMsg.textContent =
          done === worryChips.length
            ? 'All work stress cleared—100% cozy evening unlocked! 🌙💛'
            : 'Nice! Keep tapping to shake off the rest of the day.';
        if (nowCleared) {
          const r = chip.getBoundingClientRect();
          burst(e.clientX || r.left + r.width / 2, e.clientY || r.top);
        }
      });
    });

    const REPLIES = {
      sleepy: "Go wash your face with warm water, slip into your softest pajamas, and curl up—no more effort needed tonight, jaan. 💛",
      drained: "Those long PNB rush hours take a lot out of you, yet you always stay so strong. Lean on me tonight—I've got you. 🌙❤️",
      proud: "Look at my star banker shining again! I'm endlessly proud of you—now celebrate by doing absolutely nothing stressful tonight. ✨",
      hug: "Closing my eyes and sending you the warmest, tightest hug right now—and saving a real one with forehead kisses just for you. 🤗❤️",
    };

    const moodPills = Array.from(document.querySelectorAll('.mood-pill'));
    const chatBubble = document.getElementById('chatBubble');
    const chatText = document.getElementById('chatText');

    moodPills.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        moodPills.forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        chatText.textContent = REPLIES[btn.dataset.mood];
        chatBubble.classList.add('visible');
        const r = btn.getBoundingClientRect();
        burst(e.clientX || r.left + r.width / 2, e.clientY || r.top);
      });
    });

    const PASSES = [
      {
        title: 'Unlimited Warm Hugs & Chai',
        desc: 'Redeemable immediately after work—no expiry, zero effort required from you.',
      },
      {
        title: '15-Min Head & Shoulder Massage',
        desc: 'Full relaxation mode while Bibul takes care of everything else tonight.',
      },
      {
        title: 'Your Favorite Dinner / Treat',
        desc: 'Whatever comfort food you are craving after the bank shift—my treat!',
      },
      {
        title: 'Uninterrupted Story Time',
        desc: 'Tell me every funny, chaotic, or tiring moment from PNB—I am all ears.',
      },
    ];
    let passIdx = 0;
    const ticketTitle = document.getElementById('ticketTitle');
    const ticketDesc = document.getElementById('ticketDesc');
    const ticketBtn = document.getElementById('ticketBtn');

    ticketBtn.addEventListener('click', (e) => {
      passIdx = (passIdx + 1) % PASSES.length;
      ticketTitle.textContent = PASSES[passIdx].title;
      ticketDesc.textContent = PASSES[passIdx].desc;
      const r = ticketBtn.getBoundingClientRect();
      burst(e.clientX || r.left + r.width / 2, e.clientY || r.top);
    });
  </script>
  ${music.markup}
</body>
</html>`;
}
