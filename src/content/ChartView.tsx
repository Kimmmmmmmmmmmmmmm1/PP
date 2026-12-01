import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { CHARTS_DATA } from '../data/profile';
import type { ChartKind } from '../game/types';

Chart.defaults.font.family = '"Pretendard Variable", "Pretendard", sans-serif';
Chart.defaults.color = '#57544E';

interface ChartViewProps {
  kind: ChartKind;
  compact?: boolean;
}

export function ChartView({ kind, compact = false }: ChartViewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;

    const spec = CHARTS_DATA[kind];
    const tickSize = compact ? 10 : 11;
    const cGrid = 'rgba(22, 21, 19, 0.07)';

    const baseOptions = {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 350 },
      layout: { padding: { top: 2, right: 6, bottom: 0, left: 0 } },
      plugins: {
        legend: {
          position: 'top' as const,
          align: 'end' as const,
          labels: { boxWidth: 9, padding: 6, font: { size: tickSize } },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          max: spec.yMax,
          border: { display: false },
          grid: { color: cGrid },
          ticks: {
            stepSize: spec.yStep,
            font: { size: tickSize },
            callback: (v: string | number) => `${v}${spec.yUnit}`,
          },
        },
        x: {
          border: { display: false },
          grid: { display: false },
          ticks: { font: { size: tickSize } },
        },
      },
    };

    const chart =
      spec.type === 'bar'
        ? new Chart(el, {
            type: 'bar',
            data: { labels: spec.labels, datasets: spec.datasets },
            options: baseOptions,
          })
        : new Chart(el, {
            type: 'line',
            data: { labels: spec.labels, datasets: spec.datasets },
            options: baseOptions,
          });

    return () => {
      chart.destroy();
    };
  }, [kind, compact]);

  return <canvas ref={canvasRef} />;
}
