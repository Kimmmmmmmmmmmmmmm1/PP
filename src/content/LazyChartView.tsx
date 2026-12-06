import { Suspense, lazy } from 'react';
import type { ChartKind } from '../game/types';
import { preloadChartView } from '../utils/mediaPreloader';

const ChartView = lazy(() => preloadChartView().then((m) => ({ default: m.ChartView })));

interface LazyChartViewProps {
  kind: ChartKind;
  compact?: boolean;
}

export function LazyChartView({ kind, compact = false }: LazyChartViewProps) {
  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center text-[11px]" style={{ color: 'var(--ink-3)' }}>
          차트 불러오는 중...
        </div>
      }
    >
      <ChartView kind={kind} compact={compact} />
    </Suspense>
  );
}
