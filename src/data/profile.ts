import wcOvenRaceImg from '../assets/wc-ovenrace-continue.jpg';
import wcToBeNonSpenderImg from '../assets/wc-tobe-nonspender.jpg';
import wcToBeSpenderImg from '../assets/wc-tobe-spender.jpg';
import type { ChartKind } from '../game/types';
import type { ChartSpec, ProfileData, WireframeData } from './types';

export const PROFILE_DATA: ProfileData = {
  name: '김동현',
  targetRole: '비트망고 모바일 퍼즐 사업 PM 지원',
  affiliation: '아주대학교 디지털미디어학과 4학년',
  period: '2026.12 — 2027.06',
  introBio:
    'Unity로 체스 로그라이크 게임(Blunder to Brilliant)을 제작하고, Photon과 STOVE 로그인으로 기존 보드게임 한글 워드에 온라인 기능을 구현했습니다. Gemini와 GitHub Copilot을 활용해 React·Vite 기반 ExamMaker 웹 앱도 만들었습니다. 직접 만든 경험을 바탕으로 유저 데이터와 플레이 흐름을 분석해 개선안을 정리합니다.',
  email: 'k31321@gmail.com',
  phone: '010-9176-5217',
  githubHandle: 'Kimmmmmmmmmmmmmmm1',
  githubUrl: 'https://github.com/Kimmmmmmmmmmmmmmm1',
  githubDisplay: 'github.com/Kimmmmmmmmmmmmmmm1',
  tools: 'Unity · VS Code · Photon · STOVE 로그인 · React · Vite · Gemini · Codex · GitHub Copilot',
  awards: [
    { date: '2026', title: 'GGC 2026(글로벌 게임 챌린지 2026) 입상' },
    { date: '2026', title: 'GIGDC 2026 대학 기획 부문 본선 진출' },
  ],
  docSubtitle: '자기소개서 및 모바일 퍼즐 사업 PM 포트폴리오',
  controlsHint: '← → 이동 · Shift/B 달리기·껍질·파이어 · Space/A 2단점프 · ↓ 웅크리기·엉찍',
};

export const WIREFRAME_DATA: WireframeData = {
  asisImage: {
    src: wcOvenRaceImg,
    alt: 'Word Cookies!® 오븐 레이스 타임오버 실제 화면',
    caption: '오븐 레이스 타임오버 팝업 (-15 계속하기 고정)',
  },
  asisCaption: '진입 10코인 차감, 타임오버 팝업 (-15 계속하기 고정)',
  popupTitle: '진행 상황을 잃지 마세요!',
  progressBadge: '8/14',
  progressSub: '6개의 정답이 남아있어요!',
  timeLabel: '+30초',
  promptText: '시간을 추가해서 이어하시겠어요?',
  retryLabel: '다시 하기',
  spender: {
    tabLabel: '코인 소비 · 2회차',
    conditionTag: '2회차 실패 · 점증 적용 (15 → 30 → 50)',
    coinCta: '-30 계속하기 (+30초)',
    note: '반복 이어하기 비용 상향으로 코인 Sink 정상화 (최저가 힌트 100코인 대비 부담 완화)',
    image: {
      src: wcToBeSpenderImg,
      alt: '오븐 레이스 To-Be 2회차 점증 코인 이어하기 목업',
      caption: '2회차 실패 점증 적용 (-30 계속하기)',
    },
  },
  nonSpender: {
    tabLabel: '비과금·미소비 · 1차',
    conditionTag: '달성률 70%↑ · 비과금·미소비 1차 실패 한정',
    coinCta: '-15 계속하기 (+30초)',
    rvCta: '광고 보고 +30초 연장 (1회 한정)',
    note: '비과금·미소비 세그먼트 1차 실패에 한정해 +30초 연장 RV를 제공, 자기잠식 방어 및 IAA 수익화 연결',
    // 추후 비과금·미소비 1차 이미지 전달 시 아래 형태로 연결
    image: {
      src: wcToBeNonSpenderImg,
      alt: '오븐 레이스 To-Be 비과금·미소비 1차 실패 RV 연장 목업',
      caption: '비과금·미소비 1차 실패 한정 (광고 +30초 연장)',
    },
  },
};

export const CHARTS_DATA: Record<ChartKind, ChartSpec> = {
  balance: {
    type: 'line',
    labels: ['S1', 'S3', 'S5', 'S7', 'S9', 'S11', 'S13', 'S15'],
    datasets: [
      {
        label: '조정 전',
        data: [92, 84, 65, 34, 28, 45, 22, 18],
        borderColor: '#A8A399',
        borderDash: [4, 4],
        borderWidth: 1.8,
        tension: 0.3,
        pointRadius: 2.5,
      },
      {
        label: '조정 후',
        data: [94, 86, 76, 62, 68, 60, 58, 55],
        borderColor: '#264653',
        backgroundColor: 'rgba(38, 70, 83, 0.10)',
        fill: true,
        borderWidth: 2.2,
        tension: 0.3,
        pointRadius: 3,
      },
    ],
    yMax: 100,
    yStep: 25,
    yUnit: '%',
  },
};
