import { Fragment, useEffect, useRef } from 'react';
import profilePhotoImg from '../assets/profile-photo.jpg';
import { Editable } from '../content/Editable';
import { RichTextView, TONE_COLOR } from '../content/RichTextView';
import { DOCUMENTS_DATA, SHEET_META } from '../data/documents';
import { PROFILE_DATA } from '../data/profile';
import type { SheetId } from '../game/types';
import { useAppStore } from '../store/appStore';
import { isVideoAsset } from '../utils/mediaPreloader';
import { DocTocSidebar } from './DocTocSidebar';
import { MediaAsset } from './MediaAsset';
import { ProjectProfile } from './ProjectProfile';
import { YouTubePlayer } from './YouTubePlayer';

export function PortfolioShell() {
  const modalSheet = useAppStore((s) => s.modalSheet);
  const documentMode = useAppStore((s) => s.documentMode);
  const wireframe = useAppStore((s) => s.wireframe);
  const wireframeSegment = useAppStore((s) => s.wireframeSegment);
  const images = useAppStore((s) => s.images);

  const enterDocumentMode = useAppStore((s) => s.enterDocumentMode);
  const closePortfolioModal = useAppStore((s) => s.closePortfolioModal);
  const setWireframe = useAppStore((s) => s.setWireframe);
  const setWireframeSegment = useAppStore((s) => s.setWireframeSegment);
  const openLightbox = useAppStore((s) => s.openLightbox);

  const shellRef = useRef<HTMLDivElement | null>(null);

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
            <button type="button" onClick={enterDocumentMode} className="action-btn action-btn-accent text-xs">
              전체 문서
            </button>
            <button type="button" onClick={closePortfolioModal} className="action-btn action-btn-dark text-xs">
              돌아가기
            </button>
          </div>
        </div>

        <main className={documentMode ? 'px-5 sm:px-8 py-8 sm:py-12' : 'px-5 sm:px-8 py-4 sm:py-6'}>
          {/* PROFILE HEADER (resume-style) */}
          <section className="portfolio-sheet doc-section print-avoid space-y-9" id="sheet-profile">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
              <div className="flex-1 min-w-0 space-y-5">
                <div>
                  <Editable as="h1" className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                    {PROFILE_DATA.name}
                  </Editable>
                  <p className="text-sm mt-1.5 font-medium" style={{ color: 'var(--ink-2)' }}>
                    {PROFILE_DATA.targetRole}
                  </p>
                </div>

                <table className="w-full text-[13px] border-collapse tabular" style={{ borderTop: '1px solid rgba(22, 21, 19, 0.12)' }}>
                  <tbody>
                    {[
                      [['소속', PROFILE_DATA.affiliation]],
                      [
                        ['연락처', PROFILE_DATA.phone],
                        ['E-mail', PROFILE_DATA.email],
                      ],
                    ].map((row, ri) => (
                      <tr key={ri} style={{ borderBottom: '1px solid rgba(22, 21, 19, 0.12)' }}>
                        {row.map(([label, value]) => (
                          <Fragment key={label}>
                            <th
                              className="w-[84px] px-3 py-3 text-center font-bold"
                              style={{ backgroundColor: '#F7F7F5', color: 'var(--ink-1)' }}
                            >
                              {label}
                            </th>
                            <td
                              colSpan={row.length === 1 ? 3 : 1}
                              className="px-3 py-3 font-medium"
                              style={{ color: 'var(--ink-1)' }}
                            >
                              {value}
                            </td>
                          </Fragment>
                        ))}
                      </tr>
                    ))}
                    <tr style={{ borderBottom: '1px solid rgba(22, 21, 19, 0.12)' }}>
                      <th
                        className="w-[84px] px-3 py-3 text-center font-bold"
                        style={{ backgroundColor: '#F7F7F5', color: 'var(--ink-1)' }}
                      >
                        GitHub
                      </th>
                      <td colSpan={3} className="px-3 py-3 font-medium">
                        <a
                          href={PROFILE_DATA.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline-offset-2 hover:underline"
                          style={{ color: 'var(--ink-1)' }}
                        >
                          {PROFILE_DATA.githubDisplay}
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="w-36 h-48 sm:w-40 sm:h-52 border border-black/10 bg-white overflow-hidden shrink-0">
                <img
                  src={profilePhotoImg}
                  alt={`${PROFILE_DATA.name} 프로필 사진`}
                  className="w-full h-full object-cover object-top"
                  decoding="async"
                />
              </div>
            </div>

            <div>
              <h2
                className="text-lg font-extrabold py-2.5"
                style={{ borderTop: '1.5px solid rgba(22, 21, 19, 0.16)', borderBottom: '1.5px solid rgba(22, 21, 19, 0.16)', color: 'var(--ink-1)' }}
              >
                수상 경력
              </h2>
              <table className="w-full text-[13px] border-collapse tabular">
                <tbody>
                  {PROFILE_DATA.awards.map((award) => (
                    <tr key={award.title} style={{ borderBottom: '1px solid rgba(22, 21, 19, 0.12)' }}>
                      <th
                        className="w-[110px] px-3 py-3 text-center font-bold"
                        style={{ backgroundColor: '#F7F7F5', color: 'var(--ink-1)' }}
                      >
                        {award.date}
                      </th>
                      <td className="px-4 py-3 font-medium" style={{ color: 'var(--ink-1)' }}>
                        {award.title}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch print-avoid">
              <div className="md:col-span-2 doc-callout slate space-y-2.5 text-[13.5px] leading-[1.75]" style={{ color: 'var(--ink-2)' }}>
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
              <figure className="space-y-1.5 flex flex-col">
                <button
                  type="button"
                  onClick={() => openLightbox(case01.shopEvidence)}
                  className="flex-1 min-h-[210px] rounded-lg border border-black/10 bg-[#F5F4F0] p-1.5 flex items-center justify-center overflow-hidden cursor-zoom-in"
                  title="클릭하여 크게 보기"
                >
                  <img src={case01.shopEvidence.src} alt={case01.shopEvidence.alt} className="w-full h-52 object-contain" loading="lazy" decoding="async" />
                </button>
                <figcaption className="text-[11.5px] leading-snug" style={{ color: 'var(--ink-3)' }}>
                  {case01.shopEvidence.caption}
                </figcaption>
              </figure>
            </div>

            <div id="c1-diag-doc" className="space-y-4 print-avoid">
              <div className="doc-callout accent space-y-2.5 text-[13.5px] leading-[1.75]" style={{ color: 'var(--ink-2)' }}>
                <p className="text-xs font-bold" style={{ color: 'var(--accent)' }}>
                  {case01.bottleneckTitle}
                </p>
                <p className="text-[13px]" style={{ color: 'var(--ink-1)' }}>
                  {case01.bottleneckRule}
                </p>
                {case01.bottlenecks.map((item, idx) => (
                  <p key={idx}>
                    <strong style={{ color: 'var(--ink-1)' }}>{item.heading}</strong>
                    {item.body}
                  </p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {case01.bottleneckEvidence.map((img, idx) => (
                  <figure key={idx} className="space-y-1.5">
                    <button
                      type="button"
                      onClick={() => openLightbox(img)}
                      className="w-full h-72 rounded-lg border border-black/10 bg-[#F5F4F0] p-2 flex items-center justify-center overflow-hidden cursor-zoom-in"
                      title="클릭하여 크게 보기"
                    >
                      <img src={img.src} alt={img.alt} className="w-full h-full object-contain" loading="lazy" decoding="async" />
                    </button>
                    <figcaption className="text-[11.5px] leading-snug" style={{ color: 'var(--ink-3)' }}>
                      {img.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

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
            </div>

            <div id="c1-wf-doc" className="space-y-5 pt-2">
              <div className="space-y-1.5 print-avoid">
                <h3 className="text-sm font-bold" style={{ color: 'var(--ink-1)' }}>
                  {case01.proposalTitle}
                </h3>
                <p className="text-[13.5px] leading-[1.75]" style={{ color: 'var(--ink-2)' }}>
                  {case01.proposalIntro}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print-avoid">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold">{case01.wireframeTitle}</p>
                    <div className="wf-switch no-print">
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
                  </div>
                  {wireframe === 'asis' ? (
                    <figure className="space-y-1.5 max-w-[300px]">
                      <button
                        type="button"
                        onClick={() => openLightbox(case01.wireframe.asisImage)}
                        className="w-full h-80 rounded-lg border border-black/10 bg-[#F5F4F0] p-2 flex items-center justify-center overflow-hidden cursor-zoom-in"
                        title="클릭하여 크게 보기"
                      >
                        <img
                          src={case01.wireframe.asisImage.src}
                          alt={case01.wireframe.asisImage.alt}
                          className="w-full h-full object-contain"
                          loading="lazy"
                          decoding="async"
                        />
                      </button>
                      <figcaption className="text-[11.5px] leading-snug" style={{ color: 'var(--ink-3)' }}>
                        {case01.wireframe.asisCaption}
                      </figcaption>
                    </figure>
                  ) : (() => {
                    const activeToBeSeg =
                      wireframeSegment === 'spender' ? case01.wireframe.spender : case01.wireframe.nonSpender;
                    const toBeImg = activeToBeSeg.image;
                    return (
                      <div
                        className={
                          toBeImg
                            ? 'max-w-[300px] space-y-2.5'
                            : 'max-w-[300px] rounded-lg border border-black/15 bg-[#FAF7F2] p-4 space-y-3'
                        }
                      >
                        <div className="wf-switch w-full justify-between no-print">
                          <button
                            type="button"
                            onClick={() => setWireframeSegment('spender')}
                            className={`wf-btn flex-1 text-center${wireframeSegment === 'spender' ? ' active' : ''}`}
                          >
                            {case01.wireframe.spender.tabLabel}
                          </button>
                          <button
                            type="button"
                            onClick={() => setWireframeSegment('nonspender')}
                            className={`wf-btn flex-1 text-center${wireframeSegment === 'nonspender' ? ' active' : ''}`}
                          >
                            {case01.wireframe.nonSpender.tabLabel}
                          </button>
                        </div>

                        {toBeImg ? (
                          <figure className="space-y-1.5">
                            <button
                              type="button"
                              onClick={() => openLightbox(toBeImg)}
                              className="w-full h-72 rounded-lg border border-black/10 bg-[#F5F4F0] p-1.5 flex items-center justify-center overflow-hidden cursor-zoom-in"
                              title="클릭하여 크게 보기"
                            >
                              <img
                                src={toBeImg.src}
                                alt={toBeImg.alt}
                                className="w-full h-full object-contain"
                                loading="lazy"
                                decoding="async"
                              />
                            </button>
                            <figcaption className="text-[11.5px] leading-snug" style={{ color: 'var(--ink-3)' }}>
                              {toBeImg.caption}
                            </figcaption>
                          </figure>
                        ) : (
                          <>
                            <div className="text-center space-y-1">
                              <p className="text-xs font-bold" style={{ color: 'var(--ink-1)' }}>
                                {case01.wireframe.popupTitle}
                              </p>
                              <div className="flex items-center justify-center gap-1.5">
                                <span
                                  className="text-[11px] font-bold px-2 py-0.5 rounded tabular"
                                  style={{ backgroundColor: '#ECEAE3', color: '#2F6F4E' }}
                                >
                                  {case01.wireframe.progressBadge}
                                </span>
                                <span className="text-[11px]" style={{ color: 'var(--ink-2)' }}>
                                  {case01.wireframe.progressSub}
                                </span>
                              </div>
                              <p className="text-sm font-bold pt-1" style={{ color: 'var(--ink-1)' }}>
                                {case01.wireframe.timeLabel}
                              </p>
                              <p className="text-[11px]" style={{ color: 'var(--ink-3)' }}>
                                {case01.wireframe.promptText}
                              </p>
                              <p className="text-[10.5px] font-semibold" style={{ color: 'var(--slate)' }}>
                                {activeToBeSeg.conditionTag}
                              </p>
                            </div>

                            <div className="space-y-1.5">
                              <div
                                className="py-2 rounded text-center text-white text-xs font-bold tabular"
                                style={{ backgroundColor: wireframeSegment === 'spender' ? '#D95400' : '#2F6F4E' }}
                              >
                                {activeToBeSeg.coinCta}
                              </div>
                              {wireframeSegment === 'nonspender' && (
                                <div
                                  className="py-2 rounded text-center text-white text-xs font-bold"
                                  style={{ backgroundColor: '#264653' }}
                                >
                                  {case01.wireframe.nonSpender.rvCta}
                                </div>
                              )}
                              <div
                                className="py-1.5 rounded text-center text-xs font-semibold border border-black/10"
                                style={{ backgroundColor: '#ECEAE3', color: 'var(--ink-2)' }}
                              >
                                {case01.wireframe.retryLabel}
                              </div>
                            </div>
                            <p className="text-[11px] leading-snug" style={{ color: 'var(--ink-3)' }}>
                              {activeToBeSeg.note}
                            </p>
                          </>
                        )}
                      </div>
                    );
                  })()}
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-bold" style={{ color: 'var(--ink-1)' }}>
                    2트랙 설계 및 자기잠식 방어
                  </p>
                  <div className="doc-callout slate space-y-3 text-[13.5px] leading-[1.75]" style={{ color: 'var(--ink-2)' }}>
                    {case01.proposals.map((prop, idx) => (
                      <div key={idx} className={idx > 0 ? 'pt-2.5 rule-top space-y-1' : 'space-y-1'}>
                        <p className="font-bold" style={{ color: TONE_COLOR[prop.headingTone] }}>
                          {prop.heading}
                        </p>
                        <p>
                          <RichTextView spans={prop.body} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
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
          </article>

          {/* CASE 02 */}
          <article id="sheet-case-02" className={sheetClass('case-02', 'portfolio-sheet doc-section space-y-5')}>
            <div className="space-y-1.5">
              <p className="text-xs font-bold tracking-wide" style={{ color: 'var(--accent)' }}>
                {case02.label}
              </p>
              <Editable as="h2" className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                {case02.title}
              </Editable>
              <figure className="doc-figure space-y-2 print-avoid">
                <figcaption className="text-xs font-bold" style={{ color: 'var(--ink-2)' }}>
                  {case02.gameplayVideoTitle}
                </figcaption>
                <YouTubePlayer videoId={case02.gameplayVideoId} title={case02.gameplayVideoTitle} />
              </figure>
              <ProjectProfile profile={case02.profile} />
            </div>
            <Editable as="p" className="text-[15px] leading-[1.85]" style={{ color: 'var(--ink-2)' }}>
              <RichTextView spans={case02.body} />
            </Editable>
            <figure className="doc-figure space-y-2 print-avoid">
              <figcaption className="text-xs font-bold" style={{ color: 'var(--ink-2)' }}>
                {case02.simulatorMediaTitle}
              </figcaption>
              <div className="overflow-hidden rounded-lg border border-black/10" style={{ backgroundColor: '#1B1A17' }}>
                <MediaAsset
                  src={case02.simulatorMediaSrc}
                  poster={case02.simulatorMediaPoster}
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
              <div className="overflow-hidden rounded-lg border border-black/10" style={{ backgroundColor: '#1B1A17' }}>
                <img
                  src={case02.chartImage.src}
                  alt={case02.chartImage.alt}
                  className="w-full h-auto block"
                  loading="lazy"
                  decoding="async"
                />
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
              <ProjectProfile profile={case03.profile} />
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
                    <button
                      type="button"
                      onClick={() => openLightbox({ src: imgSrc, alt: slot.alt })}
                      className="w-full h-56 rounded-lg border border-black/10 bg-[#F5F4F0] p-1 flex items-center justify-center overflow-hidden cursor-zoom-in"
                      title="클릭하여 크게 보기"
                    >
                      <MediaAsset
                        src={imgSrc}
                        poster={isVideoAsset(imgSrc) ? slot.poster : undefined}
                        className="w-full h-full object-contain"
                        alt={slot.alt}
                        loading="lazy"
                      />
                    </button>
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
              <ProjectProfile profile={case04.profile} />
              <Editable as="p" className="text-[15px] leading-[1.85]" style={{ color: 'var(--ink-2)' }}>
                <RichTextView spans={case04.intro} />
              </Editable>
            </div>
            <figure className="doc-figure space-y-2 print-avoid">
              <figcaption className="text-xs font-bold" style={{ color: 'var(--ink-2)' }}>
                {case04.demoMediaTitle}
              </figcaption>
              <div className="overflow-hidden rounded-lg border border-black/10" style={{ backgroundColor: '#111318' }}>
                <MediaAsset
                  src={case04.demoMediaSrc}
                  poster={case04.demoMediaPoster}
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
