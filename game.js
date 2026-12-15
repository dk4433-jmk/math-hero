// Math Hero - The Quest v2.0.5 (with DEV panel)

const TOTAL_STAGES = 5;
const STAGE_TIME_LIMIT = 60;
const MONSTERS_PER_STAGE = 10;
const JUMP_SLAM_COMBO = 5;
const LEVELUP_DURATION_MS = 5000;
const GRASS_THICKNESS = 10;
const OUTLINE_ALPHA = 0.75;
const PIXEL_H = 96;
const HERO_BASE_X = 52;

const ASSET_PATHS = {
  knight: [
    "./assets/knight/lv1.png",
    "./assets/knight/lv2.png",
    "./assets/knight/lv3.png",
    "./assets/knight/lv4.png",
    "./assets/knight/lv5.png",
  ],
  princess: [
    { src: "./assets/princess/lv1.png", cols: 5, rows: 4, count: 20 },
    { src: "./assets/princess/lv2.png", cols: 5, rows: 4, count: 20 },
    { src: "./assets/princess/lv3.png", cols: 5, rows: 4, count: 20 },
    { src: "./assets/princess/lv4.png", cols: 5, rows: 4, count: 20 },
    { src: "./assets/princess/lv5.png", cols: 5, rows: 4, count: 20 },
  ],
  monsters: [
    { src: "./assets/monsters/slime_sheet.png", cols: 5, rows: 1, count: 5, drawH: 48, yOffset: 3, footAdjust: 2, anchorMode: "ground", jitterY: 0 },
    { src: "./assets/monsters/goblin_sheet.png", cols: 2, rows: 3, count: 5, drawH: 38, yOffset: 1, footAdjust: 1, anchorMode: "ground", jitterY: 0 },
    { src: "./assets/monsters/golem_sheet.png", cols: 3, rows: 2, count: 5, drawH: 84, yOffset: 1, footAdjust: 1, anchorMode: "ground", jitterY: 0 },
    { src: "./assets/monsters/imp_sheet.png", cols: 5, rows: 1, count: 5, drawH: 160, yOffset: 0, footAdjust: 0, anchorMode: "waist", jitterY: 5 },
    { src: "./assets/monsters/lich_sheet.png", cols: 3, rows: 2, count: 5, drawH: 87, yOffset: 4, footAdjust: 3, anchorMode: "ground", jitterY: 0 },
  ],
};

const HERO_TIERS = {
  knight: [
    { title: "Lv.1 WOOD", aura: "#fde047" },
    { title: "Lv.2 IRON", aura: "#38bdf8" },
    { title: "Lv.3 MYTHRIL", aura: "#22d3ee" },
    { title: "Lv.4 CRIMSON", aura: "#fb7185" },
    { title: "Lv.5 ROYAL", aura: "#fef08a" },
  ],
  princess: [
    { title: "Lv.1 BLOSSOM", aura: "#fb7185" },
    { title: "Lv.2 CORAL", aura: "#fda4af" },
    { title: "Lv.3 SAPPHIRE", aura: "#7dd3fc" },
    { title: "Lv.4 VIOLET", aura: "#e879f9" },
    { title: "Lv.5 CELESTIAL", aura: "#fde047" },
  ],
};

const WORLD_THEMES = [
  { sky: "#6b9ac4", cloud: "#e2e8f0", cloudHi: "#ffffff", mtnFar: "#4f779d", mtnNear: "#3b5d7e", grassTop: "#5cb838", dirt: "#8c5c38", dirtDark: "#694225" },
  { sky: "#1e293b", cloud: "#64748b", cloudHi: "#94a3b8", mtnFar: "#273549", mtnNear: "#1a2433", grassTop: "#3d7a5c", dirt: "#475569", dirtDark: "#273342" },
  { sky: "#56a0b8", cloud: "#e0f2fe", cloudHi: "#ffffff", mtnFar: "#3e7d94", mtnNear: "#2c5f73", grassTop: "#a5f3fc", dirt: "#3b6e8c", dirtDark: "#24475c" },
  { sky: "#4d1212", cloud: "#991b1b", cloudHi: "#dc2626", mtnFar: "#380d0d", mtnNear: "#260808", grassTop: "#b91c1c", dirt: "#5c2424", dirtDark: "#361212" },
  { sky: "#211238", cloud: "#6b4c9a", cloudHi: "#a78bfa", mtnFar: "#331e54", mtnNear: "#24143d", grassTop: "#c084fc", dirt: "#4b3869", dirtDark: "#2d2042" },
];

const MONSTER_PALETTES = [
  { body: "#65a30d", eye: "#111827" },
  { body: "#64748b", eye: "#f87171" },
  { body: "#0284c7", eye: "#fef08a" },
  { body: "#dc2626", eye: "#fef08a" },
  { body: "#6d28d9", eye: "#4ade80" },
];

const loadedSheets = { knight: [], princess: [], monsters: [] };
const shadeCanvas = document.createElement("canvas");
const shadeCtx = shadeCanvas.getContext("2d");
const outlineCanvas = document.createElement("canvas");
const outlineCtx = outlineCanvas.getContext("2d");
const spriteBottomRatioCache = new WeakMap();

let assetLoadPromise = null;
let assetRetryTimer = null;
let assetRetryCount = 0;

function ensureCanvasSize(canvas, w, h) {
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
}

function loadImagePromise(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function sliceGridFrames(img, cols, rows, maxFrames, { trim = true } = {}) {
  const sw = img.naturalWidth || img.width;
  const sh = img.naturalHeight || img.height;
  const off = document.createElement("canvas");
  off.width = sw;
  off.height = sh;
  const octx = off.getContext("2d");
  octx.drawImage(img, 0, 0);

  let data = null;
  try {
    const imgData = octx.getImageData(0, 0, sw, sh);
    data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i] > 240 && data[i + 1] > 240 && data[i + 2] > 240) data[i + 3] = 0;
    }
    octx.putImageData(imgData, 0, 0);
  } catch (_) {
    data = null;
  }

  const cellW = sw / cols;
  const cellH = sh / rows;
  const frames = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (frames.length >= maxFrames) break;
      const sx = Math.floor(c * cellW);
      const sy = Math.floor(r * cellH);
      const cw = Math.floor((c + 1) * cellW) - sx;
      const ch = Math.floor((r + 1) * cellH) - sy;

      let minX = 0, maxX = cw - 1, minY = 0, maxY = ch - 1;
      if (trim && data) {
        minX = cw; maxX = -1; minY = ch; maxY = -1;
        for (let y = 0; y < ch; y++) {
          for (let x = 0; x < cw; x++) {
            const p = ((sy + y) * sw + (sx + x)) * 4;
            if (data[p + 3] > 25) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }
      }

      const frame = document.createElement("canvas");
      if (trim && maxX >= minX && maxY >= minY) {
        frame.width = maxX - minX + 1;
        frame.height = maxY - minY + 1;
        frame.getContext("2d").drawImage(off, sx + minX, sy + minY, frame.width, frame.height, 0, 0, frame.width, frame.height);
      } else {
        frame.width = cw;
        frame.height = ch;
        frame.getContext("2d").drawImage(off, sx, sy, cw, ch, 0, 0, cw, ch);
      }
      frames.push(frame);
    }
  }
  return frames;
}

function hasMissingAssets() {
  const kMissing = ASSET_PATHS.knight.some((_, i) => !loadedSheets.knight[i]?.length);
  const pMissing = ASSET_PATHS.princess.some((_, i) => !loadedSheets.princess[i]?.length);
  const mMissing = ASSET_PATHS.monsters.some((_, i) => !loadedSheets.monsters[i]?.length);
  return kMissing || pMissing || mMissing;
}

async function loadOneHeroSlot(role, idx, force = false) {
  if (!force && loadedSheets[role][idx]?.length) return;
  const spec = ASSET_PATHS[role][idx];
  const src = typeof spec === "string" ? spec : spec.src;
  const img = await loadImagePromise(src);
  if (!img) return;
  loadedSheets[role][idx] = role === "knight"
    ? sliceGridFrames(img, 4, 4, 16, { trim: false })
    : sliceGridFrames(img, spec.cols, spec.rows, spec.count, { trim: false });
}

async function loadOneMonsterSlot(idx, force = false) {
  if (!force && loadedSheets.monsters[idx]?.length) return;
  const cfg = ASSET_PATHS.monsters[idx];
  const img = await loadImagePromise(cfg.src);
  if (!img) return;
  loadedSheets.monsters[idx] = sliceGridFrames(img, cfg.cols, cfg.rows, cfg.count, { trim: false });
}

