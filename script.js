
/* ==========================================================
   SIGMA KEY — CYBER TYPING ARENA
   COMPLETE UPDATED script.js

   IMAGE-BASED KEYBOARD GUIDE
   + Uses keyboard-reference.webp
   + Live key marker
   + Correct QWERTY finger detection
   + J = RIGHT INDEX
   + K = RIGHT MIDDLE
   + No generated duplicate keyboard
   + No generated SVG hands

   GAME
   + Unlimited errors
   + Wrong character blocking
   + Error highlight after correction
   + Words / Numbers / Symbols / Mixed
   + Custom word count and timer
   + Local mission history

   SUPABASE
   + Email authentication
   + Google sign in
   + Persistent player profiles
   + Google avatars
   + Shared Top 100 leaderboard
   ========================================================== */


/* ==========================================================
   1. SUPABASE CONFIGURATION
   ========================================================== */

const SUPABASE_URL =
  "https://aswswcrhebinwygrwqkz.supabase.co";

const SUPABASE_ANON_KEY =
  "sb_publishable_a0W_ZQpe1wXPCN0QnVfsOQ_Xr3neDUB";


/* ==========================================================
   2. WORD DATABASE
   ========================================================== */

const WORDS = [
  "access", "admin", "algorithm", "analyze", "anonymous",
  "archive", "artificial", "backup", "binary", "breach",
  "browser", "buffer", "cipher", "client", "cloud",
  "command", "compile", "console", "control", "core",
  "crypto", "cyber", "data", "database", "debug",
  "decode", "deploy", "device", "digital", "domain",
  "download", "encrypt", "engine", "execute", "exploit",
  "firewall", "framework", "gateway", "hacker", "hash",
  "host", "initialize", "input", "interface", "kernel",
  "key", "logic", "machine", "matrix", "memory",
  "mission", "module", "network", "node", "operation",
  "packet", "password", "payload", "process", "protocol",
  "proxy", "quantum", "query", "reboot", "remote",
  "request", "response", "root", "router", "runtime",
  "scan", "script", "secure", "server", "session",
  "signal", "socket", "source", "system", "terminal",
  "thread", "token", "trace", "transfer", "update",
  "upload", "user", "vector", "virtual", "virus",
  "void", "watchdog", "web", "wireless", "zero",
  "accesspoint", "firewall", "permission", "security",
  "authentication", "encryption", "networking"
];

const SYMBOLS = [
  "!", "@", "#", "$", "%", "^", "&", "*", "(", ")",
  "_", "-", "+", "=", "[", "]", "{", "}", ";", ":",
  ",", ".", "?", "/", "\\", "'", '"', "|", "<", ">"
];


/* ==========================================================
   3. HELPERS
   ========================================================== */

const $ = (id) => document.getElementById(id);

function on(id, event, callback) {
  const element = $(id);

  if (element) {
    element.addEventListener(event, callback);
  }
}

function setText(id, value) {
  const element = $(id);

  if (element) {
    element.textContent = value;
  }
}

function setHTML(id, value) {
  const element = $(id);

  if (element) {
    element.innerHTML = value;
  }
}

function safeNumber(value, fallback = 0) {
  const number = Number(value);

  return Number.isFinite(number)
    ? number
    : fallback;
}


/* ==========================================================
   4. GAME STATE
   ========================================================== */

const state = {
  words: 50,
  seconds: 60,

  mode: "words",
  caseMode: "strict",

  target: "",

  started: false,
  finished: false,

  startTime: 0,
  endTime: 0,

  timerId: null,

  mistakes: 0,
  totalKeys: 0,

  lastTyped: "",

  pendingErrorPositions: new Set(),
  errorPositions: new Set(),

  results: [],

  user: null,
  profileName: "",
  avatarUrl: "",

  authMode: "signin"
};

let supabaseClient = null;


/* ==========================================================
   5. SUPABASE INITIALIZATION
   ========================================================== */

const hasSupabaseConfig =
  SUPABASE_URL.startsWith("https://") &&
  SUPABASE_ANON_KEY.length > 20;

if (
  hasSupabaseConfig &&
  window.supabase?.createClient
) {
  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    }
  );
}


/* ==========================================================
   6. PROFILE AVATARS
   ========================================================== */

function getUserAvatar(user) {
  const metadata = user?.user_metadata || {};

  return (
    metadata.avatar_url ||
    metadata.picture ||
    metadata.photo_url ||
    metadata.profile_image ||
    ""
  );
}

function getInitials(name) {
  const words = String(name || "Player")
    .trim()
    .split(/\s+/);

  if (words.length > 1) {
    return (
      words[0][0] + words[1][0]
    ).toUpperCase();
  }

  return (words[0] || "P")
    .slice(0, 2)
    .toUpperCase();
}

function createAvatar(name, url, size = 32) {
  const wrapper = document.createElement("span");

  wrapper.className = "sigma-avatar";

  wrapper.style.cssText = `
    display:inline-flex;
    flex:0 0 ${size}px;
    width:${size}px;
    height:${size}px;
    min-width:${size}px;
    border-radius:50%;
    overflow:hidden;
    align-items:center;
    justify-content:center;
    vertical-align:middle;
    background:#092719;
    border:1px solid var(--green);
    color:var(--green);
    font-size:${Math.max(10, size * 0.36)}px;
    font-weight:bold;
    line-height:1;
  `;

  if (url) {
    const img = document.createElement("img");

    img.src = url;
    img.alt = `${name || "Player"} profile picture`;
    img.referrerPolicy = "no-referrer";

    img.style.cssText = `
      width:100%;
      height:100%;
      object-fit:cover;
      border-radius:50%;
    `;

    img.onerror = () => {
      wrapper.replaceChildren();
      wrapper.textContent = getInitials(name);
    };

    wrapper.appendChild(img);
  } else {
    wrapper.textContent = getInitials(name);
  }

  return wrapper;
}


/* ==========================================================
   7. MATRIX BACKGROUND
   ========================================================== */

(function initMatrix() {
  const canvas = $("matrix");

  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  let width = 0;
  let height = 0;
  let drops = [];

  function resize() {
    const ratio = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);

    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const columns = Math.ceil(width / 17);

    drops = Array.from(
      { length: columns },
      () => Math.random() * height / 17
    );
  }

  function draw() {
    ctx.fillStyle = "rgba(2, 8, 5, 0.12)";
    ctx.fillRect(0, 0, width, height);

    ctx.font = "13px Consolas, monospace";

    for (let i = 0; i < drops.length; i++) {
      const digit = Math.random() > 0.5 ? "1" : "0";

      ctx.fillStyle = Math.random() > 0.93
        ? "rgba(145,255,190,0.9)"
        : "rgba(38,255,126,0.52)";

      ctx.fillText(digit, i * 17, drops[i] * 17);

      if (
        drops[i] * 17 > height &&
        Math.random() > 0.975
      ) {
        drops[i] = 0;
      }

      drops[i] += 0.34 + Math.random() * 0.45;
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);

  resize();
  draw();
})();


