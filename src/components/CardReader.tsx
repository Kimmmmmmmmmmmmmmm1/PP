import { useEffect, useRef } from 'react';
import { CardContent } from '../content/CardContent';
import { engine } from '../game/engineInstance';
import { useAppStore } from '../store/appStore';

export function CardReader() {
  const readerOpen = useAppStore((s) => s.readerOpen);
  const readerIdx = useAppStore((s) => s.readerIdx);
  const closeCardReader = useAppStore((s) => s.closeCardReader);
  const stepCardReader = useAppStore((s) => s.stepCardReader);
  const openReaderFullSheet = useAppStore((s) => s.openReaderFullSheet);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  const list = engine.getAllCascadeCards();
  const item = list[readerIdx];
  const card = item?.card;

  useEffect(() => {
    if (readerOpen && bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [readerOpen, readerIdx]);

  const railBackground = card?.slateRail
    ? 'repeating-linear-gradient(90deg, #264653 0px, #264653 18px, #4F7D8F 18px, #4F7D8F 36px)'
    : 'repeating-linear-gradient(90deg, #D95400 0px, #D95400 18px, #F59E0B 18px, #F59E0B 36px)';

  return (
    <div
      id="card-reader-overlay"
      className={readerOpen ? 'open' : undefined}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCardReader();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="포트폴리오 카드 크게 읽기"
    >
      <div id="card-reader-frame" onClick={(e) => e.stopPropagation()}>
        <div className="popup-platform-rail" id="reader-rail" style={{ background: railBackground }} />
        <div
          className="px-4 sm:px-5 py-3 flex items-center justify-between gap-2 no-print"
          style={{ backgroundColor: 'var(--canvas)', boxShadow: 'inset 0 -1px 0 0 var(--hairline)' }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span
              id="reader-counter"
              className="text-[11px] font-bold px-2 py-0.5 rounded-md tabular text-white shrink-0"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {readerIdx + 1} / {list.length}
            </span>
            <span id="reader-title" className="text-xs sm:text-sm font-bold truncate">
              {card?.title || '카드 크게 읽기'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => closeCardReader()}
            className="action-btn action-btn-dark py-1.5 px-3 text-xs shrink-0"
          >
            닫기
          </button>
        </div>
        <div id="card-reader-body" ref={bodyRef} className="space-y-4">
          {readerOpen && card && <CardContent key={card.id} card={card} mode="reader" />}
        </div>
        <div
          className="px-4 sm:px-5 py-3 flex items-center justify-between gap-2 no-print"
          style={{ backgroundColor: 'var(--canvas)', boxShadow: 'inset 0 1px 0 0 var(--hairline)' }}
        >
          <button type="button" onClick={() => stepCardReader(-1)} className="action-btn action-btn-soft px-3.5 py-2 text-xs">
            ◀ 이전 카드
          </button>
          <button
            type="button"
            onClick={openReaderFullSheet}
            className="action-btn paper-recessed px-3 py-2 text-xs hidden sm:inline-flex"
          >
            프로젝트 전체 보기
          </button>
          <button type="button" onClick={() => stepCardReader(1)} className="action-btn action-btn-dark px-3.5 py-2 text-xs">
            다음 카드 ▶
          </button>
        </div>
      </div>
    </div>
  );
}
