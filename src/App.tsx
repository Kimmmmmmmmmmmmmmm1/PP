import { Suspense, lazy, useEffect } from 'react';
import { CardReader } from './components/CardReader';
import { GameHud } from './components/GameHud';
import { GameStage } from './components/GameStage';
import { ImageLightbox } from './components/ImageLightbox';
import { IntroOverlay } from './components/IntroOverlay';
import { Toast } from './components/Toast';
import { TouchControls } from './components/TouchControls';
import { engine } from './game/engineInstance';
import { useAppStore } from './store/appStore';
import { preloadPortfolioShell, scheduleBackgroundPreload } from './utils/mediaPreloader';

const LazyPortfolioShell = lazy(() =>
  preloadPortfolioShell().then((m) => ({ default: m.PortfolioShell }))
);

export function App() {
  const documentMode = useAppStore((s) => s.documentMode);
  const modalSheet = useAppStore((s) => s.modalSheet);

  useEffect(() => scheduleBackgroundPreload(), []);

  useEffect(() => {
    document.documentElement.classList.toggle('document-mode', documentMode);
    document.body.classList.toggle('game-active', !documentMode);
    document.body.classList.toggle('document-mode', documentMode);
  }, [documentMode]);

  useEffect(() => {
    const isEditableTarget = (target: EventTarget | null): boolean => {
      const el = target as HTMLElement | null;
      return Boolean(el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable));
    };

    const onSelectStart = (e: Event) => {
      if (!useAppStore.getState().documentMode && !isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const onContextMenu = (e: Event) => {
      if (!useAppStore.getState().documentMode && !isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const onDblClick = (e: Event) => {
      if (!useAppStore.getState().documentMode && !isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const onGesture = (e: Event) => {
      if (!useAppStore.getState().documentMode) {
        e.preventDefault();
      }
    };

    document.addEventListener('selectstart', onSelectStart);
    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('dblclick', onDblClick);
    document.addEventListener('gesturestart', onGesture, { passive: false });
    document.addEventListener('gesturechange', onGesture, { passive: false });
    document.addEventListener('gestureend', onGesture, { passive: false });

    return () => {
      document.removeEventListener('selectstart', onSelectStart);
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('dblclick', onDblClick);
      document.removeEventListener('gesturestart', onGesture);
      document.removeEventListener('gesturechange', onGesture);
      document.removeEventListener('gestureend', onGesture);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const state = useAppStore.getState();
      if (state.documentMode) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.isContentEditable)) return;

      if (e.key === 'Escape') {
        if (state.lightbox) {
          state.closeLightbox();
          return;
        }
        if (engine.game.mode === 'READER') {
          state.closeCardReader();
          return;
        }
        if (state.modalSheet) {
          state.closePortfolioModal();
          return;
        }
      }

      if (engine.game.mode === 'READER') {
        if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') state.stepCardReader(1);
        else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') state.stepCardReader(-1);
        return;
      }

      if (engine.game.mode === 'INTRO') {
        if (e.code === 'Space' || e.key === 'Enter' || e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
          e.preventDefault();
          state.startGameFromIntro();
        }
        return;
      }

      if (engine.game.mode !== 'PLAYING') return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        engine.pressLeft();
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        engine.pressRight();
      } else if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        if (!engine.keys.jump) engine.pressJump(0.10);
        else engine.keys.jump = true;
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        engine.pressDown();
      } else if (e.key === 'f' || e.key === 'F' || e.key === 'x' || e.key === 'X' || e.key === 'z' || e.key === 'Z' || e.key === 'Shift') {
        e.preventDefault();
        engine.pressRun();
      } else if (e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        state.openCardReader();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') engine.releaseLeft();
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') engine.releaseRight();
      if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') engine.releaseJump();
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') engine.releaseDown();
      if (e.key === 'f' || e.key === 'F' || e.key === 'x' || e.key === 'X' || e.key === 'z' || e.key === 'Z' || e.key === 'Shift') engine.releaseRun();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  return (
    <>
      <Toast />
      <GameStage />
      <GameHud />
      <IntroOverlay />
      <TouchControls />
      <CardReader />
      {(documentMode || modalSheet !== null) && (
        <Suspense fallback={null}>
          <LazyPortfolioShell />
        </Suspense>
      )}
      <ImageLightbox />
    </>
  );
}

export default App;