/* ==========================================================
   8. KEYBOARD FINGER MAP
   Standard QWERTY touch-typing layout
   ========================================================== */

const FINGER_INFO = {
  "left-pinky": "LEFT PINKY",
  "left-ring": "LEFT RING",
  "left-middle": "LEFT MIDDLE",
  "left-index": "LEFT INDEX",
  "left-thumb": "LEFT THUMB",

  "right-index": "RIGHT INDEX",
  "right-middle": "RIGHT MIDDLE",
  "right-ring": "RIGHT RING",
  "right-pinky": "RIGHT PINKY",
  "right-thumb": "RIGHT THUMB"
};

const KEY_FINGER_MAP = {
  // Number row
  "`": "left-pinky",
  "1": "left-pinky",
  "2": "left-ring",
  "3": "left-middle",
  "4": "left-index",
  "5": "left-index",
  "6": "right-index",
  "7": "right-index",
  "8": "right-middle",
  "9": "right-ring",
  "0": "right-pinky",
  "-": "right-pinky",
  "=": "right-pinky",

  // QWERTY row
  "q": "left-pinky",
  "w": "left-ring",
  "e": "left-middle",
  "r": "left-index",
  "t": "left-index",
  "y": "right-index",
  "u": "right-index",
  "i": "right-middle",
  "o": "right-ring",
  "p": "right-pinky",
  "[": "right-pinky",
  "]": "right-pinky",
  "\\": "right-pinky",

  // Home row
  "a": "left-pinky",
  "s": "left-ring",
  "d": "left-middle",
  "f": "left-index",
  "g": "left-index",
  "h": "right-index",
  "j": "right-index",
  "k": "right-middle",
  "l": "right-ring",
  ";": "right-pinky",
  "'": "right-pinky",

  // Bottom row
  "z": "left-pinky",
  "x": "left-ring",
  "c": "left-middle",
  "v": "left-index",
  "b": "left-index",
  "n": "right-index",
  "m": "right-index",
  ",": "right-middle",
  ".": "right-ring",
  "/": "right-pinky",

  // Space
  " ": "right-thumb"
};

const SHIFTED_KEYS = {
  "!": "1",
  "@": "2",
  "#": "3",
  "$": "4",
  "%": "5",
  "^": "6",
  "&": "7",
  "*": "8",
  "(": "9",
  ")": "0",
  "_": "-",
  "+": "=",
  "{": "[",
  "}": "]",
  ":": ";",
  '"': "'",
  "<": ",",
  ">": ".",
  "?": "/",
  "|": "\\"
};

function getKeyboardKey(character) {
  if (character === " ") {
    return "space";
  }

  if (SHIFTED_KEYS[character]) {
    return SHIFTED_KEYS[character];
  }

  return String(character || "").toLowerCase();
}

function getCharacterFinger(character) {
  if (character === " ") {
    return "right-thumb";
  }

  const key = getKeyboardKey(character);

  return KEY_FINGER_MAP[key] || null;
}

function getFingerLabel(fingerName) {
  return FINGER_INFO[fingerName] || "ASSIGNED FINGER";
}


/* ==========================================================
   9. IMAGE-BASED KEYBOARD GUIDE
   Uses the image and marker elements from index.html.
   No generated keyboard or SVG fingers are created.
   ========================================================== */

const KEY_IMAGE_POSITIONS = {
  // Percentage coordinates relative to image stage.

  // Number row
  "`": [8.0, 48.0],
  "1": [12.0, 48.0],
  "2": [18.0, 48.0],
  "3": [24.0, 48.0],
  "4": [30.0, 48.0],
  "5": [36.0, 48.0],
  "6": [42.0, 48.0],
  "7": [48.0, 48.0],
  "8": [54.0, 48.0],
  "9": [60.0, 48.0],
  "0": [66.0, 48.0],
  "-": [72.0, 48.0],
  "=": [78.0, 48.0],

  // QWERTY row
  "q": [12.0, 58.0],
  "w": [18.0, 58.0],
  "e": [24.0, 58.0],
  "r": [30.0, 58.0],
  "t": [36.0, 58.0],
  "y": [42.0, 58.0],
  "u": [48.0, 58.0],
  "i": [54.0, 58.0],
  "o": [60.0, 58.0],
  "p": [66.0, 58.0],
  "[": [72.0, 58.0],
  "]": [78.0, 58.0],
  "\\": [84.0, 58.0],

  // Home row
  "a": [14.0, 68.0],
  "s": [20.0, 68.0],
  "d": [26.0, 68.0],
  "f": [32.0, 68.0],
  "g": [38.0, 68.0],
  "h": [44.0, 68.0],
  "j": [50.0, 68.0],
  "k": [56.0, 68.0],
  "l": [62.0, 68.0],
  ";": [68.0, 68.0],
  "'": [74.0, 68.0],

  // Bottom row
  "z": [18.0, 78.0],
  "x": [24.0, 78.0],
  "c": [30.0, 78.0],
  "v": [36.0, 78.0],
  "b": [42.0, 78.0],
  "n": [48.0, 78.0],
  "m": [54.0, 78.0],
  ",": [60.0, 78.0],
  ".": [66.0, 78.0],
  "/": [72.0, 78.0],

  // Spacebar
  "space": [50.0, 88.0]
};

function getGuideElements() {
  const wrap = $("referenceArtWrap");

  return {
    wrap,

    stage:
      wrap?.querySelector(".keyboard-reference-stage") ||
      document.querySelector(".keyboard-reference-stage"),

    image:
      wrap?.querySelector("img") ||
      document.querySelector(
        ".reference-keyboard-art.keyboard-reference-image"
      ),

    keyMarker:
      $("referenceKeyMarker"),

    fingerMarker:
      $("referenceFingerMarker")
  };
}

function setMarkerPosition(marker, x, y) {
  if (!marker) return;

  marker.style.setProperty("display", "block", "important");
  marker.style.setProperty("position", "absolute", "important");
  marker.style.setProperty("left", `${x}%`, "important");
  marker.style.setProperty("top", `${y}%`, "important");

  marker.style.setProperty(
    "transform",
    "translate(-50%, -50%)",
    "important"
  );

  marker.style.setProperty("z-index", "20", "important");
  marker.style.setProperty("pointer-events", "none", "important");
}

function setGuideMarkerVisibility(visible) {
  const elements = getGuideElements();

  [
    elements.keyMarker,
    elements.fingerMarker
  ].forEach((marker) => {
    if (!marker) return;

    marker.style.setProperty(
      "display",
      visible ? "block" : "none",
      "important"
    );
  });
}

