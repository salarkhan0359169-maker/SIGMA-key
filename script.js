
/* ==========================================================
   SIGMA KEY — CYBER TYPING ARENA
   COMPLETE UPDATED script.js

   ANIMATED KEYBOARD SYSTEM:
   + Dynamic Cyber Keyboard
   + Arena + Learning Keyboard Support
   + Individual SVG Finger Animation
   + Correct Finger Detection
   + Live Key Highlight / Press Animation
   + Spacebar / Thumb Support

   GAME FEATURES:
   + Unlimited Typing Errors
   + Wrong Character Blocking
   + Error Highlight After Correction
   + Instant Mission Results
   + Words / Numbers / Symbols / Mixed Modes
   + Custom Word Count and Timer
   + Local Mission History

   SUPABASE:
   + Authentication
   + Google Sign In
   + Persistent Player Profiles
   + Google Profile Avatars
   + Shared Top 100 Leaderboard
   + Correct SUCCESS / FAILED Records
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

  results: readLocalResults(),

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
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_URL.includes("YOUR_SUPABASE") &&
  !SUPABASE_ANON_KEY.includes("YOUR_SUPABASE");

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

  return words[0].slice(0, 2).toUpperCase();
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
  let columns = 0;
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

    columns = Math.ceil(width / 17);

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
   8. KEYBOARD LAYOUT
   ========================================================== */

const KEYBOARD_ROWS = [
  [
    ["`", "left-pinky"],
    ["1", "left-pinky"],
    ["2", "left-ring"],
    ["3", "left-middle"],
    ["4", "left-index"],
    ["5", "left-index"],
    ["6", "right-index"],
    ["7", "right-index"],
    ["8", "right-middle"],
    ["9", "right-ring"],
    ["0", "right-pinky"],
    ["-", "right-pinky"],
    ["=", "right-pinky"],
    ["Backspace", "right-pinky"]
  ],

  [
    ["Tab", "left-pinky"],
    ["q", "left-pinky"],
    ["w", "left-ring"],
    ["e", "left-middle"],
    ["r", "left-index"],
    ["t", "left-index"],
    ["y", "right-index"],
    ["u", "right-index"],
    ["i", "right-middle"],
    ["o", "right-ring"],
    ["p", "right-pinky"],
    ["[", "right-pinky"],
    ["]", "right-pinky"],
    ["\\", "right-pinky"]
  ],

  [
    ["Caps", "left-pinky"],
    ["a", "left-pinky"],
    ["s", "left-ring"],
    ["d", "left-middle"],
    ["f", "left-index"],
    ["g", "left-index"],
    ["h", "right-index"],
    ["j", "right-index"],
    ["k", "right-middle"],
    ["l", "right-ring"],
    [";", "right-pinky"],
    ["'", "right-pinky"],
    ["Enter", "right-pinky"]
  ],

  [
    ["Shift", "left-pinky"],
    ["z", "left-pinky"],
    ["x", "left-ring"],
    ["c", "left-middle"],
    ["v", "left-index"],
    ["b", "left-index"],
    ["n", "right-index"],
    ["m", "right-index"],
    [",", "right-middle"],
    [".", "right-ring"],
    ["/", "right-pinky"],
    ["Shift", "right-pinky"]
  ],

  [
    ["Ctrl", "left-pinky"],
    ["Win", "left-pinky"],
    ["Alt", "left-thumb"],
    ["SPACE", "thumbs"],
    ["Alt", "right-thumb"],
    ["Menu", "right-pinky"],
    ["Ctrl", "right-pinky"]
  ]
];


const FINGER_INFO = [
  { id: "left-pinky", label: "LEFT PINKY" },
  { id: "left-ring", label: "LEFT RING" },
  { id: "left-middle", label: "LEFT MIDDLE" },
  { id: "left-index", label: "LEFT INDEX" },
  { id: "left-thumb", label: "LEFT THUMB" },

  { id: "right-index", label: "RIGHT INDEX" },
  { id: "right-middle", label: "RIGHT MIDDLE" },
  { id: "right-ring", label: "RIGHT RING" },
  { id: "right-pinky", label: "RIGHT PINKY" },
  { id: "right-thumb", label: "RIGHT THUMB" },

  { id: "thumbs", label: "THUMBS" }
];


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


/* ==========================================================
   9. KEY / FINGER DETECTION
   ========================================================== */

function getKeyboardKey(character) {
  if (character === " ") return "space";

  if (SHIFTED_KEYS[character]) {
    return SHIFTED_KEYS[character];
  }

  return String(character || "").toLowerCase();
}