async function preloadBattleAssets(force = false, priorityHero = "knight", priorityStage = 1) {
  if (assetLoadPromise && !force) return assetLoadPromise;

  assetLoadPromise = (async () => {
    const stageIdx = Math.max(0, Math.min(ASSET_PATHS.monsters.length - 1, priorityStage - 1));
    await Promise.all([
      loadOneHeroSlot("knight", 0, force),
      loadOneHeroSlot("princess", 0, force),
      loadOneHeroSlot(priorityHero, stageIdx, force),
      loadOneMonsterSlot(stageIdx, force),
    ]);

    const restTasks = [];
    for (let i = 0; i < ASSET_PATHS.knight.length; i++) {
      if (!(priorityHero === "knight" && i === stageIdx)) restTasks.push(() => loadOneHeroSlot("knight", i, force));
      if (!(priorityHero === "princess" && i === stageIdx)) restTasks.push(() => loadOneHeroSlot("princess", i, force));
    }
    for (let i = 0; i < ASSET_PATHS.monsters.length; i++) {
      if (i !== stageIdx) restTasks.push(() => loadOneMonsterSlot(i, force));
    }
    for (let i = 0; i < restTasks.length; i += 3) {
      await Promise.all(restTasks.slice(i, i + 3).map((fn) => fn()));
    }

    if (hasMissingAssets() && assetRetryCount < 2 && !assetRetryTimer) {
      assetRetryCount += 1;
      assetRetryTimer = setTimeout(() => {
        assetRetryTimer = null;
        assetLoadPromise = null;
        preloadBattleAssets(true, selectedHero, currentStage);
      }, 2500);
    }
  })().finally(() => {
    assetLoadPromise = null;
  });

  return assetLoadPromise;
}
preloadBattleAssets(false, "knight", 1);

function getHeroFramesSafe(role, tierIdx) {
  const list = loadedSheets[role];
  if (!list || list.length === 0) return null;
  for (let i = tierIdx; i >= 0; i--) {
    if (list[i]?.length > 0) return list[i];
  }
  return list.find((f) => f?.length > 0) || null;
}

function pickHeroFrame(role, tierIdx, motion, frame, tick) {
  const frames = getHeroFramesSafe(role, tierIdx);
  if (!frames || frames.length === 0) return null;

  if (role === "princess") {
    if (motion === "magic_skill") return frames[Math.min(frames.length - 1, 13)];
    if (motion === "magic_cast") {
      const map = [10, 11, 12];
      return frames[map[frame % map.length] % frames.length];
    }
    if (motion === "run") {
      const map = [5, 6, 7, 8, 9];
      return frames[map[Math.floor(tick / 6) % map.length] % frames.length];
    }
    if (motion === "timeout_pose") {
      const map = [15, 14];
      return frames[Math.min(frames.length - 1, map[Math.floor(tick / 14) % map.length])];
    }
    if (motion === "victory" || motion === "evolved_pose") return frames[Math.min(frames.length - 1, 16)];
    const idleMap = [0, 1, 2, 3, 4];
    return frames[idleMap[Math.floor(tick / 10) % idleMap.length] % frames.length];
  }

  const maps = {
    run: [4, 5, 6, 7],
    h_slash: [4, 5, 6, 7, 5],
    v_slash: [4, 6, 7, 14, 6],
    shield_bash: [4, 12, 6, 7, 4],
    magic_cast: [4, 6, 7],
    magic_skill: [4, 6, 7],
    jump_slam: [12, 13, 14, 15, 7, 4],
    timeout_pose: [10, 11],
  };
  if (motion === "victory" || motion === "evolved_pose") return frames[15 % frames.length];
  if (motion && maps[motion]) {
    const map = maps[motion];
    const idx = motion === "run" || motion === "timeout_pose" ? Math.floor(tick / 11) : frame;
    return frames[map[idx % map.length] % frames.length];
  }
  return frames[Math.floor(tick / 10) % 4];
}

function drawOutlinedSprite(ctx, sprite, dx, dy, dw, dh, shadeAmount, alpha, isHit) {
  const w = Math.max(1, dw);
  const h = Math.max(1, dh);

  ensureCanvasSize(shadeCanvas, w, h);
  shadeCtx.clearRect(0, 0, w, h);
  shadeCtx.imageSmoothingEnabled = false;
  shadeCtx.drawImage(sprite, 0, 0, w, h);

  const clampedShade = Math.max(0, Math.min(0.65, shadeAmount));
  if (clampedShade > 0) {
    shadeCtx.globalCompositeOperation = "source-atop";
    shadeCtx.fillStyle = `rgba(8, 12, 24, ${clampedShade})`;
    shadeCtx.fillRect(0, 0, w, h);
    shadeCtx.globalCompositeOperation = "source-over";
  }

  ensureCanvasSize(outlineCanvas, w + 2, h + 2);
  outlineCtx.clearRect(0, 0, w + 2, h + 2);
  outlineCtx.imageSmoothingEnabled = false;
  for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    outlineCtx.drawImage(shadeCanvas, 1 + ox, 1 + oy, w, h);
  }
  outlineCtx.globalCompositeOperation = "source-in";
  outlineCtx.fillStyle = isHit ? `rgba(255, 250, 210, ${OUTLINE_ALPHA})` : `rgba(8, 10, 18, ${OUTLINE_ALPHA})`;
  outlineCtx.fillRect(0, 0, w + 2, h + 2);
  outlineCtx.globalCompositeOperation = "destination-out";
  outlineCtx.drawImage(shadeCanvas, 1, 1, w, h);
  outlineCtx.globalCompositeOperation = "source-over";

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(outlineCanvas, dx - 1, dy - 1);
  ctx.drawImage(shadeCanvas, dx, dy);
  if (isHit) {
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.5;
    ctx.drawImage(sprite, dx, dy, w, h);
  }
  ctx.restore();
}

function drawPixelHeroFallback(ctx, role, tierIdx, anchorX, groundY, targetH, alpha = 1) {
  const aura = HERO_TIERS[role]?.[tierIdx]?.aura || "#fde047";
  const w = Math.round(targetH * 0.52);
  const h = Math.round(targetH * 0.85);
  const x = Math.round(anchorX - w * 0.5);
  const y = Math.round(groundY - h);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = aura;
  ctx.fillRect(x + 2, y, w - 4, Math.round(h * 0.35));
  ctx.fillStyle = role === "princess" ? "#f472b6" : "#60a5fa";
  ctx.fillRect(x, y + Math.round(h * 0.35), w, Math.round(h * 0.45));
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(x + 2, y + Math.round(h * 0.8), Math.round(w * 0.32), Math.round(h * 0.2));
  ctx.fillRect(x + w - Math.round(w * 0.32) - 2, y + Math.round(h * 0.8), Math.round(w * 0.32), Math.round(h * 0.2));
  ctx.restore();
}

function drawHeroFromAsset(ctx, role, tierIdx, anchorX, groundY, targetH, motion, frame, tick, alpha = 1, shadeAmount = 0) {
  const sprite = pickHeroFrame(role, tierIdx, motion, frame, tick);
  if (!sprite) {
    drawPixelHeroFallback(ctx, role, tierIdx, anchorX, groundY, targetH, alpha);
    return false;
  }
  const scale = targetH / sprite.height;
  const dw = Math.round(sprite.width * scale);
  const dh = Math.round(sprite.height * scale);
  const dx = Math.round(anchorX - dw * 0.5);
  const dy = Math.round(groundY - dh + Math.round(dh * 0.04));
  drawOutlinedSprite(ctx, sprite, dx, dy, dw, dh, shadeAmount, alpha, false);
  return true;
}

function drawMonsterFromAsset(ctx, stageIdx, anchorX, baselineY, targetH, state, alpha = 1) {
  const frames = loadedSheets.monsters?.[stageIdx];
  if (!frames || frames.length === 0) return false;
  const sprite = state.isHit
    ? frames[frames.length - 1]
    : frames[Math.floor(state.tick / 12) % Math.min(2, frames.length)];
  const cfg = ASSET_PATHS.monsters[stageIdx] || { drawH: 40, yOffset: 0, anchorMode: "ground" };

  const safeSpriteH = Math.max(12, sprite.height || 12);
  const sizeScale = Math.max(0.5, Math.min(1.35, state.sizeScale ?? 1));
  const baseH = cfg.drawH * sizeScale;
  const scale = baseH / safeSpriteH;

  const dw = Math.max(1, Math.round(sprite.width * scale));
  const dh = Math.max(1, Math.round(sprite.height * scale));
  const dx = Math.round(anchorX - dw * 0.5);
  const dy = cfg.anchorMode === "waist"
    ? Math.round(baselineY - dh * 0.5 + (cfg.yOffset ?? 0))
    : Math.round(baselineY - dh + (cfg.yOffset ?? 0));
  drawOutlinedSprite(ctx, sprite, dx, dy, dw, dh, state.shadeAmount ?? 0, alpha, state.isHit);
  return true;
}

