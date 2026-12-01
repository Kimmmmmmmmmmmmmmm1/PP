import type { ChartKind } from '../game/types';
import type { ChartSpec, ProfileData, WireframeData } from './types';

export const PROFILE_DATA: ProfileData = {
  name: '김동현',
  targetRole: '비트망고 모바일 퍼즐 사업 PM 지원',
  affiliation: '아주대학교 디지털미디어학과 4학년',
  period: '2026.12 — 2027.06',
  introBio:
    'Unity/C#으로 체스 로그라이크 게임(블런더 투 브릴리언트)을 제작해 스팀 출시를 앞두고 있으며, 기존 보드게임을 Unity·PlayFab 멀티플레이로 직접 구현한 한글 워드와 TypeScript 기반 제작 도구를 만들었습니다. 직접 만든 경험을 바탕으로 유저 데이터와 플레이 흐름을 분석해 개선안을 정리합니다.',
  email: 'k31321@gmail.com',
  phone: '010-9176-5217',
  githubHandle: 'Kimmmmmmmmmmmmmmm1',
  githubUrl: 'https://github.com/Kimmmmmmmmmmmmmmm1',
  githubDisplay: 'github.com/Kimmmmmmmmmmmmmmm1',
  tools: 'Unity/C# · TypeScript · PlayFab',
  docSubtitle: '자기소개서 및 모바일 퍼즐 사업 PM 포트폴리오',
  controlsHint: '← → 이동 · Shift/B 달리기·껍질·파이어 · Space/A 2단점프 · ↓ 웅크리기·엉찍',
};

export const WIREFRAME_DATA: WireframeData = {
  progressText: 'Oven Race 3/4단계 · 진행률 78% · 2단어 남음 · 00:00',
  progressPercent: 78,
  branchNote: '↓ RV 사용 후 재실패 · 당일 RV 소진 시 분기',
  asis: {
    title: '시간 종료 (00:00)',
    desc: '100코인 이어하기 / 처음부터 재도전만 노출',
    cta: '100코인 이어하기 (코인 부족 시 이탈)',
  },
  tobeA: {
    cardTitle: '코인<100 · 1차 초과 · 제안 A (RV)',
    docTitle: '코인 100 미만 · 1차 시간 초과 · 제안 A: RV +15초 연장',
    cta: '리워드 광고 보고 무료 +15초 (판당 1회)',
  },
  tobeB: {
    title: "제안 B · Chef's Rescue Pack",
    badge: '1일 1회 격리',
    desc: '즉시 +15초 연장 + 480코인 + Hint·Pick + Boosted Time 15분',
    cta: '$1.99 바로 구매하고 이어하기',
  },
};

export const CHARTS_DATA: Record<ChartKind, ChartSpec> = {
  sku: {
    type: 'bar',
    labels: ['$0.99', '$1.99 (공백)', '$2.99', '$3.99', '$4.99'],
    datasets: [
      {
        label: 'Word Cookies!® (미국 Top 10 인기 SKU)',
        data: [1, 0, 3, 1, 2],
        backgroundColor: '#D95400',
        borderRadius: 4,
        barPercentage: 0.62,
        categoryPercentage: 0.72,
      },
    ],
    yMax: 4,
    yStep: 1,
    yUnit: '종',
  },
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
