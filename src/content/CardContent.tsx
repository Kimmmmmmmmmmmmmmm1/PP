import { useEffect, useState } from 'react';
import { CARDS_DATA } from '../data/cards';
import { PROFILE_DATA } from '../data/profile';
import type { CardData, CardId } from '../data/types';
import type { PortfolioCard } from '../game/types';
import { useAppStore } from '../store/appStore';
import { ChartView } from './ChartView';
import { RichTextView, TONE_COLOR } from './RichTextView';

interface CardContentProps {
  card: PortfolioCard;
  mode: 'world' | 'reader';
}

export function CardContent({ card, mode }: CardContentProps) {
  const isR = mode === 'reader';
  const wireframe = useAppStore((s) => s.wireframe);
  const setWireframe = useAppStore((s) => s.setWireframe);
  const openCardReader = useAppStore((s) => s.openCardReader);
  const trailerUrl = useAppStore((s) => s.trailerUrl);
  const editorPrefix = isR ? 'reader' : 'world';
  const trailerEditorOpen = useAppStore((s) => s.trailerEditors[editorPrefix]);
  const openTrailerLink = useAppStore((s) => s.openTrailerLink);
  const toggleTrailerEditor = useAppStore((s) => s.toggleTrailerEditor);
  const saveTrailerUrl = useAppStore((s) => s.saveTrailerUrl);
  const images = useAppStore((s) => s.images);
  const setImage = useAppStore((s) => s.setImage);
  const resumeExploreFromCastle = useAppStore((s) => s.resumeExploreFromCastle);
  const openCoverLetter = useAppStore((s) => s.openCoverLetter);
  const enterDocumentMode = useAppStore((s) => s.enterDocumentMode);
  const preparePrint = useAppStore((s) => s.preparePrint);

  const [trailerDraft, setTrailerDraft] = useState(trailerUrl);
  const [chartViewMode, setChartViewMode] = useState<'media' | 'chart'>('media');
  const [codeViewMode, setCodeViewMode] = useState<'media' | 'code'>('media');
  useEffect(() => {
    setTrailerDraft(trailerUrl);
  }, [trailerUrl]);

  const data: CardData = CARDS_DATA[card.id as CardId] ?? CARDS_DATA['goal-card'];
  const rail = isR ? null : <div className="popup-platform-rail" />;
  const bodyClass = isR ? 'space-y-4' : 'world-card-body';
  const readBtn = isR ? null : (
    <button
      type="button"
      className="card-zoom-btn"
      onClick={() => openCardReader(card.id)}
      title="큰 글씨로 읽기 (E)"
    >
      크게 읽기
    </button>
  );
  const tLabel = isR ? 'text-xs font-bold' : 'text-[10.5px] font-bold';
  const tTitle = isR ? 'text-lg sm:text-xl font-bold leading-snug' : 'text-[13px] font-bold leading-snug';
  const tBody = isR ? 'text-sm leading-relaxed' : 'text-[10.8px] leading-[1.48]';

  const renderBody = () => {
    switch (data.kind) {
      case 'boxes':
        return (
          <>
            <div className="flex items-center justify-between gap-2 shrink-0">
              <span className={tLabel} style={{ color: TONE_COLOR[data.labelTone] }}>{data.label}</span>
              {readBtn}
            </div>
            {data.title && <h3 className={`${tTitle} shrink-0`}>{data.title}</h3>}
            <div className={`space-y-1.5 ${tBody} flex-1`} style={{ color: 'var(--ink-2)' }}>
              {data.boxes.map((box, idx) => (
                <div key={idx} className={`paper-recessed ${isR ? (data.boxPadding === 'lg' ? 'p-3.5' : 'p-3') : 'p-2'}`}>
                  <strong style={{ color: TONE_COLOR[box.headingTone] }}>{box.heading}</strong>
                  <br />
                  {box.body}
                </div>
              ))}
            </div>
            {data.footer && (
              <p className={`${isR ? 'text-xs p-3' : 'text-[10px] px-2 py-1'} paper-recessed shrink-0`} style={{ color: 'var(--ink-2)' }}>
                <RichTextView spans={data.footer} />
              </p>
            )}
          </>
        );

      case 'chart': {
        const showMedia = Boolean(data.media && chartViewMode === 'media');
        return (
          <>
            <div className="flex items-center justify-between gap-1.5 shrink-0">
              <span className={`${tLabel} truncate`} style={{ color: TONE_COLOR[data.labelTone] }}>
                {data.label}
              </span>
              <div className="flex items-center gap-1 shrink-0">
                {data.media && (
                  <div className="wf-switch">
                    <button
                      type="button"
                      onClick={() => setChartViewMode('media')}
                      className={`wf-btn${chartViewMode === 'media' ? ' active' : ''}`}
                    >
                      {data.media.toggleLabels[0]}
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartViewMode('chart')}
                      className={`wf-btn${chartViewMode === 'chart' ? ' active' : ''}`}
                    >
                      {data.media.toggleLabels[1]}
                    </button>
                  </div>
                )}
                {readBtn}
              </div>
            </div>
            <p className={`${isR ? 'text-base font-bold' : 'text-[11px] font-bold leading-tight'} shrink-0`}>
              {data.subtitle}
            </p>
            {showMedia && data.media ? (
              <div
                className={
                  isR
                    ? 'rounded-lg overflow-hidden border border-black/10'
                    : 'flex-1 min-h-0 rounded-lg overflow-hidden border border-black/10 flex items-center justify-center'
                }
                style={{ backgroundColor: '#1B1A17' }}
              >
                <img
                  src={data.media.src}
                  alt={data.media.alt}
                  className={isR ? 'w-full h-auto block' : 'w-full h-full object-contain block'}
                />
              </div>
            ) : (
              <div className={isR ? 'relative w-full h-[270px]' : 'world-chart-wrap'}>
                <ChartView kind={data.chartKind} compact={!isR} />
              </div>
            )}
          </>
        );
      }

      case 'table':
        return (
          <>
            <div className="flex items-center justify-between gap-2 shrink-0">
              <span className={tLabel} style={{ color: TONE_COLOR[data.labelTone] }}>{data.label}</span>
              {readBtn}
            </div>
            {data.intro && (
              <p className={`${tBody} shrink-0`} style={{ color: 'var(--ink-2)' }}>
                {data.intro}
              </p>
            )}
            <div className="overflow-x-auto flex-1">
              <table className={`${isR ? 'editorial-table text-xs sm:text-sm' : 'mini-table'} tabular`}>
                <thead>
                  <tr>
                    {data.headers.map((h, i) => (
                      <th
                        key={i}
                        className={h.className}
                        style={h.tone ? { color: TONE_COLOR[h.tone] } : undefined}
                      >
                        {h.text}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.rows.map((row, ri) => (
                    <tr key={ri}>
                      <td className="font-bold" style={row.labelMuted ? { color: 'var(--ink-3)' } : undefined}>
                        {row.label}
                      </td>
                      {row.cells.map((cell, ci) => (
                        <td key={ci} colSpan={cell.colSpan}>
                          <RichTextView spans={cell.content} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {data.footer && (
              <p className={`${isR ? 'text-xs p-3' : 'text-[10px] px-2 py-1'} leading-snug paper-recessed shrink-0`} style={{ color: 'var(--ink-2)' }}>
                <RichTextView spans={data.footer} />
              </p>
            )}
          </>
        );

      case 'wireframe': {
        const wf = data.wireframe;
        return (
          <>
            <div className="flex items-center justify-between gap-1.5 shrink-0">
              <span className={tLabel} style={{ color: TONE_COLOR[data.labelTone] }}>{data.label}</span>
              <div className="flex items-center gap-1">
                <div className="wf-switch">
                  <button
                    type="button"
                    onClick={() => setWireframe('asis')}
                    className={`wf-btn${wireframe === 'asis' ? ' active' : ''}`}
                  >
                    현재
                  </button>
                  <button
                    type="button"
                    onClick={() => setWireframe('tobe')}
                    className={`wf-btn${wireframe === 'tobe' ? ' active' : ''}`}
                  >
                    개선안
                  </button>
                </div>
                {readBtn}
              </div>
            </div>
            <div className={`phone-shell ${isR ? 'max-w-[300px] mx-auto w-full' : 'flex-1 min-h-0 flex flex-col'}`}>
              <div className={`phone-viewport ${isR ? 'p-4 space-y-3' : 'p-2.5 flex-1 flex flex-col justify-between gap-1.5'}`}>
                <div className="rounded-lg px-2 py-1.5 text-center" style={{ background: '#F3EFE6' }}>
                  <p className={`${isR ? 'text-[11px]' : 'text-[9.5px]'} font-bold`} style={{ color: '#8C5A2B' }}>
                    {wf.progressText}
                  </p>
                  <div className="w-full h-1.5 rounded-full mt-1 overflow-hidden" style={{ background: '#E2D9C8' }}>
                    <div className="h-full" style={{ width: `${wf.progressPercent}%`, background: '#D95400' }} />
                  </div>
                </div>
                {wireframe === 'asis' ? (
                  <div className="space-y-2 text-center py-1">
                    <div className="rounded-lg p-2.5" style={{ background: '#F4EFEA' }}>
                      <p className={`${isR ? 'text-sm' : 'text-[11px]'} font-bold`} style={{ color: '#9A2C2C' }}>{wf.asis.title}</p>
                      <p className={isR ? 'text-xs' : 'text-[9.5px]'} style={{ color: '#57534E' }}>{wf.asis.desc}</p>
                    </div>
                    <div className={`py-2 rounded-lg ${isR ? 'text-xs' : 'text-[9.5px]'} font-semibold`} style={{ background: '#E7E5E4', color: '#78716C' }}>
                      {wf.asis.cta}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="rounded-lg p-2 text-center" style={{ background: '#EDF2F0' }}>
                      <p className={`${isR ? 'text-xs' : 'text-[9.5px]'} font-bold`} style={{ color: '#264653' }}>
                        {wf.tobeA.cardTitle}
                      </p>
                      <div className={`mt-1 py-1.5 rounded text-white ${isR ? 'text-xs' : 'text-[9.5px]'} font-bold`} style={{ background: '#264653' }}>
                        {wf.tobeA.cta}
                      </div>
                    </div>
                    {wf.branchNote && (
                      <p className={`${isR ? 'text-[10px]' : 'text-[9px]'} text-center font-semibold`} style={{ color: 'var(--ink-3)' }}>
                        {wf.branchNote}
                      </p>
                    )}
                    <div className="rounded-lg p-2" style={{ background: '#FBF1EA' }}>
                      <div className={`flex justify-between ${isR ? 'text-xs' : 'text-[9.5px]'} font-bold`} style={{ color: '#D95400' }}>
                        <span>{wf.tobeB.title}</span>
                        <span>{wf.tobeB.badge}</span>
                      </div>
                      <p className={isR ? 'text-[11px]' : 'text-[9.5px]'} style={{ color: '#57534E' }}>
                        {wf.tobeB.desc}
                      </p>
                      <div className={`mt-1 py-1.5 rounded text-white text-center ${isR ? 'text-xs' : 'text-[9.5px]'} font-bold tabular`} style={{ background: '#D95400' }}>
                        {wf.tobeB.cta}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        );
      }

      case 'trailer-story':
        return (
          <>
            <div className="flex items-center justify-between gap-2 shrink-0">
              <span className={tLabel} style={{ color: TONE_COLOR[data.labelTone] }}>{data.label}</span>
              {readBtn}
            </div>
            <h3 className={`${tTitle} shrink-0`}>{data.title}</h3>
            <p className={`${tBody} flex-1`} style={{ color: 'var(--ink-2)' }}>
              <RichTextView spans={data.body} />
            </p>
            {trailerEditorOpen && (
              <div className="flex items-center gap-1.5">
                <input
                  type="url"
                  placeholder={data.placeholder}
                  value={trailerDraft}
                  onChange={(e) => setTrailerDraft(e.target.value)}
                  className="flex-1 min-w-0 px-2 py-1 rounded text-[10px] bg-white border border-black/15"
                />
                <button
                  type="button"
                  onClick={() => saveTrailerUrl(trailerDraft)}
                  className="card-zoom-btn"
                >
                  저장
                </button>
              </div>
            )}
            <div className="flex items-center justify-between gap-1.5 pt-1 rule-top shrink-0">
              <button
                type="button"
                onClick={openTrailerLink}
                className="card-zoom-btn"
                style={{ background: '#D95400', padding: '4px 9px' }}
              >
                {data.trailerBtnLabel}
              </button>
              <button
                type="button"
                onClick={() => toggleTrailerEditor(editorPrefix)}
                className="card-zoom-btn soft"
              >
                {data.editorBtnLabel}
              </button>
            </div>
          </>
        );

      case 'paragraphs':
        return (
          <>
            <div className="flex items-center justify-between gap-2 shrink-0">
              <span className={tLabel} style={{ color: TONE_COLOR[data.labelTone] }}>{data.label}</span>
              {readBtn}
            </div>
            {data.title && <h3 className={`${tTitle} shrink-0`}>{data.title}</h3>}
            <div className={`space-y-1.5 ${tBody} flex-1`} style={{ color: 'var(--ink-2)' }}>
              {data.paragraphs.map((p, idx) => (
                <p key={idx}>
                  <RichTextView spans={p} />
                </p>
              ))}
            </div>
          </>
        );

      case 'screens':
        return (
          <>
            <div className="flex items-center justify-between gap-2 shrink-0">
              <span className={tLabel} style={{ color: TONE_COLOR[data.labelTone] }}>{data.label}</span>
              {readBtn}
            </div>
            <div className={`grid grid-cols-2 gap-2.5 ${isR ? 'h-56' : 'flex-1 min-h-0'}`}>
              {data.slots.map((slot) => {
                const imgSrc = images[slot.imageKey];
                return (
                  <label
                    key={slot.imageKey}
                    className={`upload-slot relative flex flex-col items-center justify-center cursor-pointer overflow-hidden text-center ${
                      imgSrc ? 'p-1' : 'p-2'
                    }`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setImage(slot.imageKey, e.target.files?.[0])}
                    />
                    {imgSrc ? (
                      <img src={imgSrc} className="w-full h-full object-contain" alt={slot.alt} />
                    ) : (
                      <span className={`${isR ? 'text-xs' : 'text-[10px]'} font-semibold`} style={{ color: 'var(--ink-3)' }}>
                        {slot.placeholderLines[0]}
                        <br />
                        {slot.placeholderLines[1]}
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </>
        );

      case 'code': {
        const showMedia = Boolean(data.media && codeViewMode === 'media');
        return (
          <>
            <div className="flex items-center justify-between gap-1.5 shrink-0">
              <span className={`${tLabel} truncate`} style={{ color: TONE_COLOR[data.labelTone] }}>
                {data.label}
              </span>
              <div className="flex items-center gap-1 shrink-0">
                {data.media && (
                  <div className="wf-switch">
                    <button
                      type="button"
                      onClick={() => setCodeViewMode('media')}
                      className={`wf-btn${codeViewMode === 'media' ? ' active' : ''}`}
                    >
                      {data.media.toggleLabels[0]}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCodeViewMode('code')}
                      className={`wf-btn${codeViewMode === 'code' ? ' active' : ''}`}
                    >
                      {data.media.toggleLabels[1]}
                    </button>
                  </div>
                )}
                {readBtn}
              </div>
            </div>
            {showMedia && data.media ? (
              <>
                <div
                  className={
                    isR
                      ? 'rounded-lg overflow-hidden border border-black/10'
                      : 'flex-1 min-h-0 rounded-lg overflow-hidden border border-black/10 flex items-center justify-center'
                  }
                  style={{ backgroundColor: '#111318' }}
                >
                  <img
                    src={data.media.src}
                    alt={data.media.alt}
                    className={isR ? 'w-full h-auto block' : 'w-full h-full object-contain block'}
                  />
                </div>
                {isR && (
                  <div className="paper-recessed p-3.5 text-xs leading-snug" style={{ color: 'var(--ink-2)' }}>
                    <RichTextView spans={data.note} />
                  </div>
                )}
              </>
            ) : (
              <>
                <pre
                  className={`code-surface ${isR ? 'p-3.5 text-xs' : 'p-2 text-[9px]'} leading-[1.4] overflow-x-auto shrink-0`}
                  style={{ margin: 0 }}
                >
                  <code>
                    {'{\n  '}
                    <span className="tok-str">&quot;title&quot;</span>
                    {': '}
                    <span className="tok-str">&quot;{data.code.title}&quot;</span>
                    {',\n  '}
                    <span className="tok-str">&quot;questions&quot;</span>
                    {': [{ '}
                    <span className="tok-str">&quot;q&quot;</span>
                    {': '}
                    <span className="tok-str">&quot;{data.code.q}&quot;</span>
                    {', '}
                    <span className="tok-str">&quot;choices&quot;</span>
                    {': [...], '}
                    <span className="tok-str">&quot;ans&quot;</span>
                    {': '}
                    <span className="tok-num">{data.code.ans}</span>
                    {' }]\n}'}
                  </code>
                </pre>
                <div className={`paper-recessed ${isR ? 'p-3.5 text-xs' : 'p-2 text-[10.2px]'} leading-snug flex-1`} style={{ color: 'var(--ink-2)' }}>
                  <RichTextView spans={data.note} />
                </div>
              </>
            )}
          </>
        );
      }

      case 'goal':
        return (
          <>
            <div className="flex items-center justify-between gap-2 shrink-0">
              <span className={tLabel} style={{ color: TONE_COLOR[data.labelTone] }}>{data.label}</span>
              <span
                className="text-[9.5px] font-bold px-1.5 py-0.5 rounded"
                style={{ background: 'var(--accent-tint)', color: 'var(--accent)' }}
              >
                {data.badge}
              </span>
            </div>
            <h3 className={`${tTitle} shrink-0`}>{data.title}</h3>
            <p className={`${tBody} flex-1`} style={{ color: 'var(--ink-2)' }}>
              {data.body}
            </p>
            <div className="flex items-center justify-between gap-1.5 pt-2 rule-top shrink-0">
              <div className="text-[10px] leading-tight">
                <strong style={{ color: 'var(--ink-1)' }}>{PROFILE_DATA.name}</strong> · {PROFILE_DATA.email}
                <br />
                <span style={{ color: 'var(--ink-3)' }}>{PROFILE_DATA.phone}</span>
              </div>
              <div className="flex gap-1">
                <button type="button" onClick={resumeExploreFromCastle} className="card-zoom-btn soft">
                  다시 구경
                </button>
                <button type="button" onClick={openCoverLetter} className="card-zoom-btn soft">
                  자소서
                </button>
                <button type="button" onClick={enterDocumentMode} className="card-zoom-btn">
                  전체 문서
                </button>
                <button
                  type="button"
                  onClick={preparePrint}
                  className="card-zoom-btn"
                  style={{ background: '#D95400' }}
                >
                  PDF
                </button>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <>
      {rail}
      <div className={bodyClass}>{renderBody()}</div>
    </>
  );
}
