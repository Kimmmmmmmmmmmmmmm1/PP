import { playGoalBgm, playMainBgm, playSfx, stopGoalBgm, stopMainBgm } from './audio';
import { CASTLE_DOOR_X, CASTLE_X, GOAL_FLAG_X, VH, WORLD_WIDTH, createLevel } from './level';
import { renderFrame } from './renderer';
import { bakeSpriteSheet } from './sprites';
import type {
  Camera,
  Coin,
  Enemy,
  EngineEvents,
  Fireball,
  FloatingPopup,
  GameState,
  GoalCard,
  HudStats,
  Item,
  Keys,
  Particle,
  Piranha,
  Player,
  PlayerPower,
  PlayerTransform,
  PortfolioCard,
  QBlock,
  Shockwave,
  Solid,
  TransformSize,
  TumbleSprite,
} from './types';

const GROW_SIZES: TransformSize[] = ['small', 'mid', 'small', 'mid', 'big', 'small', 'mid', 'big', 'mid', 'big', 'big'];
const SHRINK_SIZES: TransformSize[] = [...GROW_SIZES].reverse();
const SHELL_GRAB_RANGE = 56;

function rectOverlap(
  ax: number,
  ay: number,
  aw: number,
  ah: number,
  bx: number,
  by: number,
  bw: number,
  bh: number
): boolean {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

function easeOutBack(t: number): number {
  const c1 = 1.45;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

export class GameEngine {
  game: GameState = {
    mode: 'INTRO',
    time: 0,
    coinsCollected: 0,
    score: 0,
    flagCleared: false,
    flagY: 112,
    dpr: 1,
    cssW: 1000,
    cssH: 620,
    viewW: 1000,
    viewH: VH,
    scale: 1,
    initialized: false,
    victoryPhase: null,
    victoryTimer: 0,
    fireworkCount: 0,
    fireworkTimer: 0,
  };

  camera: Camera = {
    x: 165,
    y: 410,
    zoom: 2.0,
    targetX: 165,
    targetY: 410,
    targetZoom: 2.0,
    shake: 0,
    shakeX: 0,
    shakeY: 0,
  };

  player: Player = {
    x: 135,
    y: 485 - 38,
    w: 32,
    h: 38,
    vx: 0,
    vy: 0,
    facing: 1,
    onGround: true,
    coyoteTimer: 0,
    jumpBuffer: 0,
    airJumpsLeft: 1,
    walkFrame: 0,
    lastSafeX: 135,
    lastSafeY: 485 - 38,
    invulnTimer: 0,
    power: 'small',
    starTimer: 0,
    fireCooldown: 0,
    hiddenInCastle: false,
    carriedShell: null,
    standingCard: null,
    standStillTimer: 0,
    pMeter: 0,
    pSpeed: false,
    skidding: false,
    crouching: false,
    dustTimer: 0,
    poundState: null,
    poundTimer: 0,
    poundSpin: 0,
    trails: [],
  };

  transform: PlayerTransform | null = null;
  keys: Keys = { left: false, right: false, jump: false, down: false, run: false };
  autoReadZoom = true;

  groundSegments: Solid[];
  enemies: Enemy[];
  piranhas: Piranha[];
  qBlocks: QBlock[];
  goalCard: GoalCard;
  platforms: Solid[];
  coins: Coin[];

  items: Item[] = [];
  fireballs: Fireball[] = [];
  particles: Particle[] = [];
  floatingPopups: FloatingPopup[] = [];
  shockwaves: Shockwave[] = [];
  tumbleSprites: TumbleSprite[] = [];

  events: EngineEvents = {};

  private canvas: HTMLCanvasElement | null = null;
  private wrapper: HTMLElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private rafId = 0;
  private lastTime = 0;
  private cardEls = new Map<string, HTMLDivElement>();
  private lastActionKey = '';
  private lastPMeterBucket = -1;
  private lastPSpeed = false;
  private joystickControlling = false;
  private joySprint = false;
  private holdDir = 0;
  private holdMoveTimer = 0;

  constructor() {
    const level = createLevel();
    this.groundSegments = level.groundSegments;
    this.enemies = level.enemies;
    this.piranhas = level.piranhas;
    this.qBlocks = level.qBlocks;
    this.goalCard = level.goalCard;
    this.platforms = level.platforms;
    this.coins = level.coins;
  }

  attach(canvas: HTMLCanvasElement, wrapper: HTMLElement): () => void {
    this.canvas = canvas;
    this.wrapper = wrapper;
    this.ctx = canvas.getContext('2d');
    bakeSpriteSheet();
    this.game.initialized = true;
    this.resize();
    this.emitActionUi();
    this.emitHud();
    if (this.ctx) {
      renderFrame(this.ctx, this);
    }

    this.lastTime = 0;
    let active = true;
    const loop = (ts: number) => {
      if (!active) return;
      if (!this.lastTime) this.lastTime = ts;
      const dt = Math.min(0.04, Math.max(0.001, (ts - this.lastTime) / 1000));
      this.lastTime = ts;
      if (this.game.mode !== 'DOCUMENT') {
        try {
          this.update(dt);
          if (this.ctx) renderFrame(this.ctx, this);
        } catch (err) {
          console.error(err);
        }
      }
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);

    return () => {
      active = false;
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = 0;
      if (this.canvas === canvas) {
        this.canvas = null;
        this.wrapper = null;
        this.ctx = null;
      }
    };
  }

  resize(): void {
    if (!this.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const cssW = Math.max(320, (this.wrapper && this.wrapper.clientWidth) || window.innerWidth || 375);
    const cssH = Math.max(320, (this.wrapper && this.wrapper.clientHeight) || window.innerHeight || 667);
    this.game.dpr = dpr;
    this.game.cssW = cssW;
    this.game.cssH = cssH;
    this.canvas.width = Math.round(cssW * dpr);
    this.canvas.height = Math.round(cssH * dpr);
    this.game.scale = Math.min(cssH / VH, cssW / (cssW < 640 ? 440 : 480));
    this.game.viewW = cssW / this.game.scale;
    this.game.viewH = cssH / this.game.scale;
    if (this.game.initialized) this.syncWorldPopupDOM();
  }

  registerCardEl(id: string, el: HTMLDivElement | null): void {
    if (el) {
      this.cardEls.set(id, el);
      this.syncWorldPopupDOM();
    } else {
      this.cardEls.delete(id);
    }
  }

  getAllCascadeCards(): { blk: QBlock; card: PortfolioCard }[] {
    const list: { blk: QBlock; card: PortfolioCard }[] = [];
    for (const blk of this.qBlocks) {
      for (const c of blk.cards) list.push({ blk, card: c });
    }
    return list;
  }

  findCard(id: string): PortfolioCard | null {
    if (id === this.goalCard.id) return this.goalCard;
    for (const blk of this.qBlocks) {
      const found = blk.cards.find((c) => c.id === id);
      if (found) return found;
    }
    return null;
  }

  getHudStats(): HudStats {
    let opened = 0;
    let total = 0;
    const clearedBlocks: Record<string, boolean> = {};
    for (const blk of this.qBlocks) {
      total += blk.cards.length;
      for (const c of blk.cards) {
        if (c.spawnState !== 'idle') opened++;
      }
      clearedBlocks[blk.id] = blk.opened;
    }
    const pLevel = Math.min(6, Math.floor(this.player.pMeter * 6 + 0.001));
    return {
      opened,
      total,
      coins: this.game.coinsCollected,
      score: this.game.score,
      pLevel,
      pSpeed: this.player.pSpeed,
      clearedBlocks,
      flagCleared: this.game.flagCleared,
    };
  }

  private emitHud(): void {
    const stats = this.getHudStats();
    this.lastPMeterBucket = stats.pLevel;
    this.lastPSpeed = stats.pSpeed;
    this.events.onHud?.(stats);
  }

  private emitToast(msg: string): void {
    this.events.onToast?.(msg);
  }

  private emitActionUi(): void {
    const carrying = Boolean(this.player.carriedShell);
    const key = `${this.player.power}:${carrying ? 1 : 0}`;
    if (key === this.lastActionKey) return;
    this.lastActionKey = key;
    this.events.onActionUi?.({ power: this.player.power, carrying });
  }

  setPlayerPower(newPower: PlayerPower): void {
    const oldBottom = this.player.y + this.player.h;
    this.player.power = newPower;
    this.player.crouching = false;
    this.player.w = newPower === 'small' ? 32 : 36;
    this.player.h = newPower === 'small' ? 38 : 54;
    this.player.y = oldBottom - this.player.h;
    this.emitActionUi();
  }

  startTransform(frames: { size: TransformSize; fire: boolean }[], target: PlayerPower): void {
    this.transform = { frames, step: 0.08, timer: 0, target };
  }

  clearInputs(): void {
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.keys.down = false;
    this.keys.run = false;
    this.joystickControlling = false;
    this.joySprint = false;
    this.holdDir = 0;
    this.holdMoveTimer = 0;
    this.player.pMeter = 0;
    this.player.pSpeed = false;
    this.player.skidding = false;
  }

  setJoystickState(active: boolean, sprint: boolean): void {
    this.joystickControlling = active;
    this.joySprint = sprint;
  }

  pressLeft(): void {
    this.keys.left = true;
  }
  releaseLeft(): void {
    this.keys.left = false;
  }
  pressRight(): void {
    this.keys.right = true;
  }
  releaseRight(): void {
    this.keys.right = false;
  }
  pressJump(buffer = 0.10): void {
    this.player.jumpBuffer = buffer;
    this.keys.jump = true;
  }
  releaseJump(): void {
    this.keys.jump = false;
  }
  pressDown(): void {
    const wasDown = this.keys.down;
    this.keys.down = true;
    if (
      !wasDown &&
      this.game.mode === 'PLAYING' &&
      !this.transform &&
      !this.player.onGround &&
      !this.player.poundState &&
      !this.player.carriedShell
    ) {
      this.player.poundState = 'flip';
      this.player.poundTimer = 0.14;
      this.player.poundSpin = 0;
      this.player.vx = 0;
      this.player.vy = 0;
      playSfx('poundFlip');
      this.spawnParticles(this.player.x + this.player.w / 2, this.player.y + this.player.h / 2, '#FFFFFF', 6, 110);
    }
  }
  releaseDown(): void {
    this.keys.down = false;
  }
  pressRun(): void {
    const wasHeld = this.keys.run;
    this.keys.run = true;
    if (!wasHeld && this.tryPickupNearbyShell(true)) return;
    if (!wasHeld && this.player.power === 'fire' && !this.player.carriedShell && !this.player.crouching) {
      this.shootFireball();
    }
  }
  releaseRun(): void {
    this.keys.run = false;
    if (this.player.carriedShell && this.game.mode === 'PLAYING' && !this.transform && !this.player.poundState) {
      this.throwCarriedShell();
    }
  }

  spawnParticles(x: number, y: number, color: string, count: number, speed = 170): void {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const mag = (0.35 + Math.random() * 0.8) * speed;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * mag,
        vy: Math.sin(angle) * mag - 70,
        size: 4 + Math.random() * 5,
        color,
        life: 0.55 + Math.random() * 0.45,
        maxLife: 1.0,
      });
    }
  }

  spawnShockwave(x: number, y: number, color = '#D95400'): void {
    this.shockwaves.push({ x, y, rx: 10, maxRx: 78, color, life: 0.28, maxLife: 0.28 });
  }

  spawnEnemyKnockout(
    sprite: string,
    x: number,
    y: number,
    w: number,
    h: number,
    dir: number,
    flipX = false
  ): void {
    const d = dir >= 0 ? 1 : -1;
    this.tumbleSprites.push({
      sprite,
      x,
      y,
      w,
      h,
      vx: d * (165 + Math.random() * 45),
      vy: -(405 + Math.random() * 55),
      gravity: 1350,
      angle: 0,
      angularVel: d * 13.5,
      flipX,
      age: 0,
    });
  }

  spawnKoopaEject(x: number, y: number, w: number, h: number, dir: number): void {
    const d = dir >= 0 ? 1 : -1;
    this.tumbleSprites.push({
      sprite: 'koopa_naked_0',
      altSprite: 'koopa_naked_1',
      animRate: 14,
      x,
      y: y - 4,
      w,
      h,
      vx: d * 210,
      vy: -375,
      gravity: 1320,
      angle: 0,
      angularVel: d * 7.5,
      flipX: d < 0,
      age: 0,
    });
    this.spawnParticles(x + w / 2, y + h * 0.4, '#FFF5A8', 6, 150);
  }

  spawnScorePopup(x: number, y: number, text: string, color = '#FFFFFF'): void {
    this.floatingPopups.push({ x, y, vy: -70, text, color, life: 0.85 });
  }

  private addScore(points: number, x?: number, y?: number): void {
    this.game.score += points;
    if (x !== undefined && y !== undefined) {
      this.spawnScorePopup(x, y, String(points), '#FFFFFF');
    }
    this.emitHud();
  }

  startGame(): void {
    this.game.mode = 'PLAYING';
    playSfx('start');
    playMainBgm(false);
  }

  resetToIntro(): void {
    stopGoalBgm();
    stopMainBgm();
    this.clearInputs();
    this.transform = null;
    this.tumbleSprites = [];
    this.player.poundState = null;
    this.player.trails = [];
    this.player.hiddenInCastle = false;
    this.player.crouching = false;
    this.player.x = 135;
    this.player.y = 485 - this.player.h;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.facing = 1;
    this.game.mode = 'INTRO';
  }

  spawnPowerupFromBlock(blk: QBlock, fromAbove = false): void {
    if (blk.itemSpawned || !blk.itemType) return;
    blk.itemSpawned = true;
    playSfx('itemspawn');
    const iw = 34;
    const ih = 34;
    this.items.push({
      type: blk.itemType,
      x: blk.x + (blk.w - iw) / 2,
      y: fromAbove ? blk.y + blk.h - ih - 6 : blk.y + 8,
      targetY: fromAbove ? blk.y + blk.h + 2 : blk.y - ih - 2,
      w: iw,
      h: ih,
      vx: blk.itemType === 'flower' ? 0 : blk.itemType === 'star' ? 145 : 108,
      vy: 0,
      state: 'emerging',
      emergeDir: fromAbove ? 'down' : 'up',
      collected: false,
    });
  }

  shootFireball(): void {
    if (
      this.transform ||
      this.player.poundState ||
      this.game.mode !== 'PLAYING' ||
      this.player.power !== 'fire' ||
      this.player.fireCooldown > 0 ||
      this.fireballs.length >= 2
    ) {
      return;
    }
    this.player.fireCooldown = 0.22;
    const fx = this.player.facing > 0 ? this.player.x + this.player.w - 2 : this.player.x - 14;
    const fy = this.player.y + this.player.h * 0.42;
    this.fireballs.push({
      x: fx,
      y: fy,
      w: 16,
      h: 16,
      vx: this.player.facing * 510,
      vy: 140,
      life: 2.2,
    });
    playSfx('fireball');
    this.spawnParticles(fx + 8, fy + 8, '#FF6B00', 5, 110);
  }

  private tryPickupNearbyShell(allowDuringGrace = false): boolean {
    if (
      this.game.mode !== 'PLAYING' ||
      this.transform ||
      this.player.carriedShell ||
      this.player.poundState ||
      this.player.starTimer > 0
    ) {
      return false;
    }

    const p = this.player;
    const pcx = p.x + p.w / 2;
    const pcy = p.y + p.h / 2;
    let best: Enemy | null = null;
    let bestDistSq = Infinity;

    for (const en of this.enemies) {
      if (!en.alive || en.type !== 'koopa' || en.state !== 'shell_idle') continue;
      if (!allowDuringGrace && en.kickGrace > 0) continue;

      const stompingTop =
        p.vy > 0 && p.y + p.h <= en.y + 20 && p.x + p.w > en.x + 2 && p.x < en.x + en.w - 2;
      if (stompingTop) continue;

      if (
        !rectOverlap(
          p.x - SHELL_GRAB_RANGE,
          p.y - SHELL_GRAB_RANGE,
          p.w + SHELL_GRAB_RANGE * 2,
          p.h + SHELL_GRAB_RANGE * 2,
          en.x,
          en.y,
          en.w,
          en.h
        )
      ) {
        continue;
      }

      const dx = en.x + en.w / 2 - pcx;
      const dy = en.y + en.h / 2 - pcy;
      const distSq = dx * dx + dy * dy;
      if (distSq < bestDistSq) {
        bestDistSq = distSq;
        best = en;
      }
    }

    if (!best) return false;

    best.state = 'carried';
    best.vx = 0;
    best.vy = 0;
    best.facing = p.facing;
    best.x = p.facing > 0 ? p.x + p.w - 6 : p.x - best.w + 6;
    best.y = p.y + p.h - best.h - 4;
    p.carriedShell = best;
    playSfx('pickup');
    this.emitActionUi();
    return true;
  }

  private throwCarriedShell(): void {
    const sh = this.player.carriedShell;
    if (!sh) return;
    this.player.carriedShell = null;
    sh.state = 'shell_slide';
    sh.facing = this.player.facing;
    sh.x = this.player.facing > 0 ? this.player.x + this.player.w + 2 : this.player.x - sh.w - 2;
    sh.y = this.player.y + this.player.h - sh.h - 2;
    sh.vx = this.player.facing * 580;
    sh.vy = -60;
    sh.kickGrace = 0.25;
    sh.combo = 0;
    playSfx('smash');
    this.spawnParticles(sh.x + sh.w / 2, sh.y + sh.h / 2, '#82F270', 8, 170);
    this.emitActionUi();
  }

  triggerQuestionBlock(blk: QBlock, fromAbove = false): void {
    blk.bumpY = 0;
    blk.bumpVy = fromAbove ? 210 : -260;
    const wasOpened = blk.opened;
    blk.opened = true;
    playSfx('block');
    this.spawnParticles(blk.x + blk.w / 2, fromAbove ? blk.y + blk.h : blk.y, '#FFD700', 14, 210);
    if (!blk.itemSpawned) this.spawnPowerupFromBlock(blk, fromAbove);

    if (!wasOpened) {
      blk.cards.forEach((card, idx) => {
        card.spawnState = 'queued';
        card.spawnDelay = idx * 0.16;
        card.spawnProgress = 0;
      });
      this.addScore(100, blk.x + blk.w / 2, blk.y - 12);
    } else {
      blk.cards.forEach((card, idx) =>
        setTimeout(() => {
          card.standDip = -9;
        }, idx * 70)
      );
    }
    this.emitHud();
  }

  triggerGoalFlag(): void {
    if (this.game.flagCleared) return;
    this.transform = null;
    this.game.flagCleared = true;
    this.game.mode = 'VICTORY';
    this.game.victoryPhase = 'slide';
    this.game.victoryTimer = 0;
    this.game.fireworkCount = 0;
    this.game.fireworkTimer = 0.25;
    this.clearInputs();

    if (this.player.carriedShell) {
      this.player.carriedShell.alive = false;
      this.player.carriedShell.squished = 0;
      this.player.carriedShell = null;
      this.emitActionUi();
    }
    for (const en of this.enemies) {
      if (en.alive) {
        en.alive = false;
        en.squished = 0.45;
        this.spawnParticles(en.x + en.w / 2, en.y + en.h / 2, '#FFD700', 10, 180);
      }
    }

    this.player.vx = 0;
    this.player.vy = 0;
    this.player.poundState = null;
    this.player.x = GOAL_FLAG_X - this.player.w + 8;
    this.player.y = Math.max(118, Math.min(385 - 38 - this.player.h, this.player.y));
    this.player.facing = 1;

    playGoalBgm();
    this.spawnParticles(GOAL_FLAG_X, 160, '#D95400', 22, 240);
    this.spawnParticles(GOAL_FLAG_X, 160, '#FFD700', 22, 240);
    this.addScore(5000, GOAL_FLAG_X, 120);
  }

  resumeExploreFromCastle(): void {
    stopGoalBgm();
    playMainBgm(true);
    this.player.hiddenInCastle = false;
    this.player.x = GOAL_FLAG_X - 75;
    this.player.y = 385 - this.player.h;
    this.player.vx = 0;
    this.player.vy = 0;
    this.game.mode = 'PLAYING';
    this.emitToast('스테이지를 다시 둘러볼 수 있습니다.');
  }

  jumpToBlock(targetId: string): void {
    this.transform = null;
    this.player.poundState = null;
    this.player.trails = [];
    this.player.pMeter = 0;
    this.player.pSpeed = false;
    this.player.skidding = false;
    this.player.hiddenInCastle = false;
    this.game.mode = 'PLAYING';

    if (targetId === 'closing') {
      this.player.x = GOAL_FLAG_X - 30;
      this.player.y = 385 - this.player.h - 120;
      this.player.vx = 0;
      this.player.vy = 0;
      this.triggerGoalFlag();
      return;
    }
    playMainBgm(false);
    const blk = this.qBlocks.find((b) => b.id === targetId);
    if (!blk) return;
    this.player.x = blk.x + blk.w / 2 - this.player.w / 2;
    this.player.y = blk.respawnY;
    this.player.vx = 0;
    this.player.vy = -560;
    this.player.onGround = false;
    this.triggerQuestionBlock(blk, false);
  }

  handleCanvasTap(clientX: number, clientY: number): void {
    if (this.game.mode !== 'PLAYING' || !this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    const wx = this.camera.x + (clientX - rect.left - rect.width / 2) / (this.game.scale * this.camera.zoom);
    const wy = this.camera.y + (clientY - rect.top - rect.height / 2) / (this.game.scale * this.camera.zoom);
    for (const blk of this.qBlocks) {
      if (wx >= blk.x - 22 && wx <= blk.x + blk.w + 22 && wy >= blk.y - 48 && wy <= blk.y + blk.h + 22) {
        this.triggerQuestionBlock(blk, false);
        return;
      }
    }
    if (wx >= GOAL_FLAG_X - 45 && wx <= GOAL_FLAG_X + 65 && wy >= 80 && wy <= 385) {
      this.triggerGoalFlag();
    }
  }

  private handleGroundPoundImpact(surface: Solid | { isCard: true; ref: PortfolioCard }): void {
    this.player.poundState = 'land';
    this.player.poundTimer = 0.13;
    this.player.vx = 0;
    this.player.vy = 0;
    this.camera.shake = 6;
    playSfx('poundLand');
    this.spawnShockwave(this.player.x + this.player.w / 2, this.player.y + this.player.h, '#D95400');
    this.spawnParticles(this.player.x + this.player.w / 2, this.player.y + this.player.h, '#F5F4F0', 10, 170);

    if ('isCard' in surface && surface.isCard) {
      surface.ref.standDip = 10;
    } else if ('isQBlock' in surface && surface.isQBlock && surface.ref) {
      this.triggerQuestionBlock(surface.ref, true);
    }
  }

  damagePlayer(sourceX: number): void {
    const pushDir = this.player.x + this.player.w / 2 < sourceX ? -1 : 1;
    this.player.vx = pushDir * 240;
    this.player.vy = -310;
    this.player.onGround = false;
    this.player.invulnTimer = 1.4;
    this.player.pMeter = 0;
    this.player.pSpeed = false;
    this.camera.shake = 4;
    if (this.player.power === 'fire') {
      this.startTransform(
        Array.from({ length: 10 }, (_, idx) => ({ size: 'big' as const, fire: idx % 2 === 0 && idx < 9 })),
        'big'
      );
      playSfx('shrink');
    } else if (this.player.power === 'big') {
      this.startTransform(
        SHRINK_SIZES.map((size) => ({ size, fire: false })),
        'small'
      );
      playSfx('shrink');
    } else {
      playSfx('hurt');
    }
  }

  syncWorldPopupDOM(): void {
    const { cssW, cssH } = this.game;
    const totalScale = this.game.scale * this.camera.zoom;

    for (const blk of this.qBlocks) {
      const originX = blk.x + blk.w / 2;
      const originY = blk.y;
      for (const card of blk.cards) {
        const el = this.cardEls.get(card.id);
        if (!el) continue;
        if (card.spawnState === 'idle' || card.spawnState === 'queued') {
          el.style.display = 'none';
          continue;
        }
        el.style.display = 'flex';
        const t = card.spawnProgress;
        const ease = t >= 1 ? 1 : easeOutBack(t);
        const popScale = t >= 1 ? 1 : 0.28 + 0.72 * ease;
        const curWx = originX + (card.x - originX) * Math.min(1.03, ease);
        const curWy = originY + (card.y - originY) * Math.min(1.03, ease) + card.standDip;
        const sx = cssW / 2 + (curWx - (this.camera.x + this.camera.shakeX)) * totalScale;
        const sy = cssH / 2 + (curWy - (this.camera.y + this.camera.shakeY)) * totalScale;

        if (sx + card.w * totalScale < -120 || sx > cssW + 120) {
          el.style.visibility = 'hidden';
        } else {
          el.style.visibility = 'visible';
          el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(${(totalScale * popScale).toFixed(4)})`;
          el.style.opacity = String(Math.min(1, t * 2.4));
          el.classList.toggle('standing', Boolean(card.playerStanding));
        }
      }
    }

    if (this.goalCard.opened) {
      const el = this.cardEls.get(this.goalCard.id);
      if (el) {
        el.style.display = 'flex';
        const t = this.goalCard.spawnProgress;
        const ease = t >= 1 ? 1 : easeOutBack(t);
        const popScale = t >= 1 ? 1 : 0.3 + 0.7 * ease;
        const curWx = GOAL_FLAG_X + (this.goalCard.x - GOAL_FLAG_X) * Math.min(1.03, ease);
        const curWy = 240 + (this.goalCard.y - 240) * Math.min(1.03, ease);
        const sx = cssW / 2 + (curWx - (this.camera.x + this.camera.shakeX)) * totalScale;
        const sy = cssH / 2 + (curWy - (this.camera.y + this.camera.shakeY)) * totalScale;
        el.style.visibility = 'visible';
        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(${(totalScale * popScale).toFixed(4)})`;
        el.style.opacity = String(Math.min(1, t * 2.4));
      }
    }
  }

  update(dt: number): void {
    if (this.transform) {
      this.transform.timer += dt;
      if (this.transform.timer >= this.transform.frames.length * this.transform.step) {
        this.setPlayerPower(this.transform.target);
        this.transform = null;
      }
      this.syncWorldPopupDOM();
      return;
    }

    const {
      game,
      camera,
      player,
      keys,
      qBlocks,
      goalCard,
      groundSegments,
      platforms,
      enemies,
      piranhas,
      items,
      fireballs,
      particles,
      shockwaves,
      tumbleSprites,
      floatingPopups,
      coins,
    } = this;

    game.time += dt;
    if (player.invulnTimer > 0) player.invulnTimer = Math.max(0, player.invulnTimer - dt);
    if (player.fireCooldown > 0) player.fireCooldown = Math.max(0, player.fireCooldown - dt);
    if (player.starTimer > 0) {
      player.starTimer = Math.max(0, player.starTimer - dt);
      if (Math.random() < 0.45 && !player.hiddenInCastle) {
        const cols = ['#FF3B30', '#FFD700', '#34C759', '#007AFF', '#AF52DE'];
        this.spawnParticles(
          player.x + Math.random() * player.w,
          player.y + Math.random() * player.h,
          cols[Math.floor(Math.random() * cols.length)],
          1,
          70
        );
      }
    }

    if (camera.shake > 0) {
      camera.shake = Math.max(0, camera.shake - dt * 28);
      camera.shakeX = (Math.random() - 0.5) * camera.shake * 2;
      camera.shakeY = (Math.random() - 0.5) * camera.shake * 2;
    } else {
      camera.shakeX = 0;
      camera.shakeY = 0;
    }

    if (game.flagCleared && game.flagY < 312) game.flagY = Math.min(312, game.flagY + 230 * dt);

    for (const blk of qBlocks) {
      if (blk.bumpY !== 0 || blk.bumpVy !== 0) {
        const downBump = blk.bumpY > 0 || (blk.bumpY === 0 && blk.bumpVy > 0);
        blk.bumpY += blk.bumpVy * dt;
        if (downBump) {
          blk.bumpVy -= 1500 * dt;
          if (blk.bumpVy < 0 && blk.bumpY <= 0) {
            blk.bumpY = 0;
            blk.bumpVy = 0;
          }
        } else {
          blk.bumpVy += 1500 * dt;
          if (blk.bumpVy > 0 && blk.bumpY >= 0) {
            blk.bumpY = 0;
            blk.bumpVy = 0;
          }
        }
      }
      for (let i = 0; i < blk.cards.length; i++) {
        const card = blk.cards[i];
        card.playerStanding = false;
        if (card.standDip !== 0) {
          card.standDip += (0 - card.standDip) * Math.min(1, dt * 14);
          if (Math.abs(card.standDip) < 0.2) card.standDip = 0;
        }
        if (card.spawnState === 'queued') {
          card.spawnDelay -= dt;
          if (card.spawnDelay <= 0) {
            card.spawnState = 'spawning';
            card.spawnProgress = 0.02;
            this.events.onCardSpawned?.(card.id);
            playSfx('cascade', i);
            this.spawnParticles(card.x + card.w / 2, card.y + 12, '#FFD700', 8, 150);
            this.emitHud();
          }
        } else if (card.spawnState === 'spawning') {
          card.spawnProgress = Math.min(1, card.spawnProgress + dt * 3.1);
          if (card.spawnProgress >= 1) {
            card.spawnState = 'ready';
          }
        }
      }
    }
    if (goalCard.opened && goalCard.spawnProgress < 1) {
      goalCard.spawnProgress = Math.min(1, goalCard.spawnProgress + dt * 2.8);
    }

    const solids: Solid[] = [
      ...groundSegments,
      ...platforms,
      ...qBlocks.map((b) => ({ x: b.x, y: b.y, w: b.w, h: b.h, isQBlock: true, ref: b, key: 'q_' + b.id })),
    ];

    // Piranha Plants
    for (const pr of piranhas) {
      if (!pr.alive) continue;
      if (pr.phase === 'hidden') {
        const playerNear = Math.abs(player.x + player.w / 2 - (pr.x + pr.w / 2)) < 58;
        if (!playerNear) {
          pr.timer -= dt;
          if (pr.timer <= 0) {
            pr.phase = 'rising';
            pr.timer = 0.7;
          }
        }
      } else if (pr.phase === 'rising') {
        pr.offset = Math.min(pr.h, pr.offset + (pr.h / 0.7) * dt);
        pr.timer -= dt;
        if (pr.timer <= 0) {
          pr.offset = pr.h;
          pr.phase = 'open';
          pr.timer = 1.2;
        }
      } else if (pr.phase === 'open') {
        pr.timer -= dt;
        if (pr.timer <= 0) {
          pr.phase = 'lowering';
          pr.timer = 0.7;
        }
      } else if (pr.phase === 'lowering') {
        pr.offset = Math.max(0, pr.offset - (pr.h / 0.7) * dt);
        pr.timer -= dt;
        if (pr.timer <= 0) {
          pr.offset = 0;
          pr.phase = 'hidden';
          pr.timer = 1.6;
        }
      }

      if (game.mode === 'PLAYING' && pr.offset > 8) {
        const pyTop = pr.baseY - pr.offset + 4;
        if (rectOverlap(player.x + 3, player.y + 3, player.w - 6, player.h - 4, pr.x + 3, pyTop, pr.w - 6, pr.offset - 4)) {
          if (player.starTimer > 0) {
            pr.alive = false;
            const dir = pr.x + pr.w / 2 >= player.x + player.w / 2 ? 1 : -1;
            this.spawnEnemyKnockout('piranha_0', pr.x, pyTop, pr.w, pr.h, dir, false);
            this.spawnParticles(pr.x + pr.w / 2, pyTop + 12, '#E82018', 12, 190);
            this.addScore(200, pr.x + pr.w / 2, pyTop);
            playSfx('smash');
          } else if (player.invulnTimer <= 0) {
            this.damagePlayer(pr.x + pr.w / 2);
          }
        }
      }
    }

    // Enemies & Shells
    for (const en of enemies) {
      if (!en.alive) {
        if (en.squished > 0) en.squished = Math.max(0, en.squished - dt);
        continue;
      }
      if (en.kickGrace > 0) en.kickGrace = Math.max(0, en.kickGrace - dt);

      if (en.state === 'carried') {
        en.facing = player.facing;
        en.x = player.facing > 0 ? player.x + player.w - 6 : player.x - en.w + 6;
        en.y = player.y + player.h - en.h - 4;
        continue;
      }
      if (en.state === 'walk') {
        en.x += en.vx * dt;
        if (en.x <= en.minX) {
          en.x = en.minX;
          en.vx = Math.abs(en.vx);
          en.facing = 1;
        } else if (en.x + en.w >= en.maxX) {
          en.x = en.maxX - en.w;
          en.vx = -Math.abs(en.vx);
          en.facing = -1;
        }
      } else {
        if (en.state === 'shell_slide') {
          en.x += en.vx * dt;
          for (const s of solids) {
            if (s.oneWay) continue;
            if (rectOverlap(en.x, en.y + 3, en.w, en.h - 6, s.x, s.y, s.w, s.h)) {
              if (en.vx > 0) en.x = s.x - en.w;
              else if (en.vx < 0) en.x = s.x + s.w;
              en.vx = -en.vx;
              en.facing = Math.sign(en.vx) || 1;
              if (s.isQBlock && s.ref) this.triggerQuestionBlock(s.ref, false);
              else playSfx('thud');
              this.spawnParticles(en.x + en.w / 2, en.y + en.h / 2, '#FFFFFF', 6, 140);
              break;
            }
          }
        }
        const prevB = en.y + en.h;
        en.vy = Math.min(920, en.vy + 1650 * dt);
        en.y += en.vy * dt;
        for (const s of solids) {
          if (rectOverlap(en.x, en.y, en.w, en.h, s.x, s.y, s.w, s.h) && en.vy >= 0 && prevB <= s.y + 24) {
            en.y = s.y - en.h;
            en.vy = 0;
          }
        }
        for (const blk of qBlocks) {
          for (const card of blk.cards) {
            if (card.spawnState === 'idle' || card.spawnState === 'queued' || card.spawnProgress < 0.5) continue;
            if (en.x + en.w > card.x + 4 && en.x < card.x + card.w - 4 && en.vy >= 0 && prevB <= card.y + 24 && en.y + en.h >= card.y) {
              en.y = card.y - en.h;
              en.vy = 0;
            }
          }
        }
        if (en.state === 'shell_slide') {
          const slideDir = Math.sign(en.vx) || 1;
          for (const other of enemies) {
            if (other === en || !other.alive || other.state === 'carried') continue;
            if (rectOverlap(en.x, en.y, en.w, en.h, other.x, other.y, other.w, other.h)) {
              const koSprite =
                other.type === 'goomba' ? 'goomba_0' : other.state === 'walk' ? 'koopa_0' : 'koopa_shell';
              other.alive = false;
              other.squished = 0;
              this.spawnEnemyKnockout(koSprite, other.x, other.y, other.w, other.h, slideDir, other.facing < 0);
              en.combo = (en.combo || 0) + 1;
              const pts = 200 * en.combo;
              game.coinsCollected += 1;
              this.addScore(pts, other.x + other.w / 2, other.y - 8);
              playSfx('smash');
              this.spawnParticles(other.x + other.w / 2, other.y + other.h / 2, '#FFD700', 10, 200);
            }
          }
          for (const pr of piranhas) {
            if (!pr.alive || pr.offset <= 8) continue;
            const pyTop = pr.baseY - pr.offset;
            if (rectOverlap(en.x, en.y, en.w, en.h, pr.x, pyTop, pr.w, pr.offset)) {
              pr.alive = false;
              this.spawnEnemyKnockout('piranha_0', pr.x, pyTop, pr.w, pr.h, slideDir, false);
              this.addScore(200, pr.x + pr.w / 2, pyTop);
              playSfx('smash');
              this.spawnParticles(pr.x + pr.w / 2, pyTop + 12, '#E82018', 10, 180);
            }
          }
        }
        if (en.y > VH + 140 || en.x < -80 || en.x > WORLD_WIDTH + 80) {
          en.alive = false;
          en.squished = 0;
        }
      }
    }

    // Items
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      if (it.collected) {
        items.splice(i, 1);
        continue;
      }
      if (it.state === 'emerging') {
        if (it.emergeDir === 'down') {
          it.y += 95 * dt;
          if (it.y >= it.targetY) {
            it.y = it.targetY;
            it.state = 'active';
            if (it.type === 'star') it.vy = 140;
          }
        } else {
          it.y -= 95 * dt;
          if (it.y <= it.targetY) {
            it.y = it.targetY;
            it.state = 'active';
            if (it.type === 'star') it.vy = -380;
          }
        }
      } else if (it.type !== 'flower') {
        it.x += it.vx * dt;
        for (const s of solids) {
          if (s.oneWay) continue;
          if (rectOverlap(it.x, it.y + 2, it.w, it.h - 4, s.x, s.y, s.w, s.h)) {
            it.x = it.vx > 0 ? s.x - it.w : s.x + s.w;
            it.vx = -it.vx;
            break;
          }
        }
        const prevB = it.y + it.h;
        it.vy = Math.min(820, it.vy + 1450 * dt);
        it.y += it.vy * dt;
        for (const s of solids) {
          if (rectOverlap(it.x, it.y, it.w, it.h, s.x, s.y, s.w, s.h) && it.vy >= 0 && prevB <= s.y + 24) {
            it.y = s.y - it.h;
            it.vy = it.type === 'star' ? -430 : 0;
          }
        }
        for (const blk of qBlocks) {
          for (const card of blk.cards) {
            if (card.spawnState === 'idle' || card.spawnState === 'queued' || card.spawnProgress < 0.5) continue;
            if (it.x + it.w > card.x + 4 && it.x < card.x + card.w - 4 && it.vy >= 0 && prevB <= card.y + 24 && it.y + it.h >= card.y) {
              it.y = card.y - it.h;
              it.vy = it.type === 'star' ? -430 : 0;
            }
          }
        }
        if (it.y > VH + 120) {
          items.splice(i, 1);
          continue;
        }
      } else if (it.emergeDir === 'down') {
        const prevB = it.y + it.h;
        it.vy = Math.min(820, it.vy + 1450 * dt);
        it.y += it.vy * dt;
        for (const s of solids) {
          if (rectOverlap(it.x, it.y, it.w, it.h, s.x, s.y, s.w, s.h) && it.vy >= 0 && prevB <= s.y + 24) {
            it.y = s.y - it.h;
            it.vy = 0;
          }
        }
        for (const blk of qBlocks) {
          for (const card of blk.cards) {
            if (card.spawnState === 'idle' || card.spawnState === 'queued' || card.spawnProgress < 0.5) continue;
            if (it.x + it.w > card.x + 4 && it.x < card.x + card.w - 4 && it.vy >= 0 && prevB <= card.y + 24 && it.y + it.h >= card.y) {
              it.y = card.y - it.h;
              it.vy = 0;
            }
          }
        }
        if (it.y > VH + 120) {
          items.splice(i, 1);
          continue;
        }
      }
      if (game.mode === 'PLAYING' && rectOverlap(player.x, player.y, player.w, player.h, it.x, it.y, it.w, it.h)) {
        it.collected = true;
        playSfx('powerup');
        if (it.type === 'mushroom') {
          if (player.power === 'small') {
            this.startTransform(
              GROW_SIZES.map((size) => ({ size, fire: false })),
              'big'
            );
          }
          this.addScore(1000, player.x + player.w / 2, player.y - 10);
          this.spawnParticles(it.x + it.w / 2, it.y + it.h / 2, '#E82018', 12, 160);
        } else if (it.type === 'flower') {
          if (player.power === 'small') {
            this.startTransform(
              GROW_SIZES.map((size) => ({ size, fire: size === 'big' })),
              'fire'
            );
          } else if (player.power === 'big') {
            this.startTransform(
              Array.from({ length: 10 }, (_, idx) => ({ size: 'big' as const, fire: idx % 2 === 0 || idx === 9 })),
              'fire'
            );
          }
          this.addScore(1000, player.x + player.w / 2, player.y - 10);
          this.spawnParticles(it.x + it.w / 2, it.y + it.h / 2, '#FF6B00', 12, 180);
        } else if (it.type === 'star') {
          player.starTimer = 10.0;
          this.addScore(1000, player.x + player.w / 2, player.y - 10);
          this.spawnParticles(it.x + it.w / 2, it.y + it.h / 2, '#FFD700', 14, 200);
        }
      }
    }

    // Fireballs
    for (let i = fireballs.length - 1; i >= 0; i--) {
      const fb = fireballs[i];
      fb.life -= dt;
      if (fb.life <= 0 || fb.y > VH + 80) {
        fireballs.splice(i, 1);
        continue;
      }
      fb.x += fb.vx * dt;
      if (solids.some((s) => !s.oneWay && rectOverlap(fb.x, fb.y + 2, fb.w, fb.h - 4, s.x, s.y, s.w, s.h))) {
        this.spawnParticles(fb.x + 8, fb.y + 8, '#FF6B00', 7, 130);
        fireballs.splice(i, 1);
        continue;
      }
      const prevB = fb.y + fb.h;
      fb.vy = Math.min(760, fb.vy + 1500 * dt);
      fb.y += fb.vy * dt;
      for (const s of solids) {
        if (rectOverlap(fb.x, fb.y, fb.w, fb.h, s.x, s.y, s.w, s.h) && fb.vy >= 0 && prevB <= s.y + 20) {
          fb.y = s.y - fb.h;
          fb.vy = -310;
        }
      }
      for (const blk of qBlocks) {
        for (const card of blk.cards) {
          if (card.spawnState === 'idle' || card.spawnState === 'queued' || card.spawnProgress < 0.5) continue;
          if (fb.x + fb.w > card.x && fb.x < card.x + card.w && fb.vy >= 0 && prevB <= card.y + 20 && fb.y + fb.h >= card.y) {
            fb.y = card.y - fb.h;
            fb.vy = -310;
          }
        }
      }
      let hit = false;
      const fbDir = Math.sign(fb.vx) || 1;
      for (const en of enemies) {
        if (!en.alive || en.state === 'carried') continue;
        if (rectOverlap(fb.x, fb.y, fb.w, fb.h, en.x, en.y, en.w, en.h)) {
          const koSprite =
            en.type === 'goomba' ? 'goomba_0' : en.state === 'walk' ? 'koopa_0' : 'koopa_shell';
          en.alive = false;
          en.squished = 0;
          this.spawnEnemyKnockout(koSprite, en.x, en.y, en.w, en.h, fbDir, en.facing < 0);
          this.addScore(100, en.x + en.w / 2, en.y - 8);
          playSfx('smash');
          this.spawnParticles(en.x + en.w / 2, en.y + en.h / 2, '#FF6B00', 10, 180);
          fireballs.splice(i, 1);
          hit = true;
          break;
        }
      }
      if (hit) continue;
      for (const pr of piranhas) {
        if (!pr.alive || pr.offset <= 8) continue;
        const pyTop = pr.baseY - pr.offset;
        if (rectOverlap(fb.x, fb.y, fb.w, fb.h, pr.x, pyTop, pr.w, pr.offset)) {
          pr.alive = false;
          this.spawnEnemyKnockout('piranha_0', pr.x, pyTop, pr.w, pr.h, fbDir, false);
          this.addScore(200, pr.x + pr.w / 2, pyTop);
          playSfx('smash');
          this.spawnParticles(pr.x + pr.w / 2, pyTop + 12, '#FF6B00', 10, 180);
          fireballs.splice(i, 1);
          break;
        }
      }
    }

    // VFX decay
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vy += 650 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.life -= dt;
      sw.rx = sw.maxRx * (1 - Math.max(0, sw.life / sw.maxLife));
      if (sw.life <= 0) shockwaves.splice(i, 1);
    }
    for (let i = floatingPopups.length - 1; i >= 0; i--) {
      const fp = floatingPopups[i];
      fp.y += fp.vy * dt;
      fp.life -= dt;
      if (fp.life <= 0) floatingPopups.splice(i, 1);
    }
    for (let i = player.trails.length - 1; i >= 0; i--) {
      player.trails[i].life -= dt;
      if (player.trails[i].life <= 0) player.trails.splice(i, 1);
    }
    for (let i = tumbleSprites.length - 1; i >= 0; i--) {
      const ts = tumbleSprites[i];
      ts.age += dt;
      ts.vy += ts.gravity * dt;
      ts.x += ts.vx * dt;
      ts.y += ts.vy * dt;
      ts.angle += ts.angularVel * dt;
      if (ts.y > VH + 180) tumbleSprites.splice(i, 1);
    }

    player.standingCard = null;

    // Victory Cutscene
    if (game.mode === 'VICTORY') {
      if (game.victoryPhase === 'slide') {
        const targetY = 385 - 38 - player.h;
        player.y = Math.min(targetY, player.y + 230 * dt);
        if (player.y >= targetY && game.flagY >= 312) {
          player.x = GOAL_FLAG_X + 16;
          player.y = 385 - player.h;
          player.onGround = true;
          game.victoryPhase = 'pause';
          game.victoryTimer = 0.72;
        }
      } else if (game.victoryPhase === 'pause') {
        game.victoryTimer -= dt;
        if (game.victoryTimer <= 0) game.victoryPhase = 'walk';
      } else if (game.victoryPhase === 'walk') {
        player.facing = 1;
        player.vx = 145;
        player.x += player.vx * dt;
        player.walkFrame += 145 * dt * 0.048;
        if (player.x + player.w / 2 >= CASTLE_DOOR_X) {
          player.vx = 0;
          player.hiddenInCastle = true;
          game.victoryPhase = 'entered';
          goalCard.opened = true;
          goalCard.spawnState = 'spawning';
          goalCard.spawnProgress = 0.05;
          this.events.onCardSpawned?.(goalCard.id);
          this.events.onVictoryEntered?.();
          this.emitToast('스테이지 클리어!');
        }
      } else if (game.victoryPhase === 'entered' && game.fireworkCount < 5) {
        game.fireworkTimer -= dt;
        if (game.fireworkTimer <= 0) {
          game.fireworkCount++;
          game.fireworkTimer = 0.42;
          const cols = ['#E82018', '#FFD700', '#28B838', '#1D5BD6', '#D95400'];
          this.spawnParticles(
            CASTLE_X + 20 + Math.random() * 140,
            110 + Math.random() * 70,
            cols[game.fireworkCount % cols.length],
            22,
            230
          );
          playSfx('firework');
        }
      }
    }

    // Active Player Physics (SMB3 + Double Jump & Ground Pound)
    if (game.mode === 'PLAYING') {
      if (player.jumpBuffer > 0) player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);

      if (player.poundState === 'flip') {
        player.poundTimer -= dt;
        player.poundSpin += dt * Math.PI * 12;
        player.vx = 0;
        player.vy = 0;
        if (player.poundTimer <= 0) {
          player.poundState = 'slam';
          player.vy = 940;
          player.poundSpin = 0;
        }
      } else if (player.poundState === 'land') {
        player.poundTimer -= dt;
        player.vx = 0;
        player.vy = 0;
        if (player.jumpBuffer > 0) {
          player.poundState = null;
          player.vy = -740;
          player.onGround = false;
          player.airJumpsLeft = 1;
          player.jumpBuffer = 0;
          playSfx('jump');
          this.spawnParticles(player.x + player.w / 2, player.y + player.h, '#FFD700', 8, 150);
        } else if (player.poundTimer <= 0) {
          player.poundState = null;
        }
      } else {
        // Crouch handling for Big/Fire Mario
        const wantCrouch =
          player.onGround && keys.down && !player.carriedShell && player.power !== 'small' && !player.poundState;
        if (wantCrouch && !player.crouching) {
          const bottom = player.y + player.h;
          player.crouching = true;
          player.h = 34;
          player.y = bottom - 34;
        } else if (!wantCrouch && player.crouching) {
          const bottom = player.y + player.h;
          player.crouching = false;
          player.h = 54;
          player.y = bottom - 54;
        }

        if (player.poundState === 'slam') {
          player.vx = 0;
          player.vy = 940;
          player.trails.push({ x: player.x, y: player.y, facing: player.facing, life: 0.14 });
        } else {
          const starBoost = player.starTimer > 0 ? 1.2 : 1.0;
          const inputDir = keys.left !== keys.right && !player.crouching ? (keys.left ? -1 : 1) : 0;
          const wasSkidding = player.skidding;
          player.skidding =
            player.onGround &&
            inputDir !== 0 &&
            Math.sign(player.vx) === -inputDir &&
            Math.abs(player.vx) > 90;

          if (!this.joystickControlling && inputDir !== 0 && !player.skidding && !player.crouching) {
            if (inputDir === this.holdDir) {
              this.holdMoveTimer += dt;
            } else {
              this.holdDir = inputDir;
              this.holdMoveTimer = 0;
            }
          } else {
            this.holdDir = inputDir;
            this.holdMoveTimer = 0;
          }
          const isSprinting =
            keys.run || (this.joystickControlling ? this.joySprint : this.holdMoveTimer >= 0.35);

          if (player.skidding) {
            const brake = 1900 * dt;
            if (Math.abs(player.vx) <= brake) player.vx = 0;
            else player.vx -= Math.sign(player.vx) * brake;
            player.facing = inputDir;
            if (!wasSkidding) playSfx('skid');
            player.dustTimer -= dt;
            if (player.dustTimer <= 0) {
              player.dustTimer = 0.06;
              this.spawnParticles(player.x + player.w / 2, player.y + player.h - 2, '#FFFFFF', 2, 70);
            }
          } else if (inputDir !== 0) {
            const accel = (player.onGround ? (isSprinting ? 1300 : 980) : 780) * starBoost;
            const targetMax = (player.pSpeed ? 550 : isSprinting ? 440 : 270) * starBoost;
            player.facing = inputDir;
            if (Math.sign(player.vx) === inputDir && Math.abs(player.vx) > targetMax) {
              player.vx = inputDir * Math.max(targetMax, Math.abs(player.vx) - 500 * dt);
            } else {
              player.vx += inputDir * accel * dt;
              if (Math.sign(player.vx) === inputDir && Math.abs(player.vx) > targetMax) {
                player.vx = inputDir * targetMax;
              }
            }
          } else {
            const fric = (player.onGround ? (player.crouching ? 520 : 700) : 140) * dt;
            if (Math.abs(player.vx) <= fric) player.vx = 0;
            else player.vx -= Math.sign(player.vx) * fric;
          }

          // SMB3 P-Meter
          if (player.onGround && isSprinting && Math.abs(player.vx) > 360 && !player.skidding && !player.crouching) {
            player.pMeter = Math.min(1, player.pMeter + 0.85 * dt);
          } else if (player.onGround || !isSprinting || Math.abs(player.vx) < 310) {
            player.pMeter = Math.max(0, player.pMeter - 0.55 * dt);
          }
          player.pSpeed = player.pMeter >= 0.99;

          const curBucket = Math.min(6, Math.floor(player.pMeter * 6 + 0.001));
          if (curBucket !== this.lastPMeterBucket || player.pSpeed !== this.lastPSpeed) {
            this.emitHud();
          }

          if (player.onGround) {
            player.coyoteTimer = 0.08;
            player.airJumpsLeft = 1;
          } else {
            player.coyoteTimer = Math.max(0, player.coyoteTimer - dt);
          }

          // SMB3 Speed-Scaled Variable Jump + Double Jump
          if (player.jumpBuffer > 0) {
            if (player.coyoteTimer > 0) {
              const speedRatio = Math.min(1, Math.abs(player.vx) / 540);
              player.vy = -(615 + speedRatio * 95);
              player.onGround = false;
              player.coyoteTimer = 0;
              player.jumpBuffer = 0;
              playSfx('jump');
            } else if (player.airJumpsLeft > 0) {
              player.airJumpsLeft--;
              player.vy = -610;
              player.jumpBuffer = 0;
              playSfx('doublejump');
              this.spawnShockwave(player.x + player.w / 2, player.y + player.h, '#FFFFFF');
              this.spawnParticles(player.x + player.w / 2, player.y + player.h, '#FFF5A8', 7, 130);
            }
          }

          const grav = player.vy < 0 && keys.jump ? 1150 : 2150;
          player.vy = Math.min(780, player.vy + grav * dt);
        }

        // Horizontal Move & Solid Collision (ignore oneWay platforms)
        player.x = Math.max(24, Math.min(WORLD_WIDTH - 64, player.x + player.vx * dt));
        for (const s of solids) {
          if (s.oneWay) continue;
          if (rectOverlap(player.x, player.y, player.w, player.h, s.x, s.y, s.w, s.h)) {
            if (s.isQBlock && s.ref && player.vy < 0 && player.y >= s.y + s.h - 14) {
              player.y = s.y + s.h;
              player.vy = 0;
              this.triggerQuestionBlock(s.ref, false);
              continue;
            }
            if (player.vx > 0) player.x = s.x - player.w;
            else if (player.vx < 0) player.x = s.x + s.w;
            player.vx = 0;
          }
        }

        // Vertical Move & Collision
        const prevBottom = player.y + player.h;
        const prevTop = player.y;
        const preVy = player.vy;
        const wasSlam = player.poundState === 'slam';
        player.y += player.vy * dt;
        player.onGround = false;

        const playerCx = player.x + player.w / 2;
        if (preVy >= 0) {
          const landHits = solids.filter(
            (s) =>
              rectOverlap(player.x, player.y, player.w, player.h, s.x, s.y, s.w, s.h) &&
              prevBottom <= s.y + (s.oneWay ? 18 : 24)
          );
          if (landHits.length > 0) {
            const landY = Math.min(...landHits.map((s) => s.y));
            player.y = landY - player.h;
            player.vy = 0;
            player.onGround = true;
            const safeSolid = landHits.find(
              (s) =>
                (s.kind === 'ground' || s.kind === 'cliff') &&
                player.x > s.x + 12 &&
                player.x + player.w < s.x + s.w - 12
            );
            if (safeSolid) {
              player.lastSafeX = player.x;
              player.lastSafeY = safeSolid.y - player.h;
            }
            if (wasSlam) {
              const qHits = landHits.filter((s) => s.isQBlock && s.ref);
              let poundTarget: Solid | undefined;
              if (qHits.length > 0) {
                poundTarget = qHits.reduce((best, cur) =>
                  Math.abs(playerCx - (cur.x + cur.w / 2)) < Math.abs(playerCx - (best.x + best.w / 2)) ? cur : best
                );
              } else {
                const nearBlk = qBlocks.find(
                  (blk) =>
                    Math.abs(blk.y - landY) <= 8 &&
                    player.x + player.w > blk.x - 16 &&
                    player.x < blk.x + blk.w + 16
                );
                if (nearBlk) {
                  poundTarget = { x: nearBlk.x, y: nearBlk.y, w: nearBlk.w, h: nearBlk.h, isQBlock: true, ref: nearBlk };
                }
              }
              this.handleGroundPoundImpact(poundTarget ?? landHits[0]);
            }
          } else if (wasSlam) {
            const edgeBlk = qBlocks.find(
              (blk) =>
                prevBottom <= blk.y + 24 &&
                player.y + player.h >= blk.y &&
                player.x + player.w > blk.x - 12 &&
                player.x < blk.x + blk.w + 12
            );
            if (edgeBlk) {
              player.y = edgeBlk.y - player.h;
              player.vy = 0;
              player.onGround = true;
              this.handleGroundPoundImpact({
                x: edgeBlk.x,
                y: edgeBlk.y,
                w: edgeBlk.w,
                h: edgeBlk.h,
                isQBlock: true,
                ref: edgeBlk,
              });
            }
          }
        } else {
          const ceilingHits = solids.filter(
            (s) =>
              !s.oneWay &&
              rectOverlap(player.x, player.y, player.w, player.h, s.x, s.y, s.w, s.h) &&
              prevTop >= s.y + s.h - 26
          );
          if (ceilingHits.length > 0) {
            const ceilY = Math.max(...ceilingHits.map((s) => s.y + s.h));
            player.y = ceilY;
            player.vy = 0;
            const qHits = ceilingHits.filter((s) => s.isQBlock && s.ref);
            let hitBlk: QBlock | undefined;
            if (qHits.length > 0) {
              const bestQ = qHits.reduce((best, cur) =>
                Math.abs(playerCx - (cur.x + cur.w / 2)) < Math.abs(playerCx - (best.x + best.w / 2)) ? cur : best
              );
              hitBlk = bestQ.ref;
            } else {
              hitBlk = qBlocks.find(
                (blk) =>
                  Math.abs(blk.y + blk.h - ceilY) <= 8 &&
                  player.x + player.w > blk.x - 16 &&
                  player.x < blk.x + blk.w + 16
              );
            }
            if (hitBlk) {
              this.triggerQuestionBlock(hitBlk, false);
            } else {
              const brickHits = ceilingHits.filter((s) => s.kind === 'brick');
              if (brickHits.length > 0) {
                const bestBrick = brickHits.reduce((best, cur) =>
                  Math.abs(playerCx - (cur.x + cur.w / 2)) < Math.abs(playerCx - (best.x + best.w / 2)) ? cur : best
                );
                playSfx('brick');
                this.spawnParticles(bestBrick.x + bestBrick.w / 2, bestBrick.y + bestBrick.h, '#F8A038', 5, 110);
              }
            }
          } else {
            const grazeBlk = qBlocks.find(
              (blk) =>
                blk.bumpY === 0 &&
                blk.bumpVy === 0 &&
                prevTop >= blk.y + blk.h - 20 &&
                player.y <= blk.y + blk.h + 4 &&
                player.x + player.w > blk.x - 12 &&
                player.x < blk.x + blk.w + 12
            );
            if (grazeBlk) {
              this.triggerQuestionBlock(grazeBlk, false);
            }
          }
        }

        for (const blk of qBlocks) {
          for (const card of blk.cards) {
            if (card.spawnState === 'idle' || card.spawnState === 'queued' || card.spawnProgress < 0.45) continue;
            if (
              player.x + player.w > card.x + 6 &&
              player.x < card.x + card.w - 6 &&
              player.vy >= 0 &&
              prevBottom <= card.y + 26 &&
              player.y + player.h >= card.y
            ) {
              player.y = card.y - player.h;
              const wasSlamCard = player.poundState === 'slam';
              player.vy = 0;
              player.onGround = true;
              card.playerStanding = true;
              player.standingCard = card;
              if (!wasSlamCard && card.standDip < 4) card.standDip = 4.5;
              if (wasSlamCard) this.handleGroundPoundImpact({ isCard: true, ref: card });
            }
          }
        }

        // Grab idle Koopa shell within 1-block range while holding Run
        if (keys.run && !player.carriedShell && !player.poundState && player.starTimer <= 0) {
          this.tryPickupNearbyShell(false);
        }

        // Enemy Collisions (with SMB3 B-hold shell pickup & release-to-kick + Ground Pound)
        for (const en of enemies) {
          if (!en.alive || en.state === 'carried') continue;
          if (rectOverlap(player.x + 3, player.y + 3, player.w - 6, player.h - 3, en.x + 2, en.y + 4, en.w - 4, en.h - 4)) {
            const koSprite =
              en.type === 'goomba' ? 'goomba_0' : en.state === 'walk' ? 'koopa_0' : 'koopa_shell';
            const knockDir = en.x + en.w / 2 >= player.x + player.w / 2 ? 1 : -1;

            if (player.starTimer > 0) {
              en.alive = false;
              en.squished = 0;
              this.spawnEnemyKnockout(koSprite, en.x, en.y, en.w, en.h, knockDir, en.facing < 0);
              game.coinsCollected += 1;
              this.addScore(200, en.x + en.w / 2, en.y - 8);
              playSfx('smash');
              this.spawnParticles(en.x + en.w / 2, en.y + en.h / 2, '#FFD700', 12, 200);
              continue;
            }
            const isPound = player.poundState === 'slam';
            const stomping = isPound || (player.vy > 0 && prevBottom <= en.y + 24);
            const kickDir = player.x + player.w / 2 <= en.x + en.w / 2 ? 1 : -1;

            if (en.type === 'koopa' && en.state === 'shell_idle') {
              if (keys.run && !player.carriedShell && !stomping) {
                en.state = 'carried';
                en.vx = 0;
                en.vy = 0;
                player.carriedShell = en;
                playSfx('pickup');
                this.emitActionUi();
              } else {
                en.state = 'shell_slide';
                en.vx = kickDir * 560;
                en.facing = kickDir;
                en.kickGrace = 0.25;
                en.combo = 0;
                playSfx('smash');
                this.spawnParticles(en.x + en.w / 2, en.y + en.h / 2, '#82F270', 8, 170);
                if (!isPound && stomping) {
                  player.vy = keys.jump ? -540 : -360;
                  player.onGround = false;
                  player.airJumpsLeft = 1;
                }
              }
            } else if (en.type === 'koopa' && en.state === 'shell_slide') {
              if (en.kickGrace > 0) continue;
              if (stomping) {
                en.state = 'shell_idle';
                en.vx = 0;
                en.kickGrace = 0.2;
                playSfx('stomp');
                if (!isPound) {
                  player.vy = keys.jump ? -560 : -390;
                  player.onGround = false;
                  player.airJumpsLeft = 1;
                }
              } else if (player.invulnTimer <= 0) {
                this.damagePlayer(en.x + en.w / 2);
              }
            } else if (stomping) {
              if (en.type === 'koopa' && !isPound) {
                const oldY = en.y;
                const oldH = en.h;
                this.spawnKoopaEject(en.x, oldY, en.w, oldH, knockDir);
                en.state = 'shell_idle';
                en.vx = 0;
                en.y += en.h - 34;
                en.h = 34;
                en.kickGrace = 0.18;
                this.addScore(100, en.x + en.w / 2, en.y - 8);
                playSfx('stomp');
                this.spawnParticles(en.x + en.w / 2, en.y + en.h / 2, '#82F270', 8, 160);
                player.vy = keys.jump ? -580 : -410;
                player.onGround = false;
                player.airJumpsLeft = 1;
              } else {
                en.alive = false;
                en.squished = isPound ? 0 : 0.55;
                if (isPound) {
                  this.spawnEnemyKnockout(koSprite, en.x, en.y, en.w, en.h, kickDir, en.facing < 0);
                }
                this.addScore(isPound ? 200 : 100, en.x + en.w / 2, en.y - 8);
                playSfx(isPound ? 'smash' : 'stomp');
                this.spawnParticles(en.x + en.w / 2, en.y + en.h / 2, '#FFD700', isPound ? 12 : 8, 180);
                if (!isPound) {
                  player.vy = keys.jump ? -580 : -410;
                  player.onGround = false;
                  player.airJumpsLeft = 1;
                } else {
                  camera.shake = 6;
                }
              }
            } else if (player.invulnTimer <= 0) {
              this.damagePlayer(en.x + en.w / 2);
            }
          }
        }
      }

      player.standStillTimer =
        player.standingCard && Math.abs(player.vx) < 12 && !keys.left && !keys.right && player.onGround && !player.poundState
          ? Math.min(1.5, player.standStillTimer + dt)
          : 0;

      if (player.y > VH + 95) {
        playSfx('brick');
        player.poundState = null;
        const unBlk = qBlocks.find(
          (b) => !b.opened && player.x > b.x - 160 && player.x < b.cards[b.cards.length - 1].x + 500
        );
        if (unBlk) {
          player.x = unBlk.respawnX;
          player.y = unBlk.respawnY - 12;
          this.emitToast(`먼저 [${unBlk.label}] 블럭을 열어 발판을 띄우세요.`);
        } else {
          player.x = player.lastSafeX;
          player.y = player.lastSafeY - 12;
        }
        player.vx = 0;
        player.vy = 0;
        player.pMeter = 0;
        player.pSpeed = false;
      }

      if (player.onGround && Math.abs(player.vx) > 14 && !player.crouching) {
        player.walkFrame += Math.abs(player.vx) * dt * 0.044 * (player.pSpeed ? 1.25 : 1);
      } else if (player.onGround) {
        player.walkFrame = 0;
      }

      if (player.pSpeed && player.onGround && Math.abs(player.vx) > 200) {
        player.dustTimer -= dt;
        if (player.dustTimer <= 0) {
          player.dustTimer = 0.07;
          const footX = player.facing > 0 ? player.x + 4 : player.x + player.w - 4;
          this.spawnParticles(footX, player.y + player.h - 2, '#FFFFFF', 2, 55);
        }
      } else if (!player.skidding) {
        player.dustTimer = 0;
      }

      for (const c of coins) {
        if (c.collected) continue;
        const dx = player.x + player.w / 2 - c.x;
        const dy = player.y + player.h / 2 - c.y;
        if (dx * dx + dy * dy < 32 * 32) {
          c.collected = true;
          game.coinsCollected++;
          game.score += 50;
          playSfx('coin');
          this.spawnParticles(c.x, c.y, '#FFD700', 7, 130);
          this.emitHud();
        }
      }

      if (!game.flagCleared && player.x + player.w >= GOAL_FLAG_X - 10) {
        this.triggerGoalFlag();
      }
    }

    // Camera Framing (SMB3 clean steady follow)
    const isNarrow = window.innerWidth < 1024;
    const isMobile = window.innerWidth < 640;
    if (game.mode === 'INTRO') {
      camera.targetZoom = isMobile ? 1.75 : isNarrow ? 1.85 : 2.2;
      camera.targetX = isNarrow ? player.x + 18 : player.x + 135;
      camera.targetY = isMobile ? player.y + 115 : isNarrow ? player.y + 80 : player.y + 10;
    } else if (game.mode === 'VICTORY') {
      camera.targetZoom = 1.0;
      camera.targetX = Math.min(WORLD_WIDTH - game.viewW / 2, GOAL_FLAG_X + 120);
      camera.targetY = VH / 2;
    } else if (this.autoReadZoom && player.standingCard && player.standStillTimer > 0.36) {
      const sc = player.standingCard;
      camera.targetZoom = isMobile ? 1.08 : 1.24;
      camera.targetX = sc.x + sc.w / 2;
      camera.targetY = sc.y + sc.h / 2 - (isMobile ? 25 : 10);
    } else {
      camera.targetZoom = 1.0;
      const halfVW = game.viewW / 2;
      camera.targetX = Math.max(
        halfVW,
        Math.min(WORLD_WIDTH - halfVW, player.x + player.w / 2 + (isMobile ? 42 : 110))
      );
      camera.targetY = VH / 2 + (isMobile ? 26 : 0);
    }
    const lerp = Math.min(1, dt * 6.5);
    camera.x += (camera.targetX - camera.x) * lerp;
    camera.y += (camera.targetY - camera.y) * lerp;
    camera.zoom += (camera.targetZoom - camera.zoom) * lerp;

    this.syncWorldPopupDOM();
  }
}