function drawPixelMonster(ctx, stageIdx, anchorX, groundY, scale, hitFlash, alpha = 1, shadeAmount = 0) {
  const pal = MONSTER_PALETTES[stageIdx % MONSTER_PALETTES.length];
  const w = Math.round(18 * scale);
  const h = Math.round(16 * scale);
  const px = Math.round(anchorX - w * 0.5);
  const py = Math.round(groundY - h);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = `rgba(8, 10, 18, ${OUTLINE_ALPHA})`;
  ctx.lineWidth = 1;
  ctx.strokeRect(px - 0.5, py - 0.5, w + 1, h + 1);
  ctx.fillStyle = hitFlash ? "#ffffff" : pal.body;
  ctx.fillRect(px, py, w, h);
  if (shadeAmount > 0) {
    ctx.fillStyle = `rgba(8, 12, 24, ${Math.min(0.65, shadeAmount)})`;
    ctx.fillRect(px, py, w, h);
  }
  ctx.fillStyle = pal.eye;
  const ew = Math.max(2, Math.round(3 * scale));
  ctx.fillRect(px + Math.round(w * 0.22), py + Math.round(h * 0.36), ew, ew);
  ctx.fillRect(px + Math.round(w * 0.6), py + Math.round(h * 0.36), ew, ew);
  ctx.restore();
}

function drawPixelCloud(ctx, x, y, scale, color, hiColor) {
  const s = Math.max(1, scale);
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x + 2 * s), Math.round(y + 4 * s), Math.round(24 * s), Math.round(6 * s));
  ctx.fillRect(Math.round(x + 6 * s), Math.round(y + 1 * s), Math.round(10 * s), Math.round(5 * s));
  ctx.fillRect(Math.round(x + 14 * s), Math.round(y + 2 * s), Math.round(8 * s), Math.round(4 * s));
  ctx.fillStyle = hiColor;
  ctx.fillRect(Math.round(x + 7 * s), Math.round(y + 2 * s), Math.round(7 * s), Math.round(2 * s));
  ctx.fillRect(Math.round(x + 15 * s), Math.round(y + 3 * s), Math.round(5 * s), Math.round(2 * s));
}

function drawMountainLayer(ctx, width, baseY, scrollOffset, peakW, peakH, color, ridgeOffset = 0) {
  const span = peakW;
  const offset = ((scrollOffset % span) + span) % span;
  ctx.fillStyle = color;
  for (let startX = -span - offset; startX < width + span; startX += span) {
    const midX = startX + span * 0.5;
    const topY = baseY - peakH;
    ctx.beginPath();
    ctx.moveTo(startX, baseY);
    ctx.lineTo(midX - span * 0.08, topY + peakH * 0.25);
    ctx.lineTo(midX, topY);
    ctx.lineTo(midX + span * 0.1, topY + peakH * 0.3);
    ctx.lineTo(startX + span, baseY);
    ctx.closePath();
    ctx.fill();

    if (ridgeOffset > 0) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      ctx.beginPath();
      ctx.moveTo(midX, topY);
      ctx.lineTo(midX - span * 0.12, topY + peakH * 0.45);
      ctx.lineTo(midX - span * 0.02, topY + peakH * 0.42);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = color;
    }
  }
}