function getCharacterFinger(character) {
  if (character === " ") {
    return "thumbs";
  }

  const key = getKeyboardKey(character);

  for (const row of KEYBOARD_ROWS) {
    const found = row.find(
      (item) => item[0].toLowerCase() === key
    );

    if (found) return found[1];
  }

  return null;
}


function getFingerLabel(fingerName) {
  return (
    FINGER_INFO.find(
      (item) => item.id === fingerName
    )?.label || "ASSIGNED FINGER"
  );
}


/* ==========================================================
   10. KEYBOARD GENERATION
   ========================================================== */

function getKeyClass(label) {
  const classes = [];

  if (label === "SPACE") {
    classes.push("spacebar");
  }

  if ([
    "Backspace",
    "Tab",
    "Caps",
    "Enter",
    "Shift",
    "Ctrl",
    "Win",
    "Alt",
    "Menu"
  ].includes(label)) {
    classes.push("special-key");
  }

  if (label === "Backspace") {
    classes.push("backspace-key");
  }

  if (label === "Enter") {
    classes.push("enter-key");
  }

  if (label === "Shift") {
    classes.push("shift-key");
  }

  return classes.join(" ");
}


function createKeyboardKey(label, finger) {
  const key = document.createElement("div");

  key.className = "cyber-key";

  const normalizedKey =
    label === "SPACE"
      ? "space"
      : label.toLowerCase();

  key.dataset.key = normalizedKey;
  key.dataset.finger = finger;

  const classes = getKeyClass(label);

  if (classes) {
    key.className += ` ${classes}`;
  }

  const keyLabel = document.createElement("span");

  keyLabel.className = "key-label";

  keyLabel.textContent = label;

  key.appendChild(keyLabel);

  return key;
}


function buildKeyboard(container) {
  if (!container) return;

  container.replaceChildren();

  KEYBOARD_ROWS.forEach((rowData, rowIndex) => {
    const row = document.createElement("div");

    row.className = `keyboard-row keyboard-row-${rowIndex + 1}`;

    rowData.forEach(([label, finger]) => {
      row.appendChild(
        createKeyboardKey(label, finger)
      );
    });

    container.appendChild(row);
  });
}


function initializeAnimatedKeyboards() {
  document.querySelectorAll("[data-keyboard]").forEach(
    (keyboard) => {
      buildKeyboard(keyboard);
    }
  );
}


/* ==========================================================
   11. ANIMATED HANDS AND KEYBOARD
   ========================================================== */

function getTypingScenes() {
  return [
    ...document.querySelectorAll("[data-typing-scene]")
  ];
}


function clearSceneAnimation(scene) {
  if (!scene) return;

  scene.querySelectorAll(
    ".cyber-key"
  ).forEach((key) => {
    key.classList.remove(
      "key-active",
      "key-pressed"
    );
  });

  scene.querySelectorAll(
    "[data-finger]"
  ).forEach((finger) => {
    finger.classList.remove(
      "finger-active",
      "finger-reaching",
      "finger-pressing"
    );
  });
}


function clearAllKeyboardAnimations() {
  getTypingScenes().forEach((scene) => {
    clearSceneAnimation(scene);
  });
}


function activateScene(scene, character) {
  if (!scene) return;

  clearSceneAnimation(scene);

  if (character === undefined || character === null) {
    return;
  }

  const keyName = getKeyboardKey(character);

  const fingerName = getCharacterFinger(character);

  if (!fingerName) return;

  const keyboard = scene.querySelector("[data-keyboard]");

  if (keyboard) {
    const key = [
      ...keyboard.querySelectorAll("[data-key]")
    ].find((item) => {
      return item.dataset.key === keyName;
    });

    if (key) {
      key.classList.add("key-active");
    }
  }

  const finger = scene.querySelector(
    `[data-finger="${fingerName}"]`
  );

  if (finger) {
    finger.classList.add(
      "finger-active",
      "finger-reaching"
    );
  }

  const status = scene.querySelector(
    "#learningVisualStatus, .learning-visual-status"
  );

  if (status) {
    status.textContent =
      `${getFingerLabel(fingerName)} // ${keyName.toUpperCase()}`;
  }
}


