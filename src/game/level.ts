import type { Coin, Enemy, GoalCard, Piranha, QBlock, Solid } from './types';

export const VH = 620;
export const WORLD_WIDTH = 8835;
export const GOAL_FLAG_X = 8247;
export const CASTLE_X = GOAL_FLAG_X + 126;
export const CASTLE_DOOR_X = CASTLE_X + 84;

export interface SectionBackdrop {
  id: string;
  tag: string;
  title: string;
  sub: string;
  startX: number;
  endX: number;
  centerX: number;
  y: number;
  titleSize: number;
  isLatinTitle: boolean;
}

export const SECTION_BACKDROPS: SectionBackdrop[] = [
  {
    id: '1-1',
    tag: 'STAGE 1-1',
    title: 'WORD COOKIES!',
    sub: '역기획 · 현황 & 병목',
    startX: 0,
    endX: 620,
    centerX: 390,
    y: 205,
    titleSize: 58,
    isLatinTitle: true,
  },
  {
    id: '1-2',
    tag: 'STAGE 1-2',
    title: 'WORD COOKIES!',
    sub: '경쟁 분석 & 개선 제안',
    startX: 1545,
    endX: 1845,
    centerX: 1740,
    y: 195,
    titleSize: 58,
    isLatinTitle: true,
  },
  {
    id: '1-3',
    tag: 'STAGE 1-3',
    title: 'WORD COOKIES!',
    sub: '화면 비교 & A/B 스펙',
    startX: 2790,
    endX: 3100,
    centerX: 2990,
    y: 180,
    titleSize: 58,
    isLatinTitle: true,
  },
  {
    id: '2',
    tag: 'STAGE 02',
    title: 'BLUNDER TO BRILLIANT',
    sub: '체스 로그라이크 · 밸런싱',
    startX: 4015,
    endX: 4305,
    centerX: 4205,
    y: 200,
    titleSize: 44,
    isLatinTitle: true,
  },
  {
    id: '3',
    tag: 'STAGE 03',
    title: '한글 워드',
    sub: '보드게임 UNITY 구현',
    startX: 5210,
    endX: 5530,
    centerX: 5415,
    y: 125,
    titleSize: 86,
    isLatinTitle: false,
  },
  {
    id: '4',
    tag: 'STAGE 04',
    title: 'EXAMMAKER',
    sub: 'TYPESCRIPT · AI JSON 툴',
    startX: 6830,
    endX: 7150,
    centerX: 7035,
    y: 180,
    titleSize: 62,
    isLatinTitle: true,
  },
  {
    id: 'clear',
    tag: 'FINAL STAGE',
    title: 'STAGE CLEAR',
    sub: '마무리 & 연락처',
    startX: 8075,
    endX: 8600,
    centerX: 8340,
    y: 165,
    titleSize: 58,
    isLatinTitle: true,
  },
];

export interface LevelData {
  groundSegments: Solid[];
  enemies: Enemy[];
  piranhas: Piranha[];
  qBlocks: QBlock[];
  goalCard: GoalCard;
  platforms: Solid[];
  coins: Coin[];
}