function prepareImageGuide() {
  const elements = getGuideElements();

  if (!elements.stage) {
    console.warn(
      "SIGMA KEY: Keyboard image stage was not found."
    );

    return;
  }

  elements.stage.style.position = "relative";

  if (elements.image) {
    elements.image.style.display = "block";
    elements.image.style.width = "100%";
    elements.image.style.maxWidth = "100%";
    elements.image.style.height = "auto";
  }

  [
    elements.keyMarker,
    elements.fingerMarker
  ].forEach((marker) => {
    if (!marker) return;

    marker.style.position = "absolute";
    marker.style.pointerEvents = "none";
    marker.style.zIndex = "20";
  });

  setGuideMarkerVisibility(false);
}

function moveImageGuide(character) {
  const elements = getGuideElements();

  if (!elements.stage || !elements.keyMarker) {
    return;
  }

  const key = getKeyboardKey(character);
  const position = KEY_IMAGE_POSITIONS[key];

  if (!position) {
    setGuideMarkerVisibility(false);
    return;
  }

  const [x, y] = position;

  setMarkerPosition(
    elements.keyMarker,
    x,
    y
  );

  if (elements.fingerMarker) {
    const fingerName = getCharacterFinger(character);

    const fingerPositions = {
      "left-pinky": [8, 34],
      "left-ring": [23, 29],
      "left-middle": [34, 25],
      "left-index": [43, 22],

      "right-index": [57, 22],
      "right-middle": [67, 25],
      "right-ring": [78, 29],
      "right-pinky": [91, 34],

      "left-thumb": [43, 43],
      "right-thumb": [57, 43]
    };

    const fingerPosition =
      fingerPositions[fingerName] || [50, 35];

    setMarkerPosition(
      elements.fingerMarker,
      fingerPosition[0],
      fingerPosition[1]
    );
  }

  setGuideMarkerVisibility(true);
}

function clearImageGuide() {
  setGuideMarkerVisibility(false);
}

function updateGuideText(character) {
  const fingerName = getCharacterFinger(character);

  const readableKey =
    character === " "
      ? "SPACE"
      : String(character).toUpperCase();

  const readableFinger =
    getFingerLabel(fingerName);

  setText(
    "keyboardGuideStatus",
    "LIVE FINGER GUIDE ACTIVE"
  );

  setText(
    "keyboardGuideInstruction",
    `NEXT KEY: ${readableKey} // USE: ${readableFinger}`
  );

  setText("nextGuideCharacter", readableKey);
  setText("nextGuideFinger", readableFinger);

  setText("nextCharacter", readableKey);
  setText("nextFinger", readableFinger);

  moveImageGuide(character);
}

function updateKeyboardGuide() {
  if (!state.started || state.finished) {
    clearImageGuide();

    if (state.finished) {
      setText(
        "keyboardGuideStatus",
        "MISSION FINISHED"
      );

      setText(
        "keyboardGuideInstruction",
        "Mission completed. Start a new mission to activate the live finger guide."
      );

      setText("nextGuideCharacter", "✓");
      setText("nextGuideFinger", "Mission finished");
    } else {
      setText(
        "keyboardGuideStatus",
        "WAITING FOR INPUT"
      );

      setText(
        "keyboardGuideInstruction",
        "Press START MISSION to activate the live finger guide."
      );

      setText("nextGuideCharacter", "—");
      setText("nextGuideFinger", "Waiting for mission...");
    }

    return;
  }

  const typed = getTyped();
  const nextCharacter = state.target[typed.length];

  if (nextCharacter === undefined) {
    clearImageGuide();
    return;
  }

  updateGuideText(nextCharacter);
}

function updateAnimatedKeyboard(character) {
  if (
    character === undefined ||
    character === null ||
    !state.started ||
    state.finished
  ) {
    clearImageGuide();
    return;
  }

  updateGuideText(character);
}

function pressSceneKey() {
  if (!state.started || state.finished) return;

  const nextCharacter =
    state.target[getTyped().length];

  if (nextCharacter !== undefined) {
    updateAnimatedKeyboard(nextCharacter);
  }
}


/* ==========================================================
   10. NAVIGATION
   ========================================================== */

function switchPage(pageName) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.toggle(
      "active",
      page.id === `page-${pageName}`
    );
  });

  document.querySelectorAll(".nav-btn").forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.page === pageName
    );
  });

  if (pageName === "results") {
    renderHistory();
  }

  if (pageName === "records") {
    loadLeaderboard();
  }

  if (pageName === "learn") {
    updateLearningScene();
  }
}

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();

    switchPage(button.dataset.page);
  });
});


/* ==========================================================
   11. SETTINGS
   ========================================================== */

function selectedWordCount() {
  const setting = $("wordCountSetting");

  if (!setting) return state.words;

  if (setting.value === "custom") {
    const custom = Number($("customWords")?.value);

    return Math.max(
      1,
      Math.min(
        5000,
        Number.isFinite(custom) && custom > 0
          ? Math.floor(custom)
          : 20
      )
    );
  }

  return Number(setting.value) || 50;
}

function selectedTime() {
  const setting = $("timeSetting");

  if (!setting) return state.seconds;

  if (setting.value === "custom") {
    const custom = Number($("customTime")?.value);

    return Math.max(
      10,
      Math.min(
        3600,
        Number.isFinite(custom) && custom > 0
          ? Math.floor(custom)
          : 60
      )
    );
  }

  return Number(setting.value) || 60;
}

on("wordCountSetting", "change", () => {
  $("customWordsRow")?.classList.toggle(
    "hidden",
    $("wordCountSetting").value !== "custom"
  );
});

on("timeSetting", "change", () => {
  $("customTimeRow")?.classList.toggle(
    "hidden",
    $("timeSetting").value !== "custom"
  );
});

on("saveSettingsBtn", "click", () => {
  state.words = selectedWordCount();
  state.seconds = selectedTime();

  state.mode = $("modeSetting")?.value || "words";
  state.caseMode = $("caseSetting")?.value || "strict";

  setText(
    "settingsMessage",
    `Settings saved: ${state.words} words / ${state.seconds} seconds.`
  );

  if (!state.started) {
    prepareMission();
  }

  updateTopStats();
});


/* ==========================================================
   12. MISSION GENERATION
   ========================================================== */

function randomItem(array) {
  return array[
    Math.floor(Math.random() * array.length)
  ];
}

function randomNumberToken() {
  const length = 2 + Math.floor(Math.random() * 6);

  let output = "";

  for (let i = 0; i < length; i++) {
    output += Math.floor(Math.random() * 10);
  }

  return output;
}

function randomSymbolToken() {
  let output = "";

  const length = 3 + Math.floor(Math.random() * 5);

  for (let i = 0; i < length; i++) {
    output += randomItem(SYMBOLS);
  }

  return output;
}

