
/* ==========================================================
   SIGMA KEY — CYBER TYPING ARENA
   COMPLETE UPDATED script.js

   Existing gameplay, keyboard guide, authentication,
   leaderboard, personal best and rank #1 preserved.

   + DAILY GOAL: 30 MIN / 1 HOUR / 2 HOURS / 3 HOURS
   + ACTIVE TYPING TIME ONLY
   + 3 SECOND IDLE DETECTION
   + LOCAL MIDNIGHT RESET
   + GUEST LOCAL STORAGE
   + ACCOUNT-BASED SUPABASE METADATA
   + ACCOUNT SETTINGS METADATA MERGE
   ========================================================== */


/* ==========================================================
   1. SUPABASE CONFIGURATION
   ========================================================== */

const SUPABASE_URL = "https://aswswcrhebinwygrwqkz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_a0W_ZQpe1wXPCN0QnVfsOQ_Xr3neDUB";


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

const $ = id => document.getElementById(id);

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
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  }[char]));
}


/* ==========================================================
   4. PERSONAL BEST MESSAGE
   ========================================================== */

let personalBestToastTimer = null;

function preparePersonalBestToast() {
  if ($("personalBestToast")) return;

  const style = document.createElement("style");
  style.id = "personalBestToastStyles";

  style.textContent = `
    #personalBestToast {
      position:fixed;top:24px;left:50%;
      transform:translate(-50%,-20px);
      width:min(560px,calc(100% - 30px));
      max-height:calc(100vh - 40px);overflow-y:auto;
      z-index:999999;padding:26px 24px;box-sizing:border-box;
      text-align:center;background:linear-gradient(145deg,#07170e,#020a06);
      border:1px solid rgba(32,255,130,.8);border-radius:14px;
      box-shadow:0 0 12px rgba(32,255,130,.28),0 0 35px rgba(32,255,130,.16);
      color:#eafff1;font-family:inherit;opacity:0;visibility:hidden;
      pointer-events:none;transition:opacity .4s,transform .4s,visibility .4s;
    }
    #personalBestToast.show {
      opacity:1;visibility:visible;transform:translate(-50%,0);
    }
    #personalBestToast .pb-trophy {display:block;font-size:38px;margin-bottom:12px;}
    #personalBestToast .pb-heading {
      color:#20ff82;font-size:clamp(20px,4vw,27px);
      font-weight:900;letter-spacing:1.5px;margin:0 0 15px;
    }
    #personalBestToast .pb-congratulations {
      color:white;font-size:clamp(19px,3.5vw,24px);
      font-weight:900;margin:0 0 10px;
    }
    #personalBestToast .pb-beaten {
      color:#20ff82;font-size:clamp(13px,2.5vw,17px);
      font-weight:800;line-height:1.5;margin:0 0 15px;
    }
    #personalBestToast .pb-description {
      color:#c1d7c9;font-size:14px;line-height:1.7;
      margin:0 auto 20px;max-width:440px;
    }
    #personalBestToast .pb-motto {
      color:#20ff82;font-size:12px;font-weight:900;
      line-height:1.7;letter-spacing:1px;margin:0 0 15px;
    }
    #personalBestToast .pb-footer {
      color:#8aa995;font-size:10px;font-weight:800;
      letter-spacing:1.5px;border-top:1px solid rgba(32,255,130,.2);
      padding-top:13px;margin:0;
    }
    @media(max-width:480px) {
      #personalBestToast{top:12px;padding:21px 16px;}
      #personalBestToast .pb-description{font-size:13px;}
    }
  `;

  document.head.appendChild(style);

  const toast = document.createElement("div");
  toast.id = "personalBestToast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");

  toast.innerHTML = `
    <span class="pb-trophy">🏆</span>
    <h2 class="pb-heading">NEW PERSONAL BEST!</h2>
    <h3 class="pb-congratulations">CONGRATULATIONS!</h3>
    <p class="pb-beaten">YOU'VE BEATEN YOUR BEST SCORE!</p>
    <p class="pb-description">
      Your hard work is paying off. You've set a new personal record.
      Keep pushing your limits and aim even higher!
    </p>
    <p class="pb-motto">KEEP TYPING. KEEP IMPROVING. KEEP WINNING!</p>
    <p class="pb-footer">SIGMA KEY // PERSONAL BEST UPDATED</p>
  `;

  document.body.appendChild(toast);
}

function showPersonalBestToast() {
  preparePersonalBestToast();
  const toast = $("personalBestToast");
  if (!toast) return;

  if (personalBestToastTimer !== null) {
    clearTimeout(personalBestToastTimer);
  }

  toast.classList.remove("show");
  void toast.offsetWidth;
  toast.classList.add("show");

  personalBestToastTimer = window.setTimeout(() => {
    toast.classList.remove("show");
    personalBestToastTimer = null;
  }, 6500);
}


/* ==========================================================
   5. GLOBAL RANK #1 MESSAGE
   ========================================================== */

let globalRankOneToastTimer = null;

function prepareGlobalRankOneToast() {
  if ($("globalRankOneToast")) return;

  const style = document.createElement("style");
  style.id = "globalRankOneToastStyles";

  style.textContent = `
    #globalRankOneToast {
      position:fixed;top:24px;left:50%;
      transform:translate(-50%,-20px);
      width:min(560px,calc(100% - 30px));
      max-height:calc(100vh - 40px);overflow-y:auto;
      z-index:1000000;padding:26px 24px;box-sizing:border-box;
      text-align:center;background:linear-gradient(145deg,#07170e,#020a06);
      border:1px solid rgba(32,255,130,.8);border-radius:14px;
      box-shadow:0 0 12px rgba(32,255,130,.28),0 0 35px rgba(32,255,130,.16);
      color:#eafff1;font-family:inherit;opacity:0;visibility:hidden;
      pointer-events:none;transition:opacity .4s,transform .4s,visibility .4s;
    }
    #globalRankOneToast.show {
      opacity:1;visibility:visible;transform:translate(-50%,0);
    }
    #globalRankOneToast .rank1-trophy{display:block;font-size:42px;margin-bottom:12px;}
    #globalRankOneToast .rank1-heading {
      color:#20ff82;font-size:clamp(20px,4vw,27px);
      font-weight:900;letter-spacing:1.5px;margin:0 0 15px;
    }
    #globalRankOneToast .rank1-congratulations {
      color:white;font-size:clamp(19px,3.5vw,24px);
      font-weight:900;margin:0 0 10px;
    }
    #globalRankOneToast .rank1-subheading {
      color:#20ff82;font-size:clamp(13px,2.5vw,17px);
      font-weight:800;line-height:1.5;margin:0 0 15px;
    }
    #globalRankOneToast .rank1-description {
      color:#c1d7c9;font-size:14px;line-height:1.7;
      margin:0 auto 20px;max-width:440px;
    }
    #globalRankOneToast .rank1-motto {
      color:#20ff82;font-size:12px;font-weight:900;
      line-height:1.7;letter-spacing:1px;margin:0 0 15px;
    }
    #globalRankOneToast .rank1-footer {
      color:#8aa995;font-size:10px;font-weight:800;
      letter-spacing:1.5px;border-top:1px solid rgba(32,255,130,.2);
      padding-top:13px;margin:0;
    }
    @media(max-width:480px) {
      #globalRankOneToast{top:12px;padding:21px 16px;}
      #globalRankOneToast .rank1-description{font-size:13px;}
    }
  `;

  document.head.appendChild(style);

  const toast = document.createElement("div");
  toast.id = "globalRankOneToast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");

  toast.innerHTML = `
    <span class="rank1-trophy">👑</span>
    <h2 class="rank1-heading">#1 WORLD CHAMPION!</h2>
    <h3 class="rank1-congratulations">CONGRATULATIONS!</h3>
    <p class="rank1-subheading">YOU ARE THE TOP PLAYER!</p>
    <p class="rank1-description">
      You've reached the top of the SIGMA KEY leaderboard.
      Your dedication, speed, and precision have made you number one.
      You've earned your place at the top!
    </p>
    <p class="rank1-motto">THE TOP IS YOURS. KEEP DOMINATING!</p>
    <p class="rank1-footer">SIGMA KEY // GLOBAL RANK #1</p>
  `;

  document.body.appendChild(toast);
}

function showGlobalRankOneToast() {
  prepareGlobalRankOneToast();
  const toast = $("globalRankOneToast");
  if (!toast) return;

  if (globalRankOneToastTimer !== null) {
    clearTimeout(globalRankOneToastTimer);
  }

  toast.classList.remove("show");
  void toast.offsetWidth;
  toast.classList.add("show");

  globalRankOneToastTimer = window.setTimeout(() => {
    toast.classList.remove("show");
    globalRankOneToastTimer = null;
  }, 6500);
}


/* ==========================================================
   6. PREVIOUS LEADERBOARD RANK
   ========================================================== */

function getLeaderboardRankStorageKey(userId) {
  return `sigmaKeyLastLeaderboardRank_${userId}`;
}

function updateGlobalRankOneStatus(ranked) {
  const userId = state.user?.id;

  if (!userId || !Array.isArray(ranked)) {
    return { isRankOne: false, achievedRankOne: false };
  }

  const storageKey = getLeaderboardRankStorageKey(userId);
  let previousRank = null;
  let hasPreviousRank = false;

  try {
    const savedRank = localStorage.getItem(storageKey);

    if (savedRank !== null) {
      hasPreviousRank = true;
      const parsedRank = JSON.parse(savedRank);
      previousRank = parsedRank === null
        ? null
        : safeNumber(parsedRank, null);
    }
  } catch (error) {
    console.warn("Previous leaderboard rank could not be read.", error);
  }

  const currentIndex = ranked.findIndex(row => row.user_id === userId);
  const currentRank = currentIndex >= 0 ? currentIndex + 1 : null;
  const isRankOne = currentRank === 1;

  const achievedRankOne =
    hasPreviousRank && previousRank !== 1 && isRankOne;

  try {
    localStorage.setItem(storageKey, JSON.stringify(currentRank));
  } catch (error) {
    console.warn("Leaderboard rank could not be saved.", error);
  }

  return { isRankOne, achievedRankOne };
}


