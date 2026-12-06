import { create } from 'zustand';
import hangulPlayVideo from '../assets/hangul-play.mp4';
import hangulRankingImg from '../assets/hangul-ranking.jpg';
import { pauseMainBgm, playMainBgm, setSoundEnabled } from '../game/audio';
import { engine } from '../game/engineInstance';
import type { GameMode, HudStats, PlayerPower, SheetId } from '../game/types';

export type ImageKey = 'case3a' | 'case3b';
export type WireframeSegment = 'spender' | 'nonspender';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface AppState {
  soundOn: boolean;
  readZoom: boolean;
  wireframe: 'asis' | 'tobe';
  wireframeSegment: WireframeSegment;
  lightbox: LightboxImage | null;
  images: Record<ImageKey, string>;
  documentMode: boolean;
  modalSheet: SheetId | null;
  modalReturnMode: GameMode;
  readerOpen: boolean;
  readerIdx: number;
  introVisible: boolean;
  toast: { message: string; visible: boolean };
  hud: HudStats;
  power: PlayerPower;
  carrying: boolean;
  spawnedCardIds: string[];

  showToast: (message: string) => void;
  toggleSound: () => void;
  toggleReadZoom: () => void;
  copyText: (text: string) => void;
  setWireframe: (mode: 'asis' | 'tobe') => void;
  setWireframeSegment: (seg: WireframeSegment) => void;
  openLightbox: (item: LightboxImage) => void;
  closeLightbox: () => void;
  openPortfolioModal: (sectionId: SheetId) => void;
  openCoverLetter: () => void;
  closePortfolioModal: () => void;
  enterDocumentMode: () => void;
  exitDocumentMode: () => void;
  openCardReader: (cardId?: string) => void;
  stepCardReader: (delta: number) => void;
  openReaderFullSheet: () => void;
  closeCardReader: (silent?: boolean) => void;
  startGameFromIntro: () => void;
  openIntroCloseup: () => void;
  jumpToBlock: (targetId: string) => void;
  resumeExploreFromCastle: () => void;
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useAppStore = create<AppState>((set, get) => ({
  soundOn: true,
  readZoom: true,
  wireframe: 'tobe',
  wireframeSegment: 'spender',
  lightbox: null,
  images: {
    case3a: hangulPlayVideo,
    case3b: hangulRankingImg,
  },
  documentMode: false,
  modalSheet: null,
  modalReturnMode: 'PLAYING',
  readerOpen: false,
  readerIdx: 0,
  introVisible: true,
  toast: { message: '알림', visible: false },
  hud: engine.getHudStats(),
  power: 'small',
  carrying: false,
  spawnedCardIds: [],

  showToast: (message: string) => {
    set({ toast: { message, visible: true } });
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      set((s) => ({ toast: { ...s.toast, visible: false } }));
    }, 2200);
  },

  toggleSound: () => {
    const next = !get().soundOn;
    setSoundEnabled(next);
    set({ soundOn: next });
    get().showToast(next ? '효과음을 켰습니다.' : '효과음을 껐습니다.');
  },

  toggleReadZoom: () => {
    const next = !get().readZoom;
    engine.autoReadZoom = next;
    set({ readZoom: next });
    get().showToast(next ? '카드 위 멈춤 시 자동 읽기 줌 ON' : '자동 읽기 줌 OFF');
  },

  copyText: (text: string) => {
    const trimmed = text.trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(trimmed)
        .then(() => get().showToast(`복사했습니다: ${trimmed}`))
        .catch(() => {
          try {
            const ta = document.createElement('textarea');
            ta.value = trimmed;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            get().showToast(`복사했습니다: ${trimmed}`);
          } catch {
            get().showToast('복사에 실패했습니다.');
          }
        });
      return;
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = trimmed;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      get().showToast(`복사했습니다: ${trimmed}`);
    } catch {
      get().showToast('복사에 실패했습니다.');
    }
  },

  setWireframe: (mode: 'asis' | 'tobe') => {
    set({ wireframe: mode });
  },

  setWireframeSegment: (seg: WireframeSegment) => {
    set({ wireframeSegment: seg });
  },

  openLightbox: (item: LightboxImage) => {
    set({ lightbox: item });
  },

  closeLightbox: () => {
    set({ lightbox: null });
  },

  openPortfolioModal: (sectionId: SheetId) => {
    if (get().documentMode) return;
    get().closeCardReader(true);
    let modalReturnMode = get().modalReturnMode;
    if (engine.game.mode !== 'MODAL') {
      modalReturnMode = engine.game.mode === 'INTRO' || engine.game.mode === 'VICTORY' ? engine.game.mode : 'PLAYING';
    }
    engine.game.mode = 'MODAL';
    engine.clearInputs();
    set({ modalSheet: sectionId, modalReturnMode });
  },

  openCoverLetter: () => {
    get().openPortfolioModal('coverletter');
  },

  closePortfolioModal: () => {
    const returnMode = get().modalReturnMode;
    set({ modalSheet: null });
    if (!get().documentMode) {
      engine.game.mode = returnMode || 'PLAYING';
    }
  },

  enterDocumentMode: () => {
    pauseMainBgm();
    get().closeCardReader(true);
    engine.game.mode = 'DOCUMENT';
    set({ modalSheet: null, introVisible: false, documentMode: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  exitDocumentMode: () => {
    engine.game.mode = 'PLAYING';
    set({ documentMode: false });
    if (!engine.game.flagCleared) playMainBgm(false);
    requestAnimationFrame(() => engine.resize());
  },

  openCardReader: (cardId?: string) => {
    if (get().documentMode) return;
    const list = engine.getAllCascadeCards();
    let idx = 0;
    if (cardId) {
      const found = list.findIndex((item) => item.card.id === cardId);
      if (found >= 0) idx = found;
    } else {
      const sIdx = list.findIndex((item) => item.card.playerStanding);
      if (sIdx >= 0) idx = sIdx;
      else {
        for (let i = list.length - 1; i >= 0; i--) {
          if (list[i].card.spawnState !== 'idle') {
            idx = i;
            break;
          }
        }
      }
    }
    engine.clearInputs();
    engine.game.mode = 'READER';
    set({ readerOpen: true, readerIdx: idx });
  },

  stepCardReader: (delta: number) => {
    const list = engine.getAllCascadeCards();
    if (list.length === 0) return;
    set((s) => ({ readerIdx: (s.readerIdx + delta + list.length) % list.length }));
  },

  openReaderFullSheet: () => {
    const list = engine.getAllCascadeCards();
    const item = list[get().readerIdx];
    if (item) get().openPortfolioModal(item.card.sheetId);
  },

  closeCardReader: (silent = false) => {
    set({ readerOpen: false });
    if (!silent && !get().documentMode && !get().modalSheet) {
      engine.game.mode = 'PLAYING';
    }
  },

  startGameFromIntro: () => {
    set({ introVisible: false });
    engine.startGame();
  },

  openIntroCloseup: () => {
    if (get().documentMode) get().exitDocumentMode();
    get().closeCardReader(true);
    set({ modalSheet: null, introVisible: true });
    engine.resetToIntro();
  },

  jumpToBlock: (targetId: string) => {
    if (get().documentMode) get().exitDocumentMode();
    get().closeCardReader(true);
    set({ modalSheet: null, introVisible: false });
    engine.jumpToBlock(targetId);
  },

  resumeExploreFromCastle: () => {
    engine.resumeExploreFromCastle();
  },
}));

engine.events = {
  onHud: (hud) => useAppStore.setState({ hud }),
  onToast: (message) => useAppStore.getState().showToast(message),
  onActionUi: ({ power, carrying }) => useAppStore.setState({ power, carrying }),
  onCardSpawned: (cardId) =>
    useAppStore.setState((s) =>
      s.spawnedCardIds.includes(cardId) ? s : { spawnedCardIds: [...s.spawnedCardIds, cardId] }
    ),
};
