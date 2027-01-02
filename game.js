// Math Hero - The Quest v4.3.3

const APP_VERSION = "v4.3.3";
const TOTAL_STAGES = 6;
const BOSS_STAGE = 6;
const BOSS_MAX_HP = 10;
const STAGE_TIME_LIMIT = 60;
const MONSTERS_PER_STAGE = 10;
const JUMP_SLAM_COMBO = 5;
const BOSS_FADE_MS = 2000;
const BOSS_VICTORY_MOVE_MS = 900;
const BOSS_DOPAMINE_HOLD_MS = 4000;
const STAGE_INTRO_DURATION_MS = 1150;
const GRASS_THICKNESS = 14;
const PIXEL_H = 144;
const HERO_BASE_X = 76;

const QUEST_STORAGE_KEY = "mathHeroQuestState_v1";
const TIME_ATTACK_STORAGE_KEY = "mathHeroTimeAttackRecords_v1";
const STAMP_ENTRY_DELAY_MS = 1000;
const MAX_STAMPS = 5;
const DEV_LONG_PRESS_MS = 2000;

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
  "몬스터 모션 업데이트 완료.",
  "퀘스트 개발 완료.",
  "순위기록 개발 완료.",
  "구구단 트레이닝 모드 개발완료.",
];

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
  knight: Array.from({ length: 6 }, (_, i) => ({
    src: `./assets/knight/lv${i + 1}.png`,
    cols: 5,
    rows: 4,
    count: 20,
    drawScale: 1.0,
    footOffsetPx: 3,
  })),
  princess: Array.from({ length: 6 }, (_, i) => ({
    ...PRINCESS_SHEET_BASE,
    src: `./assets/princess/lv${i + 1}.png`,
  })),
  monsters: [
    { src: "./assets/monsters/stg_01_slime.png", cols: 3, rows: 3, count: 9, drawH: 44, yOffset: 3, footAdjust: 2, anchorMode: "ground", jitterY: 0 },
    { src: "./assets/monsters/stg_02_goblin.png", cols: 3, rows: 3, count: 9, drawH: 68, yOffset: 2, footAdjust: 2, anchorMode: "ground", jitterY: 0 },
    { src: "./assets/monsters/stg_03_golem.png", cols: 3, rows: 3, count: 9, drawH: 92, yOffset: 2, footAdjust: 2, anchorMode: "ground", jitterY: 0 },
    { src: "./assets/monsters/stg_04_imp.png", cols: 3, rows: 3, count: 9, drawH: 56, yOffset: 0, footAdjust: 0, anchorMode: "waist", jitterY: 8 },
    { src: "./assets/monsters/stg_05_lich.png", cols: 3, rows: 3, count: 9, drawH: 112, yOffset: 4, footAdjust: 3, anchorMode: "ground", jitterY: 0 },
  ],
  boss: {
    src: "./assets/monsters/stg_06_dragon.png",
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
const outlineCache = new WeakMap();

let assetLoadPromise = null;
let selectedHero = "knight", selectedLevel = 1, currentStage = 1, questionIndex = 1;
let stageQuestions = [], monsterAlive = [], monsterLayout = [], monsterOverridePos = {}, monsterActionState = {}, dyingMonsters = [];
let lockedApproachOffset = null, attackingTargetIdx = -1;
let bossHp = BOSS_MAX_HP, bossAnimMode = "walk", bossAttackFrame = 0, bossFadeAlpha = 1;
let bossDefeatStartMs = 0, bossVictoryStartMs = 0, bossDopamineTimerMs = 0, bossPeriodicBurstCount = 0, bossFinaleFireworkCount = 0;
let currentQuestionText = "", currentAnswer = 0, userInput = "", comboCount = 0, attackCycleIndex = 0;
let timeLeft = STAGE_TIME_LIMIT, timerId = null, isAnimating = false, isPaused = false, wasPausedBeforeConfirm = false;
let timeAttackElapsedMs = 0, timeAttackLastTickMs = 0, clearRecordedForRun = false;
let gameState = "title";
let resultHeroType = "knight", resultTierIdx = 0, resultIsTimeout = false, resultAnimId = 0;
let heroX = HERO_BASE_X, heroYOffset = 0, heroScale = 1, activeMotion = null, motionFrame = 0, lockedHeroFrame = null;
let levelUpUseNextTier = false, levelUpTitleUpdated = false, levelUpWinFireworkBeat = -1;
let levelUpJumpRingsFired = false, levelUpActionFxStep = -1, levelUpFountainTimerMs = -999, levelUpFireworkCount = 0;
let levelUpRankBannerActive = false, levelUpRankBannerStartMs = 0;
let stageIntroActive = false, stageIntroStartMs = 0, stageIntroPausedElapsedMs = 0, stageIntroLastNowMs = 0;
let levelUpStartMs = 0, levelUpReadyStartMs = 0, levelUpFlashAlpha = 0, levelUpBeamAlpha = 0, levelUpPendingAllClear = false;
let monsterHitIndex = -1, monsterHitTimer = 0, scrollX = 0, animTick = 0, pixelW = 420;
let sparks = [], effects = [], magicProjectiles = [], chargeOrbs = [], activeBeams = [];
let skillPopupTimer = null, bannerTimer = null, stampAnimDelayTimer = null, modeSymbolAnimTimer = null;
let selectVictoryAnimActive = false;
let selectVictoryStartMs = 0;

function resetCutsceneFlags() {
  lockedHeroFrame = null;
  levelUpUseNextTier = false;
  levelUpTitleUpdated = false;
  levelUpWinFireworkBeat = -1;
  levelUpJumpRingsFired = false;
  levelUpActionFxStep = -1;
  levelUpFountainTimerMs = -999;
  levelUpFireworkCount = 0;
  levelUpRankBannerActive = false;
  bossDopamineTimerMs = -999;
  bossPeriodicBurstCount = 0;
  bossFinaleFireworkCount = 0;
  levelUpBeamAlpha = 0;
  levelUpFlashAlpha = 0;
}

// ==================== TIME ATTACK RECORDS (LOCAL STORAGE) ====================
function getLocalMonthKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

function createDefaultRecordsStore() {
  return {
    records: [],
    hasUnseenUpdate: false,
  };
}

function normalizeRecordsStore(rawData) {
  if (Array.isArray(rawData)) {
    return {
      records: rawData
        .filter((r) => r && typeof r.timeMs === "number" && r.timeMs > 0 && typeof r.recordedAt === "number")
        .map((r, idx) => ({
          id: typeof r.id === "string" && r.id ? r.id : `legacy_${r.recordedAt}_${idx}`,
          timeMs: Math.round(r.timeMs),
          mode: typeof r.mode === "number" ? r.mode : 1,
          hero: typeof r.hero === "string" ? r.hero : "knight",
          recordedAt: r.recordedAt,
          monthKey: typeof r.monthKey === "string" && r.monthKey ? r.monthKey : getLocalMonthKey(new Date(r.recordedAt)),
          weekKey: typeof r.weekKey === "string" && r.weekKey ? r.weekKey : getLocalWeekKey(new Date(r.recordedAt)),
          seen: r.seen !== false,
          clearedMonth: Boolean(r.clearedMonth),
          clearedWeek: Boolean(r.clearedWeek),
        })),
      hasUnseenUpdate: false,
    };
  }


  if (rawData && typeof rawData === "object") {
    const list = Array.isArray(rawData.records) ? rawData.records : [];
    const normalizedRecords = list
      .filter((r) => r && typeof r.timeMs === "number" && r.timeMs > 0 && typeof r.recordedAt === "number")
      .map((r, idx) => ({
        id: typeof r.id === "string" && r.id ? r.id : `rec_${r.recordedAt}_${idx}`,
        timeMs: Math.round(r.timeMs),
        mode: typeof r.mode === "number" ? r.mode : 1,
        hero: typeof r.hero === "string" ? r.hero : "knight",
        recordedAt: r.recordedAt,
        monthKey: typeof r.monthKey === "string" && r.monthKey ? r.monthKey : getLocalMonthKey(new Date(r.recordedAt)),
        weekKey: typeof r.weekKey === "string" && r.weekKey ? r.weekKey : getLocalWeekKey(new Date(r.recordedAt)),
        seen: Boolean(r.seen),
        clearedMonth: Boolean(r.clearedMonth),
        clearedWeek: Boolean(r.clearedWeek),

      }));

    const hasUnseen = typeof rawData.hasUnseenUpdate === "boolean"
      ? rawData.hasUnseenUpdate
      : normalizedRecords.some((r) => !r.seen);

    return {
      records: normalizedRecords,
      hasUnseenUpdate: hasUnseen || normalizedRecords.some((r) => !r.seen),
    };
  }

  return createDefaultRecordsStore();
}

function loadTimeAttackStore() {
  try {
    const raw = localStorage.getItem(TIME_ATTACK_STORAGE_KEY);
    if (!raw) return createDefaultRecordsStore();
    return normalizeRecordsStore(JSON.parse(raw));
  } catch {
    return createDefaultRecordsStore();
  }
}

function saveTimeAttackStore(store) {
  try {
    localStorage.setItem(TIME_ATTACK_STORAGE_KEY, JSON.stringify({
      records: store.records,
      hasUnseenUpdate: Boolean(store.hasUnseenUpdate),
    }));
  } catch {
    // ignore storage quota / private mode errors
  }
}

function loadTimeAttackRecords() {
  return loadTimeAttackStore().records;
}

function sortTimeAttackRecords(records) {
  return [...records].sort((a, b) => (a.timeMs !== b.timeMs ? a.timeMs - b.timeMs : a.recordedAt - b.recordedAt));
}

function syncRecordsBadgeDot() {
  const store = loadTimeAttackStore();
  const hasNew = Boolean(store.hasUnseenUpdate) || store.records.some((r) => !r.seen);
  let badge = recordsBtn?.querySelector(".quest-badge-dot, .record-badge-dot");
  if (!badge && recordsBtn) {
    badge = document.createElement("span");
    badge.className = "quest-badge-dot record-badge-dot";
    badge.setAttribute("aria-hidden", "true");
    recordsBtn.appendChild(badge);
  }
  badge?.classList.toggle("hidden", !hasNew);
}

function markAllRecordsAsSeen() {
  const store = loadTimeAttackStore();
  const updatedRecords = store.records.map((r) => ({ ...r, seen: true }));
  saveTimeAttackStore({
    records: updatedRecords,
    hasUnseenUpdate: false,
  });
  syncRecordsBadgeDot();
}

function recordSixStageClear(elapsedMs) {
  if (isTrainingMode) {
    if (trainingSubMode === "order") {
      if (currentStage < 9) {
        setupTrainingStage(currentStage + 1, true);
      } else {
        gameState = "clear";
        showResult("clear");
      }
    }
    return;
  }
  if (clearRecordedForRun) return;
  clearRecordedForRun = true;
  const store = loadTimeAttackStore();
  const nowDate = new Date();
  const safeMs = Math.max(100, Math.round(elapsedMs));
  const entryId = `${nowDate.getTime()}_${Math.random().toString(36).slice(2, 7)}`;
  const entry = {
    id: entryId,
    timeMs: safeMs,
    mode: selectedLevel,
    hero: selectedHero,
    recordedAt: nowDate.getTime(),
    monthKey: getLocalMonthKey(nowDate),
    weekKey: getLocalWeekKey(nowDate),
    seen: false,
  };
  const nextRecords = sortTimeAttackRecords([...store.records, entry]).slice(0, 120);
  saveTimeAttackStore({
    records: nextRecords,
    hasUnseenUpdate: true,
  });

  // 10위권 제한 없이 모든 신규 기록에 대해 레코드 페이지 진입 시 1회 팝업 노출
  pendingOutOfTop10PopupId = entryId;
  syncRecordsBadgeDot();
}

function getFilteredTopRecords(boardType, limit) {
  const all = sortTimeAttackRecords(loadTimeAttackRecords());
  const nowDate = new Date();
  const curMonth = getLocalMonthKey(nowDate);
  const curWeek = getLocalWeekKey(nowDate);

  const filtered = boardType === "month"
    ? all.filter((r) => !r.clearedMonth && (r.monthKey || getLocalMonthKey(new Date(r.recordedAt))) === curMonth)
    : boardType === "week"
      ? all.filter((r) => !r.clearedWeek && (r.weekKey || getLocalWeekKey(new Date(r.recordedAt))) === curWeek)
      : all;

  return filtered.slice(0, limit);
}
function formatRecordSeconds(timeMs) {
  return `${(timeMs / 1000).toFixed(2)}s`;
}

function formatFullDate(ts) {
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatModeSymbol(mode) {
  return ["", "+", "−", "×", "÷"][mode] || "+";
}

function renderRecordRowHTML(rec, rankIdx) {
  const rankNum = rankIdx + 1;
  const isNew = !rec.seen;
  const medalCell = rankNum === 1
    ? `<span class="record-medal" aria-label="1">🥇</span>`
    : rankNum === 2
      ? `<span class="record-medal" aria-label="2">🥈</span>`
      : rankNum === 3
        ? `<span class="record-medal" aria-label="3">🥉</span>`
        : `<span class="record-rank-num">${rankNum}</span>`;

  const newTopRowHTML = isNew
    ? `<div class="record-new-top"><span class="record-new-badge" aria-label="NEW">NEW</span></div>`
    : "";

  return `
    <div class="record-row${isNew ? " is-new-record" : ""}">
      ${newTopRowHTML}
      <div class="record-main-line">
        ${medalCell}
        <span class="record-time">${formatRecordSeconds(rec.timeMs)}</span>
        <span class="record-mode">${formatModeSymbol(rec.mode)}</span>
        <span class="record-date">${formatFullDate(rec.recordedAt)}</span>
      </div>
    </div>
  `;
}

function renderRecordsBoard() {
  const allTop3 = getFilteredTopRecords("all", 3);
  const monthTop5 = getFilteredTopRecords("month", 5);
  const weekTop10 = getFilteredTopRecords("week", 10);

  const allListEl = document.getElementById("record-all-list");
  const monthListEl = document.getElementById("record-month-list");
  const weekListEl = document.getElementById("record-week-list");

  if (allListEl) {
    allListEl.innerHTML = allTop3.length ? allTop3.map(renderRecordRowHTML).join("") : `<div class="record-empty">-</div>`;
  }
  if (monthListEl) {
    monthListEl.innerHTML = monthTop5.length ? monthTop5.map(renderRecordRowHTML).join("") : `<div class="record-empty">-</div>`;
  }
  if (weekListEl) {
    weekListEl.innerHTML = weekTop10.length ? weekTop10.map(renderRecordRowHTML).join("") : `<div class="record-empty">-</div>`;
  }
}

const deleteMwRecordsBtn = document.getElementById("btn-delete-mw-records");
const recordConfirmModal = document.getElementById("record-confirm-modal");
const confirmOBtn = document.getElementById("btn-confirm-o");
const confirmXBtn = document.getElementById("btn-confirm-x");

function openRecordConfirmModal() {
  recordConfirmModal?.classList.remove("hidden");
}

function closeRecordConfirmModal() {
  recordConfirmModal?.classList.add("hidden");
}

function clearMonthlyAndWeeklyRecords() {
  const store = loadTimeAttackStore();
  const nowDate = new Date();
  const curMonth = getLocalMonthKey(nowDate);
  const curWeek = getLocalWeekKey(nowDate);

  const updatedRecords = store.records.map((rec) => {
    const recDate = new Date(rec.recordedAt);
    const recMonth = rec.monthKey || getLocalMonthKey(recDate);
    const recWeek = rec.weekKey || getLocalWeekKey(recDate);

    return {
      ...rec,
      clearedMonth: Boolean(rec.clearedMonth) || recMonth === curMonth,
      clearedWeek: Boolean(rec.clearedWeek) || recWeek === curWeek,
    };
  });

  saveTimeAttackStore({
    records: updatedRecords,
    hasUnseenUpdate: updatedRecords.some((rec) => !rec.seen),
  });

  syncRecordsBadgeDot();
  renderRecordsBoard();
}


deleteMwRecordsBtn?.addEventListener("click", () => {
  openRecordConfirmModal();
});

confirmOBtn?.addEventListener("click", () => {
  clearMonthlyAndWeeklyRecords();
  closeRecordConfirmModal();
});

confirmXBtn?.addEventListener("click", () => {
  closeRecordConfirmModal();
});

recordConfirmModal?.addEventListener("click", (e) => {
  if (e.target === recordConfirmModal) {
    closeRecordConfirmModal();
  }
});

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
  d.setDate(d.getDate() + (day === 0 ? -6 : 1 - day));
  return getLocalDayKey(d);
}

function createDefaultQuestState() {
  return {
    dayKey: getLocalDayKey(),
    weekKey: getLocalWeekKey(),
    stamps: 0,
    seenStamps: 0,
    daily: {},
    weekly: {},
    seenDaily: {},
    seenWeekly: {},
    hasUnseenUpdate: false,
  };
}

function saveQuestState(state) {
  try {
    localStorage.setItem(QUEST_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota / private mode errors
  }
}

function ensureQuestResets(state) {
  const nowDay = getLocalDayKey();
  const nowWeek = getLocalWeekKey();
  let changed = false;

  if (state.dayKey !== nowDay) {
    state.dayKey = nowDay;
    state.daily = {};
    state.seenDaily = {};
    changed = true;
  }

  if (state.weekKey !== nowWeek) {
    state.weekKey = nowWeek;
    state.weekly = {};
    state.seenWeekly = {};
    state.stamps = 0;
    state.seenStamps = 0;
    changed = true;
  }

  if (changed) saveQuestState(state);
  return state;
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
  for (const k of ["daily", "weekly", "seenDaily", "seenWeekly"]) {
    if (!state[k] || typeof state[k] !== "object") state[k] = {};
  }
  if (typeof state.stamps !== "number") state.stamps = 0;
  if (typeof state.seenStamps !== "number") state.seenStamps = state.stamps;
  if (typeof state.hasUnseenUpdate !== "boolean") state.hasUnseenUpdate = false;
  return ensureQuestResets(state);
}

let questState = loadQuestState();
let pendingStampAnimFromIndex = -1;
let pendingNewlyCompletedIds = new Set();

function clearStampAnimDelayTimer() {
  if (stampAnimDelayTimer) {
    clearTimeout(stampAnimDelayTimer);
    stampAnimDelayTimer = null;
  }
}

function syncQuestBadgeDot() {
  questState = ensureQuestResets(questState);
  let badge = questBtn?.querySelector(".quest-badge-dot");
  if (!badge && questBtn) {
    badge = document.createElement("span");
    badge.className = "quest-badge-dot";
    badge.setAttribute("aria-hidden", "true");
    questBtn.appendChild(badge);
  }
  badge?.classList.toggle("hidden", !questState.hasUnseenUpdate);
}

function completeDailyQuest(questId = "mul_boss_clear") {
  if (isTrainingMode) return;
  questState = ensureQuestResets(questState);
  if (questState.daily[questId]) {
    syncQuestBadgeDot();
    return;
  }
  questState.daily[questId] = true;
  questState.stamps = Math.min(MAX_STAMPS, questState.stamps + 1);
  if (questState.stamps >= MAX_STAMPS) {
    questState.weekly.complete_stamps = true;
  }
  questState.hasUnseenUpdate = true;
  saveQuestState(questState);
  syncQuestBadgeDot();
  if (!questScreen?.classList.contains("hidden")) {
    renderQuestPage({ animateUnseen: true });
  }
}

function resetDailyQuests() {
  clearStampAnimDelayTimer();
  questState = ensureQuestResets(questState);
  questState.stamps = Math.max(0, questState.stamps - 1);
  if (questState.stamps === 0) {
    questState.daily = {};
    questState.seenDaily = {};
  }
  if (questState.stamps < MAX_STAMPS) {
    questState.weekly.complete_stamps = false;
    questState.seenWeekly.complete_stamps = false;
  }
  questState.seenStamps = Math.min(questState.seenStamps, questState.stamps);
  questState.hasUnseenUpdate = false;
  pendingStampAnimFromIndex = -1;
  pendingNewlyCompletedIds = new Set();
  saveQuestState(questState);
  syncQuestBadgeDot();
  renderQuestPage({ animateUnseen: false });
}

function completeWeeklyQuests() {
  questState = ensureQuestResets(questState);
  questState.stamps = MAX_STAMPS;
  WEEKLY_QUESTS.forEach((q) => { questState.weekly[q.id] = true; });
  questState.hasUnseenUpdate = true;
  saveQuestState(questState);
  syncQuestBadgeDot();
  if (!questScreen?.classList.contains("hidden")) {
    renderQuestPage({ animateUnseen: true });
  }
}

function resetWeeklyQuests() {
  clearStampAnimDelayTimer();
  questState = ensureQuestResets(questState);
  questState.stamps = 0;
  questState.seenStamps = 0;
  questState.weekly = {};
  questState.seenWeekly = {};
  questState.hasUnseenUpdate = false;
  pendingStampAnimFromIndex = -1;
  pendingNewlyCompletedIds = new Set();
  saveQuestState(questState);
  syncQuestBadgeDot();
  renderQuestPage({ animateUnseen: false });
}

function renderQuestListItems(containerId, items, stateMap, newlyCompletedSet) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = items.map((q) => {
    const done = Boolean(stateMap[q.id]);
    const isNew = done && newlyCompletedSet.has(q.id);
    return `
      <li class="quest-item${done ? " is-completed" : ""}${isNew ? " is-newly-completed" : ""}">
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

function paintQuestDOM(visibleStampCount, newlyStampedStartIdx, newlyCompletedSet) {
  document.querySelectorAll("#stamp-w-board .stamp-node").forEach((node) => {
    const idx = Number(node.dataset.stampIndex);
    const isCleared = idx < visibleStampCount;
    const isNewlyStamped = isCleared && newlyStampedStartIdx !== -1 && idx >= newlyStampedStartIdx;

    node.classList.toggle("is-cleared", isCleared);
    node.classList.remove("is-newly-stamped");
    if (isNewlyStamped) {
      void node.offsetWidth;
      node.classList.add("is-newly-stamped");
    }
  });

  renderQuestListItems("daily-quest-list", DAILY_QUESTS, questState.daily, newlyCompletedSet);
  renderQuestListItems("weekly-quest-list", WEEKLY_QUESTS, questState.weekly, newlyCompletedSet);
}

function finalizeUnseenQuestFlags() {
  questState.seenStamps = questState.stamps;
  DAILY_QUESTS.forEach((q) => { if (questState.daily[q.id]) questState.seenDaily[q.id] = true; });
  WEEKLY_QUESTS.forEach((q) => { if (questState.weekly[q.id]) questState.seenWeekly[q.id] = true; });
  questState.hasUnseenUpdate = false;
  saveQuestState(questState);
  syncQuestBadgeDot();
}

function renderQuestPage({ animateUnseen = false, delayMs = 0 } = {}) {
  questState = ensureQuestResets(questState);
  clearStampAnimDelayTimer();

  const stampStartIdx = questState.seenStamps < questState.stamps ? questState.seenStamps : -1;
  const newlyIds = new Set();
  if (animateUnseen) {
    DAILY_QUESTS.forEach((q) => { if (questState.daily[q.id] && !questState.seenDaily[q.id]) newlyIds.add(q.id); });
    WEEKLY_QUESTS.forEach((q) => { if (questState.weekly[q.id] && !questState.seenWeekly[q.id]) newlyIds.add(q.id); });
  }

  pendingStampAnimFromIndex = stampStartIdx;
  pendingNewlyCompletedIds = newlyIds;

  if (animateUnseen && delayMs > 0 && (stampStartIdx !== -1 || newlyIds.size > 0)) {
    paintQuestDOM(stampStartIdx !== -1 ? stampStartIdx : questState.stamps, -1, new Set());
    stampAnimDelayTimer = setTimeout(() => {
      stampAnimDelayTimer = null;
      if (questScreen?.classList.contains("hidden")) return;
      paintQuestDOM(questState.stamps, pendingStampAnimFromIndex, pendingNewlyCompletedIds);
      finalizeUnseenQuestFlags();
    }, delayMs);
    return;
  }

  paintQuestDOM(questState.stamps, animateUnseen ? stampStartIdx : -1, animateUnseen ? newlyIds : new Set());
  if (animateUnseen) finalizeUnseenQuestFlags();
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
  const linesHtml = DEV_NOTE_LINES.map((line) => `<div class="dev-note-line">${line}</div>`).join("");
  noteEl.innerHTML = heading ? `${heading.outerHTML}${linesHtml}` : linesHtml;
}

function syncBottomVersionLabel() {
  document.querySelectorAll("#version-label, #app-version, #credit-version, #footer-version, .version-label, .version-badge, .footer-version, [data-version]")
    .forEach((el) => { el.textContent = APP_VERSION; });
  const creditEl = document.getElementById("game-footer-credit");
  if (creditEl) {
    creditEl.textContent = creditEl.textContent.replace(/\bv?\d+\.\d+\.\d+\b/, APP_VERSION);
  }
}

function refreshHomeWidgets() {
  syncBottomVersionLabel();
  syncDevNote();
  bindDevNoteToggle();
  syncQuestBadgeDot();
  syncRecordsBadgeDot();
  initModeSymbolFeedback();
  renderHeroSelectionPreviews();
}

function bindDevNoteToggle() {
  const noteEl = document.getElementById("dev-note");
  if (!noteEl || noteEl.dataset.toggleBound === "true") return;

  const titleEl = noteEl.querySelector(".dev-note-title");
  const syncAriaState = () => {
    const isExpanded = !noteEl.classList.contains("is-collapsed");
    noteEl.setAttribute("aria-expanded", String(isExpanded));
    if (titleEl) {
      titleEl.setAttribute("aria-expanded", String(isExpanded));
    }
  };

  const toggleNote = (e) => {
    e.stopPropagation();
    noteEl.classList.toggle("is-collapsed");
    syncAriaState();
  };

  noteEl.setAttribute("role", "button");
  noteEl.setAttribute("tabindex", "0");
  syncAriaState();

  noteEl.addEventListener("click", toggleNote);
  noteEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleNote(e);
    }
  });

  noteEl.dataset.toggleBound = "true";
}

function wrapSymbolTextNodeInButton(btn) {
  if (btn.querySelector(".mode-sym")) return;
  const symbols = ["+", "−", "-", "×", "÷"];
  const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT);

  while (walker.nextNode()) {
    const node = walker.currentNode;
    const raw = node.nodeValue || "";
    const matchedSym = symbols.find((s) => raw.trim() === s || raw.trim().startsWith(s));
    if (!matchedSym) continue;
    const idx = raw.indexOf(matchedSym);
    if (idx === -1) continue;

    const frag = document.createDocumentFragment();
    if (raw.slice(0, idx)) frag.appendChild(document.createTextNode(raw.slice(0, idx)));
    const span = document.createElement("span");
    span.className = "mode-sym";
    span.style.cssText = "display:inline-block;line-height:1;vertical-align:middle;transform-origin:50% 50%;will-change:transform;backface-visibility:hidden;transition:transform 340ms ease-in-out;";
    span.textContent = matchedSym;
    frag.appendChild(span);
    if (raw.slice(idx + matchedSym.length)) frag.appendChild(document.createTextNode(raw.slice(idx + matchedSym.length)));
    node.parentNode.replaceChild(frag, node);
    break;
  }
}

function initModeSymbolFeedback() {
  const modeButtons = document.querySelectorAll("#level-select .choice-btn");
  modeButtons.forEach((btn) => wrapSymbolTextNodeInButton(btn));

  if (modeSymbolAnimTimer) clearInterval(modeSymbolAnimTimer);
  let frameToggle = false;
  const applyFrames = () => {
    frameToggle = !frameToggle;
    modeButtons.forEach((btn) => {
      const symEl = btn.querySelector(".mode-sym");
      if (!symEl) return;
      const isSelected = Number(btn.dataset.level) === selectedLevel || btn.classList.contains("active");
      symEl.style.transform = isSelected && frameToggle ? "scale(1.15)" : "scale(1)";
    });
  };
  applyFrames();
  modeSymbolAnimTimer = setInterval(applyFrames, 520);
}

const isBossStage = (stage = currentStage) => !isTrainingMode && stage === BOSS_STAGE;
const getStageTargetCount = (stage = currentStage) =>
  isTrainingMode ? 9 : isBossStage(stage) ? BOSS_MAX_HP : MONSTERS_PER_STAGE;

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
  let head = 0, tail = 0;

  const enqueue = (x, y) => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const idx = y * w + x;
    if (visited[idx]) return;
    const i = idx * 4;
    const isBg = data[i + 3] <= 4 || (data[i] >= threshold && data[i + 1] >= threshold && data[i + 2] >= threshold);
    if (!isBg) return;
    visited[idx] = 1;
    queue[tail++] = idx;
  };

  for (let x = 0; x < w; x++) { enqueue(x, 0); enqueue(x, h - 1); }
  for (let y = 0; y < h; y++) { enqueue(0, y); enqueue(w - 1, y); }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    data[idx * 4 + 3] = 0;
    enqueue(x + 1, y); enqueue(x - 1, y); enqueue(x, y + 1); enqueue(x, y - 1);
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
      if (data[(y * w + x) * 4 + 3] > 8) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) return canvas;

  const sx = Math.max(0, minX - pad), sy = Math.max(0, minY - pad);
  const tw = Math.max(1, Math.min(w, maxX + pad + 1) - sx);
  const th = Math.max(1, Math.min(h, maxY + pad + 1) - sy);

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
  const frames = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (frames.length >= maxFrames) break;
      const sx = Math.max(0, Math.round(c * cellW + cellW * insetX));
      const sy = Math.max(0, Math.round(r * cellH + cellH * insetY));
      const cw = Math.max(1, Math.min(sw, Math.round((c + 1) * cellW - cellW * insetX)) - sx);
      const ch = Math.max(1, Math.min(sh, Math.round((r + 1) * cellH - cellH * insetY)) - sy);

      let frame = document.createElement("canvas");
      frame.width = cw;
      frame.height = ch;
      const fctx = frame.getContext("2d");
      fctx.imageSmoothingEnabled = false;
      fctx.drawImage(img, sx, sy, cw, ch, 0, 0, cw, ch);

      if (options.stripWhiteBg) clearOuterWhiteBackground(frame);
      if (options.trimBounds !== false) frame = trimTransparentBounds(frame, 1);
      frames.push(frame);
    }
  }
  return frames;
}

function buildSpriteOutlineMask(sprite) {
  const w = sprite.width, h = sprite.height;
  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = w;
  maskCanvas.height = h;
  const mctx = maskCanvas.getContext("2d");
  mctx.imageSmoothingEnabled = false;

  const sctx = sprite.getContext("2d");
  if (!sctx || w <= 0 || h <= 0) return maskCanvas;

  const srcData = sctx.getImageData(0, 0, w, h).data;
  const outImg = mctx.createImageData(w, h);
  const dstData = outImg.data;
  const isOpaque = (x, y) => x >= 0 && x < w && y >= 0 && y < h && srcData[(y * w + x) * 4 + 3] > 8;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!isOpaque(x, y)) continue;
      const touchesTransparent =
        !isOpaque(x - 1, y) || !isOpaque(x + 1, y) || !isOpaque(x, y - 1) || !isOpaque(x, y + 1) ||
        !isOpaque(x - 1, y - 1) || !isOpaque(x + 1, y - 1) || !isOpaque(x - 1, y + 1) || !isOpaque(x + 1, y + 1);
      if (touchesTransparent) {
        const idx = (y * w + x) * 4;
        dstData[idx] = dstData[idx + 1] = dstData[idx + 2] = dstData[idx + 3] = 255;
      }
    }
  }

  mctx.putImageData(outImg, 0, 0);
  return maskCanvas;
}

function getSpriteOutlineMask(sprite) {
  if (!sprite) return null;
  let mask = outlineCache.get(sprite);
  if (!mask) {
    mask = buildSpriteOutlineMask(sprite);
    outlineCache.set(sprite, mask);
  }
  return mask;
}

function drawSpriteContour(ctx, sprite, dx, dy, dw, dh, color, alpha = 1) {
  const mask = getSpriteOutlineMask(sprite);
  if (!mask || mask.width <= 0 || mask.height <= 0) return;

  const tempCanvas = document.createElement("canvas");
  tempCanvas.width = Math.max(1, Math.round(dw));
  tempCanvas.height = Math.max(1, Math.round(dh));
  const tctx = tempCanvas.getContext("2d");
  tctx.imageSmoothingEnabled = false;
  tctx.drawImage(mask, 0, 0, tempCanvas.width, tempCanvas.height);
  tctx.globalCompositeOperation = "source-in";
  tctx.fillStyle = color;
  tctx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  const rx = Math.round(dx), ry = Math.round(dy);
  for (const [ox, oy] of [
    [-1, 0], [1, 0], [0, -1], [0, 1],
    [-1, -1], [1, -1], [-1, 1], [1, 1],
  ]) {
    ctx.drawImage(tempCanvas, rx + ox, ry + oy);
  }
  ctx.restore();
}

async function loadOneHeroSlot(role, idx, force = false) {
  if (!force && loadedSheets[role][idx]?.length) return;
  const spec = ASSET_PATHS[role][idx];
  if (!spec) return;
  const img = await loadImagePromise(spec.src);
  if (img) {
    loadedSheets[role][idx] = sliceGridFrames(
      img,
      spec.cols,
      spec.rows,
      spec.count,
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
    for (const role of ["knight", "princess"]) {
      for (let i = 0; i < ASSET_PATHS[role].length; i++) {
        if (!(priorityHero === role && i === priorityHeroIdx)) restTasks.push(() => loadOneHeroSlot(role, i, force));
      }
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
  if (!list?.length) return null;
  for (let i = Math.max(0, Math.min(list.length - 1, tierIdx)); i >= 0; i--) {
    if (list[i]?.length > 0) return list[i];
  }
  return list.find((f) => f?.length > 0) || null;
}

function getHeroSpec(role, tierIdx) {
  return ASSET_PATHS[role]?.[Math.max(0, Math.min((ASSET_PATHS[role]?.length || 1) - 1, tierIdx))] || {};
}

function resolveHeroFrameEntry(role, tierIdx, motion, frame, tick) {
  const frames = getHeroFramesSafe(role, tierIdx);
  if (!frames?.length) return null;

  const spec = getHeroSpec(role, tierIdx);
  const clampIdx = (idx) => Math.max(0, Math.min(frames.length - 1, idx));

  if (typeof lockedHeroFrame === "number") {
    const idx = clampIdx(lockedHeroFrame);
    const isKnightVictoryFrame = role === "knight" && (idx === 4 || idx === 9);
    const isPrincessVictoryFrame = role === "princess" && (idx === 6 || idx === 7);
    const sizeBoost = isKnightVictoryFrame ? 1.22 : isPrincessVictoryFrame ? 1.14 : 1;
    return {
      sprite: frames[idx],
      flipX: role === "princess" && spec.flipHitFrame !== false && idx === 11,
      sizeBoost,
    };
  }

  if (role === "princess") {
    if (motion === "enter" || motion === "exit" || motion === "run") {
      const m = [2, 3];
      return { sprite: frames[clampIdx(m[Math.floor(tick / 6) % m.length])], flipX: false, sizeBoost: 1 };
    }
    if (motion === "hit") return { sprite: frames[clampIdx(11)], flipX: spec.flipHitFrame !== false, sizeBoost: 1 };
    if (motion === "timeout_pose") {
      const m = [4, 5];
      return { sprite: frames[clampIdx(m[Math.floor(tick / 14) % m.length])], flipX: false, sizeBoost: 1 };
    }
    if (motion === "victory" || motion === "evolved_pose") {
      const m = [6, 7];
      return { sprite: frames[clampIdx(m[Math.floor(tick / 10) % m.length])], flipX: false, sizeBoost: 1.14 };
    }
    if (motion === "magic_skill") {
      const m = [12, 13, 14, 15];
      return { sprite: frames[clampIdx(m[Math.min(m.length - 1, Math.max(0, frame))])], flipX: false, sizeBoost: 1 };
    }
    if (motion === "magic_cast") {
      const m = [8, 9, 10];
      return { sprite: frames[clampIdx(m[Math.min(m.length - 1, Math.max(0, frame))])], flipX: false, sizeBoost: 1 };
    }
    const idleMap = [0, 1];
    return { sprite: frames[clampIdx(idleMap[Math.floor(tick / 11) % idleMap.length])], flipX: false, sizeBoost: 1 };
  }

  const maps = {
    victory: [4, 9],
    evolved_pose: [4, 9],
    timeout_pose: [7, 8],
    run: [2, 3],
    basic_attack: [5, 6],
    thrust_dash: [10, 11, 12, 13, 19],
    jump_slam: [10, 15, 16, 17, 18, 19],
  };
  if (motion === "hit") return { sprite: frames[14 % frames.length], flipX: false, sizeBoost: 1 };
  if (motion === "back_jump_return") return { sprite: frames[Math.min(frames.length - 1, 19)], flipX: false, sizeBoost: 1 };
  if (maps[motion]) {
    const arr = maps[motion];
    const idx = motion === "victory" || motion === "evolved_pose" || motion === "timeout_pose" || motion === "run"
      ? arr[Math.floor(tick / (motion === "run" ? 7 : motion === "timeout_pose" ? 14 : 12)) % arr.length]
      : arr[frame % arr.length];
    const resolvedIdx = idx % frames.length;
    const isKnightVictoryFrame = motion === "victory" || motion === "evolved_pose" || resolvedIdx === 4 || resolvedIdx === 9;
    return { sprite: frames[resolvedIdx], flipX: false, sizeBoost: isKnightVictoryFrame ? 1.22 : 1 };
  }
  const idleMap = [0, 1];
  return { sprite: frames[idleMap[Math.floor(tick / 11) % idleMap.length] % frames.length], flipX: false, sizeBoost: 1 };
}

function drawCleanSprite(ctx, sprite, dx, dy, dw, dh, alpha = 1, tintColor = null, flipX = false) {
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  const rx = Math.round(dx), ry = Math.round(dy);
  const rw = Math.max(1, Math.round(dw)), rh = Math.max(1, Math.round(dh));

  if (flipX) {
    ctx.translate(rx + rw, ry);
    ctx.scale(-1, 1);
    ctx.drawImage(sprite, 0, 0, rw, rh);
    if (tintColor) {
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.42 * alpha;
      ctx.drawImage(sprite, 0, 0, rw, rh);
    }
  } else {
    ctx.drawImage(sprite, rx, ry, rw, rh);
    if (tintColor) {
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.42 * alpha;
      ctx.drawImage(sprite, rx, ry, rw, rh);
    }
  }
  ctx.restore();
}

function drawPixelHeroFallback(ctx, role, tierIdx, anchorX, groundY, targetH, alpha = 1) {
  const aura = HERO_TIERS[role]?.[tierIdx]?.aura || "#fde047";
  const w = Math.round(targetH * 0.52), h = Math.round(targetH * 0.85);
  const x = Math.round(anchorX - w * 0.5), y = Math.round(groundY - h);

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
  const { sprite, flipX, sizeBoost = 1 } = entry;
  const spec = getHeroSpec(role, tierIdx);
  const aspect = Math.max(0.25, sprite.width / Math.max(1, sprite.height));
  const maxWidth = role === "princess" ? targetH * 1.2 : targetH * 1.4;
  let dh = targetH * (spec.drawScale ?? 1) * sizeBoost;
  let dw = dh * aspect;
  if (dw > maxWidth) {
    dw = maxWidth;
    dh = dw / aspect;
  }

  const topLimit = 4, bottomLimit = PIXEL_H - 3;
  let dy = groundY - dh + (spec.footOffsetPx ?? 0);
  if (dy < topLimit) {
    const fitRatio = Math.max(12, bottomLimit - topLimit) / Math.max(1, dh);
    dh *= fitRatio;
    dw *= fitRatio;
    dy = topLimit;
  }

  drawCleanSprite(ctx, sprite, anchorX - dw * 0.5, dy, dw, dh, alpha, null, flipX);
  return true;
}

function pickMonsterSheetSprite(frames, state) {
  const mode = state.mode || "walk";
  const rowBase = mode === "hit" ? 6 : mode === "attack" ? 3 : 0;
  const col =
    mode === "attack" && typeof state.attackCol === "number"
      ? Math.max(0, Math.min(2, state.attackCol))
      : mode === "hit" && typeof state.hitCol === "number"
        ? Math.max(0, Math.min(2, state.hitCol))
        : Math.floor(state.tick / 9) % 3;
  return frames[Math.min(frames.length - 1, rowBase + col)];
}

function drawMonsterFromAsset(ctx, stageIdx, anchorX, baselineY, state, alpha = 1) {
  const frames = loadedSheets.monsters?.[stageIdx];
  if (!frames?.length) return false;
  const sprite = pickMonsterSheetSprite(frames, state);
  const cfg = ASSET_PATHS.monsters[stageIdx] || { drawH: 60, yOffset: 0, anchorMode: "ground" };

  const sizeScale = Math.max(0.5, Math.min(1.35, state.sizeScale ?? 1));
  const scale = (cfg.drawH * sizeScale) / Math.max(12, sprite.height || 12);
  const dw = Math.max(1, Math.round(sprite.width * scale));
  const dh = Math.max(1, Math.round(sprite.height * scale));
  const dx = Math.round(anchorX - dw * 0.5);
  const dy = cfg.anchorMode === "waist"
    ? Math.round(baselineY - dh * 0.5 + (cfg.yOffset ?? 0))
    : Math.round(baselineY - dh + (cfg.yOffset ?? 0));

  const isHitOrDying = Boolean(state.isHit || state.isDying || state.mode === "hit");
  const isRedOutline = Boolean(isHitOrDying || state.isAttackTargeted);
  if (state.isTargeted || isRedOutline) {
    const outlineColor = isRedOutline ? "#ef4444" : "#090d16";
    drawSpriteContour(ctx, sprite, dx, dy, dw, dh, outlineColor, alpha);
  }
  drawCleanSprite(ctx, sprite, dx, dy, dw, dh, alpha, isHitOrDying ? "#ef4444" : null);
  return true;
}

function drawBossDragon(ctx, anchorX, baselineY, state, alpha = 1) {
  const frames = loadedSheets.boss;
  const cfg = ASSET_PATHS.boss;
  const scale = cfg.drawH / Math.max(12, frames?.[0]?.height || 96);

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
  drawCleanSprite(ctx, sprite, dx, dy, dw, dh, alpha, state.isHit ? "#ef4444" : null);
}

function drawPixelMonster(ctx, stageIdx, anchorX, groundY, scale, hitFlash, alpha = 1) {
  const pal = MONSTER_PALETTES[stageIdx % MONSTER_PALETTES.length];
  const w = Math.round(18 * scale), h = Math.round(16 * scale);
  const px = Math.round(anchorX - w * 0.5), py = Math.round(groundY - h);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = hitFlash ? "#fca5a5" : pal.body;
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
  const offset = ((scrollOffset % peakW) + peakW) % peakW;
  ctx.fillStyle = color;
  for (let startX = -peakW - offset; startX < width + peakW; startX += peakW) {
    const midX = startX + peakW * 0.5;
    const topY = baseY - peakH;
    ctx.beginPath();
    ctx.moveTo(startX, baseY);
    ctx.lineTo(midX - peakW * 0.08, topY + peakH * 0.25);
    ctx.lineTo(midX, topY);
    ctx.lineTo(midX + peakW * 0.1, topY + peakH * 0.3);
    ctx.lineTo(startX + peakW, baseY);
    ctx.closePath();
    ctx.fill();

    if (ridgeOffset > 0) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      ctx.beginPath();
      ctx.moveTo(midX, topY);
      ctx.lineTo(midX - peakW * 0.12, topY + peakH * 0.45);
      ctx.lineTo(midX - peakW * 0.02, topY + peakH * 0.42);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = color;
    }
  }
}

function drawMagicMissile(ctx, m) {
  const headX = Math.round(m.x), headY = Math.round(m.y);
  const frameStep = (m.frameCount ?? 0) % 4;

  for (let t = 3; t >= 1; t--) {
    ctx.fillStyle = t === 1 ? "rgba(56, 189, 248, 0.55)" : "rgba(2, 132, 199, 0.35)";
    ctx.beginPath();
    ctx.arc(Math.round(headX - t * 9.5), Math.round(headY - (m.vy || 0) * t * 2.1), Math.max(2.5, 6.2 - t * 1.2), 0, Math.PI * 2);
    ctx.fill();
  }

  const r1 = 8 + (frameStep === 1 ? 0.6 : 0);
  const r2 = r1 * 0.75, r3 = r2 * 0.75;
  const x2 = headX - (r1 * 0.5 + r2 * 0.5);
  const x3 = x2 - (r2 * 0.5 + r3 * 0.5);

  for (const orb of [
    { x: x3, y: headY, r: r3, outer: "#0284c7", mid: "#38bdf8", core: "#e0f2fe" },
    { x: x2, y: headY, r: r2, outer: "#0369a1", mid: "#38bdf8", core: "#f0f9ff" },
    { x: headX, y: headY, r: r1, outer: "#1d4ed8", mid: "#38bdf8", core: "#ffffff" },
  ]) {
    ctx.fillStyle = orb.outer;
    ctx.beginPath(); ctx.arc(orb.x, orb.y, orb.r + 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = orb.mid;
    ctx.beginPath(); ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = orb.core;
    ctx.beginPath(); ctx.arc(orb.x + orb.r * 0.2, orb.y - orb.r * 0.15, Math.max(1.8, orb.r * 0.42), 0, Math.PI * 2); ctx.fill();
  }
}

function drawPixelFireball(ctx, m) {
  const isBoss = m.kind === "boss_fire";
  const isBig = m.kind === "big_fire" || isBoss;
  const sizeScale = isBoss ? 1.25 : 1.0;
  const x = Math.round(m.x), y = Math.round(m.y);
  const r = ((isBig ? 17 : 9.5) + (((m.frameCount ?? 0) % 4) % 2 === 0 ? 1.5 : -0.7)) * sizeScale;
  const angle = Math.atan2(m.targetY - m.startY, m.targetX - m.startX);
  const cos = Math.cos(angle), sin = Math.sin(angle);

  for (let i = 1; i <= (isBig ? 7 : 5); i++) {
    ctx.fillStyle = i % 3 === 0 ? "#991b1b" : i % 2 === 0 ? "#dc2626" : "#f97316";
    ctx.beginPath();
    ctx.arc(Math.round(x - cos * i * 8 * sizeScale), Math.round(y - sin * i * 8 * sizeScale), Math.max(2.5, Math.round(r * (0.68 - i * 0.05))), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = isBig ? "#fb923c" : "#f97316";
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#fde047";
  ctx.beginPath(); ctx.arc(x + cos * 2, y + sin * 2, Math.max(3, r * 0.65), 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#fffbeb";
  ctx.beginPath(); ctx.arc(x + cos * 3.5, y + sin * 3.5, Math.max(2, r * 0.35), 0, Math.PI * 2); ctx.fill();
}

function drawChargeOrbs(ctx, now) {
  chargeOrbs = chargeOrbs.filter((c) => now - c.startMs < c.durationMs);
  for (const c of chargeOrbs) {
    const p = Math.max(0, Math.min(1, (now - c.startMs) / c.durationMs));
    const curR = Math.max(3, (c.maxR || 14) * (0.25 + 0.75 * p));
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = c.outerColor || "#f97316";
    ctx.globalAlpha = 0.78;
    ctx.beginPath(); ctx.arc(Math.round(c.x), Math.round(c.y), curR * 1.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.coreColor || "#fef08a";
    ctx.globalAlpha = 0.96;
    ctx.beginPath(); ctx.arc(Math.round(c.x), Math.round(c.y), curR * 0.65, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

function drawActiveBeams(ctx, now) {
  activeBeams = activeBeams.filter((b) => now - b.startMs < b.durationMs);
  for (const b of activeBeams) {
    const p = Math.max(0, Math.min(1, (now - b.startMs) / b.durationMs));
    const headX = b.x1 + (b.x2 - b.x1) * Math.min(1, p * 1.45);
    const headY = b.y1 + (b.y2 - b.y1) * Math.min(1, p * 1.45);
    const fade = p > 0.7 ? Math.max(0, 1 - (p - 0.7) / 0.3) : 1;

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    for (const [color, width, alphaMult] of [["#16a34a", 10, 0.75], ["#4ade80", 5.5, 0.95], ["#dcfce7", 2.2, 1]]) {
      ctx.globalAlpha = fade * alphaMult;
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(headX, headY); ctx.stroke();
    }
    ctx.restore();
  }
}

function drawPixelMeteor(ctx, m, tick) {
  const x = Math.round(m.x), y = Math.round(m.y);
  const dx = m.targetX - m.startX, dy = m.targetY - m.startY;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len, nx = -uy, ny = ux;

  ctx.fillStyle = "rgba(249, 115, 22, 0.28)";
  ctx.beginPath(); ctx.arc(x, y, 36 + Math.sin(tick * 0.9) * 4, 0, Math.PI * 2); ctx.fill();

  for (let i = 8; i >= 1; i--) {
    const dist = i * 9.5;
    const tx = x - ux * dist, ty = y - uy * dist;
    const sideWave = Math.sin(tick * 0.85 + i * 1.2) * (3.5 + i * 0.6);
    ctx.fillStyle = i % 3 === 0 ? "#991b1b" : i % 2 === 0 ? "#dc2626" : "#f97316";
    ctx.beginPath(); ctx.arc(Math.round(tx + nx * sideWave), Math.round(ty + ny * sideWave), Math.max(5, 25 - i * 2.4), 0, Math.PI * 2); ctx.fill();

    const fragSide = i % 2 === 0 ? 1 : -1;
    ctx.fillStyle = i % 2 === 0 ? "#fde047" : "#fb923c";
    ctx.fillRect(Math.round(tx + nx * fragSide * (10 + i * 1.5)), Math.round(ty + ny * fragSide * (10 + i * 1.5)), 4, 4);
  }

  ctx.fillStyle = "#ea580c";
  ctx.beginPath(); ctx.arc(x, y, 29 + Math.sin(tick * 0.75) * 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#facc15";
  ctx.beginPath(); ctx.arc(x + ux * 2, y + uy * 2, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#291408";
  ctx.beginPath(); ctx.arc(x + ux * 3.5, y + uy * 3.5, 17, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = "#fb923c";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 7); ctx.lineTo(x + 3, y); ctx.lineTo(x + 10, y - 3);
  ctx.moveTo(x - 3, y + 9); ctx.lineTo(x + 4, y + 1.5); ctx.lineTo(x + 12, y + 7);
  ctx.stroke();

  ctx.fillStyle = "#451a03";
  ctx.beginPath(); ctx.arc(x - 4.5, y - 3, 3.5, 0, Math.PI * 2); ctx.arc(x + 6, y + 4.5, 3.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#fffbeb";
  ctx.beginPath(); ctx.arc(x + ux * 5, y + uy * 5, 4.8, 0, Math.PI * 2); ctx.fill();
}

function drawRollingBoulder(ctx, e, tick) {
  const p = e.travelProgress ?? 0;
  const curX = e.startX + (e.targetX - e.startX) * p;
  const r = e.radius ?? 11;
  const curY = e.y - r - Math.abs(Math.sin(p * Math.PI * 3)) * 2.5;
  const pts = [
    [-r * 0.85, -r * 0.35], [-r * 0.3, -r * 0.95], [r * 0.55, -r * 0.85], [r * 0.95, -r * 0.1],
    [r * 0.7, r * 0.8], [-r * 0.25, r * 0.95], [-r * 0.9, r * 0.45],
  ];

  ctx.save();
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.beginPath(); ctx.ellipse(Math.round(curX), Math.round(e.y + 1), r * 0.95, 2.5, 0, 0, Math.PI * 2); ctx.fill();

  ctx.translate(Math.round(curX), Math.round(curY));
  ctx.rotate(-p * Math.PI * 4.5 + tick * 0.04);

  ctx.fillStyle = "#78716c";
  ctx.beginPath();
  pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = "#57534e";
  ctx.beginPath();
  ctx.moveTo(-r * 0.85, r * 0.45); ctx.lineTo(-r * 0.25, r * 0.95); ctx.lineTo(r * 0.7, r * 0.8); ctx.lineTo(r * 0.95, -r * 0.1); ctx.lineTo(0, r * 0.15);
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = "#a8a29e";
  ctx.fillRect(-r * 0.4, -r * 0.55, r * 0.45, r * 0.35);

  ctx.strokeStyle = "#292524";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
  ctx.closePath(); ctx.stroke();
  ctx.restore();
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
    sparks.push({
      x: spawnX,
      y: bottomY,
      vx: normX * 2.4 + (Math.random() - 0.5) * 2.2,
      vy: -(3.8 + Math.random() * 4.2),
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
  spawnSparks(fxX, fxY, [auraColor, "#fde047", "#fb7185", "#38bdf8", "#4ade80", "#ffffff"], 34, 1.65);
}

function clearLevelUpVisualEffects() {
  effects = [];
  sparks = [];
  chargeOrbs = [];
  activeBeams = [];
  levelUpBeamAlpha = 0;
  levelUpFlashAlpha = 0;
}

function drawLevelUpRankBanner(ctx, now, auraColor) {
  if (!levelUpRankBannerActive) return;
  const elapsed = Math.max(0, now - levelUpRankBannerStartMs);
  const bobY = Math.sin(elapsed * 0.011) * 4.5;
  const bx = Math.round(pixelW * 0.5), by = Math.round(23 + bobY);
  const bannerLabel = isTrainingMode ? trainingCutsceneBannerText : "RANK UP";

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "900 16px sans-serif";
  ctx.fillStyle = "#090d16";
  ctx.fillText(bannerLabel, bx + 1.5, by + 1.5);
  ctx.strokeStyle = auraColor || "#f97316";
  ctx.lineWidth = 2.5;
  ctx.strokeText(bannerLabel, bx, by);
  ctx.fillStyle = "#fde047";
  ctx.fillText(bannerLabel, bx, by);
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

function bindLongPressDevToggle(btn, panel, durationMs = DEV_LONG_PRESS_MS) {
  if (!btn || !panel) return;
  let pressTimer = null;
  let triggeredByHold = false;

  const clearPressTimer = () => {
    if (pressTimer !== null) {
      clearTimeout(pressTimer);
      pressTimer = null;
    }
  };

  btn.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
    triggeredByHold = false;
    clearPressTimer();
    btn.classList.add("is-holding");
    pressTimer = setTimeout(() => {
      pressTimer = null;
      triggeredByHold = true;
      btn.classList.remove("is-holding");
      const isOpen = !panel.classList.toggle("hidden");
      btn.classList.toggle("active", isOpen);
    }, durationMs);
  });

  const cancelHold = () => {
    btn.classList.remove("is-holding");
    clearPressTimer();
  };

  btn.addEventListener("pointerup", cancelHold);
  btn.addEventListener("pointerleave", cancelHold);
  btn.addEventListener("pointercancel", cancelHold);
  btn.addEventListener("contextmenu", (e) => e.preventDefault());
  btn.addEventListener("click", (e) => {
    if (triggeredByHold) {
      triggeredByHold = false;
      return;
    }
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
}

bindLongPressDevToggle(devToggleBtn, devPanel, DEV_LONG_PRESS_MS);
bindLongPressDevToggle(questDevToggleBtn, questDevPanel, DEV_LONG_PRESS_MS);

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

  const isBoss = !isTrainingMode && stage === BOSS_STAGE;
  stageBanner.textContent = isBoss ? "- BOSS STAGE -" : `- STAGE ${stage} -`;
  stageBanner.classList.add(isBoss ? "boss-stage-anim" : "stage-normal-anim");
  bannerTimer = setTimeout(() => {
    stageBanner.classList.add("hidden");
    stageBanner.classList.remove("boss-stage-anim", "stage-normal-anim");
    bannerTimer = null;
  }, isBoss ? 3000 : 4000);
}

let heroPreviewAnimId = 0;
let heroPreviewFrameToggle = false;
let heroPreviewLastToggleMs = 0;

function renderHeroSelectionPreviews(now = performance.now()) {
  const canvases = document.querySelectorAll(".hero-preview-canvas");
  const size = 96;
  const baselineY = size - 5;

  if (!heroPreviewLastToggleMs) {
    heroPreviewLastToggleMs = now;
  }
  if (now - heroPreviewLastToggleMs >= 200) {
    heroPreviewFrameToggle = !heroPreviewFrameToggle;
    heroPreviewLastToggleMs = now;
  }

  canvases.forEach((cvs) => {
    const role = cvs.dataset.heroPreview;
    const isSelected = role === selectedHero;
    const ctx = cvs.getContext("2d");
    ensureCanvasSize(cvs, size, size);
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, size, size);

    const frames = loadedSheets[role]?.[0];
    if (!frames?.length) {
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
    const frameIdx = isSelected ? (heroPreviewFrameToggle ? 1 : 0) : 0;
    const sprite = frames[frameIdx % frames.length];
    const heroBoost = role === "knight" ? 1.21 : (spec.previewScale ?? spec.drawScale ?? 1);
    const footOffset = role === "knight" ? 6 : (spec.previewFootOffsetPx ?? spec.footOffsetPx ?? 0);

    const maxBox = size - 10;
    const baseScale = Math.min(maxBox / Math.max(1, sprite.width), maxBox / Math.max(1, sprite.height));
    const scale = Math.min(baseScale * heroBoost, maxBox / Math.max(1, sprite.height));
    const dw = Math.max(1, Math.round(sprite.width * scale));
    const dh = Math.max(1, Math.round(sprite.height * scale));
    const dx = Math.round((size - dw) * 0.5);
    const dy = Math.max(2, Math.round(Math.min(size - 2, baselineY + footOffset) - dh));
    ctx.drawImage(sprite, dx, dy, dw, dh);
  });

  const isStartVisible = startScreen && !startScreen.classList.contains("hidden");
  if (isStartVisible || gameState === "start") {
    heroPreviewAnimId = requestAnimationFrame(renderHeroSelectionPreviews);
  } else {
    heroPreviewAnimId = 0;
  }
}

function startHeroPreviewLoop() {
  if (heroPreviewAnimId) {
    cancelAnimationFrame(heroPreviewAnimId);
    heroPreviewAnimId = 0;
  }
  heroPreviewLastToggleMs = performance.now();
  heroPreviewAnimId = requestAnimationFrame(renderHeroSelectionPreviews);
}

function setPauseVisualState(paused) {
  pauseIconEl?.classList.toggle("hidden", paused);
  playIconEl?.classList.toggle("hidden", !paused);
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
  const minStepDx = 11.25;
  monsterLayout = orders.map((zOrder, idx) => ({
    dx: -(idx * minStepDx + (zOrder % 3) * 3.75),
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
  if (isTrainingMode) {
  return 0;
   }
    if (typeof lockedApproachOffset === "number") return lockedApproachOffset;
  const elapsed = 1 - Math.max(0, Math.min(1, timeLeft / STAGE_TIME_LIMIT));
  return Math.round(Math.pow(elapsed, 1.15) * Math.max(0, pixelW - 39 - (HERO_BASE_X + 57)));
}

function getGroundBaselineRange() {
  const grassTopY = PIXEL_H - 33;
  const grassBottomY = grassTopY + GRASS_THICKNESS;
  const brownHalfY = grassBottomY + (PIXEL_H - grassBottomY) * 0.5;
  const minY = grassTopY + 1.5;
  const maxY = Math.max(minY + 4, brownHalfY);
  return { grassTopY, grassBottomY, minY, maxY, spanY: maxY - minY };
}

function getHeroCenterY() {
  const heroGroundY = PIXEL_H - 33 + Math.round(GRASS_THICKNESS * 0.65);
  return heroGroundY - 36;
}

function getMonsterAnchor(mobIdx) {
  const { minY, spanY } = getGroundBaselineRange();
  const approachPx = getApproachOffset();
  const layout = monsterLayout[mobIdx] || { dx: -mobIdx * 11.25, dyNorm: 0.5, zOrder: mobIdx, fixedScale: 1 };
  const baseX = Math.min(pixelW - 21, Math.max(HERO_BASE_X + 57, pixelW - 39 - approachPx + layout.dx));
  const baseY = minY + (1 - layout.dyNorm) * spanY;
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
  const topIdx = attackingTargetIdx !== -1 && monsterAlive[attackingTargetIdx]
    ? attackingTargetIdx
    : getTopLayerMonsterIndex();
  if (topIdx !== -1) {
    const pos = getMonsterAnchor(topIdx);
    return { x: pos.x, y: pos.y - 15, index: topIdx };
  }
  const { grassTopY } = getGroundBaselineRange();
  return { x: Math.max(HERO_BASE_X + 57, pixelW - 39 - getApproachOffset()), y: grassTopY - 15, index: -1 };
}

function renderTitleShowcase() {
  titleCtx.clearRect(0, 0, 240, 84);
  titleCtx.fillStyle = "#0b1324";
  titleCtx.fillRect(0, 0, 240, 84);
  [
    { ch: "+", color: "#fde047", bg: "#1e3a8a" },
    { ch: "−", color: "#38bdf8", bg: "#14532d" },
    { ch: "×", color: "#f472b6", bg: "#4c1d95" },
    { ch: "÷", color: "#86efac", bg: "#7c2d12" },
  ].forEach((item, idx) => {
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

  if (isTrainingMode && trainingSubMode === "select") {
    resultCtx.fillStyle = theme.sky;
    resultCtx.fillRect(0, 0, 210, 126);
    resultCtx.fillStyle = theme.dirtDark;
    resultCtx.fillRect(0, 108, 210, 18);
    resultCtx.fillStyle = theme.grassTop;
    resultCtx.fillRect(0, 93, 210, GRASS_THICKNESS);

    const winFrames = resultHeroType === "princess" ? [6, 7] : [4, 9];
    const frameIdx = winFrames[Math.floor(animTick / 12) % winFrames.length];
    const prevLocked = lockedHeroFrame;
    lockedHeroFrame = frameIdx;
    drawHeroFromAsset(resultCtx, resultHeroType, resultTierIdx, 105, 102, 78, "victory", frameIdx, animTick);
    lockedHeroFrame = prevLocked;
    return;
  }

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

  if (stageIntroLastNowMs > 0) stageIntroPausedElapsedMs += Math.max(0, now - stageIntroLastNowMs);
  stageIntroLastNowMs = now;

  const p = Math.min(1, stageIntroPausedElapsedMs / STAGE_INTRO_DURATION_MS);
  heroX = -42 + (HERO_BASE_X + 42) * (1 - Math.pow(1 - p, 1.15));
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

function completeLevelUpCutsceneAndExit(now, skipReadyExit = false) {
  clearLevelUpVisualEffects();
  levelUpRankBannerActive = false;
  lockedHeroFrame = null;
  levelUpUseNextTier = true;
  heroYOffset = 0;
  heroScale = 1.0;
  nextStageOverlay.classList.add("hidden");

  if (skipReadyExit) {
    heroX = pixelW + 54;
    activeMotion = selectedHero === "princess" ? "exit" : "run";
    advanceToNextTrainingOrStage();
    return;
  }

  activeMotion = selectedHero === "princess" ? "exit" : "run";
  gameState = "levelup_ready";
  levelUpReadyStartMs = now;
}


function updateLevelUpCutsceneFrame(now) {
  const elapsed = Math.max(0, now - levelUpStartMs);
  const trainSpec = isTrainingMode && (trainingSubMode === "order" || trainingSubMode === "select")
    ? getTrainingOrderSpec(currentStage)
    : null;
  const isRankHoldOnly = Boolean(trainSpec && !trainSpec.rankUpOnClear);
  const nextTierIdx = trainSpec
    ? (trainSpec.rankUpOnClear ? trainSpec.nextTierIdx : trainSpec.startTierIdx)
    : Math.min(HERO_TIERS[selectedHero].length - 1, currentStage);
  const nextTier = HERO_TIERS[selectedHero][nextTierIdx];
  const centerX = Math.round(pixelW * 0.5);

  lockedHeroFrame = null;

  // 랭크 유지 스테이지(3, 5, 7단): 중앙 이동 -> 승리포즈(이펙트 포함) -> 우측 화면 밖 퇴장 후 다음 단 전환
  if (isRankHoldOnly) {
    const moveEndMs = 550;
    const victoryEndMs = moveEndMs + 1150;
    const exitDurationMs = 700;
    const exitEndMs = victoryEndMs + exitDurationMs;

    levelUpRankBannerActive = false;
    levelUpUseNextTier = false;
    heroYOffset = 0;
    heroScale = 1.0;

    if (elapsed < moveEndMs) {
      clearLevelUpVisualEffects();
      heroX = HERO_BASE_X + (centerX - HERO_BASE_X) * (elapsed / moveEndMs);
      activeMotion = selectedHero === "princess" ? "enter" : "run";
      return;
    }

    if (elapsed < victoryEndMs) {
      const beatIndex = Math.floor((elapsed - moveEndMs) / 225);
      heroX = centerX;
      activeMotion = "victory";
      lockedHeroFrame = selectedHero === "princess"
        ? (beatIndex % 2 === 0 ? 6 : 7)
        : (beatIndex % 2 === 0 ? 4 : 9);

      if (beatIndex !== levelUpWinFireworkBeat) {
        levelUpWinFireworkBeat = beatIndex;
        const [ox, oy] = [[-24, -44], [24, -48], [0, -56]][beatIndex % 3];
        spawnSparks(
          centerX + ox,
          PIXEL_H * 0.65 + oy,
          [nextTier.aura, "#fde047", "#fb7185", "#38bdf8", "#4ade80", "#ffffff"],
          24,
          1.35
        );
        effects.push({
          type: "slam_ring",
          x: centerX + ox,
          y: PIXEL_H * 0.65 + oy,
          r: 8,
          color: beatIndex % 2 === 0 ? "#fde047" : nextTier.aura,
          expandSpeed: 4.6,
          lineWidth: 2.8,
          decay: 0.055,
          life: 1.05,
        });
        triggerScreenShake();
      }
      return;
    }

    if (elapsed < exitEndMs) {
      clearLevelUpVisualEffects();
      const exitP = Math.min(1, Math.max(0, (elapsed - victoryEndMs) / exitDurationMs));
      const exitTargetX = pixelW + 54;
      heroX = centerX + (exitTargetX - centerX) * exitP;
      activeMotion = selectedHero === "princess" ? "exit" : "run";
      return;
    }

    heroX = pixelW + 54;
    activeMotion = selectedHero === "princess" ? "exit" : "run";
    completeLevelUpCutsceneAndExit(now, true);
    return;
  }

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

  if (elapsed < moveEndMs) {
    levelUpUseNextTier = false;
    heroX = HERO_BASE_X + (centerX - HERO_BASE_X) * (elapsed / moveEndMs);
    heroYOffset = 0;
    heroScale = 1;
    activeMotion = selectedHero === "princess" ? "enter" : "run";
    return;
  }

  if (elapsed < win3EndMs) {
    const beatIndex = Math.floor((elapsed - moveEndMs) / (win3CycleMs * 0.5));
    levelUpUseNextTier = false;
    heroX = centerX;
    heroYOffset = 0;
    heroScale = 1.0;
    activeMotion = "victory";
    lockedHeroFrame = selectedHero === "princess" ? (beatIndex % 2 === 0 ? 6 : 7) : (beatIndex % 2 === 0 ? 4 : 9);

    if (beatIndex !== levelUpWinFireworkBeat) {
      levelUpWinFireworkBeat = beatIndex;
      const [ox, oy] = [[-24, -44], [24, -48], [0, -56]][beatIndex % 3];
      spawnSparks(centerX + ox, PIXEL_H * 0.65 + oy, ["#fde047", "#fb7185", "#38bdf8", "#4ade80", "#ffffff"], 26, 1.45);
      effects.push({ type: "slam_ring", x: centerX + ox, y: PIXEL_H * 0.65 + oy, r: 8, color: beatIndex % 2 === 0 ? "#fde047" : "#fb7185", expandSpeed: 4.8, lineWidth: 2.8, decay: 0.055, life: 1.05 });
      triggerScreenShake();
    }
    return;
  }

  if (elapsed < idle1EndMs) {
    clearLevelUpVisualEffects();
    levelUpUseNextTier = false;
    heroX = centerX;
    heroYOffset = 0;
    heroScale = 1.0;
    activeMotion = "idle";
    lockedHeroFrame = (elapsed - win3EndMs) < idle1CycleMs * 0.5 ? 0 : 1;
    return;
  }

  if (elapsed < frame4EndMs) {
    levelUpUseNextTier = false;
    heroX = centerX;
    heroYOffset = -4;
    heroScale = 1.0;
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
    const jumpArc = Math.sin(Math.min(1, holdElapsed / 520) * Math.PI);
    const airborneOffset = holdElapsed < 500 ? -24 - jumpArc * 12 : -36 + Math.sin((holdElapsed - 500) * 0.012) * 2.5;
    heroX = centerX;
    heroYOffset = Math.min(-24, airborneOffset);
    heroScale = 1.0;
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
      const airCenterY = PIXEL_H - 33 + Math.round(GRASS_THICKNESS * 0.65) + heroYOffset - 40.5 * heroScale;
      [
        [8, nextTier.aura, 2.6, 4.0, 0.015, 1.05],
        [16, "#fde047", 3.5, 3.0, 0.016, 1.0],
        [24, "#ffffff", 4.4, 2.2, 0.018, 0.95],
      ].forEach(([r, color, expandSpeed, lineWidth, decay, life]) => {
        effects.push({ type: "slam_ring", x: centerX, y: airCenterY, r, color, expandSpeed, lineWidth, decay, life });
      });
      levelUpFlashAlpha = 0.25;
      triggerScreenShake();
    }

    levelUpBeamAlpha = Math.floor((holdElapsed - 500) / 90) % 2 === 0 ? 0.62 : 0.16;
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
    heroScale = 1.0;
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
    const spinIdx = isInSpin ? Math.min(spinFrames.length - 1, Math.floor((finaleElapsed / spinDurationMs) * spinFrames.length)) : spinFrames.length;

    levelUpUseNextTier = true;
    heroX = centerX;
    heroYOffset = 0;
    heroScale = 1.0;
    activeMotion = isInSpin ? (selectedHero === "princess" ? "magic_skill" : "basic_attack") : "victory";
    lockedHeroFrame = isInSpin ? spinFrames[spinIdx] : (selectedHero === "princess" ? 7 : 9);

    const charCenterY = PIXEL_H - 33 + Math.round(GRASS_THICKNESS * 0.65) + heroYOffset - 40.5 * heroScale;
    if (spinIdx !== levelUpActionFxStep) {
      levelUpActionFxStep = spinIdx;
      const ringColors = ["#fde047", "#38bdf8", nextTier.aura, "#fb923c", "#fb7185", "#4ade80", "#ffffff", "#fde047"];
      effects.push({
        type: "slam_ring",
        x: centerX,
        y: charCenterY,
        r: 12,
        color: ringColors[spinIdx % ringColors.length],
        expandSpeed: 13.5,
        lineWidth: 3.4,
        decay: 0.006,
        life: 1.0,
        persistent: true,
        maxR: Math.hypot(pixelW, PIXEL_H) * 0.72,
      });
      triggerScreenShake();
    }

    const expectedFireworks = Math.min(5, Math.floor((finaleElapsed / totalFinaleMs) * 5) + 1);
    while (levelUpFireworkCount < expectedFireworks) {
      triggerFullScreenFireworkBurst(levelUpFireworkCount++, nextTier.aura);
    }

    if (finaleElapsed - levelUpFountainTimerMs >= 45) {
      levelUpFountainTimerMs = finaleElapsed;
      spawnBottomWideFountainSparks([nextTier.aura, "#fde047", "#38bdf8", "#fb923c", "#fb7185", "#ffffff"], 18);
    }

    levelUpBeamAlpha = Math.floor(finaleElapsed / 85) % 2 === 0 ? 0.56 : 0.14;
    if (!isInSpin && finaleElapsed - spinDurationMs < 80) levelUpFlashAlpha = 0.22;
    return;
  }

  completeLevelUpCutsceneAndExit(now);
}

function advanceToNextTrainingOrStage() {
  gameState = "playing";
  nextStageOverlay.classList.add("hidden");
  clearSkillPopupImmediate();
  resetCutsceneFlags();
  isAnimating = false;
  if (levelUpPendingAllClear) return showResult("allClear");

  if (isTrainingMode && trainingSubMode === "order") {
    const nextDan = Math.max(1, Math.min(9, (Number(currentStage) || 1) + 1));
    trainingDan = nextDan;
    currentStage = nextDan;
    startStage();
    return;
  }

  currentStage = Math.min(TOTAL_STAGES, currentStage + 1);
  startStage();
}

function advanceAfterLevelUpOrReady() {
  if (gameState !== "levelup_ready") return;
  gameState = "playing";
  nextStageOverlay.classList.add("hidden");
  clearSkillPopupImmediate();
  resetCutsceneFlags();
  isAnimating = false;
  if (levelUpPendingAllClear) return showResult("allClear");

  if (isTrainingMode && trainingSubMode === "order") {
    const nextDan = Math.max(1, Math.min(9, (Number(currentStage) || 1) + 1));
    trainingDan = nextDan;
    currentStage = nextDan;
    startStage();
    return;
  }

  currentStage = Math.min(TOTAL_STAGES, currentStage + 1);
  startStage();
}

function updateLevelUpReadyExitFrame(now) {
  const centerX = Math.round(pixelW * 0.5);
  const exitTargetX = pixelW + 54;
  const p = Math.min(1, Math.max(0, now - levelUpReadyStartMs) / 700);

  clearLevelUpVisualEffects();
  levelUpRankBannerActive = false;
  levelUpUseNextTier = true;
  lockedHeroFrame = null;
  heroX = centerX + (exitTargetX - centerX) * p;
  heroYOffset = 0;
  activeMotion = p < 1 ? (selectedHero === "princess" ? "exit" : "run") : null;

  if (p >= 1) advanceToNextTrainingOrStage();
}

function emitBossDopamineBurst(x, y, aura, count = 18, speedBoost = 1.35) {
  spawnSparks(x, y, [aura, "#fde047", "#38bdf8", "#fb923c"], count, speedBoost);
  effects.push({ type: "slam_ring", x, y: Math.min(PIXEL_H - 27, y + 15), r: 15, color: aura, life: 1.15 });
  triggerScreenShake();
}

function updateBossDefeatSequenceFrame(now) {
  const centerX = Math.round(pixelW * 0.5);
  const maxTier = HERO_TIERS[selectedHero][HERO_TIERS[selectedHero].length - 1];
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
    heroScale = 1.0;

    if (moveP < 1) {
      levelUpBeamAlpha = 0;
      return;
    }

    const postMoveElapsed = moveElapsed - BOSS_VICTORY_MOVE_MS;
    levelUpBeamAlpha = Math.floor(postMoveElapsed / 85) % 2 === 0 ? 0.56 : 0.14;

    const burstIntervalMs = 110, maxPeriodicBursts = 5;
    const expectedPeriodicCount = Math.min(maxPeriodicBursts, Math.floor(postMoveElapsed / burstIntervalMs) + 1);
    while (bossPeriodicBurstCount < expectedPeriodicCount) {
      const [ox, oy] = [[-22, -26], [22, -22], [-16, 6], [18, 4], [0, -14]][bossPeriodicBurstCount % 5];
      emitBossDopamineBurst(centerX + ox, PIXEL_H * 0.5 + oy, maxTier.aura, 20, 1.5);
      bossPeriodicBurstCount += 1;
    }

    const rapidFinishMs = (maxPeriodicBursts - 1) * burstIntervalMs;
    if (postMoveElapsed >= rapidFinishMs) {
      const finaleElapsed = postMoveElapsed - rapidFinishMs;
      const expectedFireworks = Math.min(6, Math.floor(finaleElapsed / 520) + 1);
      while (bossFinaleFireworkCount < expectedFireworks) {
        triggerFullScreenFireworkBurst(bossFinaleFireworkCount++, maxTier.aura);
      }
      if (postMoveElapsed - bossDopamineTimerMs >= 45) {
        bossDopamineTimerMs = postMoveElapsed;
        spawnBottomWideFountainSparks([maxTier.aura, "#fde047", "#38bdf8", "#fb923c", "#fb7185", "#ffffff"], 18);
      }
    }

    if (postMoveElapsed >= BOSS_DOPAMINE_HOLD_MS) {
      heroX = centerX;
      heroYOffset = 0;
      heroScale = 1.0;
      activeMotion = "evolved_pose";
      levelUpBeamAlpha = 0;
      gameState = "boss_all_clear_ready";
      nextStagePrompt.textContent = "TAP FOR VICTORY";
      nextStageOverlay.classList.remove("hidden");
    }
  }
}

function stepLinearProjectile(m) {
  const dx = m.targetX - m.x, dy = m.targetY - m.y;
  const dist = Math.hypot(dx, dy), step = m.stepDist ?? 18;
  m.frameCount = (m.frameCount ?? 0) + 1;
  if (dist <= step) {
    m.x = m.targetX; m.y = m.targetY; m.arrived = true;
    return;
  }
  m.x += (dx / dist) * step;
  m.y += (dy / dist) * step;
}

function renderBattleLoop(now = performance.now()) {
  if (gameState === "playing" && !isPaused) {
    if (timeAttackLastTickMs > 0) {
      timeAttackElapsedMs += Math.max(0, now - timeAttackLastTickMs);
    }
    timeAttackLastTickMs = now;
  } else {
    timeAttackLastTickMs = now;
  }

  const isCutscene =
    gameState === "levelup_cutscene" || gameState === "levelup_ready" ||
    gameState === "boss_defeat_fade" || gameState === "boss_victory_move" || gameState === "boss_all_clear_ready";

  animTick += 1;
  if (gameState === "start") renderHeroSelectionPreviews();
  if (gameState === "playing" && !isPaused) scrollX = (scrollX + 0.95) % 6000;
  if (stageIntroActive) updateStageIntroRunFrame(now);
  if (gameState === "levelup_cutscene") updateLevelUpCutsceneFrame(now);
  if (gameState === "levelup_ready") updateLevelUpReadyExitFrame(now);
  if (gameState === "boss_defeat_fade" || gameState === "boss_victory_move") updateBossDefeatSequenceFrame(now);
  if (monsterHitTimer > 0 && --monsterHitTimer === 0) monsterHitIndex = -1;

  battleCtx.clearRect(0, 0, pixelW, PIXEL_H);
  const trainSpec = isTrainingMode && (trainingSubMode === "order" || trainingSubMode === "select")
   ? getTrainingOrderSpec(currentStage)
   : null;
 
  const theme = WORLD_THEMES[
    trainSpec ? trainSpec.themeIdx : Math.min(WORLD_THEMES.length - 1, currentStage - 1)
  ];
  const maxTierIdx = HERO_TIERS[selectedHero].length - 1;
  const isLevelUpPhase = gameState === "levelup_cutscene" || gameState === "levelup_ready";
  const baseTierIdx = trainSpec
    ? trainSpec.startTierIdx
    : Math.min(maxTierIdx, currentStage - 1);
  const displayTierIdx = isLevelUpPhase && levelUpUseNextTier
    ? (trainSpec ? (trainSpec.rankUpOnClear ? trainSpec.nextTierIdx : trainSpec.startTierIdx) : Math.min(maxTierIdx, currentStage))
    : baseTierIdx;
  const tier = HERO_TIERS[selectedHero][displayTierIdx];

  const { grassTopY, grassBottomY, minY, spanY } = getGroundBaselineRange();
  const heroGroundY = grassTopY + Math.round(GRASS_THICKNESS * 0.65);
  const heroH = 81 * heroScale, heroWaistY = heroGroundY - heroH * 0.48;

  battleCtx.fillStyle = theme.sky;
  battleCtx.fillRect(0, 0, pixelW, grassTopY);

  const cloudSpan = 144;
  const cloudOffset = (((scrollX * 0.28) % cloudSpan) + cloudSpan) % cloudSpan;
  for (let cx = -cloudSpan - cloudOffset, idx = 0; cx < pixelW + cloudSpan; cx += cloudSpan, idx++) {
    drawPixelCloud(battleCtx, cx, 9 + (idx % 2) * 13.5, (idx % 2 === 0 ? 1 : 0.82) * 1.5, theme.cloud, theme.cloudHi);
  }

  drawMountainLayer(battleCtx, pixelW, grassTopY, scrollX * 0.14, 165, 39, theme.mtnFar, 1);
  drawMountainLayer(battleCtx, pixelW, grassTopY, scrollX * 0.24, 117, 25.5, theme.mtnNear, 0);

  const tileSize = 21, offsetGround = Math.floor(scrollX % tileSize);
  for (let x = -tileSize - offsetGround; x < pixelW + tileSize; x += tileSize) {
    battleCtx.fillStyle = theme.dirt;
    battleCtx.fillRect(x, grassBottomY, tileSize, PIXEL_H - grassBottomY);
    battleCtx.fillStyle = theme.grassTop;
    battleCtx.fillRect(x, grassTopY, tileSize, GRASS_THICKNESS);
  }

  const renderAsDragon = isBossStage() || Boolean(trainSpec?.isDragon);
  if (renderAsDragon) {
    const showDragon = !isBossStage()
      ? !isCutscene
      : (gameState === "boss_defeat_fade"
          ? bossFadeAlpha > 0
          : bossHp > 0 && gameState !== "boss_victory_move" && gameState !== "boss_all_clear_ready");

    if (showDragon) {
      const bossPos = getBossAnchor();
      const dragonHit = monsterHitIndex === 0 && monsterHitTimer > 0;
      const dragonMode = gameState === "boss_defeat_fade"
        ? "dying"
        : (bossAnimMode === "attack"
            ? "attack"
            : (dragonHit || bossAnimMode === "hit" ? "hit" : "walk"));
      drawBossDragon(
        battleCtx,
        bossPos.x,
        bossPos.y,
        {
          mode: dragonMode,
          attackFrame: bossAttackFrame,
          tick: animTick,
          isHit: dragonHit,
        },
        isBossStage() && gameState === "boss_defeat_fade" ? Math.max(0, bossFadeAlpha) : 0.98
      );
    }

  } else {
    const mobIdxCfg = trainSpec
      ? trainSpec.mobIdx
      : Math.min(ASSET_PATHS.monsters.length - 1, currentStage - 1);
    const cfg = ASSET_PATHS.monsters[mobIdxCfg];
    const targetIdx = attackingTargetIdx !== -1 && monsterAlive[attackingTargetIdx]
      ? attackingTargetIdx
      : getTopLayerMonsterIndex();
    const aliveIndices = monsterAlive.map((alive, idx) => (alive ? idx : -1)).filter((idx) => idx !== -1);
    const orderedIndices = [...aliveIndices].sort((a, b) => (monsterLayout[a]?.zOrder ?? a) - (monsterLayout[b]?.zOrder ?? b));
    const totalAlive = orderedIndices.length;

    for (let drawOrder = 0; drawOrder < totalAlive; drawOrder++) {
      const mobIdx = orderedIndices[drawOrder];
      const rankFromTop = totalAlive - 1 - drawOrder;
      const ratio = totalAlive > 1 ? rankFromTop / (totalAlive - 1) : 0;

      const pos = getMonsterAnchor(mobIdx);
      const layerY = minY + (1 - ratio) * spanY;
      const baselineY = monsterOverridePos[mobIdx]
        ? pos.y
        : cfg.anchorMode === "waist"
          ? heroWaistY - 7.5 + (1 - ratio) * 21 + Math.sin(animTick * 0.1 + mobIdx * 1.1) * cfg.jitterY
          : Math.min(minY + spanY, Math.max(minY, Math.round(layerY + (cfg.footAdjust ?? 0))));

      const isTargeted = !isCutscene && mobIdx === targetIdx;
      const isAttackTargeted = !isCutscene && isTargeted && attackingTargetIdx === mobIdx;
      const hitFlash = mobIdx === monsterHitIndex && monsterHitTimer > 0;
      const act = monsterActionState[mobIdx];
      const alpha = isCutscene ? 0.08 : (isTargeted ? 1 : 0.84);

      if (!drawMonsterFromAsset(
        battleCtx,
        mobIdxCfg,
        pos.x,
        baselineY,
        {
          mode: hitFlash ? "hit" : (act?.mode || "walk"),
          attackCol: act?.attackCol,
          hitCol: hitFlash ? 1 : undefined,
          isHit: hitFlash,
          isTargeted,
          isAttackTargeted,
          tick: animTick + mobIdx * 6,
          sizeScale: 1,
        },
        alpha
      )) {
        drawPixelMonster(battleCtx, mobIdxCfg, pos.x, baselineY, 1.72, hitFlash, alpha);
      }
    }

    if (!isCutscene && dyingMonsters.length > 0) {
      dyingMonsters = dyingMonsters.filter((dm) => {
        const p = Math.min(1, Math.max(0, now - dm.startMs) / dm.durationMs);
        if (p >= 1) return false;
        const knockbackX = Math.min(pixelW - 14, dm.x + p * 26);
        const fadeAlpha = Math.max(0, 1 - Math.pow(p, 1.15));
        const liftY = -Math.sin(p * Math.PI) * 4;
        const hitCol = p < 0.35 ? 0 : p < 0.7 ? 1 : 2;
        if (!drawMonsterFromAsset(
          battleCtx,
          dm.mobIdxCfg,
          knockbackX,
          dm.baselineY + liftY,
          { mode: "hit", hitCol, isHit: true, isDying: true, isTargeted: false, isAttackTargeted: true, tick: dm.tick, sizeScale: 1 },
          fadeAlpha
        )) {
          drawPixelMonster(battleCtx, dm.mobIdxCfg, knockbackX, dm.baselineY + liftY, 1.72, true, fadeAlpha);
        }
        return true;
      });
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

  const isRankHoldExit =
    gameState === "levelup_cutscene" &&
    isTrainingMode &&
    (trainingSubMode === "order" || trainingSubMode === "select") &&
    !getTrainingOrderSpec(currentStage)?.rankUpOnClear;

  const drawX = stageIntroActive
    ? Math.max(-42, Math.min(HERO_BASE_X, heroX))
    : isRankHoldExit
      ? Math.max(63, Math.min(pixelW + 54, heroX))
      : gameState === "levelup_ready"
        ? Math.max(63, Math.min(pixelW + 54, heroX))
        : isCutscene
          ? Math.max(63, Math.min(pixelW - 63, heroX))
          : selectedHero === "princess"
            ? HERO_BASE_X
            : Math.max(63, Math.min(pixelW - 36, heroX));
  drawHeroFromAsset(battleCtx, selectedHero, displayTierIdx, drawX, heroGroundY + heroYOffset, heroH, activeMotion, motionFrame, animTick);

  drawChargeOrbs(battleCtx, now);
  drawActiveBeams(battleCtx, now);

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
    battleCtx.globalAlpha = e.type === "golem_boulder"
      ? Math.max(0, Math.min(1, e.life))
      : e.persistent
        ? Math.max(0.5, Math.min(0.95, e.life))
        : Math.max(0, e.life) * 0.95;

    if (e.type === "golem_boulder") {
      drawRollingBoulder(battleCtx, e, animTick);
    } else if (e.type === "split_slash") {
      const spread = (1 - e.life) * 27;
      battleCtx.strokeStyle = e.color || "#fde047";
      battleCtx.lineWidth = e.lineWidth ?? 4.2;
      battleCtx.beginPath();
      battleCtx.moveTo(e.x - 30, e.y - 21 - spread); battleCtx.lineTo(e.x + 33, e.y + 18 - spread);
      battleCtx.stroke();
      battleCtx.strokeStyle = "#38bdf8";
      battleCtx.lineWidth = 2.7;
      battleCtx.beginPath();
      battleCtx.moveTo(e.x - 27, e.y - 12 + spread); battleCtx.lineTo(e.x + 36, e.y + 25.5 + spread);
      battleCtx.stroke();
    } else if (e.type === "gather_ring") {
      const progress = Math.max(0, Math.min(1, 1 - e.life));
      const easedIn = Math.pow(progress, 1.35);
      const startRx = e.startRx ?? 78, startRy = e.startRy ?? 39;
      const endRx = e.endRx ?? 6.8, endRy = e.endRy ?? 3.3;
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
      battleCtx.beginPath(); battleCtx.ellipse(e.x, e.y, curRx, curRy, 0, 0, Math.PI * 2); battleCtx.stroke();

      battleCtx.globalAlpha = Math.max(0, Math.min(1, fadeEnvelope)) * 0.55;
      battleCtx.strokeStyle = "#ffffff";
      battleCtx.lineWidth = Math.max(2.2, (e.lineWidth ?? 7.8) * 0.35);
      battleCtx.shadowBlur = (e.blurAmount ?? 14) * 0.6;
      battleCtx.beginPath(); battleCtx.ellipse(e.x, e.y, curRx, curRy, 0, 0, Math.PI * 2); battleCtx.stroke();
    } else if (e.type === "launch_ring") {
      battleCtx.strokeStyle = e.color || "#38bdf8";
      battleCtx.lineWidth = e.lineWidth ?? 3.3;
      battleCtx.beginPath(); battleCtx.arc(e.x, e.y, Math.max(4.5, e.r), 0, Math.PI * 2); battleCtx.stroke();
    } else {
      battleCtx.strokeStyle = e.color || "#fde047";
      battleCtx.lineWidth = e.type === "slam_ring" ? (e.lineWidth ?? 3.9) : 2.2;
      battleCtx.beginPath(); battleCtx.arc(e.x, e.y, Math.max(6, e.r), 0, Math.PI * 2); battleCtx.stroke();
    }
    battleCtx.restore();

    if (e.type === "golem_boulder") {
      if (e.travelProgress < 1) e.travelProgress = Math.min(1, (e.travelProgress ?? 0) + (e.travelSpeed ?? 0.022));
      else e.life -= e.decay ?? 0.14;
    } else if (e.type === "gather_ring") {
      e.life -= e.decay ?? 0.032;
    } else if (e.type === "launch_ring") {
      e.r += e.expandSpeed ?? 5.7;
      e.life -= e.decay ?? 0.065;
    } else if (e.type !== "split_slash") {
      e.r = Math.min(e.maxR ?? Infinity, e.r + (e.type === "slam_ring" ? (e.expandSpeed ?? 6.3) : 3.9));
      e.life = e.persistent ? Math.max(0.5, e.life - (e.decay ?? 0.008)) : e.life - (e.decay ?? 0.055);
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

const getRemainingEnemyCount = () => (isBossStage() ? Math.max(0, bossHp) : monsterAlive.filter(Boolean).length);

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
  const prevMotion = activeMotion, prevFrame = motionFrame;
  activeMotion = "hit";
  motionFrame = 0;
  setTimeout(() => {
    if (activeMotion === "hit") {
      activeMotion = prevMotion;
      motionFrame = prevFrame;
    }
  }, 320);
}

function applyCounterImpactAtHero(strikeY, slashColor, sparkColors, sparkCount, speedBoost = 1) {
  triggerHeroHitPose();
  effects.push({ type: "slash", x: HERO_BASE_X, y: strikeY, r: 12, color: slashColor, life: 0.9 });
  spawnSparks(HERO_BASE_X, strikeY, sparkColors, sparkCount, speedBoost);
  triggerScreenShake();
  triggerMissFlash();
}

function performMonsterCounterAttack(onDone) {
  const strikeX = HERO_BASE_X + 15, strikeY = PIXEL_H - 45;
  const grassLineY = PIXEL_H - 33 + Math.round(GRASS_THICKNESS * 0.65);
  const trainSpec = isTrainingMode && (trainingSubMode === "order" || trainingSubMode === "select")
   ? getTrainingOrderSpec(currentStage)
   : null;

  const useBossAttack = isBossStage() || Boolean(trainSpec?.isDragon);
  const effectiveMobIdx = trainSpec
    ? trainSpec.mobIdx
    : Math.max(0, Math.min(ASSET_PATHS.monsters.length - 1, currentStage - 1));

    if (useBossAttack) {
    const bossPos = getBossAnchor();
    const chargeX = bossPos.x - 48, chargeY = bossPos.y - 96;
    bossAnimMode = "attack";
    bossAttackFrame = 0;
    chargeOrbs.push({ x: chargeX, y: chargeY, maxR: 15, outerColor: "#f97316", coreColor: "#fef08a", startMs: performance.now(), durationMs: 280 });

    setTimeout(() => {
      bossAnimMode = "attack";
      bossAttackFrame = 1;
      magicProjectiles.push({ kind: "boss_fire", startX: chargeX, startY: chargeY, x: chargeX, y: chargeY, targetX: strikeX, targetY: strikeY, stepDist: 20 });
    }, 280);
    setTimeout(() => {
      magicProjectiles.forEach((p) => { if (p.kind === "boss_fire") p.removeNow = true; });
      bossAnimMode = "attack";
      bossAttackFrame = 2;
      applyCounterImpactAtHero(strikeY, "#f97316", ["#ef4444", "#f97316", "#fde047"], 28, 1.35);
    }, 540);
    setTimeout(() => {
      bossAnimMode = "walk";
      bossAttackFrame = 0;
      onDone();
    }, 820);
    return;
  }

  const attackerIdx = getTopLayerMonsterIndex();
  if (attackerIdx === -1) return onDone();
  const startPos = getMonsterAnchor(attackerIdx);

  if (effectiveMobIdx === 0 || effectiveMobIdx === 1) {
    const lerp = (a, b, t) => a + (b - a) * t;
    monsterActionState[attackerIdx] = { mode: "attack", attackCol: 0 };
    for (const [t, yOff, delay, col] of [[0.22, -2, 0, 0], [0.52, -5, 85, 0], [0.82, -2, 170, 1], [1.0, 0, 250, 1]]) {
      setTimeout(() => {
        monsterActionState[attackerIdx] = { mode: "attack", attackCol: col };
        monsterOverridePos[attackerIdx] = { x: lerp(startPos.baseX, strikeX + 18, t), y: startPos.baseY + yOff };
      }, delay);
    }
    setTimeout(() => {
      monsterActionState[attackerIdx] = { mode: "attack", attackCol: 2 };
      applyCounterImpactAtHero(strikeY, "#ef4444", ["#ef4444", "#fca5a5", "#7f1d1d"], 16);
    }, 360);
    setTimeout(() => {
      delete monsterOverridePos[attackerIdx];
      delete monsterActionState[attackerIdx];
      onDone();
    }, 640);
    return;
  }

  if (effectiveMobIdx === 2) {
    const boulderStartX = startPos.baseX - 20;
    monsterActionState[attackerIdx] = { mode: "attack", attackCol: 0 };
    setTimeout(() => {
      monsterActionState[attackerIdx] = { mode: "attack", attackCol: 1 };
      effects.push({ type: "golem_boulder", startX: boulderStartX, targetX: HERO_BASE_X + 10, travelProgress: 0, travelSpeed: 0.024, y: grassLineY, radius: 11, decay: 0.14, life: 1.0 });
      spawnSparks(boulderStartX, grassLineY - 2, ["#a8a29e", "#78716c", "#d6d3d1"], 10, 0.75);
      triggerScreenShake();
    }, 200);
    setTimeout(() => {
      monsterActionState[attackerIdx] = { mode: "attack", attackCol: 2 };
      applyCounterImpactAtHero(strikeY, "#a8a29e", ["#a8a29e", "#78716c", "#ef4444"], 16, 1.0);
    }, 900);
    setTimeout(() => {
      delete monsterActionState[attackerIdx];
      onDone();
    }, 1100);
    return;
  }

  if (effectiveMobIdx === 3) {
    const handX = startPos.baseX - 18, handY = startPos.baseY - 24;
    monsterActionState[attackerIdx] = { mode: "attack", attackCol: 0 };
    chargeOrbs.push({ x: handX, y: handY, maxR: 7, outerColor: "#f97316", coreColor: "#fef08a", startMs: performance.now(), durationMs: 220 });
    setTimeout(() => {
      monsterActionState[attackerIdx] = { mode: "attack", attackCol: 1 };
      magicProjectiles.push({ kind: "imp_fire", startX: handX, startY: handY, x: handX, y: handY, targetX: strikeX, targetY: strikeY, stepDist: 17 });
    }, 220);
    setTimeout(() => {
      magicProjectiles.forEach((p) => { if (p.kind === "imp_fire") p.removeNow = true; });
      monsterActionState[attackerIdx] = { mode: "attack", attackCol: 2 };
      applyCounterImpactAtHero(strikeY, "#f97316", ["#ef4444", "#f97316", "#fde047"], 16, 1.05);
    }, 460);
    setTimeout(() => {
      delete monsterActionState[attackerIdx];
      onDone();
    }, 680);
    return;
  }

  monsterActionState[attackerIdx] = { mode: "attack", attackCol: 0 };
  setTimeout(() => {
    monsterActionState[attackerIdx] = { mode: "attack", attackCol: 1 };
    activeBeams.push({ x1: startPos.baseX - 28, y1: startPos.baseY - 58, x2: strikeX, y2: strikeY, startMs: performance.now(), durationMs: 320 });
  }, 220);
  setTimeout(() => {
    monsterActionState[attackerIdx] = { mode: "attack", attackCol: 2 };
    applyCounterImpactAtHero(strikeY, "#4ade80", ["#4ade80", "#86efac", "#ef4444"], 18, 1.15);
  }, 460);
  setTimeout(() => {
    delete monsterActionState[attackerIdx];
    onDone();
  }, 720);
}

function enqueueDyingMonster(mobIdx) {
  const pos = getMonsterAnchor(mobIdx);
  const trainSpec = isTrainingMode && (trainingSubMode === "order" || trainingSubMode === "select")
   ? getTrainingOrderSpec(currentStage)
   : null;
  const mobIdxCfg = trainSpec
    ? trainSpec.mobIdx
    : Math.min(ASSET_PATHS.monsters.length - 1, currentStage - 1);
  const cfg = ASSET_PATHS.monsters[mobIdxCfg];
  const { minY, spanY } = getGroundBaselineRange();
  const heroWaistY = minY - 1.5 + Math.round(GRASS_THICKNESS * 0.65) - 81 * 0.48;
  const ratio = MONSTERS_PER_STAGE > 1 ? (pos.layout?.dyNorm ?? 0.5) : 0;
  const layerY = minY + (1 - ratio) * spanY;
  const baselineY = cfg.anchorMode === "waist"
    ? heroWaistY - 7.5 + (1 - ratio) * 21
    : Math.min(minY + spanY, Math.max(minY, Math.round(layerY + (cfg.footAdjust ?? 0))));

  dyingMonsters.push({ mobIdxCfg, x: pos.x, baselineY, tick: animTick + mobIdx * 6, startMs: performance.now(), durationMs: 420 });
  effects.push({ type: "slash", x: pos.x, y: baselineY - 18, r: 10, color: "#ef4444", life: 0.75 });
  spawnSparks(pos.x, baselineY - 18, ["#ef4444", "#fca5a5", "#fde047"], 14, 0.95);
}

function applyEnemyDamage(targetIdx, hitX, hitY) {
  lockedApproachOffset = null;
  const trainSpec = isTrainingMode && (trainingSubMode === "order" || trainingSubMode === "select")
   ? getTrainingOrderSpec(currentStage)
   : null;


  if (trainSpec?.isDragon) {
    const bossPos = getBossAnchor();
    const ringX = hitX ?? bossPos.x;
    const ringY = hitY ?? (bossPos.y - 45);
    bossAnimMode = "hit";
    monsterHitIndex = 0;
    monsterHitTimer = 18;
    effects.push({ type: "slam_ring", x: ringX, y: ringY, r: 12, color: "#f97316", expandSpeed: 5.2, lineWidth: 3.4, decay: 0.045, life: 1.1 });
    spawnSparks(ringX, ringY, ["#ef4444", "#f97316", "#fde047"], 28, 1.25);
    setTimeout(() => {
      if (gameState === "playing" && bossAnimMode === "hit") {
        bossAnimMode = "walk";
      }
    }, 320);
    if (targetIdx !== -1 && monsterAlive[targetIdx]) {
      monsterAlive[targetIdx] = false;
    }
    if (attackingTargetIdx === targetIdx) attackingTargetIdx = -1;
    updateMonsterCountUI();
    return;
  }

  if (isBossStage()) {
    bossHp = Math.max(0, bossHp - 1);
    if (bossHp > 0) {
      bossAnimMode = "hit";
      monsterHitIndex = 0;
      monsterHitTimer = 18;
      setTimeout(() => {
        if (gameState === "playing" && bossHp > 0 && bossAnimMode === "hit") bossAnimMode = "walk";
      }, 280);
    } else {
      const bossPos = getBossAnchor();
      const ringX = hitX ?? bossPos.x, ringY = hitY ?? (bossPos.y - 45);
      effects.push({ type: "slam_ring", x: ringX, y: ringY, r: 15, color: "#fde047", life: 1.15 });
      spawnSparks(ringX, ringY, ["#fde047", "#f97316", "#38bdf8"], 56, 1.5);
      startBossDefeatSequence();
    }
  } else if (targetIdx !== -1 && monsterAlive[targetIdx]) {
    monsterAlive[targetIdx] = false;
    enqueueDyingMonster(targetIdx);
  }
  if (attackingTargetIdx === targetIdx) attackingTargetIdx = -1;
  updateMonsterCountUI();
}

function launchMagicProjectile(kind, startX, startY, hitX, hitY, flightMs, stepDist) {
  magicProjectiles.push({ kind, startX, startY, x: startX, y: startY, targetX: hitX, targetY: hitY, stepDist, frameCount: 0 });
  return flightMs;
}

function performPrincessMagicSequence(_tier, hitX, hitY, targetIdx, onDone) {
  const isMeteor = comboCount % 5 === 0;
  const isFireball = !isMeteor && comboCount % 3 === 0;
  const startX = HERO_BASE_X + 33, startY = hitY - 21;

  if (isMeteor) {
    activeMotion = "magic_skill";
    motionFrame = 0;
    showSkillPopup("METEOR!", "#f97316");
    const meteorStartX = Math.max(18, hitX - 138), meteorStartY = 9;
    const stepDist = 5.25;
    const travelMs = Math.max(600, Math.round((Math.hypot(hitX - meteorStartX, hitY - meteorStartY) / stepDist) * 16.67));

    [280, 560, 840].forEach((d, i) => setTimeout(() => { motionFrame = i + 1; }, d));
    setTimeout(() => {
      magicProjectiles.push({ kind: "meteor", startX: meteorStartX, startY: meteorStartY, x: meteorStartX, y: meteorStartY, targetX: hitX, targetY: hitY, stepDist, frameCount: 0 });
    }, 1140);
    setTimeout(() => {
      magicProjectiles.forEach((p) => { if (p.kind === "meteor") p.removeNow = true; });
      motionFrame = 3;
      monsterHitIndex = targetIdx;
      monsterHitTimer = 20;
      effects.push({ type: "slam_ring", x: hitX, y: hitY, r: 18, color: "#f97316", expandSpeed: 8.1, lineWidth: 4.5, decay: 0.05, life: 1.3 });
      effects.push({ type: "slam_ring", x: hitX, y: hitY, r: 9, color: "#fde047", expandSpeed: 5.4, lineWidth: 3, decay: 0.055, life: 1.2 });
      spawnSparks(hitX, hitY, ["#ef4444", "#f97316", "#fde047"], 78, 1.85);
      triggerScreenShake();
      applyEnemyDamage(targetIdx, hitX, hitY);
    }, 1140 + travelMs);
    setTimeout(() => { activeMotion = null; motionFrame = 0; onDone(); }, 1140 + travelMs + 260);
    return;
  }

  if (isFireball) {
    activeMotion = "magic_skill";
    motionFrame = 0;
    showSkillPopup("FIREBALL!", "#fb923c");
    const flightMs = 260;
    const stepDist = Math.max(12, Math.hypot(hitX - startX, hitY - startY) / (flightMs / 16.67));
    [90, 180].forEach((d, i) => setTimeout(() => { motionFrame = i + 1; }, d));
    setTimeout(() => {
      motionFrame = 3;
      launchMagicProjectile("big_fire", startX, startY, hitX, hitY, flightMs, stepDist);
    }, 270);
    setTimeout(() => {
      magicProjectiles.forEach((p) => { if (p.kind === "big_fire") p.removeNow = true; });
      monsterHitIndex = targetIdx;
      monsterHitTimer = 12;
      effects.push({ type: "slam_ring", x: hitX, y: hitY, r: 13.5, color: "#fb923c", expandSpeed: 6.45, lineWidth: 3.75, decay: 0.065, life: 1.1 });
      spawnSparks(hitX, hitY, ["#ef4444", "#fb923c", "#fde047"], 38, 1.3);
      triggerScreenShake();
      applyEnemyDamage(targetIdx, hitX, hitY);
    }, 270 + flightMs);
    setTimeout(() => { activeMotion = null; motionFrame = 0; onDone(); }, 270 + flightMs + 220);
    return;
  }

  activeMotion = "magic_cast";
  motionFrame = 0;
  const flightMs = 240;
  const stepDist = Math.max(13.5, Math.hypot(hitX - startX, hitY - startY) / (flightMs / 16.67));
  setTimeout(() => { motionFrame = 1; }, 80);
  setTimeout(() => {
    motionFrame = 2;
    launchMagicProjectile("magic_missile", startX, startY, hitX, hitY, flightMs, stepDist);
  }, 160);
  setTimeout(() => {
    magicProjectiles.forEach((p) => { if (p.kind === "magic_missile") p.removeNow = true; });
    monsterHitIndex = targetIdx;
    monsterHitTimer = 8;
    spawnSparks(hitX, hitY, ["#38bdf8", "#7dd3fc", "#e0f2fe"], 12, 0.78);
    applyEnemyDamage(targetIdx, hitX, hitY);
  }, 160 + flightMs);
  setTimeout(() => { activeMotion = null; motionFrame = 0; onDone(); }, 160 + flightMs + 200);
}

function performAttackSequence(tier, hitX, hitY, targetIdx, isJumpSlam, _motionType, onDone) {
  if (selectedHero === "princess") return performPrincessMagicSequence(tier, hitX, hitY, targetIdx, onDone);

  const isThrustDash = !isJumpSlam && comboCount % 3 === 0;
  const rushX = Math.min(hitX - 33, pixelW * 0.62);
  const backJumpMidX = Math.max(HERO_BASE_X + 21, Math.round((hitX + HERO_BASE_X) * 0.52));
  const backJumpReturnX = Math.max(HERO_BASE_X + 9, Math.round((backJumpMidX + HERO_BASE_X) * 0.5));
  const atkBackMidX = Math.max(HERO_BASE_X + 21, Math.round((rushX + HERO_BASE_X) * 0.52));
  const atkBackReturnX = Math.max(HERO_BASE_X + 9, Math.round((atkBackMidX + HERO_BASE_X) * 0.5));
  const heroCenterY = getHeroCenterY();

  if (isJumpSlam) {
    activeMotion = "jump_slam";
    showSkillPopup("MEGA JUMP SLAM!", "#fef08a");
    heroX = HERO_BASE_X; heroYOffset = 0; motionFrame = 0;
    effects.push({ type: "gather_ring", x: HERO_BASE_X, y: heroCenterY, startRx: 84, startRy: 42, endRx: 7.5, endRy: 3.75, color: "#fde047", lineWidth: 8.25, blurAmount: 15.75, decay: 0.032, life: 1.0 });
    effects.push({ type: "gather_ring", x: HERO_BASE_X, y: heroCenterY, startRx: 60, startRy: 30, endRx: 5.25, endRy: 2.7, color: tier.aura, lineWidth: 6.0, blurAmount: 12.0, decay: 0.038, life: 1.0 });

    setTimeout(() => {
      heroX = HERO_BASE_X + 6; heroYOffset = 3; motionFrame = 1;
      effects.push({ type: "launch_ring", x: HERO_BASE_X + 6, y: heroCenterY, r: 6, color: "#fde047", expandSpeed: 6.3, lineWidth: 3.3, decay: 0.072, life: 1.0 });
    }, 540);

    for (const [ratio, yOff, fIdx, delay] of [[0.2, -24, 2, 620], [0.42, -48, 2, 690], [0.65, -69, 2, 760], [0.85, -81, 3, 825], [1.0, -88.5, 3, 890]]) {
      setTimeout(() => { heroX = HERO_BASE_X + (hitX - HERO_BASE_X) * ratio; heroYOffset = yOff; motionFrame = fIdx; }, delay);
    }
    setTimeout(() => { heroX = hitX; heroYOffset = -57; motionFrame = 3; }, 970);
    setTimeout(() => { heroX = hitX; heroYOffset = -22.5; motionFrame = 3; }, 1050);
    setTimeout(() => {
      heroX = hitX; heroYOffset = 3; motionFrame = 4;
      monsterHitIndex = targetIdx; monsterHitTimer = 28;
      effects.push({ type: "slam_ring", x: hitX, y: hitY, r: 12, color: tier.aura, expandSpeed: 6.6, lineWidth: 4.5, decay: 0.036, life: 1.35 });
      effects.push({ type: "slam_ring", x: hitX, y: hitY, r: 6, color: "#f97316", expandSpeed: 4.65, lineWidth: 3.3, decay: 0.04, life: 1.25 });
      spawnSparks(hitX, hitY, [tier.aura, "#fde047", "#38bdf8"], 76, 1.65);
      triggerScreenShake();
      applyEnemyDamage(targetIdx, hitX, hitY);
    }, 1120);

    for (const [bx, by, fIdx, delay] of [
      [hitX + (backJumpMidX - hitX) * 0.45, -24, 5, 1360],
      [backJumpMidX, -36, 5, 1480],
      [backJumpMidX + (backJumpReturnX - backJumpMidX) * 0.55, -22.5, 5, 1600],
      [backJumpReturnX, -10.5, 5, 1720],
    ]) {
      setTimeout(() => { heroX = bx; heroYOffset = by; motionFrame = fIdx; }, delay);
    }
    setTimeout(() => { heroX = HERO_BASE_X; heroYOffset = 0; activeMotion = null; motionFrame = 0; onDone(); }, 1840);
    return;
  }

  if (isThrustDash) {
    activeMotion = "thrust_dash";
    showSkillPopup("SONIC THRUST!", "#38bdf8");
    heroX = HERO_BASE_X; heroYOffset = -1.5; motionFrame = 0;
    effects.push({ type: "gather_ring", x: HERO_BASE_X + 6, y: heroCenterY, startRx: 78, startRy: 39, endRx: 7.5, endRy: 3.75, color: "#38bdf8", lineWidth: 8.25, blurAmount: 15.75, decay: 0.032, life: 1.0 });
    effects.push({ type: "gather_ring", x: HERO_BASE_X + 6, y: heroCenterY, startRx: 57, startRy: 28.5, endRx: 5.25, endRy: 2.7, color: tier.aura, lineWidth: 6.0, blurAmount: 12.0, decay: 0.038, life: 1.0 });

    setTimeout(() => {
      heroX = HERO_BASE_X; heroYOffset = -3; motionFrame = 1;
      effects.push({ type: "launch_ring", x: HERO_BASE_X + 9, y: heroCenterY, r: 6, color: "#38bdf8", expandSpeed: 6.0, lineWidth: 3.3, decay: 0.072, life: 1.0 });
    }, 540);

    for (const [ratio, delay] of [[0.2, 620], [0.42, 650], [0.65, 680], [0.85, 710]]) {
      setTimeout(() => { heroX = HERO_BASE_X + (hitX - HERO_BASE_X) * ratio; heroYOffset = -3; motionFrame = 2; }, delay);
    }
    setTimeout(() => {
      heroX = hitX; heroYOffset = -3; motionFrame = 3;
      monsterHitIndex = targetIdx; monsterHitTimer = 26;
      effects.push({ type: "split_slash", x: hitX, y: hitY, color: tier.aura, lineWidth: 4.5, decay: 0.036, life: 1.35 });
      effects.push({ type: "slam_ring", x: hitX, y: hitY, r: 9, color: "#38bdf8", expandSpeed: 5.1, lineWidth: 3.0, decay: 0.042, life: 1.15 });
      spawnSparks(hitX, hitY, [tier.aura, "#38bdf8", "#fde047"], 54, 1.45);
      triggerScreenShake();
      applyEnemyDamage(targetIdx, hitX, hitY);
    }, 740);

    for (const [bx, by, fIdx, delay] of [
      [hitX + (backJumpMidX - hitX) * 0.45, -21, 4, 1020],
      [backJumpMidX, -30, 4, 1140],
      [backJumpMidX + (backJumpReturnX - backJumpMidX) * 0.55, -19.5, 4, 1260],
      [backJumpReturnX, -9, 4, 1380],
    ]) {
      setTimeout(() => { heroX = bx; heroYOffset = by; motionFrame = fIdx; }, delay);
    }
    setTimeout(() => { heroX = HERO_BASE_X; heroYOffset = 0; activeMotion = null; motionFrame = 0; onDone(); }, 1500);
    return;
  }

  activeMotion = "run";
  for (const [rx, ry, delay] of [
    [HERO_BASE_X + (rushX - HERO_BASE_X) * 0.25, -1.5, 0],
    [HERO_BASE_X + (rushX - HERO_BASE_X) * 0.55, -3, 65],
    [HERO_BASE_X + (rushX - HERO_BASE_X) * 0.82, -3, 130],
    [rushX, -1.5, 190],
  ]) {
    setTimeout(() => { activeMotion = "run"; heroX = rx; heroYOffset = ry; }, delay);
  }
  setTimeout(() => { activeMotion = "basic_attack"; motionFrame = 0; heroX = rushX + 3; heroYOffset = -1.5; }, 245);
  setTimeout(() => {
    activeMotion = "basic_attack"; motionFrame = 1; heroX = rushX + 9; heroYOffset = -1.5;
    monsterHitIndex = targetIdx; monsterHitTimer = 10;
    spawnSparks(hitX, hitY, [tier.aura, "#fde047", "#38bdf8"], 26, 1.05);
    triggerScreenShake();
    applyEnemyDamage(targetIdx, hitX, hitY);
  }, 345);
  for (const [bx, by, delay] of [
    [rushX + (atkBackMidX - rushX) * 0.5, -18, 470],
    [atkBackMidX, -27, 535],
    [atkBackMidX + (atkBackReturnX - atkBackMidX) * 0.5, -16.5, 600],
    [atkBackReturnX, -7.5, 665],
  ]) {
    setTimeout(() => { activeMotion = "back_jump_return"; motionFrame = 0; heroX = bx; heroYOffset = by; }, delay);
  }
  setTimeout(() => { heroX = HERO_BASE_X; heroYOffset = 0; activeMotion = null; motionFrame = 0; onDone(); }, 730);
}

function startBossDefeatSequence() {
  if (gameState === "boss_defeat_fade" || gameState === "boss_victory_move" || gameState === "boss_all_clear_ready") return;
  stageIntroActive = false;
  clearInterval(timerId);
  isAnimating = true;
  bossHp = 0;
  bossFadeAlpha = 1;
  bossAnimMode = "dying";
  resetCutsceneFlags();
  recordSixStageClear(timeAttackElapsedMs);
  if (selectedLevel === 3) completeDailyQuest("mul_boss_clear");
  gameState = "boss_defeat_fade";
  bossDefeatStartMs = performance.now();
}

function startLevelUpCutscene(isAllClear) {
  stageIntroActive = false;
  clearInterval(timerId);
  levelUpPendingAllClear = isAllClear;
  resetCutsceneFlags();
  clearLevelUpVisualEffects();
  nextStageOverlay.classList.add("hidden");
  gameState = "levelup_cutscene";
  levelUpStartMs = performance.now();
  isAnimating = true;
}

nextStageOverlay.addEventListener("click", () => {
  if (gameState === "select_victory_tap") {
    nextStageOverlay.classList.add("hidden");
    isAnimating = false;
    showResult("timeout");
    return;
  }
  if (gameState === "boss_all_clear_ready") {
    nextStageOverlay.classList.add("hidden");
    levelUpBeamAlpha = 0;
    levelUpFlashAlpha = 0;
    isAnimating = false;
    goHome();
    return;
  }
  if (gameState === "levelup_ready") advanceAfterLevelUpOrReady();
});

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function generateBossQuestion(level) {
  if (level === 1) {
    const a = randInt(6, 18), ans = randInt(3, 14);
    return { template: `${a} + {?} = ${a + ans}`, answer: ans };
  }
  if (level === 2) {
    if (Math.random() < 0.65) {
      const ans = randInt(2, 12), res = randInt(3, 12);
      return { template: `${ans + res} - {?} = ${res}`, answer: ans };
    }
    const b = randInt(3, 9), res = randInt(4, 14);
    return { template: `{?} - ${b} = ${res}`, answer: b + res };
  }
  if (level === 3) {
    const a = randInt(2, 9), ans = randInt(2, 9);
    return Math.random() < 0.5
      ? { template: `${a} × {?} = ${a * ans}`, answer: ans }
      : { template: `{?} × ${a} = ${a * ans}`, answer: ans };
  }
  const ans = randInt(2, 9), res = randInt(2, 9);
  return { template: `${ans * res} ÷ {?} = ${res}`, answer: ans };
}

function generateQuestion(level, stage) {
  if (stage === BOSS_STAGE) return generateBossQuestion(level);
  const count = level === 2 && stage > 4 ? 3 : 2;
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

const formatQuestionLine = (q, valStr) => (q.template ? q.template.replace("{?}", valStr) : `${q.text} = ${valStr}`);

function buildStageQuestions(level, stage) {
  if (isTrainingMode && (trainingSubMode === "order" || trainingSubMode === "select")) {
    const dan = Math.max(1, Math.min(9, Number(trainingDan) || stage || 1));
    return generateTrainingOrderQuestions(dan);
  }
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
  if (isTrainingMode) {
    timeLeft = STAGE_TIME_LIMIT;
    updateTimeGaugeVisual();
    return;
  }
  timeLeft = Math.max(0, Math.min(STAGE_TIME_LIMIT, timeLeft + (STAGE_TIME_LIMIT * deltaPercent) / 100));
  updateTimeGaugeVisual();
}

function goHome() {
  clearInterval(timerId);
  stopResultLoop();
  clearSkillPopupImmediate();
  clearStampAnimDelayTimer();
  if (bannerTimer) { clearTimeout(bannerTimer); bannerTimer = null; }
  stageBanner.classList.add("hidden");
  stageIntroActive = false;
  stageIntroPausedElapsedMs = stageIntroLastNowMs = 0;
  isPaused = wasPausedBeforeConfirm = isAnimating = false;
  lockedApproachOffset = null; attackingTargetIdx = -1;
  monsterOverridePos = {}; monsterActionState = {}; dyingMonsters = [];
  magicProjectiles = []; chargeOrbs = []; activeBeams = [];
  comboCount = attackCycleIndex = 0;
  bossHp = BOSS_MAX_HP; bossAnimMode = "walk"; bossFadeAlpha = 1;
  isTrainingMode = false;
  trainingSubMode = null;
  trainingDan = 1;
  trainingCutsceneBannerText = "RANK UP";
  trainingCutsceneApplyNextTier = true;
  clearLevelUpVisualEffects();
  resetCutsceneFlags();
  devPanel?.classList.add("hidden"); devToggleBtn?.classList.remove("active", "is-holding");
  questDevPanel?.classList.add("hidden"); questDevToggleBtn?.classList.remove("active", "is-holding");
  setPauseVisualState(false);
  updateComboBadge();
  heroX = HERO_BASE_X; heroYOffset = 0; heroScale = 1; activeMotion = null; motionFrame = 0;
  gameState = "start";
  [nextStageOverlay, confirmScreen, resultScreen, titleScreen, subpageScreen, questScreen].forEach((el) => el?.classList.add("hidden"));
  startScreen.classList.remove("hidden");
  refreshHomeWidgets();
}

function openSubpage(title) {
  clearStampAnimDelayTimer();
  subpageTitle.textContent = title;
  startScreen.classList.add("hidden");
  questScreen.classList.add("hidden");
  subpageScreen.classList.remove("hidden");
  renderRecordsBoard();
  markAllRecordsAsSeen();
  tryShowPendingOutOfTop10PopupOnce();
}

function openQuestPage() {
  questDevPanel?.classList.add("hidden");
  questDevToggleBtn?.classList.remove("active", "is-holding");
  startScreen.classList.add("hidden");
  subpageScreen.classList.add("hidden");
  questScreen.classList.remove("hidden");
  renderQuestPage({ animateUnseen: true, delayMs: STAMP_ENTRY_DELAY_MS });
}

refreshHomeWidgets();
renderTitleShowcase();
renderQuestPage({ animateUnseen: false });
renderRecordsBoard();

titleScreen.addEventListener("click", () => {
  if (gameState !== "title") return;
  gameState = "start";
  titleScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  refreshHomeWidgets();
  preloadBattleAssets(false, selectedHero, currentStage).then(renderHeroSelectionPreviews);
});

document.querySelectorAll("#hero-select .choice-btn").forEach((btn) => btn.addEventListener("click", () => {
  document.querySelectorAll("#hero-select .choice-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  selectedHero = btn.dataset.hero;
  renderHeroSelectionPreviews();
  preloadBattleAssets(false, selectedHero, currentStage).then(renderHeroSelectionPreviews);
}));

document.querySelectorAll("#level-select .choice-btn").forEach((btn) => btn.addEventListener("click", () => {
  document.querySelectorAll("#level-select .choice-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  selectedLevel = Number(btn.dataset.level);
  initModeSymbolFeedback();
}));

recordsBtn.addEventListener("click", () => openSubpage("RECORDS"));
questBtn.addEventListener("click", () => openQuestPage());
subpageBackBtn.addEventListener("click", () => {
  subpageScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  refreshHomeWidgets();
});
questBackBtn?.addEventListener("click", () => {
  clearStampAnimDelayTimer();
  questScreen.classList.add("hidden");
  questDevPanel?.classList.add("hidden");
  questDevToggleBtn?.classList.remove("active", "is-holding");
  startScreen.classList.remove("hidden");
  refreshHomeWidgets();
});

questDevPanel?.addEventListener("click", (e) => {
  const btn = e.target.closest(".dev-btn");
  if (!btn) return;
  const actions = {
    "daily-complete": () => completeDailyQuest("mul_boss_clear"),
    "daily-reset": resetDailyQuests,
    "weekly-complete": completeWeeklyQuests,
    "weekly-reset": resetWeeklyQuests,
  };
  actions[btn.dataset.questDev]?.();
});

document.getElementById("start-btn").addEventListener("click", () => {
  currentStage = 1; comboCount = attackCycleIndex = 0;
  timeAttackElapsedMs = 0;
  timeAttackLastTickMs = performance.now();
  clearRecordedForRun = false;
  startScreen.classList.add("hidden");
  resizeBattleCanvas();
  preloadBattleAssets(false, selectedHero, currentStage);
  startStage();
});

pauseBtn.addEventListener("click", () => {
  if (gameState !== "playing" || isAnimating) return;
  if (stageIntroActive) stageIntroLastNowMs = performance.now();
  isPaused = !isPaused;
  timeAttackLastTickMs = performance.now();
  if (stageIntroActive) stageIntroLastNowMs = performance.now();
  setPauseVisualState(isPaused);
});

quitBtn.addEventListener("click", () => {
  if (gameState !== "playing" || isAnimating) return;
  wasPausedBeforeConfirm = isPaused;
  isPaused = true;
  confirmScreen.classList.remove("hidden");
});
confirmYesBtn.addEventListener("click", () => {
  confirmScreen.classList.add("hidden");
  wasPausedBeforeConfirm = false;
  goHome();
});
confirmNoBtn.addEventListener("click", () => {
  confirmScreen.classList.add("hidden");
  isPaused = wasPausedBeforeConfirm;
  wasPausedBeforeConfirm = false;
  timeAttackLastTickMs = performance.now();
  setPauseVisualState(isPaused);
});

devPanel?.addEventListener("click", (e) => {
  const btn = e.target.closest(".dev-btn");
  if (!btn) return;
  const action = btn.dataset.dev;

  if (action === "stage-prev") {
    if (isAnimating) return;
    if (isTrainingMode && trainingSubMode === "order") {
      trainingDan = trainingDan > 1 ? trainingDan - 1 : 9;
      currentStage = trainingDan;
    } else {
      currentStage = currentStage > 1 ? currentStage - 1 : TOTAL_STAGES;
    }
    startStage();
  } else if (action === "stage-next") {
    if (isAnimating) return;
    if (isTrainingMode && trainingSubMode === "order") {
      trainingDan = trainingDan < 9 ? trainingDan + 1 : 1;
      currentStage = trainingDan;
    } else {
      currentStage = currentStage < TOTAL_STAGES ? currentStage + 1 : 1;
    }
    startStage();
  } else if (action === "time-up") {
    if (isAnimating) return;
    clearInterval(timerId);
    timeLeft = 0;
    updateTimeGaugeVisual();
    showResult("timeout");
    } else if (action === "stage-clear") {
    if (isAnimating) return;
    clearInterval(timerId);

    if (isTrainingMode && trainingSubMode === "order") {
      if (currentStage < 9) {
        monsterAlive = monsterAlive.map(() => false);
        updateMonsterCountUI();
        startLevelUpCutscene(false);
      } else {
        stageIntroActive = false;
        lockedApproachOffset = null;
        attackingTargetIdx = -1;
        heroX = Math.round(pixelW * 0.5);
        heroYOffset = 0;
        heroScale = 1.0;
        activeMotion = "evolved_pose";
        gameState = "boss_all_clear_ready";
        nextStagePrompt.textContent = "TAP FOR VICTORY";
        nextStageOverlay.classList.remove("hidden");
      }
      return;
    }

    if (isBossStage()) {
      bossHp = 0;
      updateMonsterCountUI();
      startBossDefeatSequence();
    } else {
      monsterAlive = monsterAlive.map(() => false);
      updateMonsterCountUI();
      startLevelUpCutscene(currentStage >= TOTAL_STAGES);
    }

  } else if (action === "wrong-answer") {
    if (!isAnimating && gameState === "playing") handleWrongAnswer();
  } else if (action === "hit-answer") {
    if (!isAnimating && gameState === "playing") {
      userInput = String(currentAnswer);
      updateQuestionBoard();
      handleCorrectAnswer();
    }
  }
});


function startStage() {
  clearInterval(timerId);
  if (isTrainingMode && (trainingSubMode === "order" || trainingSubMode === "select")) {
    trainingDan = Math.max(1, Math.min(9, Number(trainingDan) || 1));
    currentStage = trainingDan;
  }
  stopResultLoop();
  clearSkillPopupImmediate();
  resizeBattleCanvas();
  preloadBattleAssets(false, selectedHero, currentStage);

  isPaused = wasPausedBeforeConfirm = isAnimating = false;
  lockedApproachOffset = null;
  attackingTargetIdx = -1;
  monsterOverridePos = {};
  monsterActionState = {};
  dyingMonsters = [];
  magicProjectiles = [];
  chargeOrbs = [];
  activeBeams = [];
  clearLevelUpVisualEffects();
  resetCutsceneFlags();
  setPauseVisualState(false);

  questionIndex = 1;
  userInput = "";
  timeLeft = STAGE_TIME_LIMIT;
  gameState = "playing";
  stageIntroActive = true;
  stageIntroStartMs = performance.now();
  stageIntroPausedElapsedMs = 0;
  stageIntroLastNowMs = stageIntroStartMs;
  heroX = -42;
  heroYOffset = 0;
  heroScale = 1;
  activeMotion = selectedHero === "princess" ? "enter" : "run";
  motionFrame = 0;
  monsterHitIndex = -1;
  monsterHitTimer = 0;

  if (isTrainingMode && (trainingSubMode === "order" || trainingSubMode === "select")) {
    trainingDan = Math.max(1, Math.min(9, Number(trainingDan) || 1));
    currentStage = trainingDan;
    monsterAlive = Array(9).fill(true);
    generateRandomMonsterLayout();
  } else if (isBossStage()) {
    bossHp = BOSS_MAX_HP;
    bossAnimMode = "walk";
    bossAttackFrame = 0;
    bossFadeAlpha = 1;
    monsterAlive = [];
    monsterLayout = [];
  } else {
    monsterAlive = Array(MONSTERS_PER_STAGE).fill(true);
    generateRandomMonsterLayout();
  }

  stageQuestions = buildStageQuestions(selectedLevel, currentStage);
  updateHeroGearBadge();
  updateComboBadge();
  updateMonsterCountUI();
  updateTimeGaugeVisual();
  triggerStageBanner(currentStage);
  loadQuestion();
  startTimer();
}

function updateHeroGearBadge() {
  const tierIdx = isTrainingMode && (trainingSubMode === "order" || trainingSubMode === "select")
    ? getTrainingOrderSpec(currentStage).startTierIdx
    : Math.min(HERO_TIERS[selectedHero].length - 1, currentStage - 1);
  heroGear.textContent = HERO_TIERS[selectedHero][tierIdx].title;
}

function renderProgressDots() {
  const isTrainOrder = isTrainingMode && (trainingSubMode === "order" || trainingSubMode === "select");
  const dotCount = isTrainOrder ? 9 : TOTAL_STAGES;
  const clearedStages = Math.max(0, currentStage - 1);
  progressDots.classList.toggle("is-training-9", isTrainOrder);

  progressDots.innerHTML = Array.from({ length: dotCount }, (_, i) => {
    const stageNum = i + 1;
    const isBoss = isTrainOrder ? stageNum === dotCount : stageNum === BOSS_STAGE;
    const isDone = stageNum <= clearedStages;
    const isCurrent = stageNum === currentStage;
    const cls = [
      "dot",
      isBoss ? "boss-dot" : "",
      isDone ? "done" : "",
      isCurrent ? "current" : "",
    ].filter(Boolean).join(" ");
    return `<span class="${cls}"></span>`;
  }).join("");
}

function renderStageQuestionList() {
  const isTrain9 = isTrainingMode && trainingSubMode === "order";
  const itemsHtml = stageQuestions.slice(0, isTrain9 ? 9 : stageQuestions.length).map((q, idx) => {
    const qNum = idx + 1;
    const isDone = qNum < questionIndex;
    const isCurrent = qNum === questionIndex;
    const previewVal = isCurrent ? (userInput || "?") : isDone ? String(q.answer) : "?";
    return `<li class="q-item${isDone ? " done" : ""}${isCurrent ? " current" : ""}">${formatQuestionLine(q, previewVal)}</li>`;
  });

  if (isTrain9) {
    itemsHtml.push(`<li class="q-item is-disabled" aria-disabled="true">—</li>`);
  }
  questionListEl.innerHTML = itemsHtml.join("");
}

function loadQuestion() {
  const isTrainOrder = isTrainingMode && (trainingSubMode === "order" || trainingSubMode === "select");
  const targetCount = getStageTargetCount();
  renderProgressDots();

  if (isTrainOrder) {
    stageInfo.textContent = `[TRAINING] MODE · STG ${trainingDan} × 1 · Q ${questionIndex}/${targetCount}`;
  } else {
    const modeSym = ["", "+", "−", "×", "÷"][selectedLevel] || "+";
    stageInfo.textContent = `[${modeSym}]MODE · STG ${currentStage}/${TOTAL_STAGES} · Q ${questionIndex}/${targetCount}`;
  }

  const qObj = stageQuestions[questionIndex - 1] || generateQuestion(selectedLevel, currentStage);
  currentQuestionText = qObj.template || qObj.text;
  currentAnswer = qObj.answer;
  userInput = "";
  updateQuestionBoard();
}


function updateQuestionBoard() {
  const shown = userInput === "" ? "?" : userInput;
  questionDisplay.innerHTML = currentQuestionText.includes("{?}")
    ? currentQuestionText.replace("{?}", `<span id="answer-box">${shown}</span>`)
    : `${currentQuestionText} = <span id="answer-box">${shown}</span>`;
  renderStageQuestionList();
}

function startTimer() {
  clearInterval(timerId);
  if (isTrainingMode) {
    timeLeft = STAGE_TIME_LIMIT;
    updateTimeGaugeVisual();
    return;
  }
  updateTimeGaugeVisual();
  timerId = setInterval(() => {
    if (isPaused || isAnimating || gameState !== "playing") return;
    if (isTrainingMode) {
      timeLeft = STAGE_TIME_LIMIT;
      updateTimeGaugeVisual();
      return;
    }
    timeLeft = Math.max(0, +(timeLeft - 0.1).toFixed(1));
    updateTimeGaugeVisual();
    if (timeLeft <= 0) {
      clearInterval(timerId);
      stageIntroActive = false;
      lockedApproachOffset = null; attackingTargetIdx = -1;
      showResult("timeout");
    }
  }, 100);
}

document.querySelectorAll(".key-btn").forEach((btn) => btn.addEventListener("click", () => {
  if (isPaused || isAnimating || gameState !== "playing") return;
  const label = btn.textContent.trim();
  if (label.includes("DEL")) {
    userInput = userInput.slice(0, -1);
    updateQuestionBoard();
  } else if (label.includes("ATK")) {
    if (userInput !== "") submitAnswer();
  } else if (/^\d$/.test(label)) {
    if (userInput.length < 4) {
      userInput += label;
      updateQuestionBoard();
    }
  }
}));

function submitAnswer() {
  if (Number(userInput) === currentAnswer) handleCorrectAnswer();
  else handleWrongAnswer();
}

// [추가] 트레이닝 모드 상태
let isTrainingMode = false;
let trainingSubMode = null; // "order" | "random" | "select"
let trainingDan = 1; // 1 ~ 9
let trainingCutsceneBannerText = "RANK UP"; // "RANK UP" | "STAGE CLEAR"
let trainingCutsceneApplyNextTier = true;

function handleCorrectAnswer() {
  isAnimating = true;
  stageIntroActive = false;
  lockedApproachOffset = getApproachOffset();
  comboCount += 1;
  updateComboBadge();
  adjustTimePercent(15);

  const tierIdx = isTrainingMode && (trainingSubMode === "order" || trainingSubMode === "select")
    ? getTrainingOrderSpec(currentStage).startTierIdx
    : Math.min(HERO_TIERS[selectedHero].length - 1, currentStage - 1);
  const tier = HERO_TIERS[selectedHero][tierIdx];
  const isJumpSlam = selectedHero === "knight" && comboCount > 0 && comboCount % JUMP_SLAM_COMBO === 0;
  const isBoss = isBossStage();
  const targetIdx = isBoss ? 0 : getTopLayerMonsterIndex();
  attackingTargetIdx = targetIdx;

  const anchor = isBoss
    ? { x: getBossAnchor().x - 15, y: getBossAnchor().y - 39 }
    : targetIdx !== -1
      ? { x: getMonsterAnchor(targetIdx).x, y: getMonsterAnchor(targetIdx).y - 18 }
      : getSwarmCenterAnchor();

  performAttackSequence(tier, anchor.x, anchor.y, targetIdx, isJumpSlam, "basic_attack", () => {
    if (gameState !== "playing") {
      lockedApproachOffset = null;
      attackingTargetIdx = -1;
      isAnimating = false;
      return;
    }

    const targetCount = getStageTargetCount();
    const remaining = getRemainingEnemyCount();
    lockedApproachOffset = null;
    attackingTargetIdx = -1;

   if (remaining <= 0 || questionIndex >= targetCount) {
      if (isTrainingMode && trainingSubMode === "order") {
        if (currentStage < 9) {
          startLevelUpCutscene(false);
        } else {
          clearInterval(timerId);
          stageIntroActive = false;
          lockedApproachOffset = null;
          attackingTargetIdx = -1;
          heroX = Math.round(pixelW * 0.5);
          heroYOffset = 0;
          heroScale = 1.0;
          activeMotion = "evolved_pose";
          gameState = "boss_all_clear_ready";
          nextStagePrompt.textContent = "TAP FOR VICTORY";
          nextStageOverlay.classList.remove("hidden");
        }
        return;
      }

      if (isTrainingMode && trainingSubMode === "select") {
        clearInterval(timerId);
        stageIntroActive = false;
        lockedApproachOffset = null;
        attackingTargetIdx = -1;
        isAnimating = false;
        showResult("clear");
        return;
      }


      if (isBoss) {
        if (bossHp <= 0) startBossDefeatSequence();
        else {
          isAnimating = false;
          showResult("allClear");
        }
      } else {
        startLevelUpCutscene(currentStage >= TOTAL_STAGES);
      }
      return;
    }

    questionIndex += 1;
    isAnimating = false;
    loadQuestion();
  });
}

const TRAINING_ORDER_LEVELUP_DANS = new Set([2, 3, 4, 6, 8]);

function getTrainingStageCount() {
  return isTrainingMode ? 9 : TOTAL_STAGES;
}

function getTrainingMonsterInfo(dan = trainingDan) {
  const safeDan = Math.max(1, Math.min(9, Number(dan) || 1));
  if (safeDan <= 2) {
    return { spriteKey: "slime", themeIndex: 0, label: `${safeDan} × 1` };
  }
  if (safeDan <= 4) {
    return { spriteKey: "goblin", themeIndex: 1, label: `${safeDan} × 1` };
  }
  if (safeDan <= 6) {
    return { spriteKey: "golem", themeIndex: 2, label: `${safeDan} × 1` };
  }
  if (safeDan === 7) {
    return { spriteKey: "imp", themeIndex: 3, label: `${safeDan} × 1` };
  }
  if (safeDan === 8) {
    return { spriteKey: "lich", themeIndex: 4, label: `${safeDan} × 1` };
  }
  return { spriteKey: "dragon", themeIndex: 5, label: `${safeDan} × 1` };
}

function getTrainingOrderSpec(stage = currentStage) {
  const s = Math.max(1, Math.min(9, Number(stage) || 1));

  const table = {
    1: { mobIdx: 0, isDragon: false, themeIdx: 0, startTierIdx: 0, nextTierIdx: 1, rankUpOnClear: true },
    2: { mobIdx: 1, isDragon: false, themeIdx: 1, startTierIdx: 1, nextTierIdx: 2, rankUpOnClear: true },
    3: { mobIdx: 2, isDragon: false, themeIdx: 2, startTierIdx: 2, nextTierIdx: 2, rankUpOnClear: false },
    4: { mobIdx: 2, isDragon: false, themeIdx: 2, startTierIdx: 2, nextTierIdx: 3, rankUpOnClear: true },
    5: { mobIdx: 3, isDragon: false, themeIdx: 3, startTierIdx: 3, nextTierIdx: 3, rankUpOnClear: false },
    6: { mobIdx: 3, isDragon: false, themeIdx: 3, startTierIdx: 3, nextTierIdx: 4, rankUpOnClear: true },
    7: { mobIdx: 4, isDragon: false, themeIdx: 4, startTierIdx: 4, nextTierIdx: 4, rankUpOnClear: false },
    8: { mobIdx: 4, isDragon: false, themeIdx: 4, startTierIdx: 4, nextTierIdx: 5, rankUpOnClear: true },
    9: { mobIdx: 4, isDragon: true,  themeIdx: 5, startTierIdx: 5, nextTierIdx: 5, rankUpOnClear: false },
  };

  return table[s];
}

function generateTrainingOrderQuestions(dan) {
  const list = [];
  for (let multiplier = 1; multiplier <= 9; multiplier++) {
    list.push({
      text: `${dan} × ${multiplier}`,
      answer: dan * multiplier,
    });
  }
  return list;
}

function startGugudanOrderMode() {
  clearInterval(timerId);
  stopResultLoop();
  clearSkillPopupImmediate();
  clearLevelUpVisualEffects();
  resetCutsceneFlags();

  isTrainingMode = true;
  trainingSubMode = "order";
  trainingDan = 1;
  currentStage = 1;
  questionIndex = 1;
  comboCount = 0;
  attackCycleIndex = 0;
  timeAttackElapsedMs = 0;
  clearRecordedForRun = true;
  userInput = "";
  gameState = "playing";
  isPaused = false;
  wasPausedBeforeConfirm = false;
  isAnimating = false;
  trainingCutsceneBannerText = "RANK UP";
  trainingCutsceneApplyNextTier = true;

  closeGugudanModal();
  [titleScreen, startScreen, subpageScreen, questScreen, confirmScreen, resultScreen].forEach((el) => el?.classList.add("hidden"));
  resizeBattleCanvas();
  preloadBattleAssets(false, selectedHero, currentStage);
  setupTrainingStage(1, false);
}


function setupTrainingStage(dan, triggerCutsceneIfNeeded = false) {
  trainingDan = Math.max(1, Math.min(9, Number(dan) || 1));
  currentStage = trainingDan;
  questionIndex = 1;
  userInput = "";
  isAnimating = false;
  isPaused = false;
  wasPausedBeforeConfirm = false;
  lockedApproachOffset = null;
  attackingTargetIdx = -1;
  monsterOverridePos = {};
  monsterActionState = {};
  dyingMonsters = [];
  magicProjectiles = [];
  chargeOrbs = [];
  activeBeams = [];
  clearLevelUpVisualEffects();
  resetCutsceneFlags();
  setPauseVisualState(false);

  gameState = "playing";
  stageIntroActive = true;
  stageIntroStartMs = performance.now();
  stageIntroPausedElapsedMs = 0;
  stageIntroLastNowMs = stageIntroStartMs;
  heroX = -42;
  heroYOffset = 0;
  heroScale = 1;
  activeMotion = selectedHero === "princess" ? "enter" : "run";
  motionFrame = 0;
  monsterHitIndex = -1;
  monsterHitTimer = 0;

  stageQuestions = generateTrainingOrderQuestions(trainingDan);
  monsterAlive = Array(9).fill(true);
  generateRandomMonsterLayout();

  updateHeroGearBadge();
  updateComboBadge();
  updateMonsterCountUI();
  timeLeft = STAGE_TIME_LIMIT;
  updateTimeGaugeVisual();
  if (!triggerCutsceneIfNeeded) {
    triggerStageBanner(currentStage);
  }
  loadQuestion();
  startTimer();

  if (triggerCutsceneIfNeeded) {
    const spec = getTrainingOrderSpec(trainingDan);
    trainingCutsceneBannerText = spec.rankUpOnClear ? "RANK UP" : "STAGE CLEAR";
    trainingCutsceneApplyNextTier = spec.rankUpOnClear;
    startLevelUpCutscene(false);
  }
}

function startTrainingSelectStage(dan) {
  const clampedDan = Math.max(1, Math.min(9, Number(dan) || 1));
  clearInterval(timerId);
  stopResultLoop();
  clearSkillPopupImmediate();

  isTrainingMode = true;
  trainingSubMode = "select";
  trainingDan = clampedDan;
  currentStage = clampedDan;
  questionIndex = 1;
  comboCount = 0;
  attackCycleIndex = 0;
  timeAttackElapsedMs = 0;
  clearRecordedForRun = true;
  userInput = "";
  isPaused = false;
  wasPausedBeforeConfirm = false;
  isAnimating = false;
  trainingCutsceneBannerText = "RANK UP";
  trainingCutsceneApplyNextTier = false;

  closeGugudanModal();
  [titleScreen, startScreen, subpageScreen, questScreen, confirmScreen, resultScreen].forEach((el) => el?.classList.add("hidden"));
  resizeBattleCanvas();
  preloadBattleAssets(false, selectedHero, currentStage);
  startStage();
}

document.querySelectorAll("#gugudan-dan-accordion .gugudan-dan-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#gugudan-dan-accordion .gugudan-dan-btn").forEach((el) => el.classList.remove("active"));
    btn.classList.add("active");
    startTrainingSelectStage(btn.dataset.dan);
  });
});

function handleWrongAnswer() {
  isAnimating = true;
  stageIntroActive = false;
  lockedApproachOffset = getApproachOffset();
  comboCount = 0;
  updateComboBadge();
  userInput = "";
  updateQuestionBoard();
  adjustTimePercent(-10);

  if (!isTrainingMode && timeLeft <= 0) {
    clearInterval(timerId);
    lockedApproachOffset = null;
    isAnimating = false;
    showResult("timeout");
    return;
  }

  performMonsterCounterAttack(() => {
    lockedApproachOffset = null;
    if (gameState !== "playing") { isAnimating = false; return; }
    if (!isTrainingMode && timeLeft <= 0) { clearInterval(timerId); isAnimating = false; showResult("timeout"); return; }
    isAnimating = false;
  });
}


const gugudanModeBtn = document.getElementById("gugudan-mode-btn");
const gugudanModal = document.getElementById("gugudan-modal");
const gugudanCloseBtn = document.getElementById("btn-gugudan-close");
const gugudanSeqBtn = document.getElementById("btn-gugudan-seq");
const gugudanRandBtn = document.getElementById("btn-gugudan-rand");
const gugudanSelectToggleBtn = document.getElementById("btn-gugudan-select-toggle");
const gugudanDanAccordion = document.getElementById("gugudan-dan-accordion");

function setGugudanActiveOption(modeKey) {
  const optionMap = {
    order: gugudanSeqBtn,
    random: gugudanRandBtn,
    select: gugudanSelectToggleBtn,
  };

  [gugudanSeqBtn, gugudanRandBtn, gugudanSelectToggleBtn].forEach((el) => {
    el?.classList.remove("active", "is-pressed");
  });

  const activeBtn = optionMap[modeKey];
  activeBtn?.classList.add("active");
}

let gugudanAccordionHideTimer = null;

function setGugudanAccordionOpen(isOpen) {
  if (!gugudanDanAccordion) return;

  if (gugudanAccordionHideTimer) {
    clearTimeout(gugudanAccordionHideTimer);
    gugudanAccordionHideTimer = null;
  }

  gugudanDanAccordion.classList.remove("is-expanding", "is-closing");

  if (isOpen) {
    gugudanDanAccordion.classList.remove("hidden");
    void gugudanDanAccordion.offsetWidth;
    gugudanDanAccordion.classList.add("is-expanding");
  } else {
    if (gugudanDanAccordion.classList.contains("hidden")) {
      gugudanSelectToggleBtn?.setAttribute("aria-expanded", "false");
      return;
    }

    void gugudanDanAccordion.offsetWidth;
    gugudanDanAccordion.classList.add("is-closing");

    gugudanAccordionHideTimer = setTimeout(() => {
      gugudanDanAccordion.classList.remove("is-closing");
      gugudanDanAccordion.classList.add("hidden");
      gugudanAccordionHideTimer = null;
    }, 300);
  }

  gugudanSelectToggleBtn?.setAttribute("aria-expanded", String(Boolean(isOpen)));
}

function openGugudanModal() {
  setGugudanInlineStartMode(null);
  setGugudanAccordionOpen(false);
  if (isTrainingMode && (trainingSubMode === "order" || trainingSubMode === "random" || trainingSubMode === "select")) {
    setGugudanActiveOption(trainingSubMode);
  } else {
    setGugudanActiveOption(null);
  }
  gugudanModal?.classList.remove("hidden");
}

function closeGugudanModal() {
  setGugudanInlineStartMode(null);
  gugudanModal?.classList.add("hidden");
  setGugudanAccordionOpen(false);
}

gugudanModeBtn?.addEventListener("click", () => {
  openGugudanModal();
});

gugudanCloseBtn?.addEventListener("click", () => {
  closeGugudanModal();
});

gugudanModal?.addEventListener("click", (e) => {
  if (e.target === gugudanModal) {
    closeGugudanModal();
  }
});

const gugudanMenuStack = document.querySelector("#gugudan-modal .gugudan-menu-stack");
const gugudanOrderStartBtn = document.getElementById("btn-gugudan-order-start");
const gugudanRandomStartBtn = document.getElementById("btn-gugudan-random-start");
let pendingGugudanStartMode = null; // null | "order" | "random"

function syncStartButtonHeightToOption(startBtn, optionBtn) {
  if (!startBtn || !optionBtn) return;

  const rect = optionBtn.getBoundingClientRect();
  const h = Math.round(rect.height || optionBtn.offsetHeight || 0);
  const w = Math.round(rect.width || optionBtn.offsetWidth || 0);

  startBtn.style.boxSizing = "border-box";
  startBtn.style.margin = "0";
  if (h > 0) {
    startBtn.style.height = `${h}px`;
    startBtn.style.minHeight = `${h}px`;
    startBtn.style.maxHeight = `${h}px`;
  }
  if (w > 0) {
    startBtn.style.width = `${w}px`;
  }
}

function setGugudanInlineStartMode(mode) {
  pendingGugudanStartMode = mode;

  const isOrderStart = mode === "order";
  const isRandomStart = mode === "random";

  if (gugudanOrderStartBtn) {
    gugudanOrderStartBtn.innerHTML = `
      <span class="btn-icon gugudan-sym">1×1 → 9×9</span>
      <span class="gugudan-start-caption"><span class="gugudan-start-arrow">▶</span>START · ORDER</span>
    `;
    gugudanOrderStartBtn.classList.toggle("hidden", !isOrderStart);
    gugudanOrderStartBtn.classList.toggle("is-inline-start-ready", isOrderStart);
    if (isOrderStart && gugudanSeqBtn) {
      syncStartButtonHeightToOption(gugudanOrderStartBtn, gugudanSeqBtn);
    }
  }

  if (gugudanRandomStartBtn) {
    gugudanRandomStartBtn.innerHTML = `
      <span class="btn-icon gugudan-sym">? × ?</span>
      <span class="gugudan-start-caption"><span class="gugudan-start-arrow">▶</span>START · RANDOM</span>
    `;
    gugudanRandomStartBtn.classList.toggle("hidden", !isRandomStart);
    gugudanRandomStartBtn.classList.toggle("is-inline-start-ready", isRandomStart);
    if (isRandomStart && gugudanRandBtn) {
      syncStartButtonHeightToOption(gugudanRandomStartBtn, gugudanRandBtn);
    }
  }

  gugudanSeqBtn?.classList.toggle("hidden", isOrderStart);
  gugudanRandBtn?.classList.toggle("hidden", isRandomStart);

  if (isOrderStart) {
    setGugudanActiveOption("order");
  } else if (isRandomStart) {
    setGugudanActiveOption("random");
  } else {
    setGugudanActiveOption(null);
  }
}

gugudanSelectToggleBtn?.addEventListener("click", () => {
  setGugudanInlineStartMode(null);
  const willOpen = gugudanDanAccordion?.classList.contains("hidden");
  setGugudanAccordionOpen(Boolean(willOpen));
  setGugudanActiveOption("select");
});

gugudanSeqBtn?.addEventListener("click", () => {
  setGugudanAccordionOpen(false);
  setGugudanInlineStartMode(pendingGugudanStartMode === "order" ? null : "order");
});

gugudanRandBtn?.addEventListener("click", () => {
  setGugudanAccordionOpen(false);
  setGugudanInlineStartMode(pendingGugudanStartMode === "random" ? null : "random");
});

gugudanOrderStartBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  startGugudanOrderMode();
});

gugudanRandomStartBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  startGugudanRandomMode();
});

function generateTrainingRandomQuestions(count = 9) {
  const list = [];
  const seen = new Set();
  let guard = 0;
  while (list.length < count && guard++ < 200) {
    const a = randInt(1, 9);
    const b = randInt(1, 9);
    const key = `${a}×${b}`;
    if (!seen.has(key)) {
      seen.add(key);
      list.push({ text: `${a} × ${b}`, answer: a * b });
    }
  }
  while (list.length < count) {
    const a = randInt(1, 9);
    const b = randInt(1, 9);
    list.push({ text: `${a} × ${b}`, answer: a * b });
  }
  return list;
}

function startGugudanRandomMode() {
  const pickedDan = randInt(1, 9);
  startTrainingSelectStage(pickedDan);
}

function showResult(type) {
  clearInterval(timerId);
  clearSkillPopupImmediate();
  stageIntroActive = false;
  gameState = "result";
  isAnimating = false;
  isPaused = false;
  setPauseVisualState(false);

  if (isTrainingMode && trainingSubMode === "select") {
    const tierIdx = getTrainingOrderSpec(trainingDan).startTierIdx;
    resultIcon.textContent = "🏆";
    resultTitle.textContent = "CLEAR!";
    resultDesc.textContent = "";
    nextBtn.classList.remove("hidden");
    homeBtn.classList.remove("hidden");
    resultScreen.classList.remove("hidden");
    setResultRetryButtonStyle();
    startResultLoop(selectedHero, tierIdx, false);
    return;
  }

  const isTimeout = type === "timeout";
  const tierIdx = isTimeout
    ? Math.min(HERO_TIERS[selectedHero].length - 1, currentStage - 1)
    : Math.min(HERO_TIERS[selectedHero].length - 1, currentStage);

  resultIcon.textContent = isTimeout ? "⏳" : "🏆";
  resultTitle.textContent = isTimeout ? "TIME UP!" : "ALL CLEAR!";
  resultDesc.textContent = isTimeout
    ? ""
    : `${HERO_TIERS[selectedHero][tierIdx].title} · ${(timeAttackElapsedMs / 1000).toFixed(2)}s`;
  nextBtn.classList.toggle("hidden", !isTimeout);
  homeBtn.classList.toggle("hidden", !isTimeout);
  resultScreen.classList.remove("hidden");
  if (isTimeout) {
    setResultRetryButtonStyle();
  }
  startResultLoop(selectedHero, tierIdx, isTimeout);
}

function setResultRetryButtonStyle() {
  if (!nextBtn || !homeBtn) return;

  const applyFromHome = () => {
    const homeRect = homeBtn.getBoundingClientRect();
    const homeStyle = getComputedStyle(homeBtn);
    const labelEl = Array.from(homeBtn.querySelectorAll("span, strong, b, em")).find(
      (el) => (el.textContent || "").trim().length > 0
    );
    const labelStyle = labelEl ? getComputedStyle(labelEl) : homeStyle;

    const fontSize = labelStyle.fontSize || homeStyle.fontSize;
    const fontFamily = labelStyle.fontFamily || homeStyle.fontFamily;
    const fontWeight = labelStyle.fontWeight || homeStyle.fontWeight;
    const letterSpacing =
      labelStyle.letterSpacing && labelStyle.letterSpacing !== "0px"
        ? labelStyle.letterSpacing
        : homeStyle.letterSpacing;
    const lineHeight = labelStyle.lineHeight || homeStyle.lineHeight;
    const gap = homeStyle.gap && homeStyle.gap !== "normal" ? homeStyle.gap : "8px";

    nextBtn.innerHTML = `<span aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;font-family:${fontFamily};font-size:${fontSize};font-weight:${fontWeight};line-height:1;">↻</span><span style="display:inline-flex;align-items:center;font-family:${fontFamily};font-size:${fontSize};font-weight:${fontWeight};letter-spacing:${letterSpacing};line-height:${lineHeight};">RETRY</span>`;

    nextBtn.style.boxSizing = "border-box";
    nextBtn.style.display = "flex";
    nextBtn.style.alignItems = "center";
    nextBtn.style.justifyContent = "center";
    nextBtn.style.gap = gap;
    nextBtn.style.padding = homeStyle.padding;
    nextBtn.style.borderRadius = homeStyle.borderRadius;
    nextBtn.style.fontFamily = fontFamily;
    nextBtn.style.fontSize = fontSize;
    nextBtn.style.fontWeight = fontWeight;
    nextBtn.style.letterSpacing = letterSpacing;
    nextBtn.style.lineHeight = lineHeight;

    if (homeRect.width > 0) {
      nextBtn.style.width = `${Math.round(homeRect.width)}px`;
    }
    if (homeRect.height > 0) {
      const h = `${Math.round(homeRect.height)}px`;
      nextBtn.style.height = h;
      nextBtn.style.minHeight = h;
    }
  };

  applyFromHome();
  requestAnimationFrame(applyFromHome);
}

function startGugudanRandomMode() {
  const pickedDan = randInt(1, 9);
  startTrainingSelectStage(pickedDan);
}

function openTrainingSelectPicker() {
  clearInterval(timerId);
  stopResultLoop();
  clearSkillPopupImmediate();
  stageIntroActive = false;
  isPaused = wasPausedBeforeConfirm = isAnimating = false;
  setPauseVisualState(false);

  [nextStageOverlay, confirmScreen, resultScreen, titleScreen, subpageScreen, questScreen].forEach((el) => el?.classList.add("hidden"));
  startScreen.classList.remove("hidden");
  refreshHomeWidgets();
  openGugudanModal();
}

nextBtn.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  stopResultLoop();
  resultScreen.classList.add("hidden");

  if (isTrainingMode && trainingSubMode === "select") {
    openTrainingSelectPicker();
    return;
  }

  startStage();
});