/* ==========================================================
   7. GAME STATE
   ========================================================== */

const state = {
  words: 50,
  seconds: 60,
  mode: "words",
  caseMode: "strict",

  englishAlphabet: "small",
  mixedCharacterTypes: ["small", "big", "numbers", "symbols"],

  target: "",
  typed: "",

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
   8. SUPABASE INITIALIZATION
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
   9. PROFILE AVATARS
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
  const words = String(name || "Player").trim().split(/\s+/);

  if (words.length > 1) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  return (words[0] || "P").slice(0, 2).toUpperCase();
}

function createAvatar(name, url, size = 32) {
  const wrapper = document.createElement("span");

  wrapper.className = "sigma-avatar";
  wrapper.style.cssText = `
    display:inline-flex;flex:0 0 ${size}px;width:${size}px;
    height:${size}px;min-width:${size}px;border-radius:50%;
    overflow:hidden;align-items:center;justify-content:center;
    background:#092719;border:1px solid var(--green,#20ff82);
    color:#20ff82;font-size:${Math.max(10,size*.36)}px;font-weight:bold;
  `;

  if (url) {
    const img = document.createElement("img");
    img.src = url;
    img.alt = `${name || "Player"} profile picture`;
    img.referrerPolicy = "no-referrer";
    img.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:50%;";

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
   10. MATRIX BACKGROUND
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
      ctx.fillStyle = Math.random() > .93
        ? "rgba(145,255,190,.9)"
        : "rgba(38,255,126,.52)";

      ctx.fillText(Math.random() > .5 ? "1" : "0", i * 17, drops[i] * 17);

      if (drops[i] * 17 > height && Math.random() > .975) drops[i] = 0;

      drops[i] += .34 + Math.random() * .45;
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();


/* ==========================================================
   11. KEYBOARD FINGER MAP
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
  "1": "left-pinky", "2": "left-ring",
  "3": "left-middle", "4": "left-index",
  "5": "left-index", "6": "right-index",
  "7": "right-index", "8": "right-middle",
  "9": "right-ring", "0": "right-pinky",
  "-": "right-pinky", "=": "right-pinky",

  "q": "left-pinky", "w": "left-ring",
  "e": "left-middle", "r": "left-index",
  "t": "left-index", "y": "right-index",
  "u": "right-index", "i": "right-middle",
  "o": "right-ring", "p": "right-pinky",
  "[": "right-pinky", "]": "right-pinky",
  "\\": "right-pinky",

  "a": "left-pinky", "s": "left-ring",
  "d": "left-middle", "f": "left-index",
  "g": "left-index", "h": "right-index",
  "j": "right-index", "k": "right-middle",
  "l": "right-ring", ";": "right-pinky",
  "'": "right-pinky",

  "z": "left-pinky", "x": "left-ring",
  "c": "left-middle", "v": "left-index",
  "b": "left-index", "n": "right-index",
  "m": "right-index", ",": "right-middle",
  ".": "right-ring", "/": "right-pinky",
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
  if (SHIFTED_KEYS[character]) return SHIFTED_KEYS[character];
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
   12. IMAGE KEYBOARD POSITIONS
   ========================================================== */

const KEY_IMAGE_POSITIONS = {
  "`": {x:17.8,y:33.333},
  "1": {x:22.6,y:33.333},
  "2": {x:27.3,y:33.333},
  "3": {x:32.1,y:33.333},
  "4": {x:36.9,y:33.333},
  "5": {x:41.6,y:33.333},
  "6": {x:46.4,y:33.333},
  "7": {x:51.2,y:33.333},
  "8": {x:56,y:33.333},
  "9": {x:60.8,y:33.333},
  "0": {x:65.6,y:33.333},
  "-": {x:70.4,y:33.333},
  "=": {x:75.2,y:33.333},

  "q": {x:25.1,y:42.857},
  "w": {x:29.8,y:42.857},
  "e": {x:34.6,y:42.857},
  "r": {x:39.4,y:42.857},
  "t": {x:44.2,y:42.857},
  "y": {x:49,y:42.857},
  "u": {x:53.8,y:42.857},
  "i": {x:58.6,y:42.857},
  "o": {x:63.4,y:42.857},
  "p": {x:68.2,y:42.857},
  "[": {x:73,y:42.857},
  "]": {x:77.8,y:42.857},
  "\\": {x:82.6,y:42.857},

  "a": {x:26.3,y:52.381},
  "s": {x:31,y:52.381},
  "d": {x:35.7,y:52.381},
  "f": {x:40.4,y:52.381},
  "g": {x:45.2,y:52.381},
  "h": {x:50,y:52.381},
  "j": {x:54.8,y:52.381},
  "k": {x:59.6,y:52.381},
  "l": {x:64.4,y:52.381},
  ";": {x:69.2,y:52.381},
  "'": {x:74,y:52.381},

  "z": {x:28.6,y:61.905},
  "x": {x:33.4,y:61.905},
  "c": {x:38.2,y:61.905},
  "v": {x:43,y:61.905},
  "b": {x:47.8,y:61.905},
  "n": {x:52.6,y:61.905},
  "m": {x:57.4,y:61.905},
  ",": {x:62.2,y:61.905},
  ".": {x:67,y:61.905},
  "/": {x:71.8,y:61.905},

  "space": {x:50,y:72.143}
};


/* ==========================================================
   13. IMAGE-BASED KEYBOARD GUIDE
   ========================================================== */

let keyboardGuideElements = {
  stage:null,
  image:null,
  marker:null,
  fingerMarker:null
};

function hideImageKeyMarker() {
  const marker = keyboardGuideElements.marker || $("referenceKeyMarker");
  if (marker) marker.style.setProperty("display","none","important");
}

function setKeyboardTypingImage(isTyping) {
  const image = keyboardGuideElements.image || $("keyboardReferenceImage");
  if (!image) return;

  const imagePath = isTyping
    ? "./keyboard-without-hands.webp"
    : "./keyboard-with-hands.webp";

  if (image.getAttribute("src") === imagePath) return;

  image.onerror = () => {
    image.onerror = null;
    image.src = "./keyboard-reference.webp";
  };

  image.src = imagePath;
}

function prepareImageGuide() {
  const stage = $("keyboardReferenceStage");
  const image = $("keyboardReferenceImage");
  const marker = $("referenceKeyMarker");
  const fingerMarker = $("referenceFingerMarker");

  keyboardGuideElements = {stage,image,marker,fingerMarker};

  if (!stage || !image || !marker) {
    console.warn("SIGMA KEY: Keyboard image guide elements were not found.");
    return;
  }

  document.querySelectorAll("#cyberKeyboardFrame,#cyberKeyboard")
    .forEach(element => element.style.setProperty("display","none","important"));

  stage.querySelectorAll("[data-hand],.finger,.hand-palm")
    .forEach(element => element.style.setProperty("display","none","important"));

  Object.entries({
    position:"relative",display:"block",width:"100%","max-width":"100%",
    "aspect-ratio":"1000 / 420",overflow:"hidden",padding:"0",margin:"0",
    "box-sizing":"border-box",background:"transparent",border:"0",
    "box-shadow":"none","min-height":"0",height:"auto"
  }).forEach(([key,value]) => stage.style.setProperty(key,value,"important"));

  Object.entries({
    display:"block",width:"100%",height:"auto","max-width":"100%",
    "object-fit":"contain","user-select":"none","pointer-events":"none",
    position:"relative","z-index":"1"
  }).forEach(([key,value]) => image.style.setProperty(key,value,"important"));

  image.draggable = false;
  setKeyboardTypingImage(false);

  Object.entries({
    position:"absolute",display:"none","z-index":"20",
    width:"clamp(18px,2.8vw,28px)",height:"clamp(18px,2.8vw,28px)",
    "box-sizing":"border-box",border:"3px solid #000000",
    "border-color":"#000000","border-radius":"7px",
    background:"rgba(25,255,125,.18)",
    "box-shadow":"0 0 7px rgba(30,255,130,.75),0 0 16px rgba(30,255,130,.4)",
    transform:"translate(-50%,-50%)","pointer-events":"none",
    transition:"left .12s ease,top .12s ease",margin:"0",padding:"0"
  }).forEach(([key,value]) => marker.style.setProperty(key,value,"important"));

  if (fingerMarker) fingerMarker.style.setProperty("display","none","important");
  hideImageKeyMarker();
}

function setImageKeyMarker(character) {
  const marker = keyboardGuideElements.marker || $("referenceKeyMarker");
  if (!marker) return;

  const position = KEY_IMAGE_POSITIONS[getKeyboardKey(character)];

  if (!position) {
    hideImageKeyMarker();
    return;
  }

  marker.style.setProperty("left",`${position.x}%`,"important");
  marker.style.setProperty("top",`${position.y}%`,"important");
  marker.style.setProperty("display","block","important");
  marker.style.setProperty("border","3px solid #000000","important");
}


/* ==========================================================
   14. LIVE GUIDE TEXT
   ========================================================== */

function updateGuideText(character) {
  const fingerName = getCharacterFinger(character);
  const readableKey = character === " " ? "SPACE" : String(character).toUpperCase();
  const readableFinger = getFingerLabel(fingerName);

  setText("keyboardGuideStatus","LIVE IMAGE GUIDE ACTIVE");
  setText("keyboardGuideInstruction",`NEXT KEY: ${readableKey} // USE: ${readableFinger}`);
  setText("nextGuideCharacter",readableKey);
  setText("nextGuideFinger",readableFinger);

  setImageKeyMarker(character);
}

function updateKeyboardGuide() {
  if (!state.started || state.finished) {
    hideImageKeyMarker();

    if (state.finished) {
      setText("keyboardGuideStatus","MISSION FINISHED");
      setText("keyboardGuideInstruction","Mission completed. Type any character to begin a new mission.");
      setText("nextGuideCharacter","✓");
      setText("nextGuideFinger","Mission finished");
    } else {
      setText("keyboardGuideStatus","MISSION READY");
      setText("keyboardGuideInstruction","Type any character to begin your mission.");
      setText("nextGuideCharacter","—");
      setText("nextGuideFinger","Waiting for first key...");
    }

    return;
  }

  const nextCharacter = state.target[getTyped().length];

  if (nextCharacter === undefined) {
    hideImageKeyMarker();
    return;
  }

  updateGuideText(nextCharacter);
}

function updateAnimatedKeyboard(character) {
  if (character === undefined || character === null || !state.started || state.finished) return;
  updateGuideText(character);
}

function pressSceneKey() {
  if (!state.started || state.finished) return;
  const nextCharacter = state.target[getTyped().length];
  if (nextCharacter !== undefined) updateAnimatedKeyboard(nextCharacter);
}


/* ==========================================================
   15. CAPS LOCK WARNING
   ========================================================== */

let capsLockWarningElement = null;
let capsLockIsOn = false;

function prepareCapsLockWarning() {
  const target = $("targetText");
  if (!target) return;

  if ($("capsLockWarning")) {
    capsLockWarningElement = $("capsLockWarning");
    return;
  }

  const style = document.createElement("style");
  style.id = "capsLockWarningStyles";

  style.textContent = `
    #capsLockWarning {
      display:none;width:100%;margin:7px 0 0;padding:0;
      color:#20ff82;font-family:inherit;font-size:11px;
      font-weight:800;line-height:1.5;letter-spacing:1.4px;
      text-align:center;text-shadow:0 0 8px rgba(32,255,130,.35);
      pointer-events:none;user-select:none;
    }
    #capsLockWarning.visible{display:block;}
  `;

  document.head.appendChild(style);

  const warning = document.createElement("div");
  warning.id = "capsLockWarning";
  warning.textContent = "CAP LOCK IS ON";
  warning.setAttribute("role","status");
  warning.setAttribute("aria-live","polite");

  target.insertAdjacentElement("afterend",warning);
  capsLockWarningElement = warning;
}

function updateCapsLockWarning(isOn) {
  capsLockIsOn = Boolean(isOn);
  const warning = capsLockWarningElement || $("capsLockWarning");
  if (warning) warning.classList.toggle("visible",capsLockIsOn);
}

function handleCapsLockState(event) {
  if (event && typeof event.getModifierState === "function") {
    updateCapsLockWarning(event.getModifierState("CapsLock"));
  }
}

document.addEventListener("keydown",handleCapsLockState,true);
document.addEventListener("keyup",handleCapsLockState,true);


/* ==========================================================
   16. NAVIGATION
   ========================================================== */

function switchPage(pageName) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active",page.id === `page-${pageName}`);
  });

  document.querySelectorAll(".nav-btn").forEach(button => {
    button.classList.toggle("active",button.dataset.page === pageName);
  });

  if (pageName === "results") renderHistory();
  if (pageName === "records") loadLeaderboard();
  if (pageName === "learn") updateLearningScene();
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click",event => {
    event.preventDefault();
    switchPage(button.dataset.page);
  });
});


