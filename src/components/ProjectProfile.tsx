import SiGooglegemini from '@icons-pack/react-simple-icons/icons/SiGooglegemini';
import SiPhoton from '@icons-pack/react-simple-icons/icons/SiPhoton';
import SiReact from '@icons-pack/react-simple-icons/icons/SiReact';
import SiUnity from '@icons-pack/react-simple-icons/icons/SiUnity';
import SiVite from '@icons-pack/react-simple-icons/icons/SiVite';
import githubCopilotIcon from '../assets/github-copilot.png';
import stoveLoginIcon from '../assets/stove-login.png';
import vscodeIcon from '../assets/vscode.png';
import type { IconType } from '@icons-pack/react-simple-icons';
import type { ProjectProfileData, ProjectToolId } from '../data/types';

const TOOL_LABELS: Record<ProjectToolId, string> = {
  unity: 'Unity',
  vscode: 'VS Code',
  gemini: 'Gemini',
  codex: 'Codex',
  react: 'React',
  vite: 'Vite',
  photon: 'Photon',
  'stove-login': 'STOVE 로그인',
  'github-copilot': 'GitHub Copilot',
};

const BRAND_ICONS: Partial<Record<ProjectToolId, IconType>> = {
  unity: SiUnity,
  gemini: SiGooglegemini,
  react: SiReact,
  vite: SiVite,
  photon: SiPhoton,
};

const BRAND_ICON_COLORS: Partial<Record<ProjectToolId, string>> = {
  unity: '#222222',
  gemini: '#8E75B2',
  react: '#149ECA',
  vite: '#646CFF',
  photon: '#004480',
};

const TOOL_IMAGES: Partial<Record<ProjectToolId, string>> = {
  vscode: vscodeIcon,
  'stove-login': stoveLoginIcon,
  'github-copilot': githubCopilotIcon,
};

function ToolIcon({ tool }: { tool: ProjectToolId }) {
  const image = TOOL_IMAGES[tool];
  if (image) {
    return <img src={image} alt="" aria-hidden="true" className="h-4 w-4 shrink-0 object-contain" />;
  }

  const BrandIcon = BRAND_ICONS[tool];
  if (BrandIcon) {
    return (
      <BrandIcon
        size={16}
        color={BRAND_ICON_COLORS[tool]}
        aria-hidden="true"
        focusable="false"
      />
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Zm6 12 .9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9L18 15Z" />
    </svg>
  );
}

interface ProjectProfileProps {
  profile: ProjectProfileData;
  compact?: boolean;
}

export function ProjectProfile({ profile, compact = false }: ProjectProfileProps) {
  return (
    <section
      aria-label="프로젝트 프로필"
      className={`${compact ? 'py-2 space-y-2' : 'border-y border-black/10 py-3 space-y-3'}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium" style={{ color: 'var(--ink-3)' }}>
          진행 기간
        </span>
        <span className="text-sm font-semibold" style={{ color: 'var(--ink-1)' }}>
          {profile.duration}
        </span>
      </div>
      <div className="space-y-2">
        {profile.toolGroups.map((group) => (
          <div
            key={group.label}
            className={compact ? 'space-y-1' : 'grid gap-1.5 sm:grid-cols-[100px_1fr] sm:items-center'}
          >
            <span className="text-[10px] font-semibold sm:text-[11px]" style={{ color: 'var(--ink-3)' }}>
              {group.label}
            </span>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {group.tools.map((tool) => (
                <span
                  key={tool}
                  className={`inline-flex items-center gap-1.5 font-medium ${
                    compact ? 'text-[9px]' : 'text-[11px]'
                  }`}
                  style={{ color: 'var(--ink-2)' }}
                >
                  <ToolIcon tool={tool} />
                  {TOOL_LABELS[tool]}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
