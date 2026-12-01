export type GameMode = 'INTRO' | 'PLAYING' | 'MODAL' | 'READER' | 'VICTORY' | 'DOCUMENT';

export type SheetId =
  | 'coverletter'
  | 'case-01'
  | 'case-02'
  | 'case-03'
  | 'case-04'
  | 'closing';

export type ChartKind = 'sku' | 'balance';

export type SpawnState = 'idle' | 'queued' | 'spawning' | 'ready';

export interface PortfolioCard {
  id: string;
  title: string;
  sheetId: SheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  chartType?: ChartKind;
  slateRail?: boolean;
  spawnState: SpawnState;
  spawnDelay: number;
  spawnProgress: number;
  standDip: number;
  playerStanding: boolean;
}

export interface GoalCard extends PortfolioCard {
  opened: boolean;
}

export type ItemType = 'mushroom' | 'flower' | 'star';

export interface QBlock {
  id: string;
  num: string;
  label: string;
  groundBox: boolean;
  itemType: ItemType;
  itemSpawned: boolean;
  x: number;
  y: number;
  w: number;
  h: number;
  opened: boolean;
  bumpY: number;
  bumpVy: number;
  respawnX: number;
  respawnY: number;
  cards: PortfolioCard[];
}

export type SolidKind =
  | 'ground'
  | 'cliff'
  | 'brick'
  | 'pipe'
  | 'stone'
  | 'stage_peach'
  | 'stage_blue'
  | 'stage_green';

export interface Solid {
  x: number;
  y: number;
  w: number;
  h: number;
  kind?: SolidKind;
  key?: string;
  oneWay?: boolean;
  isQBlock?: boolean;
  ref?: QBlock;
}

export interface Enemy {
  id: string;
  type: 'koopa' | 'goomba';
  state: 'walk' | 'shell_idle' | 'shell_slide' | 'carried';
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  minX: number;
  maxX: number;
  alive: boolean;
  squished: number;
  facing: number;
  kickGrace: number;
  combo: number;
}

export interface Piranha {
  id: string;
  x: number;
  baseY: number;
  w: number;
  h: number;
  offset: number;
  phase: 'hidden' | 'rising' | 'open' | 'lowering';
  timer: number;
  alive: boolean;
}

export interface Item {
  type: ItemType;
  x: number;
  y: number;
  targetY: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  state: 'emerging' | 'active';
  emergeDir: 'up' | 'down';
  collected: boolean;
}

export interface Fireball {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  life: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

export interface TumbleSprite {
  sprite: string;
  altSprite?: string;
  animRate?: number;
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  gravity: number;
  angle: number;
  angularVel: number;
  flipX: boolean;
  age: number;
}

export interface Shockwave {
  x: number;
  y: number;
  rx: number;
  maxRx: number;
  color: string;
  life: number;
  maxLife: number;
}

export interface FloatingPopup {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
}

export interface Coin {
  x: number;
  y: number;
  collected: boolean;
}

export interface PlayerTrail {
  x: number;
  y: number;
  facing: number;
  life: number;
}

export type PlayerPower = 'small' | 'big' | 'fire';
export type TransformSize = 'small' | 'mid' | 'big';
export type PoundState = null | 'flip' | 'slam' | 'land';

export interface PlayerTransform {
  frames: { size: TransformSize; fire: boolean }[];
  step: number;
  timer: number;
  target: PlayerPower;
}

export interface Player {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  facing: number;
  onGround: boolean;
  coyoteTimer: number;
  jumpBuffer: number;
  airJumpsLeft: number;
  walkFrame: number;
  lastSafeX: number;
  lastSafeY: number;
  invulnTimer: number;
  power: PlayerPower;
  starTimer: number;
  fireCooldown: number;
  hiddenInCastle: boolean;
  carriedShell: Enemy | null;
  standingCard: PortfolioCard | null;
  standStillTimer: number;
  pMeter: number;
  pSpeed: boolean;
  skidding: boolean;
  crouching: boolean;
  dustTimer: number;
  poundState: PoundState;
  poundTimer: number;
  poundSpin: number;
  trails: PlayerTrail[];
}

export interface Camera {
  x: number;
  y: number;
  zoom: number;
  targetX: number;
  targetY: number;
  targetZoom: number;
  shake: number;
  shakeX: number;
  shakeY: number;
}

export type VictoryPhase = null | 'slide' | 'pause' | 'walk' | 'entered';

export interface GameState {
  mode: GameMode;
  time: number;
  coinsCollected: number;
  score: number;
  flagCleared: boolean;
  flagY: number;
  dpr: number;
  cssW: number;
  cssH: number;
  viewW: number;
  viewH: number;
  scale: number;
  initialized: boolean;
  victoryPhase: VictoryPhase;
  victoryTimer: number;
  fireworkCount: number;
  fireworkTimer: number;
}

export interface Keys {
  left: boolean;
  right: boolean;
  jump: boolean;
  down: boolean;
  run: boolean;
}

export interface HudStats {
  opened: number;
  total: number;
  coins: number;
  score: number;
  pLevel: number;
  pSpeed: boolean;
  clearedBlocks: Record<string, boolean>;
  flagCleared: boolean;
}

export type SfxType =
  | 'jump'
  | 'doublejump'
  | 'coin'
  | 'block'
  | 'itemspawn'
  | 'powerup'
  | 'shrink'
  | 'fireball'
  | 'pickup'
  | 'firework'
  | 'cascade'
  | 'brick'
  | 'thud'
  | 'stomp'
  | 'hurt'
  | 'skid'
  | 'poundFlip'
  | 'poundLand'
  | 'smash'
  | 'start'
  | 'clear';

export interface EngineEvents {
  onHud?: (stats: HudStats) => void;
  onToast?: (text: string) => void;
  onActionUi?: (state: { power: PlayerPower; carrying: boolean }) => void;
  onCardSpawned?: (cardId: string) => void;
  onVictoryEntered?: () => void;
}
