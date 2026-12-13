
/* ==========================================================
   SIGMA KEY — CYBER TYPING ARENA
   COMPLETE UPDATED script.js

   GENERATED KEYBOARD SYSTEM
   + Fully generated QWERTY keyboard
   + Individual key highlighting
   + Animated left and right hands
   + Individual finger movement
   + Correct standard touch-typing finger mapping
   + J = RIGHT INDEX
   + K = RIGHT MIDDLE
   + No image-based markers
   + No floating green/white marker buttons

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
  if (element) element.addEventListener(event, callback);
}

function setText(id, value) {
  const element = $(id);
  if (element) element.textContent = value;
}

function setHTML(id, value) {
  const element = $(id);
  if (element) element.innerHTML = value;
}

function safeNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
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

if (
  SUPABASE_URL.startsWith("https://") &&
  SUPABASE_ANON_KEY.length > 20 &&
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
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  return (words[0] || "P").slice(0, 2).toUpperCase();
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
    background:#092719;
    border:1px solid var(--green, #20ff82);
    color:#20ff82;
    font-size:${Math.max(10, size * 0.36)}px;
    font-weight:bold;
  `;

  if (url) {
    const img = document.createElement("img");

    img.src = url;
    img.alt = `${name || "Player"} profile picture`;
    img.referrerPolicy = "no-referrer";

    img.style.cssText =
      "width:100%;height:100%;object-fit:cover;border-radius:50%;";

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
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);

    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    drops = Array.from(
      { length: Math.ceil(width / 17) },
      () => Math.random() * height / 17
    );
  }

  function draw() {
    ctx.fillStyle = "rgba(2, 8, 5, 0.12)";
    ctx.fillRect(0, 0, width, height);

    ctx.font = "13px Consolas, monospace";

    for (let i = 0; i < drops.length; i++) {
      ctx.fillStyle = Math.random() > 0.93
        ? "rgba(145,255,190,0.9)"
        : "rgba(38,255,126,0.52)";

      ctx.fillText(
        Math.random() > 0.5 ? "1" : "0",
        i * 17,
        drops[i] * 17
      );

      if (drops[i] * 17 > height && Math.random() > 0.975) {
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

  " ": "right-thumb"
};

const SHIFTED_KEYS = {
  "!": "1", "@": "2", "#": "3", "$": "4",
  "%": "5", "^": "6", "&": "7", "*": "8",
  "(": "9", ")": "0", "_": "-", "+": "=",
  "{": "[", "}": "]", ":": ";", '"': "'",
  "<": ",", ">": ".", "?": "/", "|": "\\"
};

function getKeyboardKey(character) {
  if (character === " ") return "space";

  if (SHIFTED_KEYS[character]) {
    return SHIFTED_KEYS[character];
  }

  return String(character || "").toLowerCase();
}

function getCharacterFinger(character) {
  if (character === " ") return "right-thumb";

  return KEY_FINGER_MAP[getKeyboardKey(character)] || null;
}

function getFingerLabel(fingerName) {
  return FINGER_INFO[fingerName] || "ASSIGNED FINGER";
}


/* ==========================================================
   9. GENERATED KEYBOARD
   ========================================================== */

const KEYBOARD_ROWS = [
  [
    { key: "`", label: "`", width: 1 },
    { key: "1", label: "1", width: 1 },
    { key: "2", label: "2", width: 1 },
    { key: "3", label: "3", width: 1 },
    { key: "4", label: "4", width: 1 },
    { key: "5", label: "5", width: 1 },
    { key: "6", label: "6", width: 1 },
    { key: "7", label: "7", width: 1 },
    { key: "8", label: "8", width: 1 },
    { key: "9", label: "9", width: 1 },
    { key: "0", label: "0", width: 1 },
    { key: "-", label: "-", width: 1 },
    { key: "=", label: "=", width: 1 },
    { key: "Backspace", label: "BACK", width: 1.8 }
  ],
  [
    { key: "Tab", label: "TAB", width: 1.5 },
    ...["q","w","e","r","t","y","u","i","o","p","[","]","\\"]
      .map(key => ({ key, label: key, width: 1 }))
  ],
  [
    { key: "CapsLock", label: "CAPS", width: 1.8 },
    ...["a","s","d","f","g","h","j","k","l",";","'"]
      .map(key => ({ key, label: key, width: 1 }))
    ,
    { key: "Enter", label: "ENTER", width: 1.8 }
  ],
  [
    { key: "ShiftLeft", label: "SHIFT", width: 2.3 },
    ...["z","x","c","v","b","n","m",",",".","/"]
      .map(key => ({ key, label: key, width: 1 })),
    { key: "ShiftRight", label: "SHIFT", width: 2.3 }
  ],
  [
    { key: "Ctrl", label: "CTRL", width: 1.3 },
    { key: "Win", label: "WIN", width: 1.2 },
    { key: "Alt", label: "ALT", width: 1.2 },
    { key: "space", label: "", width: 6.4 },
    { key: "AltRight", label: "ALT", width: 1.2 },
    { key: "Menu", label: "MENU", width: 1.2 },
    { key: "CtrlRight", label: "CTRL", width: 1.3 }
  ]
];

