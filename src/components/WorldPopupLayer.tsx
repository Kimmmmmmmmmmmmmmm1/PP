import { memo, useCallback } from 'react';
import { CardContent } from '../content/CardContent';
import { engine } from '../game/engineInstance';
import { useAppStore } from '../store/appStore';

const WorldPopupCard = memo(function WorldPopupCard({ cardId }: { cardId: string }) {
  const card = engine.findCard(cardId);
  const setRef = useCallback(
    (el: HTMLDivElement | null) => {
      engine.registerCardEl(cardId, el);
    },
    [cardId]
  );

  if (!card) return null;

  return (
    <div
      ref={setRef}
      className={`world-popup-card${card.slateRail ? ' slate-rail' : ''}`}
      style={{ width: `${card.w}px`, height: `${card.h}px`, display: 'none' }}
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
    >
      <CardContent card={card} mode="world" />
    </div>
  );
});

export function WorldPopupLayer() {
  const spawnedCardIds = useAppStore((s) => s.spawnedCardIds);

  return (
    <div id="world-popup-layer" aria-live="polite">
      {spawnedCardIds.map((id) => (
        <WorldPopupCard key={id} cardId={id} />
      ))}
    </div>
  );
}
