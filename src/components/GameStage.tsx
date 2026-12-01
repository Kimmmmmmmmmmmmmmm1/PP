import { useEffect, useRef } from 'react';
import { ensureAudio } from '../game/audio';
import { engine } from '../game/engineInstance';
import { WorldPopupLayer } from './WorldPopupLayer';

export function GameStage() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const detach = engine.attach(canvas, wrapper);

    const onResize = () => engine.resize();
    const onOrientation = () => {
      setTimeout(() => engine.resize(), 150);
    };

    window.addEventListener('resize', onResize);
    window.visualViewport?.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onOrientation);

    return () => {
      window.removeEventListener('resize', onResize);
      window.visualViewport?.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onOrientation);
      detach();
    };
  }, []);

  return (
    <div id="game-stage-wrapper" ref={wrapperRef}>
      <canvas
        id="game-canvas"
        ref={canvasRef}
        aria-label="김동현 2D 플랫포머 포트폴리오 게임"
        onPointerDown={(e) => {
          ensureAudio();
          engine.handleCanvasTap(e.clientX, e.clientY);
        }}
      />
      <WorldPopupLayer />
    </div>
  );
}