function makeToken() {
  if (state.mode === "numbers") {
    return randomNumberToken();
  }

  if (state.mode === "symbols") {
    return randomSymbolToken();
  }

  if (state.mode === "mixed") {
    const kind = Math.floor(Math.random() * 3);

    if (kind === 0) return randomNumberToken();

    if (kind === 1) return randomSymbolToken();

    return randomItem(WORDS);
  }

  return randomItem(WORDS);
}

function makeTarget() {
  return Array.from(
    { length: state.words },
    makeToken
  ).join(" ");
}


/* ==========================================================
   13. PREPARE MISSION
   ========================================================== */

function prepareMission() {
  stopTimer();

  state.target = makeTarget();

  state.started = false;
  state.finished = false;

  state.startTime = 0;
  state.endTime = 0;

  state.mistakes = 0;
  state.totalKeys = 0;

  state.lastTyped = "";

  state.pendingErrorPositions.clear();
  state.errorPositions.clear();

  const input = $("typingInput");

  if (input) {
    input.value = "";
    input.disabled = true;
  }

  setText("inputStatus", "LOCKED");

  setText(
    "missionHint",
    "Press START MISSION to begin."
  );

  setHTML(
    "timeLeft",
    `${state.seconds}<span>s</span>`
  );

  setHTML("wpm", `0 <span>WPM</span>`);
  setHTML("accuracy", `100<span>%</span>`);
  setHTML("mistakes", `0 <span>ERRORS</span>`);

  setText("charCount", "0");
  setText("wordCount", `0 / ${state.words}`);

  $("resultOverlay")?.classList.add("hidden");
  $("resultOverlay")?.classList.remove("failed");

  const startButton = $("startBtn");

  if (startButton) {
    startButton.disabled = false;
    startButton.textContent = "▶ START MISSION";
  }

  renderTarget("");
  updateKeyboardGuide();
}


/* ==========================================================
   14. TARGET TEXT RENDERING
   ========================================================== */

function renderTarget(typedText) {
  const targetElement = $("targetText");

  if (!targetElement) return;

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < state.target.length; i++) {
    const span = document.createElement("span");

    span.textContent = state.target[i];

    if (i < typedText.length) {
      span.className = state.errorPositions.has(i)
        ? "typed-wrong"
        : "typed-correct";
    } else if (
      i === typedText.length &&
      state.started &&
      !state.finished
    ) {
      span.className = "next-char";
    }

    fragment.appendChild(span);
  }

  targetElement.replaceChildren(fragment);

  updateKeyboardGuide();
}


/* ==========================================================
   15. START MISSION
   ========================================================== */

function startMission() {
  if (state.started && !state.finished) return;

  state.words = selectedWordCount();
  state.seconds = selectedTime();

  state.mode = $("modeSetting")?.value || "words";
  state.caseMode = $("caseSetting")?.value || "strict";

  prepareMission();

  state.started = true;
  state.startTime = Date.now();

  const input = $("typingInput");

  if (input) {
    input.disabled = false;
    input.focus();
  }

  setText("inputStatus", "ACTIVE");

  setText(
    "missionHint",
    "MISSION ACTIVE // Type the target exactly."
  );

  const startButton = $("startBtn");

  if (startButton) {
    startButton.disabled = true;
    startButton.textContent = "MISSION RUNNING";
  }

  state.timerId = window.setInterval(
    updateTimer,
    100
  );

  renderTarget("");
  updateLearningScene();
}


/* ==========================================================
   16. TIMER HELPERS
   ========================================================== */

function stopTimer() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function elapsedSeconds() {
  if (!state.startTime) return 0;

  const end = state.finished
    ? state.endTime
    : Date.now();

  return Math.max(
    0.001,
    (end - state.startTime) / 1000
  );
}

function getTyped() {
  return $("typingInput")?.value || "";
}

function compareChars(a, b) {
  return state.caseMode === "ignore"
    ? a.toLowerCase() === b.toLowerCase()
    : a === b;
}

function isTargetComplete(typed) {
  if (typed.length !== state.target.length) {
    return false;
  }

  return state.caseMode === "ignore"
    ? typed.toLowerCase() === state.target.toLowerCase()
    : typed === state.target;
}

function countCorrectChars(typed) {
  let correct = 0;

  for (
    let i = 0;
    i < Math.min(typed.length, state.target.length);
    i++
  ) {
    if (compareChars(typed[i], state.target[i])) {
      correct++;
    }
  }

  return correct;
}

function getWpm() {
  const correct = countCorrectChars(getTyped());

  return Math.round(
    (correct / 5) /
    (elapsedSeconds() / 60)
  ) || 0;
}

function getAccuracy() {
  if (state.totalKeys === 0) return 100;

  return Math.max(
    0,
    Math.round(
      (
        (state.totalKeys - state.mistakes) /
        state.totalKeys
      ) * 100
    )
  );
}

function getScore(wpm, accuracy, won) {
  const base = Math.round(wpm * accuracy);

  return won
    ? Math.max(0, base)
    : Math.max(0, Math.round(base * 0.25));
}


/* ==========================================================
   17. TIMER UPDATE
   ========================================================== */

function updateTimer() {
  if (!state.started || state.finished) return;

  const elapsed =
    (Date.now() - state.startTime) / 1000;

  const remaining = Math.max(
    0,
    state.seconds - elapsed
  );

  setHTML(
    "timeLeft",
    `${Math.ceil(remaining)}<span>s</span>`
  );

  updateLiveStats();

  if (remaining <= 0) {
    const success = isTargetComplete(getTyped());

    finishMission(
      success,
      success ? "MISSION COMPLETE" : "TIME EXPIRED"
    );
  }
}


/* ==========================================================
   18. LIVE STATISTICS
   ========================================================== */

function updateLiveStats() {
  const typed = getTyped();

  const wpm = getWpm();
  const accuracy = getAccuracy();

  const completedWords = typed.trim()
    ? typed.trim().split(/\s+/).length
    : 0;

  setHTML("wpm", `${wpm} <span>WPM</span>`);
  setHTML("accuracy", `${accuracy}<span>%</span>`);

  setHTML(
    "mistakes",
    `${state.mistakes} <span>ERRORS</span>`
  );

  setText("charCount", String(typed.length));

  setText(
    "wordCount",
    `${Math.min(completedWords, state.words)} / ${state.words}`
  );
}


/* ==========================================================
   19. TYPING INPUT
   Wrong characters are blocked immediately.
   ========================================================== */

