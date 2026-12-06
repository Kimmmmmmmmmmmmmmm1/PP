import type { GameEngine } from './engine';
import { CASTLE_X, GOAL_FLAG_X, SECTION_BACKDROPS, WORLD_WIDTH } from './level';
import { drawRoundedRect, drawSprite } from './sprites';

function drawSectionBackdrops(
  ctx: CanvasRenderingContext2D,
  camX: number,
  time: number,
  cameraZoom: number,
  mode: GameEngine['game']['mode'],
  goalCardSpawnProgress: number
): void {
  const fadeDist = 140;
  const zoomDim = mode === 'INTRO' || cameraZoom > 1.45 ? 0.55 : 1;

  for (const sec of SECTION_BACKDROPS) {
    if (camX < sec.startX - 200 || camX > sec.endX + 200) continue;

    const enterAlpha = camX < sec.startX ? Math.max(0, 1 - (sec.startX - camX) / fadeDist) : 1;
    const exitAlpha = camX > sec.endX ? Math.max(0, 1 - (camX - sec.endX) / fadeDist) : 1;
    const clearFade = sec.id === 'clear' ? Math.max(0, 1 - goalCardSpawnProgress * 1.5) : 1;
    const alpha = Math.min(enterAlpha, exitAlpha) * zoomDim * clearFade;
    if (alpha <= 0.01) continue;

    const drawX = Math.round(sec.centerX + (camX - sec.centerX) * 0.12);
    const drawY = Math.round(sec.y + Math.sin(time * 1.4 + sec.centerX * 0.01) * 2);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // 1. Stage tag
    const tagText = `■ ${sec.tag} ■`;
    const tagY = Math.round(drawY - sec.titleSize * 0.82);
    ctx.font = '400 16px "Press Start 2P", "DungGeunMo", monospace';
    ctx.fillStyle = 'rgba(22, 118, 168, 0.44)';
    ctx.fillText(tagText, drawX + 3, tagY + 3);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
    ctx.fillText(tagText, drawX, tagY);

    // 2. Giant main title
    ctx.font = sec.isLatinTitle
      ? `400 ${sec.titleSize}px "Press Start 2P", "DungGeunMo", monospace`
      : `400 ${sec.titleSize}px "DungGeunMo", "Press Start 2P", monospace`;
    const measuredTitleWidth = ctx.measureText(sec.title).width;
    ctx.fillStyle = 'rgba(22, 118, 168, 0.42)';
    ctx.fillText(sec.title, drawX + 6, drawY + 6);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
    ctx.fillText(sec.title, drawX, drawY);

    // 3. Pixel divider bar + flanking dots
    const barW = Math.round(Math.min(420, Math.max(200, measuredTitleWidth * 0.55)));
    const barH = 4;
    const barX = Math.round(drawX - barW / 2);
    const barY = Math.round(drawY + sec.titleSize * 0.56 - barH / 2);
    const leftDotX = barX - 14;
    const rightDotX = barX + barW + 8;

    ctx.fillStyle = 'rgba(22, 118, 168, 0.36)';
    ctx.fillRect(barX + 3, barY + 3, barW, barH);
    ctx.fillRect(leftDotX + 3, barY + 3, 6, barH);
    ctx.fillRect(rightDotX + 3, barY + 3, 6, barH);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.fillRect(barX, barY, barW, barH);
    ctx.fillRect(leftDotX, barY, 6, barH);
    ctx.fillRect(rightDotX, barY, 6, barH);

    // 4. Subtitle
    const subY = Math.round(drawY + sec.titleSize * 0.56 + 26);
    ctx.font = '400 22px "DungGeunMo", "Press Start 2P", monospace';
    ctx.fillStyle = 'rgba(22, 118, 168, 0.40)';
    ctx.fillText(sec.sub, drawX + 3, subY + 3);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.50)';
    ctx.fillText(sec.sub, drawX, subY);

    ctx.restore();
  }
}

const BUSHES: [number, number][] = [
  [112, 485],
  [158, 485],
  [1685, 460],
  [2880, 415],
  [4105, 480],
  [5310, 320],
  [6915, 405],
  [8110, 385],
];