const keyboardElements = {
  stage: null,
  keyboard: null,
  frame: null,
  keys: new Map(),
  fingers: new Map(),
  hands: new Map()
};

function getKeyFinger(key) {
  if (key === "space") return "right-thumb";

  if (key === "ShiftLeft" || key === "CapsLock" ||
      key === "Tab" || key === "Ctrl" || key === "Win") {
    return "left-pinky";
  }

  if (key === "ShiftRight" || key === "Backspace" ||
      key === "Enter" || key === "CtrlRight" ||
      key === "Menu" || key === "AltRight") {
    return "right-pinky";
  }

  if (key === "Alt") return "left-thumb";

  return KEY_FINGER_MAP[key] || null;
}

function createKeyboardKey(item) {
  const button = document.createElement("div");

  button.className = "cyber-key";
  button.dataset.key = item.key;
  button.dataset.finger = getKeyFinger(item.key) || "";

  button.textContent = item.label;
  button.setAttribute("aria-label", item.key);

  button.style.cssText = `
    flex:${item.width} 1 0;
    min-width:0;
    height:clamp(27px, 3.4vw, 43px);
    display:flex;
    align-items:center;
    justify-content:center;
    position:relative;
    border:1px solid rgba(65,255,150,.24);
    border-radius:5px;
    background:linear-gradient(145deg,#14291f,#07130e);
    color:#b6d9c4;
    font-family:Consolas,monospace;
    font-size:clamp(8px,.85vw,12px);
    font-weight:700;
    box-shadow:0 3px 0 #020704,0 4px 8px rgba(0,0,0,.35);
    transition:background .12s,border-color .12s,box-shadow .12s;
    user-select:none;
  `;

  if (item.key === "space") {
    button.style.fontSize = "0";
  }

  keyboardElements.keys.set(item.key, button);

  return button;
}

function buildKeyboard() {
  const frame = $("cyberKeyboardFrame");
  const keyboard = $("cyberKeyboard");
  const stage = $("keyboardReferenceStage");

  if (!frame || !keyboard || !stage) {
    console.warn("SIGMA KEY: Generated keyboard containers are missing.");
    return;
  }

  keyboardElements.frame = frame;
  keyboardElements.keyboard = keyboard;
  keyboardElements.stage = stage;

  // Remove any old marker elements if they still exist.
  $("referenceKeyMarker")?.remove();
  $("referenceFingerMarker")?.remove();

  frame.style.cssText = `
    display:block !important;
    position:relative;
    width:100%;
    max-width:100%;
    margin:0 auto;
    z-index:3;
  `;

  keyboard.style.cssText = `
    display:flex !important;
    flex-direction:column;
    gap:clamp(3px,.5vw,7px);
    width:100%;
    box-sizing:border-box;
    padding:clamp(7px,1.1vw,13px);
    border:1px solid rgba(42,255,133,.22);
    border-radius:10px;
    background:linear-gradient(145deg,rgba(8,25,16,.96),rgba(3,10,7,.98));
    box-shadow:0 8px 25px rgba(0,0,0,.3);
    position:relative;
    z-index:4;
  `;

  keyboard.replaceChildren();
  keyboardElements.keys.clear();

  KEYBOARD_ROWS.forEach((rowItems, rowIndex) => {
    const row = document.createElement("div");

    row.className = "keyboard-row";
    row.dataset.keyRow = String(rowIndex + 1);

    row.style.cssText = `
      display:flex;
      align-items:stretch;
      justify-content:center;
      gap:clamp(3px,.42vw,6px);
      width:100%;
    `;

    rowItems.forEach(item => {
      row.appendChild(createKeyboardKey(item));
    });

    keyboard.appendChild(row);
  });

  const spaceKey = keyboardElements.keys.get("space");

  if (spaceKey) {
    spaceKey.style.background =
      "linear-gradient(145deg,#10291c,#07140d)";
  }

  stage.style.cssText = `
    position:relative;
    display:flex !important;
    flex-direction:column;
    align-items:center;
    justify-content:flex-start;
    gap:0;
    width:100%;
    max-width:100%;
    min-height:300px;
    height:auto;
    overflow:hidden;
    padding:12px 8px 0;
    box-sizing:border-box;
    background:transparent !important;
    border:0 !important;
    box-shadow:none !important;
  `;

  buildHands();
  updateKeyboardLayout();
}


