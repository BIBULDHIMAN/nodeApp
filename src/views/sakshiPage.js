import { renderMusicWidget } from './musicWidget.js';

const SHARED_STYLES = `
  :root {
    --pnb-maroon: #7a1c33;
    --pnb-maroon-dark: #541021;
    --pnb-gold: #d4af37;
    --cream: #fffaf3;
    --blush: #fdebe4;
    --ink: #2b1d21;
    --muted: #6e585e;
    --card: #ffffff;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    min-height: 100vh;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background: linear-gradient(165deg, var(--cream) 0%, var(--blush) 100%);
    color: var(--ink);
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 18px 14px 76px;
    overflow-x: hidden;
  }

  .container {
    width: 100%;
    max-width: 440px;
    position: relative;
    z-index: 1;
  }

  .card {
    background: var(--card);
    border-radius: 26px;
    overflow: hidden;
    box-shadow: 0 20px 48px rgba(122, 28, 51, 0.15);
    border: 1px solid rgba(212, 175, 55, 0.4);
    animation: fadeIn 0.35s ease;
  }

  .hero {
    background: linear-gradient(135deg, var(--pnb-maroon) 0%, var(--pnb-maroon-dark) 100%);
    color: #fff;
    padding: 26px 22px 22px;
    text-align: center;
    position: relative;
  }

  .hero::after {
    content: "";
    display: block;
    height: 4px;
    width: 100%;
    background: linear-gradient(90deg, transparent, var(--pnb-gold), transparent);
    position: absolute;
    bottom: 0;
    left: 0;
  }

  .badge {
    display: inline-block;
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #fce9b8;
    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(212, 175, 55, 0.45);
    padding: 5px 12px;
    border-radius: 999px;
    margin-bottom: 12px;
    font-weight: 600;
  }

  h1 {
    font-size: 26px;
    line-height: 1.2;
    font-weight: 700;
    margin-bottom: 8px;
  }

  .subtitle {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.9);
    line-height: 1.5;
  }

  .content {
    padding: 20px 18px 24px;
  }

  .portrait-wrap {
    margin-bottom: 20px;
    border-radius: 20px;
    overflow: hidden;
    border: 2.5px solid rgba(212, 175, 55, 0.7);
    box-shadow: 0 14px 32px rgba(122, 28, 51, 0.18);
    background: #fdf6ee;
    position: relative;
  }

  .portrait-wrap img {
    display: block;
    width: 100%;
    height: auto;
  }

  .portrait-tag {
    position: absolute;
    top: 12px;
    right: 12px;
    background: rgba(122, 28, 51, 0.88);
    color: #fff6df;
    font-size: 11.5px;
    font-weight: 600;
    padding: 5px 11px;
    border-radius: 999px;
    border: 1px solid rgba(212, 175, 55, 0.7);
    backdrop-filter: blur(4px);
  }

  .portrait-caption {
    text-align: center;
    font-size: 13px;
    color: var(--pnb-maroon);
    font-weight: 600;
    padding: 10px 12px;
    background: linear-gradient(90deg, #fff8ef, #fdf1ea, #fff8ef);
    border-top: 1px solid rgba(212, 175, 55, 0.4);
  }

  .statement {
    background: #fff9f2;
    border: 1px solid rgba(212, 175, 55, 0.4);
    border-radius: 16px;
    padding: 14px 16px;
    margin-bottom: 20px;
  }

  .statement-title {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--pnb-maroon);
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
    border-top: 1px dashed rgba(122, 28, 51, 0.14);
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
    color: var(--pnb-maroon);
  }

  .letter {
    font-size: 15.5px;
    line-height: 1.72;
    color: var(--ink);
    margin-bottom: 18px;
  }

  .letter p + p {
    margin-top: 12px;
  }

  .signature {
    font-weight: 700;
    color: var(--pnb-maroon);
    font-size: 16px;
    margin-bottom: 18px;
  }

  .checklist {
    background: #fff9f2;
    border: 1px solid rgba(212, 175, 55, 0.4);
    border-radius: 16px;
    padding: 14px 16px;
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
    width: 18px;
    height: 18px;
    accent-color: var(--pnb-maroon);
    cursor: pointer;
  }

  .check-item.checked span {
    color: var(--pnb-maroon);
    font-weight: 600;
  }

  .btn {
    display: block;
    width: 100%;
    text-align: center;
    text-decoration: none;
    border: none;
    border-radius: 14px;
    padding: 14px 18px;
    font-size: 15px;
    font-weight: 600;
    color: #fff;
    background: linear-gradient(135deg, var(--pnb-maroon) 0%, var(--pnb-maroon-dark) 100%);
    box-shadow: 0 8px 20px rgba(122, 28, 51, 0.25);
    cursor: pointer;
    transition: transform 0.12s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .btn:active {
    transform: scale(0.98);
  }

  .cta-wrap {
    text-align: center;
  }

  .cta-hint {
    display: inline-block;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--pnb-maroon);
    margin-bottom: 8px;
    animation: bobDown 1.4s ease-in-out infinite;
  }

  .btn-cta {
    position: relative;
    overflow: hidden;
    animation: pulseGlow 2.1s ease-in-out infinite;
  }

  .btn-cta::after {
    content: "";
    position: absolute;
    top: 0;
    left: -120%;
    width: 60%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 246, 214, 0.35), transparent);
    transform: skewX(-20deg);
    animation: shimmer 2.8s ease-in-out infinite;
  }

  .btn-arrow {
    display: inline-block;
    animation: nudgeRight 1.3s ease-in-out infinite;
  }

  .surprise-box {
    margin-top: 14px;
    background: #fdf2f4;
    border-left: 4px solid var(--pnb-maroon);
    border-radius: 12px;
    padding: 13px 14px;
    font-size: 14px;
    line-height: 1.5;
    color: var(--pnb-maroon-dark);
    display: none;
    animation: fadeIn 0.25s ease;
  }

  .surprise-box.visible {
    display: block;
  }

  .back-link {
    display: inline-block;
    margin-top: 16px;
    font-size: 13.5px;
    font-weight: 600;
    color: var(--pnb-maroon);
    text-decoration: none;
  }

  .footer {
    text-align: center;
    font-size: 12px;
    color: var(--muted);
    margin-top: 14px;
  }

  .floating-heart {
    position: fixed;
    font-size: 20px;
    pointer-events: none;
    z-index: 99;
    animation: floatUp 1.8s ease-out forwards;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes floatUp {
    0% { opacity: 1; transform: translateY(0) scale(1); }
    100% { opacity: 0; transform: translateY(-130px) scale(1.4); }
  }

  @keyframes bobDown {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(4px); }
  }

  @keyframes pulseGlow {
    0%, 100% {
      transform: scale(1);
      box-shadow: 0 8px 20px rgba(122, 28, 51, 0.28);
    }
    50% {
      transform: scale(1.02);
      box-shadow: 0 12px 28px rgba(122, 28, 51, 0.42), 0 0 0 4px rgba(212, 175, 55, 0.25);
    }
  }

  @keyframes shimmer {
    0% { left: -120%; }
    55%, 100% { left: 160%; }
  }

  @keyframes nudgeRight {
    0%, 100% { transform: translateX(0); }
    50% { transform: translateX(4px); }
  }
`;