/* ==========================================================
   17. SETTINGS — ACCOUNT-BASED PERSISTENCE
   ========================================================== */

function selectedWordCount() {
  const setting = $("wordCountSetting");
  if (!setting) return state.words;

  if (setting.value === "custom") {
    const custom = Number($("customWords")?.value);
    return Math.max(1,Math.min(5000,Number.isFinite(custom) && custom > 0 ? Math.floor(custom) : 20));
  }

  return Number(setting.value) || 50;
}

function selectedTime() {
  const setting = $("timeSetting");
  if (!setting) return state.seconds;

  if (setting.value === "custom") {
    const custom = Number($("customTime")?.value);
    return Math.max(10,Math.min(3600,Number.isFinite(custom) && custom > 0 ? Math.floor(custom) : 60));
  }

  return Number(setting.value) || 60;
}

function selectedEnglishAlphabet() {
  return $("englishAlphabetSetting")?.value || "small";
}

function selectedMixedCharacterTypes() {
  const options = [
    ["mixedSmallAlphabet","small"],
    ["mixedBigAlphabet","big"],
    ["mixedNumbers","numbers"],
    ["mixedSymbols","symbols"]
  ];

  return options.filter(([id]) => $(id)?.checked).map(([,value]) => value);
}

function updateModeOptionVisibility() {
  const mode = $("modeSetting")?.value || "words";
  $("englishAlphabetRow")?.classList.toggle("hidden",mode !== "words");
  $("mixedCharacterOptionsRow")?.classList.toggle("hidden",mode !== "mixed");
}

function getCurrentSettings() {
  return {
    words:selectedWordCount(),
    seconds:selectedTime(),
    mode:$("modeSetting")?.value || "words",
    caseMode:$("caseSetting")?.value || "strict",
    englishAlphabet:selectedEnglishAlphabet(),
    mixedCharacterTypes:selectedMixedCharacterTypes()
  };
}

function applyAccountSettings(settings) {
  if (!settings || typeof settings !== "object") return;

  const wordSetting = $("wordCountSetting");
  const timeSetting = $("timeSetting");

  const words = Math.max(1,Math.min(5000,safeNumber(settings.words,50)));
  const seconds = Math.max(10,Math.min(3600,safeNumber(settings.seconds,60)));

  if (wordSetting) {
    const wordValue = String(words);
    const hasOption = [...wordSetting.options].some(option => option.value === wordValue);

    if (hasOption) wordSetting.value = wordValue;
    else {
      wordSetting.value = "custom";
      if ($("customWords")) $("customWords").value = wordValue;
    }
  }

  if (timeSetting) {
    const timeValue = String(seconds);
    const hasOption = [...timeSetting.options].some(option => option.value === timeValue);

    if (hasOption) timeSetting.value = timeValue;
    else {
      timeSetting.value = "custom";
      if ($("customTime")) $("customTime").value = timeValue;
    }
  }

  if ($("modeSetting")) $("modeSetting").value = settings.mode || "words";
  if ($("caseSetting")) $("caseSetting").value = settings.caseMode || "strict";
  if ($("englishAlphabetSetting")) $("englishAlphabetSetting").value = settings.englishAlphabet || "small";

  const allowedTypes = ["small","big","numbers","symbols"];
  const selectedTypes = Array.isArray(settings.mixedCharacterTypes)
    ? settings.mixedCharacterTypes.filter(type => allowedTypes.includes(type))
    : ["small","big","numbers","symbols"];

  $("mixedSmallAlphabet") && ($("mixedSmallAlphabet").checked = selectedTypes.includes("small"));
  $("mixedBigAlphabet") && ($("mixedBigAlphabet").checked = selectedTypes.includes("big"));
  $("mixedNumbers") && ($("mixedNumbers").checked = selectedTypes.includes("numbers"));
  $("mixedSymbols") && ($("mixedSymbols").checked = selectedTypes.includes("symbols"));

  state.words = words;
  state.seconds = seconds;
  state.mode = settings.mode || "words";
  state.caseMode = settings.caseMode || "strict";
  state.englishAlphabet = settings.englishAlphabet || "small";
  state.mixedCharacterTypes = selectedTypes.length
    ? selectedTypes
    : ["small","big","numbers","symbols"];

  $("customWordsRow")?.classList.toggle("hidden",wordSetting?.value !== "custom");
  $("customTimeRow")?.classList.toggle("hidden",timeSetting?.value !== "custom");

  updateModeOptionVisibility();
}

async function loadAccountSettings(user) {
  if (!user) return;

  const settings = user.user_metadata?.sigma_key_settings;
  if (settings) applyAccountSettings(settings);

  if (!state.started) {
    prepareMission();
    updateTopStats();
  }

  setText(
    "settingsMessage",
    settings
      ? "Your saved account settings have been restored."
      : "No saved account settings found. Save your settings to keep them with your account."
  );
}

async function saveAccountSettings() {
  if (!supabaseClient || !state.user) {
    setText("settingsMessage","Please sign in first to save settings to your account.");
    return false;
  }

  const settings = getCurrentSettings();

  if (settings.mode === "mixed" && settings.mixedCharacterTypes.length === 0) {
    setText("settingsMessage","Please select at least one Hacker Character option.");
    return false;
  }

  try {
    setText("settingsMessage","Saving settings to your account...");

    // Merge metadata so Daily Goal and other metadata are preserved.
    const metadata = state.user.user_metadata || {};

    const {data,error} = await supabaseClient.auth.updateUser({
      data:{
        ...metadata,
        sigma_key_settings:settings
      }
    });

    if (error) throw error;
    if (data?.user) state.user = data.user;

    applyAccountSettings(settings);

    setText(
      "settingsMessage",
      `Account settings saved! ${settings.words} words / ${settings.seconds} seconds.`
    );

    return true;

  } catch (error) {
    console.error("Account settings save error:",error);
    setText("settingsMessage",`Settings could not be saved: ${error.message || "Unknown error"}`);
    return false;
  }
}

on("wordCountSetting","change",() => {
  $("customWordsRow")?.classList.toggle("hidden",$("wordCountSetting").value !== "custom");
});

on("timeSetting","change",() => {
  $("customTimeRow")?.classList.toggle("hidden",$("timeSetting").value !== "custom");
});

on("modeSetting","change",updateModeOptionVisibility);

on("saveSettingsBtn","click",async () => {
  const settings = getCurrentSettings();

  if (settings.mode === "mixed" && settings.mixedCharacterTypes.length === 0) {
    setText("settingsMessage","Please select at least one Hacker Character option.");
    return;
  }

  const saved = await saveAccountSettings();
  if (!saved) return;

  if (!state.started) prepareMission();
  updateTopStats();
});


/* ==========================================================
   17A. DAILY GOAL SYSTEM
   ========================================================== */

const DAILY_GOAL_STORAGE_KEY = "sigmaKeyDailyGoalGuest";
const DAILY_GOAL_IDLE_LIMIT = 3000;
const DAILY_GOAL_OPTIONS = [1800,3600,7200,10800];

let dailyGoalState = {
  goalSeconds:1800,
  activeSeconds:0,
  localDate:"",
  timeZone:"",
  accountId:null
};

let dailyGoalLastActivityAt = 0;
let dailyGoalLastTickAt = 0;
let dailyGoalTrackingTimer = null;
let dailyGoalSaveTimer = null;
let dailyGoalLastPersistedAt = 0;
let dailyGoalSaveInProgress = false;
let dailyGoalSaveRequested = false;