on("typingInput", "keydown", (event) => {
  if (!state.started || state.finished) return;

  if (
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    event.isComposing
  ) {
    return;
  }

  if (
    event.key === "Backspace" ||
    event.key.startsWith("Arrow") ||
    event.key === "Tab"
  ) {
    return;
  }

  if (event.key.length !== 1) return;

  const input = $("typingInput");

  const position =
    input.selectionStart ?? input.value.length;

  if (position !== input.value.length) {
    return;
  }

  const expectedChar = state.target[position];

  if (expectedChar === undefined) {
    event.preventDefault();
    return;
  }

  if (!compareChars(event.key, expectedChar)) {
    event.preventDefault();

    state.totalKeys++;
    state.mistakes++;

    state.pendingErrorPositions.add(position);

    updateLiveStats();
    renderTarget(getTyped());

    return;
  }

  pressSceneKey(event.key);
});


/* ==========================================================
   20. DISABLE PASTE
   ========================================================== */

on("typingInput", "paste", (event) => {
  if (state.started && !state.finished) {
    event.preventDefault();
  }
});


/* ==========================================================
   21. INPUT VALIDATION
   ========================================================== */

on("typingInput", "input", () => {
  if (!state.started || state.finished) return;

  const input = $("typingInput");

  const typed = getTyped();
  const previous = state.lastTyped;

  // Handle deletion / backspace.
  if (typed.length < previous.length) {
    for (const position of state.errorPositions) {
      if (position >= typed.length) {
        state.errorPositions.delete(position);
      }
    }

    for (const position of state.pendingErrorPositions) {
      if (position >= typed.length) {
        state.pendingErrorPositions.delete(position);
      }
    }

    state.lastTyped = typed;

    renderTarget(typed);
    updateLiveStats();

    return;
  }

  // Handle newly entered characters.
  if (typed.length > previous.length) {
    let validTyped = previous;

    for (
      let i = previous.length;
      i < typed.length;
      i++
    ) {
      const enteredChar = typed[i];
      const expectedChar = state.target[i];

      if (
        expectedChar === undefined ||
        !compareChars(enteredChar, expectedChar)
      ) {
        state.totalKeys++;
        state.mistakes++;

        state.pendingErrorPositions.add(i);

        input.value = validTyped;
        state.lastTyped = validTyped;

        renderTarget(validTyped);
        updateLiveStats();

        return;
      }

      state.totalKeys++;

      if (state.pendingErrorPositions.has(i)) {
        state.errorPositions.add(i);
        state.pendingErrorPositions.delete(i);
      }

      validTyped += enteredChar;
    }
  }

  state.lastTyped = typed;

  renderTarget(typed);
  updateLiveStats();

  if (isTargetComplete(typed)) {
    finishMission(true, "MISSION COMPLETE");
  }
});


/* ==========================================================
   22. FINISH MISSION
   ========================================================== */

function finishMission(success, message) {
  if (state.finished) return;

  state.finished = true;
  state.endTime = Date.now();
  state.started = false;

  stopTimer();

  const typed = getTyped();

  const wpm = getWpm();
  const accuracy = getAccuracy();

  const score = getScore(
    wpm,
    accuracy,
    success
  );

  const elapsed = Math.min(
    state.seconds,
    Math.round(elapsedSeconds())
  );

  const input = $("typingInput");

  if (input) {
    input.disabled = true;
  }

  setText("inputStatus", "LOCKED");

  const startButton = $("startBtn");

  if (startButton) {
    startButton.disabled = false;
    startButton.textContent = "▶ START NEW MISSION";
  }

  const overlay = $("resultOverlay");

  overlay?.classList.remove("hidden");
  overlay?.classList.toggle("failed", !success);

  setText("resultWord", success ? "SUCCESS" : "FAILED");
  setText("resultMessage", message);

  setText("finalWpm", `${wpm} WPM`);
  setText("finalScore", String(score));
  setText("finalMistakes", String(state.mistakes));

  updateKeyboardGuide();

  const record = {
    id:
      `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,

    date: new Date().toISOString(),

    result: success ? "SUCCESS" : "FAILED",

    words: state.words,
    wpm,
    accuracy,
    mistakes: state.mistakes,
    score,
    seconds: elapsed,
    mode: state.mode,
    typedLength: typed.length,
    targetLength: state.target.length
  };

  state.results.unshift(record);
  state.results = state.results.slice(0, 100);

  writeLocalResults();
  renderHistory();
  updateTopStats();

  setText(
    "recordsStatus",
    "Mission record is being submitted..."
  );

  publishScore(record).catch((error) => {
    console.error("Score publishing error:", error);

    setText(
      "recordsStatus",
      `Record not saved: ${error.message || "Unknown error"}`
    );
  });
}


/* ==========================================================
   23. MISSION BUTTONS
   ========================================================== */

on("startBtn", "click", startMission);

on("resetBtn", "click", prepareMission);

on("overlayRetry", "click", () => {
  prepareMission();
  startMission();
});


/* ==========================================================
   24. LOCAL HISTORY
   ========================================================== */

function readLocalResults() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("sigmaKeyResults") || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function writeLocalResults() {
  try {
    localStorage.setItem(
      "sigmaKeyResults",
      JSON.stringify(state.results)
    );
  } catch (error) {
    console.warn(
      "Local history could not be saved.",
      error
    );
  }
}

function bestLocal(field) {
  return state.results.reduce(
    (best, row) => Math.max(
      best,
      safeNumber(row[field])
    ),
    0
  );
}

function updateTopStats() {
  setHTML(
    "bestWpm",
    `${bestLocal("wpm")} <i>WPM</i>`
  );

  setText(
    "bestScore",
    String(bestLocal("score"))
  );

  setHTML(
    "recordBestWpm",
    `${bestLocal("wpm")} <span>WPM</span>`
  );

  setText(
    "recordBestScore",
    String(bestLocal("score"))
  );
}


/* ==========================================================
   25. HTML ESCAPE
   ========================================================== */

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char])
  );
}


/* ==========================================================
   26. RENDER LOCAL HISTORY
   ========================================================== */

function renderHistory() {
  const tbody = $("historyBody");

  if (!tbody) return;

  tbody.replaceChildren();

  if (!state.results.length) {
    const tr = document.createElement("tr");

    tr.innerHTML =
      '<td colspan="7" class="muted">No records yet.</td>';

    tbody.appendChild(tr);

    setHTML(
      "latestReport",
      '<p class="muted">No mission completed yet. Complete a mission to see your report.</p>'
    );

    return;
  }

  const latest = state.results[0];

  setHTML(
    "latestReport",
    `
      <p class="eyebrow">// LATEST MISSION REPORT</p>
      <h2>MISSION REPORT</h2>

      <div class="metrics">
        <div class="metric">
          <small>SPEED</small>
          <strong>${safeNumber(latest.wpm)}<span> WPM</span></strong>
        </div>

        <div class="metric">
          <small>SCORE</small>
          <strong>${safeNumber(latest.score)}</strong>
        </div>

        <div class="metric">
          <small>ACCURACY</small>
          <strong>${safeNumber(latest.accuracy)}<span>%</span></strong>
        </div>

        <div class="metric">
          <small>MISTAKES</small>
          <strong>${safeNumber(latest.mistakes)}</strong>
        </div>
      </div>

      <p class="muted small">
        Words configured: ${safeNumber(latest.words)}
        · Time used: ${safeNumber(latest.seconds)}s
        · Mode: ${escapeHTML(latest.mode || "words")}
      </p>
    `
  );

  state.results.forEach((record) => {
    const tr = document.createElement("tr");

    const date = new Date(record.date).toLocaleString();

    tr.innerHTML = `
      <td>${escapeHTML(date)}</td>
      <td>${escapeHTML(record.result || "—")}</td>
      <td>${safeNumber(record.words)}</td>
      <td class="wpm-cell">${safeNumber(record.wpm)}</td>
      <td>${safeNumber(record.accuracy)}%</td>
      <td>${safeNumber(record.mistakes)}</td>
      <td class="score-cell">${safeNumber(record.score)}</td>
    `;

    tbody.appendChild(tr);
  });
}


/* ==========================================================
   27. LEARNING SCENE
   ========================================================== */

function updateLearningScene() {
  const stage = $("learningVisualStage");
  const placeholder = $("learningVisualPlaceholder");

  if (placeholder) {
    placeholder.classList.add("hidden");
  }

  if (stage) {
    stage.classList.remove("hidden");
  }

  const instruction = $("learningInstructionText");

  if (instruction && !instruction.textContent.trim()) {
    instruction.textContent =
      "Follow the highlighted key and use the assigned finger.";
  }

  const activeKey = document.querySelector(
    ".lesson-card.active, .lesson-card.selected, [data-lesson].active"
  );

  if (activeKey) {
    const lessonName =
      activeKey.dataset.lesson ||
      activeKey.textContent.trim();

    setText(
      "learningVisualStatus",
      `TRAINING MODE // ${lessonName.toUpperCase()}`
    );
  }
}