function drawPixelFireball(ctx, m, tick) {
  const isMega = m.kind === "big_fire";
  const x = Math.round(m.x);
  const y = Math.round(m.y);
  const r = (isMega ? 11 : 6) + Math.sin(tick * 0.65) * (isMega ? 2 : 1);
  const angle = Math.atan2(m.targetY - m.y, m.targetX - m.x);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  for (let i = 1; i <= (isMega ? 5 : 3); i++) {
    ctx.fillStyle = i % 2 === 0 ? "#dc2626" : "#f97316";
    ctx.beginPath();
    ctx.arc(Math.round(x - cos * i * 6), Math.round(y - sin * i * 6 + Math.sin(tick * 0.8 + i) * 2), Math.max(2, Math.round(r * 0.6)), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = isMega ? "#fb923c" : "#facc15";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fffbeb";
  ctx.beginPath();
  ctx.arc(x + cos * 2, y + sin * 2, Math.max(2, r * 0.45), 0, Math.PI * 2);
  ctx.fill();
}

function drawPixelLaser(ctx, m, tick) {
  const startX = Math.round(m.x);
  const y = Math.round(m.y);
  const curEndX = Math.round(startX + (m.targetX - startX) * Math.max(0.2, Math.min(1, m.progress ?? 1)));
  const beamW = Math.max(8, curEndX - startX);
  const jitter = Math.sin(tick * 1.4) * 2;

  ctx.fillStyle = "rgba(2, 132, 199, 0.55)";
  ctx.fillRect(startX, y - 9 + jitter * 0.4, beamW, 18);
  ctx.fillStyle = "#38bdf8";
  ctx.fillRect(startX, y - 5, beamW, 10);
  ctx.fillStyle = "#f0f9ff";
  ctx.fillRect(startX, y - 2, beamW, 4);
}

function drawPixelMeteor(ctx, m, tick) {
  const x = Math.round(m.x);
  const y = Math.round(m.y);
  ctx.fillStyle = "#f97316";
  ctx.beginPath();
  ctx.arc(x, y, 14 + Math.sin(tick * 0.7) * 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#451a03";
  ctx.beginPath();
  ctx.arc(x + 1, y + 1, 9, 0, Math.PI * 2);
  ctx.fill();
}

function spawnSparks(px, py, colors, count = 26, speedBoost = 1) {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const spd = (1.4 + Math.random() * 4.1) * speedBoost;
    sparks.push({
      x: px, y: py,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 1.3 * speedBoost,
      size: Math.random() > 0.3 ? 4 : 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
      decay: 0.02 + Math.random() * 0.016,
    });
  }
}

let selectedHero = "knight", selectedLevel = 1, currentStage = 1, questionIndex = 1;
let stageQuestions = [], monsterAlive = [], monsterLayout = [], monsterOverridePos = {};
let currentQuestionText = "", currentAnswer = 0, userInput = "", comboCount = 0, attackCycleIndex = 0;
let timeLeft = STAGE_TIME_LIMIT, timerId = null, isAnimating = false, isPaused = false, wasPausedBeforeConfirm = false;
let gameState = "title";
let resultHeroType = "knight", resultTierIdx = 0, resultIsTimeout = false, resultAnimId = 0;
let heroX = HERO_BASE_X, heroYOffset = 0, heroScale = 1, activeMotion = null, motionFrame = 0;
let levelUpStartMs = 0, levelUpFlashAlpha = 0, levelUpBeamAlpha = 0, levelUpSparkTimer = 0, levelUpPendingAllClear = false;
let monsterHitIndex = -1, monsterHitTimer = 0, scrollX = 0, animTick = 0, pixelW = 300;
let sparks = [], effects = [], magicProjectiles = [];

const appEl = document.getElementById("app");
const titleScreen = document.getElementById("title-screen");
const titleCtx = document.getElementById("title-canvas").getContext("2d");
const startScreen = document.getElementById("start-screen");
const subpageScreen = document.getElementById("subpage-screen");
const subpageTitle = document.getElementById("subpage-title");
const recordsBtn = document.getElementById("records-btn");
const questBtn = document.getElementById("quest-btn");
const subpageBackBtn = document.getElementById("subpage-back-btn");
const confirmScreen = document.getElementById("confirm-screen");
const confirmYesBtn = document.getElementById("confirm-yes-btn");
const confirmNoBtn = document.getElementById("confirm-no-btn");
const nextStageOverlay = document.getElementById("next-stage-overlay");
const resultScreen = document.getElementById("result-screen");
const resultIcon = document.getElementById("result-icon");
const resultTitle = document.getElementById("result-title");
const resultDesc = document.getElementById("result-desc");
const resultCtx = document.getElementById("result-canvas").getContext("2d");
const nextBtn = document.getElementById("next-btn");
const homeBtn = document.getElementById("home-btn");
const pauseBtn = document.getElementById("pause-btn");
const pauseIconEl = pauseBtn.querySelector(".icon-pause");
const playIconEl = pauseBtn.querySelector(".icon-play");
const quitBtn = document.getElementById("quit-btn");
const devToggleBtn = document.getElementById("dev-toggle-btn");
const devPanel = document.getElementById("dev-panel");
const timeBar = document.getElementById("time-bar");
const battleStage = document.getElementById("battle-stage");
const battleCanvas = document.getElementById("battle-canvas");
const battleCtx = battleCanvas.getContext("2d");
const heroGear = document.getElementById("hero-gear");
const comboBadge = document.getElementById("combo-badge");
const stageMonsterBadge = document.getElementById("stage-monster-badge");
const fxText = document.getElementById("fx-text");
const stageInfo = document.getElementById("stage-info");
const progressDots = document.getElementById("progress-dots");
const questionDisplay = document.getElementById("question-display");
const questionListEl = document.getElementById("question-list");
const pauseOverlay = document.getElementById("pause-overlay");
const questionCoverEl = document.getElementById("question-pause-cover");
const pauseDimBackdrop = document.getElementById("pause-dim-backdrop");

function getSpriteBottomRatio(sprite) {
  if (!sprite) return 1;
  if (spriteBottomRatioCache.has(sprite)) {
    return spriteBottomRatioCache.get(sprite);
  }
  let ratio = 1;
  try {
    const ctx = sprite.getContext("2d");
    const { data } = ctx.getImageData(0, 0, sprite.width, sprite.height);
    let maxY = -1;
    for (let y = sprite.height - 1; y >= 0; y--) {
      const rowOffset = y * sprite.width * 4;
      for (let x = 0; x < sprite.width; x++) {
        if (data[rowOffset + x * 4 + 3] > 20) {
          maxY = y + 1;
          break;
        }
      }
      if (maxY !== -1) break;
    }
    if (maxY > 0) ratio = maxY / sprite.height;
  } catch (_) {
    ratio = 1;
  }
  spriteBottomRatioCache.set(sprite, ratio);
  return ratio;
}

function renderHeroSelectionPreviews() {
  const canvases = document.querySelectorAll(".hero-preview-canvas");
  const size = 96;
  const baselineY = size - 5;

  canvases.forEach((cvs) => {
    const role = cvs.dataset.heroPreview;
    const ctx = cvs.getContext("2d");
    ensureCanvasSize(cvs, size, size);
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, size, size);

    const frames = loadedSheets[role]?.[0];
    if (!frames || frames.length === 0) {
      const fallbackFootAdjust = role === "knight" ? 6 : 0;
      drawPixelHeroFallback(
        ctx,
        role,
        0,
        size * 0.5,
        Math.min(size - 1, baselineY + fallbackFootAdjust),
        role === "knight" ? 86 : 78,
        1
      );
      return;
    }

    const runPair = role === "princess" ? [5, 6] : [0, 1];
    const sprite = frames[runPair[Math.floor(animTick / 12) % runPair.length] % frames.length];
    const heroBoost = role === "knight" ? 1.21 : 1.0;
    const scale = Math.min((size - 10) / sprite.height, (size - 8) / sprite.width) * heroBoost;
    const dw = Math.round(sprite.width * scale);
    const dh = Math.round(sprite.height * scale);
    const dx = Math.round((size - dw) * 0.5);

    const bottomRatio = getSpriteBottomRatio(sprite);
    const footOffset = Math.round(dh * bottomRatio);
    const roleFootAdjust = role === "knight" ? 6 : 0;
    const targetBaselineY = Math.min(size - 1, baselineY + roleFootAdjust);
    const dy = Math.round(targetBaselineY - footOffset);

    ctx.drawImage(sprite, dx, dy, dw, dh);
  });
}

function setPauseVisualState(paused) {
  if (pauseIconEl) pauseIconEl.classList.toggle("hidden", paused);
  if (playIconEl) playIconEl.classList.toggle("hidden", !paused);
  pauseBtn.setAttribute("aria-label", paused ? "Resume" : "Pause");
  pauseBtn.classList.toggle("paused", paused);
  pauseOverlay.classList.toggle("hidden", !paused);
  pauseDimBackdrop.classList.toggle("hidden", !paused);
  questionCoverEl.classList.toggle("hidden", !paused);
  questionDisplay.style.visibility = paused ? "hidden" : "";
  questionListEl.style.visibility = paused ? "hidden" : "";
  pauseBtn.classList.toggle("pause-lifted", paused);
  questionCoverEl.parentElement?.classList.toggle("pause-lifted", paused);
}

function resizeBattleCanvas() {
  const rect = battleStage.getBoundingClientRect();
  pixelW = Math.max(180, Math.round(PIXEL_H * (rect.width / Math.max(1, rect.height))));
  ensureCanvasSize(battleCanvas, pixelW, PIXEL_H);
  battleCtx.imageSmoothingEnabled = false;
  ensureCanvasSize(document.getElementById("title-canvas"), 160, 56);
  titleCtx.imageSmoothingEnabled = false;
  ensureCanvasSize(document.getElementById("result-canvas"), 140, 84);
  resultCtx.imageSmoothingEnabled = false;
}
window.addEventListener("resize", resizeBattleCanvas);
window.addEventListener("orientationchange", () => setTimeout(resizeBattleCanvas, 120));
resizeBattleCanvas();

function generateRandomMonsterLayout() {
  const orders = Array.from({ length: MONSTERS_PER_STAGE }, (_, i) => i);
  for (let i = orders.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [orders[i], orders[j]] = [orders[j], orders[i]];
  }
  const denom = Math.max(1, MONSTERS_PER_STAGE - 1);
  monsterLayout = orders.map((zOrder) => {
    const depthRatio = zOrder / denom;
    return {
      dx: -Math.round(Math.random() * 55),
      dyNorm: depthRatio,
      zOrder,
      fixedScale: 1,
    };
  });
}

function getTopLayerMonsterIndex() {
  let bestIdx = -1, bestZ = -Infinity;
  for (let i = 0; i < monsterAlive.length; i++) {
    if (!monsterAlive[i]) continue;
    const z = monsterLayout[i]?.zOrder ?? i;
    if (z > bestZ) { bestZ = z; bestIdx = i; }
  }
  return bestIdx;
}

function getApproachOffset() {
  const elapsed = 1 - Math.max(0, Math.min(1, timeLeft / STAGE_TIME_LIMIT));
  return Math.round(Math.pow(elapsed, 1.15) * Math.max(0, pixelW - 26 - (HERO_BASE_X + 38)));
}

function getMonsterRangeScale(stageIdx) {
  if (stageIdx === 2) return 0.75 * 1.5;
  if (stageIdx === 1 || stageIdx === 4) return 0.75;
  return 1;
}

function getMonsterAnchor(mobIdx) {
  const grassTopY = PIXEL_H - 22;
  const stageIdx = Math.min(ASSET_PATHS.monsters.length - 1, currentStage - 1);
  const bottomRange = Math.max(12, PIXEL_H - grassTopY - 4) * getMonsterRangeScale(stageIdx);
  const approachPx = getApproachOffset();
  const layout = monsterLayout[mobIdx] || { dx: -mobIdx * 4, dyNorm: 0.5, zOrder: mobIdx, fixedScale: 1 };
  const baseX = Math.min(pixelW - 14, Math.max(HERO_BASE_X + 38, pixelW - 26 - approachPx + layout.dx));
  const baseY = grassTopY + 1 + layout.dyNorm * bottomRange;
  const override = monsterOverridePos[mobIdx];
  return { x: override ? override.x : baseX, y: override ? override.y : baseY, baseX, baseY, layout };
}

function getSwarmCenterAnchor() {
  const topIdx = getTopLayerMonsterIndex();
  if (topIdx !== -1) {
    const pos = getMonsterAnchor(topIdx);
    return { x: pos.x, y: pos.y - 10, index: topIdx };
  }
  const grassLineY = PIXEL_H - 22 + Math.round(GRASS_THICKNESS * 0.65);
  return { x: Math.max(HERO_BASE_X + 38, pixelW - 26 - getApproachOffset()), y: grassLineY - 10, index: -1 };
}

function renderTitleShowcase() {
  titleCtx.clearRect(0, 0, 160, 56);
  titleCtx.fillStyle = "#0b1324";
  titleCtx.fillRect(0, 0, 160, 56);
  const symbols = [
    { ch: "+", color: "#fde047", bg: "#1e3a8a" },
    { ch: "−", color: "#38bdf8", bg: "#14532d" },
    { ch: "×", color: "#f472b6", bg: "#4c1d95" },
    { ch: "÷", color: "#86efac", bg: "#7c2d12" },
  ];
  symbols.forEach((item, idx) => {
    const x = 14 + idx * 35;
    const y = Math.round(13 + Math.sin(animTick * 0.08 + idx * 1.3) * 3);
    titleCtx.fillStyle = item.bg;
    titleCtx.fillRect(x, y, 26, 28);
    titleCtx.strokeStyle = item.color;
    titleCtx.lineWidth = 1.5;
    titleCtx.strokeRect(x + 1, y + 1, 24, 26);
    titleCtx.fillStyle = item.color;
    titleCtx.font = "900 18px sans-serif";
    titleCtx.textAlign = "center";
    titleCtx.textBaseline = "middle";
    titleCtx.fillText(item.ch, x + 13, y + 15);
  });
}

function stopResultLoop() {
  if (resultAnimId) {
    cancelAnimationFrame(resultAnimId);
    resultAnimId = 0;
  }
}

function renderResultFrame() {
  const theme = WORLD_THEMES[resultTierIdx % WORLD_THEMES.length];
  resultCtx.clearRect(0, 0, 140, 84);
  resultCtx.fillStyle = resultIsTimeout ? "#270c10" : theme.sky;
  resultCtx.fillRect(0, 0, 140, 84);
  resultCtx.fillStyle = theme.dirtDark;
  resultCtx.fillRect(0, 72, 140, 12);
  resultCtx.fillStyle = resultIsTimeout ? "#dc2626" : theme.grassTop;
  resultCtx.fillRect(0, 62, 140, GRASS_THICKNESS);

  const bobY = Math.round(Math.sin(animTick * 0.14) * 2.2);
  if (resultIsTimeout) {
    drawHeroFromAsset(resultCtx, resultHeroType, resultTierIdx, 70, 68 + bobY, 63, "timeout_pose", Math.floor(animTick / 16), animTick);
  } else {
    drawHeroFromAsset(resultCtx, resultHeroType, resultTierIdx, 70, 69 + bobY, 52, "evolved_pose", Math.floor(animTick / 14), animTick);
  }
}

function startResultLoop(heroType, tierIdx, isTimeout) {
  resultHeroType = heroType;
  resultTierIdx = tierIdx;
  resultIsTimeout = isTimeout;
  stopResultLoop();

  const tick = () => {
    if (gameState !== "result") {
      resultAnimId = 0;
      return;
    }
    renderResultFrame();
    resultAnimId = requestAnimationFrame(tick);
  };
  renderResultFrame();
  resultAnimId = requestAnimationFrame(tick);
}

function updateLevelUpCutsceneFrame(now) {
  const elapsed = now - levelUpStartMs;
  const p = Math.min(1, elapsed / LEVELUP_DURATION_MS);
  const currentTier = HERO_TIERS[selectedHero][currentStage - 1];
  const nextTierIdx = Math.min(TOTAL_STAGES - 1, currentStage);
  const nextTier = HERO_TIERS[selectedHero][nextTierIdx];
  const centerX = Math.round(pixelW * 0.5);

  if (p < 0.22) {
    const k = p / 0.22;
    heroX = HERO_BASE_X + (centerX - HERO_BASE_X) * k;
    heroYOffset = -Math.sin(k * Math.PI) * 6;
    activeMotion = "run";
    fxText.style.color = "#e2e8f0";
    fxText.textContent = "STAGE CLEAR!";
  } else if (p < 0.52) {
    const k = (p - 0.22) / 0.3;
    heroX = centerX; heroScale = 1.06;
    activeMotion = selectedHero === "princess" ? "idle" : "victory";
    levelUpBeamAlpha = Math.sin(k * Math.PI) * 0.55;
    levelUpFlashAlpha = Math.sin(k * Math.PI * 5) > 0.75 ? 0.22 : 0;
    if (elapsed - levelUpSparkTimer > 140) {
      levelUpSparkTimer = elapsed;
      spawnSparks(centerX, PIXEL_H * 0.52, [currentTier.aura, "#ffffff", "#fde047"], 14);
      triggerScreenShake();
    }
    fxText.style.color = "#fde047";
    fxText.textContent = selectedHero === "princess" ? "CHARGING..." : "VICTORY!";
  } else if (p < 0.96) {
    const k = (p - 0.52) / 0.44;
    heroX = centerX; heroScale = 1.08 + Math.sin(k * Math.PI) * 0.06;
    activeMotion = "evolved_pose";
    levelUpBeamAlpha = 0.35 + Math.sin(k * Math.PI * 6) * 0.15;
    levelUpFlashAlpha = Math.sin(k * Math.PI * 8) > 0.85 ? 0.16 : 0;
    if (elapsed - levelUpSparkTimer > 110) {
      levelUpSparkTimer = elapsed;
      spawnSparks(centerX, PIXEL_H * 0.5, [nextTier.aura, "#ffffff", "#38bdf8"], 18);
      triggerScreenShake();
    }
    fxText.style.color = "#38bdf8";
    fxText.textContent = `${nextTier.title} UP!`;
  } else {
    heroX = centerX; heroScale = 1.08; activeMotion = "evolved_pose";
    levelUpBeamAlpha = levelUpFlashAlpha = 0; fxText.textContent = "";
  }

  if (elapsed >= LEVELUP_DURATION_MS && gameState === "levelup_cutscene") {
    gameState = "levelup_ready";
    levelUpBeamAlpha = levelUpFlashAlpha = 0;
    heroGear.textContent = nextTier.title;
    nextStageOverlay.classList.remove("hidden");
  }
}

function renderBattleLoop(now = performance.now()) {
  const isCutscene = gameState === "levelup_cutscene" || gameState === "levelup_ready";
  animTick += isCutscene ? 0.65 : 1;
  if (gameState === "start") renderHeroSelectionPreviews();
  if (gameState === "playing" && !isPaused) scrollX = (scrollX + 0.65) % 4000;
  if (gameState === "levelup_cutscene") updateLevelUpCutsceneFrame(now);
  if (monsterHitTimer > 0 && --monsterHitTimer === 0) monsterHitIndex = -1;

  battleCtx.clearRect(0, 0, pixelW, PIXEL_H);
  const stageIdx = Math.min(ASSET_PATHS.monsters.length - 1, currentStage - 1);
  const cfg = ASSET_PATHS.monsters[stageIdx];
  const theme = WORLD_THEMES[stageIdx];
  const displayTierIdx = isCutscene && (now - levelUpStartMs) >= LEVELUP_DURATION_MS * 0.52
    ? Math.min(TOTAL_STAGES - 1, currentStage)
    : currentStage - 1;
  const tier = HERO_TIERS[selectedHero][displayTierIdx];

  const grassTopY = PIXEL_H - 22;
  const grassBottomY = grassTopY + GRASS_THICKNESS;
  const heroGroundY = grassTopY + Math.round(GRASS_THICKNESS * 0.65);
  const heroH = 54 * heroScale;
  const heroWaistY = heroGroundY - heroH * 0.48;

  battleCtx.fillStyle = theme.sky;
  battleCtx.fillRect(0, 0, pixelW, grassTopY);

  const cloudSpan = 96;
  const cloudScroll = scrollX * 0.28;
  const cloudOffset = ((cloudScroll % cloudSpan) + cloudSpan) % cloudSpan;
  for (let cx = -cloudSpan - cloudOffset, idx = 0; cx < pixelW + cloudSpan; cx += cloudSpan, idx++) {
    const cy = 6 + (idx % 2) * 9;
    const sc = idx % 2 === 0 ? 1 : 0.82;
    drawPixelCloud(battleCtx, cx, cy, sc, theme.cloud, theme.cloudHi);
  }

  drawMountainLayer(battleCtx, pixelW, grassTopY, scrollX * 0.14, 110, 26, theme.mtnFar, 1);
  drawMountainLayer(battleCtx, pixelW, grassTopY, scrollX * 0.24, 78, 17, theme.mtnNear, 0);

  const tileSize = 14;
  const offsetGround = Math.floor(scrollX % tileSize);
  for (let x = -tileSize - offsetGround; x < pixelW + tileSize; x += tileSize) {
    battleCtx.fillStyle = theme.dirt;
    battleCtx.fillRect(x, grassBottomY, tileSize, PIXEL_H - grassBottomY);
    battleCtx.fillStyle = theme.grassTop;
    battleCtx.fillRect(x, grassTopY, tileSize, GRASS_THICKNESS);
  }

  const aliveIndices = monsterAlive.map((alive, idx) => (alive ? idx : -1)).filter((idx) => idx !== -1);
  const orderedIndices = [...aliveIndices].sort((a, b) => (monsterLayout[a]?.zOrder ?? a) - (monsterLayout[b]?.zOrder ?? b));
  const totalAlive = orderedIndices.length;
  const bottomRange = Math.max(12, PIXEL_H - grassTopY - 4) * getMonsterRangeScale(stageIdx);

  for (let drawOrder = 0; drawOrder < totalAlive; drawOrder++) {
    const mobIdx = orderedIndices[drawOrder];
    const rankFromTop = totalAlive - 1 - drawOrder;
    const ratio = totalAlive > 1 ? rankFromTop / (totalAlive - 1) : 0;

    const pos = getMonsterAnchor(mobIdx);
    const shadeAmount = Math.min(0.65, rankFromTop * 0.05);
    const layerScale = Math.max(0.5, 1 - rankFromTop * 0.02);
    const isImp = cfg.anchorMode === "waist";

    const layerY = grassTopY + 1 + (1 - ratio) * bottomRange;
    const baselineY = isImp
      ? heroWaistY - 5 + (1 - ratio) * 14 + Math.sin(animTick * 0.1 + mobIdx * 1.1) * cfg.jitterY
      : Math.round(layerY + (cfg.footAdjust ?? 0));

    const hitFlash = mobIdx === monsterHitIndex && monsterHitTimer > 0;
    const alpha = isCutscene ? 0.08 : 0.96;

    if (!drawMonsterFromAsset(battleCtx, stageIdx, pos.x, baselineY, 16, { isHit: hitFlash, tick: animTick + mobIdx * 6, shadeAmount, sizeScale: layerScale }, alpha)) {
      drawPixelMonster(battleCtx, stageIdx, pos.x, baselineY, 1.15 * layerScale, hitFlash, alpha, shadeAmount);
    }
  }

  if (gameState === "levelup_cutscene") {
    battleCtx.fillStyle = "rgba(2, 6, 15, 0.52)";
    battleCtx.fillRect(0, 0, pixelW, PIXEL_H);
    if (levelUpBeamAlpha > 0) {
      battleCtx.save();
      battleCtx.globalAlpha = Math.min(0.45, levelUpBeamAlpha);
      battleCtx.fillStyle = tier.aura;
      battleCtx.fillRect(Math.round(heroX) - 18, 0, 36, PIXEL_H);
      battleCtx.restore();
    }
  }

  const drawX = isCutscene ? Math.max(42, Math.min(pixelW - 42, heroX)) : selectedHero === "princess" ? HERO_BASE_X : Math.max(42, Math.min(pixelW - 120, heroX));
  drawHeroFromAsset(battleCtx, selectedHero, displayTierIdx, drawX, heroGroundY + heroYOffset, heroH, activeMotion, motionFrame, animTick);

  magicProjectiles = magicProjectiles.filter((m) => m.life > 0);
  for (const m of magicProjectiles) {
    battleCtx.save();
    battleCtx.globalAlpha = Math.max(0, Math.min(1, m.life));
    if (m.kind === "laser") { drawPixelLaser(battleCtx, m, animTick); m.progress = Math.min(1, (m.progress ?? 0.25) + 0.28); m.life -= 0.1; }
    else if (m.kind === "meteor") { drawPixelMeteor(battleCtx, m, animTick); m.x += (m.targetX - m.x) * 0.34; m.y += (m.targetY - m.y) * 0.34; m.life -= 0.075; }
    else { drawPixelFireball(battleCtx, m, animTick); m.x += (m.targetX - m.x) * 0.35; m.y += (m.targetY - m.y) * 0.35; m.life -= 0.085; }
    battleCtx.restore();
  }

  effects = effects.filter((e) => e.life > 0);
  for (const e of effects) {
    battleCtx.save();
    battleCtx.globalAlpha = Math.max(0, e.life) * 0.72;
    battleCtx.strokeStyle = e.color || "#fde047";
    battleCtx.beginPath();
    battleCtx.arc(e.x, e.y, Math.max(4, e.r), 0, Math.PI * 2);
    battleCtx.stroke();
    battleCtx.restore();
    e.r += e.type === "slam_ring" ? 3.8 : 2.6;
    e.life -= 0.075;
  }

  sparks = sparks.filter((p) => p.life > 0);
  for (const p of sparks) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.14; p.life -= p.decay;
    battleCtx.save();
    battleCtx.globalAlpha = Math.max(0, p.life);
    battleCtx.fillStyle = p.color;
    battleCtx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    battleCtx.restore();
  }

  if (gameState === "levelup_cutscene" && levelUpFlashAlpha > 0) {
    battleCtx.fillStyle = `rgba(255, 255, 255, ${levelUpFlashAlpha})`;
    battleCtx.fillRect(0, 0, pixelW, PIXEL_H);
  }

  requestAnimationFrame(renderBattleLoop);
}
requestAnimationFrame(renderBattleLoop);

