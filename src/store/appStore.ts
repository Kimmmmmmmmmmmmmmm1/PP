import { create } from 'zustand';
import hangulPlayGif from '../assets/hangul-play.gif';
import hangulRankingPng from '../assets/hangul-ranking.png';
import { pauseMainBgm, playMainBgm, setSoundEnabled } from '../game/audio';
import { engine } from '../game/engineInstance';
import type { GameMode, HudStats, PlayerPower, SheetId } from '../game/types';

export type TrailerPrefix = 'world' | 'reader' | 'doc';
export type ImageKey = 'profile' | 'case3a' | 'case3b';

interface AppState {
  soundOn: boolean;
  readZoom: boolean;
  wireframe: 'asis' | 'tobe';
  trailerUrl: string;
  trailerEditors: Record<TrailerPrefix, boolean>;
  images: Partial<Record<ImageKey, string>>;
  editMode: boolean;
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
  openTrailerLink: () => void;
  toggleTrailerEditor: (prefix: TrailerPrefix) => void;
  saveTrailerUrl: (value: string) => void;
  setWireframe: (mode: 'asis' | 'tobe') => void;
  setImage: (key: ImageKey, file: File | undefined) => void;
  toggleEditMode: () => void;
  openPortfolioModal: (sectionId: SheetId) => void;
  openCoverLetter: () => void;
  closePortfolioModal: () => void;
  enterDocumentMode: () => void;
  exitDocumentMode: () => void;
  preparePrint: () => void;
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
  trailerUrl: '',
  trailerEditors: { world: false, reader: false, doc: false },
  images: {
    case3a: hangulPlayGif,
    case3b: hangulRankingPng,
  },
  editMode: false,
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

  openTrailerLink: () => {
    const { trailerUrl } = get();
    if (trailerUrl && /^https?:\/\//i.test(trailerUrl)) {
      window.open(trailerUrl, '_blank', 'noopener,noreferrer');
    } else {
      get().showToast('아직 트레일러 링크가 없습니다. [영상 링크 설정]에서 입력해 주세요!');
      set({ trailerEditors: { world: true, reader: true, doc: true } });
    }
  },

  toggleTrailerEditor: (prefix: TrailerPrefix) => {
    set((s) => ({
      trailerEditors: {
        ...s.trailerEditors,
        [prefix]: !s.trailerEditors[prefix],
      },
    }));
  },

  saveTrailerUrl: (value: string) => {
    const val = value.trim();
    const normalized = val ? (/^https?:\/\//i.test(val) ? val : 'https://' + val) : '';
    set({
      trailerUrl: normalized,
      trailerEditors: { world: false, reader: false, doc: false },
    });
    get().showToast(normalized ? '트레일러 링크를 저장했습니다!' : '트레일러 링크를 비웠습니다.');
  },

  setWireframe: (mode: 'asis' | 'tobe') => {
    set({ wireframe: mode });
  },

  setImage: (key: ImageKey, file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = typeof e.target?.result === 'string' ? e.target.result : undefined;
      if (!result) return;
      set((s) => ({ images: { ...s.images, [key]: result } }));
      get().showToast(key === 'profile' ? '프로필 사진을 적용했습니다.' : '이미지를 올렸습니다.');
    };
    reader.readAsDataURL(file);
  },

  toggleEditMode: () => {
    const next = !get().editMode;
    set({ editMode: next });
    get().showToast(next ? '문구 수정 모드 ON — 텍스트를 클릭해 바로 편집하세요.' : '문구 수정을 마쳤습니다.');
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
    set({ editMode: false, documentMode: false });
    if (!engine.game.flagCleared) playMainBgm(false);
    requestAnimationFrame(() => engine.resize());
  },

  preparePrint: () => {
    set({ editMode: false });
    if (!get().documentMode) {
      get().enterDocumentMode();
      setTimeout(() => window.print(), 250);
    } else {
      window.print();
    }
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