/* ==========================================================
   28. LEARNING LESSON CONTROLS
   ========================================================== */

document.querySelectorAll("[data-lesson]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-lesson]").forEach((item) => {
      item.classList.remove("active");
      item.classList.remove("selected");
    });

    button.classList.add("active");

    updateLearningScene();

    const lesson = button.dataset.lesson;

    if (lesson) {
      setText(
        "learningInstructionText",
        `Practice the ${lesson} lesson. Follow the highlighted keys and assigned fingers.`
      );
    }
  });
});


/* ==========================================================
   29. AUTHENTICATION MODAL
   ========================================================== */

function openAuthModal() {
  $("authModal")?.classList.remove("hidden");

  updateAuthModal();
}

function closeAuthModal() {
  $("authModal")?.classList.add("hidden");
}

function updateAuthModal() {
  const signedIn = Boolean(state.user);

  $("nameLabel")?.classList.toggle(
    "hidden",
    state.authMode !== "signup" || signedIn
  );

  $("playerName")?.classList.toggle(
    "hidden",
    state.authMode !== "signup" || signedIn
  );

  $("authForm")?.classList.toggle("hidden", signedIn);

  $("authModeBtn")?.classList.toggle("hidden", signedIn);

  $("signOutBtn")?.classList.toggle("hidden", !signedIn);

  $("googleSignInBtn")?.classList.toggle(
    "hidden",
    signedIn
  );

  setHTML(
    "authTitle",
    signedIn
      ? `PLAYER <span class="green">SIGNED IN</span>`
      : state.authMode === "signup"
        ? `CREATE <span class="green">ACCOUNT</span>`
        : `SIGN <span class="green">IN</span>`
  );

  setText(
    "authSubmitBtn",
    state.authMode === "signup"
      ? "CREATE ACCOUNT"
      : "SIGN IN"
  );

  let modalAvatar = $("modalProfileAvatar");

  if (signedIn) {
    if (!modalAvatar) {
      modalAvatar = document.createElement("div");

      modalAvatar.id = "modalProfileAvatar";

      modalAvatar.style.cssText =
        "display:flex;justify-content:center;margin:18px 0;";

      $("authTitle")?.insertAdjacentElement(
        "afterend",
        modalAvatar
      );
    }

    modalAvatar?.replaceChildren(
      createAvatar(
        state.profileName,
        state.avatarUrl,
        64
      )
    );
  } else if (modalAvatar) {
    modalAvatar.remove();
  }

  setText(
    "authMessage",
    signedIn
      ? `Signed in as ${state.profileName || state.user.email}.`
      : (
        supabaseClient
          ? ""
          : "Add your Supabase URL and public key in script.js first."
      )
  );
}


/* ==========================================================
   30. AUTH BUTTON EVENTS
   ========================================================== */

on("signInBtn", "click", openAuthModal);

on("closeAuthBtn", "click", closeAuthModal);


/* ==========================================================
   31. GOOGLE SIGN IN
   ========================================================== */

on("googleSignInBtn", "click", async () => {
  if (!supabaseClient) {
    setText(
      "authMessage",
      "Supabase is not configured. Please check the project URL and public key."
    );

    return;
  }

  const googleButton = $("googleSignInBtn");

  googleButton.disabled = true;
  googleButton.textContent = "CONNECTING TO GOOGLE...";

  setText(
    "authMessage",
    "Redirecting to Google sign-in..."
  );

  try {
    const redirectTo =
      `${window.location.origin}${window.location.pathname}`;

    const { error } =
      await supabaseClient.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo,
          queryParams: {
            prompt: "select_account"
          }
        }
      });

    if (error) throw error;

  } catch (error) {
    setText(
      "authMessage",
      error.message || "Google sign-in could not be started."
    );

    googleButton.disabled = false;
    googleButton.textContent = "Sign in with Google";
  }
});


/* ==========================================================
   32. MODAL BACKGROUND CLICK
   ========================================================== */

on("authModal", "click", (event) => {
  if (event.target === $("authModal")) {
    closeAuthModal();
  }
});


/* ==========================================================
   33. SWITCH SIGN IN / SIGN UP
   ========================================================== */

on("authModeBtn", "click", () => {
  state.authMode =
    state.authMode === "signin"
      ? "signup"
      : "signin";

  setText("authMessage", "");

  updateAuthModal();
});


/* ==========================================================
   34. EMAIL AUTHENTICATION
   ========================================================== */