const getAliveMonsterCount = () => monsterAlive.filter(Boolean).length;
function updateMonsterCountUI() {
  const alive = getAliveMonsterCount();
  stageMonsterBadge.textContent = `MON ${alive}/${MONSTERS_PER_STAGE}`;
}
function updateComboBadge() { comboBadge.textContent = comboCount >= 2 ? `${comboCount} COMBO` : ""; }
function triggerScreenShake() { appEl.classList.remove("shake"); void appEl.offsetWidth; appEl.classList.add("shake"); }
function triggerMissFlash() { appEl.classList.remove("miss-flash"); void appEl.offsetWidth; appEl.classList.add("miss-flash"); setTimeout(() => appEl.classList.remove("miss-flash"), 280); }

function performMonsterCounterAttack(onDone) {
  const attackerIdx = getTopLayerMonsterIndex();
  if (attackerIdx === -1) return onDone();
  const startPos = getMonsterAnchor(attackerIdx);
  const strikeX = HERO_BASE_X + 26, strikeY = PIXEL_H - 28;
  const lerp = (a, b, t) => a + (b - a) * t;
  fxText.style.color = "#f87171";
  fxText.textContent = "MISS!";
  const steps = [[0.18, -2, 0], [0.42, -5, 95], [0.68, -7, 190], [0.88, -4, 285]];
  for (const [t, yOff, delay] of steps) {
    setTimeout(() => { monsterOverridePos[attackerIdx] = { x: lerp(startPos.baseX, strikeX, t), y: startPos.baseY + yOff }; }, delay);
  }
  setTimeout(() => {
    monsterOverridePos[attackerIdx] = { x: strikeX, y: startPos.baseY };
    effects.push({ type: "slash", x: HERO_BASE_X, y: strikeY, r: 8, color: "#ef4444", life: 0.9 });
    spawnSparks(HERO_BASE_X, strikeY, ["#ef4444", "#fca5a5", "#7f1d1d"], 16);
    triggerScreenShake(); triggerMissFlash();
  }, 380);
  setTimeout(() => { delete monsterOverridePos[attackerIdx]; fxText.textContent = ""; onDone(); }, 640);
}