function getLocalDateInfo() {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

  const parts = new Intl.DateTimeFormat("en-CA",{
    timeZone,
    year:"numeric",
    month:"2-digit",
    day:"2-digit"
  }).formatToParts(new Date());

  const values = {};

  parts.forEach(part => {
    if (part.type !== "literal") values[part.type] = part.value;
  });

  return {
    localDate:`${values.year}-${values.month}-${values.day}`,
    timeZone
  };
}

function normalizeDailyGoalData(data) {
  const goalSeconds = DAILY_GOAL_OPTIONS.includes(Number(data?.goalSeconds))
    ? Number(data.goalSeconds)
    : 1800;

  const activeSeconds = Math.max(
    0,
    Math.min(goalSeconds,safeNumber(data?.activeSeconds,0))
  );

  const dateInfo = getLocalDateInfo();

  return {
    goalSeconds,
    activeSeconds,
    localDate:String(data?.localDate || dateInfo.localDate),
    timeZone:String(data?.timeZone || dateInfo.timeZone)
  };
}

function getGuestDailyGoal() {
  try {
    const saved = JSON.parse(localStorage.getItem(DAILY_GOAL_STORAGE_KEY) || "null");
    return normalizeDailyGoalData(saved || {});
  } catch (error) {
    console.warn("Guest Daily Goal could not be loaded.",error);
    return normalizeDailyGoalData({});
  }
}

function getDailyGoalStorageData() {
  return {
    goalSeconds:dailyGoalState.goalSeconds,
    activeSeconds:dailyGoalState.activeSeconds,
    localDate:dailyGoalState.localDate,
    timeZone:dailyGoalState.timeZone,
    updatedAt:new Date().toISOString()
  };
}

function saveGuestDailyGoal() {
  try {
    localStorage.setItem(
      DAILY_GOAL_STORAGE_KEY,
      JSON.stringify(getDailyGoalStorageData())
    );
  } catch (error) {
    console.warn("Guest Daily Goal could not be saved.",error);
  }
}

function ensureDailyGoalDate() {
  const current = getLocalDateInfo();

  if (dailyGoalState.localDate !== current.localDate) {
    dailyGoalState.activeSeconds = 0;
    dailyGoalState.localDate = current.localDate;
    dailyGoalState.timeZone = current.timeZone;

    saveGuestDailyGoal();
    renderDailyGoal();
    persistDailyGoal(true);

    return true;
  }

  dailyGoalState.timeZone = current.timeZone;
  return false;
}

function formatDailyGoalTime(seconds) {
  const total = Math.max(0,Math.floor(seconds));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const remainingSeconds = total % 60;

  if (hours > 0) {
    return `${hours}h ${String(minutes).padStart(2,"0")}m`;
  }

  if (minutes > 0) {
    return `${minutes}m ${String(remainingSeconds).padStart(2,"0")}s`;
  }

  return `${remainingSeconds}s`;
}

function prepareDailyGoalUI() {
  if ($("dailyGoalSection")) return;

  const settingsPanel = document.querySelector(".settings-panel");
  if (!settingsPanel) {
    console.warn("SIGMA KEY: Settings panel was not found for Daily Goal.");
    return;
  }

  const style = document.createElement("style");
  style.id = "dailyGoalStyles";

  style.textContent = `
    #dailyGoalSection {
      margin:24px 0;padding:20px;
      border:1px solid rgba(32,255,130,.3);
      border-radius:12px;background:rgba(2,15,8,.72);
      color:#eafff1;
    }
    #dailyGoalSection .daily-goal-heading {
      margin:0 0 7px;color:#20ff82;
      font-size:17px;font-weight:900;letter-spacing:1.5px;
    }
    #dailyGoalSection .daily-goal-description {
      margin:0 0 17px;color:#9db8a6;
      font-size:12px;line-height:1.6;
    }
    #dailyGoalSection .daily-goal-options {
      display:grid;grid-template-columns:repeat(4,minmax(0,1fr));
      gap:8px;margin-bottom:20px;
    }
    #dailyGoalSection .daily-goal-option {
      min-height:42px;padding:9px 5px;
      border:1px solid rgba(32,255,130,.28);
      border-radius:7px;background:#07140d;color:#b7d5c2;
      font-family:inherit;font-size:11px;font-weight:800;
      letter-spacing:.5px;cursor:pointer;transition:.2s;
    }
    #dailyGoalSection .daily-goal-option:hover {
      border-color:#20ff82;color:#20ff82;
    }
    #dailyGoalSection .daily-goal-option.selected {
      border-color:#20ff82;background:rgba(32,255,130,.12);
      color:#20ff82;box-shadow:0 0 12px rgba(32,255,130,.12);
    }
    #dailyGoalSection .daily-goal-progress-top {
      display:flex;justify-content:space-between;gap:10px;
      margin-bottom:9px;font-size:12px;font-weight:800;
    }
    #dailyGoalSection .daily-goal-progress-top span:first-child {
      color:#d7f4e2;
    }
    #dailyGoalSection #dailyGoalPercent {
      color:#20ff82;
    }
    #dailyGoalSection .daily-goal-track {
      height:10px;width:100%;overflow:hidden;
      border-radius:20px;background:#14241a;
      border:1px solid rgba(32,255,130,.15);
    }
    #dailyGoalSection #dailyGoalProgress {
      width:0;height:100%;border-radius:20px;
      background:linear-gradient(90deg,#0c9d4e,#20ff82);
      box-shadow:0 0 12px rgba(32,255,130,.5);
      transition:width .25s ease;
    }
    #dailyGoalSection .daily-goal-times {
      display:flex;justify-content:space-between;gap:12px;
      margin-top:13px;font-size:12px;color:#9db8a6;
    }
    #dailyGoalSection .daily-goal-times strong {
      color:#eafff1;font-size:13px;
    }
    #dailyGoalSection #dailyGoalStatus {
      margin:15px 0 0;color:#20ff82;
      font-size:11px;font-weight:900;letter-spacing:1px;
      line-height:1.6;
    }
    @media(max-width:520px) {
      #dailyGoalSection{padding:15px;}
      #dailyGoalSection .daily-goal-options{grid-template-columns:repeat(2,minmax(0,1fr));}
      #dailyGoalSection .daily-goal-times{font-size:11px;}
    }
  `;

  document.head.appendChild(style);

  const section = document.createElement("section");
  section.id = "dailyGoalSection";

  section.innerHTML = `
    <h3 class="daily-goal-heading">SET DAILY GOAL</h3>
    <p class="daily-goal-description">
      Choose your daily typing target. Only active typing time counts.
    </p>

    <div class="daily-goal-options">
      <button type="button" class="daily-goal-option" data-goal-seconds="1800">30 MINUTES</button>
      <button type="button" class="daily-goal-option" data-goal-seconds="3600">1 HOUR</button>
      <button type="button" class="daily-goal-option" data-goal-seconds="7200">2 HOURS</button>
      <button type="button" class="daily-goal-option" data-goal-seconds="10800">3 HOURS</button>
    </div>

    <div class="daily-goal-progress-top">
      <span>DAILY PROGRESS</span>
      <span id="dailyGoalPercent">0%</span>
    </div>

    <div class="daily-goal-track">
      <div id="dailyGoalProgress"></div>
    </div>

    <div class="daily-goal-times">
      <span>COMPLETED<br><strong id="dailyGoalElapsed">0s</strong></span>
      <span style="text-align:right">REMAINING<br><strong id="dailyGoalRemaining">30m</strong></span>
    </div>

    <p id="dailyGoalStatus" aria-live="polite">YOUR DAILY GOAL IS READY.</p>
  `;

  const saveButton = $("saveSettingsBtn");
  const message = $("settingsMessage");

  const insertionPoint = saveButton?.parentElement || message?.parentElement;

  if (insertionPoint && settingsPanel.contains(insertionPoint)) {
    settingsPanel.insertBefore(section,insertionPoint);
  } else {
    settingsPanel.appendChild(section);
  }

  section.querySelectorAll("[data-goal-seconds]").forEach(button => {
    button.addEventListener("click",() => {
      const newGoal = Number(button.dataset.goalSeconds);

      if (!DAILY_GOAL_OPTIONS.includes(newGoal)) return;

      updateDailyGoalActiveTime();

      dailyGoalState.goalSeconds = newGoal;
      dailyGoalState.activeSeconds = Math.min(
        dailyGoalState.activeSeconds,
        newGoal
      );

      renderDailyGoal();
      persistDailyGoal(true);
    });
  });

  renderDailyGoal();
}

function renderDailyGoal() {
  const section = $("dailyGoalSection");
  if (!section) return;

  const goal = dailyGoalState.goalSeconds;
  const completed = Math.min(dailyGoalState.activeSeconds,goal);
  const remaining = Math.max(0,goal - completed);
  const percentage = goal > 0
    ? Math.min(100,Math.floor((completed / goal) * 100))
    : 0;

  section.querySelectorAll("[data-goal-seconds]").forEach(button => {
    const selected = Number(button.dataset.goalSeconds) === goal;
    button.classList.toggle("selected",selected);
    button.setAttribute("aria-pressed",String(selected));
  });

  setText("dailyGoalPercent",`${percentage}%`);
  setText("dailyGoalElapsed",formatDailyGoalTime(completed));
  setText("dailyGoalRemaining",formatDailyGoalTime(remaining));

  const progress = $("dailyGoalProgress");
  if (progress) {
    progress.style.width = `${percentage}%`;
    progress.setAttribute("role","progressbar");
    progress.setAttribute("aria-valuemin","0");
    progress.setAttribute("aria-valuemax","100");
    progress.setAttribute("aria-valuenow",String(percentage));
  }

  if (completed >= goal) {
    setText("dailyGoalStatus","✓ DAILY GOAL COMPLETED — EXCELLENT WORK!");
  } else if (completed > 0) {
    setText("dailyGoalStatus","KEEP GOING — YOUR DAILY PROGRESS IS SAVED.");
  } else {
    setText("dailyGoalStatus","YOUR DAILY GOAL IS READY.");
  }
}