homeBtn.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  stopResultLoop();
  resultScreen.classList.add("hidden");
  goHome();
});

let pendingOutOfTop10PopupId = null;

function ensureOutOfTop10PopupEl() {
  let popup = document.getElementById("out-of-top10-popup");
  if (popup) return popup;

  popup = document.createElement("div");
  popup.id = "out-of-top10-popup";
  popup.className = "hidden";
  popup.setAttribute("role", "dialog");
  popup.setAttribute("aria-modal", "true");
  popup.style.cssText =
    "position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(2,6,23,0.72);";

  popup.innerHTML = `
    <div style="width:100%;max-width:360px;background:#1e293b;border:1px solid rgba(250,204,21,0.45);border-radius:16px;padding:18px;box-shadow:0 20px 45px rgba(0,0,0,0.55);color:#f8fafc;">
      <div style="font-size:0.8rem;font-weight:800;letter-spacing:0.08em;color:#facc15;margin-bottom:10px;text-transform:uppercase;">NEW RECORD</div>
      <div id="out-of-top10-card-slot" style="margin-bottom:14px;"></div>
      <button id="out-of-top10-close-btn" type="button" style="width:100%;padding:10px 14px;border:none;border-radius:10px;background:#334155;color:#f8fafc;font-weight:800;letter-spacing:0.06em;cursor:pointer;">OK</button>
    </div>
  `;

  const closePopup = () => {
    popup.classList.add("hidden");
  };

  popup.addEventListener("click", (e) => {
    if (e.target === popup) closePopup();
  });
  popup.querySelector("#out-of-top10-close-btn")?.addEventListener("click", closePopup);

  document.body.appendChild(popup);
  return popup;
}