/* ==========================================================
   10. GENERATED HANDS AND FINGERS
   ========================================================== */

const FINGER_HOME = {
  "left-pinky":  { x: 8,  y: 235 },
  "left-ring":   { x: 15, y: 222 },
  "left-middle": { x: 22, y: 215 },
  "left-index":  { x: 29, y: 220 },
  "left-thumb":  { x: 39, y: 257 },

  "right-index":  { x: 71, y: 220 },
  "right-middle": { x: 78, y: 215 },
  "right-ring":   { x: 85, y: 222 },
  "right-pinky":  { x: 92, y: 235 },
  "right-thumb":  { x: 61, y: 257 }
};

function styleHand(hand, side) {
  hand.style.cssText = `
    display:block !important;
    position:absolute;
    width:42%;
    height:95px;
    bottom:0;
    ${side === "left" ? "left:3%;" : "right:3%;"}
    z-index:5;
    pointer-events:none;
    background:transparent;
  `;

  const palm = hand.querySelector(".hand-palm");

  if (palm) {
    palm.style.cssText = `
      position:absolute;
      width:68%;
      height:65px;
      bottom:0;
      left:16%;
      border-radius:45% 45% 28% 28%;
      background:linear-gradient(145deg,#b77e59,#75452e 65%,#4b2c21);
      border:1px solid rgba(255,220,185,.32);
      box-shadow:inset 0 4px 9px rgba(255,220,185,.15),
                 0 4px 14px rgba(0,0,0,.35);
    `;
  }
}

function buildHands() {
  const stage = keyboardElements.stage;
  if (!stage) return;

  const leftHand = stage.querySelector('[data-hand="left"]');
  const rightHand = stage.querySelector('[data-hand="right"]');

  if (leftHand) {
    styleHand(leftHand, "left");
    keyboardElements.hands.set("left", leftHand);
  }

  if (rightHand) {
    styleHand(rightHand, "right");
    keyboardElements.hands.set("right", rightHand);
  }

  // Move individual finger elements directly into the stage.
  // This allows each finger to move independently.
  stage.querySelectorAll(".finger[data-finger]").forEach(finger => {
    const name = finger.dataset.finger;

    finger.style.cssText = `
      position:absolute !important;
      display:block !important;
      width:clamp(13px,2.2vw,23px);
      height:58px;
      left:0;
      top:0;
      z-index:8;
      border-radius:12px 12px 8px 8px;
      background:linear-gradient(90deg,#75452e,#c18a65 48%,#8d593d);
      border:1px solid rgba(255,220,185,.38);
      box-shadow:inset 2px 0 3px rgba(255,255,255,.14),
                 0 3px 7px rgba(0,0,0,.3);
      transform:translate(-50%,-50%);
      transform-origin:50% 90%;
      transition:left .22s ease,top .22s ease,transform .16s ease;
      pointer-events:none;
    `;

    const joint = finger.querySelector(".finger-joint");

    if (joint) {
      joint.style.cssText = `
        position:absolute;
        width:100%;
        height:7px;
        top:35%;
        left:0;
        border-top:1px solid rgba(255,220,185,.35);
        border-bottom:1px solid rgba(45,20,10,.25);
      `;
    }

    stage.appendChild(finger);
    keyboardElements.fingers.set(name, finger);
  });

  // Place hands behind the keyboard.
  if (leftHand) leftHand.style.zIndex = "2";
  if (rightHand) rightHand.style.zIndex = "2";

  // Return fingers to their home positions.
  resetHands();
}