export function renderFrame(ctx: CanvasRenderingContext2D, engine: GameEngine): void {
  const {
    game,
    camera,
    player,
    groundSegments,
    platforms,
    qBlocks,
    coins,
    items,
    fireballs,
    enemies,
    piranhas,
    shockwaves,
    particles,
    tumbleSprites,
    floatingPopups,
  } = engine;
  const { dpr, cssW, cssH } = game;

  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Flat SMB3 cyan sky
  ctx.fillStyle = '#68D8F8';
  ctx.fillRect(0, 0, cssW, cssH);

  const totalScale = game.scale * camera.zoom;
  const pxScale = dpr * totalScale;
  const halfW = Math.round((cssW * dpr) / 2) / dpr;
  const halfH = Math.round((cssH * dpr) / 2) / dpr;
  const camX = Math.round((camera.x + camera.shakeX) * pxScale) / pxScale;
  const camY = Math.round((camera.y + camera.shakeY) * pxScale) / pxScale;
  ctx.translate(halfW, halfH);
  ctx.scale(totalScale, totalScale);
  ctx.translate(-camX, -camY);

  // Giant Pixel Section Backdrops (behind clouds, blocks, cards, and Mario)
  drawSectionBackdrops(ctx, camX, game.time, camera.zoom, game.mode, engine.goalCard.spawnProgress);

  // Eyed Clouds
  for (let cx = 90; cx < WORLD_WIDTH; cx += 520) {
    const cy = 62 + ((cx * 37) % 60);
    const sc = cx % 3 === 0 ? 3.8 : 3.1;
    drawSprite(ctx, 'cloud', cx + Math.sin(game.time * 0.35 + cx) * 6, cy, 24 * sc, 12 * sc);
  }

  // SMB3 Bushes
  for (const [bx, by] of BUSHES) {
    drawSprite(ctx, 'bush', bx, by - 34, 72, 34);
  }

  // Ground
  const tile = 36;
  for (const seg of groundSegments) {
    const topSp = seg.kind === 'cliff' ? 'cliff_top' : 'ground_top';
    const dirtSp = seg.kind === 'cliff' ? 'cliff_dirt' : 'ground_dirt';
    ctx.save();
    ctx.beginPath();
    ctx.rect(seg.x, seg.y, seg.w, seg.h);
    ctx.clip();
    const cols = Math.ceil(seg.w / tile);
    const rows = Math.ceil(Math.min(seg.h, 360) / tile);
    for (let c = 0; c < cols; c++) {
      drawSprite(ctx, topSp, seg.x + c * tile, seg.y, tile + 0.6, tile + 0.6);
      for (let r = 1; r < rows; r++) {
        drawSprite(ctx, dirtSp, seg.x + c * tile, seg.y + r * tile, tile + 0.6, tile + 0.6);
      }
    }
    ctx.restore();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(seg.x + 1, seg.y + seg.h);
    ctx.lineTo(seg.x + 1, seg.y + 1);
    ctx.lineTo(seg.x + seg.w - 1, seg.y + 1);
    ctx.lineTo(seg.x + seg.w - 1, seg.y + seg.h);
    ctx.stroke();
  }

  // Subtle Ghost Card Outlines (no text, no heavy fill)
  for (const blk of qBlocks) {
    if (blk.opened) continue;
    for (const card of blk.cards) {
      ctx.save();
      ctx.setLineDash([6, 6]);
      drawRoundedRect(ctx, card.x, card.y, card.w, card.h, 10);
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.20)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
  }

  // Piranha Plants (drawn clipped above pipe top before pipes)
  const pFrame = Math.floor(game.time * 7) % 2;
  for (const pr of piranhas) {
    if (!pr.alive || pr.offset <= 0.5) continue;
    ctx.save();
    ctx.beginPath();
    ctx.rect(pr.x - 4, pr.baseY - pr.h - 4, pr.w + 8, pr.h + 4);
    ctx.clip();
    drawSprite(ctx, 'piranha_' + pFrame, pr.x, pr.baseY - pr.offset, pr.w, pr.h);
    ctx.restore();
  }

  // Solid Platforms (Pipes, Bricks, Stone)
  for (const p of platforms) {
    if (p.kind === 'pipe') {
      drawSprite(ctx, 'pipe_top', p.x, p.y, p.w, p.w);
      if (p.h > p.w) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(p.x, p.y + p.w, p.w, p.h - p.w);
        ctx.clip();
        for (let py = p.y + p.w; py < p.y + p.h; py += p.w) {
          drawSprite(ctx, 'pipe_body', p.x, py, p.w, p.w + 0.6);
        }
        ctx.restore();
      }
    } else {
      drawSprite(ctx, p.kind || 'brick', p.x, p.y, p.w, p.h);
    }
  }

  // Goal Flag & Castle
  ctx.fillStyle = '#E5E2D9';
  ctx.fillRect(GOAL_FLAG_X - 4, 108, 8, 241);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(GOAL_FLAG_X - 2, 108, 2, 241);
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(GOAL_FLAG_X - 4, 108, 8, 241);
  drawSprite(ctx, 'flag_orb', GOAL_FLAG_X - 12, 90, 24, 24);
  drawSprite(ctx, 'flag', GOAL_FLAG_X + 4, game.flagY, 72, 40);
  drawSprite(ctx, 'castle', CASTLE_X, 385 - 168, 168, 168);

  // Coins
  for (const c of coins) {
    if (c.collected) continue;
    drawSprite(
      ctx,
      'coin_' + (Math.floor(game.time * 7.5 + c.x * 0.03) % 4),
      c.x - 12,
      c.y - 14 + Math.sin(game.time * 4 + c.x) * 3,
      24,
      28
    );
  }

  // Items (draw emerging behind ? blocks, active in front)
  const a2 = Math.floor(game.time * 8) % 2;
  const drawItem = (it: (typeof items)[number]) => {
    const sp =
      it.type === 'mushroom'
        ? 'item_mushroom'
        : it.type === 'flower'
        ? 'item_flower_' + a2
        : 'item_star_' + a2;
    const bob = it.type === 'flower' && it.state === 'active' && Math.abs(it.vy) < 1 ? Math.sin(game.time * 5) * 2 : 0;
    drawSprite(ctx, sp, it.x, it.y + bob, it.w, it.h);
  };
  for (const it of items) {
    if (!it.collected && it.state === 'emerging') drawItem(it);
  }

  // ? Blocks
  const qf = Math.floor(game.time * 4.5) % 4;
  const qName = qf === 3 ? 'qblock_1' : 'qblock_' + qf;
  for (const blk of qBlocks) {
    const by = blk.y + blk.bumpY;
    drawSprite(ctx, blk.opened ? 'qblock_used' : qName, blk.x, by, blk.w, blk.h);
  }

  for (const it of items) {
    if (!it.collected && it.state === 'active') drawItem(it);
  }
  for (const fb of fireballs) {
    ctx.save();
    ctx.translate(fb.x + fb.w / 2, fb.y + fb.h / 2);
    ctx.rotate(game.time * 18);
    drawSprite(ctx, 'fireball', -fb.w / 2, -fb.h / 2, fb.w, fb.h);
    ctx.restore();
  }

  // Enemies
  const wi = Math.floor(game.time * 6) % 2;
  const si = Math.floor(game.time * 18) % 2;
  for (const en of enemies) {
    if (!en.alive) {
      if (en.squished > 0) {
        drawSprite(ctx, en.type === 'goomba' ? 'goomba_flat' : 'koopa_shell', en.x, en.y + (en.h - 34), 38, 34);
      }
      continue;
    }
    if (en.type === 'goomba') {
      drawSprite(ctx, 'goomba_' + wi, en.x, en.y, en.w, en.h, en.facing < 0);
    } else if (en.state === 'shell_idle' || en.state === 'carried') {
      drawSprite(ctx, 'koopa_shell', en.x, en.y, en.w, en.h);
    } else if (en.state === 'shell_slide') {
      drawSprite(ctx, si === 0 ? 'koopa_shell' : 'koopa_shell_spin', en.x, en.y, en.w, en.h, en.facing < 0);
    } else {
      drawSprite(ctx, 'koopa_' + wi, en.x, en.y, en.w, en.h, en.facing < 0);
    }
  }

  // Tumbling / Ejected Enemies
  for (const ts of tumbleSprites) {
    const sp =
      ts.altSprite && ts.animRate
        ? Math.floor(ts.age * ts.animRate) % 2 === 0
          ? ts.sprite
          : ts.altSprite
        : ts.sprite;
    ctx.save();
    ctx.translate(ts.x + ts.w / 2, ts.y + ts.h / 2);
    ctx.rotate(ts.angle);
    drawSprite(ctx, sp, -ts.w / 2, -ts.h / 2, ts.w, ts.h, ts.flipX);
    ctx.restore();
  }

  // Player
  if (!player.hiddenInCastle) {
    const cx = player.x + player.w / 2;
    const py = player.y;
    const isWalk =
      (player.onGround && Math.abs(player.vx) > 14) ||
      (game.mode === 'VICTORY' && game.victoryPhase === 'walk');

    const tf = engine.transform;
    let pose = 'idle';
    let firePal = player.power === 'fire' || (player.starTimer > 0 && Math.floor(game.time * 14) % 2 === 0);
    let sw = player.power === 'small' ? 36 : 44;
    let sh = player.power === 'small' ? 44 : 64;

    if (tf) {
      const idx = Math.min(tf.frames.length - 1, Math.floor(tf.timer / tf.step));
      const frame = tf.frames[idx];
      sw = frame.size === 'small' ? 36 : frame.size === 'mid' ? 40 : 44;
      sh = frame.size === 'small' ? 44 : frame.size === 'mid' ? 54 : 64;
      firePal = frame.fire;
      pose = player.onGround ? 'idle' : 'jump';
    } else {
      if (game.mode === 'INTRO' || (game.mode === 'VICTORY' && game.victoryPhase === 'pause')) {
        pose = Math.floor(game.time * 5) % 2 === 0 ? 'wave1' : 'wave2';
      } else if (player.poundState === 'flip' || player.poundState === 'slam') {
        pose = 'pound';
      } else if (player.poundState === 'land') {
        pose = 'land';
      } else if (player.crouching) {
        pose = 'crouch';
      } else if (player.skidding && player.onGround) {
        pose = 'skid';
      } else if (!player.onGround && game.mode !== 'VICTORY') {
        pose = player.pSpeed ? 'pspeed' : player.vy < 45 ? 'jump' : 'fall';
      } else if (isWalk) {
        if (player.pSpeed) {
          pose = Math.floor(player.walkFrame * 1.6) % 2 === 0 ? 'pspeed' : 'walk1';
        } else {
          pose = ['walk1', 'walk2', 'walk3', 'walk2'][Math.floor(player.walkFrame * 1.35) % 4];
        }
      }
    }

    const spName = (firePal ? 'fire_' : 'player_') + pose;
    const drawFacing = player.facing;

    for (const tr of player.trails) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, (tr.life / 0.14) * 0.32);
      drawSprite(
        ctx,
        (firePal ? 'fire_' : 'player_') + 'pound',
        tr.x + player.w / 2 - sw / 2,
        tr.y + player.h - sh,
        sw,
        sh,
        tr.facing < 0
      );
      ctx.restore();
    }

    ctx.save();
    if (!tf && player.invulnTimer > 0 && Math.floor(game.time * 16) % 2 === 0) ctx.globalAlpha = 0.45;
    if (player.starTimer > 0) {
      const cols = ['rgba(255,59,48,0.45)', 'rgba(255,215,0,0.45)', 'rgba(52,199,89,0.45)', 'rgba(0,122,255,0.45)'];
      const g = ctx.createRadialGradient(cx, py + player.h / 2, 4, cx, py + player.h / 2, 36);
      g.addColorStop(0, cols[Math.floor(game.time * 14) % 4]);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, py + player.h / 2, 36, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!tf && player.poundState === 'flip') {
      ctx.translate(cx, py + player.h / 2);
      ctx.rotate(player.poundSpin * drawFacing);
      drawSprite(ctx, spName, -sw / 2, -sh / 2, sw, sh, drawFacing < 0);
    } else if (!tf && player.pSpeed && player.onGround && isWalk) {
      ctx.translate(cx, py + player.h);
      ctx.rotate(drawFacing * 0.08);
      drawSprite(ctx, spName, -sw / 2, -sh + 2, sw, sh, drawFacing < 0);
    } else {
      drawSprite(ctx, spName, cx - sw / 2, py + player.h - sh + 2, sw, sh, drawFacing < 0);
    }
    ctx.restore();
  }

  // VFX & Crisp NES Score Popups
  for (const sw of shockwaves) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, sw.life / sw.maxLife);
    ctx.strokeStyle = sw.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(sw.x, sw.y, sw.rx, sw.rx * 0.28, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
  }
  ctx.globalAlpha = 1;
  for (const fp of floatingPopups) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, fp.life * 1.5);
    ctx.font = '800 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#000000';
    ctx.fillText(fp.text, fp.x + 1, fp.y + 1);
    ctx.fillStyle = fp.color;
    ctx.fillText(fp.text, fp.x, fp.y);
    ctx.restore();
  }

  ctx.restore();
}
