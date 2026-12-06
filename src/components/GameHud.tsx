import { useAppStore } from '../store/appStore';

const NAV_BLOCKS = [
  { id: 'b1-1', desktop: '쿠키 진단', mobile: '진단' },
  { id: 'b1-2', desktop: '재화 분석', mobile: '분석' },
  { id: 'b1-3', desktop: '개선 검증', mobile: '검증' },
  { id: 'b2', desktop: 'Blunder to Brilliant', mobile: '체스' },
  { id: 'b3', desktop: '한글 워드', mobile: '한글' },
  { id: 'b4', desktop: 'ExamMaker', mobile: '시험지' },
];

export function GameHud() {
  const hud = useAppStore((s) => s.hud);
  const readZoom = useAppStore((s) => s.readZoom);
  const soundOn = useAppStore((s) => s.soundOn);
  const openIntroCloseup = useAppStore((s) => s.openIntroCloseup);
  const openCoverLetter = useAppStore((s) => s.openCoverLetter);
  const jumpToBlock = useAppStore((s) => s.jumpToBlock);
  const toggleReadZoom = useAppStore((s) => s.toggleReadZoom);
  const openCardReader = useAppStore((s) => s.openCardReader);
  const toggleSound = useAppStore((s) => s.toggleSound);
  const enterDocumentMode = useAppStore((s) => s.enterDocumentMode);

  return (
    <header id="game-hud" className="fixed top-2.5 left-2.5 right-2.5 z-40 pointer-events-none no-print space-y-1.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <div className="hud-pill px-2.5 py-1.5 flex items-center gap-2 pointer-events-auto min-w-0">
          <button type="button" onClick={openIntroCloseup} className="flex items-center gap-2 text-left hover:opacity-80 transition">
            <span
              className="w-6 h-6 rounded flex items-center justify-center text-white text-xs font-bold shrink-0"
              style={{ backgroundColor: '#E82018' }}
            >
              M
            </span>
            <div className="leading-tight">
              <p className="text-xs font-bold">김동현</p>
              <p className="text-[10px] tabular" style={{ color: 'var(--ink-3)' }}>
                카드{' '}
                <span id="hud-cards" className="font-bold" style={{ color: 'var(--accent)' }}>
                  {hud.opened}/{hud.total}
                </span>
              </p>
            </div>
          </button>
        </div>

        <nav className="hud-pill p-1 hidden xl:flex items-center gap-0.5 pointer-events-auto" aria-label="포트폴리오 블럭 이동">
          <button type="button" onClick={openIntroCloseup} className="stage-chip">
            프로필
          </button>
          <button type="button" onClick={openCoverLetter} className="stage-chip">
            자소서
          </button>
          {NAV_BLOCKS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => jumpToBlock(b.id)}
              className={`stage-chip${hud.clearedBlocks[b.id] ? ' cleared' : ''}`}
            >
              {b.desktop}
            </button>
          ))}
          <button
            type="button"
            onClick={() => jumpToBlock('closing')}
            className={`stage-chip${hud.flagCleared ? ' cleared' : ''}`}
          >
            ★
          </button>
        </nav>

        <div className="hud-pill p-1 flex items-center gap-1 pointer-events-auto shrink-0">
          <button
            type="button"
            onClick={toggleReadZoom}
            className="action-btn action-btn-soft px-2 sm:px-2.5 py-1 text-[10.5px] sm:text-[11px]"
          >
            <span>{readZoom ? '읽기줌 ON' : '읽기줌 OFF'}</span>
          </button>
          <button
            type="button"
            onClick={() => openCardReader()}
            className="action-btn action-btn-accent px-2 sm:px-2.5 py-1 text-[10.5px] sm:text-[11px]"
          >
            카드 리더
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? '사운드 끄기' : '사운드 켜기'}
            title={soundOn ? '사운드 ON' : '사운드 OFF'}
            className="action-btn action-btn-soft inline-flex items-center justify-center px-2 py-1"
          >
            {soundOn ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={enterDocumentMode}
            className="action-btn action-btn-accent px-2.5 py-1 text-[10.5px] sm:text-[11px]"
          >
            전체 문서
          </button>
        </div>
      </div>

      <nav className="xl:hidden max-w-7xl mx-auto flex pointer-events-auto" aria-label="모바일 빠른 이동">
        <div className="hud-pill p-1 flex items-center gap-0.5 overflow-x-auto no-scrollbar max-w-full">
          <button type="button" onClick={openIntroCloseup} className="stage-chip">
            프로필
          </button>
          <button type="button" onClick={openCoverLetter} className="stage-chip">
            자소서
          </button>
          {NAV_BLOCKS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => jumpToBlock(b.id)}
              className={`stage-chip${hud.clearedBlocks[b.id] ? ' cleared' : ''}`}
            >
              {b.mobile}
            </button>
          ))}
          <button
            type="button"
            onClick={() => jumpToBlock('closing')}
            className={`stage-chip${hud.flagCleared ? ' cleared' : ''}`}
          >
            ★
          </button>
        </div>
      </nav>
    </header>
  );
}
