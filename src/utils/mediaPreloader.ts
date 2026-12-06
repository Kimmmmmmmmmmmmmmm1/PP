import ChessSimulPoster from '../assets/ChessSimul-poster.jpg';
import ChessSimulVideo from '../assets/ChessSimul.mp4';
import ExammakerPoster from '../assets/Exammaker-poster.jpg';
import ExammakerVideo from '../assets/Exammaker.mp4';
import hangulPlayPoster from '../assets/hangul-play-poster.jpg';
import hangulPlayVideo from '../assets/hangul-play.mp4';
import hangulRankingImg from '../assets/hangul-ranking.jpg';
import wcHintCoinsImg from '../assets/wc-hint-coins.jpg';
import wcOvenRaceImg from '../assets/wc-ovenrace-continue.jpg';
import wcShopBundleImg from '../assets/wc-shop-bundle.jpg';
import wcToBeNonSpenderImg from '../assets/wc-tobe-nonspender.jpg';
import wcToBeSpenderImg from '../assets/wc-tobe-spender.jpg';

const warmedImages = new Set<HTMLImageElement>();
const imagePromiseCache = new Map<string, Promise<void>>();
const videoBlobCache = new Map<string, string>();
const videoBlobUrls = new Set<string>();
const videoInFlight = new Map<string, Promise<string>>();

let chartViewPromise: Promise<typeof import('../content/ChartView')> | null = null;
let portfolioShellPromise: Promise<typeof import('../components/PortfolioShell')> | null = null;

export function preloadChartView(): Promise<typeof import('../content/ChartView')> {
  if (!chartViewPromise) {
    chartViewPromise = import('../content/ChartView');
  }
  return chartViewPromise;
}

export function preloadPortfolioShell(): Promise<typeof import('../components/PortfolioShell')> {
  if (!portfolioShellPromise) {
    portfolioShellPromise = import('../components/PortfolioShell');
  }
  return portfolioShellPromise;
}

export function isVideoAsset(src: string): boolean {
  if (!src || src.startsWith('data:image/')) return false;
  if (src.startsWith('data:video/') || videoBlobUrls.has(src)) return true;
  const clean = src.split('#')[0].split('?')[0].toLowerCase();
  return clean.endsWith('.mp4') || clean.endsWith('.webm');
}

export function getPreloadedMediaUrl(src: string): string {
  return videoBlobCache.get(src) ?? src;
}

function preloadImage(url: string): Promise<void> {
  const existing = imagePromiseCache.get(url);
  if (existing) return existing;

  const p = new Promise<void>((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    warmedImages.add(img);

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      resolve();
    };

    img.onload = finish;
    img.onerror = finish;
    img.src = url;

    if (typeof img.decode === 'function') {
      img.decode().then(finish, () => {
        if (img.complete) finish();
      });
    }
  });

  imagePromiseCache.set(url, p);
  return p;
}

function preloadVideo(url: string): Promise<string> {
  const cached = videoBlobCache.get(url);
  if (cached) return Promise.resolve(cached);

  const pending = videoInFlight.get(url);
  if (pending) return pending;

  const p = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.blob();
    })
    .then((blob) => {
      const objectUrl = URL.createObjectURL(blob);
      videoBlobCache.set(url, objectUrl);
      videoBlobUrls.add(objectUrl);
      return objectUrl;
    })
    .catch(() => url)
    .finally(() => {
      videoInFlight.delete(url);
    });

  videoInFlight.set(url, p);
  return p;
}

function shouldRespectSaveData(): boolean {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return Boolean(nav.connection?.saveData);
}

function yieldFrame(ms = 80): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function scheduleBackgroundPreload(): () => void {
  let cancelled = false;
  let loadHandler: (() => void) | null = null;
  let raf1 = 0;
  let raf2 = 0;
  let idleId: number | null = null;
  let timerId: ReturnType<typeof setTimeout> | null = null;

  const runQueue = async () => {
    if (cancelled) return;

    // Warm pixel fonts for stage sky section backdrops
    if (document.fonts && typeof document.fonts.load === 'function') {
      void document.fonts.load('400 62px "Press Start 2P"').catch(() => {});
      void document.fonts.load('400 72px "DungGeunMo"').catch(() => {});
    }

    // Priority 1: Case 01 images (first ? blocks encountered in the stage)
    const priority1Images = [wcShopBundleImg, wcHintCoinsImg, wcOvenRaceImg, wcToBeSpenderImg, wcToBeNonSpenderImg];
    for (const src of priority1Images) {
      if (cancelled) return;
      await preloadImage(src);
    }

    // Priority 2: Tiny posters for instant fallback on video cards
    const priority2Posters = [ChessSimulPoster, hangulPlayPoster, ExammakerPoster];
    for (const src of priority2Posters) {
      if (cancelled) return;
      await preloadImage(src);
    }

    if (cancelled) return;

    const saveData = shouldRespectSaveData();

    // Priority 3: Case 02 (Chess Simulator MP4 + Chart.js chunk)
    if (!saveData) {
      await preloadVideo(ChessSimulVideo);
      if (cancelled) return;
      await yieldFrame(80);
    }
    if (cancelled) return;
    await preloadChartView().catch(() => {});

    // Priority 4: Case 03 (Hangul Word ranking image + gameplay MP4)
    if (cancelled) return;
    await preloadImage(hangulRankingImg);
    if (!saveData && !cancelled) {
      await yieldFrame(80);
      await preloadVideo(hangulPlayVideo);
    }

    // Priority 5: Case 04 (ExamMaker MP4)
    if (!saveData && !cancelled) {
      await yieldFrame(80);
      await preloadVideo(ExammakerVideo);
    }

    // Priority 6: Full document / modal shell JS chunk
    if (cancelled) return;
    await yieldFrame(80);
    await preloadPortfolioShell().catch(() => {});
  };

  const scheduleAfterPaint = () => {
    if (cancelled) return;
    raf1 = requestAnimationFrame(() => {
      if (cancelled) return;
      raf2 = requestAnimationFrame(() => {
        if (cancelled) return;
        const win = window as Window & {
          requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        };
        if (typeof win.requestIdleCallback === 'function') {
          idleId = win.requestIdleCallback(() => {
            void runQueue();
          }, { timeout: 1200 });
        } else {
          timerId = setTimeout(() => {
            void runQueue();
          }, 350);
        }
      });
    });
  };

  if (document.readyState === 'complete') {
    scheduleAfterPaint();
  } else {
    loadHandler = () => {
      scheduleAfterPaint();
    };
    window.addEventListener('load', loadHandler, { once: true });
  }

  return () => {
    cancelled = true;
    if (loadHandler) window.removeEventListener('load', loadHandler);
    if (raf1) cancelAnimationFrame(raf1);
    if (raf2) cancelAnimationFrame(raf2);
    const win = window as Window & { cancelIdleCallback?: (id: number) => void };
    if (idleId !== null && typeof win.cancelIdleCallback === 'function') {
      win.cancelIdleCallback(idleId);
    }
    if (timerId !== null) clearTimeout(timerId);
  };
}