function resetHands() {
  Object.entries(FINGER_HOME).forEach(([name, position]) => {
    const finger = keyboardElements.fingers.get(name);
    if (!finger) return;

    finger.style.left = `${position.x}%`;
    finger.style.top = `${position.y}px`;
    finger.style.transform = "translate(-50%,-50%) rotate(0deg)";
  });
}

function moveFingerToKey(character) {
  const fingerName = getCharacterFinger(character);
  if (!fingerName) return;

  const finger = keyboardElements.fingers.get(fingerName);
  const key = keyboardElements.keys.get(getKeyboardKey(character));

  if (!finger || !key) return;

  const stage = keyboardElements.stage;
  if (!stage) return;

  const stageRect = stage.getBoundingClientRect();
  const keyRect = key.getBoundingClientRect();

  const centerX =
    keyRect.left + keyRect.width / 2 - stageRect.left;

  const centerY =
    keyRect.top + keyRect.height / 2 - stageRect.top;

  finger.style.left =
    `${(centerX / stageRect.width) * 100}%`;

  finger.style.top = `${centerY}px`;

  finger.style.transform =
    "translate(-50%,-50%) rotate(-8deg) scale(.94)";

  finger.classList.add("finger-active");

  window.clearTimeout(finger._returnTimer);

  finger._returnTimer = window.setTimeout(() => {
    const home = FINGER_HOME[fingerName];

    if (!home) return;

    finger.style.left = `${home.x}%`;
    finger.style.top = `${home.y}px`;

    finger.style.transform =
      "translate(-50%,-50%) rotate(0deg) scale(1)";

    finger.classList.remove("finger-active");
  }, 260);
}


/* ==========================================================
   11. KEYBOARD LAYOUT AND RESIZING
   ========================================================== */

function updateKeyboardLayout() {
  const stage = keyboardElements.stage;
  if (!stage) return;

  const width = stage.clientWidth;

  const compact = width < 560;

  stage.style.minHeight = compact ? "255px" : "300px";

  keyboardElements.keyboard?.style.setProperty(
    "max-width",
    "100%"
  );

  keyboardElements.keyboard?.querySelectorAll(".cyber-key")
    .forEach(key => {
      key.style.height = compact ? "27px" : "clamp(27px,3.4vw,43px)";
    });
}

let keyboardResizeObserver = null;

function observeKeyboardResize() {
  if (!keyboardElements.stage || !window.ResizeObserver) return;

  if (keyboardResizeObserver) {
    keyboardResizeObserver.disconnect();
  }

  keyboardResizeObserver = new ResizeObserver(() => {
    updateKeyboardLayout();
  });

  keyboardResizeObserver.observe(keyboardElements.stage);
}


/* ==========================================================
   12. KEY HIGHLIGHT AND LIVE GUIDE
   ========================================================== */

function clearKeyboardHighlight() {
  keyboardElements.keys.forEach(key => {
    key.style.background =
      "linear-gradient(145deg,#14291f,#07130e)";

    key.style.borderColor =
      "rgba(65,255,150,.24)";

    key.style.color = "#b6d9c4";

    key.style.boxShadow =
      "0 3px 0 #020704,0 4px 8px rgba(0,0,0,.35)";

    key.classList.remove("target-key", "pressed-key");
  });
}

function highlightTargetKey(character) {
  clearKeyboardHighlight();

  const key = keyboardElements.keys.get(
    getKeyboardKey(character)
  );

  if (!key) return;

  key.style.background =
    "linear-gradient(145deg,#0b8d4b,#064c2b)";

  key.style.borderColor = "#42ff9a";
  key.style.color = "#ffffff";

  key.style.boxShadow =
    "0 0 8px rgba(34,255,130,.8),0 0 22px rgba(34,255,130,.35),0 3px 0 #032514";

  key.classList.add("target-key");
}

function updateGuideText(character) {
  const fingerName = getCharacterFinger(character);

  const readableKey =
    character === " "
      ? "SPACE"
      : String(character).toUpperCase();

  const readableFinger = getFingerLabel(fingerName);

  setText("keyboardGuideStatus", "LIVE FINGER GUIDE ACTIVE");

  setText(
    "keyboardGuideInstruction",
    `NEXT KEY: ${readableKey} // USE: ${readableFinger}`
  );

  setText("nextGuideCharacter", readableKey);
  setText("nextGuideFinger", readableFinger);

  highlightTargetKey(character);
  moveFingerToKey(character);
}