on("authForm", "submit", async (event) => {
  event.preventDefault();

  if (!supabaseClient) {
    setText(
      "authMessage",
      "Supabase is not configured yet. Add your project URL and public key."
    );

    return;
  }

  const email = $("authEmail")?.value.trim() || "";
  const password = $("authPassword")?.value || "";

  const displayName =
    $("playerName")?.value.trim() ||
    email.split("@")[0];

  const submitButton = $("authSubmitBtn");

  if (submitButton) {
    submitButton.disabled = true;
  }

  setText("authMessage", "Please wait...");

  try {
    if (state.authMode === "signup") {
      const { data, error } =
        await supabaseClient.auth.signUp({
          email,
          password,
          options: {
            data: {
              display_name: displayName
            }
          }
        });

      if (error) throw error;

      if (data.user && data.session) {
        state.user = data.user;
        state.avatarUrl = getUserAvatar(data.user);

        await saveProfile(displayName);

        state.profileName = displayName;

        setText(
          "authMessage",
          "Account created and signed in."
        );
      } else {
        setText(
          "authMessage",
          "Account request sent. Check your email to confirm, then sign in."
        );

        return;
      }
    } else {
      const { data, error } =
        await supabaseClient.auth.signInWithPassword({
          email,
          password
        });

      if (error) throw error;

      state.user = data.user;
      state.avatarUrl = getUserAvatar(data.user);

      state.profileName =
        data.user.user_metadata?.display_name ||
        data.user.email.split("@")[0];

      await saveProfile(state.profileName);

      setText(
        "authMessage",
        "Signed in successfully."
      );
    }

    updateAuthButton();
    updateAuthModal();

    await loadLeaderboard();

  } catch (error) {
    setText(
      "authMessage",
      error.message || "Authentication failed."
    );

  } finally {
    if (submitButton) {
      submitButton.disabled = false;
    }
  }
});


/* ==========================================================
   35. SAVE PLAYER PROFILE
   ========================================================== */

async function saveProfile(displayName) {
  if (!supabaseClient || !state.user) return;

  const safeName =
    String(displayName || "Player")
      .trim()
      .slice(0, 24) || "Player";

  const avatarUrl =
    getUserAvatar(state.user) ||
    state.avatarUrl ||
    null;

  const { error } = await supabaseClient
    .from("sigma_profiles")
    .upsert(
      {
        user_id: state.user.id,
        display_name: safeName,
        avatar_url: avatarUrl,
        updated_at: new Date().toISOString()
      },
      {
        onConflict: "user_id"
      }
    );

  if (error) throw error;

  state.profileName = safeName;
  state.avatarUrl = avatarUrl || "";
}


/* ==========================================================
   36. SIGN OUT
   ========================================================== */

on("signOutBtn", "click", async () => {
  if (supabaseClient) {
    const { error } =
      await supabaseClient.auth.signOut();

    if (error) {
      setText("authMessage", error.message);
      return;
    }
  }

  state.user = null;
  state.profileName = "";
  state.avatarUrl = "";

  updateAuthButton();
  updateAuthModal();

  await loadLeaderboard();
});


/* ==========================================================
   37. AUTH BUTTON DISPLAY
   ========================================================== */

function updateAuthButton() {
  const button = $("signInBtn");

  if (!button) return;

  button.replaceChildren();

  if (state.user) {
    const name =
      state.profileName ||
      state.user.email?.split("@")[0] ||
      "Player";

    button.appendChild(
      createAvatar(name, state.avatarUrl, 25)
    );

    const label = document.createElement("span");

    label.textContent =
      `ACCOUNT: ${name.slice(0, 12)}`;

    button.appendChild(label);

    button.style.display = "inline-flex";
    button.style.alignItems = "center";
    button.style.justifyContent = "center";
    button.style.gap = "8px";
  } else {
    button.textContent = "SIGN IN";
    button.style.display = "";
    button.style.gap = "";
  }
}


/* ==========================================================
   38. GET CURRENT SUPABASE USER
   ========================================================== */

async function getCurrentUser() {
  if (!supabaseClient) {
    throw new Error(
      "Supabase client is not initialized."
    );
  }

  const { data, error } =
    await supabaseClient.auth.getSession();

  if (error) throw error;

  const user = data?.session?.user || null;

  state.user = user;

  if (user) {
    state.profileName =
      state.profileName ||
      user.user_metadata?.display_name ||
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email?.split("@")[0] ||
      "Player";

    state.avatarUrl =
      getUserAvatar(user) ||
      state.avatarUrl ||
      "";
  }

  return user;
}


/* ==========================================================
   39. INITIALIZE AUTHENTICATION
   ========================================================== */

async function initAuth() {
  if (!supabaseClient) {
    setText(
      "recordsStatus",
      "Shared leaderboard is not configured. Check your Supabase URL and public key."
    );

    return;
  }

  try {
    const user = await getCurrentUser();

    if (user) {
      try {
        const {
          data: profile,
          error
        } = await supabaseClient
          .from("sigma_profiles")
          .select("display_name, avatar_url")
          .eq("user_id", user.id)
          .maybeSingle();

        if (error) throw error;

        if (profile?.display_name) {
          state.profileName = profile.display_name;
        }

        state.avatarUrl =
          profile?.avatar_url ||
          getUserAvatar(user) ||
          "";

        if (
          !profile ||
          !profile.avatar_url ||
          !profile.display_name
        ) {
          await saveProfile(state.profileName);
        }

      } catch (error) {
        console.error("Profile load error:", error);

        setText(
          "authMessage",
          `Signed in, but profile issue: ${error.message}`
        );
      }

      updateAuthButton();
      updateAuthModal();
    }

    supabaseClient.auth.onAuthStateChange(
      (_event, session) => {
        state.user = session?.user || null;

        if (!state.user) {
          state.profileName = "";
          state.avatarUrl = "";
        } else {
          state.profileName =
            state.user.user_metadata?.display_name ||
            state.user.user_metadata?.full_name ||
            state.user.user_metadata?.name ||
            state.user.email?.split("@")[0] ||
            "Player";

          state.avatarUrl = getUserAvatar(state.user);
        }

        updateAuthButton();
        updateAuthModal();

        if (state.user) {
          Promise.resolve().then(async () => {
            try {
              await saveProfile(state.profileName);

              updateAuthButton();
              updateAuthModal();

              await loadLeaderboard();
            } catch (error) {
              console.error("Profile sync error:", error);
            }
          });
        } else {
          loadLeaderboard();
        }
      }
    );

    await loadLeaderboard();

  } catch (error) {
    console.error(
      "Authentication initialization error:",
      error
    );

    setText(
      "recordsStatus",
      `Authentication error: ${error.message}`
    );
  }
}


/* ==========================================================
   40. SCORE PUBLISHING
   ========================================================== */