function pressSceneKey(character) {
  const keyName = getKeyboardKey(character);

  const fingerName = getCharacterFinger(character);

  getTypingScenes().forEach((scene) => {
    const keyboard = scene.querySelector("[data-keyboard]");

    if (keyboard) {
      const key = [
        ...keyboard.querySelectorAll("[data-key]")
      ].find((item) => {
        return item.dataset.key === keyName;
      });

      if (key) {
        key.classList.add("key-pressed");

        window.setTimeout(() => {
          key.classList.remove("key-pressed");
        }, 160);
      }
    }

    if (fingerName) {
      const finger = scene.querySelector(
        `[data-finger="${fingerName}"]`
      );

      if (finger) {
        finger.classList.add("finger-pressing");

        window.setTimeout(() => {
          finger.classList.remove("finger-pressing");
        }, 180);
      }
    }
  });
}


function updateAnimatedKeyboard(character) {
  const scenes = getTypingScenes();

  if (!scenes.length) return;

  if (
    character === undefined ||
    character === null ||
    !state.started ||
    state.finished
  ) {
    clearAllKeyboardAnimations();
    return;
  }

  scenes.forEach((scene) => {
    activateScene(scene, character);
  });

  updateGuideText(character);
}


function updateGuideText(character) {
  const keyName = getKeyboardKey(character);

  const fingerName = getCharacterFinger(character);

  const readableKey =
    character === " "
      ? "SPACE"
      : character.toUpperCase();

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

  setText(
    "nextGuideCharacter",
    readableKey
  );

  setText(
    "nextGuideFinger",
    readableFinger
  );

  setText(
    "nextCharacter",
    readableKey
  );

  setText(
    "nextFinger",
    readableFinger
  );
}


/* ==========================================================
   12. LIVE KEYBOARD GUIDE
   ========================================================== */

