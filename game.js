// Math Hero - The Quest v2.3.0 (Stage Progress Bar & Mode Label Updated)

const APP_VERSION = "v2.3.0";
const TOTAL_STAGES = 6;
const BOSS_STAGE = 6;
const BOSS_MAX_HP = 10;
const STAGE_TIME_LIMIT = 60;
const MONSTERS_PER_STAGE = 10;
const JUMP_SLAM_COMBO = 5;
const LEVELUP_DURATION_MS = 5000;
const BOSS_FADE_MS = 2000;
const BOSS_VICTORY_MOVE_MS = 900;
const BOSS_DOPAMINE_HOLD_MS = 4000;
const STAGE_INTRO_DURATION_MS = 1150;
const GRASS_THICKNESS = 14;
const PIXEL_H = 144;
const HERO_BASE_X = 76;

const QUEST_STORAGE_KEY = "mathHeroQuestState_v1";
const MAX_STAMPS = 5;

const DAILY_QUESTS = [
  {
    id: "mul_boss_clear",
    ko: "곱셈모드의 보스를 클리어하자.",
    en: "Clear the boss in Multiplication mode.",
    ja: "かけ算モードのボスをクリアしよう。",
  },
];

const WEEKLY_QUESTS = [
  {
    id: "complete_stamps",
    ko: "스탬프를 완성하자.",
    en: "Complete all stamps.",
    ja: "スタンプをかんせいさせよう。",
  },
];

const DEV_NOTE_LINES = [
  "보스전(STG 6)도입완료.",
  "기사/공주 캐릭터 디자인, 모션 업데이트 완료.",
  "퀘스트 개발 완료.",
  "구구단 순차 학습용 모드 개발중.",
  "타임 어택 개발중.",
];

// 공주 lv1.png ~ lv6.png 전용 공통 설정 (4x4 16프레임, 원본 비율 유지 + 잘림 방지 + 12번 프레임 좌우 반전)
const PRINCESS_SHEET_BASE = {
  cols: 4,
  rows: 4,
  count: 16,
  insetXRatio: 0.01,
  insetYRatio: 0.01,
  drawScale: 1.0,
  footOffsetPx: 2,
  previewScale: 1.0,
  previewFootOffsetPx: 3,
  flipHitFrame: true,
};

const ASSET_PATHS = {
  knight: [
    { src: "./assets/knight/lv1.png", cols: 5, rows: 4, count: 20, drawScale: 1.0, footOffsetPx: 3 },
    { src: "./assets/knight/lv2.png", cols: 5, rows: 4, count: 20, drawScale: 1.0, footOffsetPx: 3 },
    { src: "./assets/knight/lv3.png", cols: 5, rows: 4, count: 20, drawScale: 1.0, footOffsetPx: 3 },
    { src: "./assets/knight/lv4.png", cols: 5, rows: 4, count: 20, drawScale: 1.0, footOffsetPx: 3 },
    { src: "./assets/knight/lv5.png", cols: 5, rows: 4, count: 20, drawScale: 1.0, footOffsetPx: 3 },
    { src: "./assets/knight/lv6.png", cols: 5, rows: 4, count: 20, drawScale: 1.0, footOffsetPx: 3 },
  ],
  princess: [
    { ...PRINCESS_SHEET_BASE, src: "./assets/princess/lv1.png" },
    { ...PRINCESS_SHEET_BASE, src: "./assets/princess/lv2.png" },
    { ...PRINCESS_SHEET_BASE, src: "./assets/princess/lv3.png" },
    { ...PRINCESS_SHEET_BASE, src: "./assets/princess/lv4.png" },
    { ...PRINCESS_SHEET_BASE, src: "./assets/princess/lv5.png" },
    { ...PRINCESS_SHEET_BASE, src: "./assets/princess/lv6.png" },
  ],
  monsters: [
    { src: "./assets/monsters/slime_sheet.png", cols: 5, rows: 1, count: 5, drawH: 72, yOffset: 4, footAdjust: 3, anchorMode: "ground", jitterY: 0 },
    { src: "./assets/monsters/goblin_sheet.png", cols: 2, rows: 3, count: 5, drawH: 57, yOffset: 2, footAdjust: 2, anchorMode: "ground", jitterY: 0 },
    { src: "./assets/monsters/golem_sheet.png", cols: 3, rows: 2, count: 5, drawH: 126, yOffset: 2, footAdjust: 2, anchorMode: "ground", jitterY: 0 },
    { src: "./assets/monsters/imp_sheet.png", cols: 5, rows: 1, count: 5, drawH: 72, yOffset: 0, footAdjust: 0, anchorMode: "waist", jitterY: 8 },
    { src: "./assets/monsters/lich_sheet.png", cols: 3, rows: 2, count: 5, drawH: 130, yOffset: 6, footAdjust: 4, anchorMode: "ground", jitterY: 0 },
  ],
  boss: {
    src: "./assets/monsters/dragon_sheet.png",
    cols: 3,
    rows: 3,
    count: 9,
    drawH: 117 * 1.25,
    yOffset: 3,
    footAdjust: 3,
  },
};

const HERO_TIERS = {
  knight: [
    { title: "Lv.1 NOVICE", aura: "#fde047" },
    { title: "Lv.2 BRONZE", aura: "#38bdf8" },
    { title: "Lv.3 SILVER", aura: "#22d3ee" },
    { title: "Lv.4 GOLDEN", aura: "#fb7185" },
    { title: "Lv.5 ROYAL ", aura: "#fef08a" },
    { title: "Lv.6 LEGEND", aura: "#f97316" },
  ],
  princess: [
    { title: "Lv.1 BLOSSM", aura: "#fb7185" },
    { title: "Lv.2 CORAL ", aura: "#fda4af" },
    { title: "Lv.3 SAPPHR", aura: "#7dd3fc" },
    { title: "Lv.4 VIOLET", aura: "#e879f9" },
    { title: "Lv.5 CELEST", aura: "#fde047" },
    { title: "Lv.6 STARLT", aura: "#c084fc" },
  ],
};

const WORLD_THEMES = [
  { sky: "#6b9ac4", cloud: "#e2e8f0", cloudHi: "#ffffff", mtnFar: "#4f779d", mtnNear: "#3b5d7e", grassTop: "#5cb838", dirt: "#8c5c38", dirtDark: "#694225" },
  { sky: "#1e293b", cloud: "#64748b", cloudHi: "#94a3b8", mtnFar: "#273549", mtnNear: "#1a2433", grassTop: "#3d7a5c", dirt: "#475569", dirtDark: "#273342" },
  { sky: "#56a0b8", cloud: "#e0f2fe", cloudHi: "#ffffff", mtnFar: "#3e7d94", mtnNear: "#2c5f73", grassTop: "#a5f3fc", dirt: "#3b6e8c", dirtDark: "#24475c" },
  { sky: "#4d1212", cloud: "#991b1b", cloudHi: "#dc2626", mtnFar: "#380d0d", mtnNear: "#260808", grassTop: "#b91c1c", dirt: "#5c2424", dirtDark: "#361212" },
  { sky: "#211238", cloud: "#6b4c9a", cloudHi: "#a78bfa", mtnFar: "#331e54", mtnNear: "#24143d", grassTop: "#c084fc", dirt: "#4b3869", dirtDark: "#2d2042" },
  { sky: "#2a090d", cloud: "#7f1d1d", cloudHi: "#f97316", mtnFar: "#450a0a", mtnNear: "#1c0609", grassTop: "#ea580c", dirt: "#3f1d24", dirtDark: "#1f0d12" },
];

const MONSTER_PALETTES = [
  { body: "#65a30d", eye: "#111827" },
  { body: "#64748b", eye: "#f87171" },
  { body: "#0284c7", eye: "#fef08a" },
  { body: "#dc2626", eye: "#fef08a" },
  { body: "#6d28d9", eye: "#4ade80" },
  { body: "#dc2626", eye: "#fde047" },
];

const loadedSheets = { knight: [], princess: [], monsters: [], boss: [] };

let assetLoadPromise = null;
let selectedHero = "knight", selectedLevel = 1, currentStage = 1, questionIndex = 1;
let stageQuestions = [], monsterAlive = [], monsterLayout = [], monsterOverridePos = {};
let bossHp = BOSS_MAX_HP, bossAnimMode = "walk", bossAttackFrame = 0, bossFadeAlpha = 1;
let bossDefeatStartMs = 0, bossVictoryStartMs = 0, bossDopamineTimerMs = 0, bossPeriodicBurstCount = 0, bossFinaleFireworkCount = 0;
let currentQuestionText = "", currentAnswer = 0, userInput = "", comboCount = 0, attackCycleIndex = 0;
let timeLeft = STAGE_TIME_LIMIT, timerId = null, isAnimating = false, isPaused = false, wasPausedBeforeConfirm = false;
let gameState = "title";
let resultHeroType = "knight", resultTierIdx = 0, resultIsTimeout = false, resultAnimId = 0;
let heroX = HERO_BASE_X, heroYOffset = 0, heroScale = 1, activeMotion = null, motionFrame = 0, lockedHeroFrame = null;
let levelUpUseNextTier = false, levelUpTitleUpdated = false, levelUpWinFireworkBeat = -1;
let levelUpJumpRingsFired = false, levelUpActionFxStep = -1, levelUpFountainTimerMs = -999, levelUpFireworkCount = 0;
let levelUpRankBannerActive = false, levelUpRankBannerStartMs = 0;
let stageIntroActive = false, stageIntroStartMs = 0, stageIntroPausedElapsedMs = 0, stageIntroLastNowMs = 0;
let levelUpStartMs = 0, levelUpReadyStartMs = 0, levelUpFlashAlpha = 0, levelUpBeamAlpha = 0, levelUpPendingAllClear = false;
let monsterHitIndex = -1, monsterHitTimer = 0, scrollX = 0, animTick = 0, pixelW = 420;
let sparks = [], effects = [], magicProjectiles = [];
let skillPopupTimer = null, bannerTimer = null;

// ==================== QUEST SYSTEM HELPERS ====================
function getLocalDayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getLocalWeekKey(date = new Date()) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diffToMonday);
  return getLocalDayKey(d);
}

function createDefaultQuestState() {
  return {
    dayKey: getLocalDayKey(),
    weekKey: getLocalWeekKey(),
    stamps: 0,
    daily: {},
    weekly: {},
  };
}

function loadQuestState() {
  let state;
  try {
    const raw = localStorage.getItem(QUEST_STORAGE_KEY);
    state = raw ? JSON.parse(raw) : createDefaultQuestState();
  } catch {
    state = createDefaultQuestState();
  }
  if (!state || typeof state !== "object") state = createDefaultQuestState();
  if (!state.daily || typeof state.daily !== "object") state.daily = {};
  if (!state.weekly || typeof state.weekly !== "object") state.weekly = {};
  if (typeof state.stamps !== "number") state.stamps = 0;

  return ensureQuestResets(state);
}