function wrapDocument({ title, ogTitle, ogDescription, ogImage, body }) {
  const music = renderMusicWidget({ theme: 'morning' });
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta property="og:title" content="${ogTitle}" />
  <meta property="og:description" content="${ogDescription}" />
  <meta property="og:image" content="${ogImage}" />
  <title>${title}</title>
  ${music.head}
  <style>${SHARED_STYLES}${music.styles}</style>
</head>
<body>
  <main class="container">
    ${body}
    <p class="footer">Built with love by Bibul &bull; Just for Sakshi</p>
  </main>
  ${music.markup}
</body>
</html>`;
}

/**
 * Page 1 (GET /api/sakshi): Morning welcome + side-by-side Ghibli portrait + link to Page 2.
 * @returns {string}
 */
export function renderSakshiPage() {
  return wrapDocument({
    title: 'Good Morning, Sakshi ❤️ | From Bibul',
    ogTitle: 'Good Morning, Sakshi ☀️❤️ — From Bibul',
    ogDescription: 'A warm morning note before your day at Punjab National Bank begins.',
    ogImage: 'https://sakshidhiman.indiasouthcentral.cloudapp.azure.com/sakshi-bibul.jpg',
    body: `
      <section class="card">
        <header class="hero">
          <span class="badge">PNB Star Banker &bull; Morning Edition</span>
          <h1>Good Morning, Sakshi ☀️❤️</h1>
          <p class="subtitle">Before a busy day at Punjab National Bank begins — a warm morning note from Bibul.</p>
        </header>

        <div class="content">
          <figure class="portrait-wrap">
            <span class="portrait-tag">💍 Bibul &amp; Sakshi</span>
            <img src="/sakshi-bibul.jpg" alt="Ghibli-style illustration of Bibul and Sakshi" />
            <figcaption class="portrait-caption">Our Little Morning Sunshine ✨❤️</figcaption>
          </figure>

          <div class="statement">
            <div class="statement-title">
              <span>Morning Care Statement</span>
              <span>💍 Fiancée Special</span>
            </div>
            <div class="row">
              <span class="label">Account Holder</span>
              <span class="value">Sakshi (PNB)</span>
            </div>
            <div class="row">
              <span class="label">Stress Allowed Today</span>
              <span class="value">₹0.00</span>
            </div>
            <div class="row">
              <span class="label">Love &amp; Care Balance</span>
              <span class="value highlight">Unlimited &infin;</span>
            </div>
            <div class="row">
              <span class="label">Approved By</span>
              <span class="value">Bibul ❤️</span>
            </div>
          </div>

          <div class="cta-wrap">
            <span class="cta-hint">👇 Tap here for your surprise ✨</span>
            <a class="btn btn-cta" href="/api/sakshi/surprise">Open Your Morning Surprise 💌 <span class="btn-arrow">&rarr;</span></a>
            <a class="back-link" href="/api/sakshi/evening" style="margin-top: 14px;">🌙 Back from PNB? Open Evening Unwind &rarr;</a>
          </div>
        </div>
      </section>
    `,
  });
}

/**
 * Page 2 (GET /api/sakshi/surprise): Forehead-kiss Ghibli illustration + heartfelt message + checklist.
 * @returns {string}
 */
export function renderSurprisePage() {
  return wrapDocument({
    title: 'Your Morning Surprise ❤️ | Bibul & Sakshi',
    ogTitle: 'For My Forever Fiancée 💍❤️',
    ogDescription: 'A forehead kiss & morning message from Bibul.',
    ogImage: 'https://sakshidhiman.indiasouthcentral.cloudapp.azure.com/sakshi-bibul-kiss.jpg',
    body: `
      <section class="card">
        <header class="hero">
          <span class="badge">For My Forever Fiancée 💍</span>
          <h1>Just For You, Sakshi ❤️</h1>
          <p class="subtitle">A tiny forehead kiss &amp; warm wish before you conquer the day.</p>
        </header>

        <div class="content">
          <figure class="portrait-wrap">
            <span class="portrait-tag">🥰 Forever Us</span>
            <img src="/sakshi-bibul-kiss.jpg" alt="Ghibli-style forehead kiss illustration of Bibul and Sakshi" />
            <figcaption class="portrait-caption">Always in your corner, today and forever ❤️</figcaption>
          </figure>

          <div class="letter">
            <p>
              Good morning, my love! Before the branch rush, endless queues, and numbers at
              <strong>Punjab National Bank</strong> start today, I wanted this to be the very first smile on your phone.
            </p>
            <p>
              I'm so proud of how gracefully you handle every busy day. Have a proper breakfast, stay hydrated,
              don't let branch stress steal your peace, and remember — no matter how hectic the day gets,
              I'm always right beside you, cheering for you today and forever.
            </p>
          </div>

          <div class="checklist">
            <div class="statement-title">
              <span>Before Leaving for PNB</span>
              <span>☀️ 3 Quick Things</span>
            </div>
            <label class="check-item"><input type="checkbox" /> <span>Had a good breakfast 🥐</span></label>
            <label class="check-item"><input type="checkbox" /> <span>Water bottle packed 💧</span></label>
            <label class="check-item"><input type="checkbox" /> <span>Know Bibul loves you endlessly ❤️</span></label>
          </div>

          <p class="signature">Always &amp; forever yours,<br />Bibul ❤️</p>

          <button class="btn" id="surpriseBtn" type="button">Tap for Today's Morning Credit ☀️</button>
          <div class="surprise-box" id="surpriseBox" aria-live="polite"></div>

          <a class="back-link" href="/api/sakshi">&larr; Back to First Page</a>
        </div>
      </section>

      <script>
        const notes = [
          "Morning Credit: 1,000 hugs & a smile to carry through your whole shift at PNB. ❤️",
          "Reminder from Bibul: Drink plenty of water today and take short breathers! 💧",
          "You're the prettiest & strongest banker in the world — so lucky to call you my fiancée. 💍",
          "Interest rate on my love for you: 100% compounded every single morning, forever. ✨",
          "No matter how long the queue at the bank is, I'm always waiting happily at the end of your day. 🥰"
        ];

        let index = 0;
        const btn = document.getElementById("surpriseBtn");
        const box = document.getElementById("surpriseBox");

        function spawnHearts(x, y) {
          const icons = ["❤️", "💖", "☀️", "✨", "🥰"];
          for (let i = 0; i < 6; i++) {
            const el = document.createElement("span");
            el.className = "floating-heart";
            el.textContent = icons[i % icons.length];
            el.style.left = (x + (Math.random() * 80 - 40)) + "px";
            el.style.top = (y - 10) + "px";
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 1800);
          }
        }

        document.querySelectorAll(".check-item input").forEach((input) => {
          input.addEventListener("change", (event) => {
            input.closest(".check-item").classList.toggle("checked", input.checked);
            if (input.checked) {
              const rect = input.getBoundingClientRect();
              spawnHearts(rect.left + 12, rect.top);
            }
          });
        });

        btn.addEventListener("click", (event) => {
          box.textContent = notes[index];
          box.classList.add("visible");
          index = (index + 1) % notes.length;

          const rect = btn.getBoundingClientRect();
          const x = event.clientX || (rect.left + rect.width / 2);
          const y = event.clientY || rect.top;
          spawnHearts(x, y);
        });
      </script>
    `,
  });
}
