const SONG_URL = '/sakshi-song.mp3';

const GATE_THEMES = {
  morning: {
    backdrop: 'linear-gradient(165deg, rgba(255, 248, 241, 0.96) 0%, rgba(253, 232, 224, 0.98) 100%)',
    cardBg: '#ffffff',
    cardBorder: 'rgba(212, 175, 55, 0.55)',
    cardShadow: '0 24px 60px rgba(122, 28, 51, 0.22)',
    pillBg: 'rgba(122, 28, 51, 0.08)',
    pillBorder: 'rgba(122, 28, 51, 0.22)',
    pillColor: '#7a1c33',
    titleColor: '#541021',
    textColor: '#6e585e',
    btnBg: 'linear-gradient(135deg, #7a1c33 0%, #541021 100%)',
    btnColor: '#ffffff',
    btnShadow: '0 12px 26px rgba(122, 28, 51, 0.34)',
    badge: '☀️ Morning Surprise',
    heading: 'A Warm Note From Bibul 💌',
    sub: 'Keep your sound on—tap below to open with your song.',
    cta: 'Tap to Open With Music ✨',
  },
  evening: {
    backdrop: 'linear-gradient(170deg, rgba(11, 9, 26, 0.94) 0%, rgba(23, 18, 48, 0.96) 55%, rgba(41, 24, 58, 0.96) 100%)',
    cardBg: 'rgba(255, 255, 255, 0.08)',
    cardBorder: 'rgba(247, 197, 136, 0.4)',
    cardShadow: '0 28px 64px rgba(4, 2, 14, 0.65)',
    pillBg: 'rgba(247, 197, 136, 0.14)',
    pillBorder: 'rgba(247, 197, 136, 0.4)',
    pillColor: '#f7c588',
    titleColor: '#fff5ea',
    textColor: 'rgba(255, 236, 222, 0.78)',
    btnBg: 'linear-gradient(135deg, #f7c588 0%, #ffd8b0 100%)',
    btnColor: '#1c1024',
    btnShadow: '0 12px 28px rgba(247, 197, 136, 0.3)',
    badge: '🌙 Welcome Home, Sakshi',
    heading: "Tonight's Unwind Is Ready ✨",
    sub: 'Leave the bank stress outside—keep sound on and tap to begin.',
    cta: 'Tap to Open With Music 🎵',
  },
};

/**
 * Shared background Hindi song widget playing the trimmed local MP3 (public/sakshi-song.mp3).
 * Tries immediate autoplay; if the browser blocks unmuted autoplay, shows a themed 1-tap
 * romantic entrance card that fades out smoothly while ramping the song volume up.
 * @param {{ theme?: 'morning' | 'evening' }} [options]
 * @returns {{ head: string, styles: string, markup: string }}
 */
export function renderMusicWidget({ theme = 'morning' } = {}) {
  const ui = GATE_THEMES[theme] || GATE_THEMES.morning;
  const head = '';

  const styles = `
    .music-gate {
      position: fixed;
      inset: 0;
      z-index: 999;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: ${ui.backdrop};
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      transition: opacity 0.42s ease, transform 0.42s ease;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .music-gate.visible {
      display: flex;
      animation: gateIn 0.3s ease;
    }

    .music-gate.closing {
      opacity: 0;
      transform: scale(1.03);
      pointer-events: none;
    }

    .gate-card {
      width: 100%;
      max-width: 360px;
      background: ${ui.cardBg};
      border: 1.5px solid ${ui.cardBorder};
      border-radius: 26px;
      padding: 28px 22px 24px;
      text-align: center;
      box-shadow: ${ui.cardShadow};
    }

    .gate-badge {
      display: inline-block;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 5px 12px;
      border-radius: 999px;
      background: ${ui.pillBg};
      border: 1px solid ${ui.pillBorder};
      color: ${ui.pillColor};
      margin-bottom: 14px;
    }

    .gate-title {
      font-size: 22px;
      line-height: 1.25;
      font-weight: 750;
      color: ${ui.titleColor};
      margin-bottom: 10px;
    }

    .gate-sub {
      font-size: 14px;
      line-height: 1.55;
      color: ${ui.textColor};
      margin-bottom: 20px;
    }

    .gate-btn {
      width: 100%;
      border: none;
      border-radius: 15px;
      padding: 15px 18px;
      font-size: 15px;
      font-weight: 700;
      color: ${ui.btnColor};
      background: ${ui.btnBg};
      box-shadow: ${ui.btnShadow};
      cursor: pointer;
      animation: gatePulse 2s ease-in-out infinite;
      -webkit-tap-highlight-color: transparent;
    }

    @keyframes gateIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes gatePulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.025); }
    }
  `;

  const markup = `
    <audio id="sakshiBgSong" src="${SONG_URL}" loop preload="auto" playsinline></audio>

    <div class="music-gate" id="musicGate" role="dialog" aria-modal="true" aria-label="Open with music">
      <div class="gate-card">
        <span class="gate-badge">${ui.badge}</span>
        <h2 class="gate-title">${ui.heading}</h2>
        <p class="gate-sub">${ui.sub}</p>
        <button class="gate-btn" id="musicGateBtn" type="button">${ui.cta}</button>
      </div>
    </div>

    <script>
      (() => {
        const audio = document.getElementById('sakshiBgSong');
        const gate = document.getElementById('musicGate');
        const START_VOLUME = 0.12;
        const TARGET_VOLUME = 0.7;
        const FADE_STEP = 0.08;
        const FADE_INTERVAL_MS = 180;

        let fadeTimer = null;

        function clearFade() {
          if (fadeTimer) {
            clearInterval(fadeTimer);
            fadeTimer = null;
          }
        }

        function fadeInVolume() {
          clearFade();
          let vol = START_VOLUME;
          audio.volume = vol;
          fadeTimer = setInterval(() => {
            if (audio.paused) {
              clearFade();
              return;
            }
            vol = Math.min(TARGET_VOLUME, vol + FADE_STEP);
            audio.volume = vol;
            if (vol >= TARGET_VOLUME) {
              clearFade();
            }
          }, FADE_INTERVAL_MS);
        }

        function closeGate() {
          if (!gate.classList.contains('visible')) return;
          gate.classList.add('closing');
          setTimeout(() => {
            gate.classList.remove('visible', 'closing');
          }, 420);
        }

        function startFromGesture() {
          audio.volume = START_VOLUME;
          const playPromise = audio.play();
          closeGate();
          if (playPromise && typeof playPromise.then === 'function') {
            playPromise.then(() => {
              fadeInVolume();
            }).catch(() => {});
          } else {
            fadeInVolume();
          }
        }

        gate.addEventListener('click', startFromGesture);

        (async () => {
          audio.volume = START_VOLUME;
          try {
            await audio.play();
            fadeInVolume();
          } catch {
            gate.classList.add('visible');
          }
        })();
      })();
    </script>
  `;

  return { head, styles, markup };
}