function tryShowPendingOutOfTop10PopupOnce() {
  if (!pendingOutOfTop10PopupId) return;
  const targetId = pendingOutOfTop10PopupId;
  pendingOutOfTop10PopupId = null;

  const sortedAll = sortTimeAttackRecords(loadTimeAttackRecords());
  const idx = sortedAll.findIndex((r) => r.id === targetId);
  if (idx === -1) return;

  const popup = ensureOutOfTop10PopupEl();
  const slotEl = popup.querySelector("#out-of-top10-card-slot");
  if (slotEl) {
    slotEl.innerHTML = renderRecordRowHTML(sortedAll[idx], idx);
  }
  popup.classList.remove("hidden");
}

function resumeGameFromPause() {
  if (!isPaused || gameState !== "playing" || isAnimating) return;
  isPaused = false;
  wasPausedBeforeConfirm = false;
  timeAttackLastTickMs = performance.now();
  if (stageIntroActive) stageIntroLastNowMs = performance.now();
  setPauseVisualState(false);
}

function bindPauseBackdropDismiss() {
  const handleDismiss = (e) => {
    if (!isPaused || gameState !== "playing" || isAnimating) return;
    if (e.target && typeof e.target.closest === "function" && e.target.closest("#pause-btn")) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    resumeGameFromPause();
  };

  document.addEventListener("pointerdown", handleDismiss, true);
  document.addEventListener("click", handleDismiss, true);
}

bindPauseBackdropDismiss();
requestAnimationFrame(renderBattleLoop);
