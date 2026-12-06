import { useState } from 'react';
import { MediaAsset } from '../components/MediaAsset';
import { CARDS_DATA } from '../data/cards';
import { PROFILE_DATA } from '../data/profile';
import type { CardData, CardId } from '../data/types';
import type { PortfolioCard } from '../game/types';
import { useAppStore } from '../store/appStore';
import { isVideoAsset } from '../utils/mediaPreloader';
import { LazyChartView } from './LazyChartView';
import { RichTextView, TONE_COLOR } from './RichTextView';

interface CardContentProps {
  card: PortfolioCard;
  mode: 'world' | 'reader';
}

export function CardContent({ card, mode }: CardContentProps) {
  const isR = mode === 'reader';
  const wireframe = useAppStore((s) => s.wireframe);
  const setWireframe = useAppStore((s) => s.setWireframe);
  const wireframeSegment = useAppStore((s) => s.wireframeSegment);
  const setWireframeSegment = useAppStore((s) => s.setWireframeSegment);
  const openLightbox = useAppStore((s) => s.openLightbox);
  const openCardReader = useAppStore((s) => s.openCardReader);
  const images = useAppStore((s) => s.images);
  const resumeExploreFromCastle = useAppStore((s) => s.resumeExploreFromCastle);
  const openCoverLetter = useAppStore((s) => s.openCoverLetter);
  const enterDocumentMode = useAppStore((s) => s.enterDocumentMode);

  const [chartViewMode, setChartViewMode] = useState<'media' | 'chart'>('media');
  const [codeViewMode, setCodeViewMode] = useState<'media' | 'code'>('media');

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
      case 'boxes': {
        const hasImages = Boolean(data.evidenceImages && data.evidenceImages.length > 0);
        return (
          <>
            <div className="flex items-center justify-between gap-2 shrink-0">
              <span className={tLabel} style={{ color: TONE_COLOR[data.labelTone] }}>{data.label}</span>
              {readBtn}
            </div>
            {data.title && <h3 className={`${tTitle} shrink-0`}>{data.title}</h3>}
            {hasImages && data.evidenceImages ? (
              isR ? (
                <div className="space-y-3">
                  <div className={`space-y-2 ${tBody}`} style={{ color: 'var(--ink-2)' }}>
                    {data.boxes.map((box, idx) => (
                      <div key={idx} className={`paper-recessed ${data.boxPadding === 'lg' ? 'p-3.5' : 'p-3'}`}>
                        <strong style={{ color: TONE_COLOR[box.headingTone] }}>{box.heading}</strong>
                        <br />
                        {box.body}
                      </div>
                    ))}
                  </div>
                  <div className={`grid gap-3 ${data.evidenceImages.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
                    {data.evidenceImages.map((img, idx) => (
                      <figure key={idx} className="space-y-1.5">
                        <button
                          type="button"
                          onClick={() => openLightbox(img)}
                          className="w-full h-60 rounded-lg border border-black/10 bg-[#F5F4F0] p-1.5 flex items-center justify-center overflow-hidden cursor-zoom-in"
                          title="클릭하여 크게 보기"
                        >
                          <img src={img.src} alt={img.alt} className="w-full h-full object-contain" decoding="async" />
                        </button>
                        <figcaption className="text-[11px] leading-snug" style={{ color: 'var(--ink-3)' }}>
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex-1 min-h-0 flex gap-2">
                  <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5 text-[9.8px] leading-[1.35]" style={{ color: 'var(--ink-2)' }}>
                    {data.boxes.map((box, idx) => (
                      <div key={idx} className="paper-recessed p-1.5">
                        <strong style={{ color: TONE_COLOR[box.headingTone] }}>{box.heading}</strong>
                        <br />
                        {box.body}
                      </div>
                    ))}
                  </div>
                  <div
                    className={`shrink-0 grid gap-1 ${
                      data.evidenceImages.length > 1 ? 'w-[106px] grid-cols-2' : 'w-[88px] grid-cols-1'
                    }`}
                  >
                    {data.evidenceImages.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => openLightbox(img)}
                        className="h-full min-h-0 rounded-lg border border-black/10 bg-[#F5F4F0] p-1 flex flex-col items-center justify-center overflow-hidden cursor-zoom-in"
                        title={`${img.alt} — 클릭하여 확대`}
                      >
                        <img src={img.src} alt={img.alt} className="w-full h-full object-contain" decoding="async" />
                      </button>
                    ))}
                  </div>
                </div>
              )
            ) : (
              <div className={`space-y-1.5 ${tBody} flex-1`} style={{ color: 'var(--ink-2)' }}>
                {data.boxes.map((box, idx) => (
                  <div key={idx} className={`paper-recessed ${isR ? (data.boxPadding === 'lg' ? 'p-3.5' : 'p-3') : 'p-2'}`}>
                    <strong style={{ color: TONE_COLOR[box.headingTone] }}>{box.heading}</strong>
                    <br />
                    {box.body}
                  </div>
                ))}
              </div>
            )}
            {data.footer && (
              <p className={`${isR ? 'text-xs p-3' : 'text-[10px] px-2 py-1'} paper-recessed shrink-0`} style={{ color: 'var(--ink-2)' }}>
                <RichTextView spans={data.footer} />
              </p>
            )}
          </>
        );
      }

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
                <MediaAsset
                  src={data.media.src}
                  poster={data.media.poster}
                  alt={data.media.alt}
                  className={isR ? 'w-full h-auto block' : 'w-full h-full object-contain block'}
                />
              </div>
            ) : (
              data.chartImage ? (
                <div
                  className={
                    isR
                      ? 'relative w-full h-[270px] rounded-lg overflow-hidden border border-black/10'
                      : 'flex-1 min-h-0 rounded-lg overflow-hidden border border-black/10 flex items-center justify-center'
                  }
                  style={{ backgroundColor: '#1B1A17' }}
                >
                  <img
                    src={data.chartImage.src}
                    alt={data.chartImage.alt}
                    className="w-full h-full object-contain"
                    decoding="async"
                  />
                </div>
              ) : (
                <div className={isR ? 'relative w-full h-[270px]' : 'world-chart-wrap'}>
                  <LazyChartView kind={data.chartKind} compact={!isR} />
                </div>
              )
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
        const seg = wireframeSegment === 'spender' ? wf.spender : wf.nonSpender;
        return (
          <>
            <div className="flex items-center justify-between gap-1.5 shrink-0">
              <span className={`${tLabel} truncate`} style={{ color: TONE_COLOR[data.labelTone] }}>{data.label}</span>
              <div className="flex items-center gap-1 shrink-0">
                <div className="wf-switch">
                  <button
                    type="button"
                    onClick={() => setWireframe('asis')}
                    className={`wf-btn${wireframe === 'asis' ? ' active' : ''}`}
                  >
                    As-Is
                  </button>
                  <button
                    type="button"
                    onClick={() => setWireframe('tobe')}
                    className={`wf-btn${wireframe === 'tobe' ? ' active' : ''}`}
                  >
                    To-Be
                  </button>
                </div>
                {readBtn}
              </div>
            </div>
            {wireframe === 'asis' ? (
              <div className={isR ? 'space-y-2 max-w-[300px] mx-auto w-full' : 'flex-1 min-h-0 flex flex-col gap-1.5'}>
                <button
                  type="button"
                  onClick={() => openLightbox(wf.asisImage)}
                  className={
                    isR
                      ? 'w-full h-72 rounded-lg border border-black/10 bg-[#F5F4F0] p-1.5 flex items-center justify-center overflow-hidden cursor-zoom-in'
                      : 'flex-1 min-h-0 rounded-lg border border-black/10 bg-[#F5F4F0] p-1 flex items-center justify-center overflow-hidden cursor-zoom-in'
                  }
                  title="클릭하여 실측 화면 확대"
                >
                  <img src={wf.asisImage.src} alt={wf.asisImage.alt} className="w-full h-full object-contain" decoding="async" />
                </button>
                <p className={`${isR ? 'text-xs' : 'text-[9.5px]'} text-center shrink-0`} style={{ color: 'var(--ink-2)' }}>
                  {wf.asisCaption}
                </p>
              </div>
            ) : seg.image ? (
              <div className={isR ? 'space-y-2 max-w-[300px] mx-auto w-full' : 'flex-1 min-h-0 flex flex-col gap-1.5'}>
                <div className="wf-switch w-full justify-between shrink-0">
                  <button
                    type="button"
                    onClick={() => setWireframeSegment('spender')}
                    className={`wf-btn flex-1 text-center${wireframeSegment === 'spender' ? ' active' : ''}`}
                  >
                    {wf.spender.tabLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setWireframeSegment('nonspender')}
                    className={`wf-btn flex-1 text-center${wireframeSegment === 'nonspender' ? ' active' : ''}`}
                  >
                    {wf.nonSpender.tabLabel}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => openLightbox(seg.image!)}
                  className={
                    isR
                      ? 'w-full h-72 rounded-lg border border-black/10 bg-[#F5F4F0] p-1.5 flex items-center justify-center overflow-hidden cursor-zoom-in'
                      : 'flex-1 min-h-0 rounded-lg border border-black/10 bg-[#F5F4F0] p-1 flex items-center justify-center overflow-hidden cursor-zoom-in'
                  }
                  title="클릭하여 To-Be 화면 확대"
                >
                  <img src={seg.image.src} alt={seg.image.alt} className="w-full h-full object-contain" decoding="async" />
                </button>
                <p className={`${isR ? 'text-xs' : 'text-[9.5px]'} text-center shrink-0`} style={{ color: 'var(--ink-2)' }}>
                  {seg.image.caption}
                </p>
              </div>
            ) : (
              <div
                className={
                  isR
                    ? 'max-w-[310px] mx-auto w-full rounded-lg border border-black/15 bg-[#FAF7F2] p-3.5 space-y-2.5'
                    : 'flex-1 min-h-0 rounded-lg border border-black/15 bg-[#FAF7F2] p-2 flex flex-col justify-between gap-1.5'
                }
              >
                <div className="wf-switch w-full justify-between">
                  <button
                    type="button"
                    onClick={() => setWireframeSegment('spender')}
                    className={`wf-btn flex-1 text-center${wireframeSegment === 'spender' ? ' active' : ''}`}
                  >
                    {wf.spender.tabLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setWireframeSegment('nonspender')}
                    className={`wf-btn flex-1 text-center${wireframeSegment === 'nonspender' ? ' active' : ''}`}
                  >
                    {wf.nonSpender.tabLabel}
                  </button>
                </div>

                <div className="text-center space-y-0.5">
                  <div className="flex items-center justify-center gap-1.5">
                    <span className={`${isR ? 'text-xs' : 'text-[10px]'} font-bold`} style={{ color: 'var(--ink-1)' }}>
                      {wf.popupTitle}
                    </span>
                    <span
                      className={`${isR ? 'text-[11px]' : 'text-[9px]'} font-bold px-1.5 py-0.5 rounded tabular`}
                      style={{ backgroundColor: '#ECEAE3', color: '#2F6F4E' }}
                    >
                      {wf.progressBadge}
                    </span>
                  </div>
                  <p className={isR ? 'text-[11px]' : 'text-[9px]'} style={{ color: 'var(--ink-3)' }}>
                    {wf.progressSub} · <strong style={{ color: 'var(--ink-1)' }}>{wf.timeLabel}</strong> · {seg.conditionTag}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div
                    className={`py-1.5 rounded text-center text-white font-bold tabular ${isR ? 'text-xs' : 'text-[10px]'}`}
                    style={{ backgroundColor: wireframeSegment === 'spender' ? '#D95400' : '#2F6F4E' }}
                  >
                    {seg.coinCta}
                  </div>
                  {wireframeSegment === 'nonspender' && (
                    <div
                      className={`py-1.5 rounded text-center text-white font-bold ${isR ? 'text-xs' : 'text-[10px]'}`}
                      style={{ backgroundColor: '#264653' }}
                    >
                      {wf.nonSpender.rvCta}
                    </div>
                  )}
                  <div
                    className={`py-1 rounded text-center font-semibold border border-black/10 ${isR ? 'text-xs' : 'text-[9.5px]'}`}
                    style={{ backgroundColor: '#ECEAE3', color: 'var(--ink-2)' }}
                  >
                    {wf.retryLabel}
                  </div>
                </div>
              </div>
            )}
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
                  <button
                    key={slot.imageKey}
                    type="button"
                    onClick={() => openLightbox({ src: imgSrc, alt: slot.alt })}
                    className="relative rounded-lg border border-black/10 bg-[#F5F4F0] p-1 flex items-center justify-center overflow-hidden cursor-zoom-in"
                    title="클릭하여 크게 보기"
                  >
                    <MediaAsset
                      src={imgSrc}
                      poster={isVideoAsset(imgSrc) ? slot.poster : undefined}
                      className="w-full h-full object-contain"
                      alt={slot.alt}
                    />
                  </button>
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
                  <MediaAsset
                    src={data.media.src}
                    poster={data.media.poster}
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
                <button
                  type="button"
                  onClick={enterDocumentMode}
                  className="card-zoom-btn"
                  style={{ background: 'var(--accent)' }}
                >
                  전체 문서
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