function loadDailyGoal(user) {
  const accountId = user?.id || null;

  dailyGoalLastActivityAt = 0;
  dailyGoalLastTickAt = 0;

  if (user) {
    const accountData = user.user_metadata?.sigma_key_daily_goal || {};

    dailyGoalState = {
      ...normalizeDailyGoalData(accountData),
      accountId
    };
  } else {
    dailyGoalState = {
      ...getGuestDailyGoal(),
      accountId:null
    };
  }

  ensureDailyGoalDate();
  renderDailyGoal();

  // Do not use guest progress as another account's progress.
  if (user) persistDailyGoal(true);
  else saveGuestDailyGoal();

  return Promise.resolve();
}

function persistDailyGoal(force = false) {
  saveGuestDailyGoal();

  if (!supabaseClient || !state.user) return Promise.resolve();

  if (!force) {
    if (dailyGoalSaveTimer !== null) return Promise.resolve();

    dailyGoalSaveTimer = window.setTimeout(() => {
      dailyGoalSaveTimer = null;
      persistDailyGoal(true);
    },5000);

    return Promise.resolve();
  }

  if (dailyGoalSaveTimer !== null) {
    clearTimeout(dailyGoalSaveTimer);
    dailyGoalSaveTimer = null;
  }

  if (dailyGoalSaveInProgress) {
    dailyGoalSaveRequested = true;
    return Promise.resolve();
  }

  const userId = state.user.id;
  const dataToSave = getDailyGoalStorageData();
  const metadata = state.user.user_metadata || {};

  dailyGoalSaveInProgress = true;

  return supabaseClient.auth.updateUser({
    data:{
      ...metadata,
      sigma_key_daily_goal:dataToSave
    }
  }).then(({data,error}) => {
    if (error) throw error;

    if (state.user?.id === userId && data?.user) {
      state.user = data.user;
      dailyGoalLastPersistedAt = Date.now();
    }
  }).catch(error => {
    console.warn("Daily Goal account save failed:",error);
  }).finally(() => {
    dailyGoalSaveInProgress = false;

    if (dailyGoalSaveRequested) {
      dailyGoalSaveRequested = false;

      if (state.user?.id === userId) {
        persistDailyGoal(true);
      }
    }
  });
}

function recordDailyGoalTypingActivity() {
  const now = Date.now();

  if (!state.started || state.finished || !isArenaActive()) return;
  if (document.hidden || !document.hasFocus()) return;

  // First activity after an idle period starts a fresh interval.
  if (
    !dailyGoalLastActivityAt ||
    now - dailyGoalLastActivityAt > DAILY_GOAL_IDLE_LIMIT
  ) {
    dailyGoalLastTickAt = now;
  }

  dailyGoalLastActivityAt = now;
}

function updateDailyGoalActiveTime() {
  ensureDailyGoalDate();

  const now = Date.now();

  const canCount =
    state.started &&
    !state.finished &&
    isArenaActive() &&
    !document.hidden &&
    document.hasFocus() &&
    dailyGoalLastActivityAt > 0 &&
    now - dailyGoalLastActivityAt <= DAILY_GOAL_IDLE_LIMIT;

  if (!canCount) {
    dailyGoalLastTickAt = 0;
    return;
  }

  if (!dailyGoalLastTickAt) {
    dailyGoalLastTickAt = now;
    return;
  }

  const elapsed = Math.max(0,(now - dailyGoalLastTickAt) / 1000);
  dailyGoalLastTickAt = now;

  if (elapsed <= 0) return;

  const previous = dailyGoalState.activeSeconds;

  dailyGoalState.activeSeconds = Math.min(
    dailyGoalState.goalSeconds,
    dailyGoalState.activeSeconds + elapsed
  );

  if (dailyGoalState.activeSeconds !== previous) {
    renderDailyGoal();

    if (Date.now() - dailyGoalLastPersistedAt >= 10000) {
      persistDailyGoal(false);
    }
  }
}

function pauseDailyGoalTracking() {
  updateDailyGoalActiveTime();

  dailyGoalLastActivityAt = 0;
  dailyGoalLastTickAt = 0;

  persistDailyGoal(true);
}

function startDailyGoalTracking() {
  if (dailyGoalTrackingTimer !== null) {
    clearInterval(dailyGoalTrackingTimer);
  }

  dailyGoalTrackingTimer = window.setInterval(
    updateDailyGoalActiveTime,
    250
  );

  document.addEventListener("visibilitychange",() => {
    if (document.hidden) {
      pauseDailyGoalTracking();
    } else {
      dailyGoalLastActivityAt = 0;
      dailyGoalLastTickAt = 0;
      ensureDailyGoalDate();
    }
  });

  window.addEventListener("blur",pauseDailyGoalTracking);

  window.addEventListener("focus",() => {
    dailyGoalLastActivityAt = 0;
    dailyGoalLastTickAt = 0;
    ensureDailyGoalDate();
  });

  window.addEventListener("pagehide",() => {
    updateDailyGoalActiveTime();
    saveGuestDailyGoal();
    persistDailyGoal(true);
  });

  window.addEventListener("beforeunload",() => {
    updateDailyGoalActiveTime();
    saveGuestDailyGoal();
    persistDailyGoal(true);
  });
}


/* ==========================================================
   18. MISSION GENERATION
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

  for (let i = 0; i < length; i++) output += randomItem(SYMBOLS);

  return output;
}

function randomMixedCaseWord() {
  return randomItem(WORDS).split("").map(character =>
    Math.random() < .5 ? character.toLowerCase() : character.toUpperCase()
  ).join("");
}

function randomEnglishWord() {
  return state.englishAlphabet === "mix"
    ? randomMixedCaseWord()
    : randomItem(WORDS).toLowerCase();
}

function randomMixedCharacterToken() {
  const selectedTypes = state.mixedCharacterTypes.length
    ? state.mixedCharacterTypes
    : ["small","big","numbers","symbols"];

  switch (randomItem(selectedTypes)) {
    case "small": return randomItem(WORDS).toLowerCase();
    case "big": return randomItem(WORDS).toUpperCase();
    case "numbers": return randomNumberToken();
    case "symbols": return randomSymbolToken();
    default: return randomItem(WORDS).toLowerCase();
  }
}

function makeToken() {
  if (state.mode === "numbers") return randomNumberToken();
  if (state.mode === "symbols") return randomSymbolToken();
  if (state.mode === "mixed") return randomMixedCharacterToken();
  return randomEnglishWord();
}

function makeTarget() {
  return Array.from({length:state.words},makeToken).join(" ");
}


/* ==========================================================
   19. KEYBOARD INPUT TARGET
   ========================================================== */

function prepareKeyboardInputTarget() {
  const target = $("targetText");
  if (!target) return;

  target.setAttribute("tabindex","0");
  target.setAttribute("aria-label","SIGMA KEY typing area");
  target.setAttribute("spellcheck","false");
  target.setAttribute("autocorrect","off");
  target.setAttribute("autocapitalize","off");

  target.style.setProperty("outline","none","important");
  target.style.setProperty("user-select","none","important");

  const oldInput = $("typingInput");

  if (oldInput) {
    oldInput.value = "";
    oldInput.disabled = true;
    oldInput.setAttribute("autocomplete","off");
    oldInput.setAttribute("spellcheck","false");
    oldInput.setAttribute("autocorrect","off");
    oldInput.setAttribute("autocapitalize","off");
    oldInput.setAttribute("writingsuggestions","false");
  }

  const terminal = $("terminal");

  if (terminal && !terminal.dataset.keyboardFocusReady) {
    terminal.dataset.keyboardFocusReady = "true";

    terminal.addEventListener("click",event => {
      if (state.finished) return;
      if (event.target.closest("button,input,select,textarea,a,form")) return;
      focusTypingTarget();
    });
  }

  if (!target.dataset.keyboardFocusReady) {
    target.dataset.keyboardFocusReady = "true";
    target.addEventListener("click",() => {
      if (!state.finished) focusTypingTarget();
    });
  }
}

function focusTypingTarget() {
  const target = $("targetText");
  if (target) target.focus({preventScroll:true});
}


/* ==========================================================
   20. PREVIOUS MISSION STATISTICS
   ========================================================== */

function updateLastMissionStats() {
  const last = state.results[0];

  if (!last) {
    setText("lastWpm","—");
    setText("lastAccuracy","—");
    setText("lastMistakes","—");
    setText("lastScore","—");
    return;
  }

  setText("lastWpm",`${safeNumber(last.wpm)} WPM`);
  setText("lastAccuracy",`${safeNumber(last.accuracy)}%`);
  setText("lastMistakes",String(safeNumber(last.mistakes)));
  setText("lastScore",String(safeNumber(last.score)));
}


/* ==========================================================
   21. PREPARE MISSION
   ========================================================== */

function prepareMission() {
  stopTimer();

  // Pause the Daily Goal clock without resetting its accumulated progress.
  dailyGoalLastActivityAt = 0;
  dailyGoalLastTickAt = 0;

  state.words = selectedWordCount();
  state.seconds = selectedTime();
  state.mode = $("modeSetting")?.value || state.mode || "words";
  state.caseMode = $("caseSetting")?.value || state.caseMode || "strict";
  state.englishAlphabet = selectedEnglishAlphabet();

  const selectedTypes = selectedMixedCharacterTypes();

  state.mixedCharacterTypes = selectedTypes.length
    ? selectedTypes
    : ["small","big","numbers","symbols"];

  state.target = makeTarget();
  state.typed = "";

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
    input.blur();
  }

  prepareKeyboardInputTarget();
  prepareCapsLockWarning();
  setKeyboardTypingImage(false);

  setText("inputStatus","READY");
  setText("missionHint","Type any character to begin.");

  setHTML("timeLeft",`${state.seconds}<span>s</span>`);
  setHTML("wpm",'0 <span>WPM</span>');
  setHTML("accuracy",'100<span>%</span>');
  setHTML("mistakes",'0 <span>ERRORS</span>');
  setText("score","0");

  updateLastMissionStats();

  setText("charCount","0");
  setText("wordCount",`0 / ${state.words}`);

  $("resultOverlay")?.classList.add("hidden");
  $("resultOverlay")?.classList.remove("failed");

  renderTarget("");
  updateKeyboardGuide();
}