function updateKeyboardGuide() {
  if (!state.started || state.finished) {
    clearKeyboardHighlight();

    if (state.finished) {
      setText("keyboardGuideStatus", "MISSION FINISHED");
      setText("keyboardGuideInstruction", "Mission completed. Start a new mission to activate the live finger guide.");
      setText("nextGuideCharacter", "✓");
      setText("nextGuideFinger", "Mission finished");
    } else {
      setText("keyboardGuideStatus", "WAITING FOR INPUT");
      setText("keyboardGuideInstruction", "Press START MISSION to activate the animated keyboard.");
      setText("nextGuideCharacter", "—");
      setText("nextGuideFinger", "Waiting for mission...");
    }

    resetHands();
    return;
  }

  const typed = getTyped();
  const nextCharacter = state.target[typed.length];

  if (nextCharacter === undefined) {
    clearKeyboardHighlight();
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
    return;
  }

  updateGuideText(character);
}

function pressSceneKey() {
  if (!state.started || state.finished) return;

  const nextCharacter = state.target[getTyped().length];

  if (nextCharacter !== undefined) {
    updateAnimatedKeyboard(nextCharacter);
  }
}


/* ==========================================================
   13. NAVIGATION
   ========================================================== */

function switchPage(pageName) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === `page-${pageName}`);
  });

  document.querySelectorAll(".nav-btn").forEach(button => {
    button.classList.toggle("active", button.dataset.page === pageName);
  });

  if (pageName === "results") renderHistory();
  if (pageName === "records") loadLeaderboard();
  if (pageName === "learn") updateLearningScene();
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", event => {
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

  if (!state.started) prepareMission();

  updateTopStats();
});


/* ==========================================================
   15. MISSION GENERATION
   ========================================================== */

function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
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
  const length = 3 + Math.floor(Math.random() * 5);
  let output = "";

  for (let i = 0; i < length; i++) {
    output += randomItem(SYMBOLS);
  }

  return output;
}

function makeToken() {
  if (state.mode === "numbers") return randomNumberToken();
  if (state.mode === "symbols") return randomSymbolToken();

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
  setText("missionHint", "Press START MISSION to begin.");

  setHTML("timeLeft", `${state.seconds}<span>s</span>`);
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
  setText("missionHint", "MISSION ACTIVE // Type the target exactly.");

  const startButton = $("startBtn");

  if (startButton) {
    startButton.disabled = true;
    startButton.textContent = "MISSION RUNNING";
  }

  state.timerId = window.setInterval(updateTimer, 100);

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

  const end = state.finished ? state.endTime : Date.now();

  return Math.max(0.001, (end - state.startTime) / 1000);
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
  if (typed.length !== state.target.length) return false;

  return state.caseMode === "ignore"
    ? typed.toLowerCase() === state.target.toLowerCase()
    : typed === state.target;
}

function countCorrectChars(typed) {
  let correct = 0;

  for (let i = 0; i < Math.min(typed.length, state.target.length); i++) {
    if (compareChars(typed[i], state.target[i])) correct++;
  }

  return correct;
}

function getWpm() {
  const correct = countCorrectChars(getTyped());

  return Math.round(
    (correct / 5) / (elapsedSeconds() / 60)
  ) || 0;
}

function getAccuracy() {
  if (state.totalKeys === 0) return 100;

  return Math.max(
    0,
    Math.round(
      ((state.totalKeys - state.mistakes) / state.totalKeys) * 100
    )
  );
}

function getScore(wpm, accuracy, won) {
  const base = Math.round(wpm * accuracy);

  return won ? Math.max(0, base) : Math.max(0, Math.round(base * 0.25));
}


/* ==========================================================
   20. TIMER UPDATE
   ========================================================== */

function updateTimer() {
  if (!state.started || state.finished) return;

  const elapsed = (Date.now() - state.startTime) / 1000;
  const remaining = Math.max(0, state.seconds - elapsed);

  setHTML("timeLeft", `${Math.ceil(remaining)}<span>s</span>`);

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
   21. LIVE STATISTICS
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
  setHTML("mistakes", `${state.mistakes} <span>ERRORS</span>`);

  setText("charCount", String(typed.length));

  setText(
    "wordCount",
    `${Math.min(completedWords, state.words)} / ${state.words}`
  );
}


/* ==========================================================
   22. TYPING INPUT
   ========================================================== */

