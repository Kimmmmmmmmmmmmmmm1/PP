import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ensureAudio } from '../game/audio';
import { engine } from '../game/engineInstance';
import { useAppStore } from '../store/appStore';

interface HoldButtonProps {
  id: string;
  className: string;
  ariaLabel: string;
  onDown: () => void;
  onUp: () => void;
  children: ReactNode;
}

function HoldButton({ id, className, ariaLabel, onDown, onUp, children }: HoldButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const onDownRef = useRef(onDown);
  const onUpRef = useRef(onUp);
  onDownRef.current = onDown;
  onUpRef.current = onUp;

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;
    const active = new Set<number>();

    const press = (e: PointerEvent | TouchEvent | MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      ensureAudio();
      if ('pointerId' in e && e.pointerId !== undefined) {
        active.add(e.pointerId);
        try {
          btn.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
      btn.classList.add('pressed');
      onDownRef.current();
    };

    const release = (e?: PointerEvent | TouchEvent | MouseEvent) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
        if ('pointerId' in e && e.pointerId !== undefined) active.delete(e.pointerId);
      }
      if (active.size === 0) {
        btn.classList.remove('pressed');
        onUpRef.current();
      }
    };

    const onContext = (e: Event) => e.preventDefault();

    if (typeof window !== 'undefined' && window.PointerEvent) {
      btn.addEventListener('pointerdown', press, { passive: false });
      btn.addEventListener('pointerup', release, { passive: false });
      btn.addEventListener('pointercancel', release, { passive: false });
      btn.addEventListener('lostpointercapture', release);
    } else {
      btn.addEventListener('touchstart', press, { passive: false });
      btn.addEventListener('touchend', release, { passive: false });
      btn.addEventListener('mousedown', press);
      btn.addEventListener('mouseup', release);
    }
    btn.addEventListener('contextmenu', onContext);

    return () => {
      if (typeof window !== 'undefined' && window.PointerEvent) {
        btn.removeEventListener('pointerdown', press);
        btn.removeEventListener('pointerup', release);
        btn.removeEventListener('pointercancel', release);
        btn.removeEventListener('lostpointercapture', release);
      } else {
        btn.removeEventListener('touchstart', press);
        btn.removeEventListener('touchend', release);
        btn.removeEventListener('mousedown', press);
        btn.removeEventListener('mouseup', release);
      }
      btn.removeEventListener('contextmenu', onContext);
    };
  }, []);

  return (
    <button ref={btnRef} id={id} type="button" className={className} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

interface JoystickTrack {
  pointerId: number | null;
  originX: number;
  originY: number;
  left: boolean;
  right: boolean;
  down: boolean;
  sprint: boolean;
}

interface JoystickVisual {
  x: number;
  y: number;
  dx: number;
  dy: number;
  sprint: boolean;
}

const MAX_JOY_RADIUS = 44;

function detectMobileBrowser(): boolean {
  if (typeof window === 'undefined') return false;
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const noHover = window.matchMedia?.('(hover: none)').matches ?? false;
  const mobileUa = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobi/i.test(
    navigator.userAgent || ''
  );
  const touchNarrow = (navigator.maxTouchPoints || 0) > 0 && window.innerWidth <= 1024;
  return coarse || noHover || mobileUa || touchNarrow;
}

export function TouchControls() {
  const hud = useAppStore((s) => s.hud);
  const power = useAppStore((s) => s.power);
  const carrying = useAppStore((s) => s.carrying);
  const introVisible = useAppStore((s) => s.introVisible);
  const documentMode = useAppStore((s) => s.documentMode);
  const modalSheet = useAppStore((s) => s.modalSheet);
  const readerOpen = useAppStore((s) => s.readerOpen);

  const [isMobile, setIsMobile] = useState<boolean>(() => detectMobileBrowser());
  const controlsActive = !introVisible && !documentMode && !modalSheet && !readerOpen;
  const touchPadActive = controlsActive && isMobile;

  useEffect(() => {
    const syncMobile = () => setIsMobile(detectMobileBrowser());
    syncMobile();
    const mq = window.matchMedia?.('(pointer: coarse)');
    window.addEventListener('resize', syncMobile);
    mq?.addEventListener('change', syncMobile);
    return () => {
      window.removeEventListener('resize', syncMobile);
      mq?.removeEventListener('change', syncMobile);
    };
  }, []);

  const joyRef = useRef<JoystickTrack>({
    pointerId: null,
    originX: 0,
    originY: 0,
    left: false,
    right: false,
    down: false,
    sprint: false,
  });
  const [joyVisual, setJoyVisual] = useState<JoystickVisual | null>(null);

  useEffect(() => {
    const releaseJoystick = () => {
      const j = joyRef.current;
      if (j.left) engine.releaseLeft();
      if (j.right) engine.releaseRight();
      if (j.down) engine.releaseDown();
      engine.setJoystickState(false, false);
      j.pointerId = null;
      j.left = false;
      j.right = false;
      j.down = false;
      j.sprint = false;
      setJoyVisual(null);
    };

    if (!touchPadActive) {
      releaseJoystick();
      return;
    }

    const onPointerDown = (e: PointerEvent) => {
      if (engine.game.mode !== 'PLAYING') return;
      if (joyRef.current.pointerId !== null) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.clientX >= window.innerWidth * 0.5) return;

      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          'button, a, input, label, select, textarea, #game-hud, #touch-right-pad, #intro-overlay, #card-reader-overlay, #portfolio-shell'
        )
      ) {
        return;
      }

      ensureAudio();
      joyRef.current = {
        pointerId: e.pointerId,
        originX: e.clientX,
        originY: e.clientY,
        left: false,
        right: false,
        down: false,
        sprint: false,
      };
      engine.setJoystickState(true, false);
      setJoyVisual({ x: e.clientX, y: e.clientY, dx: 0, dy: 0, sprint: false });
    };

    const onPointerMove = (e: PointerEvent) => {
      const j = joyRef.current;
      if (j.pointerId !== e.pointerId) return;

      const rawDx = e.clientX - j.originX;
      const rawDy = e.clientY - j.originY;
      const dist = Math.hypot(rawDx, rawDy);
      const scale = dist > MAX_JOY_RADIUS ? MAX_JOY_RADIUS / dist : 1;

      const wantLeft = rawDx < -12;
      const wantRight = rawDx > 12;
      const wantDown = rawDy > 26 && Math.abs(rawDy) > Math.abs(rawDx) * 1.15;
      const wantSprint = Math.abs(rawDx) >= MAX_JOY_RADIUS * 0.72;

      setJoyVisual({
        x: j.originX,
        y: j.originY,
        dx: rawDx * scale,
        dy: rawDy * scale,
        sprint: wantSprint,
      });

      if (wantLeft !== j.left) {
        j.left = wantLeft;
        if (wantLeft) engine.pressLeft();
        else engine.releaseLeft();
      }
      if (wantRight !== j.right) {
        j.right = wantRight;
        if (wantRight) engine.pressRight();
        else engine.releaseRight();
      }
      if (wantDown !== j.down) {
        j.down = wantDown;
        if (wantDown) engine.pressDown();
        else engine.releaseDown();
      }
      if (wantSprint !== j.sprint) {
        j.sprint = wantSprint;
        engine.setJoystickState(true, wantSprint);
      }
    };

    const onPointerUpOrCancel = (e: PointerEvent) => {
      if (joyRef.current.pointerId === e.pointerId) {
        releaseJoystick();
      }
    };

    window.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('pointermove', onPointerMove, true);
    window.addEventListener('pointerup', onPointerUpOrCancel, true);
    window.addEventListener('pointercancel', onPointerUpOrCancel, true);
    window.addEventListener('blur', releaseJoystick);

    return () => {
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('pointermove', onPointerMove, true);
      window.removeEventListener('pointerup', onPointerUpOrCancel, true);
      window.removeEventListener('pointercancel', onPointerUpOrCancel, true);
      window.removeEventListener('blur', releaseJoystick);
      releaseJoystick();
    };
  }, [touchPadActive]);

  if (!controlsActive) return null;

  const actionClass = carrying
    ? 'touch-btn-throw'
    : power === 'fire'
    ? 'touch-btn-fire'
    : 'touch-btn-action';
  const actionBadge = power === 'fire' && !carrying ? '🔥' : '🐢';
  const actionLabel = carrying ? '던지기' : power === 'fire' ? '불꽃·잡기' : '잡기';

  return (
    <div id="touch-controls" className="fixed inset-0 z-30 pointer-events-none no-print">
      {/* Left-half virtual joystick (mobile/touch browsers only; hidden when idle) */}
      {touchPadActive && joyVisual && (
        <div
          className={`touch-joystick-base${joyVisual.sprint ? ' sprinting' : ''}`}
          style={{ left: `${joyVisual.x}px`, top: `${joyVisual.y}px` }}
          aria-hidden="true"
        >
          <span className="absolute left-2 text-[10px] font-bold text-white/75">◀</span>
          <span className="absolute right-2 text-[10px] font-bold text-white/75">▶</span>
          <span className="absolute bottom-1.5 text-[10px] font-bold text-white/75">▼</span>
          <div
            className="touch-joystick-knob"
            style={{ transform: `translate(${joyVisual.dx}px, ${joyVisual.dy}px)` }}
          />
        </div>
      )}

      {/* SMB3 Bottom Status HUD (centered on medium+ screens) */}
      <div className="hidden md:flex fixed bottom-3 left-1/2 -translate-x-1/2 items-center gap-1.5 smb3-hud-bar select-none">
        <div className="smb3-hud-box px-3 py-1.5 rounded-[2px] flex flex-col gap-0.5 text-[11px] leading-none font-bold tracking-wider">
          <div className="flex items-center gap-4">
            <span>WORLD 1</span>
            <span className="flex items-center gap-0.5">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <span key={i} style={{ color: i < hud.pLevel ? '#FFFFFF' : '#404850' }}>
                  ▶
                </span>
              ))}
              <span
                className="ml-1 px-1 rounded-[2px] text-[10px]"
                style={{
                  backgroundColor: hud.pSpeed ? '#FFD700' : '#283038',
                  color: hud.pSpeed ? '#000000' : '#687888',
                }}
              >
                P
              </span>
            </span>
            <span className="tabular text-[#FFD700]">$ {hud.coins}</span>
          </div>
          <div className="flex items-center justify-between gap-4 pt-0.5">
            <span className="text-[#8CE8F8]">M</span>
            <span className="tabular tracking-widest">{String(hud.score).padStart(7, '0')}</span>
            <span className="tabular text-[#8CE8F8]">{hud.opened}/{hud.total}</span>
          </div>
        </div>
      </div>

      {/* Right-side circular 1/4-scale action buttons (mobile/touch browsers only) */}
      {touchPadActive && (
        <div id="touch-right-pad" className="pointer-events-auto">
          <HoldButton
            id="btn-run"
            className={`touch-circle-btn ${actionClass}`}
            ariaLabel="거북이 잡기 및 불꽃 발사"
            onDown={() => engine.pressRun()}
            onUp={() => engine.releaseRun()}
          >
            <span className="text-sm sm:text-base leading-none">{actionBadge}</span>
            <span className="text-[11px] sm:text-xs font-extrabold">{actionLabel}</span>
          </HoldButton>

          <HoldButton
            id="btn-jump"
            className="touch-circle-btn touch-btn-jump"
            ariaLabel="점프"
            onDown={() => engine.pressJump(0.10)}
            onUp={() => engine.releaseJump()}
          >
            <span className="text-sm sm:text-base leading-none">▲</span>
            <span className="text-xs sm:text-sm font-extrabold">점프</span>
          </HoldButton>
        </div>
      )}
    </div>
  );
}