/* ==========================================================
   22. TARGET TEXT RENDERING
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
    } else if (i === typedText.length && state.started && !state.finished) {
      span.className = "next-char";
    }

    fragment.appendChild(span);
  }

  targetElement.replaceChildren(fragment);
  updateKeyboardGuide();
}


/* ==========================================================
   23. START MISSION — AUTOMATIC
   ========================================================== */

function startMission() {
  if (state.started || state.finished) return;
  if (!state.target) prepareMission();

  state.started = true;
  setKeyboardTypingImage(true);
  state.startTime = Date.now();

  prepareKeyboardInputTarget();
  focusTypingTarget();

  setText("inputStatus","ACTIVE");
  setText("missionHint","MISSION ACTIVE // Type the target exactly.");

  state.timerId = window.setInterval(updateTimer,100);

  renderTarget(state.typed);
  updateLearningScene();
}


/* ==========================================================
   24. TIMER AND STAT HELPERS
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
  return Math.max(.001,(end - state.startTime) / 1000);
}

function getTyped() {
  return state.typed;
}

function compareChars(a,b) {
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

  for (let i = 0; i < Math.min(typed.length,state.target.length); i++) {
    if (compareChars(typed[i],state.target[i])) correct++;
  }

  return correct;
}

function getWpm() {
  const correct = countCorrectChars(getTyped());
  return Math.round((correct / 5) / (elapsedSeconds() / 60)) || 0;
}

function getAccuracy() {
  if (state.totalKeys === 0) return 100;

  return Math.max(
    0,
    Math.round(((state.totalKeys - state.mistakes) / state.totalKeys) * 100)
  );
}

function getScore(wpm,accuracy,won) {
  const base = Math.round(wpm * accuracy);
  return won ? Math.max(0,base) : Math.max(0,Math.round(base * .25));
}


/* ==========================================================
   25. TIMER UPDATE
   ========================================================== */

function updateTimer() {
  if (!state.started || state.finished) return;

  const elapsed = (Date.now() - state.startTime) / 1000;
  const remaining = Math.max(0,state.seconds - elapsed);

  setHTML("timeLeft",`${Math.ceil(remaining)}<span>s</span>`);

  updateLiveStats();

  if (remaining <= 0) {
    const success = isTargetComplete(getTyped());
    finishMission(success,success ? "MISSION COMPLETE" : "TIME EXPIRED");
  }
}


/* ==========================================================
   26. LIVE STATISTICS
   ========================================================== */

function updateLiveStats() {
  const typed = getTyped();
  const wpm = getWpm();
  const accuracy = getAccuracy();

  const completedWords = typed.trim()
    ? typed.trim().split(/\s+/).length
    : 0;

  setHTML("wpm",`${wpm} <span>WPM</span>`);
  setHTML("accuracy",`${accuracy}<span>%</span>`);
  setHTML("mistakes",`${state.mistakes} <span>ERRORS</span>`);

  const liveScore = Math.max(0,Math.round(wpm * accuracy));
  setText("score",String(liveScore));

  setText("charCount",String(typed.length));
  setText("wordCount",`${Math.min(completedWords,state.words)} / ${state.words}`);
}


/* ==========================================================
   27. KEYBOARD-ONLY TYPING ENGINE
   ========================================================== */

function isInteractiveElement(element) {
  if (!element || !element.closest) return false;

  return Boolean(
    element.closest("input,textarea,select,button,a,form,[contenteditable='true']")
  );
}

function isArenaActive() {
  const arena = $("page-arena");
  return Boolean(arena && arena.classList.contains("active"));
}

function handleGameKeydown(event) {
  if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;

  if (event.key === "Escape") {
    if (!isArenaActive()) return;
    if (!$("authModal")?.classList.contains("hidden")) return;

    event.preventDefault();
    prepareMission();
    focusTypingTarget();
    return;
  }

  if (!isArenaActive() || state.finished) return;
  if (isInteractiveElement(event.target)) return;

  const target = $("targetText");
  if (!target) return;

  if (!state.started) {
    if (event.key.length !== 1 && event.key !== "Backspace") return;
    if (event.key === "Backspace") return;

    event.preventDefault();
    startMission();
  } else {
    if (document.activeElement !== target) return;
  }

  if (event.key === "Backspace") {
    event.preventDefault();

    if (state.typed.length === 0) return;

    // Backspace counts as typing activity only when it removes a character.
    recordDailyGoalTypingActivity();

    state.typed = state.typed.slice(0,-1);
    state.lastTyped = state.typed;

    const newLength = state.typed.length;

    for (const position of state.errorPositions) {
      if (position >= newLength) state.errorPositions.delete(position);
    }

    for (const position of state.pendingErrorPositions) {
      if (position >= newLength) state.pendingErrorPositions.delete(position);
    }

    renderTarget(state.typed);
    updateLiveStats();
    return;
  }

  if (event.key === "Tab") {
    event.preventDefault();
    return;
  }

  if (event.key.length !== 1) return;

  event.preventDefault();

  const position = state.typed.length;
  const expectedChar = state.target[position];
  const enteredChar = event.key;

  if (expectedChar === undefined) return;

  // Every printable typing key counts, including incorrect attempts.
  recordDailyGoalTypingActivity();

  state.totalKeys++;

  if (!compareChars(enteredChar,expectedChar)) {
    state.mistakes++;
    state.pendingErrorPositions.add(position);

    updateLiveStats();
    renderTarget(state.typed);
    return;
  }

  if (state.pendingErrorPositions.has(position)) {
    state.errorPositions.add(position);
    state.pendingErrorPositions.delete(position);
  }

  state.typed += enteredChar;
  state.lastTyped = state.typed;

  renderTarget(state.typed);
  updateLiveStats();

  if (isTargetComplete(state.typed)) {
    finishMission(true,"MISSION COMPLETE");
  }
}

document.addEventListener("keydown",handleGameKeydown,true);


/* ==========================================================
   28. FINISH MISSION
   ========================================================== */

function finishMission(success,message) {
  if (state.finished) return;

  // Capture active typing time before stopping the mission.
  updateDailyGoalActiveTime();
  dailyGoalLastActivityAt = 0;
  dailyGoalLastTickAt = 0;
  persistDailyGoal(true);

  state.finished = true;
  state.endTime = Date.now();
  state.started = false;

  stopTimer();

  const typed = getTyped();
  const wpm = getWpm();
  const accuracy = getAccuracy();
  const score = getScore(wpm,accuracy,success);

  const elapsed = Math.min(state.seconds,Math.round(elapsedSeconds()));

  const previousLocalBest = bestLocal("score");

  const input = $("typingInput");

  if (input) {
    input.disabled = true;
    input.value = "";
    input.blur();
  }

  $("targetText")?.blur();

  setText("inputStatus","MISSION COMPLETE");

  const overlay = $("resultOverlay");
  overlay?.classList.remove("hidden");
  overlay?.classList.toggle("failed",!success);

  setText("resultWord",success ? "SUCCESS" : "FAILED");
  setText("resultMessage",message);

  setText("finalWpm",`${wpm} WPM`);
  setText("finalScore",String(score));
  setText("finalMistakes",String(state.mistakes));

  setText("score",String(score));

  updateKeyboardGuide();

  const record = {
    id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,
    date:new Date().toISOString(),
    result:success ? "SUCCESS" : "FAILED",
    words:state.words,
    wpm,
    accuracy,
    mistakes:state.mistakes,
    score,
    seconds:elapsed,
    mode:state.mode,
    typedLength:typed.length,
    targetLength:state.target.length
  };

  state.results.unshift(record);
  state.results = state.results.slice(0,100);

  writeLocalResults();

  updateLastMissionStats();
  renderHistory();
  updateTopStats();

  setText("recordsStatus","Mission record is being submitted...");

  publishScore(record,previousLocalBest).catch(error => {
    console.error("Score publishing error:",error);
    setText("recordsStatus",`Record not saved: ${error.message || "Unknown error"}`);
  });
}


/* ==========================================================
   29. RESULT RETRY
   ========================================================== */

on("overlayRetry","click",() => {
  prepareMission();
  focusTypingTarget();
});


/* ==========================================================
   30. LOCAL HISTORY
   ========================================================== */