on("typingInput", "keydown", event => {
  if (!state.started || state.finished) return;

  if (
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    event.isComposing
  ) return;

  if (
    event.key === "Backspace" ||
    event.key.startsWith("Arrow") ||
    event.key === "Tab"
  ) return;

  if (event.key.length !== 1) return;

  const input = $("typingInput");
  const position = input.selectionStart ?? input.value.length;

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

    updateLiveStats();
    renderTarget(getTyped());

    return;
  }

  pressSceneKey();
});

on("typingInput", "paste", event => {
  if (state.started && !state.finished) {
    event.preventDefault();
  }
});


/* ==========================================================
   23. INPUT VALIDATION
   ========================================================== */

on("typingInput", "input", () => {
  if (!state.started || state.finished) return;

  const input = $("typingInput");
  const typed = getTyped();
  const previous = state.lastTyped;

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

  if (typed.length > previous.length) {
    let validTyped = previous;

    for (let i = previous.length; i < typed.length; i++) {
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
   24. FINISH MISSION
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

  const score = getScore(wpm, accuracy, success);

  const elapsed = Math.min(
    state.seconds,
    Math.round(elapsedSeconds())
  );

  const input = $("typingInput");
  if (input) input.disabled = true;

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
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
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

  setText("recordsStatus", "Mission record is being submitted...");

  publishScore(record).catch(error => {
    console.error("Score publishing error:", error);

    setText(
      "recordsStatus",
      `Record not saved: ${error.message || "Unknown error"}`
    );
  });
}


/* ==========================================================
   25. MISSION BUTTONS
   ========================================================== */

on("startBtn", "click", startMission);

on("resetBtn", "click", prepareMission);

on("overlayRetry", "click", () => {
  prepareMission();
  startMission();
});


/* ==========================================================
   26. LOCAL HISTORY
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
    console.warn("Local history could not be saved.", error);
  }
}

function bestLocal(field) {
  return state.results.reduce(
    (best, row) => Math.max(best, safeNumber(row[field])),
    0
  );
}

function updateTopStats() {
  setHTML("bestWpm", `${bestLocal("wpm")} <i>WPM</i>`);
  setText("bestScore", String(bestLocal("score")));

  setHTML("recordBestWpm", `${bestLocal("wpm")} <span>WPM</span>`);
  setText("recordBestScore", String(bestLocal("score")));
}


/* ==========================================================
   27. RENDER LOCAL HISTORY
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

  state.results.forEach(record => {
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
   28. LEARNING SCENE SUPPORT
   ========================================================== */

function updateLearningScene() {
  const stage = $("learningVisualStage");
  const placeholder = $("learningVisualPlaceholder");

  if (placeholder) placeholder.classList.add("hidden");
  if (stage) stage.classList.remove("hidden");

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

document.querySelectorAll("[data-lesson]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-lesson]").forEach(item => {
      item.classList.remove("active", "selected");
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
  $("googleSignInBtn")?.classList.toggle("hidden", signedIn);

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
    state.authMode === "signup" ? "CREATE ACCOUNT" : "SIGN IN"
  );

  let modalAvatar = $("modalProfileAvatar");

  if (signedIn) {
    if (!modalAvatar) {
      modalAvatar = document.createElement("div");
      modalAvatar.id = "modalProfileAvatar";

      modalAvatar.style.cssText =
        "display:flex;justify-content:center;margin:18px 0;";

      $("authTitle")?.insertAdjacentElement("afterend", modalAvatar);
    }

    modalAvatar.replaceChildren(
      createAvatar(state.profileName, state.avatarUrl, 64)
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

on("signInBtn", "click", openAuthModal);
on("closeAuthBtn", "click", closeAuthModal);

on("authModal", "click", event => {
  if (event.target === $("authModal")) closeAuthModal();
});

on("authModeBtn", "click", () => {
  state.authMode =
    state.authMode === "signin" ? "signup" : "signin";

  setText("authMessage", "");
  updateAuthModal();
});


/* ==========================================================
   30. GOOGLE SIGN IN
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

  setText("authMessage", "Redirecting to Google sign-in...");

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
   31. EMAIL AUTHENTICATION
   ========================================================== */

on("authForm", "submit", async event => {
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

  if (submitButton) submitButton.disabled = true;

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

        setText("authMessage", "Account created and signed in.");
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

      setText("authMessage", "Signed in successfully.");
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
    if (submitButton) submitButton.disabled = false;
  }
});


/* ==========================================================
   32. SAVE PLAYER PROFILE
   ========================================================== */

async function saveProfile(displayName) {
  if (!supabaseClient || !state.user) return;

  const safeName =
    String(displayName || "Player").trim().slice(0, 24) || "Player";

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
   33. SIGN OUT
   ========================================================== */

on("signOutBtn", "click", async () => {
  if (supabaseClient) {
    const { error } = await supabaseClient.auth.signOut();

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
   34. AUTH BUTTON DISPLAY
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
    label.textContent = `ACCOUNT: ${name.slice(0, 12)}`;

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
   35. GET CURRENT SUPABASE USER
   ========================================================== */

async function getCurrentUser() {
  if (!supabaseClient) {
    throw new Error("Supabase client is not initialized.");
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
   36. INITIALIZE AUTHENTICATION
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
        const { data: profile, error } =
          await supabaseClient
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

    supabaseClient.auth.onAuthStateChange((_event, session) => {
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
    });

    await loadLeaderboard();

  } catch (error) {
    console.error("Authentication initialization error:", error);

    setText(
      "recordsStatus",
      `Authentication error: ${error.message}`
    );
  }
}


/* ==========================================================
   37. SCORE PUBLISHING
   ========================================================== */

async function publishScore(record) {
  if (!supabaseClient) {
    throw new Error("Supabase client is not initialized.");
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
    throw new Error(`Profile save failed: ${profileError.message}`);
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
    created_at: record.date || new Date().toISOString()
  };

  const { data, error } =
    await supabaseClient
      .from("sigma_scores")
      .insert(scorePayload)
      .select();

  if (error) {
    throw new Error(`Score insert failed: ${error.message}`);
  }

  setText(
    "recordsStatus",
    "Your mission record has been saved to shared records."
  );

  await loadLeaderboard();

  return data;
}


/* ==========================================================
   38. SHARED TOP 100 RECORDS
   ========================================================== */

async function loadLeaderboard() {
  if (!supabaseClient) {
    setText(
      "recordsStatus",
      "Supabase setup required. Local results are available in the Results tab."
    );
    return;
  }

  setText("recordsStatus", "Loading Top 100 records...");

  const tbody = $("recordsBody");

  if (tbody) {
    tbody.innerHTML =
      '<tr><td colspan="5" class="muted">Loading records...</td></tr>';
  }

  try {
    const { data: ranked, error: scoreError } =
      await supabaseClient
        .from("sigma_scores")
        .select(
          "user_id, result, wpm, score, accuracy, mistakes, words, created_at"
        )
        .order("score", { ascending: false })
        .order("wpm", { ascending: false })
        .order("created_at", { ascending: true })
        .limit(100);

    if (scoreError) throw scoreError;

    setText("recordCount", String(ranked?.length || 0));

    if (tbody) tbody.replaceChildren();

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
      ...new Set(ranked.map(row => row.user_id).filter(Boolean))
    ];

    let profiles = [];

    if (userIds.length) {
      const { data, error: profileError } =
        await supabaseClient
          .from("sigma_profiles")
          .select("user_id, display_name, avatar_url")
          .in("user_id", userIds);

      if (profileError) throw profileError;

      profiles = data || [];
    }

    const profileMap = new Map(
      profiles.map(profile => [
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

      playerLayout.style.cssText =
        "display:flex;align-items:center;gap:10px;min-width:130px;";

      playerLayout.appendChild(
        createAvatar(profile.name, profile.avatar, 30)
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
      accuracyCell.textContent = `${safeNumber(row.accuracy)}%`;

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

on("refreshRecordsBtn", "click", loadLeaderboard);


/* ==========================================================
   39. APPLICATION INITIALIZATION
   ========================================================== */

function initialize() {
  state.results = readLocalResults();

  state.words = selectedWordCount();
  state.seconds = selectedTime();

  state.mode = $("modeSetting")?.value || "words";
  state.caseMode = $("caseSetting")?.value || "strict";

  // Build the new keyboard instead of initializing image markers.
  buildKeyboard();

  observeKeyboardResize();

  prepareMission();

  renderHistory();
  updateTopStats();

  updateAuthButton();
  updateLearningScene();

  initAuth();
}


/* ==========================================================
   40. START APPLICATION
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