function updateKeyboardGuide() {
  if (!state.started || state.finished) {
    clearAllKeyboardAnimations();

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

  const nextCharacter =
    state.target[typed.length];

  if (nextCharacter === undefined) {
    clearAllKeyboardAnimations();
    return;
  }

  updateAnimatedKeyboard(nextCharacter);
}


/* ==========================================================
   13. NAVIGATION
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
   14. SETTINGS
   ========================================================== */

function selectedWordCount() {
  const setting = $("wordCountSetting");

  if (!setting) return state.words;

  const choice = setting.value;

  if (choice === "custom") {
    const custom = Number(
      $("customWords")?.value
    );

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

  return Number(choice) || 50;
}


function selectedTime() {
  const setting = $("timeSetting");

  if (!setting) return state.seconds;

  const choice = setting.value;

  if (choice === "custom") {
    const custom = Number(
      $("customTime")?.value
    );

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

  return Number(choice) || 60;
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
   15. MISSION GENERATION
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
   16. PREPARE MISSION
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

  setHTML(
    "wpm",
    `0 <span>WPM</span>`
  );

  setHTML(
    "accuracy",
    `100<span>%</span>`
  );

  setHTML(
    "mistakes",
    `0 <span>ERRORS</span>`
  );

  setText("charCount", "0");

  setText(
    "wordCount",
    `0 / ${state.words}`
  );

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
   17. TARGET TEXT RENDERING
   ========================================================== */

function renderTarget(typedText) {
  const targetElement = $("targetText");

  if (!targetElement) return;

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < state.target.length; i++) {
    const span = document.createElement("span");

    span.textContent = state.target[i];

    if (i < typedText.length) {
      if (state.errorPositions.has(i)) {
        span.className = "typed-wrong";
      } else {
        span.className = "typed-correct";
      }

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
   18. START MISSION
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
   19. TIMER HELPERS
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
  );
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
   20. TIMER UPDATE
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
      success
        ? "MISSION COMPLETE"
        : "TIME EXPIRED"
    );
  }
}


/* ==========================================================
   21. LIVE STATISTICS
   ========================================================== */

function updateLiveStats() {
  const typed = getTyped();

  const wpm = getWpm();

  const accuracy = getAccuracy();

  const completedWords = typed.trim()
    ? typed.trim().split(/\s+/).length
    : 0;

  setHTML(
    "wpm",
    `${wpm} <span>WPM</span>`
  );

  setHTML(
    "accuracy",
    `${accuracy}<span>%</span>`
  );

  setHTML(
    "mistakes",
    `${state.mistakes} <span>ERRORS</span>`
  );

  setText(
    "charCount",
    String(typed.length)
  );

  setText(
    "wordCount",
    `${Math.min(completedWords, state.words)} / ${state.words}`
  );
}


/* ==========================================================
   22. TYPING INPUT
   Unlimited errors. Wrong characters are blocked.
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

  if (position !== input.value.length) return;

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

    pressSceneKey(event.key);

    updateLiveStats();

    renderTarget(getTyped());

    return;
  }

  pressSceneKey(event.key);
});


/* ==========================================================
   23. DISABLE PASTE
   ========================================================== */

on("typingInput", "paste", (event) => {
  if (state.started && !state.finished) {
    event.preventDefault();
  }
});


/* ==========================================================
   24. INPUT VALIDATION
   ========================================================== */

on("typingInput", "input", () => {
  if (!state.started || state.finished) return;

  const input = $("typingInput");

  const typed = getTyped();

  const previous = state.lastTyped;

  // BACKSPACE / DELETION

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

  // NEW CHARACTER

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
    finishMission(
      true,
      "MISSION COMPLETE"
    );
  }
});


/* ==========================================================
   25. FINISH MISSION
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

    startButton.textContent =
      "▶ START NEW MISSION";
  }

  const overlay = $("resultOverlay");

  overlay?.classList.remove("hidden");

  overlay?.classList.toggle(
    "failed",
    !success
  );

  setText(
    "resultWord",
    success ? "SUCCESS" : "FAILED"
  );

  setText("resultMessage", message);

  setText("finalWpm", `${wpm} WPM`);

  setText("finalScore", String(score));

  setText(
    "finalMistakes",
    String(state.mistakes)
  );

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
    console.error(
      "Score publishing error:",
      error
    );

    setText(
      "recordsStatus",
      `Record not saved: ${error.message || "Unknown error"}`
    );
  });
}


/* ==========================================================
   26. MISSION BUTTONS
   ========================================================== */

on("startBtn", "click", startMission);

on("resetBtn", "click", prepareMission);

on("overlayRetry", "click", () => {
  prepareMission();

  startMission();
});


/* ==========================================================
   27. LOCAL HISTORY
   ========================================================== */

function readLocalResults() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("sigmaKeyResults") || "[]"
    );

    return Array.isArray(saved)
      ? saved
      : [];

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
      Number(row[field]) || 0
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
   28. HTML ESCAPE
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
   29. RENDER LOCAL HISTORY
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
          <strong>${Number(latest.wpm) || 0}<span> WPM</span></strong>
        </div>

        <div class="metric">
          <small>SCORE</small>
          <strong>${Number(latest.score) || 0}</strong>
        </div>

        <div class="metric">
          <small>ACCURACY</small>
          <strong>${Number(latest.accuracy) || 0}<span>%</span></strong>
        </div>

        <div class="metric">
          <small>MISTAKES</small>
          <strong>${Number(latest.mistakes) || 0}</strong>
        </div>

      </div>

      <p class="muted small">
        Words configured: ${Number(latest.words) || 0}
        · Time used: ${Number(latest.seconds) || 0}s
        · Mode: ${escapeHTML(latest.mode)}
      </p>
    `
  );

  state.results.forEach((record) => {
    const tr = document.createElement("tr");

    const date = new Date(
      record.date
    ).toLocaleString();

    tr.innerHTML = `
      <td>${escapeHTML(date)}</td>

      <td>${escapeHTML(record.result || "—")}</td>

      <td>${Number(record.words) || 0}</td>

      <td class="wpm-cell">
        ${Number(record.wpm) || 0}
      </td>

      <td>
        ${Number(record.accuracy) || 0}%
      </td>

      <td>
        ${Number(record.mistakes) || 0}
      </td>

      <td class="score-cell">
        ${Number(record.score) || 0}
      </td>
    `;

    tbody.appendChild(tr);
  });
}


/* ==========================================================
   30. LEARNING KEYBOARD SCENE
   ========================================================== */

function updateLearningScene() {
  const scene = document.querySelector(
    '[data-typing-scene="learning"]'
  );

  if (!scene) return;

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
   31. LEARNING LESSON CONTROLS
   ========================================================== */

document.querySelectorAll(
  "[data-lesson]"
).forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(
      "[data-lesson]"
    ).forEach((item) => {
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
   32. AUTHENTICATION MODAL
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

  $("authForm")?.classList.toggle(
    "hidden",
    signedIn
  );

  $("authModeBtn")?.classList.toggle(
    "hidden",
    signedIn
  );

  $("signOutBtn")?.classList.toggle(
    "hidden",
    !signedIn
  );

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

    if (modalAvatar) {
      modalAvatar.replaceChildren(
        createAvatar(
          state.profileName,
          state.avatarUrl,
          64
        )
      );
    }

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
   33. AUTH BUTTON EVENTS
   ========================================================== */

on("signInBtn", "click", openAuthModal);

on("closeAuthBtn", "click", closeAuthModal);


/* ==========================================================
   34. GOOGLE SIGN IN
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

  googleButton.textContent =
    "CONNECTING TO GOOGLE...";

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
      error.message ||
      "Google sign-in could not be started."
    );

    googleButton.disabled = false;

    googleButton.textContent =
      "Sign in with Google";
  }
});


/* ==========================================================
   35. MODAL BACKGROUND CLICK
   ========================================================== */

on("authModal", "click", (event) => {
  if (event.target === $("authModal")) {
    closeAuthModal();
  }
});


/* ==========================================================
   36. SWITCH SIGN IN / SIGN UP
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
   37. EMAIL AUTHENTICATION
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

  const email =
    $("authEmail")?.value.trim() || "";

  const password =
    $("authPassword")?.value || "";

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

        state.avatarUrl =
          getUserAvatar(data.user);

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

      state.avatarUrl =
        getUserAvatar(data.user);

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
      error.message ||
      "Authentication failed."
    );

  } finally {
    if (submitButton) {
      submitButton.disabled = false;
    }
  }
});


/* ==========================================================
   38. SAVE PLAYER PROFILE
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
   39. SIGN OUT
   ========================================================== */

on("signOutBtn", "click", async () => {
  if (supabaseClient) {
    const { error } =
      await supabaseClient.auth.signOut();

    if (error) {
      setText(
        "authMessage",
        error.message
      );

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
   40. AUTH BUTTON DISPLAY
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
      createAvatar(
        name,
        state.avatarUrl,
        25
      )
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
   41. GET CURRENT SUPABASE USER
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

  const user =
    data?.session?.user || null;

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
   42. INITIALIZE AUTHENTICATION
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
          state.profileName =
            profile.display_name;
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
        console.error(
          "Profile load error:",
          error
        );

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
        state.user =
          session?.user || null;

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

          state.avatarUrl =
            getUserAvatar(state.user);
        }

        updateAuthButton();

        updateAuthModal();

        if (state.user) {
          Promise.resolve().then(async () => {
            try {
              await saveProfile(
                state.profileName
              );

              updateAuthButton();

              updateAuthModal();

              await loadLeaderboard();

            } catch (error) {
              console.error(
                "Profile sync error:",
                error
              );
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
   43. SCORE PUBLISHING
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
   44. SHARED TOP 100 RECORDS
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
        .select(
          "user_id, display_name, avatar_url"
        )
        .in("user_id", userIds);

      if (profileError) throw profileError;

      profiles = data || [];
    }

    const profileMap = new Map(
      profiles.map((profile) => [
        profile.user_id,
        {
          name:
            profile.display_name || "Player",

          avatar:
            profile.avatar_url || ""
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

      const rankCell =
        document.createElement("td");

      rankCell.textContent =
        String(index + 1);

      const playerCell =
        document.createElement("td");

      const playerLayout =
        document.createElement("div");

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

      const playerName =
        document.createElement("span");

      playerName.textContent =
        profile.name;

      playerLayout.appendChild(playerName);

      playerCell.appendChild(playerLayout);

      const wpmCell =
        document.createElement("td");

      wpmCell.className = "wpm-cell";

      wpmCell.textContent =
        String(Number(row.wpm) || 0);

      const scoreCell =
        document.createElement("td");

      scoreCell.className = "score-cell";

      scoreCell.textContent =
        String(Number(row.score) || 0);

      const accuracyCell =
        document.createElement("td");

      accuracyCell.textContent =
        `${Number(row.accuracy) || 0}%`;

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
    console.error(
      "Leaderboard error:",
      error
    );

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
   45. REFRESH LEADERBOARD
   ========================================================== */

on("refreshRecordsBtn", "click", loadLeaderboard);


/* ==========================================================
   46. INITIALIZATION
   ========================================================== */

function initialize() {
  state.words = selectedWordCount();

  state.seconds = selectedTime();

  state.mode = $("modeSetting")?.value || "words";

  state.caseMode = $("caseSetting")?.value || "strict";

  // Generate keyboard in Arena and Learning.

  initializeAnimatedKeyboards();

  // Prepare typing mission.

  prepareMission();

  // Render local records.

  renderHistory();

  // Update player statistics.

  updateTopStats();

  // Initialize authentication button.

  updateAuthButton();

  // Initialize learning scene.

  updateLearningScene();

  // Initialize Supabase authentication.

  initAuth();
}


initialize();


/* ==========================================================
   SIGMA KEY — END OF SCRIPT
   ========================================================== */