function performPrincessMagicSequence(tier, hitX, hitY, targetIdx, onDone) {
  let kind = "small_fire", label = "FIREBALL", colors = ["#fb923c", "#fde047", "#ffffff"], sparkCount = 18, speedBoost = 1;
  if (comboCount % 10 === 0) { kind = "meteor"; label = "METEOR!"; colors = ["#ef4444", "#f97316", "#fde047"]; sparkCount = 68; speedBoost = 1.65; }
  else if (comboCount % 6 === 0) { kind = "laser"; label = "BLUE LASER!"; colors = ["#38bdf8", "#0284c7", "#e0f2fe"]; sparkCount = 46; speedBoost = 1.35; }
  else if (comboCount % 3 === 0) { kind = "big_fire"; label = "MEGA FIRE!"; colors = ["#ef4444", "#fb923c", "#fde047"]; sparkCount = 34; speedBoost = 1.2; }

  activeMotion = kind !== "small_fire" ? "magic_skill" : "magic_cast";
  motionFrame = 0;
  fxText.style.color = kind === "laser" ? "#38bdf8" : "#fde047";
  fxText.textContent = `${label} CAST`;
  effects.push({ type: "magic_circle", x: HERO_BASE_X + 24, y: hitY - 4, r: 12, color: kind === "laser" ? "#38bdf8" : tier.aura, life: 1.0 });

  setTimeout(() => {
    motionFrame = 1; fxText.textContent = label;
    if (kind === "meteor") magicProjectiles.push({ kind: "meteor", x: hitX - 36, y: 2, targetX: hitX, targetY: hitY, life: 1.25 });
    else if (kind === "laser") magicProjectiles.push({ kind: "laser", x: HERO_BASE_X + 24, y: hitY - 4, targetX: hitX, targetY: hitY, progress: 0.25, life: 1.15 });
    else magicProjectiles.push({ kind, x: HERO_BASE_X + 24, y: hitY - 4, targetX: hitX, targetY: hitY, life: 1.15 });
  }, 140);

  setTimeout(() => {
    motionFrame = 2;
    monsterHitIndex = targetIdx; monsterHitTimer = kind === "meteor" ? 16 : 10;
    spawnSparks(hitX, hitY, colors, sparkCount, speedBoost);
    triggerScreenShake();
    if (targetIdx !== -1) monsterAlive[targetIdx] = false;
    updateMonsterCountUI();
  }, 300);

  setTimeout(() => { activeMotion = null; motionFrame = 0; fxText.textContent = ""; onDone(); }, 540);
}