export function createLevel(): LevelData {
  const groundSegments: Solid[] = [
    { x: 0, y: 485, w: 720, h: 260, kind: 'ground', key: 'g0' },
    { x: 1545, y: 460, w: 390, h: 280, kind: 'ground', key: 'g1' },
    { x: 2790, y: 415, w: 400, h: 320, kind: 'ground', key: 'g2' },
    { x: 4015, y: 480, w: 380, h: 260, kind: 'ground', key: 'g3' },
    { x: 5210, y: 320, w: 410, h: 420, kind: 'cliff', key: 'g4' },
    { x: 6830, y: 405, w: 410, h: 340, kind: 'ground', key: 'g5' },
    { x: 8075, y: 385, w: 760, h: 360, kind: 'ground', key: 'g6' },
  ];

  const enemies: Enemy[] = [
    { id: 'e0_k', type: 'koopa', state: 'walk', x: 315, y: 485 - 48, w: 38, h: 48, vx: 66, vy: 0, minX: 225, maxX: 465, alive: true, squished: 0, facing: 1, kickGrace: 0, combo: 0 },
    { id: 'e0_g', type: 'goomba', state: 'walk', x: 535, y: 485 - 38, w: 38, h: 38, vx: -62, vy: 0, minX: 445, maxX: 700, alive: true, squished: 0, facing: -1, kickGrace: 0, combo: 0 },
    { id: 'e1_k', type: 'koopa', state: 'walk', x: 1615, y: 460 - 48, w: 38, h: 48, vx: 68, vy: 0, minX: 1558, maxX: 1742, alive: true, squished: 0, facing: 1, kickGrace: 0, combo: 0 },
    { id: 'e2_k', type: 'koopa', state: 'walk', x: 2890, y: 415 - 48, w: 38, h: 48, vx: 66, vy: 0, minX: 2875, maxX: 2980, alive: true, squished: 0, facing: 1, kickGrace: 0, combo: 0 },
    { id: 'e2_g', type: 'goomba', state: 'walk', x: 3040, y: 415 - 38, w: 38, h: 38, vx: -62, vy: 0, minX: 2960, maxX: 3108, alive: true, squished: 0, facing: -1, kickGrace: 0, combo: 0 },
    { id: 'e3_k', type: 'koopa', state: 'walk', x: 4080, y: 480 - 48, w: 38, h: 48, vx: 68, vy: 0, minX: 4028, maxX: 4215, alive: true, squished: 0, facing: 1, kickGrace: 0, combo: 0 },
    { id: 'e3_g', type: 'goomba', state: 'walk', x: 4275, y: 480 - 38, w: 38, h: 38, vx: -65, vy: 0, minX: 4200, maxX: 4380, alive: true, squished: 0, facing: -1, kickGrace: 0, combo: 0 },
    { id: 'e4_k', type: 'koopa', state: 'walk', x: 5275, y: 320 - 48, w: 38, h: 48, vx: 65, vy: 0, minX: 5225, maxX: 5420, alive: true, squished: 0, facing: 1, kickGrace: 0, combo: 0 },
    { id: 'e4_g', type: 'goomba', state: 'walk', x: 5495, y: 320 - 38, w: 38, h: 38, vx: -62, vy: 0, minX: 5410, maxX: 5605, alive: true, squished: 0, facing: -1, kickGrace: 0, combo: 0 },
    { id: 'e5_k', type: 'koopa', state: 'walk', x: 6930, y: 405 - 48, w: 38, h: 48, vx: 68, vy: 0, minX: 6912, maxX: 7035, alive: true, squished: 0, facing: 1, kickGrace: 0, combo: 0 },
    { id: 'e6_g', type: 'goomba', state: 'walk', x: 8145, y: 385 - 38, w: 38, h: 38, vx: -58, vy: 0, minX: 8090, maxX: 8205, alive: true, squished: 0, facing: -1, kickGrace: 0, combo: 0 },
  ];

  const piranhas: Piranha[] = [
    { id: 'p_2', x: 2812 + 12, baseY: 415 - 72, w: 32, h: 46, offset: 0, phase: 'hidden', timer: 1.0, alive: true },
    { id: 'p_5', x: 6845 + 12, baseY: 405 - 72, w: 32, h: 46, offset: 0, phase: 'hidden', timer: 1.4, alive: true },
  ];

  const qBlocks: QBlock[] = [
    {
      id: 'b1-1',
      num: '1-1',
      label: 'Word Cookies! 현황·병목',
      groundBox: false,
      itemType: 'mushroom',
      itemSpawned: false,
      x: 540,
      y: 485 - 134,
      w: 56,
      h: 56,
      opened: false,
      bumpY: 0,
      bumpVy: 0,
      respawnX: 485,
      respawnY: 485 - 56,
      cards: [
        { id: 'c1-diag', title: '현황 진단 & Core Value', sheetId: 'case-01', x: 765, y: 382, w: 350, h: 222, spawnState: 'idle', spawnDelay: 0, spawnProgress: 0, standDip: 0, playerStanding: false },
        { id: 'c1-sku', title: '실측 병목 발견 (힌트 vs 오븐 레이스)', sheetId: 'case-01', x: 1145, y: 348, w: 355, h: 242, slateRail: true, spawnState: 'idle', spawnDelay: 0, spawnProgress: 0, standDip: 0, playerStanding: false },
      ],
    },
    {
      id: 'b1-2',
      num: '1-2',
      label: 'Word Cookies! 비교·제안',
      groundBox: false,
      itemType: 'flower',
      itemSpawned: false,
      x: 1755,
      y: 460 - 134,
      w: 56,
      h: 56,
      opened: false,
      bumpY: 0,
      bumpVy: 0,
      respawnX: 1655,
      respawnY: 460 - 56,
      cards: [
        { id: 'c1-bench', title: '글로벌 퍼즐 3종 비교', sheetId: 'case-01', x: 1985, y: 358, w: 365, h: 244, spawnState: 'idle', spawnDelay: 0, spawnProgress: 0, standDip: 0, playerStanding: false },
        { id: 'c1-sol', title: '개선 제안 (점증 코인·격리 RV)', sheetId: 'case-01', x: 2380, y: 332, w: 365, h: 248, slateRail: true, spawnState: 'idle', spawnDelay: 0, spawnProgress: 0, standDip: 0, playerStanding: false },
      ],
    },
    {
      id: 'b1-3',
      num: '1-3',
      label: 'Word Cookies! 화면·스펙',
      groundBox: false,
      itemType: 'star',
      itemSpawned: false,
      x: 2995,
      y: 415 - 134,
      w: 56,
      h: 56,
      opened: false,
      bumpY: 0,
      bumpVy: 0,
      respawnX: 2940,
      respawnY: 415 - 56,
      cards: [
        { id: 'c1-wf', title: '오븐 레이스 As-Is / To-Be', sheetId: 'case-01', x: 3240, y: 312, w: 340, h: 284, slateRail: true, spawnState: 'idle', spawnDelay: 0, spawnProgress: 0, standDip: 0, playerStanding: false },
        { id: 'c1-spec', title: '협업 스펙 & A/B 검증 지표', sheetId: 'case-01', x: 3610, y: 345, w: 355, h: 244, spawnState: 'idle', spawnDelay: 0, spawnProgress: 0, standDip: 0, playerStanding: false },
      ],
    },
    {
      id: 'b2',
      num: '2',
      label: 'Blunder to Brilliant',
      groundBox: false,
      itemType: 'mushroom',
      itemSpawned: false,
      x: 4195,
      y: 480 - 134,
      w: 56,
      h: 56,
      opened: false,
      bumpY: 0,
      bumpVy: 0,
      respawnX: 4135,
      respawnY: 480 - 56,
      cards: [
        { id: 'c2-story', title: 'Blunder to Brilliant 제작·스팀 출시 준비', sheetId: 'case-02', x: 4445, y: 392, w: 345, h: 222, spawnState: 'idle', spawnDelay: 0, spawnProgress: 0, standDip: 0, playerStanding: false },
        { id: 'c2-chart', title: '시뮬레이션 기반 시너지 네트워크 그래프', sheetId: 'case-02', x: 4820, y: 326, w: 345, h: 242, chartType: 'balance', slateRail: true, spawnState: 'idle', spawnDelay: 0, spawnProgress: 0, standDip: 0, playerStanding: false },
      ],
    },
    {
      id: 'b3',
      num: '3',
      label: '한글 워드 (보드게임 구현)',
      groundBox: false,
      itemType: 'flower',
      itemSpawned: false,
      x: 5420,
      y: 320 - 134,
      w: 56,
      h: 56,
      opened: false,
      bumpY: 0,
      bumpVy: 0,
      respawnX: 5360,
      respawnY: 320 - 56,
      cards: [
        { id: 'c3-overview', title: '한글 워드 제작 배경', sheetId: 'case-03', x: 5670, y: 298, w: 350, h: 236, spawnState: 'idle', spawnDelay: 0, spawnProgress: 0, standDip: 0, playerStanding: false },
        { id: 'c3-tech', title: '단어 검증·리더보드·멀티플레이', sheetId: 'case-03', x: 6050, y: 330, w: 365, h: 244, slateRail: true, spawnState: 'idle', spawnDelay: 0, spawnProgress: 0, standDip: 0, playerStanding: false },
        { id: 'c3-screens', title: '한글 워드 실제 화면 캡처', sheetId: 'case-03', x: 6445, y: 308, w: 340, h: 240, spawnState: 'idle', spawnDelay: 0, spawnProgress: 0, standDip: 0, playerStanding: false },
      ],
    },
    {
      id: 'b4',
      num: '4',
      label: 'ExamMaker',
      groundBox: false,
      itemType: 'star',
      itemSpawned: false,
      x: 7050,
      y: 405 - 134,
      w: 56,
      h: 56,
      opened: false,
      bumpY: 0,
      bumpVy: 0,
      respawnX: 6950,
      respawnY: 405 - 56,
      cards: [
        { id: 'c4-story', title: 'ExamMaker 제작 배경', sheetId: 'case-04', x: 7290, y: 338, w: 360, h: 244, spawnState: 'idle', spawnDelay: 0, spawnProgress: 0, standDip: 0, playerStanding: false },
        { id: 'c4-flow', title: 'JSON 구조와 실무 활용', sheetId: 'case-04', x: 7680, y: 316, w: 350, h: 248, slateRail: true, spawnState: 'idle', spawnDelay: 0, spawnProgress: 0, standDip: 0, playerStanding: false },
      ],
    },
  ];

  const goalCard: GoalCard = {
    id: 'goal-card',
    title: '마무리 및 연락처',
    sheetId: 'closing',
    opened: false,
    x: 8145,
    y: 95,
    w: 360,
    h: 222,
    slateRail: true,
    spawnState: 'idle',
    spawnDelay: 0,
    spawnProgress: 0,
    standDip: 0,
    playerStanding: false,
  };

  const platforms: Solid[] = [
    { x: 40, y: 485 - 104, w: 56, h: 104, kind: 'pipe', key: 'pipe_0' },
    { x: 484, y: 485 - 134, w: 56, h: 56, kind: 'brick', key: 'b11_l' },
    { x: 596, y: 485 - 134, w: 56, h: 56, kind: 'brick', key: 'b11_r' },
    { x: 2812, y: 415 - 72, w: 56, h: 72, kind: 'pipe', key: 'pipe_2' },
    { x: 2939, y: 415 - 134, w: 56, h: 56, kind: 'brick', key: 'b13_l' },
    { x: 3051, y: 415 - 134, w: 56, h: 56, kind: 'brick', key: 'b13_r' },
    { x: 4139, y: 480 - 134, w: 56, h: 56, kind: 'brick', key: 'b2_l' },
    { x: 4251, y: 480 - 134, w: 56, h: 56, kind: 'brick', key: 'b2_r' },
    { x: 5364, y: 320 - 134, w: 56, h: 56, kind: 'brick', key: 'b3_l' },
    { x: 5476, y: 320 - 134, w: 56, h: 56, kind: 'brick', key: 'b3_r' },
    { x: 6845, y: 405 - 72, w: 56, h: 72, kind: 'pipe', key: 'pipe_5' },
    { x: 8220, y: 385 - 38, w: 54, h: 38, kind: 'stone', key: 'goal_ped' },
  ];

  const coins: Coin[] = [
    { x: 322, y: 365, collected: false },
    { x: 352, y: 345, collected: false },
    { x: 382, y: 365, collected: false },
    { x: 940, y: 342, collected: false },
    { x: 1320, y: 306, collected: false },
    { x: 2165, y: 318, collected: false },
    { x: 2560, y: 290, collected: false },
    { x: 3410, y: 270, collected: false },
    { x: 3785, y: 302, collected: false },
    { x: 4615, y: 350, collected: false },
    { x: 4990, y: 284, collected: false },
    { x: 5845, y: 256, collected: false },
    { x: 6230, y: 288, collected: false },
    { x: 6615, y: 266, collected: false },
    { x: 7470, y: 296, collected: false },
    { x: 7855, y: 274, collected: false },
  ];

  return {
    groundSegments,
    enemies,
    piranhas,
    qBlocks,
    goalCard,
    platforms,
    coins,
  };
}
