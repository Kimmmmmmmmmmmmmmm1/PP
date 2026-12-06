import type { ProjectProfileData } from './types';

export const BLUNDER_TO_BRILLIANT_PROFILE: ProjectProfileData = {
  duration: '9개월',
  toolGroups: [
    { label: '게임 제작', tools: ['unity', 'vscode'] },
    { label: '웹 시뮬레이터', tools: ['react', 'vite'] },
    { label: 'AI 도구', tools: ['gemini', 'codex'] },
  ],
};

export const HANGUL_WORD_PROFILE: ProjectProfileData = {
  duration: '3개월',
  toolGroups: [
    { label: '개발 도구', tools: ['unity', 'vscode'] },
    { label: '온라인 서비스', tools: ['photon', 'stove-login'] },
  ],
};

export const EXAMMAKER_PROFILE: ProjectProfileData = {
  duration: '1개월',
  toolGroups: [
    { label: '웹 앱', tools: ['react', 'vite'] },
    { label: 'AI 도구', tools: ['gemini', 'github-copilot'] },
  ],
};
