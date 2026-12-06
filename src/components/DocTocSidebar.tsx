import { useEffect, useMemo, useState } from 'react';
import { useAppStore } from '../store/appStore';

interface MajorSectionSpec {
  id: string;
  label: string;
  defaultSub: number;
}

interface RailTick {
  key: string;
  sectionId: string;
  label?: string;
  fraction: number;
  isMajor: boolean;
}

const MAJOR_SECTIONS: MajorSectionSpec[] = [
  { id: 'sheet-profile', label: '프로필', defaultSub: 1 },
  { id: 'sheet-coverletter', label: '자기소개서', defaultSub: 4 },
  { id: 'sheet-case-01', label: '01 · Word Cookies!®', defaultSub: 6 },
  { id: 'sheet-case-02', label: '02 · Blunder to Brilliant', defaultSub: 3 },
  { id: 'sheet-case-03', label: '03 · 한글 워드', defaultSub: 4 },
  { id: 'sheet-case-04', label: '04 · ExamMaker', defaultSub: 2 },
  { id: 'sheet-closing', label: '마무리', defaultSub: 0 },
];

function buildTicks(subCounts: number[]): RailTick[] {
  const result: RailTick[] = [];
  MAJOR_SECTIONS.forEach((sec, secIdx) => {
    result.push({
      key: `${sec.id}-major`,
      sectionId: sec.id,
      label: sec.label,
      fraction: 0,
      isMajor: true,
    });

    const subCount = subCounts[secIdx] ?? sec.defaultSub;
    for (let i = 0; i < subCount; i++) {
      result.push({
        key: `${sec.id}-sub-${i}`,
        sectionId: sec.id,
        fraction: (i + 1) / (subCount + 1),
        isMajor: false,
      });
    }
  });
  return result;
}

export function DocTocSidebar() {
  const documentMode = useAppStore((s) => s.documentMode);
  const exitDocumentMode = useAppStore((s) => s.exitDocumentMode);

  const [subCounts, setSubCounts] = useState<number[]>(() =>
    MAJOR_SECTIONS.map((s) => s.defaultSub),
  );
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    if (!documentMode) return;

    const computeSubCounts = () => {
      const next = MAJOR_SECTIONS.map((sec) => {
        if (sec.id === 'sheet-closing') return 0;
        const el = document.getElementById(sec.id);
        if (!el) return sec.defaultSub;
        return Math.min(7, Math.max(1, Math.round(el.offsetHeight / 155) - 1));
      });

      setSubCounts((prev) =>
        prev.length === next.length && prev.every((v, i) => v === next[i])
          ? prev
          : next,
      );
    };

    computeSubCounts();

    const frame = document.getElementById('portfolio-modal-frame');
    let observer: ResizeObserver | null = null;
    if (frame && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(computeSubCounts);
      observer.observe(frame);
    }

    window.addEventListener('resize', computeSubCounts);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', computeSubCounts);
    };
  }, [documentMode]);

  const ticks = useMemo(() => buildTicks(subCounts), [subCounts]);

  useEffect(() => {
    if (!documentMode || ticks.length === 0) return;

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveIndex(ticks.length - 1);
        return;
      }

      let currentIdx = 0;
      for (let i = 0; i < ticks.length; i++) {
        const tick = ticks[i];
        const el = document.getElementById(tick.sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const tickTop = rect.top + rect.height * tick.fraction;
        if (tickTop <= 150) {
          currentIdx = i;
        }
      }
      setActiveIndex(currentIdx);
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [documentMode, ticks]);

  if (!documentMode) return null;

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, ticks.length - 1));
  const activeSectionId = ticks[safeActiveIndex]?.sectionId ?? MAJOR_SECTIONS[0].id;

  const scrollToTick = (tick: RailTick, idx: number) => {
    const el = document.getElementById(tick.sectionId);
    if (!el) return;
    setActiveIndex(idx);
    const rect = el.getBoundingClientRect();
    const targetTop = Math.max(
      0,
      window.scrollY + rect.top + rect.height * tick.fraction - 28,
    );
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  return (
    <>
      <aside id="doc-toc-sidebar" className="no-print" aria-label="문서 목차">
        <nav className="doc-toc-rail" aria-label="목차 바로가기">
          {ticks.map((tick, idx) => {
            const isActive = idx === safeActiveIndex;
            const isNear = Math.abs(idx - safeActiveIndex) === 1;
            const isSectionActive =
              tick.isMajor && tick.sectionId === activeSectionId;

            return (
              <button
                key={tick.key}
                type="button"
                onClick={() => scrollToTick(tick, idx)}
                aria-label={tick.label ?? '세부 구간'}
                className={`doc-toc-tick ${tick.isMajor ? 'is-major' : 'is-minor'}${
                  isActive ? ' active' : ''
                }${isNear ? ' near' : ''}${
                  isSectionActive ? ' section-active' : ''
                }`}
              >
                {tick.isMajor && tick.label && (
                  <span className="doc-toc-label">{tick.label}</span>
                )}
                <span className="doc-toc-bar" />
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="fixed bottom-5 right-5 z-40 no-print">
        <button
          id="doc-back-game-btn"
          type="button"
          onClick={exitDocumentMode}
          className="action-btn action-btn-dark shadow-md"
        >
          ← 2D 게임으로
        </button>
      </div>
    </>
  );
}