async function publishScore(record) {
  if (!supabaseClient) {
    throw new Error(
      "Supabase client is not initialized."
    );
  }

  const user = await getCurrentUser();

  if (!user) {
    setText(
      "recordsStatus",
      "Record saved locally, but you are not signed in. Please sign in."
    );

    throw new Error(
      "No active Supabase login session. Please sign in again."
    );
  }

  const displayName =
    state.profileName ||
    user.user_metadata?.display_name ||
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email?.split("@")[0] ||
    "Player";

  const avatarUrl =
    getUserAvatar(user) ||
    state.avatarUrl ||
    null;

  const { error: profileError } =
    await supabaseClient
      .from("sigma_profiles")
      .upsert(
        {
          user_id: user.id,
          display_name: displayName,
          avatar_url: avatarUrl,
          updated_at: new Date().toISOString()
        },
        {
          onConflict: "user_id"
        }
      );

  if (profileError) {
    throw new Error(
      `Profile save failed: ${profileError.message}`
    );
  }

  state.avatarUrl = avatarUrl || "";
  state.profileName = displayName;

  const scorePayload = {
    user_id: user.id,
    result: record.result,
    wpm: Number(record.wpm) || 0,
    score: Number(record.score) || 0,
    accuracy: Number(record.accuracy) || 0,
    mistakes: Number(record.mistakes) || 0,
    words: Number(record.words) || 0,
    created_at:
      record.date || new Date().toISOString()
  };

  console.log(
    "SIGMA KEY: Submitting mission record:",
    scorePayload
  );

  const {
    data,
    error
  } = await supabaseClient
    .from("sigma_scores")
    .insert(scorePayload)
    .select();

  if (error) {
    throw new Error(
      `Score insert failed: ${error.message}`
    );
  }

  console.log(
    "SIGMA KEY: Record successfully saved:",
    data
  );

  setText(
    "recordsStatus",
    "Your mission record has been saved to shared records."
  );

  await loadLeaderboard();

  return data;
}


/* ==========================================================
   41. SHARED TOP 100 RECORDS
   ========================================================== */

async function loadLeaderboard() {
  if (!supabaseClient) {
    setText(
      "recordsStatus",
      "Supabase setup required. Local results are available in the Results tab."
    );

    return;
  }

  setText(
    "recordsStatus",
    "Loading Top 100 records..."
  );

  const tbody = $("recordsBody");

  if (tbody) {
    tbody.innerHTML =
      '<tr><td colspan="5" class="muted">Loading records...</td></tr>';
  }

  try {
    const {
      data: ranked,
      error: scoreError
    } = await supabaseClient
      .from("sigma_scores")
      .select(
        "user_id, result, wpm, score, accuracy, mistakes, words, created_at"
      )
      .order("score", {
        ascending: false
      })
      .order("wpm", {
        ascending: false
      })
      .order("created_at", {
        ascending: true
      })
      .limit(100);

    if (scoreError) throw scoreError;

    setText(
      "recordCount",
      String(ranked?.length || 0)
    );

    if (tbody) {
      tbody.replaceChildren();
    }

    if (!ranked || !ranked.length) {
      if (tbody) {
        tbody.innerHTML =
          '<tr><td colspan="5" class="muted">No shared records yet.</td></tr>';
      }

      setText(
        "recordsStatus",
        "No shared records yet. Complete a mission while signed in."
      );

      return;
    }

    const userIds = [
      ...new Set(
        ranked
          .map((row) => row.user_id)
          .filter(Boolean)
      )
    ];

    let profiles = [];

    if (userIds.length) {
      const {
        data,
        error: profileError
      } = await supabaseClient
        .from("sigma_profiles")
        .select("user_id, display_name, avatar_url")
        .in("user_id", userIds);

      if (profileError) throw profileError;

      profiles = data || [];
    }

    const profileMap = new Map(
      profiles.map((profile) => [
        profile.user_id,
        {
          name: profile.display_name || "Player",
          avatar: profile.avatar_url || ""
        }
      ])
    );

    ranked.forEach((row, index) => {
      if (!tbody) return;

      const tr = document.createElement("tr");

      const profile =
        profileMap.get(row.user_id) || {
          name: "Player",
          avatar: ""
        };

      const rankCell = document.createElement("td");

      rankCell.textContent = String(index + 1);

      const playerCell = document.createElement("td");

      const playerLayout = document.createElement("div");

      playerLayout.style.cssText = `
        display:flex;
        align-items:center;
        gap:10px;
        min-width:130px;
      `;

      playerLayout.appendChild(
        createAvatar(
          profile.name,
          profile.avatar,
          30
        )
      );

      const playerName = document.createElement("span");

      playerName.textContent = profile.name;

      playerLayout.appendChild(playerName);
      playerCell.appendChild(playerLayout);

      const wpmCell = document.createElement("td");

      wpmCell.className = "wpm-cell";
      wpmCell.textContent = String(safeNumber(row.wpm));

      const scoreCell = document.createElement("td");

      scoreCell.className = "score-cell";
      scoreCell.textContent = String(safeNumber(row.score));

      const accuracyCell = document.createElement("td");

      accuracyCell.textContent =
        `${safeNumber(row.accuracy)}%`;

      tr.append(
        rankCell,
        playerCell,
        wpmCell,
        scoreCell,
        accuracyCell
      );

      tbody.appendChild(tr);
    });

    setText(
      "recordsStatus",
      `Showing the Top ${ranked.length} individual records.`
    );

  } catch (error) {
    console.error("Leaderboard error:", error);

    setText(
      "recordsStatus",
      `Could not load records: ${error.message || "Check Supabase setup and policies."}`
    );

    if (tbody) {
      tbody.innerHTML =
        '<tr><td colspan="5" class="muted">Records could not be loaded.</td></tr>';
    }
  }
}


/* ==========================================================
   42. REFRESH LEADERBOARD
   ========================================================== */

on("refreshRecordsBtn", "click", loadLeaderboard);


/* ==========================================================
   43. IMAGE GUIDE INITIALIZATION
   ========================================================== */

function initializeImageGuide() {
  prepareImageGuide();

  const elements = getGuideElements();

  if (elements.image) {
    elements.image.addEventListener("load", () => {
      if (state.started && !state.finished) {
        updateKeyboardGuide();
      }
    });

    elements.image.addEventListener("error", () => {
      console.error(
        "SIGMA KEY: Keyboard reference image could not be loaded. Check the image filename."
      );

      setText(
        "keyboardGuideStatus",
        "KEYBOARD IMAGE NOT FOUND"
      );
    });
  }
}


/* ==========================================================
   44. INITIALIZATION
   ========================================================== */

function initialize() {
  state.results = readLocalResults();

  state.words = selectedWordCount();
  state.seconds = selectedTime();

  state.mode = $("modeSetting")?.value || "words";
  state.caseMode = $("caseSetting")?.value || "strict";

  // Use existing reference image.
  // Never generate another keyboard or SVG hand.
  initializeImageGuide();

  prepareMission();

  renderHistory();
  updateTopStats();

  updateAuthButton();
  updateLearningScene();

  initAuth();
}


/* ==========================================================
   45. START APPLICATION
   ========================================================== */

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initialize,
    { once: true }
  );
} else {
  initialize();
}


/* ==========================================================
   SIGMA KEY — END OF SCRIPT
   ========================================================== */

