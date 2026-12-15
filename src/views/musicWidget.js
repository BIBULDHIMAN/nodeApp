const YOUTUBE_TRACKS = [
  { id: 'IJq0yyWug1k', startSeconds: 25 },
  { id: 'Umqb9KENgmk', startSeconds: 14 },
];

/**
 * Shared background Hindi song widget powered by the official YouTube IFrame Player API
 * ("Tum Hi Ho - Aashiqui 2"). Preconnects in <head>, creates the player via YT.Player so
 * onReady fires reliably, starts at lyrics with volume fade-in, and keeps a silent
 * first-interaction fallback for mobile browsers.
 * @returns {{ head: string, styles: string, markup: string }}
 */
export function renderMusicWidget() {
  const head = `
  <link rel="preconnect" href="https://www.youtube.com" />
  <link rel="preconnect" href="https://www.google.com" />
  <link rel="preconnect" href="https://i.ytimg.com" />
  <script src="https://www.youtube.com/iframe_api" async></script>`;

  const styles = `
    .yt-audio-host {
      position: fixed;
      right: 0;
      bottom: 0;
      width: 200px;
      height: 200px;
      opacity: 0.001;
      pointer-events: none;
      z-index: -1;
      overflow: hidden;
    }
  `;

  const markup = `
    <div class="yt-audio-host" aria-hidden="true">
      <div id="sakshiYtPlayer"></div>
    </div>

    <script>
      (() => {
        const TRACKS = ${JSON.stringify(YOUTUBE_TRACKS)};
        const START_VOLUME = 10;
        const TARGET_VOLUME = 70;
        const FADE_STEP_MS = 200;

        let player = null;
        let playerReady = false;
        let videoIdx = 0;
        let isPlaying = false;
        let fadeTimer = null;
        let userTapped = false;

        function clearFade() {
          if (fadeTimer) {
            clearInterval(fadeTimer);
            fadeTimer = null;
          }
        }

        function fadeInVolume() {
          clearFade();
          let currentVol = START_VOLUME;
          try {
            player.unMute();
            player.setVolume(currentVol);
          } catch {
            return;
          }
          fadeTimer = setInterval(() => {
            if (!playerReady || !player || !isPlaying) {
              clearFade();
              return;
            }
            currentVol = Math.min(TARGET_VOLUME, currentVol + 10);
            try {
              player.setVolume(currentVol);
            } catch {}
            if (currentVol >= TARGET_VOLUME) {
              clearFade();
            }
          }, FADE_STEP_MS);
        }

        function startPlayback() {
          if (!playerReady || !player || isPlaying) return;
          try {
            player.unMute();
            player.setVolume(START_VOLUME);
            player.playVideo();
          } catch {}
        }

        function onFirstInteraction() {
          userTapped = true;
          if (!isPlaying) startPlayback();
        }

        function removeInteractionListeners() {
          document.removeEventListener('click', onFirstInteraction);
          document.removeEventListener('touchend', onFirstInteraction);
        }

        document.addEventListener('click', onFirstInteraction);
        document.addEventListener('touchend', onFirstInteraction, { passive: true });

        function initPlayer() {
          if (!window.YT || !window.YT.Player || player) return;
          const initialTrack = TRACKS[videoIdx];
          const playerVars = {
            autoplay: 1,
            start: initialTrack.startSeconds,
            controls: 0,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
          };
          if (window.location.origin && window.location.origin.startsWith('http')) {
            playerVars.origin = window.location.origin;
          }

          player = new window.YT.Player('sakshiYtPlayer', {
            width: '200',
            height: '200',
            videoId: initialTrack.id,
            playerVars,
            events: {
              onReady: () => {
                playerReady = true;
                startPlayback();
                if (userTapped && !isPlaying) {
                  startPlayback();
                }
              },
              onStateChange: (event) => {
                const YTState = window.YT && window.YT.PlayerState;
                if (!YTState) return;
                if (event.data === YTState.PLAYING) {
                  isPlaying = true;
                  removeInteractionListeners();
                  fadeInVolume();
                } else if (event.data === YTState.PAUSED) {
                  isPlaying = false;
                  clearFade();
                } else if (event.data === YTState.ENDED) {
                  isPlaying = false;
                  player.seekTo(TRACKS[videoIdx].startSeconds, true);
                  player.playVideo();
                }
              },
              onError: () => {
                if (videoIdx + 1 < TRACKS.length) {
                  videoIdx += 1;
                  const nextTrack = TRACKS[videoIdx];
                  player.loadVideoById({
                    videoId: nextTrack.id,
                    startSeconds: nextTrack.startSeconds,
                  });
                }
              },
            },
          });
        }

        window.onYouTubeIframeAPIReady = initPlayer;
        if (window.YT && window.YT.Player) {
          initPlayer();
        }
      })();
    </script>
  `;

  return { head, styles, markup };
}