function performAttackSequence(tier, hitX, hitY, targetIdx, isJumpSlam, motionType, onDone) {
  if (selectedHero === "princess") return performPrincessMagicSequence(tier, hitX, hitY, targetIdx, onDone);
  const labelMap = { h_slash: "H-SLASH", v_slash: "V-SLASH", shield_bash: "BASH!" };
  const rushX = Math.min(hitX - 34, pixelW * 0.56);

  if (isJumpSlam) {
    heroX = HERO_BASE_X + 8; heroYOffset = -12; activeMotion = "jump_slam"; motionFrame = 0;
    fxText.style.color = "#38bdf8"; fxText.textContent = "JUMP CHARGE!";
    setTimeout(() => { heroX = HERO_BASE_X + (rushX - HERO_BASE_X) * 0.45; heroYOffset = -32; motionFrame = 1; }, 110);
    setTimeout(() => { heroX = rushX; heroYOffset = -36; motionFrame = 2; }, 230);
    setTimeout(() => {
      heroYOffset = 4; motionFrame = 3;
      fxText.style.color = "#fef08a"; fxText.textContent = "MEGA JUMP SLAM!";
      monsterHitIndex = targetIdx; monsterHitTimer = 16;
      effects.push({ type: "slam_ring", x: hitX, y: hitY, r: 10, color: tier.aura, life: 1.1 });
      spawnSparks(hitX, hitY, [tier.aura, "#fde047", "#ffffff"], 64, 1.55);
      triggerScreenShake();
      if (targetIdx !== -1) monsterAlive[targetIdx] = false;
      updateMonsterCountUI();
    }, 340);
    setTimeout(() => { heroX = HERO_BASE_X; heroYOffset = 0; activeMotion = null; motionFrame = 0; fxText.textContent = ""; onDone(); }, 760);
    return;
  }

  heroX = HERO_BASE_X + 4; heroYOffset = -2; activeMotion = motionType; motionFrame = 0;
  fxText.style.color = "#cbd5e1"; fxText.textContent = `${labelMap[motionType]}...`;
  setTimeout(() => { heroX = rushX; heroYOffset = -3; motionFrame = 2; fxText.style.color = "#fef08a"; fxText.textContent = labelMap[motionType]; monsterHitIndex = targetIdx; monsterHitTimer = 9; spawnSparks(hitX, hitY, [tier.aura, "#fde047", "#ffffff"], 22, 1); triggerScreenShake(); if (targetIdx !== -1) monsterAlive[targetIdx] = false; updateMonsterCountUI(); }, 210);
  setTimeout(() => { heroX = HERO_BASE_X; heroYOffset = 0; activeMotion = null; motionFrame = 0; fxText.textContent = ""; onDone(); }, 520);
}

function startLevelUpCutscene(isAllClear) {
  clearInterval(timerId);
  levelUpPendingAllClear = isAllClear;
  levelUpBeamAlpha = levelUpFlashAlpha = 0;
  nextStageOverlay.classList.add("hidden");
  gameState = "levelup_cutscene";
  levelUpStartMs = performance.now();
  levelUpSparkTimer = 0; isAnimating = true;
}

nextStageOverlay.addEventListener("click", () => {
  if (gameState !== "levelup_ready") return;
  nextStageOverlay.classList.add("hidden");
  fxText.textContent = ""; isAnimating = false;
  if (levelUpPendingAllClear) return showResult("allClear");
  currentStage += 1; startStage();
});

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
function generateQuestion(level, stage) {
  const count = (level === 1 || level === 2) && stage > 4 ? 3 : 2;
  if (level === 1) { const nums = Array.from({ length: count }, () => randInt(1, 9)); return { text: nums.join(" + "), answer: nums.reduce((a, b) => a + b, 0) }; }
  if (level === 2) { const tails = Array.from({ length: count - 1 }, () => randInt(1, 7)); const tailSum = tails.reduce((a, b) => a + b, 0); const first = tailSum + randInt(0, 9); return { text: [first, ...tails].join(" - "), answer: first - tailSum }; }
  if (level === 3) { const a = randInt(1, 9), b = randInt(1, 9); return { text: `${a} × ${b}`, answer: a * b }; }
  const q = randInt(1, 9), d = randInt(2, 9);
  return { text: `${q * d} ÷ ${d}`, answer: q };
}

function buildStageQuestions(level, stage) {
  const list = [], seen = new Set();
  let guard = 0;
  while (list.length < MONSTERS_PER_STAGE && guard++ < 250) {
    const q = generateQuestion(level, stage);
    if (!seen.has(q.text)) { seen.add(q.text); list.push(q); }
  }
  while (list.length < MONSTERS_PER_STAGE) list.push(generateQuestion(level, stage));
  return list;
}

function updateTimeGaugeVisual() {
  const ratio = Math.max(0, Math.min(100, (timeLeft / STAGE_TIME_LIMIT) * 100));
  timeBar.style.width = `${ratio}%`;
  timeBar.style.backgroundColor = ratio > 50 ? "#22c55e" : ratio > 25 ? "#eab308" : "#ef4444";
}
function adjustTimePercent(deltaPercent) {
  timeLeft = Math.max(0, Math.min(STAGE_TIME_LIMIT, timeLeft + (STAGE_TIME_LIMIT * deltaPercent) / 100));
  updateTimeGaugeVisual();
}

function goHome() {
  clearInterval(timerId);
  stopResultLoop();
  isPaused = wasPausedBeforeConfirm = isAnimating = false;
  monsterOverridePos = {}; magicProjectiles = []; comboCount = attackCycleIndex = 0;
  devPanel?.classList.add("hidden");
  devToggleBtn?.classList.remove("active");
  setPauseVisualState(false); updateComboBadge();
  heroX = HERO_BASE_X; heroYOffset = 0; activeMotion = null; motionFrame = 0;
  gameState = "start"; fxText.textContent = "";
  nextStageOverlay.classList.add("hidden"); confirmScreen.classList.add("hidden"); resultScreen.classList.add("hidden"); titleScreen.classList.add("hidden"); subpageScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  renderHeroSelectionPreviews();
}

function openSubpage(title) {
  subpageTitle.textContent = title;
  startScreen.classList.add("hidden");
  subpageScreen.classList.remove("hidden");
}

renderTitleShowcase();
renderHeroSelectionPreviews();