function saveQuestState(state) {
  try {
    localStorage.setItem(QUEST_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage 비활성 환경 무시
  }
}

function ensureQuestResets(state) {
  const nowDay = getLocalDayKey();
  const nowWeek = getLocalWeekKey();
  let changed = false;

  if (state.dayKey !== nowDay) {
    state.dayKey = nowDay;
    state.daily = {};
    changed = true;
  }

  if (state.weekKey !== nowWeek) {
    state.weekKey = nowWeek;
    state.weekly = {};
    state.stamps = 0;
    changed = true;
  }

  if (changed) saveQuestState(state);
  return state;
}

let questState = loadQuestState();

function completeDailyQuest(questId = "mul_boss_clear") {
  questState = ensureQuestResets(questState);
  questState.daily[questId] = true;
  questState.stamps = Math.min(MAX_STAMPS, questState.stamps + 1);
  if (questState.stamps >= MAX_STAMPS) {
    questState.weekly.complete_stamps = true;
  }
  saveQuestState(questState);
  renderQuestPage();
}

function resetDailyQuests() {
  questState = ensureQuestResets(questState);
  questState.stamps = Math.max(0, questState.stamps - 1);
  if (questState.stamps === 0) {
    questState.daily = {};
  }
  if (questState.stamps < MAX_STAMPS) {
    questState.weekly.complete_stamps = false;
  }
  saveQuestState(questState);
  renderQuestPage();
}

function completeWeeklyQuests() {
  questState = ensureQuestResets(questState);
  questState.stamps = MAX_STAMPS;
  WEEKLY_QUESTS.forEach((q) => {
    questState.weekly[q.id] = true;
  });
  saveQuestState(questState);
  renderQuestPage();
}

function resetWeeklyQuests() {
  questState = ensureQuestResets(questState);
  questState.stamps = 0;
  questState.weekly = {};
  saveQuestState(questState);
  renderQuestPage();
}

function renderQuestPage() {
  questState = ensureQuestResets(questState);

  document.querySelectorAll("#stamp-w-board .stamp-node").forEach((node) => {
    const idx = Number(node.dataset.stampIndex);
    node.classList.toggle("is-cleared", idx < questState.stamps);
  });

  const dailyListEl = document.getElementById("daily-quest-list");
  if (dailyListEl) {
    dailyListEl.innerHTML = DAILY_QUESTS.map((q) => {
      const done = Boolean(questState.daily[q.id]);
      return `
        <li class="quest-item${done ? " is-completed" : ""}">
          <span class="quest-checkbox" aria-hidden="true">${done ? "✓" : ""}</span>
          <div class="quest-texts">
            <span class="quest-text-line">${q.ko}</span>
            <span class="quest-text-line">${q.en}</span>
            <span class="quest-text-line">${q.ja}</span>
          </div>
        </li>
      `;
    }).join("");
  }

  const weeklyListEl = document.getElementById("weekly-quest-list");
  if (weeklyListEl) {
    weeklyListEl.innerHTML = WEEKLY_QUESTS.map((q) => {
      const done = Boolean(questState.weekly[q.id]);
      return `
        <li class="quest-item${done ? " is-completed" : ""}">
          <span class="quest-checkbox" aria-hidden="true">${done ? "✓" : ""}</span>
          <div class="quest-texts">
            <span class="quest-text-line">${q.ko}</span>
            <span class="quest-text-line">${q.en}</span>
            <span class="quest-text-line">${q.ja}</span>
          </div>
        </li>
      `;
    }).join("");
  }
}

function syncDevNote() {
  const noteEl =
    document.getElementById("dev-note") ||
    document.getElementById("developer-note") ||
    document.querySelector(".dev-note, .developer-note, [data-dev-note]");
  if (!noteEl) return;

  const listEl = noteEl.querySelector("ul, ol");
  if (listEl) {
    listEl.innerHTML = DEV_NOTE_LINES.map((line) => `<li>${line}</li>`).join("");
    return;
  }

  const heading = noteEl.querySelector("h1, h2, h3, h4, .dev-note-title, .note-title");
  if (heading) {
    const titleHtml = heading.outerHTML;
    noteEl.innerHTML = `${titleHtml}${DEV_NOTE_LINES.map((line) => `<div class="dev-note-line">${line}</div>`).join("")}`;
    return;
  }

  noteEl.innerHTML = DEV_NOTE_LINES.map((line) => `<div class="dev-note-line">${line}</div>`).join("");
}

function syncBottomVersionLabel() {
  document.querySelectorAll("#version-label, #app-version, #credit-version, #footer-version, .version-label, .version-badge, .footer-version, [data-version]")
    .forEach((el) => { el.textContent = APP_VERSION; });
  const creditEl = document.getElementById("game-footer-credit");
  if (creditEl) {
    creditEl.textContent = creditEl.textContent.replace(/\bv?\d+\.\d+\.\d+\b/, APP_VERSION);
  }
}

const isBossStage = (stage = currentStage) => stage === BOSS_STAGE;
const getStageTargetCount = (stage = currentStage) => (isBossStage(stage) ? BOSS_MAX_HP : MONSTERS_PER_STAGE);

function hasMissingAssets() {
  const heroOk = loadedSheets[selectedHero]?.some((slot) => Array.isArray(slot) && slot.length > 0);
  if (!heroOk) return true;
  if (isBossStage()) return !(loadedSheets.boss?.length > 0);
  const mobIdx = Math.max(0, Math.min(ASSET_PATHS.monsters.length - 1, currentStage - 1));
  return !(loadedSheets.monsters[mobIdx]?.length > 0);
}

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

function clearOuterWhiteBackground(canvas, threshold = 246) {
  const ctx = canvas.getContext("2d");
  const { width: w, height: h } = canvas;
  if (w <= 0 || h <= 0) return canvas;

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const isBgWhite = (pxIdx) => {
    const i = pxIdx * 4;
    const a = data[i + 3];
    if (a <= 4) return true;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    return r >= threshold && g >= threshold && b >= threshold;
  };

  const enqueue = (x, y) => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const idx = y * w + x;
    if (visited[idx]) return;
    if (!isBgWhite(idx)) return;
    visited[idx] = 1;
    queue[tail++] = idx;
  };

  for (let x = 0; x < w; x++) {
    enqueue(x, 0);
    enqueue(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueue(0, y);
    enqueue(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    data[idx * 4 + 3] = 0;
    enqueue(x + 1, y);
    enqueue(x - 1, y);
    enqueue(x, y + 1);
    enqueue(x, y - 1);
  }

  ctx.putImageData(imgData, 0, 0);
  return canvas;
}

function trimTransparentBounds(canvas, pad = 1) {
  const ctx = canvas.getContext("2d");
  const { width: w, height: h } = canvas;
  const { data } = ctx.getImageData(0, 0, w, h);

  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const alpha = data[(y * w + x) * 4 + 3];
      if (alpha > 8) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) return canvas;

  const sx = Math.max(0, minX - pad);
  const sy = Math.max(0, minY - pad);
  const ex = Math.min(w, maxX + pad + 1);
  const ey = Math.min(h, maxY + pad + 1);
  const tw = Math.max(1, ex - sx);
  const th = Math.max(1, ey - sy);

  const trimmed = document.createElement("canvas");
  trimmed.width = tw;
  trimmed.height = th;
  const tctx = trimmed.getContext("2d");
  tctx.imageSmoothingEnabled = false;
  tctx.drawImage(canvas, sx, sy, tw, th, 0, 0, tw, th);
  return trimmed;
}

function sliceGridFrames(img, cols, rows, maxFrames, options = {}) {
  const sw = img.naturalWidth || img.width;
  const sh = img.naturalHeight || img.height;
  const cellW = sw / cols;
  const cellH = sh / rows;
  const insetX = Math.max(0, Math.min(0.25, options.insetXRatio ?? 0));
  const insetY = Math.max(0, Math.min(0.25, options.insetYRatio ?? 0));
  const stripWhiteBg = Boolean(options.stripWhiteBg);
  const trimBounds = options.trimBounds !== false;
  const frames = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (frames.length >= maxFrames) break;
      const rawX = c * cellW;
      const rawY = r * cellH;
      const nextX = (c + 1) * cellW;
      const nextY = (r + 1) * cellH;

      const padX = cellW * insetX;
      const padY = cellH * insetY;

      const sx = Math.max(0, Math.round(rawX + padX));
      const sy = Math.max(0, Math.round(rawY + padY));
      const ex = Math.min(sw, Math.round(nextX - padX));
      const ey = Math.min(sh, Math.round(nextY - padY));
      const cw = Math.max(1, ex - sx);
      const ch = Math.max(1, ey - sy);

      let frame = document.createElement("canvas");
      frame.width = cw;
      frame.height = ch;
      const fctx = frame.getContext("2d");
      fctx.imageSmoothingEnabled = false;
      fctx.drawImage(img, sx, sy, cw, ch, 0, 0, cw, ch);

      if (stripWhiteBg) {
        clearOuterWhiteBackground(frame);
      }
      if (trimBounds) {
        frame = trimTransparentBounds(frame, 1);
      }

      frames.push(frame);
    }
  }
  return frames;
}

async function loadOneHeroSlot(role, idx, force = false) {
  if (!force && loadedSheets[role][idx]?.length) return;
  const spec = ASSET_PATHS[role][idx];
  if (!spec) return;
  const img = await loadImagePromise(typeof spec === "string" ? spec : spec.src);
  if (img) {
    loadedSheets[role][idx] = sliceGridFrames(
      img,
      spec.cols || (role === "princess" ? 4 : 5),
      spec.rows || 4,
      spec.count || (role === "princess" ? 16 : 20),
      {
        insetXRatio: spec.insetXRatio ?? 0,
        insetYRatio: spec.insetYRatio ?? 0,
        stripWhiteBg: role === "princess",
        trimBounds: true,
      }
    );
  }
}

async function loadOneMonsterSlot(idx, force = false) {
  if (!force && loadedSheets.monsters[idx]?.length) return;
  const cfg = ASSET_PATHS.monsters[idx];
  const img = await loadImagePromise(cfg.src);
  if (img) loadedSheets.monsters[idx] = sliceGridFrames(img, cfg.cols, cfg.rows, cfg.count);
}

async function loadBossSlot(force = false) {
  if (!force && loadedSheets.boss?.length) return;
  const cfg = ASSET_PATHS.boss;
  const img = await loadImagePromise(cfg.src);
  if (img) loadedSheets.boss = sliceGridFrames(img, cfg.cols, cfg.rows, cfg.count);
}