function readLocalResults() {
  try {
    const saved = JSON.parse(localStorage.getItem("sigmaKeyResults") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function writeLocalResults() {
  try {
    localStorage.setItem("sigmaKeyResults",JSON.stringify(state.results));
  } catch (error) {
    console.warn("Local history could not be saved.",error);
  }
}

function bestLocal(field) {
  return state.results.reduce(
    (best,row) => Math.max(best,safeNumber(row[field])),
    0
  );
}

function updateTopStats() {
  setHTML("bestWpm",`${bestLocal("wpm")} <i>WPM</i>`);
  setText("bestScore",String(bestLocal("score")));
  setHTML("recordBestWpm",`${bestLocal("wpm")} <span>WPM</span>`);
  setText("recordBestScore",String(bestLocal("score")));
}


/* ==========================================================
   31. RENDER LOCAL HISTORY
   ========================================================== */

function renderHistory() {
  const tbody = $("historyBody");
  if (!tbody) return;

  tbody.replaceChildren();

  if (!state.results.length) {
    const tr = document.createElement("tr");
    tr.innerHTML = '<td colspan="7" class="muted">No records yet.</td>';
    tbody.appendChild(tr);

    setHTML(
      "latestReport",
      '<p class="muted">No mission completed yet. Complete a mission to see your report.</p>'
    );

    return;
  }

  const latest = state.results[0];

  setHTML("latestReport",`
    <p class="eyebrow">// LATEST MISSION REPORT</p>
    <h2>MISSION REPORT</h2>
    <div class="metrics">
      <div class="metric"><small>SPEED</small><strong>${safeNumber(latest.wpm)}<span> WPM</span></strong></div>
      <div class="metric"><small>SCORE</small><strong>${safeNumber(latest.score)}</strong></div>
      <div class="metric"><small>ACCURACY</small><strong>${safeNumber(latest.accuracy)}<span>%</span></strong></div>
      <div class="metric"><small>MISTAKES</small><strong>${safeNumber(latest.mistakes)}</strong></div>
    </div>
    <p class="muted small">
      Words configured: ${safeNumber(latest.words)}
      · Time used: ${safeNumber(latest.seconds)}s
      · Mode: ${escapeHTML(latest.mode || "words")}
    </p>
  `);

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
   32. LEARNING SCENE SUPPORT
   ========================================================== */

function updateLearningScene() {
  const stage = $("learningVisualStage");
  const placeholder = $("learningVisualPlaceholder");

  if (placeholder) placeholder.classList.add("hidden");
  if (stage) stage.classList.remove("hidden");

  const instruction = $("learningInstructionText");

  if (instruction && !instruction.textContent.trim()) {
    instruction.textContent =
      "Follow the highlighted key on the keyboard image and use the assigned finger.";
  }

  const activeKey = document.querySelector(
    ".lesson-card.active,.lesson-card.selected,[data-lesson].active"
  );

  if (activeKey) {
    const lessonName = activeKey.dataset.lesson || activeKey.textContent.trim();
    setText("learningVisualStatus",`TRAINING MODE // ${lessonName.toUpperCase()}`);
  }
}

document.querySelectorAll("[data-lesson]").forEach(button => {
  button.addEventListener("click",() => {
    document.querySelectorAll("[data-lesson]").forEach(item => {
      item.classList.remove("active","selected");
    });

    button.classList.add("active");
    updateLearningScene();

    const lesson = button.dataset.lesson;

    if (lesson) {
      setText(
        "learningInstructionText",
        `Practice the ${lesson} lesson. Follow the highlighted key on the keyboard image and use the assigned finger.`
      );
    }
  });
});


/* ==========================================================
   33. AUTHENTICATION MODAL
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

  $("nameLabel")?.classList.toggle("hidden",state.authMode !== "signup" || signedIn);
  $("playerName")?.classList.toggle("hidden",state.authMode !== "signup" || signedIn);
  $("authForm")?.classList.toggle("hidden",signedIn);
  $("authModeBtn")?.classList.toggle("hidden",signedIn);
  $("signOutBtn")?.classList.toggle("hidden",!signedIn);
  $("googleSignInBtn")?.classList.toggle("hidden",signedIn);

  setHTML(
    "authTitle",
    signedIn
      ? `PLAYER <span class="green">SIGNED IN</span>`
      : state.authMode === "signup"
        ? `CREATE <span class="green">ACCOUNT</span>`
        : `SIGN <span class="green">IN</span>`
  );

  setText("authSubmitBtn",state.authMode === "signup" ? "CREATE ACCOUNT" : "SIGN IN");

  let modalAvatar = $("modalProfileAvatar");

  if (signedIn) {
    if (!modalAvatar) {
      modalAvatar = document.createElement("div");
      modalAvatar.id = "modalProfileAvatar";
      modalAvatar.style.cssText = "display:flex;justify-content:center;margin:18px 0;";
      $("authTitle")?.insertAdjacentElement("afterend",modalAvatar);
    }

    modalAvatar.replaceChildren(createAvatar(state.profileName,state.avatarUrl,64));
  } else if (modalAvatar) {
    modalAvatar.remove();
  }

  setText(
    "authMessage",
    signedIn
      ? `Signed in as ${state.profileName || state.user.email}.`
      : (supabaseClient ? "" : "Add your Supabase URL and public key in script.js first.")
  );
}

on("signInBtn","click",openAuthModal);
on("closeAuthBtn","click",closeAuthModal);

on("authModal","click",event => {
  if (event.target === $("authModal")) closeAuthModal();
});

on("authModeBtn","click",() => {
  state.authMode = state.authMode === "signin" ? "signup" : "signin";
  setText("authMessage","");
  updateAuthModal();
});


/* ==========================================================
   34. GOOGLE SIGN IN
   ========================================================== */

on("googleSignInBtn","click",async () => {
  if (!supabaseClient) {
    setText("authMessage","Supabase is not configured. Please check the project URL and public key.");
    return;
  }

  const googleButton = $("googleSignInBtn");

  if (googleButton) {
    googleButton.disabled = true;
    googleButton.textContent = "CONNECTING TO GOOGLE...";
  }

  setText("authMessage","Redirecting to Google sign-in...");

  try {
    const redirectTo = new URL(
      window.location.pathname,
      window.location.origin
    ).toString();

    const {error} = await supabaseClient.auth.signInWithOAuth({
      provider:"google",
      options:{
        redirectTo,
        queryParams:{prompt:"select_account"}
      }
    });

    if (error) throw error;

  } catch (error) {
    console.error("Google sign-in error:",error);

    setText("authMessage",error.message || "Google sign-in could not be started.");

    if (googleButton) {
      googleButton.disabled = false;
      googleButton.textContent = "Sign in with Google";
    }
  }
});


/* ==========================================================
   35. EMAIL AUTHENTICATION
   ========================================================== */

on("authForm","submit",async event => {
  event.preventDefault();

  if (!supabaseClient) {
    setText("authMessage","Supabase is not configured yet. Add your project URL and public key.");
    return;
  }

  const email = $("authEmail")?.value.trim() || "";
  const password = $("authPassword")?.value || "";
  const displayName = $("playerName")?.value.trim() || email.split("@")[0];

  const submitButton = $("authSubmitBtn");
  if (submitButton) submitButton.disabled = true;

  setText("authMessage","Please wait...");

  try {
    if (state.authMode === "signup") {
      const {data,error} = await supabaseClient.auth.signUp({
        email,
        password,
        options:{data:{display_name:displayName}}
      });

      if (error) throw error;

      if (data.user && data.session) {
        state.user = data.user;
        state.avatarUrl = getUserAvatar(data.user);

        await saveProfile(displayName);
        state.profileName = displayName;

        await loadAccountSettings(data.user);
        await loadDailyGoal(data.user);

        setText("authMessage","Account created and signed in.");
      } else {
        setText("authMessage","Account request sent. Check your email to confirm, then sign in.");
        return;
      }

    } else {
      const {data,error} = await supabaseClient.auth.signInWithPassword({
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
      await loadAccountSettings(data.user);
      await loadDailyGoal(data.user);

      setText("authMessage","Signed in successfully.");
    }

    updateAuthButton();
    updateAuthModal();
    await loadLeaderboard();

  } catch (error) {
    setText("authMessage",error.message || "Authentication failed.");
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});


/* ==========================================================
   36. SAVE PLAYER PROFILE
   ========================================================== */

async function saveProfile(displayName) {
  if (!supabaseClient || !state.user) return;

  const safeName = String(displayName || "Player").trim().slice(0,24) || "Player";
  const avatarUrl = getUserAvatar(state.user) || state.avatarUrl || null;

  const {error} = await supabaseClient
    .from("sigma_profiles")
    .upsert({
      user_id:state.user.id,
      display_name:safeName,
      avatar_url:avatarUrl,
      updated_at:new Date().toISOString()
    },{
      onConflict:"user_id"
    });

  if (error) throw error;

  state.profileName = safeName;
  state.avatarUrl = avatarUrl || "";
}


/* ==========================================================
   37. SIGN OUT
   ========================================================== */

on("signOutBtn","click",async () => {
  if (supabaseClient) {
    const {error} = await supabaseClient.auth.signOut();

    if (error) {
      setText("authMessage",error.message);
      return;
    }
  }

  pauseDailyGoalTracking();

  state.user = null;
  state.profileName = "";
  state.avatarUrl = "";

  await loadDailyGoal(null);

  updateAuthButton();
  updateAuthModal();
  await loadLeaderboard();
});


/* ==========================================================
   38. AUTH BUTTON DISPLAY
   ========================================================== */

function updateAuthButton() {
  const button = $("signInBtn");
  if (!button) return;

  button.replaceChildren();

  if (state.user) {
    const name = state.profileName || state.user.email?.split("@")[0] || "Player";

    button.appendChild(createAvatar(name,state.avatarUrl,25));

    const label = document.createElement("span");
    label.textContent = `ACCOUNT: ${name.slice(0,12)}`;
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
   39. GET CURRENT SUPABASE USER
   ========================================================== */

async function getCurrentUser() {
  if (!supabaseClient) throw new Error("Supabase client is not initialized.");

  const {data,error} = await supabaseClient.auth.getSession();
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

    state.avatarUrl = getUserAvatar(user) || state.avatarUrl || "";
    updateAuthButton();
  }

  return user;
}


/* ==========================================================
   40. INITIALIZE AUTHENTICATION
   ========================================================== */

async function initAuth() {
  if (!supabaseClient) {
    setText(
      "recordsStatus",
      "Shared leaderboard is not configured. Check your Supabase URL and public key."
    );
    return;
  }

  let profileSyncUserId = null;
  let initializationComplete = false;

  function applyUserSession(user) {
    if (!user) return;

    state.user = user;

    state.profileName =
      user.user_metadata?.display_name ||
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email?.split("@")[0] ||
      "Player";

    state.avatarUrl = getUserAvatar(user) || "";

    updateAuthButton();
    updateAuthModal();
  }

  function clearUserSession() {
    state.user = null;
    state.profileName = "";
    state.avatarUrl = "";

    updateAuthButton();
    updateAuthModal();
  }

  async function syncUserProfile(user) {
    if (!user || !supabaseClient) return;
    if (profileSyncUserId === user.id) return;

    profileSyncUserId = user.id;

    try {
      const {data:profile,error:profileError} = await supabaseClient
        .from("sigma_profiles")
        .select("display_name,avatar_url")
        .eq("user_id",user.id)
        .maybeSingle();

      if (profileError) throw profileError;
      if (state.user?.id !== user.id) return;

      if (profile?.display_name) state.profileName = profile.display_name;

      state.avatarUrl = profile?.avatar_url || getUserAvatar(user) || "";

      if (!profile || !profile.display_name || !profile.avatar_url) {
        await saveProfile(state.profileName);
      }

      updateAuthButton();
      updateAuthModal();

    } catch (error) {
      console.error("Profile sync error:",error);
    } finally {
      if (profileSyncUserId === user.id) profileSyncUserId = null;
    }
  }

  supabaseClient.auth.onAuthStateChange((event,session) => {
    const user = session?.user || null;

    if (user) {
      applyUserSession(user);

      if (
        event === "SIGNED_IN" ||
        event === "USER_UPDATED" ||
        event === "TOKEN_REFRESHED" ||
        event === "INITIAL_SESSION"
      ) {
        window.setTimeout(async () => {
          if (state.user?.id !== user.id) return;

          await loadAccountSettings(user);
          await loadDailyGoal(user);
          await syncUserProfile(user);
        },0);
      }

      window.setTimeout(() => {
        if (state.user?.id === user.id) loadLeaderboard();
      },0);

      return;
    }

    if (event === "SIGNED_OUT") {
      pauseDailyGoalTracking();
      clearUserSession();
      profileSyncUserId = null;

      window.setTimeout(async () => {
        await loadDailyGoal(null);
        loadLeaderboard();
      },0);
    }
  });

  try {
    const {data,error} = await supabaseClient.auth.getSession();
    if (error) throw error;

    const session = data?.session || null;

    if (session?.user) {
      applyUserSession(session.user);

      await syncUserProfile(session.user);
      await loadAccountSettings(session.user);
      await loadDailyGoal(session.user);
    } else {
      console.info("SIGMA KEY: No active login session was found.");
      await loadDailyGoal(null);
    }

    initializationComplete = true;

    updateAuthButton();
    updateAuthModal();

    await loadLeaderboard();

  } catch (error) {
    console.error("Authentication initialization error:",error);

    setText(
      "recordsStatus",
      `Authentication error: ${error.message || "Unknown error"}`
    );

    if (state.user) {
      updateAuthButton();
      updateAuthModal();
    }
  }

  return initializationComplete;
}


/* ==========================================================
   41. SCORE PUBLISHING — ONE BEST SCORE PER USER
   + RANK #1 PRIORITY OVER PERSONAL BEST
   ========================================================== */

async function publishScore(record,previousLocalBest = 0) {
  if (!supabaseClient) {
    if (Number(record.score) > Number(previousLocalBest)) showPersonalBestToast();
    throw new Error("Supabase client is not initialized.");
  }

  const user = await getCurrentUser();

  if (!user) {
    if (Number(record.score) > Number(previousLocalBest)) showPersonalBestToast();

    setText(
      "recordsStatus",
      "Record saved locally, but you are not signed in. Please sign in."
    );

    throw new Error("No active Supabase login session. Please sign in again.");
  }

  const displayName =
    state.profileName ||
    user.user_metadata?.display_name ||
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email?.split("@")[0] ||
    "Player";

  const avatarUrl = getUserAvatar(user) || state.avatarUrl || null;

  const {error:profileError} = await supabaseClient
    .from("sigma_profiles")
    .upsert({
      user_id:user.id,
      display_name:displayName,
      avatar_url:avatarUrl,
      updated_at:new Date().toISOString()
    },{
      onConflict:"user_id"
    });

  if (profileError) throw new Error(`Profile save failed: ${profileError.message}`);

  state.avatarUrl = avatarUrl || "";
  state.profileName = displayName;

  const scorePayload = {
    user_id:user.id,
    result:record.result,
    wpm:Number(record.wpm) || 0,
    score:Number(record.score) || 0,
    accuracy:Number(record.accuracy) || 0,
    mistakes:Number(record.mistakes) || 0,
    words:Number(record.words) || 0,
    created_at:record.date || new Date().toISOString()
  };

  const {data:existingRecord,error:fetchError} = await supabaseClient
    .from("sigma_scores")
    .select("id,score,wpm")
    .eq("user_id",user.id)
    .maybeSingle();

  if (fetchError) {
    throw new Error(`Existing score lookup failed: ${fetchError.message}`);
  }

  let savedRecord = existingRecord;
  let achievedNewPersonalBest = false;

  if (!existingRecord) {
    const {data,error} = await supabaseClient
      .from("sigma_scores")
      .insert(scorePayload)
      .select()
      .single();

    if (error) throw new Error(`Score insert failed: ${error.message}`);

    savedRecord = data;
    achievedNewPersonalBest = scorePayload.score > 0;

    setText("recordsStatus","Your first leaderboard record has been saved!");

  } else {
    const oldScore = Number(existingRecord.score) || 0;
    const newScore = Number(scorePayload.score) || 0;

    if (newScore > oldScore) {
      const {data,error} = await supabaseClient
        .from("sigma_scores")
        .update(scorePayload)
        .eq("id",existingRecord.id)
        .select()
        .single();

      if (error) throw new Error(`Best score update failed: ${error.message}`);

      savedRecord = data;
      achievedNewPersonalBest = true;

      setText("recordsStatus",`New personal best! Your score improved from ${oldScore} to ${newScore}.`);

    } else {
      setText("recordsStatus",`Your score was ${newScore}. Your personal best remains ${oldScore}.`);
    }
  }

  const leaderboardStatus = await loadLeaderboard();
  const isCurrentlyRankOne = Boolean(leaderboardStatus?.isRankOne);

  if (isCurrentlyRankOne) {
    if (leaderboardStatus.achievedRankOne) showGlobalRankOneToast();
  } else if (achievedNewPersonalBest) {
    showPersonalBestToast();
  }

  return savedRecord;
}


/* ==========================================================
   42. SHARED TOP 100 RECORDS
   ========================================================== */

async function loadLeaderboard() {
  if (!supabaseClient) {
    setText(
      "recordsStatus",
      "Supabase setup required. Local results are available in the Results tab."
    );

    return {isRankOne:false,achievedRankOne:false};
  }

  setText("recordsStatus","Loading Top 100 players...");

  const tbody = $("recordsBody");

  if (tbody) {
    tbody.innerHTML = '<tr><td colspan="5" class="muted">Loading records...</td></tr>';
  }

  try {
    const {data:ranked,error:scoreError} = await supabaseClient
      .from("sigma_scores")
      .select("user_id,result,wpm,score,accuracy,mistakes,words,created_at")
      .order("score",{ascending:false})
      .order("wpm",{ascending:false})
      .order("created_at",{ascending:true})
      .limit(100);

    if (scoreError) throw scoreError;

    const rankStatus = updateGlobalRankOneStatus(ranked || []);

    setText("recordCount",String(ranked?.length || 0));

    if (tbody) tbody.replaceChildren();

    if (!ranked || ranked.length === 0) {
      if (tbody) {
        tbody.innerHTML = '<tr><td colspan="5" class="muted">No shared records yet.</td></tr>';
      }

      setText("recordsStatus","No shared records yet. Complete a mission while signed in.");
      return rankStatus;
    }

    const userIds = [...new Set(ranked.map(row => row.user_id).filter(Boolean))];
    let profiles = [];

    if (userIds.length) {
      const {data,error:profileError} = await supabaseClient
        .from("sigma_profiles")
        .select("user_id,display_name,avatar_url")
        .in("user_id",userIds);

      if (profileError) throw profileError;
      profiles = data || [];
    }

    const profileMap = new Map(
      profiles.map(profile => [
        profile.user_id,
        {
          name:profile.display_name || "Player",
          avatar:profile.avatar_url || ""
        }
      ])
    );

    ranked.forEach((row,index) => {
      if (!tbody) return;

      const tr = document.createElement("tr");

      const profile = profileMap.get(row.user_id) || {
        name:"Player",
        avatar:""
      };

      const rankCell = document.createElement("td");
      rankCell.textContent = String(index + 1);

      const playerCell = document.createElement("td");
      const playerLayout = document.createElement("div");

      playerLayout.style.cssText = "display:flex;align-items:center;gap:10px;min-width:130px;";

      playerLayout.appendChild(createAvatar(profile.name,profile.avatar,30));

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

      tr.append(rankCell,playerCell,wpmCell,scoreCell,accuracyCell);
      tbody.appendChild(tr);
    });

    setText(
      "recordsStatus",
      `Showing the Top ${ranked.length} players by personal best score.`
    );

    return rankStatus;

  } catch (error) {
    console.error("Leaderboard error:",error);

    setText(
      "recordsStatus",
      `Could not load records: ${error.message || "Check Supabase setup and policies."}`
    );

    if (tbody) {
      tbody.innerHTML = '<tr><td colspan="5" class="muted">Records could not be loaded.</td></tr>';
    }

    return {isRankOne:false,achievedRankOne:false};
  }
}

on("refreshRecordsBtn","click",loadLeaderboard);


/* ==========================================================
   43. APPLICATION INITIALIZATION
   ========================================================== */

function initialize() {
  state.results = readLocalResults();

  state.words = selectedWordCount();
  state.seconds = selectedTime();

  state.mode = $("modeSetting")?.value || "words";
  state.caseMode = $("caseSetting")?.value || "strict";
  state.englishAlphabet = selectedEnglishAlphabet();

  const selectedTypes = selectedMixedCharacterTypes();

  state.mixedCharacterTypes = selectedTypes.length
    ? selectedTypes
    : ["small","big","numbers","symbols"];

  updateModeOptionVisibility();

  $("customWordsRow")?.classList.toggle(
    "hidden",
    $("wordCountSetting")?.value !== "custom"
  );

  $("customTimeRow")?.classList.toggle(
    "hidden",
    $("timeSetting")?.value !== "custom"
  );

  preparePersonalBestToast();
  prepareGlobalRankOneToast();

  prepareImageGuide();
  prepareKeyboardInputTarget();
  prepareCapsLockWarning();

  // Daily Goal UI and guest progress.
  prepareDailyGoalUI();
  loadDailyGoal(null);
  startDailyGoalTracking();

  updateCapsLockWarning(false);

  prepareMission();

  updateLastMissionStats();
  renderHistory();
  updateTopStats();

  updateAuthButton();
  updateLearningScene();

  initAuth();
}


/* ==========================================================
   44. START APPLICATION
   ========================================================== */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded",initialize,{once:true});
} else {
  initialize();
}


/* ==========================================================
   SIGMA KEY — END OF SCRIPT
   ========================================================== */
