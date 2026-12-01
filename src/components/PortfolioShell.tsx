import { useEffect, useRef, useState } from 'react';
import { ChartView } from '../content/ChartView';
import { Editable } from '../content/Editable';
import { RichTextView, TONE_COLOR } from '../content/RichTextView';
import { DOCUMENTS_DATA, SHEET_META } from '../data/documents';
import { PROFILE_DATA } from '../data/profile';
import type { SheetId } from '../game/types';
import { useAppStore } from '../store/appStore';
import { DocTocSidebar } from './DocTocSidebar';

export function PortfolioShell() {
  const modalSheet = useAppStore((s) => s.modalSheet);
  const documentMode = useAppStore((s) => s.documentMode);
  const editMode = useAppStore((s) => s.editMode);
  const wireframe = useAppStore((s) => s.wireframe);
  const images = useAppStore((s) => s.images);
  const trailerUrl = useAppStore((s) => s.trailerUrl);
  const docTrailerOpen = useAppStore((s) => s.trailerEditors.doc);

  const toggleEditMode = useAppStore((s) => s.toggleEditMode);
  const preparePrint = useAppStore((s) => s.preparePrint);
  const closePortfolioModal = useAppStore((s) => s.closePortfolioModal);
  const setWireframe = useAppStore((s) => s.setWireframe);
  const setImage = useAppStore((s) => s.setImage);
  const openTrailerLink = useAppStore((s) => s.openTrailerLink);
  const toggleTrailerEditor = useAppStore((s) => s.toggleTrailerEditor);
  const saveTrailerUrl = useAppStore((s) => s.saveTrailerUrl);

  const shellRef = useRef<HTMLDivElement | null>(null);
  const [trailerDraft, setTrailerDraft] = useState(trailerUrl);

  useEffect(() => {
    setTrailerDraft(trailerUrl);
  }, [trailerUrl]);

  useEffect(() => {
    if (modalSheet && shellRef.current) {
      shellRef.current.scrollTop = 0;
    }
  }, [modalSheet]);

  const meta = modalSheet ? SHEET_META[modalSheet] : { badge: '01', title: '상세 보기' };
  const sheetClass = (id: SheetId, base: string) =>
    `${base}${modalSheet === id ? ' active-sheet' : ''}`;

  const { coverletter, 'case-01': case01, 'case-02': case02, 'case-03': case03, 'case-04': case04, closing } =
    DOCUMENTS_DATA;

  return (
    <div
      id="portfolio-shell"
      ref={shellRef}
      className={modalSheet ? 'modal-open' : undefined}
      onClick={(e) => {
        if (e.target === e.currentTarget && !documentMode) closePortfolioModal();
      }}
    >
      <div id="portfolio-modal-frame" onClick={(e) => e.stopPropagation()}>
        <div
          id="modal-top-bar"
          className="sticky top-0 z-20 px-5 sm:px-7 py-3 flex items-center justify-between gap-2 no-print"
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(8px)', boxShadow: 'inset 0 -1px 0 0 var(--hairline)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              id="modal-block-badge"
              className="text-[11px] font-bold px-2 py-0.5 rounded text-white shrink-0"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              {meta.badge}
            </span>
            <span id="modal-block-title" className="text-sm font-bold truncate">
              {meta.title}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button type="button" onClick={toggleEditMode} className="action-btn action-btn-soft text-xs">
              <span>{editMode ? '수정 완료' : '문구 수정'}</span>
            </button>
            <button type="button" onClick={preparePrint} className="action-btn action-btn-soft text-xs hidden sm:inline-flex">
              PDF 저장
            </button>
            <button type="button" onClick={closePortfolioModal} className="action-btn action-btn-dark text-xs">
              돌아가기
            </button>
          </div>
        </div>

        <main className={documentMode ? 'px-5 sm:px-8 py-8 sm:py-12' : 'px-5 sm:px-8 py-4 sm:py-6'}>
          {/* PROFILE HEADER (Notion-style page header + property list) */}
          <section className="portfolio-sheet doc-section print-avoid space-y-5" id="sheet-profile">
            <div className="flex items-center gap-4">
              <label className="doc-upload relative w-16 h-16 flex flex-col items-center justify-center cursor-pointer overflow-hidden shrink-0">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setImage('profile', e.target.files?.[0])}
                />
                {images.profile ? (
                  <img src={images.profile} className="w-full h-full object-cover" alt={`${PROFILE_DATA.name} 프로필 사진`} />
                ) : (
                  <span className="text-[11px] font-semibold text-center leading-tight" style={{ color: 'var(--ink-3)' }}>
                    사진
                    <br />
                    추가
                  </span>
                )}
              </label>
              <div>
                <p className="text-xs font-bold" style={{ color: 'var(--accent)' }}>
                  {PROFILE_DATA.targetRole}
                </p>
                <Editable as="h1" className="text-3xl font-bold tracking-tight mt-0.5">
                  {PROFILE_DATA.name}
                </Editable>
              </div>
            </div>

            <dl className="doc-meta-grid pt-1 tabular">
              <dt style={{ color: 'var(--ink-3)' }}>소속</dt>
              <dd style={{ color: 'var(--ink-2)' }}>
                <Editable as="p">{PROFILE_DATA.affiliation}</Editable>
              </dd>
              <dt style={{ color: 'var(--ink-3)' }}>실습 가능</dt>
              <dd style={{ color: 'var(--ink-2)' }}>{PROFILE_DATA.period}</dd>
              <dt style={{ color: 'var(--ink-3)' }}>이메일</dt>
              <dd style={{ color: 'var(--ink-1)' }}>{PROFILE_DATA.email}</dd>
              <dt style={{ color: 'var(--ink-3)' }}>연락처</dt>
              <dd style={{ color: 'var(--ink-1)' }}>{PROFILE_DATA.phone}</dd>
              <dt style={{ color: 'var(--ink-3)' }}>GitHub</dt>
              <dd>
                <a
                  href={PROFILE_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-2 hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  {PROFILE_DATA.githubDisplay}
                </a>
              </dd>
            </dl>
          </section>

          {/* COVER LETTER */}
          <article id="sheet-coverletter" className={sheetClass('coverletter', 'portfolio-sheet doc-section space-y-6')}>
            <div className="space-y-1.5">
              <p className="text-xs font-bold tracking-wide" style={{ color: 'var(--slate)' }}>
                {coverletter.label}
              </p>
              <Editable as="h2" className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                {coverletter.title}
              </Editable>
            </div>

            <div className="space-y-6 text-[15px] leading-[1.85]" style={{ color: 'var(--ink-2)' }}>
              {coverletter.sections.map((sec, idx) => (
                <section key={idx} id={`cl-sec-${idx}`} className="space-y-1.5">
                  <Editable as="h3" className="text-[15px] font-bold" style={{ color: 'var(--ink-1)' }}>
                    {sec.heading}
                  </Editable>
                  <Editable as="p">{sec.body}</Editable>
                </section>
              ))}
            </div>
          </article>

          {/* CASE 01 */}
          <article id="sheet-case-01" className={sheetClass('case-01', 'portfolio-sheet doc-section space-y-6')}>
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-wide" style={{ color: 'var(--accent)' }}>
                {case01.label}
              </p>
              <Editable as="h2" className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                {case01.title}
              </Editable>
            </div>

            <section className="space-y-2 print-avoid">
              <h3 className="text-sm font-bold" style={{ color: 'var(--ink-1)' }}>
                {case01.overviewTitle}
              </h3>
              <dl className="doc-meta-grid text-[13.5px] leading-[1.7]">
                {case01.overviewItems.map((item, idx) => (
                  <div key={idx} className="contents">
                    <dt style={{ color: 'var(--ink-3)' }}>{item.label}</dt>
                    <dd style={{ color: 'var(--ink-2)' }}>
                      <Editable as="p">{item.text}</Editable>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <div className="doc-callout slate space-y-2 text-[13.5px] leading-[1.75] print-avoid" style={{ color: 'var(--ink-2)' }}>
              <p className="text-xs font-bold" style={{ color: 'var(--slate)' }}>
                {case01.coreValueTitle}
              </p>
              {case01.coreValues.map((cv, idx) => (
                <p key={idx}>
                  <strong style={{ color: 'var(--ink-1)' }}>{cv.heading}</strong>
                  {cv.body}
                </p>
              ))}
            </div>

            <div id="c1-diag-doc" className="doc-callout accent space-y-3 text-[13.5px] leading-[1.75] print-avoid" style={{ color: 'var(--ink-2)' }}>
              <p className="text-xs font-bold" style={{ color: 'var(--accent)' }}>
                {case01.diagnosisTitle}
              </p>
              {case01.diagnosisItems.map((item, idx) => (
                <div key={idx} className={idx > 0 ? 'pt-2.5 rule-top space-y-1' : 'space-y-1'}>
                  <p className="font-bold" style={{ color: 'var(--ink-1)' }}>
                    {item.heading}
                  </p>
                  <p>
                    <strong style={{ color: 'var(--ink-1)' }}>현상: </strong>
                    {item.phenomenon}
                  </p>
                  <p>
                    <strong style={{ color: 'var(--accent)' }}>문제점: </strong>
                    {item.problem}
                  </p>
                </div>
              ))}
            </div>

            <figure className="doc-figure space-y-2 print-avoid">
              <figcaption className="text-xs font-bold" style={{ color: 'var(--ink-2)' }}>
                {case01.skuChartTitle}
              </figcaption>
              <div className="relative h-56">
                {(documentMode || modalSheet === 'case-01') && <ChartView kind="sku" />}
              </div>
              <p className="text-[12px] pt-1 tabular" style={{ color: 'var(--ink-3)' }}>
                {case01.skuChartNote}
              </p>
            </figure>

            <div id="c1-bench-doc" className="space-y-2.5 print-avoid">
              <h3 className="text-sm font-bold" style={{ color: 'var(--accent)' }}>
                {case01.benchmarkTitle}
              </h3>
              <p className="text-[13.5px] leading-[1.75]" style={{ color: 'var(--ink-2)' }}>
                {case01.benchmarkIntro}
              </p>
              <div className="overflow-x-auto">
                <table className="editorial-table text-xs sm:text-[13px] tabular">
                  <thead>
                    <tr>
                      {case01.benchmarkHeaders.map((h, i) => (
                        <th key={i} style={h.tone ? { color: TONE_COLOR[h.tone] } : undefined}>
                          {h.text}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {case01.benchmarkRows.map((row, ri) => (
                      <tr key={ri}>
                        <td className="font-semibold">{row.label}</td>
                        {row.cells.map((cell, ci) => (
                          <td key={ci}>
                            <RichTextView spans={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="doc-callout slate text-[13px] leading-[1.75]" style={{ color: 'var(--ink-2)' }}>
                <strong style={{ color: 'var(--ink-1)' }}>벤치마킹 결론: </strong>
                {case01.benchmarkConclusion}
              </p>
            </div>

            <div id="c1-wf-doc" className="space-y-5 pt-2">
              <h3 className="text-sm font-bold" style={{ color: 'var(--ink-1)' }}>
                {case01.wireframeTitle}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print-avoid">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold">인게임 화면 (Oven Race 타임오버)</p>
                    <div className="wf-switch no-print">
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
                  </div>
                  <div className="phone-shell max-w-[300px]">
                    <div className="phone-viewport p-3.5 space-y-2.5">
                      <div className="rounded-lg px-2.5 py-1.5 text-center" style={{ backgroundColor: '#F3EFE6' }}>
                        <p className="text-[11px] font-bold" style={{ color: '#8C5A2B' }}>
                          {case01.wireframe.progressText}
                        </p>
                        <div className="w-full h-1.5 rounded-full mt-1 overflow-hidden" style={{ backgroundColor: '#E2D9C8' }}>
                          <div className="h-full" style={{ width: `${case01.wireframe.progressPercent}%`, backgroundColor: '#D95400' }} />
                        </div>
                      </div>
                      {wireframe === 'asis' ? (
                        <div className="space-y-2 text-center py-1">
                          <div className="rounded-lg p-2.5" style={{ backgroundColor: '#F4EFEA' }}>
                            <p className="text-xs font-bold" style={{ color: '#9A2C2C' }}>
                              {case01.wireframe.asis.title}
                            </p>
                            <p className="text-[11px]" style={{ color: '#57534E' }}>
                              {case01.wireframe.asis.desc}
                            </p>
                          </div>
                          <div className="py-1.5 rounded-lg text-[11px] font-semibold" style={{ background: '#E7E5E4', color: '#78716C' }}>
                            {case01.wireframe.asis.cta}
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="rounded-lg p-2.5 text-center" style={{ backgroundColor: '#EDF2F0' }}>
                            <p className="text-[11px] font-bold" style={{ color: '#264653' }}>
                              {case01.wireframe.tobeA.docTitle}
                            </p>
                            <div className="mt-1 py-1.5 rounded text-white text-[11px] font-bold" style={{ backgroundColor: '#264653' }}>
                              {case01.wireframe.tobeA.cta}
                            </div>
                          </div>
                          {case01.wireframe.branchNote && (
                            <p className="text-[10.5px] text-center font-semibold" style={{ color: 'var(--ink-3)' }}>
                              {case01.wireframe.branchNote}
                            </p>
                          )}
                          <div className="rounded-lg p-2.5" style={{ backgroundColor: '#FBF1EA' }}>
                            <div className="flex justify-between text-[11px] font-bold" style={{ color: '#D95400' }}>
                              <span>{case01.wireframe.tobeB.title}</span>
                              <span>{case01.wireframe.tobeB.badge}</span>
                            </div>
                            <p className="text-[10.5px]" style={{ color: '#57534E' }}>
                              {case01.wireframe.tobeB.desc}
                            </p>
                            <div className="mt-1 py-1.5 rounded text-white text-center text-[11px] font-bold tabular" style={{ backgroundColor: '#D95400' }}>
                              {case01.wireframe.tobeB.cta}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-bold" style={{ color: 'var(--ink-1)' }}>
                    {case01.funnelTitle}
                  </p>
                  <div className="doc-callout slate space-y-2.5 text-[13px] leading-[1.75]" style={{ color: 'var(--ink-2)' }}>
                    <p>{case01.funnelIntro}</p>
                    {case01.funnelSteps.map((step, idx) => (
                      <div key={idx} className="pt-2 rule-top space-y-0.5">
                        <p className="font-bold" style={{ color: TONE_COLOR[step.headingTone] }}>
                          {step.heading}
                        </p>
                        <p>
                          <RichTextView spans={step.body} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="doc-callout accent space-y-2 text-[13.5px] leading-[1.75] print-avoid" style={{ color: 'var(--ink-2)' }}>
                <p className="text-xs font-bold" style={{ color: 'var(--accent)' }}>
                  {case01.pricingTitle}
                </p>
                {case01.pricingItems.map((item, idx) => (
                  <p key={idx}>
                    <strong style={{ color: 'var(--ink-1)' }}>{item.heading}</strong>
                    <RichTextView spans={item.body} />
                  </p>
                ))}
              </div>
            </div>

            <div className="space-y-3 print-avoid">
              <h3 className="text-sm font-bold" style={{ color: 'var(--ink-1)' }}>
                {case01.specTitle}
              </h3>
              <div className="overflow-x-auto">
                <table className="editorial-table text-xs sm:text-[13px] tabular">
                  <thead>
                    <tr>
                      {case01.specHeaders.map((h, i) => (
                        <th key={i}>{h.text}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {case01.specRows.map((row, ri) => (
                      <tr key={ri}>
                        <td className="font-semibold">{row.label}</td>
                        {row.cells.map((cell, ci) => (
                          <td key={ci}>
                            <RichTextView spans={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-3 print-avoid">
              <h3 className="text-sm font-bold" style={{ color: 'var(--ink-1)' }}>
                {case01.abTitle}
              </h3>
              <div className="overflow-x-auto">
                <table className="editorial-table text-xs sm:text-[13px] tabular">
                  <thead>
                    <tr>
                      {case01.abHeaders.map((h, i) => (
                        <th key={i}>{h.text}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {case01.abRows.map((row, ri) => (
                      <tr key={ri}>
                        <td
                          className="font-semibold"
                          style={row.labelTone ? { color: TONE_COLOR[row.labelTone] } : undefined}
                        >
                          {row.label}
                        </td>
                        {row.cells.map((cell, ci) => (
                          <td key={ci}>
                            <RichTextView spans={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="doc-callout slate space-y-2 text-[13.5px] leading-[1.75] print-avoid" style={{ color: 'var(--ink-2)' }}>
              <p className="text-xs font-bold" style={{ color: 'var(--ink-1)' }}>
                {case01.effectsTitle}
              </p>
              {case01.effectsItems.map((eff, idx) => (
                <p key={idx}>
                  <strong style={{ color: TONE_COLOR[eff.headingTone] }}>{eff.heading}</strong>
                  {eff.body}
                </p>
              ))}
            </div>
          </article>

          {/* CASE 02 */}
          <article id="sheet-case-02" className={sheetClass('case-02', 'portfolio-sheet doc-section space-y-5')}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1.5">
                <p className="text-xs font-bold tracking-wide" style={{ color: 'var(--accent)' }}>
                  {case02.label}
                </p>
                <Editable as="h2" className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                  {case02.title}
                </Editable>
              </div>
              <div className="flex items-center gap-1.5 no-print">
                <button type="button" onClick={openTrailerLink} className="action-btn action-btn-accent text-xs">
                  {case02.trailerBtnLabel}
                </button>
                <button type="button" onClick={() => toggleTrailerEditor('doc')} className="action-btn action-btn-soft border border-black/10 text-xs">
                  {case02.editorBtnLabel}
                </button>
              </div>
            </div>
            {docTrailerOpen && (
              <div className="doc-callout flex flex-wrap items-center gap-2 no-print">
                <input
                  type="url"
                  value={trailerDraft}
                  onChange={(e) => setTrailerDraft(e.target.value)}
                  placeholder={case02.trailerPlaceholder}
                  className="flex-1 min-w-[200px] px-3 py-1.5 rounded text-xs bg-white border border-black/15"
                />
                <button type="button" onClick={() => saveTrailerUrl(trailerDraft)} className="action-btn action-btn-dark text-xs">
                  저장
                </button>
              </div>
            )}
            <Editable as="p" className="text-[15px] leading-[1.85]" style={{ color: 'var(--ink-2)' }}>
              <RichTextView spans={case02.body} />
            </Editable>
            <figure className="doc-figure space-y-2 print-avoid">
              <figcaption className="text-xs font-bold" style={{ color: 'var(--ink-2)' }}>
                {case02.simulatorMediaTitle}
              </figcaption>
              <div className="overflow-hidden rounded-lg border border-black/10" style={{ backgroundColor: '#1B1A17' }}>
                <img
                  src={case02.simulatorMediaSrc}
                  alt={case02.simulatorMediaTitle}
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </div>
              <p className="text-[12px]" style={{ color: 'var(--ink-3)' }}>
                {case02.simulatorMediaCaption}
              </p>
            </figure>
            <figure className="doc-figure space-y-2 print-avoid">
              <figcaption className="text-xs font-bold" style={{ color: 'var(--ink-2)' }}>
                {case02.chartTitle}
              </figcaption>
              <div className="relative h-60">
                {(documentMode || modalSheet === 'case-02') && <ChartView kind="balance" />}
              </div>
            </figure>
          </article>

          {/* CASE 03 */}
          <article id="sheet-case-03" className={sheetClass('case-03', 'portfolio-sheet doc-section space-y-5')}>
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-wide" style={{ color: 'var(--accent)' }}>
                {case03.label}
              </p>
              <Editable as="h2" className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                {case03.title}
              </Editable>
              <Editable as="p" className="text-[15px] leading-[1.85]" style={{ color: 'var(--ink-2)' }}>
                {case03.intro}
              </Editable>
            </div>
            <div className="space-y-4 pt-1 text-[14px] leading-[1.8]" style={{ color: 'var(--ink-2)' }}>
              {case03.pillars.map((pillar, idx) => (
                <div key={idx} className="pt-3 rule-top space-y-1 print-avoid">
                  <h3 className="text-sm font-bold" style={{ color: 'var(--ink-1)' }}>
                    {pillar.heading}
                  </h3>
                  <p>{pillar.body}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 print-avoid">
              {case03.uploadSlots.map((slot) => {
                const imgSrc = images[slot.imageKey];
                return (
                  <figure key={slot.imageKey} className="space-y-1.5">
                    <label
                      className={`doc-upload h-56 relative flex flex-col items-center justify-center cursor-pointer overflow-hidden text-center ${
                        imgSrc ? 'p-1' : 'p-3'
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
                        <span className="text-xs font-semibold" style={{ color: 'var(--ink-3)' }}>
                          {slot.placeholder}
                        </span>
                      )}
                    </label>
                    <figcaption className="text-xs font-semibold" style={{ color: 'var(--ink-2)' }}>
                      {slot.alt}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </article>

          {/* CASE 04 */}
          <article id="sheet-case-04" className={sheetClass('case-04', 'portfolio-sheet doc-section space-y-5')}>
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-wide" style={{ color: 'var(--accent)' }}>
                {case04.label}
              </p>
              <Editable as="h2" className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                {case04.title}
              </Editable>
              <Editable as="p" className="text-[15px] leading-[1.85]" style={{ color: 'var(--ink-2)' }}>
                <RichTextView spans={case04.intro} />
              </Editable>
            </div>
            <figure className="doc-figure space-y-2 print-avoid">
              <figcaption className="text-xs font-bold" style={{ color: 'var(--ink-2)' }}>
                {case04.demoMediaTitle}
              </figcaption>
              <div className="overflow-hidden rounded-lg border border-black/10" style={{ backgroundColor: '#111318' }}>
                <img
                  src={case04.demoMediaSrc}
                  alt={case04.demoMediaTitle}
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </div>
              <p className="text-[12px]" style={{ color: 'var(--ink-3)' }}>
                {case04.demoMediaCaption}
              </p>
            </figure>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13.5px] leading-[1.75] print-avoid">
              {case04.callouts.map((c, idx) => (
                <div
                  key={idx}
                  className={`doc-callout ${c.headingTone === 'slate' ? 'slate' : 'accent'} space-y-1.5`}
                  style={{ color: 'var(--ink-2)' }}
                >
                  <p className="font-bold" style={{ color: TONE_COLOR[c.headingTone] }}>
                    {c.heading}
                  </p>
                  <p>{c.body}</p>
                </div>
              ))}
            </div>
          </article>

          {/* CLOSING */}
          <article id="sheet-closing" className={sheetClass('closing', 'portfolio-sheet doc-section space-y-3 print-avoid')}>
            <p className="text-xs font-bold tracking-wide" style={{ color: 'var(--slate)' }}>
              {closing.label}
            </p>
            <Editable as="h2" className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
              {closing.title}
            </Editable>
            <Editable as="p" className="text-[15px] leading-[1.85]" style={{ color: 'var(--ink-2)' }}>
              {closing.body}
            </Editable>
            <p className="text-xs pt-3 rule-top tabular" style={{ color: 'var(--ink-3)' }}>
              {PROFILE_DATA.name} · {PROFILE_DATA.email} · {PROFILE_DATA.phone} · {PROFILE_DATA.githubDisplay}
            </p>
          </article>
        </main>
      </div>
      {documentMode && <DocTocSidebar />}
    </div>
  );
}