async function preloadBattleAssets(force = false, priorityHero = "knight", priorityStage = 1) {
  if (assetLoadPromise && !force) return assetLoadPromise;

  assetLoadPromise = (async () => {
    const stageIdx = Math.max(0, Math.min(ASSET_PATHS.monsters.length - 1, priorityStage - 1));
    const priorityHeroIdx = Math.max(0, Math.min(ASSET_PATHS[priorityHero].length - 1, priorityStage - 1));
    await Promise.all([
      loadOneHeroSlot("knight", 0, force),
      loadOneHeroSlot("princess", 0, force),
      loadOneHeroSlot(priorityHero, priorityHeroIdx, force),
      priorityStage === BOSS_STAGE ? loadBossSlot(force) : loadOneMonsterSlot(stageIdx, force),
    ]);

    const restTasks = [() => loadBossSlot(force)];
    for (let i = 0; i < ASSET_PATHS.knight.length; i++) {
      if (!(priorityHero === "knight" && i === priorityHeroIdx)) restTasks.push(() => loadOneHeroSlot("knight", i, force));
    }
    for (let i = 0; i < ASSET_PATHS.princess.length; i++) {
      if (!(priorityHero === "princess" && i === priorityHeroIdx)) restTasks.push(() => loadOneHeroSlot("princess", i, force));
    }
    for (let i = 0; i < ASSET_PATHS.monsters.length; i++) {
      if (priorityStage === BOSS_STAGE || i !== stageIdx) restTasks.push(() => loadOneMonsterSlot(i, force));
    }
    for (let i = 0; i < restTasks.length; i += 3) {
      await Promise.all(restTasks.slice(i, i + 3).map((fn) => fn()));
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
  const clampedIdx = Math.max(0, Math.min(list.length - 1, tierIdx));
  for (let i = clampedIdx; i >= 0; i--) {
    if (list[i]?.length > 0) return list[i];
  }
  return list.find((f) => f?.length > 0) || null;
}

function getHeroSpec(role, tierIdx) {
  return ASSET_PATHS[role]?.[Math.max(0, Math.min((ASSET_PATHS[role]?.length || 1) - 1, tierIdx))] || {};
}

function resolveHeroFrameEntry(role, tierIdx, motion, frame, tick) {
  const frames = getHeroFramesSafe(role, tierIdx);
  if (!frames || frames.length === 0) return null;

  const spec = getHeroSpec(role, tierIdx);
  const clampIdx = (idx) => Math.max(0, Math.min(frames.length - 1, idx));

  if (typeof lockedHeroFrame === "number") {
    const idx = clampIdx(lockedHeroFrame);
    return { sprite: frames[idx], flipX: role === "princess" && spec.flipHitFrame !== false && idx === 11 };
  }

  if (role === "princess") {
    if (motion === "enter") {
      const enterMap = [2, 3];
      return { sprite: frames[clampIdx(enterMap[Math.floor(tick / 6) % enterMap.length])], flipX: false };
    }
    if (motion === "exit" || motion === "run") {
      const exitMap = [2, 3];
      return { sprite: frames[clampIdx(exitMap[Math.floor(tick / 6) % exitMap.length])], flipX: false };
    }
    if (motion === "hit") {
      return { sprite: frames[clampIdx(11)], flipX: spec.flipHitFrame !== false };
    }
    if (motion === "timeout_pose") {
      const timeoutMap = [4, 5];
      return { sprite: frames[clampIdx(timeoutMap[Math.floor(tick / 14) % timeoutMap.length])], flipX: false };
    }
    if (motion === "victory" || motion === "evolved_pose") {
      const winMap = [6, 7];
      return { sprite: frames[clampIdx(winMap[Math.floor(tick / 10) % winMap.length])], flipX: false };
    }
    if (motion === "magic_skill") {
      const skillMap = [12, 13, 14, 15];
      return { sprite: frames[clampIdx(skillMap[Math.min(skillMap.length - 1, Math.max(0, frame))])], flipX: false };
    }
    if (motion === "magic_cast") {
      const atkMap = [8, 9, 10];
      return { sprite: frames[clampIdx(atkMap[Math.min(atkMap.length - 1, Math.max(0, frame))])], flipX: false };
    }
    const idleMap = [0, 1];
    return { sprite: frames[clampIdx(idleMap[Math.floor(tick / 11) % idleMap.length])], flipX: false };
  }

  if (motion === "victory" || motion === "evolved_pose") {
    const winMap = [4, 9];
    return { sprite: frames[winMap[Math.floor(tick / 12) % winMap.length] % frames.length], flipX: false };
  }
  if (motion === "hit") return { sprite: frames[14 % frames.length], flipX: false };
  if (motion === "timeout_pose") {
    const timeoutMap = [7, 8];
    return { sprite: frames[timeoutMap[Math.floor(tick / 14) % timeoutMap.length] % frames.length], flipX: false };
  }
  if (motion === "run") {
    const runMap = [2, 3];
    return { sprite: frames[runMap[Math.floor(tick / 7) % runMap.length] % frames.length], flipX: false };
  }
  if (motion === "back_jump_return") return { sprite: frames[Math.min(frames.length - 1, 19)], flipX: false };
  if (motion === "basic_attack") {
    const atkMap = [5, 6];
    return { sprite: frames[atkMap[frame % atkMap.length] % frames.length], flipX: false };
  }
  if (motion === "thrust_dash") {
    const dashMap = [10, 11, 12, 13, 19];
    return { sprite: frames[dashMap[frame % dashMap.length] % frames.length], flipX: false };
  }
  if (motion === "jump_slam") {
    const slamMap = [10, 15, 16, 17, 18, 19];
    return { sprite: frames[slamMap[frame % slamMap.length] % frames.length], flipX: false };
  }

  const idleMap = [0, 1];
  return { sprite: frames[idleMap[Math.floor(tick / 11) % idleMap.length] % frames.length], flipX: false };
}

function drawCleanSprite(ctx, sprite, dx, dy, dw, dh, alpha = 1, isHit = false, flipX = false) {
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = alpha;
  const rx = Math.round(dx);
  const ry = Math.round(dy);
  const rw = Math.max(1, Math.round(dw));
  const rh = Math.max(1, Math.round(dh));

  if (flipX) {
    ctx.translate(rx + rw, ry);
    ctx.scale(-1, 1);
    ctx.drawImage(sprite, 0, 0, rw, rh);
    if (isHit) {
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.45 * alpha;
      ctx.drawImage(sprite, 0, 0, rw, rh);
    }
  } else {
    ctx.drawImage(sprite, rx, ry, rw, rh);
    if (isHit) {
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.45 * alpha;
      ctx.drawImage(sprite, rx, ry, rw, rh);
    }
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

function drawHeroFromAsset(ctx, role, tierIdx, anchorX, groundY, targetH, motion, frame, tick, alpha = 1) {
  const entry = resolveHeroFrameEntry(role, tierIdx, motion, frame, tick);
  if (!entry?.sprite) {
    drawPixelHeroFallback(ctx, role, tierIdx, anchorX, groundY, targetH, alpha);
    return false;
  }
  const { sprite, flipX } = entry;
  const spec = getHeroSpec(role, tierIdx);
  const sheetScale = spec.drawScale ?? 1;
  const footOffset = spec.footOffsetPx ?? 0;

  const aspect = Math.max(0.25, sprite.width / Math.max(1, sprite.height));
  const maxWidth = role === "princess" ? targetH * 1.15 : targetH * 1.35;
  let dh = targetH * sheetScale;
  let dw = dh * aspect;
  if (dw > maxWidth) {
    dw = maxWidth;
    dh = dw / aspect;
  }

  const topLimit = 6;
  const bottomLimit = PIXEL_H - 4;
  let dy = groundY - dh + footOffset;
  if (dy < topLimit) {
    const availH = Math.max(12, bottomLimit - topLimit);
    const fitRatio = availH / Math.max(1, dh);
    dh *= fitRatio;
    dw *= fitRatio;
    dy = topLimit;
  }

  const dx = anchorX - dw * 0.5;
  drawCleanSprite(ctx, sprite, dx, dy, dw, dh, alpha, false, flipX);
  return true;
}

function drawMonsterFromAsset(ctx, stageIdx, anchorX, baselineY, state, alpha = 1) {
  const frames = loadedSheets.monsters?.[stageIdx];
  if (!frames || frames.length === 0) return false;
  const sprite = state.isHit
    ? frames[frames.length - 1]
    : frames[Math.floor(state.tick / 12) % Math.min(2, frames.length)];
  const cfg = ASSET_PATHS.monsters[stageIdx] || { drawH: 60, yOffset: 0, anchorMode: "ground" };

  const safeSpriteH = Math.max(12, sprite.height || 12);
  const sizeScale = Math.max(0.5, Math.min(1.35, state.sizeScale ?? 1));
  const scale = (cfg.drawH * sizeScale) / safeSpriteH;

  const dw = Math.max(1, Math.round(sprite.width * scale));
  const dh = Math.max(1, Math.round(sprite.height * scale));
  const dx = Math.round(anchorX - dw * 0.5);
  const dy = cfg.anchorMode === "waist"
    ? Math.round(baselineY - dh * 0.5 + (cfg.yOffset ?? 0))
    : Math.round(baselineY - dh + (cfg.yOffset ?? 0));
  drawCleanSprite(ctx, sprite, dx, dy, dw, dh, alpha, state.isHit);
  return true;
}

function drawBossDragon(ctx, anchorX, baselineY, state, alpha = 1) {
  const frames = loadedSheets.boss;
  const cfg = ASSET_PATHS.boss;
  const safeSpriteH = Math.max(12, frames?.[0]?.height || 96);
  const scale = cfg.drawH / safeSpriteH;

  let sprite = null;
  if (frames?.length) {
    if (state.mode === "dying") sprite = frames[Math.min(frames.length - 1, 8)];
    else if (state.mode === "hit") sprite = frames[Math.min(frames.length - 1, 6 + (Math.floor(state.tick / 6) % 3))];
    else if (state.mode === "attack") sprite = frames[Math.min(frames.length - 1, 3 + (state.attackFrame % 3))];
    else sprite = frames[Math.floor(state.tick / 10) % 3];
  }

  if (!sprite) {
    drawPixelMonster(ctx, 5, anchorX, baselineY, 3.2, state.isHit, alpha);
    return;
  }

  const dw = Math.max(1, Math.round(sprite.width * scale));
  const dh = Math.max(1, Math.round(sprite.height * scale));
  const dx = Math.round(anchorX - dw * 0.5);
  const dy = Math.round(baselineY - dh + (cfg.yOffset ?? 0));
  drawCleanSprite(ctx, sprite, dx, dy, dw, dh, alpha, state.isHit);
}

function drawPixelMonster(ctx, stageIdx, anchorX, groundY, scale, hitFlash, alpha = 1) {
  const pal = MONSTER_PALETTES[stageIdx % MONSTER_PALETTES.length];
  const w = Math.round(18 * scale);
  const h = Math.round(16 * scale);
  const px = Math.round(anchorX - w * 0.5);
  const py = Math.round(groundY - h);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "rgba(8, 10, 18, 0.75)";
  ctx.lineWidth = 1;
  ctx.strokeRect(px - 0.5, py - 0.5, w + 1, h + 1);
  ctx.fillStyle = hitFlash ? "#ffffff" : pal.body;
  ctx.fillRect(px, py, w, h);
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

function drawMagicMissile(ctx, m) {
  const headX = Math.round(m.x);
  const headY = Math.round(m.y);
  const frameStep = (m.frameCount ?? 0) % 4;

  for (let t = 3; t >= 1; t--) {
    const gx = Math.round(headX - t * 9.5);
    const gy = Math.round(headY - (m.vy || 0) * t * 2.1);
    ctx.fillStyle = t === 1 ? "rgba(56, 189, 248, 0.55)" : "rgba(2, 132, 199, 0.35)";
    ctx.beginPath();
    ctx.arc(gx, gy, Math.max(2.5, 6.2 - t * 1.2), 0, Math.PI * 2);
    ctx.fill();
  }

  const r1 = 8 + (frameStep === 1 ? 0.6 : 0);
  const r2 = r1 * 0.75;
  const r3 = r2 * 0.75;
  const x2 = headX - (r1 * 0.5 + r2 * 0.5);
  const x3 = x2 - (r2 * 0.5 + r3 * 0.5);

  const orbs = [
    { x: x3, y: headY, r: r3, outer: "#0284c7", mid: "#38bdf8", core: "#e0f2fe" },
    { x: x2, y: headY, r: r2, outer: "#0369a1", mid: "#38bdf8", core: "#f0f9ff" },
    { x: headX, y: headY, r: r1, outer: "#1d4ed8", mid: "#38bdf8", core: "#ffffff" },
  ];

  for (const orb of orbs) {
    ctx.fillStyle = orb.outer;
    ctx.beginPath();
    ctx.arc(orb.x, orb.y, orb.r + 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = orb.mid;
    ctx.beginPath();
    ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = orb.core;
    ctx.beginPath();
    ctx.arc(orb.x + orb.r * 0.2, orb.y - orb.r * 0.15, Math.max(1.8, orb.r * 0.42), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawPixelFireball(ctx, m) {
  const isMega = m.kind === "big_fire" || m.kind === "boss_fire";
  const x = Math.round(m.x);
  const y = Math.round(m.y);
  const frameStep = (m.frameCount ?? 0) % 4;
  const r = (isMega ? 17 : 12.5) + (frameStep % 2 === 0 ? 1.8 : -0.9);
  const angle = Math.atan2(m.targetY - m.startY, m.targetX - m.startX);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  for (let i = 1; i <= (isMega ? 7 : 6); i++) {
    ctx.fillStyle = i % 3 === 0 ? "#991b1b" : i % 2 === 0 ? "#dc2626" : "#f97316";
    ctx.beginPath();
    ctx.arc(Math.round(x - cos * i * 9), Math.round(y - sin * i * 9), Math.max(3.5, Math.round(r * (0.68 - i * 0.05))), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = isMega ? "#fb923c" : "#f97316";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.arc(x + cos * 2, y + sin * 2, Math.max(4, r * 0.65), 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fffbeb";
  ctx.beginPath();
  ctx.arc(x + cos * 3.5, y + sin * 3.5, Math.max(3, r * 0.35), 0, Math.PI * 2);
  ctx.fill();
}

function drawPixelMeteor(ctx, m, tick) {
  const x = Math.round(m.x);
  const y = Math.round(m.y);
  const dx = m.targetX - m.startX;
  const dy = m.targetY - m.startY;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;

  ctx.fillStyle = "rgba(249, 115, 22, 0.28)";
  ctx.beginPath();
  ctx.arc(x, y, 36 + Math.sin(tick * 0.9) * 4, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 8; i >= 1; i--) {
    const dist = i * 9.5;
    const tx = x - ux * dist;
    const ty = y - uy * dist;
    const sideWave = Math.sin(tick * 0.85 + i * 1.2) * (3.5 + i * 0.6);
    ctx.fillStyle = i % 3 === 0 ? "#991b1b" : i % 2 === 0 ? "#dc2626" : "#f97316";
    ctx.beginPath();
    ctx.arc(Math.round(tx + nx * sideWave), Math.round(ty + ny * sideWave), Math.max(5, 25 - i * 2.4), 0, Math.PI * 2);
    ctx.fill();

    const fragSide = i % 2 === 0 ? 1 : -1;
    const fx = tx + nx * fragSide * (10 + i * 1.5);
    const fy = ty + ny * fragSide * (10 + i * 1.5);
    ctx.fillStyle = i % 2 === 0 ? "#fde047" : "#fb923c";
    ctx.fillRect(Math.round(fx), Math.round(fy), 4, 4);
  }

  ctx.fillStyle = "#ea580c";
  ctx.beginPath();
  ctx.arc(x, y, 29 + Math.sin(tick * 0.75) * 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#facc15";
  ctx.beginPath();
  ctx.arc(x + ux * 2, y + uy * 2, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#291408";
  ctx.beginPath();
  ctx.arc(x + ux * 3.5, y + uy * 3.5, 17, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#fb923c";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 7);
  ctx.lineTo(x + 3, y);
  ctx.lineTo(x + 10, y - 3);
  ctx.moveTo(x - 3, y + 9);
  ctx.lineTo(x + 4, y + 1.5);
  ctx.lineTo(x + 12, y + 7);
  ctx.stroke();

  ctx.fillStyle = "#451a03";
  ctx.beginPath();
  ctx.arc(x - 4.5, y - 3, 3.5, 0, Math.PI * 2);
  ctx.arc(x + 6, y + 4.5, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fffbeb";
  ctx.beginPath();
  ctx.arc(x + ux * 5, y + uy * 5, 4.8, 0, Math.PI * 2);
  ctx.fill();
}

function spawnSparks(px, py, colors, count = 26, speedBoost = 1) {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const spd = (1.8 + Math.random() * 5.2) * speedBoost;
    sparks.push({
      x: px, y: py,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 1.6 * speedBoost,
      size: Math.random() > 0.3 ? 5 : 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
      decay: 0.016 + Math.random() * 0.014,
    });
  }
}

function spawnBottomWideFountainSparks(colors, count = 16) {
  const bottomY = PIXEL_H - 10;
  for (let i = 0; i < count; i++) {
    const spawnX = Math.random() * pixelW;
    const normX = (spawnX / Math.max(1, pixelW)) * 2 - 1;
    const vx = normX * 2.4 + (Math.random() - 0.5) * 2.2;
    const vy = -(3.8 + Math.random() * 4.2);
    sparks.push({
      x: spawnX,
      y: bottomY,
      vx,
      vy,
      size: Math.random() > 0.35 ? 4 : 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1.05,
      decay: 0.02 + Math.random() * 0.014,
    });
  }
}

function triggerFullScreenFireworkBurst(burstIdx, auraColor) {
  const colRatios = [0.14, 0.86, 0.5, 0.28, 0.72];
  const rowRatios = [0.24, 0.28, 0.18, 0.34, 0.22];
  const fxX = Math.round(pixelW * colRatios[burstIdx % colRatios.length]);
  const fxY = Math.round(PIXEL_H * rowRatios[burstIdx % rowRatios.length]);
  const palette = [auraColor, "#fde047", "#fb7185", "#38bdf8", "#4ade80", "#ffffff"];

  spawnSparks(fxX, fxY, palette, 34, 1.65);
}

function clearLevelUpVisualEffects() {
  effects = [];
  sparks = [];
  levelUpBeamAlpha = 0;
  levelUpFlashAlpha = 0;
}

function drawLevelUpRankBanner(ctx, now, auraColor) {
  if (!levelUpRankBannerActive) return;
  const elapsed = Math.max(0, now - levelUpRankBannerStartMs);
  const bobY = Math.sin(elapsed * 0.011) * 4.5;
  const bx = Math.round(pixelW * 0.5);
  const by = Math.round(23 + bobY);

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "900 16px sans-serif";

  const text = "RANK UP";
  ctx.fillStyle = "#090d16";
  ctx.fillText(text, bx + 1.5, by + 1.5);

  ctx.strokeStyle = auraColor || "#f97316";
  ctx.lineWidth = 2.5;
  ctx.strokeText(text, bx, by);

  ctx.fillStyle = "#fde047";
  ctx.fillText(text, bx, by);
  ctx.restore();
}

const appEl = document.getElementById("app");
const titleScreen = document.getElementById("title-screen");
const titleCtx = document.getElementById("title-canvas").getContext("2d");
const startScreen = document.getElementById("start-screen");
const subpageScreen = document.getElementById("subpage-screen");
const subpageTitle = document.getElementById("subpage-title");
const recordsBtn = document.getElementById("records-btn");
const questBtn = document.getElementById("quest-btn");
const subpageBackBtn = document.getElementById("subpage-back-btn");
const questScreen = document.getElementById("quest-screen");
const questBackBtn = document.getElementById("quest-back-btn");
const questDevToggleBtn = document.getElementById("quest-dev-toggle-btn");
const questDevPanel = document.getElementById("quest-dev-panel");
const confirmScreen = document.getElementById("confirm-screen");
const confirmYesBtn = document.getElementById("confirm-yes-btn");
const confirmNoBtn = document.getElementById("confirm-no-btn");
const nextStageOverlay = document.getElementById("next-stage-overlay");
const nextStagePrompt = document.getElementById("next-stage-prompt");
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
const stageBanner = document.getElementById("stage-banner");
const stageInfo = document.getElementById("stage-info");
const progressDots = document.getElementById("progress-dots");
const questionDisplay = document.getElementById("question-display");
const questionListEl = document.getElementById("question-list");
const pauseOverlay = document.getElementById("pause-overlay");
const questionCoverEl = document.getElementById("question-pause-cover");
const pauseDimBackdrop = document.getElementById("pause-dim-backdrop");

function showSkillPopup(label, color = "#fde047") {
  if (skillPopupTimer) clearTimeout(skillPopupTimer);
  fxText.style.transition = "none";
  fxText.style.opacity = "1";
  fxText.style.color = color;
  fxText.textContent = label;

  skillPopupTimer = setTimeout(() => {
    fxText.style.transition = "opacity 0.35s ease-out";
    fxText.style.opacity = "0";
    skillPopupTimer = setTimeout(() => {
      fxText.textContent = "";
      fxText.style.transition = "none";
      fxText.style.opacity = "0";
      skillPopupTimer = null;
    }, 350);
  }, 1450);
}

function clearSkillPopupImmediate() {
  if (skillPopupTimer) {
    clearTimeout(skillPopupTimer);
    skillPopupTimer = null;
  }
  fxText.style.transition = "none";
  fxText.style.opacity = "0";
  fxText.textContent = "";
}

function triggerStageBanner(stage) {
  if (bannerTimer) {
    clearTimeout(bannerTimer);
    bannerTimer = null;
  }
  stageBanner.classList.remove("hidden", "stage-normal-anim", "boss-stage-anim");
  void stageBanner.offsetWidth;

  if (stage === BOSS_STAGE) {
    stageBanner.textContent = "- BOSS STAGE -";
    stageBanner.classList.add("boss-stage-anim");
    bannerTimer = setTimeout(() => {
      stageBanner.classList.add("hidden");
      stageBanner.classList.remove("boss-stage-anim");
      bannerTimer = null;
    }, 3000);
  } else {
    stageBanner.textContent = `- STAGE ${stage} -`;
    stageBanner.classList.add("stage-normal-anim");
    bannerTimer = setTimeout(() => {
      stageBanner.classList.add("hidden");
      stageBanner.classList.remove("stage-normal-anim");
      bannerTimer = null;
    }, 4000);
  }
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
      drawPixelHeroFallback(
        ctx,
        role,
        0,
        size * 0.5,
        Math.min(size - 1, baselineY + (role === "knight" ? 6 : 0)),
        role === "knight" ? 86 : 78,
        1
      );
      return;
    }

    const spec = getHeroSpec(role, 0);
    const idlePair = [0, 1];
    const sprite = frames[idlePair[Math.floor(animTick / 12) % idlePair.length] % frames.length];
    const heroBoost = role === "knight"
      ? 1.21
      : (spec.previewScale ?? spec.drawScale ?? 1);
    const footOffset = role === "knight" ? 6 : (spec.previewFootOffsetPx ?? spec.footOffsetPx ?? 0);

    const maxW = size - 10;
    const maxH = size - 10;
    const baseScale = Math.min(maxW / Math.max(1, sprite.width), maxH / Math.max(1, sprite.height));
    const scale = Math.min(baseScale * heroBoost, maxH / Math.max(1, sprite.height));
    const dw = Math.max(1, Math.round(sprite.width * scale));
    const dh = Math.max(1, Math.round(sprite.height * scale));
    const dx = Math.round((size - dw) * 0.5);
    const dy = Math.max(2, Math.round(Math.min(size - 2, baselineY + footOffset) - dh));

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
  pixelW = Math.max(240, Math.round(PIXEL_H * (rect.width / Math.max(1, rect.height))));
  ensureCanvasSize(battleCanvas, pixelW, PIXEL_H);
  battleCtx.imageSmoothingEnabled = false;
  ensureCanvasSize(document.getElementById("title-canvas"), 240, 84);
  titleCtx.imageSmoothingEnabled = false;
  ensureCanvasSize(document.getElementById("result-canvas"), 210, 126);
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
  monsterLayout = orders.map((zOrder) => ({
    dx: -Math.round(Math.random() * 82),
    dyNorm: zOrder / denom,
    zOrder,
    fixedScale: 1,
  }));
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
  return Math.round(Math.pow(elapsed, 1.15) * Math.max(0, pixelW - 39 - (HERO_BASE_X + 57)));
}

function getMonsterRangeScale(stageIdx) {
  if (stageIdx === 2) return 0.75 * 1.5;
  if (stageIdx === 1 || stageIdx === 4) return 0.75;
  return 1;
}

function getMonsterAnchor(mobIdx) {
  const grassTopY = PIXEL_H - 33;
  const stageIdx = Math.min(ASSET_PATHS.monsters.length - 1, currentStage - 1);
  const bottomRange = Math.max(18, PIXEL_H - grassTopY - 6) * getMonsterRangeScale(stageIdx);
  const approachPx = getApproachOffset();
  const layout = monsterLayout[mobIdx] || { dx: -mobIdx * 6, dyNorm: 0.5, zOrder: mobIdx, fixedScale: 1 };
  const baseX = Math.min(pixelW - 21, Math.max(HERO_BASE_X + 57, pixelW - 39 - approachPx + layout.dx));
  const baseY = grassTopY + 1.5 + layout.dyNorm * bottomRange;
  const override = monsterOverridePos[mobIdx];
  return { x: override ? override.x : baseX, y: override ? override.y : baseY, baseX, baseY, layout };
}

function getBossAnchor() {
  const grassLineY = PIXEL_H - 33 + Math.round(GRASS_THICKNESS * 0.65);
  const bossX = Math.min(pixelW - 57, Math.max(HERO_BASE_X + 129, Math.round(pixelW * 0.63) + 30));
  return { x: bossX, y: grassLineY + (ASSET_PATHS.boss.footAdjust ?? 0) };
}

function getSwarmCenterAnchor() {
  if (isBossStage()) {
    const bossPos = getBossAnchor();
    return { x: bossPos.x - 15, y: bossPos.y - 39, index: 0 };
  }
  const topIdx = getTopLayerMonsterIndex();
  if (topIdx !== -1) {
    const pos = getMonsterAnchor(topIdx);
    return { x: pos.x, y: pos.y - 15, index: topIdx };
  }
  const grassLineY = PIXEL_H - 33 + Math.round(GRASS_THICKNESS * 0.65);
  return { x: Math.max(HERO_BASE_X + 57, pixelW - 39 - getApproachOffset()), y: grassLineY - 15, index: -1 };
}

function renderTitleShowcase() {
  titleCtx.clearRect(0, 0, 240, 84);
  titleCtx.fillStyle = "#0b1324";
  titleCtx.fillRect(0, 0, 240, 84);
  const symbols = [
    { ch: "+", color: "#fde047", bg: "#1e3a8a" },
    { ch: "−", color: "#38bdf8", bg: "#14532d" },
    { ch: "×", color: "#f472b6", bg: "#4c1d95" },
    { ch: "÷", color: "#86efac", bg: "#7c2d12" },
  ];
  symbols.forEach((item, idx) => {
    const x = 21 + idx * 52.5;
    const y = Math.round(19.5 + Math.sin(animTick * 0.08 + idx * 1.3) * 4.5);
    titleCtx.fillStyle = item.bg;
    titleCtx.fillRect(x, y, 39, 42);
    titleCtx.strokeStyle = item.color;
    titleCtx.lineWidth = 2;
    titleCtx.strokeRect(x + 1.5, y + 1.5, 36, 39);
    titleCtx.fillStyle = item.color;
    titleCtx.font = "900 27px sans-serif";
    titleCtx.textAlign = "center";
    titleCtx.textBaseline = "middle";
    titleCtx.fillText(item.ch, x + 19.5, y + 22.5);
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
  resultCtx.clearRect(0, 0, 210, 126);
  resultCtx.fillStyle = resultIsTimeout ? "#270c10" : theme.sky;
  resultCtx.fillRect(0, 0, 210, 126);
  resultCtx.fillStyle = theme.dirtDark;
  resultCtx.fillRect(0, 108, 210, 18);
  resultCtx.fillStyle = resultIsTimeout ? "#dc2626" : theme.grassTop;
  resultCtx.fillRect(0, 93, 210, GRASS_THICKNESS);

  if (resultIsTimeout) {
    drawHeroFromAsset(resultCtx, resultHeroType, resultTierIdx, 105, 102, 78, "timeout_pose", Math.floor(animTick / 16), animTick);
  } else {
    const bobY = Math.round(Math.sin(animTick * 0.14) * 3.3);
    drawHeroFromAsset(resultCtx, resultHeroType, resultTierIdx, 105, 103.5 + bobY, 72, "evolved_pose", Math.floor(animTick / 14), animTick);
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

function updateStageIntroRunFrame(now) {
  if (!stageIntroActive) return;
  if (gameState !== "playing" || (activeMotion !== "run" && activeMotion !== "enter")) {
    stageIntroActive = false;
    return;
  }
  if (isPaused) {
    stageIntroLastNowMs = now;
    heroX = Math.max(-42, Math.min(HERO_BASE_X, heroX));
    heroYOffset = 0;
    activeMotion = selectedHero === "princess" ? "enter" : "run";
    return;
  }

  if (stageIntroLastNowMs > 0) {
    stageIntroPausedElapsedMs += Math.max(0, now - stageIntroLastNowMs);
  }
  stageIntroLastNowMs = now;

  const startX = -42;
  const p = Math.min(1, stageIntroPausedElapsedMs / STAGE_INTRO_DURATION_MS);
  const easedP = 1 - Math.pow(1 - p, 1.15);
  heroX = startX + (HERO_BASE_X - startX) * easedP;
  heroYOffset = 0;
  activeMotion = selectedHero === "princess" ? "enter" : "run";

  if (p >= 1) {
    stageIntroActive = false;
    heroX = HERO_BASE_X;
    heroYOffset = 0;
    activeMotion = null;
    motionFrame = 0;
  }
}

function completeLevelUpCutsceneAndExit(now) {
  clearLevelUpVisualEffects();
  levelUpRankBannerActive = false;
  lockedHeroFrame = null;
  levelUpUseNextTier = true;
  heroYOffset = 0;
  heroScale = 1.04;
  activeMotion = selectedHero === "princess" ? "exit" : "run";
  gameState = "levelup_ready";
  levelUpReadyStartMs = now;
  nextStageOverlay.classList.add("hidden");
}

function updateLevelUpCutsceneFrame(now) {
  const elapsed = Math.max(0, now - levelUpStartMs);
  const nextTierIdx = Math.min(HERO_TIERS[selectedHero].length - 1, currentStage);
  const nextTier = HERO_TIERS[selectedHero][nextTierIdx];
  const centerX = Math.round(pixelW * 0.5);

  const moveEndMs = 600;
  const win3CycleMs = 450;
  const win3EndMs = moveEndMs + win3CycleMs * 3;
  const idle1CycleMs = 360;
  const idle1EndMs = win3EndMs + idle1CycleMs;
  const frame4StepMs = 90;
  const frame4EndMs = idle1EndMs + frame4StepMs;
  const jumpHoldMs = 1500;
  const jumpEndMs = frame4EndMs + jumpHoldMs;
  const postWin2EndMs = jumpEndMs + 900;
  const spinFrames = selectedHero === "princess" ? [12, 13, 14, 15, 12, 13, 14] : [5, 6, 11, 12, 16, 17, 18];
  const spinDurationMs = 2000;
  const postFrame9HoldMs = 1000;
  const spinEndMs = postWin2EndMs + spinDurationMs;
  const finalFrame9EndMs = spinEndMs + postFrame9HoldMs;

  lockedHeroFrame = null;

  if (elapsed < moveEndMs) {
    const k = elapsed / moveEndMs;
    levelUpUseNextTier = false;
    heroX = HERO_BASE_X + (centerX - HERO_BASE_X) * k;
    heroYOffset = 0;
    heroScale = 1;
    activeMotion = selectedHero === "princess" ? "enter" : "run";
    return;
  }

  if (elapsed < win3EndMs) {
    const winElapsed = elapsed - moveEndMs;
    const beatIndex = Math.floor(winElapsed / (win3CycleMs * 0.5));
    levelUpUseNextTier = false;
    heroX = centerX;
    heroYOffset = 0;
    heroScale = 1.03;
    activeMotion = "victory";
    lockedHeroFrame = selectedHero === "princess"
      ? (beatIndex % 2 === 0 ? 6 : 7)
      : (beatIndex % 2 === 0 ? 4 : 9);

    if (beatIndex !== levelUpWinFireworkBeat) {
      levelUpWinFireworkBeat = beatIndex;
      const burstOffsets = [
        [-24, -44],
        [24, -48],
        [0, -56],
      ];
      const [ox, oy] = burstOffsets[beatIndex % burstOffsets.length];
      spawnSparks(centerX + ox, PIXEL_H * 0.65 + oy, ["#fde047", "#fb7185", "#38bdf8", "#4ade80", "#ffffff"], 26, 1.45);
      effects.push({
        type: "slam_ring",
        x: centerX + ox,
        y: PIXEL_H * 0.65 + oy,
        r: 8,
        color: beatIndex % 2 === 0 ? "#fde047" : "#fb7185",
        expandSpeed: 4.8,
        lineWidth: 2.8,
        decay: 0.055,
        life: 1.05,
      });
      triggerScreenShake();
    }
    return;
  }

  if (elapsed < idle1EndMs) {
    clearLevelUpVisualEffects();
    const idleElapsed = elapsed - win3EndMs;
    levelUpUseNextTier = false;
    heroX = centerX;
    heroYOffset = 0;
    heroScale = 1.02;
    activeMotion = "idle";
    lockedHeroFrame = idleElapsed < idle1CycleMs * 0.5 ? 0 : 1;
    return;
  }

  if (elapsed < frame4EndMs) {
    levelUpUseNextTier = false;
    heroX = centerX;
    heroYOffset = -4;
    heroScale = 1.05;
    activeMotion = "victory";
    lockedHeroFrame = selectedHero === "princess" ? 6 : 4;
    return;
  }

  if (elapsed < jumpEndMs) {
    levelUpUseNextTier = true;
    if (!levelUpTitleUpdated) {
      levelUpTitleUpdated = true;
      heroGear.textContent = nextTier.title;
    }

    const holdElapsed = elapsed - frame4EndMs;
    heroX = centerX;
    heroYOffset = -24;
    heroScale = 1.1;
    activeMotion = "victory";
    lockedHeroFrame = selectedHero === "princess" ? 7 : 9;

    if (holdElapsed < 500) {
      levelUpBeamAlpha = 0;
      levelUpFlashAlpha = 0;
      return;
    }

    if (!levelUpJumpRingsFired) {
      levelUpJumpRingsFired = true;
      levelUpRankBannerActive = true;
      levelUpRankBannerStartMs = now;
      const heroGroundY = PIXEL_H - 33 + Math.round(GRASS_THICKNESS * 0.65);
      const airCenterY = heroGroundY + heroYOffset - 40.5 * heroScale;
      effects.push({
        type: "slam_ring",
        x: centerX,
        y: airCenterY,
        r: 8,
        color: nextTier.aura,
        expandSpeed: 2.6,
        lineWidth: 4.0,
        decay: 0.015,
        life: 1.05,
      });
      effects.push({
        type: "slam_ring",
        x: centerX,
        y: airCenterY,
        r: 16,
        color: "#fde047",
        expandSpeed: 3.5,
        lineWidth: 3.0,
        decay: 0.016,
        life: 1.0,
      });
      effects.push({
        type: "slam_ring",
        x: centerX,
        y: airCenterY,
        r: 24,
        color: "#ffffff",
        expandSpeed: 4.4,
        lineWidth: 2.2,
        decay: 0.018,
        life: 0.95,
      });
      levelUpFlashAlpha = 0.25;
      triggerScreenShake();
    }

    const activeBeamElapsed = holdElapsed - 500;
    levelUpBeamAlpha = Math.floor(activeBeamElapsed / 90) % 2 === 0 ? 0.62 : 0.16;
    return;
  }

  if (elapsed < postWin2EndMs) {
    effects = [];
    sparks = [];
    levelUpBeamAlpha = 0;
    levelUpFlashAlpha = 0;

    const postWinElapsed = elapsed - jumpEndMs;
    const cycleMs = 450;
    levelUpUseNextTier = true;
    heroX = centerX;
    heroYOffset = 0;
    heroScale = 1.06;
    activeMotion = "victory";
    lockedHeroFrame = selectedHero === "princess"
      ? ((postWinElapsed % cycleMs) < cycleMs * 0.5 ? 6 : 7)
      : ((postWinElapsed % cycleMs) < cycleMs * 0.5 ? 4 : 9);
    return;
  }

  if (elapsed < finalFrame9EndMs) {
    const finaleElapsed = elapsed - postWin2EndMs;
    const totalFinaleMs = spinDurationMs + postFrame9HoldMs;
    const isInSpin = finaleElapsed < spinDurationMs;
    const spinIdx = isInSpin
      ? Math.min(spinFrames.length - 1, Math.floor((finaleElapsed / spinDurationMs) * spinFrames.length))
      : spinFrames.length;

    levelUpUseNextTier = true;
    heroX = centerX;
    heroYOffset = 0;
    heroScale = isInSpin ? 1.05 : 1.08;
    activeMotion = isInSpin ? (selectedHero === "princess" ? "magic_skill" : "basic_attack") : "victory";
    lockedHeroFrame = isInSpin ? spinFrames[spinIdx] : (selectedHero === "princess" ? 7 : 9);

    const heroGroundY = PIXEL_H - 33 + Math.round(GRASS_THICKNESS * 0.65);
    const charCenterY = heroGroundY + heroYOffset - 40.5 * heroScale;
    const fullScreenRadius = Math.hypot(pixelW, PIXEL_H) * 0.72;

    if (spinIdx !== levelUpActionFxStep) {
      levelUpActionFxStep = spinIdx;
      const ringColors = ["#fde047", "#38bdf8", nextTier.aura, "#fb923c", "#fb7185", "#4ade80", "#ffffff", "#fde047"];
      const ringColor = ringColors[spinIdx % ringColors.length];
      effects.push({
        type: "slam_ring",
        x: centerX,
        y: charCenterY,
        r: 12,
        color: ringColor,
        expandSpeed: 13.5,
        lineWidth: 3.4,
        decay: 0.006,
        life: 1.0,
        persistent: true,
        maxR: fullScreenRadius,
      });
      triggerScreenShake();
    }

    const expectedFireworks = Math.min(
      5,
      Math.floor((finaleElapsed / totalFinaleMs) * 5) + 1
    );
    while (levelUpFireworkCount < expectedFireworks) {
      triggerFullScreenFireworkBurst(levelUpFireworkCount, nextTier.aura);
      levelUpFireworkCount += 1;
    }

    if (finaleElapsed - levelUpFountainTimerMs >= 45) {
      levelUpFountainTimerMs = finaleElapsed;
      spawnBottomWideFountainSparks([nextTier.aura, "#fde047", "#38bdf8", "#fb923c", "#fb7185", "#ffffff"], 18);
    }

    levelUpBeamAlpha = Math.floor(finaleElapsed / 85) % 2 === 0 ? 0.56 : 0.14;
    if (!isInSpin && finaleElapsed - spinDurationMs < 80) {
      levelUpFlashAlpha = 0.22;
    }
    return;
  }

  completeLevelUpCutsceneAndExit(now);
}

function updateLevelUpReadyExitFrame(now) {
  const centerX = Math.round(pixelW * 0.5);
  const exitTargetX = pixelW + 54;
  const exitDurationMs = 700;
  const elapsed = Math.max(0, now - levelUpReadyStartMs);
  const p = Math.min(1, elapsed / exitDurationMs);

  clearLevelUpVisualEffects();
  levelUpRankBannerActive = false;
  levelUpUseNextTier = true;
  lockedHeroFrame = null;
  heroX = centerX + (exitTargetX - centerX) * p;
  heroYOffset = 0;
  activeMotion = p < 1 ? (selectedHero === "princess" ? "exit" : "run") : null;

  if (p >= 1) {
    clearSkillPopupImmediate();
    lockedHeroFrame = null;
    levelUpUseNextTier = false;
    levelUpTitleUpdated = false;
    levelUpWinFireworkBeat = -1;
    levelUpJumpRingsFired = false;
    levelUpActionFxStep = -1;
    levelUpFountainTimerMs = -999;
    levelUpFireworkCount = 0;
    levelUpRankBannerActive = false;
    isAnimating = false;
    if (levelUpPendingAllClear) {
      showResult("allClear");
    } else {
      currentStage += 1;
      startStage();
    }
  }
}

function emitBossDopamineBurst(x, y, aura, count = 18, speedBoost = 1.35) {
  spawnSparks(x, y, [aura, "#fde047", "#38bdf8", "#fb923c"], count, speedBoost);
  effects.push({ type: "slam_ring", x, y: Math.min(PIXEL_H - 27, y + 15), r: 15, color: aura, life: 1.15 });
  triggerScreenShake();
}

function updateBossDefeatSequenceFrame(now) {
  const centerX = Math.round(pixelW * 0.5);
  const maxTierIdx = HERO_TIERS[selectedHero].length - 1;
  const maxTier = HERO_TIERS[selectedHero][maxTierIdx];
  bossAnimMode = "dying";
  levelUpFlashAlpha = 0;

  if (gameState === "boss_defeat_fade") {
    const elapsed = now - bossDefeatStartMs;
    const p = Math.min(1, elapsed / BOSS_FADE_MS);
    bossFadeAlpha = 1 - p;
    heroX = HERO_BASE_X;
    heroYOffset = 0;
    activeMotion = null;
    levelUpBeamAlpha = 0;

    if (elapsed >= BOSS_FADE_MS) {
      bossFadeAlpha = 0;
      gameState = "boss_victory_move";
      bossVictoryStartMs = now;
      bossDopamineTimerMs = -999;
      bossPeriodicBurstCount = 0;
      bossFinaleFireworkCount = 0;
    }
    return;
  }

  if (gameState === "boss_victory_move") {
    const moveElapsed = now - bossVictoryStartMs;
    const moveP = Math.min(1, moveElapsed / BOSS_VICTORY_MOVE_MS);
    heroX = HERO_BASE_X + (centerX - HERO_BASE_X) * moveP;
    heroYOffset = 0;
    activeMotion = moveP < 1 ? (selectedHero === "princess" ? "enter" : "run") : "evolved_pose";
    heroScale = 1 + moveP * 0.08;

    if (moveP < 1) {
      levelUpBeamAlpha = 0;
      return;
    }

    const postMoveElapsed = moveElapsed - BOSS_VICTORY_MOVE_MS;
    levelUpBeamAlpha = Math.floor(postMoveElapsed / 85) % 2 === 0 ? 0.56 : 0.14;

    const burstIntervalMs = 110;
    const maxPeriodicBursts = 5;
    const expectedPeriodicCount = Math.min(
      maxPeriodicBursts,
      Math.floor(postMoveElapsed / burstIntervalMs) + 1
    );
    while (bossPeriodicBurstCount < expectedPeriodicCount) {
      const burstOffsets = [
        [-22, -26],
        [22, -22],
        [-16, 6],
        [18, 4],
        [0, -14],
      ];
      const [ox, oy] = burstOffsets[bossPeriodicBurstCount % burstOffsets.length];
      emitBossDopamineBurst(centerX + ox, PIXEL_H * 0.5 + oy, maxTier.aura, 20, 1.5);
      bossPeriodicBurstCount += 1;
    }

    const rapidFinishMs = (maxPeriodicBursts - 1) * burstIntervalMs;
    if (postMoveElapsed >= rapidFinishMs) {
      const finaleElapsed = postMoveElapsed - rapidFinishMs;
      const fireworkIntervalMs = 520;
      const maxFireworks = 6;
      const expectedFireworks = Math.min(
        maxFireworks,
        Math.floor(finaleElapsed / fireworkIntervalMs) + 1
      );
      while (bossFinaleFireworkCount < expectedFireworks) {
        triggerFullScreenFireworkBurst(bossFinaleFireworkCount, maxTier.aura);
        bossFinaleFireworkCount += 1;
      }

      if (postMoveElapsed - bossDopamineTimerMs >= 45) {
        bossDopamineTimerMs = postMoveElapsed;
        spawnBottomWideFountainSparks([maxTier.aura, "#fde047", "#38bdf8", "#fb923c", "#fb7185", "#ffffff"], 18);
      }
    }

    if (postMoveElapsed >= BOSS_DOPAMINE_HOLD_MS) {
      heroX = centerX;
      heroYOffset = 0;
      heroScale = 1.08;
      activeMotion = "evolved_pose";
      levelUpBeamAlpha = 0;
      gameState = "boss_all_clear_ready";
      nextStagePrompt.textContent = "TAP FOR VICTORY";
      nextStageOverlay.classList.remove("hidden");
    }
  }
}

function stepLinearProjectile(m) {
  const dx = m.targetX - m.x;
  const dy = m.targetY - m.y;
  const dist = Math.hypot(dx, dy);
  const step = m.stepDist ?? 18;
  m.frameCount = (m.frameCount ?? 0) + 1;

  if (dist <= step) {
    m.x = m.targetX;
    m.y = m.targetY;
    m.arrived = true;
    return;
  }
  m.x += (dx / dist) * step;
  m.y += (dy / dist) * step;
}

function renderBattleLoop(now = performance.now()) {
  const isCutscene =
    gameState === "levelup_cutscene" ||
    gameState === "levelup_ready" ||
    gameState === "boss_defeat_fade" ||
    gameState === "boss_victory_move" ||
    gameState === "boss_all_clear_ready";

  animTick += 1;
  if (gameState === "start") renderHeroSelectionPreviews();
  if (gameState === "playing" && !isPaused) scrollX = (scrollX + 0.95) % 6000;
  if (stageIntroActive) updateStageIntroRunFrame(now);
  if (gameState === "levelup_cutscene") updateLevelUpCutsceneFrame(now);
  if (gameState === "levelup_ready") updateLevelUpReadyExitFrame(now);
  if (gameState === "boss_defeat_fade" || gameState === "boss_victory_move") updateBossDefeatSequenceFrame(now);
  if (monsterHitTimer > 0 && --monsterHitTimer === 0) monsterHitIndex = -1;

  battleCtx.clearRect(0, 0, pixelW, PIXEL_H);
  const stageIdx = Math.min(WORLD_THEMES.length - 1, currentStage - 1);
  const theme = WORLD_THEMES[stageIdx];
  const maxTierIdx = HERO_TIERS[selectedHero].length - 1;
  const isLevelUpPhase = gameState === "levelup_cutscene" || gameState === "levelup_ready";
  const displayTierIdx = isLevelUpPhase && levelUpUseNextTier
    ? Math.min(maxTierIdx, currentStage)
    : Math.min(maxTierIdx, currentStage - 1);
  const tier = HERO_TIERS[selectedHero][displayTierIdx];

  const grassTopY = PIXEL_H - 33;
  const grassBottomY = grassTopY + GRASS_THICKNESS;
  const heroGroundY = grassTopY + Math.round(GRASS_THICKNESS * 0.65);
  const heroH = 81 * heroScale;
  const heroWaistY = heroGroundY - heroH * 0.48;

  battleCtx.fillStyle = theme.sky;
  battleCtx.fillRect(0, 0, pixelW, grassTopY);

  const cloudSpan = 144;
  const cloudScroll = scrollX * 0.28;
  const cloudOffset = ((cloudScroll % cloudSpan) + cloudSpan) % cloudSpan;
  for (let cx = -cloudSpan - cloudOffset, idx = 0; cx < pixelW + cloudSpan; cx += cloudSpan, idx++) {
    const cy = 9 + (idx % 2) * 13.5;
    const sc = (idx % 2 === 0 ? 1 : 0.82) * 1.5;
    drawPixelCloud(battleCtx, cx, cy, sc, theme.cloud, theme.cloudHi);
  }

  drawMountainLayer(battleCtx, pixelW, grassTopY, scrollX * 0.14, 165, 39, theme.mtnFar, 1);
  drawMountainLayer(battleCtx, pixelW, grassTopY, scrollX * 0.24, 117, 25.5, theme.mtnNear, 0);

  const tileSize = 21;
  const offsetGround = Math.floor(scrollX % tileSize);
  for (let x = -tileSize - offsetGround; x < pixelW + tileSize; x += tileSize) {
    battleCtx.fillStyle = theme.dirt;
    battleCtx.fillRect(x, grassBottomY, tileSize, PIXEL_H - grassBottomY);
    battleCtx.fillStyle = theme.grassTop;
    battleCtx.fillRect(x, grassTopY, tileSize, GRASS_THICKNESS);
  }

  if (isBossStage()) {
    const showBoss =
      gameState === "boss_defeat_fade"
        ? bossFadeAlpha > 0
        : bossHp > 0 && gameState !== "boss_victory_move" && gameState !== "boss_all_clear_ready";

    if (showBoss) {
      const bossPos = getBossAnchor();
      const bossAlpha = gameState === "boss_defeat_fade" ? Math.max(0, bossFadeAlpha) : 0.98;
      drawBossDragon(
        battleCtx,
        bossPos.x,
        bossPos.y,
        {
          mode: bossAnimMode,
          attackFrame: bossAttackFrame,
          tick: animTick,
          isHit: monsterHitIndex === 0 && monsterHitTimer > 0,
        },
        bossAlpha
      );
    }
  } else {
    const mobIdxCfg = Math.min(ASSET_PATHS.monsters.length - 1, currentStage - 1);
    const cfg = ASSET_PATHS.monsters[mobIdxCfg];
    const aliveIndices = monsterAlive.map((alive, idx) => (alive ? idx : -1)).filter((idx) => idx !== -1);
    const orderedIndices = [...aliveIndices].sort((a, b) => (monsterLayout[a]?.zOrder ?? a) - (monsterLayout[b]?.zOrder ?? b));
    const totalAlive = orderedIndices.length;
    const bottomRange = Math.max(18, PIXEL_H - grassTopY - 6) * getMonsterRangeScale(mobIdxCfg);

    for (let drawOrder = 0; drawOrder < totalAlive; drawOrder++) {
      const mobIdx = orderedIndices[drawOrder];
      const rankFromTop = totalAlive - 1 - drawOrder;
      const ratio = totalAlive > 1 ? rankFromTop / (totalAlive - 1) : 0;

      const pos = getMonsterAnchor(mobIdx);
      const layerScale = Math.max(0.5, 1 - rankFromTop * 0.02);
      const isImp = cfg.anchorMode === "waist";

      const layerY = grassTopY + 1.5 + (1 - ratio) * bottomRange;
      const baselineY = isImp
        ? heroWaistY - 7.5 + (1 - ratio) * 21 + Math.sin(animTick * 0.1 + mobIdx * 1.1) * cfg.jitterY
        : Math.round(layerY + (cfg.footAdjust ?? 0));

      const hitFlash = mobIdx === monsterHitIndex && monsterHitTimer > 0;
      const alpha = isCutscene ? 0.08 : 0.98;

      if (!drawMonsterFromAsset(battleCtx, mobIdxCfg, pos.x, baselineY, { isHit: hitFlash, tick: animTick + mobIdx * 6, sizeScale: layerScale }, alpha)) {
        drawPixelMonster(battleCtx, mobIdxCfg, pos.x, baselineY, 1.72 * layerScale, hitFlash, alpha);
      }
    }
  }

  if (gameState === "levelup_cutscene" || gameState === "boss_defeat_fade" || gameState === "boss_victory_move" || gameState === "boss_all_clear_ready") {
    battleCtx.fillStyle = "rgba(2, 6, 15, 0.52)";
    battleCtx.fillRect(0, 0, pixelW, PIXEL_H);
    if (levelUpBeamAlpha > 0) {
      battleCtx.save();
      battleCtx.globalCompositeOperation = "lighter";
      battleCtx.globalAlpha = Math.min(0.68, levelUpBeamAlpha);
      battleCtx.fillStyle = tier.aura;
      battleCtx.fillRect(Math.round(heroX) - 24, 0, 48, PIXEL_H);
      battleCtx.globalAlpha = Math.min(0.45, levelUpBeamAlpha * 0.75);
      battleCtx.fillStyle = "#ffffff";
      battleCtx.fillRect(Math.round(heroX) - 9, 0, 18, PIXEL_H);
      battleCtx.restore();
    }
  }

  const drawX = stageIntroActive
    ? Math.max(-42, Math.min(HERO_BASE_X, heroX))
    : gameState === "levelup_ready"
      ? Math.max(63, Math.min(pixelW + 54, heroX))
      : isCutscene
        ? Math.max(63, Math.min(pixelW - 63, heroX))
        : selectedHero === "princess"
          ? HERO_BASE_X
          : Math.max(63, Math.min(pixelW - 36, heroX));
  drawHeroFromAsset(battleCtx, selectedHero, displayTierIdx, drawX, heroGroundY + heroYOffset, heroH, activeMotion, motionFrame, animTick);

  magicProjectiles = magicProjectiles.filter((m) => !m.removeNow);
  for (const m of magicProjectiles) {
    battleCtx.save();
    battleCtx.globalAlpha = 1;
    stepLinearProjectile(m);
    if (m.kind === "magic_missile") drawMagicMissile(battleCtx, m);
    else if (m.kind === "meteor") drawPixelMeteor(battleCtx, m, animTick);
    else drawPixelFireball(battleCtx, m);
    battleCtx.restore();
  }

  effects = effects.filter((e) => e.life > 0);
  for (const e of effects) {
    battleCtx.save();
    const renderAlpha = e.persistent ? Math.max(0.5, Math.min(0.95, e.life)) : Math.max(0, e.life) * 0.92;
    battleCtx.globalAlpha = renderAlpha;
    if (e.type === "split_slash") {
      const spread = (1 - e.life) * 27;
      battleCtx.strokeStyle = e.color || "#fde047";
      battleCtx.lineWidth = e.lineWidth ?? 4.2;

      battleCtx.beginPath();
      battleCtx.moveTo(e.x - 30, e.y - 21 - spread);
      battleCtx.lineTo(e.x + 33, e.y + 18 - spread);
      battleCtx.stroke();

      battleCtx.strokeStyle = "#38bdf8";
      battleCtx.lineWidth = 2.7;
      battleCtx.beginPath();
      battleCtx.moveTo(e.x - 27, e.y - 12 + spread);
      battleCtx.lineTo(e.x + 36, e.y + 25.5 + spread);
      battleCtx.stroke();
    } else if (e.type === "gather_ring") {
      const progress = Math.max(0, Math.min(1, 1 - e.life));
      const easedIn = Math.pow(progress, 1.35);
      const startRx = e.startRx ?? 78;
      const startRy = e.startRy ?? 39;
      const endRx = e.endRx ?? 6.8;
      const endRy = e.endRy ?? 3.3;
      const curRx = Math.max(endRx, startRx + (endRx - startRx) * easedIn);
      const curRy = Math.max(endRy, startRy + (endRy - startRy) * easedIn);
      const fadeEnvelope = Math.sin(Math.min(1, progress * 1.15) * Math.PI * 0.85);
      const baseColor = e.color || "#38bdf8";

      battleCtx.globalCompositeOperation = "lighter";
      battleCtx.globalAlpha = Math.max(0, Math.min(1, fadeEnvelope)) * 0.95;
      battleCtx.strokeStyle = baseColor;
      battleCtx.lineWidth = e.lineWidth ?? 7.8;
      battleCtx.shadowColor = baseColor;
      battleCtx.shadowBlur = e.blurAmount ?? 14;
      battleCtx.beginPath();
      battleCtx.ellipse(e.x, e.y, curRx, curRy, 0, 0, Math.PI * 2);
      battleCtx.stroke();

      battleCtx.globalAlpha = Math.max(0, Math.min(1, fadeEnvelope)) * 0.55;
      battleCtx.strokeStyle = "#ffffff";
      battleCtx.lineWidth = Math.max(2.2, (e.lineWidth ?? 7.8) * 0.35);
      battleCtx.shadowBlur = (e.blurAmount ?? 14) * 0.6;
      battleCtx.beginPath();
      battleCtx.ellipse(e.x, e.y, curRx, curRy, 0, 0, Math.PI * 2);
      battleCtx.stroke();
    } else if (e.type === "launch_ring") {
      battleCtx.strokeStyle = e.color || "#38bdf8";
      battleCtx.lineWidth = e.lineWidth ?? 3.3;
      battleCtx.beginPath();
      battleCtx.arc(e.x, e.y, Math.max(4.5, e.r), 0, Math.PI * 2);
      battleCtx.stroke();
    } else {
      battleCtx.strokeStyle = e.color || "#fde047";
      battleCtx.lineWidth = e.type === "slam_ring" ? (e.lineWidth ?? 3.9) : 2.2;
      battleCtx.beginPath();
      battleCtx.arc(e.x, e.y, Math.max(6, e.r), 0, Math.PI * 2);
      battleCtx.stroke();
    }
    battleCtx.restore();

    if (e.type === "gather_ring") {
      e.life -= e.decay ?? 0.032;
    } else if (e.type === "launch_ring") {
      e.r += e.expandSpeed ?? 5.7;
      e.life -= e.decay ?? 0.065;
    } else if (e.type !== "split_slash") {
      const capR = e.maxR ?? Infinity;
      e.r = Math.min(capR, e.r + (e.type === "slam_ring" ? (e.expandSpeed ?? 6.3) : 3.9));
      if (e.persistent) {
        e.life = Math.max(0.5, e.life - (e.decay ?? 0.008));
      } else {
        e.life -= e.decay ?? 0.055;
      }
    } else {
      e.life -= e.decay ?? 0.055;
    }
  }

  sparks = sparks.filter((p) => p.life > 0);
  for (const p of sparks) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.21; p.life -= p.decay;
    battleCtx.save();
    battleCtx.globalAlpha = Math.max(0, p.life);
    battleCtx.fillStyle = p.color;
    battleCtx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    battleCtx.restore();
  }

  drawLevelUpRankBanner(battleCtx, now, tier.aura);

  if (gameState === "levelup_cutscene" && levelUpFlashAlpha > 0) {
    battleCtx.fillStyle = `rgba(255, 255, 255, ${levelUpFlashAlpha})`;
    battleCtx.fillRect(0, 0, pixelW, PIXEL_H);
    levelUpFlashAlpha = Math.max(0, levelUpFlashAlpha - 0.02);
  }

  requestAnimationFrame(renderBattleLoop);
}
requestAnimationFrame(renderBattleLoop);

function getRemainingEnemyCount() {
  if (isBossStage()) return Math.max(0, bossHp);
  return monsterAlive.filter(Boolean).length;
}

function updateMonsterCountUI() {
  const count = getRemainingEnemyCount();
  const maxCount = getStageTargetCount();
  stageMonsterBadge.textContent = isBossStage() ? `BOSS ${count}/${maxCount}` : `MON ${count}/${maxCount}`;
}

function updateComboBadge() {
  comboBadge.textContent = comboCount >= 2 ? `${comboCount} COMBO` : "";
}

function triggerScreenShake() {
  appEl.classList.remove("shake");
  void appEl.offsetWidth;
  appEl.classList.add("shake");
}

function triggerMissFlash() {
  appEl.classList.remove("miss-flash");
  void appEl.offsetWidth;
  appEl.classList.add("miss-flash");
  setTimeout(() => appEl.classList.remove("miss-flash"), 280);
}

function triggerHeroHitPose() {
  if (selectedHero === "princess") {
    const prevMotion = activeMotion;
    const prevFrame = motionFrame;
    activeMotion = "hit";
    motionFrame = 0;
    setTimeout(() => {
      if (activeMotion === "hit") {
        activeMotion = prevMotion;
        motionFrame = prevFrame;
      }
    }, 320);
    return;
  }
  if (selectedHero !== "knight") return;
  const prevMotion = activeMotion;
  const prevFrame = motionFrame;
  activeMotion = "hit";
  motionFrame = 0;
  setTimeout(() => {
    if (activeMotion === "hit") {
      activeMotion = prevMotion;
      motionFrame = prevFrame;
    }
  }, 320);
}

function performMonsterCounterAttack(onDone) {
  const strikeX = HERO_BASE_X + 15;
  const strikeY = PIXEL_H - 45;

  if (isBossStage()) {
    const bossPos = getBossAnchor();
    const fireStartX = bossPos.x - 48;
    const fireStartY = bossPos.y - 60;

    bossAnimMode = "attack";
    bossAttackFrame = 0;

    setTimeout(() => {
      bossAttackFrame = 1;
      magicProjectiles.push({
        kind: "boss_fire",
        startX: fireStartX,
        startY: fireStartY,
        x: fireStartX,
        y: fireStartY,
        targetX: strikeX,
        targetY: strikeY,
        stepDist: 21,
      });
    }, 180);

    setTimeout(() => {
      magicProjectiles.forEach((p) => { if (p.kind === "boss_fire") p.removeNow = true; });
      bossAttackFrame = 2;
      triggerHeroHitPose();
      effects.push({ type: "slash", x: HERO_BASE_X, y: strikeY, r: 15, color: "#f97316", life: 0.95 });
      spawnSparks(HERO_BASE_X, strikeY, ["#ef4444", "#f97316", "#fde047"], 22, 1.2);
      triggerScreenShake();
      triggerMissFlash();
    }, 420);

    setTimeout(() => {
      bossAnimMode = "walk";
      bossAttackFrame = 0;
      onDone();
    }, 680);
    return;
  }

  const attackerIdx = getTopLayerMonsterIndex();
  if (attackerIdx === -1) return onDone();
  const startPos = getMonsterAnchor(attackerIdx);
  const lerp = (a, b, t) => a + (b - a) * t;
  const steps = [[0.18, -3, 0], [0.42, -7.5, 95], [0.68, -10.5, 190], [0.88, -6, 285]];
  for (const [t, yOff, delay] of steps) {
    setTimeout(() => { monsterOverridePos[attackerIdx] = { x: lerp(startPos.baseX, strikeX, t), y: startPos.baseY + yOff }; }, delay);
  }
  setTimeout(() => {
    monsterOverridePos[attackerIdx] = { x: strikeX, y: startPos.baseY };
    triggerHeroHitPose();
    effects.push({ type: "slash", x: HERO_BASE_X, y: strikeY, r: 12, color: "#ef4444", life: 0.9 });
    spawnSparks(HERO_BASE_X, strikeY, ["#ef4444", "#fca5a5", "#7f1d1d"], 16);
    triggerScreenShake();
    triggerMissFlash();
  }, 380);
  setTimeout(() => {
    delete monsterOverridePos[attackerIdx];
    onDone();
  }, 640);
}

function applyEnemyDamage(targetIdx, hitX, hitY) {
  if (isBossStage()) {
    bossHp = Math.max(0, bossHp - 1);
    if (bossHp > 0) {
      bossAnimMode = "hit";
      setTimeout(() => {
        if (gameState === "playing" && bossHp > 0 && bossAnimMode === "hit") {
          bossAnimMode = "walk";
        }
      }, 280);
    } else {
      const bossPos = getBossAnchor();
      const ringX = hitX ?? bossPos.x;
      const ringY = hitY ?? (bossPos.y - 45);
      effects.push({ type: "slam_ring", x: ringX, y: ringY, r: 15, color: "#fde047", life: 1.15 });
      spawnSparks(ringX, ringY, ["#fde047", "#f97316", "#38bdf8"], 56, 1.5);
      startBossDefeatSequence();
    }
  } else if (targetIdx !== -1) {
    monsterAlive[targetIdx] = false;
  }
  updateMonsterCountUI();
}

function performPrincessMagicSequence(tier, hitX, hitY, targetIdx, onDone) {
  const isMeteor = comboCount % 5 === 0;
  const isFireball = !isMeteor && comboCount % 3 === 0;
  const startX = HERO_BASE_X + 33;
  const startY = hitY - 21;

  if (isMeteor) {
    activeMotion = "magic_skill";
    motionFrame = 0;
    showSkillPopup("METEOR!", "#f97316");

    const meteorStartX = Math.max(18, hitX - 138);
    const meteorStartY = 9;
    const travelDist = Math.hypot(hitX - meteorStartX, hitY - meteorStartY);
    const stepDist = 5.25;
    const travelMs = Math.max(600, Math.round((travelDist / stepDist) * 16.67));

    setTimeout(() => { motionFrame = 1; }, 280);
    setTimeout(() => { motionFrame = 2; }, 560);
    setTimeout(() => { motionFrame = 3; }, 840);

    setTimeout(() => {
      magicProjectiles.push({
        kind: "meteor",
        startX: meteorStartX,
        startY: meteorStartY,
        x: meteorStartX,
        y: meteorStartY,
        targetX: hitX,
        targetY: hitY,
        stepDist,
        frameCount: 0,
      });
    }, 1140);

    setTimeout(() => {
      magicProjectiles.forEach((p) => { if (p.kind === "meteor") p.removeNow = true; });
      motionFrame = 3;
      monsterHitIndex = targetIdx;
      monsterHitTimer = 20;
      effects.push({
        type: "slam_ring",
        x: hitX,
        y: hitY,
        r: 18,
        color: "#f97316",
        expandSpeed: 8.1,
        lineWidth: 4.5,
        decay: 0.05,
        life: 1.3,
      });
      effects.push({
        type: "slam_ring",
        x: hitX,
        y: hitY,
        r: 9,
        color: "#fde047",
        expandSpeed: 5.4,
        lineWidth: 3,
        decay: 0.055,
        life: 1.2,
      });
      spawnSparks(hitX, hitY, ["#ef4444", "#f97316", "#fde047"], 78, 1.85);
      triggerScreenShake();
      applyEnemyDamage(targetIdx, hitX, hitY);
    }, 1140 + travelMs);

    setTimeout(() => {
      activeMotion = null;
      motionFrame = 0;
      onDone();
    }, 1140 + travelMs + 260);
    return;
  }

  if (isFireball) {
    activeMotion = "magic_skill";
    motionFrame = 0;
    showSkillPopup("FIREBALL!", "#fb923c");

    const dist = Math.hypot(hitX - startX, hitY - startY);
    const flightMs = 260;
    const stepDist = Math.max(12, dist / (flightMs / 16.67));

    setTimeout(() => { motionFrame = 1; }, 90);
    setTimeout(() => { motionFrame = 2; }, 180);
    setTimeout(() => {
      motionFrame = 3;
      magicProjectiles.push({
        kind: "big_fire",
        startX,
        startY,
        x: startX,
        y: startY,
        targetX: hitX,
        targetY: hitY,
        stepDist,
        frameCount: 0,
      });
    }, 270);

    setTimeout(() => {
      magicProjectiles.forEach((p) => { if (p.kind === "big_fire") p.removeNow = true; });
      motionFrame = 3;
      monsterHitIndex = targetIdx;
      monsterHitTimer = 12;
      effects.push({
        type: "slam_ring",
        x: hitX,
        y: hitY,
        r: 13.5,
        color: "#fb923c",
        expandSpeed: 6.45,
        lineWidth: 3.75,
        decay: 0.065,
        life: 1.1,
      });
      spawnSparks(hitX, hitY, ["#ef4444", "#fb923c", "#fde047"], 38, 1.3);
      triggerScreenShake();
      applyEnemyDamage(targetIdx, hitX, hitY);
    }, 270 + flightMs);

    setTimeout(() => {
      activeMotion = null;
      motionFrame = 0;
      onDone();
    }, 270 + flightMs + 220);
    return;
  }

  activeMotion = "magic_cast";
  motionFrame = 0;

  const dist = Math.hypot(hitX - startX, hitY - startY);
  const flightMs = 240;
  const stepDist = Math.max(13.5, dist / (flightMs / 16.67));

  setTimeout(() => { motionFrame = 1; }, 80);
  setTimeout(() => {
    motionFrame = 2;
    magicProjectiles.push({
      kind: "magic_missile",
      startX,
      startY,
      x: startX,
      y: startY,
      targetX: hitX,
      targetY: hitY,
      stepDist,
      frameCount: 0,
    });
  }, 160);

  setTimeout(() => {
    magicProjectiles.forEach((p) => { if (p.kind === "magic_missile") p.removeNow = true; });
    motionFrame = 2;
    monsterHitIndex = targetIdx;
    monsterHitTimer = 8;
    spawnSparks(hitX, hitY, ["#38bdf8", "#7dd3fc", "#e0f2fe"], 12, 0.78);
    applyEnemyDamage(targetIdx, hitX, hitY);
  }, 160 + flightMs);

  setTimeout(() => {
    activeMotion = null;
    motionFrame = 0;
    onDone();
  }, 160 + flightMs + 200);
}

function performAttackSequence(tier, hitX, hitY, targetIdx, isJumpSlam, _motionType, onDone) {
  if (selectedHero === "princess") return performPrincessMagicSequence(tier, hitX, hitY, targetIdx, onDone);

  const isThrustDash = !isJumpSlam && comboCount % 3 === 0;
  const rushX = Math.min(hitX - 33, pixelW * 0.62);
  const backJumpMidX = Math.max(HERO_BASE_X + 21, Math.round((hitX + HERO_BASE_X) * 0.52));
  const backJumpReturnX = Math.max(HERO_BASE_X + 9, Math.round((backJumpMidX + HERO_BASE_X) * 0.5));
  const atkBackMidX = Math.max(HERO_BASE_X + 21, Math.round((rushX + HERO_BASE_X) * 0.52));
  const atkBackReturnX = Math.max(HERO_BASE_X + 9, Math.round((atkBackMidX + HERO_BASE_X) * 0.5));

  if (isJumpSlam) {
    activeMotion = "jump_slam";
    showSkillPopup("MEGA JUMP SLAM!", "#fef08a");

    heroX = HERO_BASE_X;
    heroYOffset = 0;
    motionFrame = 0;
    effects.push({
      type: "gather_ring",
      x: HERO_BASE_X,
      y: hitY - 18,
      startRx: 84,
      startRy: 42,
      endRx: 7.5,
      endRy: 3.75,
      color: "#fde047",
      lineWidth: 8.25,
      blurAmount: 15.75,
      decay: 0.032,
      life: 1.0,
    });
    effects.push({
      type: "gather_ring",
      x: HERO_BASE_X,
      y: hitY - 18,
      startRx: 60,
      startRy: 30,
      endRx: 5.25,
      endRy: 2.7,
      color: tier.aura,
      lineWidth: 6.0,
      blurAmount: 12.0,
      decay: 0.038,
      life: 1.0,
    });

    setTimeout(() => {
      heroX = HERO_BASE_X + 6;
      heroYOffset = 3;
      motionFrame = 1;
      effects.push({
        type: "launch_ring",
        x: HERO_BASE_X + 6,
        y: hitY - 15,
        r: 6,
        color: "#fde047",
        expandSpeed: 6.3,
        lineWidth: 3.3,
        decay: 0.072,
        life: 1.0,
      });
    }, 540);

    const jumpUpSteps = [
      [0.2, -24, 2, 620],
      [0.42, -48, 2, 690],
      [0.65, -69, 2, 760],
      [0.85, -81, 3, 825],
      [1.0, -88.5, 3, 890],
    ];
    jumpUpSteps.forEach(([ratio, yOff, fIdx, delay]) => {
      setTimeout(() => {
        heroX = HERO_BASE_X + (hitX - HERO_BASE_X) * ratio;
        heroYOffset = yOff;
        motionFrame = fIdx;
      }, delay);
    });

    setTimeout(() => {
      heroX = hitX;
      heroYOffset = -57;
      motionFrame = 3;
    }, 970);

    setTimeout(() => {
      heroX = hitX;
      heroYOffset = -22.5;
      motionFrame = 3;
    }, 1050);

    setTimeout(() => {
      heroX = hitX;
      heroYOffset = 3;
      motionFrame = 4;
      monsterHitIndex = targetIdx;
      monsterHitTimer = 28;
      effects.push({
        type: "slam_ring",
        x: hitX,
        y: hitY,
        r: 12,
        color: tier.aura,
        expandSpeed: 6.6,
        lineWidth: 4.5,
        decay: 0.036,
        life: 1.35,
      });
      effects.push({
        type: "slam_ring",
        x: hitX,
        y: hitY,
        r: 6,
        color: "#f97316",
        expandSpeed: 4.65,
        lineWidth: 3.3,
        decay: 0.04,
        life: 1.25,
      });
      spawnSparks(hitX, hitY, [tier.aura, "#fde047", "#38bdf8"], 76, 1.65);
      triggerScreenShake();
      applyEnemyDamage(targetIdx, hitX, hitY);
    }, 1120);

    const backSteps = [
      [hitX + (backJumpMidX - hitX) * 0.45, -24, 5, 1360],
      [backJumpMidX, -36, 5, 1480],
      [backJumpMidX + (backJumpReturnX - backJumpMidX) * 0.55, -22.5, 5, 1600],
      [backJumpReturnX, -10.5, 5, 1720],
    ];
    backSteps.forEach(([bx, by, fIdx, delay]) => {
      setTimeout(() => {
        heroX = bx;
        heroYOffset = by;
        motionFrame = fIdx;
      }, delay);
    });

    setTimeout(() => {
      heroX = HERO_BASE_X;
      heroYOffset = 0;
      activeMotion = null;
      motionFrame = 0;
      onDone();
    }, 1840);
    return;
  }

  if (isThrustDash) {
    activeMotion = "thrust_dash";
    showSkillPopup("SONIC THRUST!", "#38bdf8");

    heroX = HERO_BASE_X;
    heroYOffset = -1.5;
    motionFrame = 0;
    effects.push({
      type: "gather_ring",
      x: HERO_BASE_X + 6,
      y: hitY - 15,
      startRx: 78,
      startRy: 39,
      endRx: 7.5,
      endRy: 3.75,
      color: "#38bdf8",
      lineWidth: 8.25,
      blurAmount: 15.75,
      decay: 0.032,
      life: 1.0,
    });
    effects.push({
      type: "gather_ring",
      x: HERO_BASE_X + 6,
      y: hitY - 15,
      startRx: 57,
      startRy: 28.5,
      endRx: 5.25,
      endRy: 2.7,
      color: tier.aura,
      lineWidth: 6.0,
      blurAmount: 12.0,
      decay: 0.038,
      life: 1.0,
    });

    setTimeout(() => {
      heroX = HERO_BASE_X;
      heroYOffset = -3;
      motionFrame = 1;
      effects.push({
        type: "launch_ring",
        x: HERO_BASE_X + 9,
        y: hitY - 15,
        r: 6,
        color: "#38bdf8",
        expandSpeed: 6.0,
        lineWidth: 3.3,
        decay: 0.072,
        life: 1.0,
      });
    }, 540);

    const dashSteps = [
      [0.2, 620],
      [0.42, 650],
      [0.65, 680],
      [0.85, 710],
    ];
    dashSteps.forEach(([ratio, delay]) => {
      setTimeout(() => {
        heroX = HERO_BASE_X + (hitX - HERO_BASE_X) * ratio;
        heroYOffset = -3;
        motionFrame = 2;
      }, delay);
    });

    setTimeout(() => {
      heroX = hitX;
      heroYOffset = -3;
      motionFrame = 3;
      monsterHitIndex = targetIdx;
      monsterHitTimer = 26;
      effects.push({
        type: "split_slash",
        x: hitX,
        y: hitY,
        color: tier.aura,
        lineWidth: 4.5,
        decay: 0.036,
        life: 1.35,
      });
      effects.push({
        type: "slam_ring",
        x: hitX,
        y: hitY,
        r: 9,
        color: "#38bdf8",
        expandSpeed: 5.1,
        lineWidth: 3.0,
        decay: 0.042,
        life: 1.15,
      });
      spawnSparks(hitX, hitY, [tier.aura, "#38bdf8", "#fde047"], 54, 1.45);
      triggerScreenShake();
      applyEnemyDamage(targetIdx, hitX, hitY);
    }, 740);

    const dashBackSteps = [
      [hitX + (backJumpMidX - hitX) * 0.45, -21, 4, 1020],
      [backJumpMidX, -30, 4, 1140],
      [backJumpMidX + (backJumpReturnX - backJumpMidX) * 0.55, -19.5, 4, 1260],
      [backJumpReturnX, -9, 4, 1380],
    ];
    dashBackSteps.forEach(([bx, by, fIdx, delay]) => {
      setTimeout(() => {
        heroX = bx;
        heroYOffset = by;
        motionFrame = fIdx;
      }, delay);
    });

    setTimeout(() => {
      heroX = HERO_BASE_X;
      heroYOffset = 0;
      activeMotion = null;
      motionFrame = 0;
      onDone();
    }, 1500);
    return;
  }

  activeMotion = "run";
  const runSteps = [
    [HERO_BASE_X + (rushX - HERO_BASE_X) * 0.25, -1.5, 0],
    [HERO_BASE_X + (rushX - HERO_BASE_X) * 0.55, -3, 65],
    [HERO_BASE_X + (rushX - HERO_BASE_X) * 0.82, -3, 130],
    [rushX, -1.5, 190],
  ];
  runSteps.forEach(([rx, ry, delay]) => {
    setTimeout(() => {
      activeMotion = "run";
      heroX = rx;
      heroYOffset = ry;
    }, delay);
  });

  setTimeout(() => {
    activeMotion = "basic_attack";
    motionFrame = 0;
    heroX = rushX + 3;
    heroYOffset = -1.5;
  }, 245);

  setTimeout(() => {
    activeMotion = "basic_attack";
    motionFrame = 1;
    heroX = rushX + 9;
    heroYOffset = -1.5;
    monsterHitIndex = targetIdx;
    monsterHitTimer = 10;
    spawnSparks(hitX, hitY, [tier.aura, "#fde047", "#38bdf8"], 26, 1.05);
    triggerScreenShake();
    applyEnemyDamage(targetIdx, hitX, hitY);
  }, 345);

  const atkReturnSteps = [
    [rushX + (atkBackMidX - rushX) * 0.5, -18, 470],
    [atkBackMidX, -27, 535],
    [atkBackMidX + (atkBackReturnX - atkBackMidX) * 0.5, -16.5, 600],
    [atkBackReturnX, -7.5, 665],
  ];
  atkReturnSteps.forEach(([bx, by, delay]) => {
    setTimeout(() => {
      activeMotion = "back_jump_return";
      motionFrame = 0;
      heroX = bx;
      heroYOffset = by;
    }, delay);
  });

  setTimeout(() => {
    heroX = HERO_BASE_X;
    heroYOffset = 0;
    activeMotion = null;
    motionFrame = 0;
    onDone();
  }, 730);
}

function startBossDefeatSequence() {
  if (gameState === "boss_defeat_fade" || gameState === "boss_victory_move" || gameState === "boss_all_clear_ready") return;
  stageIntroActive = false;
  clearInterval(timerId);
  isAnimating = true;
  bossHp = 0;
  bossFadeAlpha = 1;
  bossAnimMode = "dying";
  bossDopamineTimerMs = -999;
  bossPeriodicBurstCount = 0;
  bossFinaleFireworkCount = 0;
  levelUpBeamAlpha = 0;
  levelUpFlashAlpha = 0;

  if (selectedLevel === 3) {
    completeDailyQuest("mul_boss_clear");
  }

  gameState = "boss_defeat_fade";
  bossDefeatStartMs = performance.now();
}

function startLevelUpCutscene(isAllClear) {
  stageIntroActive = false;
  clearInterval(timerId);
  levelUpPendingAllClear = isAllClear;
  levelUpUseNextTier = false;
  levelUpTitleUpdated = false;
  levelUpWinFireworkBeat = -1;
  levelUpJumpRingsFired = false;
  levelUpActionFxStep = -1;
  levelUpFountainTimerMs = -999;
  levelUpFireworkCount = 0;
  levelUpRankBannerActive = false;
  lockedHeroFrame = null;
  clearLevelUpVisualEffects();
  nextStageOverlay.classList.add("hidden");
  gameState = "levelup_cutscene";
  levelUpStartMs = performance.now();
  isAnimating = true;
}

nextStageOverlay.addEventListener("click", () => {
  if (gameState === "boss_all_clear_ready") {
    nextStageOverlay.classList.add("hidden");
    levelUpBeamAlpha = 0;
    levelUpFlashAlpha = 0;
    isAnimating = false;
    goHome();
    return;
  }
  if (gameState !== "levelup_ready") return;
  nextStageOverlay.classList.add("hidden");
  clearSkillPopupImmediate();
  lockedHeroFrame = null;
  levelUpUseNextTier = false;
  levelUpTitleUpdated = false;
  levelUpWinFireworkBeat = -1;
  levelUpJumpRingsFired = false;
  levelUpActionFxStep = -1;
  levelUpFountainTimerMs = -999;
  levelUpFireworkCount = 0;
  levelUpRankBannerActive = false;
  isAnimating = false;
  if (levelUpPendingAllClear) return showResult("allClear");
  currentStage += 1;
  startStage();
});

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function generateBossQuestion(level) {
  if (level === 1) {
    if (Math.random() < 0.6) {
      const a = randInt(4, 15);
      const ans = randInt(2, 12);
      const c = randInt(2, 9);
      return { template: `${a} + {?} + ${c} = ${a + ans + c}`, answer: ans };
    }
    const a = randInt(6, 18);
    const ans = randInt(3, 14);
    return { template: `${a} + {?} = ${a + ans}`, answer: ans };
  }
  if (level === 2) {
    if (Math.random() < 0.65) {
      const ans = randInt(2, 12);
      const res = randInt(3, 12);
      const a = ans + res;
      return { template: `${a} - {?} = ${res}`, answer: ans };
    }
    const b = randInt(3, 9);
    const res = randInt(4, 14);
    const ans = b + res;
    return { template: `{?} - ${b} = ${res}`, answer: ans };
  }
  if (level === 3) {
    const a = randInt(2, 9);
    const ans = randInt(2, 9);
    return Math.random() < 0.5
      ? { template: `${a} × {?} = ${a * ans}`, answer: ans }
      : { template: `{?} × ${a} = ${a * ans}`, answer: ans };
  }
  const ans = randInt(2, 9);
  const res = randInt(2, 9);
  return { template: `${ans * res} ÷ {?} = ${res}`, answer: ans };
}

function generateQuestion(level, stage) {
  if (stage === BOSS_STAGE) return generateBossQuestion(level);

  const count = (level === 1 || level === 2) && stage > 4 ? 3 : 2;
  if (level === 1) {
    const nums = Array.from({ length: count }, () => randInt(1, 9));
    return { text: nums.join(" + "), answer: nums.reduce((a, b) => a + b, 0) };
  }
  if (level === 2) {
    const tails = Array.from({ length: count - 1 }, () => randInt(1, 7));
    const tailSum = tails.reduce((a, b) => a + b, 0);
    const first = tailSum + randInt(0, 9);
    return { text: [first, ...tails].join(" - "), answer: first - tailSum };
  }
  if (level === 3) {
    const a = randInt(1, 9), b = randInt(1, 9);
    return { text: `${a} × ${b}`, answer: a * b };
  }
  const q = randInt(1, 9), d = randInt(2, 9);
  return { text: `${q * d} ÷ ${d}`, answer: q };
}

function formatQuestionLine(q, valStr) {
  if (q.template) return q.template.replace("{?}", valStr);
  return `${q.text} = ${valStr}`;
}

function buildStageQuestions(level, stage) {
  const targetCount = getStageTargetCount(stage);
  const list = [], seen = new Set();
  let guard = 0;
  while (list.length < targetCount && guard++ < 350) {
    const q = generateQuestion(level, stage);
    const key = q.template || q.text;
    if (!seen.has(key)) { seen.add(key); list.push(q); }
  }
  while (list.length < targetCount) list.push(generateQuestion(level, stage));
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
  clearSkillPopupImmediate();
  if (bannerTimer) {
    clearTimeout(bannerTimer);
    bannerTimer = null;
  }
  stageBanner.classList.add("hidden");
  stageIntroActive = false;
  stageIntroPausedElapsedMs = 0;
  stageIntroLastNowMs = 0;
  isPaused = wasPausedBeforeConfirm = isAnimating = false;
  monsterOverridePos = {}; magicProjectiles = []; comboCount = attackCycleIndex = 0;
  bossHp = BOSS_MAX_HP; bossAnimMode = "walk"; bossFadeAlpha = 1;
  bossDopamineTimerMs = -999; bossPeriodicBurstCount = 0; bossFinaleFireworkCount = 0;
  clearLevelUpVisualEffects();
  levelUpUseNextTier = false;
  levelUpTitleUpdated = false;
  levelUpWinFireworkBeat = -1;
  levelUpJumpRingsFired = false;
  levelUpActionFxStep = -1;
  levelUpFountainTimerMs = -999;
  levelUpFireworkCount = 0;
  levelUpRankBannerActive = false;
  lockedHeroFrame = null;
  devPanel?.classList.add("hidden");
  devToggleBtn?.classList.remove("active");
  questDevPanel?.classList.add("hidden");
  questDevToggleBtn?.classList.remove("active");
  setPauseVisualState(false); updateComboBadge();
  heroX = HERO_BASE_X; heroYOffset = 0; heroScale = 1; activeMotion = null; motionFrame = 0;
  gameState = "start";
  nextStageOverlay.classList.add("hidden");
  confirmScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  titleScreen.classList.add("hidden");
  subpageScreen.classList.add("hidden");
  questScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  syncBottomVersionLabel();
  syncDevNote();
  renderHeroSelectionPreviews();
}

function openSubpage(title) {
  subpageTitle.textContent = title;
  startScreen.classList.add("hidden");
  questScreen.classList.add("hidden");
  subpageScreen.classList.remove("hidden");
}

function openQuestPage() {
  renderQuestPage();
  questDevPanel?.classList.add("hidden");
  questDevToggleBtn?.classList.remove("active");
  startScreen.classList.add("hidden");
  subpageScreen.classList.add("hidden");
  questScreen.classList.remove("hidden");
}

syncBottomVersionLabel();
syncDevNote();
renderTitleShowcase();
renderHeroSelectionPreviews();
renderQuestPage();

titleScreen.addEventListener("click", () => {
  if (gameState === "title") {
    gameState = "start";
    titleScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
    syncDevNote();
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
questBtn.addEventListener("click", () => openQuestPage());
subpageBackBtn.addEventListener("click", () => {
  subpageScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  syncDevNote();
  renderHeroSelectionPreviews();
});
questBackBtn.addEventListener("click", () => {
  questScreen.classList.add("hidden");
  questDevPanel?.classList.add("hidden");
  questDevToggleBtn?.classList.remove("active");
  startScreen.classList.remove("hidden");
  syncDevNote();
  renderHeroSelectionPreviews();
});
questDevToggleBtn?.addEventListener("click", () => {
  const isOpen = !questDevPanel.classList.toggle("hidden");
  questDevToggleBtn.classList.toggle("active", isOpen);
});
questDevPanel?.addEventListener("click", (e) => {
  const btn = e.target.closest(".dev-btn");
  if (!btn) return;
  const action = btn.dataset.questDev;
  if (action === "daily-complete") completeDailyQuest("mul_boss_clear");
  else if (action === "daily-reset") resetDailyQuests();
  else if (action === "weekly-complete") completeWeeklyQuests();
  else if (action === "weekly-reset") resetWeeklyQuests();
});

document.getElementById("start-btn").addEventListener("click", () => {
  currentStage = 1; comboCount = attackCycleIndex = 0;
  startScreen.classList.add("hidden"); resizeBattleCanvas();
  preloadBattleAssets(false, selectedHero, currentStage); startStage();
});
pauseBtn.addEventListener("click", () => {
  if (gameState !== "playing" || isAnimating) return;
  if (!isPaused && stageIntroActive) {
    stageIntroLastNowMs = performance.now();
  }
  isPaused = !isPaused;
  if (!isPaused && stageIntroActive) {
    stageIntroLastNowMs = performance.now();
  }
  setPauseVisualState(isPaused);
});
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
  } else if (action === "time-up") {
    clearInterval(timerId);
    timeLeft = 0;
    updateTimeGaugeVisual();
    showResult("timeout");
  } else if (action === "stage-clear") {
    if (isBossStage()) {
      updateMonsterCountUI();
      const bossPos = getBossAnchor();
      effects.push({ type: "slam_ring", x: bossPos.x - 15, y: bossPos.y - 39, r: 15, color: "#fde047", life: 1.15 });
      spawnSparks(bossPos.x - 15, bossPos.y - 39, ["#fde047", "#f97316", "#38bdf8"], 56, 1.5);
      startBossDefeatSequence();
      updateMonsterCountUI();
    } else {
      startLevelUpCutscene(false);
    }
  } else if (action === "wrong-answer") {
    if (gameState !== "playing" || isAnimating) return;
    isPaused = false;
    setPauseVisualState(false);
    const wrongVal = currentAnswer === 0 ? 1 : currentAnswer + 1;
    userInput = String(wrongVal);
    updateScreen();
    checkAnswer();
  } else if (action === "hit-answer") {
    if (gameState !== "playing" || isAnimating) return;
    isPaused = false;
    setPauseVisualState(false);
    userInput = String(currentAnswer);
    updateScreen();
    checkAnswer();
  }
});

function startStage() {
  stopResultLoop();
  clearSkillPopupImmediate();
  gameState = "playing";
  questionIndex = 1;
  timeLeft = STAGE_TIME_LIMIT;
  isAnimating = isPaused = wasPausedBeforeConfirm = false;
  magicProjectiles = [];
  monsterOverridePos = {};
  bossDopamineTimerMs = -999;
  bossPeriodicBurstCount = 0;
  bossFinaleFireworkCount = 0;
  clearLevelUpVisualEffects();
  levelUpUseNextTier = false;
  levelUpTitleUpdated = false;
  levelUpWinFireworkBeat = -1;
  levelUpJumpRingsFired = false;
  levelUpActionFxStep = -1;
  levelUpFountainTimerMs = -999;
  levelUpFireworkCount = 0;
  levelUpRankBannerActive = false;
  lockedHeroFrame = null;
  setPauseVisualState(false);
  nextStageOverlay.classList.add("hidden");
  const nowMs = performance.now();
  stageIntroActive = true;
  stageIntroStartMs = nowMs;
  stageIntroPausedElapsedMs = 0;
  stageIntroLastNowMs = nowMs;
  heroX = -42;
  heroYOffset = 0;
  heroScale = 1;
  activeMotion = selectedHero === "princess" ? "enter" : "run";
  motionFrame = 0;
  monsterHitIndex = -1;
  monsterHitTimer = 0;

  const tierIdx = Math.min(HERO_TIERS[selectedHero].length - 1, currentStage - 1);
  heroGear.textContent = HERO_TIERS[selectedHero][tierIdx].title;

  if (isBossStage()) {
    bossHp = BOSS_MAX_HP;
    bossAnimMode = "walk";
    bossAttackFrame = 0;
    bossFadeAlpha = 1;
    monsterAlive = [];
  } else {
    monsterAlive = Array.from({ length: MONSTERS_PER_STAGE }, () => true);
    generateRandomMonsterLayout();
  }

  updateMonsterCountUI();
  updateComboBadge();
  updateTimeGaugeVisual();
  stageQuestions = buildStageQuestions(selectedLevel, currentStage);
  triggerStageBanner(currentStage);
  loadNewQuestion();
  startTimer();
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
  currentQuestionText = q.text || "";
  currentAnswer = q.answer;
  userInput = "";
  updateScreen();
}

function renderQuestionList() {
  questionListEl.innerHTML = stageQuestions.map((q, idx) => {
    const num = idx + 1;
    let cls = "q-item", suffix = "?";
    if (num < questionIndex) { cls += " done"; suffix = `${q.answer}`; }
    else if (num === questionIndex) { cls += " current"; suffix = userInput === "" ? "?" : userInput; }
    return `<li class="${cls}">${formatQuestionLine(q, suffix)}</li>`;
  }).join("");
}

function updateScreen() {
  const levelSymbols = ["", "+", "-", "×", "÷"];
  const totalQ = getStageTargetCount();
  const activeQ = stageQuestions[questionIndex - 1] || { text: currentQuestionText, answer: currentAnswer };
  const ansStr = userInput === "" ? "?" : userInput;
  const modeSym = levelSymbols[selectedLevel] || "+";

  stageInfo.textContent = `[${modeSym}]MODE · STG ${currentStage}/${TOTAL_STAGES} · Q ${questionIndex}/${totalQ}`;
  updateMonsterCountUI();
  progressDots.innerHTML = Array.from({ length: TOTAL_STAGES }, (_, i) => {
    const stageNum = i + 1;
    const isBossDot = stageNum === BOSS_STAGE;
    const cls = [
      "dot",
      isBossDot ? "boss-dot" : "",
      stageNum < currentStage ? "done" : stageNum === currentStage ? "current" : "",
    ].filter(Boolean).join(" ");
    return `<span class="${cls}"></span>`;
  }).join("");

  if (activeQ.template) {
    questionDisplay.innerHTML = activeQ.template.replace("{?}", `<span id="answer-box">${ansStr}</span>`);
  } else {
    questionDisplay.innerHTML = `${currentQuestionText} = <span id="answer-box">${ansStr}</span>`;
  }
  renderQuestionList();
}

function checkAnswer() {
  if (gameState !== "playing" || isPaused || isAnimating || userInput === "") return;
  stageIntroActive = false;
  isAnimating = true;
  const isCorrect = Number(userInput) === currentAnswer;
  const tierIdx = Math.min(HERO_TIERS[selectedHero].length - 1, currentStage - 1);
  const tier = HERO_TIERS[selectedHero][tierIdx];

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
    if (gameState === "boss_defeat_fade" || gameState === "boss_victory_move" || gameState === "boss_all_clear_ready") {
      return;
    }

    if (timeLeft <= 0) {
      isAnimating = false;
      clearInterval(timerId);
      showResult("timeout");
      return;
    }

    if (isBossStage()) {
      isAnimating = false;
      questionIndex = Math.min(BOSS_MAX_HP, questionIndex + 1);
      loadNewQuestion();
      return;
    }

    isAnimating = false;
    if (questionIndex >= MONSTERS_PER_STAGE || getRemainingEnemyCount() === 0) startLevelUpCutscene(false);
    else { questionIndex += 1; loadNewQuestion(); }
  });
}

function showResult(type) {
  stageIntroActive = false;
  gameState = "result"; resultScreen.classList.remove("hidden");
  if (type === "allClear") {
    const maxIdx = HERO_TIERS[selectedHero].length - 1;
    const finalTier = HERO_TIERS[selectedHero][maxIdx];
    resultIcon.textContent = "🏆"; resultTitle.textContent = "ALL CLEAR!"; resultDesc.textContent = `${finalTier.title} MAX`;
    startResultLoop(selectedHero, maxIdx, false);
    nextBtn.innerHTML = `<span class="cta-icon">⌂</span><span class="cta-sub">HOME</span>`; homeBtn.classList.add("hidden"); nextBtn.onclick = () => goHome();
  } else {
    const tierIdx = Math.min(HERO_TIERS[selectedHero].length - 1, currentStage - 1);
    resultIcon.textContent = ""; resultTitle.textContent = "TIME UP!"; resultDesc.textContent = `STG ${currentStage} · ×${getRemainingEnemyCount()}`;
    startResultLoop(selectedHero, tierIdx, true);
    nextBtn.innerHTML = `<span class="cta-icon">↻</span><span class="cta-sub">RETRY</span>`; homeBtn.classList.remove("hidden");
    nextBtn.onclick = () => { resultScreen.classList.add("hidden"); startStage(); }; homeBtn.onclick = () => goHome();
  }
}

document.querySelectorAll(".key-btn").forEach((btn) => btn.addEventListener("click", () => {
  if (gameState !== "playing" || isPaused || isAnimating) return;
  if (btn.classList.contains("submit-btn")) return checkAnswer();
  if (btn.classList.contains("action-btn")) {
    userInput = userInput.slice(0, -1);
    updateScreen();
    return;
  }
  const label = btn.textContent.trim();
  if (label === "⌫" || label === "DEL") {
    userInput = userInput.slice(0, -1);
    updateScreen();
  } else if (/^\d$/.test(label) && userInput.length < 3) {
    userInput += label;
    updateScreen();
  }
}));

function bindPressFeedback() {
  const targets = document.querySelectorAll(".key-btn, .ctrl-btn, .choice-btn, .sub-action-btn, .primary-btn, .dev-pill-btn, .dev-btn, .quest-back-pill");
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
