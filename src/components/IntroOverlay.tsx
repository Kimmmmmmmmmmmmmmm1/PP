import profilePhotoImg from '../assets/profile-photo.jpg';
import { PROFILE_DATA } from '../data/profile';
import { useAppStore } from '../store/appStore';

export function IntroOverlay() {
  const introVisible = useAppStore((s) => s.introVisible);
  const documentMode = useAppStore((s) => s.documentMode);
  const copyText = useAppStore((s) => s.copyText);
  const startGameFromIntro = useAppStore((s) => s.startGameFromIntro);
  const openCoverLetter = useAppStore((s) => s.openCoverLetter);
  const enterDocumentMode = useAppStore((s) => s.enterDocumentMode);

  const hidden = !introVisible || documentMode;

  return (
    <section
      id="intro-overlay"
      className={`flex items-end lg:items-center justify-end p-4 sm:p-8 lg:pr-14 pt-20${hidden ? ' hidden-intro' : ''}`}
    >
      <div
        id="intro-card-box"
        className="pointer-events-auto w-full max-w-[500px] paper-card p-6 sm:p-7 space-y-4 max-h-[82dvh] overflow-y-auto"
        style={{
          backgroundColor: 'rgba(255,255,255,0.94)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 18px 48px rgba(22,21,19,0.18)',
          borderRadius: '16px',
          touchAction: 'pan-y',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        <div className="flex items-center gap-4">
          <div className="w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-lg bg-white overflow-hidden shrink-0">
            <img
              src={profilePhotoImg}
              alt={`${PROFILE_DATA.name} 프로필 사진`}
              className="w-full h-full object-cover object-top -scale-x-100"
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight leading-tight">{PROFILE_DATA.name}</h1>
            <p className="text-xs sm:text-sm mt-0.5 font-medium" style={{ color: 'var(--ink-2)' }}>
              {PROFILE_DATA.affiliation} · {PROFILE_DATA.period}
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-[13px] leading-[1.7]" style={{ color: 'var(--ink-2)' }}>
          {PROFILE_DATA.introBio}
        </p>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-3 rule-top text-xs">
          <div className="flex justify-between gap-2">
            <dt style={{ color: 'var(--ink-3)' }}>이메일</dt>
            <dd>
              <button type="button" onClick={() => copyText(PROFILE_DATA.email)} className="font-semibold hover:underline">
                {PROFILE_DATA.email}
              </button>
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt style={{ color: 'var(--ink-3)' }}>연락처</dt>
            <dd className="font-semibold tabular">{PROFILE_DATA.phone}</dd>
          </div>
          <div className="flex justify-between gap-2 sm:col-span-2">
            <dt style={{ color: 'var(--ink-3)' }}>수상</dt>
            <dd className="font-medium text-right" style={{ color: 'var(--ink-2)' }}>
              {PROFILE_DATA.awards.map((a) => (
                <p key={a.title}>{a.title}</p>
              ))}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt style={{ color: 'var(--ink-3)' }}>GitHub</dt>
            <dd className="truncate">
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                {PROFILE_DATA.githubHandle}
              </a>
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt style={{ color: 'var(--ink-3)' }}>도구</dt>
            <dd className="font-medium text-right" style={{ color: 'var(--ink-2)' }}>
              {PROFILE_DATA.tools}
            </dd>
          </div>
        </dl>

        <p className="text-[11px] pt-2 rule-top tabular" style={{ color: 'var(--ink-3)' }}>
          {PROFILE_DATA.controlsHint}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button type="button" onClick={startGameFromIntro} className="game-btn game-btn-jump flex-1 py-2.5 px-4 text-sm">
            게임 시작
          </button>
          <button type="button" onClick={openCoverLetter} className="action-btn action-btn-slate py-2.5 px-3.5 text-xs">
            자소서
          </button>
          <button type="button" onClick={enterDocumentMode} className="action-btn action-btn-accent py-2.5 px-3.5 text-xs">
            전체 문서
          </button>
        </div>
      </div>
    </section>
  );
}