titleScreen.addEventListener("click", () => {
  if (gameState === "title") {
    gameState = "start";
    titleScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
    preloadBattleAssets(false, selectedHero, currentStage).then(renderHeroSelectionPreviews);
    renderHeroSelectionPreviews();
  }
});
document.querySelectorAll("#hero-select .choice-btn").forEach((btn) => btn.addEventListener("click", () => {
  document.querySelectorAll("#hero-select .choice-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  selectedHero = btn.dataset.hero;
  preloadBattleAssets(false, selectedHero, currentStage).then(renderHeroSelectionPreviews);
}));
document.querySelectorAll("#level-select .choice-btn").forEach((btn) => btn.addEventListener("click", () => {
  document.querySelectorAll("#level-select .choice-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  selectedLevel = Number(btn.dataset.level);
}));
recordsBtn.addEventListener("click", () => openSubpage("TIME ATTACK RECORDS"));
questBtn.addEventListener("click", () => openSubpage("QUEST"));
subpageBackBtn.addEventListener("click", () => {
  subpageScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  renderHeroSelectionPreviews();
});
document.getElementById("start-btn").addEventListener("click", () => {
  currentStage = 1; comboCount = attackCycleIndex = 0;
  startScreen.classList.add("hidden"); resizeBattleCanvas();
  preloadBattleAssets(false, selectedHero, currentStage); startStage();
});
pauseBtn.addEventListener("click", () => { if (gameState !== "playing" || isAnimating) return; isPaused = !isPaused; setPauseVisualState(isPaused); });
quitBtn.addEventListener("click", () => { if (gameState !== "playing" || isAnimating) return; wasPausedBeforeConfirm = isPaused; isPaused = true; confirmScreen.classList.remove("hidden"); });
confirmYesBtn.addEventListener("click", () => { confirmScreen.classList.add("hidden"); wasPausedBeforeConfirm = false; goHome(); });
confirmNoBtn.addEventListener("click", () => { confirmScreen.classList.add("hidden"); isPaused = wasPausedBeforeConfirm; wasPausedBeforeConfirm = false; setPauseVisualState(isPaused); });

devToggleBtn?.addEventListener("click", () => {
  const isOpen = !devPanel.classList.toggle("hidden");
  devToggleBtn.classList.toggle("active", isOpen);
});

devPanel?.addEventListener("click", (e) => {
  const btn = e.target.closest(".dev-btn");
  if (!btn) return;
  const action = btn.dataset.dev;

  if (action === "stage-prev") {
    currentStage = Math.max(1, currentStage - 1);
    startStage();
  } else if (action === "stage-next") {
    currentStage = Math.min(TOTAL_STAGES, currentStage + 1);
    startStage();
  } else if (action === "hit-answer") {
    if (gameState !== "playing" || isAnimating) return;
    isPaused = false;
    setPauseVisualState(false);
    userInput = String(currentAnswer);
    updateScreen();
    checkAnswer();
  } else if (action === "stage-clear") {
    startLevelUpCutscene(currentStage >= TOTAL_STAGES);
  } else if (action === "time-up") {
    clearInterval(timerId);
    timeLeft = 0;
    updateTimeGaugeVisual();
    showResult("timeout");
  }
});

function startStage() {
  stopResultLoop();
  gameState = "playing"; questionIndex = 1; timeLeft = STAGE_TIME_LIMIT;
  isAnimating = isPaused = wasPausedBeforeConfirm = false; magicProjectiles = []; monsterOverridePos = {};
  setPauseVisualState(false); nextStageOverlay.classList.add("hidden");
  heroX = HERO_BASE_X; heroYOffset = 0; activeMotion = null; motionFrame = 0;
  monsterHitIndex = -1; monsterHitTimer = 0; fxText.textContent = "";
  heroGear.textContent = HERO_TIERS[selectedHero][currentStage - 1].title;
  monsterAlive = Array.from({ length: MONSTERS_PER_STAGE }, () => true);
  generateRandomMonsterLayout();
  updateMonsterCountUI(); updateComboBadge(); updateTimeGaugeVisual();
  stageQuestions = buildStageQuestions(selectedLevel, currentStage);
  loadNewQuestion(); startTimer();
  if (hasMissingAssets()) preloadBattleAssets(false, selectedHero, currentStage);
}

function startTimer() {
  clearInterval(timerId);
  timerId = setInterval(() => {
    if (gameState !== "playing" || isPaused) return;
    timeLeft -= 0.1; updateTimeGaugeVisual();
    if (timeLeft <= 0) { timeLeft = 0; updateTimeGaugeVisual(); clearInterval(timerId); showResult("timeout"); }
  }, 100);
}

function loadNewQuestion() {
  const q = stageQuestions[questionIndex - 1] || generateQuestion(selectedLevel, currentStage);
  currentQuestionText = q.text; currentAnswer = q.answer; userInput = ""; updateScreen();
}

function renderQuestionList() {
  questionListEl.innerHTML = stageQuestions.map((q, idx) => {
    const num = idx + 1;
    let cls = "q-item", suffix = "?";
    if (num < questionIndex) { cls += " done"; suffix = `${q.answer}`; }
    else if (num === questionIndex) { cls += " current"; suffix = userInput === "" ? "?" : userInput; }
    return `<li class="${cls}">${q.text} = ${suffix}</li>`;
  }).join("");
}

function updateScreen() {
  const levelSymbols = ["", "+", "-", "×", "÷"];
  stageInfo.textContent = `${levelSymbols[selectedLevel]} · STG ${currentStage}/${TOTAL_STAGES} · Q ${questionIndex}/${MONSTERS_PER_STAGE}`;
  updateMonsterCountUI();
  progressDots.innerHTML = Array.from({ length: MONSTERS_PER_STAGE }, (_, i) => `<span class="${i + 1 < questionIndex ? "dot done" : i + 1 === questionIndex ? "dot current" : "dot"}"></span>`).join("");
  questionDisplay.innerHTML = `${currentQuestionText} = <span id="answer-box">${userInput === "" ? "?" : userInput}</span>`;
  renderQuestionList();
}

function checkAnswer() {
  if (gameState !== "playing" || isPaused || isAnimating || userInput === "") return;
  isAnimating = true;
  const isCorrect = Number(userInput) === currentAnswer;
  const tier = HERO_TIERS[selectedHero][currentStage - 1];

  if (!isCorrect) {
    comboCount = 0; updateComboBadge(); adjustTimePercent(-5);
    performMonsterCounterAttack(() => { isAnimating = false; userInput = ""; updateScreen(); });
    return;
  }

  comboCount += 1; updateComboBadge();
  const isJumpSlam = comboCount % JUMP_SLAM_COMBO === 0;
  adjustTimePercent(isJumpSlam ? 18 : 10);
  const motions = ["h_slash", "v_slash", "shield_bash"];
  const swarmCenter = getSwarmCenterAnchor();

  performAttackSequence(tier, swarmCenter.x, swarmCenter.y, swarmCenter.index, isJumpSlam, motions[attackCycleIndex++ % motions.length], () => {
    isAnimating = false;
    if (timeLeft <= 0) { clearInterval(timerId); showResult("timeout"); return; }
    if (questionIndex >= MONSTERS_PER_STAGE || getAliveMonsterCount() === 0) startLevelUpCutscene(currentStage >= TOTAL_STAGES);
    else { questionIndex += 1; loadNewQuestion(); }
  });
}

function showResult(type) {
  gameState = "result"; resultScreen.classList.remove("hidden");
  if (type === "allClear") {
    const finalTier = HERO_TIERS[selectedHero][TOTAL_STAGES - 1];
    resultIcon.textContent = "🏆"; resultTitle.textContent = "ALL CLEAR!"; resultDesc.textContent = `${finalTier.title} MAX`;
    startResultLoop(selectedHero, TOTAL_STAGES - 1, false);
    nextBtn.innerHTML = `<span class="cta-icon">⌂</span><span class="cta-sub">HOME</span>`; homeBtn.classList.add("hidden"); nextBtn.onclick = () => goHome();
  } else {
    resultIcon.textContent = ""; resultTitle.textContent = "TIME UP!"; resultDesc.textContent = `STG ${currentStage} · ×${getAliveMonsterCount()}`;
    startResultLoop(selectedHero, currentStage - 1, true);
    nextBtn.innerHTML = `<span class="cta-icon">↻</span><span class="cta-sub">RETRY</span>`; homeBtn.classList.remove("hidden");
    nextBtn.onclick = () => { resultScreen.classList.add("hidden"); startStage(); }; homeBtn.onclick = () => goHome();
  }
}

document.querySelectorAll(".key-btn").forEach((btn) => btn.addEventListener("click", () => {
  if (gameState !== "playing" || isPaused || isAnimating) return;
  if (btn.classList.contains("submit-btn")) return checkAnswer();
  const label = btn.textContent.trim();
  if (label === "⌫") { userInput = userInput.slice(0, -1); updateScreen(); }
  else if (userInput.length < 3) { userInput += label; updateScreen(); }
}));

function bindPressFeedback() {
  const targets = document.querySelectorAll(".key-btn, .ctrl-btn, .choice-btn, .sub-action-btn, .primary-btn, .dev-pill-btn, .dev-btn");
  targets.forEach((el) => {
    const pressOn = () => el.classList.add("is-pressed");
    const pressOff = () => el.classList.remove("is-pressed");
    el.addEventListener("pointerdown", pressOn, { passive: true });
    el.addEventListener("pointerup", pressOff, { passive: true });
    el.addEventListener("pointercancel", pressOff, { passive: true });
    el.addEventListener("pointerleave", pressOff, { passive: true });
  });
}
bindPressFeedback();
