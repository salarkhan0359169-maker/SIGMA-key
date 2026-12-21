   /* ==========================================================
   SIGMA KEY — CYBER TYPING ARENA
   COMstate.results.unshift(record);PLETE UPDATED script.js

   + Automatic mission start
   + Direct keyboard input engine
   + Wrong character blocking and correction
   + Existing image-based keyboard guide
   + Hands image on mission ready
   + No-hands image while typing
   + Hands image restored on mission reset
   + Live mission statistics
   + Persistent local mission history
   + Supabase authentication and leaderboard
   + Google OAuth session initialization
   + English Small / Mix Alphabet settings
   + Mixed/Hacker selectable character categories
   + BLACK 3PX KEY MARKER BORDER
   + ACCOUNT-BASED SETTINGS SAVE AND RESTORE
   + PERSONAL BEST MESSAGE
   + GLOBAL RANK #1 MESSAGE
   + RANK #1 MESSAGE HAS PRIORITY OVER PERSONAL BEST
   + AUTOMATIC MESSAGE HIDE AFTER 6.5 SECONDS
   + CAPS LOCK WARNING BELOW TYPING TEXT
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
  "accesspoint", "permission", "security", "authentication",
  "encryption", "networking",
  "sophisticated", "inevitable", "ambiguous", "meticulous",
  "accomplish", "acknowledge", "hesitate", "persuade",
  "hypothesis", "phenomenon", "perspective", "implication",
  "negotiate", "collaborate", "prioritize", "demonstrate",
  "extraordinary", "magnificent", "vulnerable", "resilient",
  "architecture", "infrastructure", "comprehensive",
  "consequence", "substantial", "significant", "subsequent",
  "perception", "interpretation", "circumstance", "fundamental",
  "controversial", "inefficient", "innovative", "remarkable",
  "unprecedented", "unavoidable", "exceptional", "complicated",
  "deliberate", "determined", "persistent", "consistent",
  "conventional", "contemporary", "authentic", "articulate",
  "eloquent", "pragmatic", "rational", "analytical",
  "intellectual", "intuitive", "conscious", "subconscious",
  "contemplate", "comprehend", "perceive", "evaluate",
  "elaborate", "illustrate", "emphasize", "clarify",
  "justify", "interpret", "distinguish", "acknowledgment",
  "anticipate", "appreciate", "assess", "assume",
  "convince", "contribute", "establish", "examine",
  "facilitate", "implement", "indicate", "influence",
  "maintain", "obtain", "overcome", "recommend",
  "recognize", "require", "resolve", "reveal",
  "strengthen", "transform", "underestimate", "validate",
  "acquire", "adapt", "admire", "advocate",
  "allocate", "alter", "approach", "articulate",
  "aspire", "attain", "beneficial", "capability",
  "capacity", "coherent", "commitment", "compelling",
  "competent", "complexity", "concentrate", "confident",
  "confront", "contemplate", "contradiction", "convey",
  "credible", "crucial", "curiosity", "dedicate",
  "deficiency", "demonstration", "desirable", "diligent",
  "discrepancy", "disposition", "diversity", "dominant",
  "efficient", "eliminate", "emerge", "encounter",
  "endeavor", "enhance", "enormous", "enthusiasm",
  "equivalent", "essential", "evident", "exaggerate",
  "exceed", "exclusively", "expand", "expertise",
  "explicit", "flexible", "formulate", "frequently",
  "genuine", "gradually", "guarantee", "hierarchy",
  "identical", "immense", "impactful", "inadequate",
  "inclination", "incredible", "independent", "inequality",
  "ineffective", "inference", "initially", "insight",
  "integrity", "intention", "interaction", "intricate",
  "investigate", "legitimate", "magnify", "mandatory",
  "manipulate", "meaningful", "misconception", "moderate",
  "motivation", "noteworthy", "objective", "obligation",
  "observation", "obstacle", "optimistic", "organize",
  "originality", "overwhelming", "paradox", "parameter",
  "participate", "passionate", "patience", "persistent",
  "plausible", "potential", "precise", "predominant",
  "preliminary", "presumably", "principle", "profound",
  "progressive", "proportion", "prospective", "rationality",
  "reassure", "reconsider", "redundant", "refinement",
  "regardless", "relevant", "reluctant", "remarkably",
  "reputation", "requirement", "resourceful", "restriction",
  "revolutionary", "rigorous", "sensible", "sensitivity",
  "simultaneous", "skeptical", "specifically", "spontaneous",
  "strategic", "structure", "sufficient", "superior",
  "supplement", "sustainable", "tendency", "theoretical",
  "thorough", "transparency", "tremendous", "uncertain",
  "underlying", "unfamiliar", "unfortunate", "universal",
  "utilize", "versatile", "vivid", "widespread",
  "abundant", "accessible", "accurate", "adversity",
  "affection", "aggressive", "alternative", "astonishing",
  "attentive", "awareness", "benevolent", "brilliant",
  "challenging", "compassion", "concentration", "confidence",
  "convenient", "courageous", "creative", "decisive",
  "dedication", "dependable", "desperate", "determination",
  "discovery", "distinctive", "dramatic", "educational",
  "effective", "elegant", "emotional", "empirical",
  "encouragement", "engagement", "enlighten", "enormously",
  "enthusiastic", "environment", "eventually", "evolution",
  "excellence", "exhaustive", "fascinating", "fortunate",
  "generosity", "graceful", "grateful", "harmonious",
  "imagination", "impressive", "inspiration", "intelligent",
  "knowledgeable", "leadership", "magnificence", "memorable",
  "mysterious", "necessary", "opportunity", "original",
  "outstanding", "phenomenal", "possibility", "practical",
  "preference", "privilege", "productive", "professional",
  "prosperity", "remarkable", "responsibility", "satisfactory",
  "successful", "thoughtful", "trustworthy", "understanding",
  "valuable", "wonderful"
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
   4. NEW PERSONAL BEST CONGRATULATIONS MESSAGE
   ========================================================== */

let personalBestToastTimer = null;

function preparePersonalBestToast() {
  if ($("personalBestToast")) return;

  const style = document.createElement("style");
  style.id = "personalBestToastStyles";

  style.textContent = `
    #personalBestToast {
      position: fixed;
      top: 24px;
      left: 50%;
      transform: translate(-50%, -20px);
      width: min(560px, calc(100% - 30px));
      max-height: calc(100vh - 40px);
      overflow-y: auto;
      z-index: 999999;
      padding: 26px 24px;
      box-sizing: border-box;
      text-align: center;
      background: linear-gradient(145deg, #07170e, #020a06);
      border: 1px solid rgba(32, 255, 130, 0.8);
      border-radius: 14px;
      box-shadow:
        0 0 12px rgba(32, 255, 130, 0.28),
        0 0 35px rgba(32, 255, 130, 0.16),
        inset 0 0 22px rgba(32, 255, 130, 0.04);
      color: #eafff1;
      font-family: inherit;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition:
        opacity 0.4s ease,
        transform 0.4s ease,
        visibility 0.4s ease;
    }

    #personalBestToast.show {
      opacity: 1;
      visibility: visible;
      transform: translate(-50%, 0);
    }

    #personalBestToast .pb-trophy {
      display: block;
      font-size: 38px;
      margin-bottom: 12px;
      filter: drop-shadow(0 0 10px rgba(32, 255, 130, 0.6));
    }

    #personalBestToast .pb-heading {
      color: #20ff82;
      font-size: clamp(20px, 4vw, 27px);
      font-weight: 900;
      letter-spacing: 1.5px;
      margin: 0 0 15px;
      text-shadow: 0 0 12px rgba(32, 255, 130, 0.35);
    }

    #personalBestToast .pb-congratulations {
      color: #ffffff;
      font-size: clamp(19px, 3.5vw, 24px);
      font-weight: 900;
      margin: 0 0 10px;
      letter-spacing: 1px;
    }

    #personalBestToast .pb-beaten {
      color: #20ff82;
      font-size: clamp(13px, 2.5vw, 17px);
      font-weight: 800;
      line-height: 1.5;
      margin: 0 0 15px;
    }

    #personalBestToast .pb-description {
      color: #c1d7c9;
      font-size: 14px;
      line-height: 1.7;
      margin: 0 auto 20px;
      max-width: 440px;
    }

    #personalBestToast .pb-motto {
      color: #20ff82;
      font-size: 12px;
      font-weight: 900;
      line-height: 1.7;
      letter-spacing: 1px;
      margin: 0 0 15px;
    }

    #personalBestToast .pb-footer {
      color: #8aa995;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 1.5px;
      border-top: 1px solid rgba(32, 255, 130, 0.2);
      padding-top: 13px;
      margin: 0;
    }

    @media (max-width: 480px) {
      #personalBestToast {
        top: 12px;
        padding: 21px 16px;
      }

      #personalBestToast .pb-description {
        font-size: 13px;
      }
    }
  `;

  document.head.appendChild(style);

  const toast = document.createElement("div");
  toast.id = "personalBestToast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");

  toast.innerHTML = `
    <span class="pb-trophy">🏆</span>

    <h2 class="pb-heading">
      NEW PERSONAL BEST!
    </h2>

    <h3 class="pb-congratulations">
      CONGRATULATIONS!
    </h3>

    <p class="pb-beaten">
      YOU'VE BEATEN YOUR BEST SCORE!
    </p>

    <p class="pb-description">
      Your hard work is paying off. You've set a new personal record.
      Keep pushing your limits and aim even higher!
    </p>

    <p class="pb-motto">
      KEEP TYPING. KEEP IMPROVING. KEEP WINNING!
    </p>

    <p class="pb-footer">
      SIGMA KEY // PERSONAL BEST UPDATED
    </p>
  `;

  document.body.appendChild(toast);
}

function showPersonalBestToast() {
  preparePersonalBestToast();

  const toast = $("personalBestToast");
  if (!toast) return;

  if (personalBestToastTimer !== null) {
    clearTimeout(personalBestToastTimer);
    personalBestToastTimer = null;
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
   5. GLOBAL RANK #1 CONGRATULATIONS MESSAGE
   ========================================================== */

let globalRankOneToastTimer = null;

function prepareGlobalRankOneToast() {
  if ($("globalRankOneToast")) return;

  const style = document.createElement("style");
  style.id = "globalRankOneToastStyles";

  style.textContent = `
    #globalRankOneToast {
      position: fixed;
      top: 24px;
      left: 50%;
      transform: translate(-50%, -20px);
      width: min(560px, calc(100% - 30px));
      max-height: calc(100vh - 40px);
      overflow-y: auto;
      z-index: 1000000;
      padding: 26px 24px;
      box-sizing: border-box;
      text-align: center;
      background: linear-gradient(145deg, #07170e, #020a06);
      border: 1px solid rgba(32, 255, 130, 0.8);
      border-radius: 14px;
      box-shadow:
        0 0 12px rgba(32, 255, 130, 0.28),
        0 0 35px rgba(32, 255, 130, 0.16),
        inset 0 0 22px rgba(32, 255, 130, 0.04);
      color: #eafff1;
      font-family: inherit;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition:
        opacity 0.4s ease,
        transform 0.4s ease,
        visibility 0.4s ease;
    }

    #globalRankOneToast.show {
      opacity: 1;
      visibility: visible;
      transform: translate(-50%, 0);
    }

    #globalRankOneToast .rank1-trophy {
      display: block;
      font-size: 42px;
      margin-bottom: 12px;
      filter: drop-shadow(0 0 12px rgba(32, 255, 130, 0.7));
    }

    #globalRankOneToast .rank1-heading {
      color: #20ff82;
      font-size: clamp(20px, 4vw, 27px);
      font-weight: 900;
      letter-spacing: 1.5px;
      margin: 0 0 15px;
      text-shadow: 0 0 12px rgba(32, 255, 130, 0.4);
    }

    #globalRankOneToast .rank1-congratulations {
      color: #ffffff;
      font-size: clamp(19px, 3.5vw, 24px);
      font-weight: 900;
      margin: 0 0 10px;
      letter-spacing: 1px;
    }

    #globalRankOneToast .rank1-subheading {
      color: #20ff82;
      font-size: clamp(13px, 2.5vw, 17px);
      font-weight: 800;
      line-height: 1.5;
      margin: 0 0 15px;
    }

    #globalRankOneToast .rank1-description {
      color: #c1d7c9;
      font-size: 14px;
      line-height: 1.7;
      margin: 0 auto 20px;
      max-width: 440px;
    }

    #globalRankOneToast .rank1-motto {
      color: #20ff82;
      font-size: 12px;
      font-weight: 900;
      line-height: 1.7;
      letter-spacing: 1px;
      margin: 0 0 15px;
    }

    #globalRankOneToast .rank1-footer {
      color: #8aa995;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 1.5px;
      border-top: 1px solid rgba(32, 255, 130, 0.2);
      padding-top: 13px;
      margin: 0;
    }

    @media (max-width: 480px) {
      #globalRankOneToast {
        top: 12px;
        padding: 21px 16px;
      }

      #globalRankOneToast .rank1-description {
        font-size: 13px;
      }
    }
  `;

  document.head.appendChild(style);

  const toast = document.createElement("div");
  toast.id = "globalRankOneToast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");

  toast.innerHTML = `
    <span class="rank1-trophy">👑</span>

    <h2 class="rank1-heading">
      #1 WORLD CHAMPION!
    </h2>

    <h3 class="rank1-congratulations">
      CONGRATULATIONS!
    </h3>

    <p class="rank1-subheading">
      YOU ARE THE TOP PLAYER!
    </p>

    <p class="rank1-description">
      You've reached the top of the SIGMA KEY leaderboard.
      Your dedication, speed, and precision have made you number one.
      You've earned your place at the top!
    </p>

    <p class="rank1-motto">
      THE TOP IS YOURS. KEEP DOMINATING!
    </p>

    <p class="rank1-footer">
      SIGMA KEY // GLOBAL RANK #1
    </p>
  `;

  document.body.appendChild(toast);
}

function showGlobalRankOneToast() {
  prepareGlobalRankOneToast();

  const toast = $("globalRankOneToast");
  if (!toast) return;

  if (globalRankOneToastTimer !== null) {
    clearTimeout(globalRankOneToastTimer);
    globalRankOneToastTimer = null;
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
   6. TRACK EACH ACCOUNT'S PREVIOUS LEADERBOARD RANK
   ========================================================== */

function getLeaderboardRankStorageKey(userId) {
  return `sigmaKeyLastLeaderboardRank_${userId}`;
}

/*
  Returns:
  {
    isRankOne: true/false,
    achievedRankOne: true/false
  }

  isRankOne:
  User is currently Rank #1.

  achievedRankOne:
  User has newly moved to Rank #1 from another rank.
*/

function updateGlobalRankOneStatus(ranked) {
  const userId = state.user?.id;

  if (!userId || !Array.isArray(ranked)) {
    return {
      isRankOne: false,
      achievedRankOne: false
    };
  }

  const storageKey = getLeaderboardRankStorageKey(userId);

  let previousRank = null;
  let hasPreviousRank = false;

  try {
    const savedRank = localStorage.getItem(storageKey);

    if (savedRank !== null) {
      hasPreviousRank = true;

      const parsedRank = JSON.parse(savedRank);

      previousRank =
        parsedRank === null
          ? null
          : safeNumber(parsedRank, null);
    }
  } catch (error) {
    console.warn("Previous leaderboard rank could not be read.", error);
  }

  const currentIndex = ranked.findIndex(
    row => row.user_id === userId
  );

  const currentRank = currentIndex >= 0
    ? currentIndex + 1
    : null;

  const isRankOne = currentRank === 1;

  const achievedRankOne =
    hasPreviousRank &&
    previousRank !== 1 &&
    isRankOne;

  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify(currentRank)
    );
  } catch (error) {
    console.warn("Leaderboard rank could not be saved.", error);
  }

  return {
    isRankOne,
    achievedRankOne
  };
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
      ctx.fillStyle = Math.random() > 0.93
        ? "rgba(145,255,190,0.9)"
        : "rgba(38,255,126,0.52)";

      ctx.fillText(Math.random() > 0.5 ? "1" : "0", i * 17, drops[i] * 17);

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
  "`": { x: 17.8, y: 33.333 },
  "1": { x: 22.6, y: 33.333 },
  "2": { x: 27.3, y: 33.333 },
  "3": { x: 32.1, y: 33.333 },
  "4": { x: 36.9, y: 33.333 },
  "5": { x: 41.6, y: 33.333 },
  "6": { x: 46.4, y: 33.333 },
  "7": { x: 51.2, y: 33.333 },
  "8": { x: 56, y: 33.333 },
  "9": { x: 60.8, y: 33.333 },
  "0": { x: 65.6, y: 33.333 },
  "-": { x: 70.4, y: 33.333 },
  "=": { x: 75.2, y: 33.333 },

  "q": { x: 25.1, y: 42.857 },
  "w": { x: 29.8, y: 42.857 },
  "e": { x: 34.6, y: 42.857 },
  "r": { x: 39.4, y: 42.857 },
  "t": { x: 44.2, y: 42.857 },
  "y": { x: 49, y: 42.857 },
  "u": { x: 53.8, y: 42.857 },
  "i": { x: 58.6, y: 42.857 },
  "o": { x: 63.4, y: 42.857 },
  "p": { x: 68.2, y: 42.857 },
  "[": { x: 73, y: 42.857 },
  "]": { x: 77.8, y: 42.857 },
  "\\": { x: 82.6, y: 42.857 },

  "a": { x: 26.3, y: 52.381 },
  "s": { x: 31, y: 52.381 },
  "d": { x: 35.7, y: 52.381 },
  "f": { x: 40.4, y: 52.381 },
  "g": { x: 45.2, y: 52.381 },
  "h": { x: 50, y: 52.381 },
  "j": { x: 54.8, y: 52.381 },
  "k": { x: 59.6, y: 52.381 },
  "l": { x: 64.4, y: 52.381 },
  ";": { x: 69.2, y: 52.381 },
  "'": { x: 74, y: 52.381 },

  "z": { x: 28.6, y: 61.905 },
  "x": { x: 33.4, y: 61.905 },
  "c": { x: 38.2, y: 61.905 },
  "v": { x: 43, y: 61.905 },
  "b": { x: 47.8, y: 61.905 },
  "n": { x: 52.6, y: 61.905 },
  "m": { x: 57.4, y: 61.905 },
  ",": { x: 62.2, y: 61.905 },
  ".": { x: 67, y: 61.905 },
  "/": { x: 71.8, y: 61.905 },

  "space": { x: 50, y: 72.143 }
};


/* ==========================================================
   13. IMAGE-BASED KEYBOARD GUIDE
   ========================================================== */

let keyboardGuideElements = {
  stage: null,
  image: null,
  marker: null,
  fingerMarker: null
};

function hideImageKeyMarker() {
  const marker = keyboardGuideElements.marker || $("referenceKeyMarker");
  if (marker) marker.style.setProperty("display", "none", "important");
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

  keyboardGuideElements = { stage, image, marker, fingerMarker };

  if (!stage || !image || !marker) {
    console.warn("SIGMA KEY: Keyboard image guide elements were not found.");
    return;
  }

  document.querySelectorAll("#cyberKeyboardFrame, #cyberKeyboard")
    .forEach(element => element.style.setProperty("display", "none", "important"));

  stage.querySelectorAll("[data-hand], .finger, .hand-palm")
    .forEach(element => element.style.setProperty("display", "none", "important"));

  Object.entries({
    position: "relative",
    display: "block",
    width: "100%",
    "max-width": "100%",
    "aspect-ratio": "1000 / 420",
    overflow: "hidden",
    padding: "0",
    margin: "0",
    "box-sizing": "border-box",
    background: "transparent",
    border: "0",
    "box-shadow": "none",
    "min-height": "0",
    height: "auto"
  }).forEach(([key, value]) => stage.style.setProperty(key, value, "important"));

  Object.entries({
    display: "block",
    width: "100%",
    height: "auto",
    "max-width": "100%",
    "object-fit": "contain",
    "user-select": "none",
    "pointer-events": "none",
    position: "relative",
    "z-index": "1"
  }).forEach(([key, value]) => image.style.setProperty(key, value, "important"));

  image.draggable = false;
  setKeyboardTypingImage(false);

  Object.entries({
    position: "absolute",
    display: "none",
    "z-index": "20",
    width: "clamp(18px, 2.8vw, 28px)",
    height: "clamp(18px, 2.8vw, 28px)",
    "box-sizing": "border-box",
    border: "3px solid #000000",
    "border-color": "#000000",
    "border-radius": "7px",
    background: "rgba(25,255,125,.18)",
    "box-shadow": "0 0 7px rgba(30,255,130,.75), 0 0 16px rgba(30,255,130,.4), inset 0 0 5px rgba(180,255,210,.3)",
    transform: "translate(-50%, -50%)",
    "pointer-events": "none",
    transition: "left .12s ease, top .12s ease",
    margin: "0",
    padding: "0"
  }).forEach(([key, value]) => marker.style.setProperty(key, value, "important"));

  if (fingerMarker) fingerMarker.style.setProperty("display", "none", "important");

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

  marker.style.setProperty("left", `${position.x}%`, "important");
  marker.style.setProperty("top", `${position.y}%`, "important");
  marker.style.setProperty("display", "block", "important");
  marker.style.setProperty("border", "3px solid #000000", "important");
}


/* ==========================================================
   14. LIVE GUIDE TEXT
   ========================================================== */

function updateGuideText(character) {
  const fingerName = getCharacterFinger(character);
  const readableKey = character === " " ? "SPACE" : String(character).toUpperCase();
  const readableFinger = getFingerLabel(fingerName);

  setText("keyboardGuideStatus", "LIVE IMAGE GUIDE ACTIVE");
  setText("keyboardGuideInstruction", `NEXT KEY: ${readableKey} // USE: ${readableFinger}`);
  setText("nextGuideCharacter", readableKey);
  setText("nextGuideFinger", readableFinger);

  setImageKeyMarker(character);
}

function updateKeyboardGuide() {
  if (!state.started || state.finished) {
    hideImageKeyMarker();

    if (state.finished) {
      setText("keyboardGuideStatus", "MISSION FINISHED");
      setText("keyboardGuideInstruction", "Mission completed. Type any character to begin a new mission.");
      setText("nextGuideCharacter", "✓");
      setText("nextGuideFinger", "Mission finished");
    } else {
      setText("keyboardGuideStatus", "MISSION READY");
      setText("keyboardGuideInstruction", "Type any character to begin your mission.");
      setText("nextGuideCharacter", "—");
      setText("nextGuideFinger", "Waiting for first key...");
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
      display: none;
      width: 100%;
      margin: 7px 0 0;
      padding: 0;
      color: #20ff82;
      font-family: inherit;
      font-size: 11px;
      font-weight: 800;
      line-height: 1.5;
      letter-spacing: 1.4px;
      text-align: center;
      text-shadow: 0 0 8px rgba(32, 255, 130, 0.35);
      pointer-events: none;
      user-select: none;
    }

    #capsLockWarning.visible {
      display: block;
    }
  `;

  document.head.appendChild(style);

  const warning = document.createElement("div");
  warning.id = "capsLockWarning";
  warning.textContent = "CAP LOCK IS ON";
  warning.setAttribute("role", "status");
  warning.setAttribute("aria-live", "polite");

  target.insertAdjacentElement("afterend", warning);

  capsLockWarningElement = warning;
}

function updateCapsLockWarning(isOn) {
  capsLockIsOn = Boolean(isOn);

  const warning = capsLockWarningElement || $("capsLockWarning");
  if (!warning) return;

  warning.classList.toggle("visible", capsLockIsOn);
}

function handleCapsLockState(event) {
  if (!event || typeof event.getModifierState !== "function") return;

  updateCapsLockWarning(event.getModifierState("CapsLock"));
}

// Keyup is especially useful because Caps Lock has toggled by then.
document.addEventListener("keydown", handleCapsLockState, true);
document.addEventListener("keyup", handleCapsLockState, true);


/* ==========================================================
   16. NAVIGATION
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

    // Close MENU after selecting a page
    const menuDropdown = document.querySelector(".menu-dropdown");

    if (menuDropdown) {
      menuDropdown.removeAttribute("open");
    }
  });
});

// Close MENU when clicking anywhere outside it
document.addEventListener("click", event => {
  const menuDropdown = document.querySelector(".menu-dropdown");

  if (
    menuDropdown &&
    menuDropdown.open &&
    !menuDropdown.contains(event.target)
  ) {
    menuDropdown.removeAttribute("open");
  }
});

/* ==========================================================
   17. SETTINGS — ACCOUNT-BASED PERSISTENCE
   ========================================================== */

function selectedWordCount() {
  const setting = $("wordCountSetting");
  if (!setting) return state.words;

  if (setting.value === "custom") {
    const custom = Number($("customWords")?.value);
    return Math.max(1, Math.min(5000, Number.isFinite(custom) && custom > 0 ? Math.floor(custom) : 20));
  }

  return Number(setting.value) || 50;
}

function selectedTime() {
  const setting = $("timeSetting");
  if (!setting) return state.seconds;

  if (setting.value === "custom") {
    const custom = Number($("customTime")?.value);
    return Math.max(10, Math.min(3600, Number.isFinite(custom) && custom > 0 ? Math.floor(custom) : 60));
  }

  return Number(setting.value) || 60;
}

function selectedEnglishAlphabet() {
  return $("englishAlphabetSetting")?.value || "small";
}

function selectedMixedCharacterTypes() {
  const options = [
    ["mixedSmallAlphabet", "small"],
    ["mixedBigAlphabet", "big"],
    ["mixedNumbers", "numbers"],
    ["mixedSymbols", "symbols"]
  ];

  return options
    .filter(([id]) => $(id)?.checked)
    .map(([, value]) => value);
}

function updateModeOptionVisibility() {
  const mode = $("modeSetting")?.value || "words";

  $("englishAlphabetRow")?.classList.toggle("hidden", mode !== "words");
  $("mixedCharacterOptionsRow")?.classList.toggle("hidden", mode !== "mixed");
}

function getCurrentSettings() {
  return {
    words: selectedWordCount(),
    seconds: selectedTime(),
    mode: $("modeSetting")?.value || "words",
    caseMode: $("caseSetting")?.value || "strict",
    englishAlphabet: selectedEnglishAlphabet(),
    mixedCharacterTypes: selectedMixedCharacterTypes()
  };
}

function applyAccountSettings(settings) {
  if (!settings || typeof settings !== "object") return;

  const wordSetting = $("wordCountSetting");
  const timeSetting = $("timeSetting");

  const words = Math.max(1, Math.min(5000, safeNumber(settings.words, 50)));
  const seconds = Math.max(10, Math.min(3600, safeNumber(settings.seconds, 60)));

  if (wordSetting) {
    const wordValue = String(words);
    const hasOption = [...wordSetting.options].some(option => option.value === wordValue);

    if (hasOption) {
      wordSetting.value = wordValue;
    } else {
      wordSetting.value = "custom";
      if ($("customWords")) $("customWords").value = wordValue;
    }
  }

  if (timeSetting) {
    const timeValue = String(seconds);
    const hasOption = [...timeSetting.options].some(option => option.value === timeValue);

    if (hasOption) {
      timeSetting.value = timeValue;
    } else {
      timeSetting.value = "custom";
      if ($("customTime")) $("customTime").value = timeValue;
    }
  }

  if ($("modeSetting")) {
    $("modeSetting").value = settings.mode || "words";
  }

  if ($("caseSetting")) {
    $("caseSetting").value = settings.caseMode || "strict";
  }

  if ($("englishAlphabetSetting")) {
    $("englishAlphabetSetting").value = settings.englishAlphabet || "small";
  }

  const allowedTypes = ["small", "big", "numbers", "symbols"];

  const selectedTypes = Array.isArray(settings.mixedCharacterTypes)
    ? settings.mixedCharacterTypes.filter(type => allowedTypes.includes(type))
    : ["small", "big", "numbers", "symbols"];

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
    : ["small", "big", "numbers", "symbols"];

  $("customWordsRow")?.classList.toggle("hidden", wordSetting?.value !== "custom");
  $("customTimeRow")?.classList.toggle("hidden", timeSetting?.value !== "custom");

  updateModeOptionVisibility();
}

let accountSettingsMissionUserId = null;

async function loadAccountSettings(user) {
  if (!user) return;

  const settings = user.user_metadata?.sigma_key_settings;

  if (settings) {
    applyAccountSettings(settings);
  }

 if (accountSettingsMissionUserId !== user.id) {
  if (!state.started && !state.finished) {
    prepareMission();
  }

  accountSettingsMissionUserId = user.id;
}

 updateTopStats();

  setText(
    "settingsMessage",
    settings
      ? "Your saved account settings have been restored."
      : "No saved account settings found. Save your settings to keep them with your account."
  );
}

async function saveAccountSettings() {
  if (!supabaseClient || !state.user) {
    setText("settingsMessage", "Please sign in first to save settings to your account.");
    return false;
  }

  const settings = getCurrentSettings();

  if (settings.mode === "mixed" && settings.mixedCharacterTypes.length === 0) {
    setText("settingsMessage", "Please select at least one Hacker Character option.");
    return false;
  }

  try {
    setText("settingsMessage", "Saving settings to your account...");

    const metadata = state.user.user_metadata || {};

const { data, error } = await supabaseClient.auth.updateUser({
  data: {
    ...metadata,
    sigma_key_settings: settings
  }
});

    if (error) throw error;

    if (data?.user) {
      state.user = data.user;
    }

    applyAccountSettings(settings);

    setText(
      "settingsMessage",
      `Account settings saved! ${settings.words} words / ${settings.seconds} seconds.`
    );

    return true;

  } catch (error) {
    console.error("Account settings save error:", error);

    setText(
      "settingsMessage",
      `Settings could not be saved: ${error.message || "Unknown error"}`
    );

    return false;
  }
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

on("modeSetting", "change", updateModeOptionVisibility);

on("saveSettingsBtn", "click", async () => {
  const settings = getCurrentSettings();

  if (settings.mode === "mixed" && settings.mixedCharacterTypes.length === 0) {
    setText("settingsMessage", "Please select at least one Hacker Character option.");
    return;
  }

  const saved = await saveAccountSettings();

    if (!saved) return;

  if (!state.started && !state.finished) {
    prepareMission();
  }

  updateTopStats();
});

/* ==========================================================
   DAILY GOAL — ACTIVE TYPING TIME TRACKER
   ========================================================== */

const DAILY_GOAL_STORAGE_KEY = "sigmaKeyDailyGoalGuest";
const DAILY_GOAL_IDLE_LIMIT = 3000;
const DAILY_GOAL_OPTIONS = [1800, 3600, 7200, 10800];

let dailyGoalState = {
  goalSeconds: 1800,
  activeSeconds: 0,
  localDate: "",
  timeZone: "",
  accountId: null
};

let dailyGoalLastActivityAt = 0;
let dailyGoalLastTickAt = 0;
let dailyGoalTrackingTimer = null;
let dailyGoalSaveTimer = null;
let dailyGoalLastSaveAt = 0;
let dailyGoalSaving = false;

function getLocalDateInfo() {
  const timeZone =
    Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const values = {};
  parts.forEach(part => {
    values[part.type] = part.value;
  });

  return {
    timeZone,
    localDate: `${values.year}-${values.month}-${values.day}`
  };
}

function normalizeDailyGoalData(data = {}) {
  const goal = DAILY_GOAL_OPTIONS.includes(Number(data.goalSeconds))
    ? Number(data.goalSeconds)
    : 1800;

  return {
    goalSeconds: goal,
    activeSeconds: Math.min(
      goal,
      Math.max(0, safeNumber(data.activeSeconds, 0))
    ),
    localDate: String(data.localDate || ""),
    timeZone: String(data.timeZone || "")
  };
}

function getGuestDailyGoal() {
  try {
    return normalizeDailyGoalData(
      JSON.parse(localStorage.getItem(DAILY_GOAL_STORAGE_KEY) || "{}")
    );
  } catch {
    return normalizeDailyGoalData();
  }
}

function getDailyGoalStorageData() {
  return {
    goalSeconds: dailyGoalState.goalSeconds,
    activeSeconds: dailyGoalState.activeSeconds,
    localDate: dailyGoalState.localDate,
    timeZone: dailyGoalState.timeZone,
    updatedAt: new Date().toISOString()
  };
}

function saveGuestDailyGoal() {
  try {
    localStorage.setItem(
      DAILY_GOAL_STORAGE_KEY,
      JSON.stringify(getDailyGoalStorageData())
    );
  } catch (error) {
    console.warn("Guest Daily Goal could not be saved.", error);
  }
}

function ensureDailyGoalDate() {
  const localInfo = getLocalDateInfo();

  if (dailyGoalState.localDate !== localInfo.localDate) {
    dailyGoalState.activeSeconds = 0;
    dailyGoalState.localDate = localInfo.localDate;
  }

  dailyGoalState.timeZone = localInfo.timeZone;
}

function formatDailyGoalTime(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;

  if (hours > 0) {
    return `${hours}h ${String(minutes).padStart(2, "0")}m`;
  }

  if (minutes > 0) {
    return `${minutes}m ${String(secs).padStart(2, "0")}s`;
  }

  return `${secs}s`;
}

function prepareDailyGoalUI() {
  const panel = document.querySelector(".settings-panel");
  const saveButton = $("saveSettingsBtn");

  if (!panel || $("dailyGoalSection")) return;

  const style = document.createElement("style");
  style.id = "dailyGoalStyles";
  style.textContent = `
    #dailyGoalSection {
      margin: 24px 0;
      padding: 18px;
      border: 1px solid rgba(32,255,130,.35);
      border-radius: 10px;
      background: rgba(5,25,14,.65);
    }

    #dailyGoalSection h3 {
      margin: 0 0 15px;
      color: #20ff82;
      font-size: 14px;
      letter-spacing: 1.5px;
    }

    .daily-goal-options {
      display: grid;
      grid-template-columns: repeat(4, minmax(0,1fr));
      gap: 8px;
    }

    .daily-goal-option {
      padding: 10px 5px;
      border: 1px solid rgba(32,255,130,.35);
      border-radius: 6px;
      color: #b9d9c5;
      background: rgba(0,0,0,.35);
      font: inherit;
      font-size: 11px;
      font-weight: 800;
      cursor: pointer;
    }

    .daily-goal-option.active {
      color: #031309;
      background: #20ff82;
      border-color: #20ff82;
    }

    .daily-goal-progress-track {
      width: 100%;
      height: 9px;
      margin: 18px 0 10px;
      overflow: hidden;
      border-radius: 20px;
      background: rgba(255,255,255,.10);
    }

    #dailyGoalProgressBar {
      width: 0%;
      height: 100%;
      border-radius: inherit;
      background: #20ff82;
      box-shadow: 0 0 12px rgba(32,255,130,.55);
      transition: width .25s ease;
    }

    .daily-goal-details {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      color: #b9d9c5;
      font-size: 12px;
    }

    #dailyGoalStatus {
      margin: 12px 0 0;
      color: #20ff82;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1px;
    }

    @media(max-width:480px) {
      .daily-goal-options {
        grid-template-columns: repeat(2, minmax(0,1fr));
      }
    }
  `;

  document.head.appendChild(style);

  const section = document.createElement("section");
  section.id = "dailyGoalSection";

  section.innerHTML = `
    <h3>SET DAILY GOAL</h3>

    <div class="daily-goal-options">
      <button type="button" class="daily-goal-option" data-goal-seconds="1800">30 MINUTES</button>
      <button type="button" class="daily-goal-option" data-goal-seconds="3600">1 HOUR</button>
      <button type="button" class="daily-goal-option" data-goal-seconds="7200">2 HOURS</button>
      <button type="button" class="daily-goal-option" data-goal-seconds="10800">3 HOURS</button>
    </div>

    <div class="daily-goal-progress-track">
      <div id="dailyGoalProgressBar"></div>
    </div>

    <div class="daily-goal-details">
      <span id="dailyGoalElapsed">0s completed</span>
      <span id="dailyGoalRemaining">30m remaining</span>
    </div>

    <p id="dailyGoalStatus" aria-live="polite">DAILY GOAL IN PROGRESS</p>
  `;

  if (saveButton) {
    panel.insertBefore(section, saveButton);
  } else {
    panel.appendChild(section);
  }

  section.querySelectorAll("[data-goal-seconds]").forEach(button => {
    button.addEventListener("click", () => {
      const newGoal = Number(button.dataset.goalSeconds);

      if (!DAILY_GOAL_OPTIONS.includes(newGoal)) return;

      dailyGoalState.goalSeconds = newGoal;
      dailyGoalState.activeSeconds = Math.min(
        dailyGoalState.activeSeconds,
        newGoal
      );

      ensureDailyGoalDate();
      renderDailyGoal();
      persistDailyGoal(true);
    });
  });

  renderDailyGoal();
}

function renderDailyGoal() {
  ensureDailyGoalDate();

  const goal = dailyGoalState.goalSeconds;
  const active = Math.min(dailyGoalState.activeSeconds, goal);
  const remaining = Math.max(0, goal - active);
  const percentage = goal > 0
    ? Math.min(100, (active / goal) * 100)
    : 0;

  document.querySelectorAll("[data-goal-seconds]").forEach(button => {
    const selected = Number(button.dataset.goalSeconds) === goal;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  const progressBar = $("dailyGoalProgressBar");
  if (progressBar) {
    progressBar.style.width = `${percentage}%`;
  }

    // Update Daily Goal progress in the Arena
  const arenaProgressBar = $("arenaDailyGoalBar");

  if (arenaProgressBar) {
    arenaProgressBar.style.width = `${percentage}%`;
  }

  setText(
    "arenaDailyGoalElapsed",
    `${formatDailyGoalTime(active)} completed`
  );

  setText(
    "arenaDailyGoalRemaining",
    `${formatDailyGoalTime(remaining)} remaining`
  );

  setText(
    "arenaDailyGoalStatus",
    active >= goal
      ? "GOAL COMPLETED // 100%"
      : `IN PROGRESS // ${Math.floor(percentage)}%`
  );

  setText("dailyGoalElapsed", `${formatDailyGoalTime(active)} completed`);
  setText("dailyGoalRemaining", `${formatDailyGoalTime(remaining)} remaining`);

  setText(
    "dailyGoalStatus",
    active >= goal
      ? "DAILY GOAL COMPLETED"
      : `DAILY GOAL IN PROGRESS // ${Math.floor(percentage)}%`
  );
}

/* ==========================================================
   DAILY GOAL COMPLETION CONGRATULATIONS MESSAGE
   ========================================================== */

let dailyGoalCompletionToastTimer = null;

function prepareDailyGoalCompletionToast() {
  if ($("dailyGoalCompletionToast")) return;

  const style = document.createElement("style");
  style.id = "dailyGoalCompletionToastStyles";

  style.textContent = `
    #dailyGoalCompletionToast {
      position: fixed;
      top: 24px;
      left: 50%;
      transform: translate(-50%, -20px);
      width: min(560px, calc(100% - 30px));
      max-height: calc(100vh - 40px);
      overflow-y: auto;
      z-index: 1000001;
      padding: 26px 24px;
      box-sizing: border-box;
      text-align: center;
      background: linear-gradient(145deg, #07170e, #020a06);
      border: 1px solid rgba(32, 255, 130, 0.8);
      border-radius: 14px;
      box-shadow:
        0 0 12px rgba(32, 255, 130, 0.28),
        0 0 35px rgba(32, 255, 130, 0.16),
        inset 0 0 22px rgba(32, 255, 130, 0.04);
      color: #eafff1;
      font-family: inherit;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition:
        opacity 0.4s ease,
        transform 0.4s ease,
        visibility 0.4s ease;
    }

    #dailyGoalCompletionToast.show {
      opacity: 1;
      visibility: visible;
      transform: translate(-50%, 0);
    }

    #dailyGoalCompletionToast .goal-trophy {
      display: block;
      font-size: 42px;
      margin-bottom: 12px;
      filter: drop-shadow(0 0 12px rgba(32, 255, 130, 0.7));
    }

    #dailyGoalCompletionToast .goal-heading {
      color: #20ff82;
      font-size: clamp(20px, 4vw, 27px);
      font-weight: 900;
      letter-spacing: 1.5px;
      margin: 0 0 15px;
    }

    #dailyGoalCompletionToast .goal-congratulations {
      color: #ffffff;
      font-size: clamp(19px, 3.5vw, 24px);
      font-weight: 900;
      margin: 0 0 12px;
    }

    #dailyGoalCompletionToast .goal-description {
      color: #c1d7c9;
      font-size: 14px;
      line-height: 1.7;
      margin: 0 auto 20px;
      max-width: 440px;
    }

    #dailyGoalCompletionToast .goal-motto {
      color: #20ff82;
      font-size: 12px;
      font-weight: 900;
      line-height: 1.7;
      letter-spacing: 1px;
      margin: 0 0 15px;
    }

    #dailyGoalCompletionToast .goal-footer {
      color: #8aa995;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 1.5px;
      border-top: 1px solid rgba(32, 255, 130, 0.2);
      padding-top: 13px;
      margin: 0;
    }

    @media (max-width: 480px) {
      #dailyGoalCompletionToast {
        top: 12px;
        padding: 21px 16px;
      }

      #dailyGoalCompletionToast .goal-description {
        font-size: 13px;
      }
    }
  `;

  document.head.appendChild(style);

  const toast = document.createElement("div");
  toast.id = "dailyGoalCompletionToast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");

  toast.innerHTML = `
    <span class="goal-trophy">🏆</span>

    <h2 class="goal-heading">
      DAILY GOAL COMPLETED!
    </h2>

    <h3 class="goal-congratulations">
      CONGRATULATIONS!
    </h3>

    <p class="goal-description">
      You've successfully completed your daily typing goal.
      Your dedication and consistency are making you better
      every day. Keep pushing your limits!
    </p>

    <p class="goal-motto">
      STAY CONSISTENT. KEEP IMPROVING. KEEP WINNING!
    </p>

    <p class="goal-footer">
      SIGMA KEY // DAILY GOAL ACHIEVED
    </p>
  `;

  document.body.appendChild(toast);
}

function showDailyGoalCompletionToast() {
  prepareDailyGoalCompletionToast();

  const toast = $("dailyGoalCompletionToast");
  if (!toast) return;

  if (dailyGoalCompletionToastTimer !== null) {
    clearTimeout(dailyGoalCompletionToastTimer);
    dailyGoalCompletionToastTimer = null;
  }

  toast.classList.remove("show");
  void toast.offsetWidth;
  toast.classList.add("show");

  dailyGoalCompletionToastTimer = window.setTimeout(() => {
    toast.classList.remove("show");
    dailyGoalCompletionToastTimer = null;
  }, 6500);
}

function showDailyGoalCompletionToastOnce() {
  const accountKey = dailyGoalState.accountId || "guest";

  const notificationKey =
    `sigmaKeyDailyGoalCompleted_${accountKey}_${dailyGoalState.localDate}`;

  try {
    if (localStorage.getItem(notificationKey) === "shown") {
      return;
    }

    localStorage.setItem(notificationKey, "shown");
  } catch (error) {
    console.warn("Daily Goal notification status could not be saved.", error);
  }

  showDailyGoalCompletionToast();
}


async function persistDailyGoal(force = false) {
  ensureDailyGoalDate();
   
  if (!state.user) {
  saveGuestDailyGoal();
  }
   
  renderDailyGoal();

  if (!supabaseClient || !state.user) return;

  if (!force && Date.now() - dailyGoalLastSaveAt < 5000) {
  if (dailyGoalSaveTimer === null) {
    dailyGoalSaveTimer = window.setTimeout(() => {
      dailyGoalSaveTimer = null;
      persistDailyGoal(true);
    }, 5000);
  }

  return;
}

  if (dailyGoalSaving) return;

  const userId = state.user.id;
  const metadata = state.user.user_metadata || {};
  const goalData = getDailyGoalStorageData();

  dailyGoalSaving = true;
  dailyGoalLastSaveAt = Date.now();

  try {
    const { data, error } = await supabaseClient.auth.updateUser({
      data: {
        ...metadata,
        sigma_key_daily_goal: goalData
      }
    });

    if (error) throw error;

    if (data?.user && state.user?.id === userId) {
      state.user = data.user;
    }
  } catch (error) {
    console.warn("Daily Goal account save failed:", error);
  } finally {
    dailyGoalSaving = false;
  }
}

async function loadDailyGoal(user) {
  dailyGoalLastActivityAt = 0;
  dailyGoalLastTickAt = 0;

  if (user) {
    dailyGoalState = normalizeDailyGoalData(
      user.user_metadata?.sigma_key_daily_goal || {}
    );
    dailyGoalState.accountId = user.id;
  } else {
    dailyGoalState = getGuestDailyGoal();
    dailyGoalState.accountId = null;
  }

  ensureDailyGoalDate();
  renderDailyGoal();

  if (user) {
    await persistDailyGoal(true);
  } else {
    saveGuestDailyGoal();
  }
}

function recordDailyGoalTypingActivity() {
  ensureDailyGoalDate();

  const now = Date.now();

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
    dailyGoalLastTickAt = now;
    return;
  }

  if (!dailyGoalLastTickAt) {
    dailyGoalLastTickAt = now;
    return;
  }

  const countUntil = Math.min(
    now,
    dailyGoalLastActivityAt + DAILY_GOAL_IDLE_LIMIT
  );

  const elapsed = Math.max(
    0,
    (countUntil - dailyGoalLastTickAt) / 1000
  );

  dailyGoalLastTickAt = now;

  if (elapsed <= 0) return;

   const previous = dailyGoalState.activeSeconds;

  dailyGoalState.activeSeconds = Math.min(
    dailyGoalState.goalSeconds,
    dailyGoalState.activeSeconds + elapsed
  );

  // Show congratulations only when the goal is reached.
  if (
    previous < dailyGoalState.goalSeconds &&
    dailyGoalState.activeSeconds >= dailyGoalState.goalSeconds
  ) {
    showDailyGoalCompletionToastOnce();
  }

  if (dailyGoalState.activeSeconds !== previous) {
    renderDailyGoal();
    persistDailyGoal(false);
  }
}

function pauseDailyGoalTracking() {
  updateDailyGoalActiveTime();
  dailyGoalLastActivityAt = 0;
  dailyGoalLastTickAt = 0;
  persistDailyGoal(true);
}

function startDailyGoalTracking() {
  if (dailyGoalTrackingTimer !== null) return;

  dailyGoalTrackingTimer = window.setInterval(
    updateDailyGoalActiveTime,
    250
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pauseDailyGoalTracking();
    } else {
      dailyGoalLastActivityAt = 0;
      dailyGoalLastTickAt = Date.now();
    }
  });

  window.addEventListener("blur", pauseDailyGoalTracking);

  window.addEventListener("focus", () => {
    dailyGoalLastActivityAt = 0;
    dailyGoalLastTickAt = Date.now();
  });

  window.addEventListener("pagehide", () => {
    pauseDailyGoalTracking();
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

  for (let i = 0; i < length; i++) {
    output += randomItem(SYMBOLS);
  }

  return output;
}

function randomMixedCaseWord() {
  const word = randomItem(WORDS);

  return word
    .split("")
    .map(character => Math.random() < 0.5
      ? character.toLowerCase()
      : character.toUpperCase()
    )
    .join("");
}

function randomEnglishWord() {
  if (state.englishAlphabet === "mix") {
    return randomMixedCaseWord();
  }

  return randomItem(WORDS).toLowerCase();
}

function randomMixedCharacterToken() {
  const selectedTypes = state.mixedCharacterTypes.length
    ? state.mixedCharacterTypes
    : ["small", "big", "numbers", "symbols"];

  const selectedType = randomItem(selectedTypes);

  switch (selectedType) {
    case "small":
      return randomItem(WORDS).toLowerCase();

    case "big":
      return randomItem(WORDS).toUpperCase();

    case "numbers":
      return randomNumberToken();

    case "symbols":
      return randomSymbolToken();

    default:
      return randomItem(WORDS).toLowerCase();
  }
}

function makeToken() {
  if (state.mode === "numbers") return randomNumberToken();
  if (state.mode === "symbols") return randomSymbolToken();
  if (state.mode === "mixed") return randomMixedCharacterToken();

  return randomEnglishWord();
}

let previousMissionWords = new Set();

function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function makeTarget() {
  // Words mode: no repeated words in the same mission
  const uniqueWords = [...new Set(
    WORDS.map(word => word.toLowerCase())
  )];

  if (state.mode !== "words") {
    return Array.from({ length: state.words }, makeToken).join(" ");
  }

  // First use words that were not used in the previous mission
  let freshWords = uniqueWords.filter(
    word => !previousMissionWords.has(word)
  );

  // If fresh words are insufficient, start using the full dictionary again
  if (freshWords.length < state.words) {
    freshWords = uniqueWords;
  }

  const shuffledWords = shuffleArray(freshWords);
  const selectedWords = [];

  while (selectedWords.length < state.words) {
    if (shuffledWords.length === 0) {
      shuffledWords.push(...shuffleArray(uniqueWords));
    }

    selectedWords.push(shuffledWords.pop());
  }

  previousMissionWords = new Set(selectedWords);

  // Apply mixed uppercase/lowercase setting
  const finalWords = selectedWords.map(word => {
    if (state.englishAlphabet === "mix") {
      return word
        .split("")
        .map(character =>
          Math.random() < 0.5
            ? character.toLowerCase()
            : character.toUpperCase()
        )
        .join("");
    }

    return word;
  });

  return finalWords.join(" ");
}

/* ==========================================================
   19. KEYBOARD INPUT TARGET
   ========================================================== */

function prepareKeyboardInputTarget() {
  const target = $("targetText");
  if (!target) return;

  target.setAttribute("tabindex", "0");
  target.setAttribute("aria-label", "SIGMA KEY typing area");
  target.setAttribute("spellcheck", "false");
  target.setAttribute("autocorrect", "off");
  target.setAttribute("autocapitalize", "off");

  target.style.setProperty("outline", "none", "important");
  target.style.setProperty("user-select", "none", "important");

  const oldInput = $("typingInput");

  if (oldInput) {
    oldInput.value = "";
    oldInput.disabled = true;
    oldInput.setAttribute("autocomplete", "off");
    oldInput.setAttribute("spellcheck", "false");
    oldInput.setAttribute("autocorrect", "off");
    oldInput.setAttribute("autocapitalize", "off");
    oldInput.setAttribute("writingsuggestions", "false");
  }

  const terminal = $("terminal");

  if (terminal && !terminal.dataset.keyboardFocusReady) {
    terminal.dataset.keyboardFocusReady = "true";

    terminal.addEventListener("click", event => {
      if (state.finished) return;
      if (event.target.closest("button, input, select, textarea, a, form")) return;

      focusTypingTarget();
    });
  }

  if (!target.dataset.keyboardFocusReady) {
    target.dataset.keyboardFocusReady = "true";

    target.addEventListener("click", () => {
      if (!state.finished) focusTypingTarget();
    });
  }
}

function focusTypingTarget() {
  const target = $("targetText");
  if (target) target.focus({ preventScroll: true });
}


/* ==========================================================
   20. PREVIOUS MISSION STATISTICS
   ========================================================== */

function updateLastMissionStats() {
  const last = state.results[0];

  if (!last) {
    setText("lastWpm", "—");
    setText("lastAccuracy", "—");
    setText("lastMistakes", "—");
    setText("lastScore", "—");
    return;
  }

  setText("lastWpm", `${safeNumber(last.wpm)} WPM`);
  setText("lastAccuracy", `${safeNumber(last.accuracy)}%`);
  setText("lastMistakes", String(safeNumber(last.mistakes)));
  setText("lastScore", String(safeNumber(last.score)));
}


/* ==========================================================
   21. PREPARE MISSION
   ========================================================== */

function prepareMission(keepTarget = false) {
  pauseDailyGoalTracking();
  stopTimer();
   
  state.words = selectedWordCount();
  state.seconds = selectedTime();
  state.mode = $("modeSetting")?.value || state.mode || "words";
  state.caseMode = $("caseSetting")?.value || state.caseMode || "strict";

  state.englishAlphabet = selectedEnglishAlphabet();

  const selectedTypes = selectedMixedCharacterTypes();

  state.mixedCharacterTypes = selectedTypes.length
    ? selectedTypes
    : ["small", "big", "numbers", "symbols"];

  if (!keepTarget || !state.target) {
  state.target = makeTarget();
}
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

  setText("inputStatus", "READY");
  setText("missionHint", "Type any character to begin.");

  setHTML("timeLeft", `${state.seconds}<span>s</span>`);
  setHTML("wpm", `0 <span>WPM</span>`);
  setHTML("accuracy", `100<span>%</span>`);
  setHTML("mistakes", `0 <span>ERRORS</span>`);
  setText("score", "0");

  updateLastMissionStats();

  setText("charCount", "0");
  setText("wordCount", `0 / ${state.words}`);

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

  setText("inputStatus", "ACTIVE");
  setText("missionHint", "MISSION ACTIVE // Type the target exactly.");

  state.timerId = window.setInterval(updateTimer, 100);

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
  return Math.max(0.001, (end - state.startTime) / 1000);
}

function getTyped() {
  return state.typed;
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
  return Math.round((correct / 5) / (elapsedSeconds() / 60)) || 0;
}

function getAccuracy() {
  if (state.totalKeys === 0) return 100;

  return Math.max(
    0,
    Math.round(((state.totalKeys - state.mistakes) / state.totalKeys) * 100)
  );
}

function getScore(wpm, accuracy, won) {
  const base = Math.round(wpm * accuracy);
  return won ? Math.max(0, base) : Math.max(0, Math.round(base * 0.25));
}


/* ==========================================================
   25. TIMER UPDATE
   ========================================================== */

function updateTimer() {
  if (!state.started || state.finished) return;

  const elapsed = (Date.now() - state.startTime) / 1000;
  const remaining = Math.max(0, state.seconds - elapsed);

  setHTML("timeLeft", `${Math.ceil(remaining)}<span>s</span>`);

  updateLiveStats();

  if (remaining <= 0) {
    const success = isTargetComplete(getTyped());
    finishMission(success, success ? "MISSION COMPLETE" : "TIME EXPIRED");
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

  setHTML("wpm", `${wpm} <span>WPM</span>`);
  setHTML("accuracy", `${accuracy}<span>%</span>`);
  setHTML("mistakes", `${state.mistakes} <span>ERRORS</span>`);

  const liveScore = Math.max(0, Math.round(wpm * accuracy));
  setText("score", String(liveScore));

  setText("charCount", String(typed.length));
  setText("wordCount", `${Math.min(completedWords, state.words)} / ${state.words}`);
}


/* ==========================================================
   27. KEYBOARD-ONLY TYPING ENGINE
   ========================================================== */

function isInteractiveElement(element) {
  if (!element || !element.closest) return false;

  return Boolean(
    element.closest("input, textarea, select, button, a, form, [contenteditable='true']")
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

  // Restart the same mission without generating a new target.
  prepareMission(true);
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

    recordDailyGoalTypingActivity();

    state.typed = state.typed.slice(0, -1);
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

  recordDailyGoalTypingActivity();

  const position = state.typed.length;
  const expectedChar = state.target[position];
  const enteredChar = event.key;

  if (expectedChar === undefined) return;

  state.totalKeys++;

  if (!compareChars(enteredChar, expectedChar)) {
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
    finishMission(true, "MISSION COMPLETE");
  }
}

document.addEventListener("keydown", handleGameKeydown, true);


/* ==========================================================
   28. FINISH MISSION
   ========================================================== */

function finishMission(success, message) {
  if (state.finished) return;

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
  const score = getScore(wpm, accuracy, success);

  const elapsed = Math.min(state.seconds, Math.round(elapsedSeconds()));

  // Capture the local best BEFORE adding this mission.
  const previousLocalBest = bestLocal("score");

  const input = $("typingInput");

  if (input) {
    input.disabled = true;
    input.value = "";
    input.blur();
  }

  $("targetText")?.blur();

  setText("inputStatus", "MISSION COMPLETE");

  const overlay = $("resultOverlay");

  overlay?.classList.remove("hidden");
  overlay?.classList.toggle("failed", !success);

  setText("resultWord", success ? "SUCCESS" : "FAILED");
  setText("resultMessage", message);

  setText("finalWpm", `${wpm} WPM`);
  setText("finalScore", String(score));
  setText("finalMistakes", String(state.mistakes));

  setText("score", String(score));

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

// Keep only the latest 20 results
state.results = state.results.slice(0, 20);

writeLocalResults();

updateLastMissionStats();
renderHistory();
updateTopStats();

setText("recordsStatus", "Mission record is being submitted...");

publishScore(record, previousLocalBest).catch(error => {
  console.error("Score publishing error:", error);
  setText("recordsStatus", `Record not saved: ${error.message || "Unknown error"}`);
});

// Generate the next mission only after successful completion
if (success) {
  state.target = makeTarget();
  state.nextMissionPrepared = true;
  renderTarget("");
}
}


/* ==========================================================
   29. RESULT RETRY
   ========================================================== */

on("overlayRetry", "click", () => {
  const keepPreparedTarget = state.nextMissionPrepared === true;

  state.nextMissionPrepared = false;

  prepareMission(keepPreparedTarget);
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
    localStorage.setItem("sigmaKeyResults", JSON.stringify(state.results));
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

  setHTML("latestReport", `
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
    ".lesson-card.active, .lesson-card.selected, [data-lesson].active"
  );

  if (activeKey) {
    const lessonName = activeKey.dataset.lesson || activeKey.textContent.trim();
    setText("learningVisualStatus", `TRAINING MODE // ${lessonName.toUpperCase()}`);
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
        `Practice the ${lesson} lesson. Follow the highlighted key on the keyboard image and use the assigned finger.`
      );
    }
  });
});


/* ==========================================================
   SIGMA KEY — HELP ACADEMY LESSON NAVIGATION
========================================================== */

const HELP_ACADEMY_LESSONS = [
  {
    category: "GETTING STARTED",
    title: "Keyboard Introduction",
    description: "Understand your keyboard and learn the basic layout before you begin typing.",
    body: `
      <div class="help-info-card">
        <h3>What is a keyboard?</h3>
        <p>A keyboard is an input device used to enter letters, numbers, symbols and commands into a computer.</p>
      </div>
      <div class="help-info-card">
        <h3>Main keyboard sections</h3>
        <ul>
          <li><strong>Alphabet keys:</strong> Letters A–Z.</li>
          <li><strong>Number keys:</strong> Numbers 0–9.</li>
          <li><strong>Function keys:</strong> F1 through F12.</li>
          <li><strong>Special keys:</strong> Enter, Shift, Ctrl, Alt and more.</li>
          <li><strong>Spacebar:</strong> Inserts spaces between words.</li>
        </ul>
      </div>
      <div class="help-note"><strong>TIP:</strong> Keep your keyboard comfortable to reach and your hands relaxed.</div>
    `
  },
  {
    category: "FINGER POSITION",
    title: "Home Row Position",
    description: "Learn where your fingers should rest before typing.",
    body: `
      <div class="help-info-card">
        <h3>What is the Home Row?</h3>
        <p>The Home Row is the middle row of alphabet keys. It is the starting position for touch typing.</p>
      </div>
      <div class="help-info-card">
        <h3>Place your fingers</h3>
        <ul>
          <li><strong>Left pinky:</strong> A</li>
          <li><strong>Left ring:</strong> S</li>
          <li><strong>Left middle:</strong> D</li>
          <li><strong>Left index:</strong> F and G</li>
          <li><strong>Right index:</strong> H and J</li>
          <li><strong>Right middle:</strong> K</li>
          <li><strong>Right ring:</strong> L</li>
          <li><strong>Right pinky:</strong> ;</li>
          <li><strong>Thumbs:</strong> Spacebar</li>
        </ul>
      </div>
      <div class="help-note"><strong>TIP:</strong> Keep your fingers relaxed and return them to the Home Row after reaching other keys.</div>
    `
  },
  {
    category: "ALPHABET TRAINING",
    title: "Alphabet Keys A–Z",
    description: "Learn which finger operates each alphabet key.",
    body: `
      <div class="help-info-card">
        <h3>Left hand</h3>
        <ul>
          <li><strong>Left pinky:</strong> Q, A, Z</li>
          <li><strong>Left ring:</strong> W, S, X</li>
          <li><strong>Left middle:</strong> E, D, C</li>
          <li><strong>Left index:</strong> R, F, V, T, G, B</li>
        </ul>
      </div>
      <div class="help-info-card">
        <h3>Right hand</h3>
        <ul>
          <li><strong>Right index:</strong> Y, U, H, J, N, M</li>
          <li><strong>Right middle:</strong> I, K</li>
          <li><strong>Right ring:</strong> O, L</li>
          <li><strong>Right pinky:</strong> P</li>
        </ul>
      </div>
      <div class="help-note"><strong>TIP:</strong> Follow the matching finger colors in your keyboard image. Avoid looking down at your keyboard while practising.</div>
    `
  },
  {
    category: "CAPITAL LETTERS",
    title: "Capital Letters",
    description: "Learn how to type uppercase letters using Shift and Caps Lock.",
    body: `
      <div class="help-info-card">
        <h3>Using Shift</h3>
        <p>Hold Shift with one hand and press the required letter with the opposite hand. For example, hold Left Shift and press A with your left pinky only when using the opposite Shift is more comfortable; generally use the Shift key opposite to the typing hand.</p>
      </div>
      <div class="help-info-card">
        <h3>Using Caps Lock</h3>
        <p>Press Caps Lock once to turn uppercase typing on. Press it again to return to lowercase typing.</p>
      </div>
      <div class="help-info-card">
        <h3>Practice examples</h3>
        <p>HELLO &nbsp; SIGMA &nbsp; KEYBOARD &nbsp; ARENA</p>
      </div>
      <div class="help-note"><strong>TIP:</strong> Use Shift for a single capital letter and Caps Lock when you need several uppercase letters.</div>
    `
  },
  {
    category: "NUMBER TRAINING",
    title: "Number Keys 0–9",
    description: "Learn to reach the number row while keeping your hands controlled.",
    body: `
      <div class="help-info-card">
        <h3>Number row</h3>
        <p>The number row is located above the alphabet keys. It contains 1, 2, 3, 4, 5, 6, 7, 8, 9 and 0.</p>
      </div>
      <div class="help-info-card">
        <h3>Finger assignments</h3>
        <ul>
          <li><strong>Left pinky:</strong> 1</li>
          <li><strong>Left ring:</strong> 2</li>
          <li><strong>Left middle:</strong> 3</li>
          <li><strong>Left index:</strong> 4 and 5</li>
          <li><strong>Right index:</strong> 6 and 7</li>
          <li><strong>Right middle:</strong> 8</li>
          <li><strong>Right ring:</strong> 9</li>
          <li><strong>Right pinky:</strong> 0</li>
        </ul>
      </div>
      <div class="help-note"><strong>TIP:</strong> Reach the number keys with the assigned fingers and return to the Home Row.</div>
    `
  },

{
  category: "SYMBOL TRAINING",
  title: "Symbols & Punctuation",
  description: "Learn which finger to use for symbols and how to type them with Shift.",
  body: `
    <div class="help-info-card">
      <h3>How to type symbols</h3>
      <p>Most symbols are typed by holding Shift with one hand and pressing the required key with the other hand. For symbols on the number row, use the same finger assigned to that number.</p>
    </div>

    <div class="help-info-card">
      <h3>Number row symbols</h3>
      <ul>
        <li><strong>! — Shift + 1:</strong> Left pinky presses 1; use the opposite Shift hand.</li>
        <li><strong>@ — Shift + 2:</strong> Left ring finger presses 2.</li>
        <li><strong># — Shift + 3:</strong> Left middle finger presses 3.</li>
        <li><strong>$ — Shift + 4:</strong> Left index finger presses 4.</li>
        <li><strong>% — Shift + 5:</strong> Left index finger presses 5.</li>
        <li><strong>^ — Shift + 6:</strong> Right index finger presses 6.</li>
        <li><strong>&amp; — Shift + 7:</strong> Right index finger presses 7.</li>
        <li><strong>* — Shift + 8:</strong> Right middle finger presses 8.</li>
        <li><strong>( — Shift + 9:</strong> Right ring finger presses 9.</li>
        <li><strong>) — Shift + 0:</strong> Right pinky presses 0.</li>
      </ul>
    </div>

    <div class="help-info-card">
      <h3>Punctuation keys</h3>
      <ul>
        <li><strong>;</strong> Right pinky presses the semicolon key.</li>
        <li><strong>:</strong> Hold Shift and press the semicolon key.</li>
        <li><strong>?</strong> Hold Shift and press the slash key.</li>
        <li><strong>_</strong> Hold Shift and press the hyphen key.</li>
        <li><strong>+</strong> Hold Shift and press the equals key.</li>
        <li><strong>&lt; and &gt;:</strong> Hold Shift and press the comma or period key respectively.</li>
      </ul>
      <p>For punctuation keys, follow the finger positions shown in your original keyboard image.</p>
    </div>

    <div class="help-note">
      <strong>IMPORTANT:</strong> Hold Shift first, press the symbol key, then release both keys.
    </div>
  `
},


{
  category: "SPECIAL KEYS",
  title: "Special Keys",
  description: "Learn where important keys are located, which finger presses them, and what they do.",
  body: `
    <div class="help-info-card">
      <h3>Important keys and finger positions</h3>
      <ul>
        <li><strong>Enter:</strong> Use your right pinky to press Enter. It confirms an action or starts a new line.</li>
        <li><strong>Backspace:</strong> Use your right pinky. It deletes the character before the cursor.</li>
        <li><strong>Delete:</strong> Use your right pinky to reach Delete. It removes the character after the cursor or a selected item.</li>
        <li><strong>Esc:</strong> Use your left pinky to press Escape. It cancels or closes an operation.</li>
        <li><strong>Tab:</strong> Use your left pinky. It moves to the next field or creates indentation.</li>
        <li><strong>Caps Lock:</strong> Use your left pinky. It switches uppercase typing on or off.</li>
        <li><strong>Left Shift:</strong> Use your left pinky.</li>
        <li><strong>Right Shift:</strong> Use your right pinky.</li>
        <li><strong>Left Ctrl / Right Ctrl:</strong> Use the pinky of the corresponding hand.</li>
        <li><strong>Alt:</strong> Usually press it with your thumb.</li>
        <li><strong>Spacebar:</strong> Press with either thumb, whichever is comfortable.</li>
      </ul>
    </div>

    <div class="help-info-card">
      <h3>How to press these keys</h3>
      <p><strong>Enter:</strong> Reach to the right side of the keyboard with your right pinky and press Enter once.</p>
      <p><strong>Backspace:</strong> Reach the top-right area with your right pinky and press Backspace.</p>
      <p><strong>Esc:</strong> Reach the top-left corner with your left pinky.</p>
      <p><strong>Tab:</strong> Reach the left side above Caps Lock with your left pinky.</p>
      <p><strong>Ctrl:</strong> Reach the bottom-left or bottom-right corner with the corresponding pinky.</p>
      <p><strong>Caps Lock:</strong> Reach the left side of the Home Row with your left pinky.</p>
    </div>

    <div class="help-info-card">
      <h3>Important practice rule</h3>
      <p>After pressing a key, return your fingers to the Home Row whenever possible. Keep your wrist relaxed and avoid stretching your hand unnecessarily.</p>
    </div>

    <div class="help-note">
      <strong>TIP:</strong> Special keys may be in slightly different positions on laptops and different keyboard layouts. Follow the actual key positions on your keyboard.
    </div>
  `
},

  {
    category: "FUNCTION KEYS",
    title: "Function Keys F1–F12",
    description: "Discover the function row and its common uses.",
    body: `
      <div class="help-info-card">
        <h3>Function key examples</h3>
        <ul>
          <li><strong>F1:</strong> Commonly opens Help.</li>
          <li><strong>F2:</strong> Commonly renames a selected file in Windows.</li>
          <li><strong>F3:</strong> Commonly opens Search in some applications.</li>
          <li><strong>F4:</strong> Often used with Alt to close a window in Windows.</li>
          <li><strong>F5:</strong> Commonly refreshes a page or window.</li>
          <li><strong>F6:</strong> Moves focus between interface areas in some applications.</li>
          <li><strong>F7:</strong> May start spelling or grammar checking.</li>
          <li><strong>F8:</strong> Has special startup or selection uses in some systems.</li>
          <li><strong>F9–F12:</strong> Have different functions depending on the application.</li>
        </ul>
      </div>
      <div class="help-note"><strong>TIP:</strong> Function key behaviour can vary by computer, operating system and application. Some laptops require the Fn key.</div>
    `
  },
 
{
  category: "PRODUCTIVITY",
  title: "Keyboard Shortcuts",
  description: "Learn how to press two or more keys together using the correct fingers.",
  body: `
    <div class="help-info-card">
      <h3>How to use a keyboard shortcut</h3>
      <p>Press and hold the modifier key first, then press the second key. Release the second key and then release the modifier key.</p>
      <p>For example, to copy something, hold Ctrl, press C, then release both.</p>
    </div>

    <div class="help-info-card">
      <h3>Common Windows shortcuts</h3>
      <ul>
        <li><strong>Ctrl + C — Copy:</strong> Hold left Ctrl with left pinky and press C with left middle finger.</li>
        <li><strong>Ctrl + V — Paste:</strong> Hold left Ctrl with left pinky and press V with left index finger.</li>
        <li><strong>Ctrl + X — Cut:</strong> Hold left Ctrl with left pinky and press X with left ring finger.</li>
        <li><strong>Ctrl + Z — Undo:</strong> Hold left Ctrl with left pinky and press Z with left pinky.</li>
        <li><strong>Ctrl + A — Select All:</strong> Hold left Ctrl with left pinky and press A with left pinky.</li>
        <li><strong>Ctrl + S — Save:</strong> Hold left Ctrl with left pinky and press S with left ring finger.</li>
        <li><strong>Ctrl + P — Print:</strong> Hold left Ctrl with left pinky and press P with right pinky.</li>
        <li><strong>Alt + Tab — Switch Windows:</strong> Hold Alt with your thumb and press Tab with your left pinky.</li>
        <li><strong>Alt + F4 — Close Window:</strong> Hold Alt with your thumb and press F4 with the appropriate finger for that function-key position.</li>
        <li><strong>Win + D — Show Desktop:</strong> Hold the Windows key with your thumb and press D with your left middle finger.</li>
      </ul>
    </div>

    <div class="help-info-card">
      <h3>Two-hand shortcuts</h3>
      <p>For shortcuts that use keys on opposite sides of the keyboard, use the assigned finger for each key. Keep the modifier key held while pressing the second key.</p>
    </div>

    <div class="help-note">
      <strong>IMPORTANT:</strong> For Ctrl + Z and Ctrl + A, use the most comfortable finger technique without twisting your hand. The goal is comfortable, controlled typing.
    </div>
  `
},

  {
    category: "PRACTICE TIME",
    title: "Typing Practice",
    description: "Put your keyboard knowledge into practice with simple exercises.",
    body: `
      <div class="help-info-card">
        <h3>Exercise 1 — Home Row</h3>
        <p>asdf jkl; &nbsp; asdf jkl; &nbsp; fdsa ;lkj</p>
      </div>
      <div class="help-info-card">
        <h3>Exercise 2 — Alphabet</h3>
        <p>the quick brown fox jumps over the lazy dog</p>
      </div>
      <div class="help-info-card">
        <h3>Exercise 3 — Numbers</h3>
        <p>12345 67890 &nbsp; 90876 54321</p>
      </div>
      <div class="help-info-card">
        <h3>Exercise 4 — Symbols</h3>
        <p>! @ # $ % &amp; * ( ) ? / + =</p>
      </div>
      <div class="help-info-card">
        <h3>Exercise 5 — Full practice</h3>
        <p>SIGMA KEY is my typing arena. I practise every day to improve my speed and accuracy.</p>
      </div>
      <div class="help-note"><strong>TIP:</strong> Focus on accuracy first. Speed will improve with regular practice.</div>
    `
  }
];

function initHelpAcademy() {
  const buttons = [...document.querySelectorAll("[data-help-lesson]")];

  const category = $("helpLessonCategory");
  const position = $("helpLessonPosition");
  const title = $("helpLessonTitle");
  const description = $("helpLessonDescription");
  const body = $("helpLessonBody");
  const navigationStatus = $("helpNavigationStatus");
  const previousButton = $("helpPreviousLesson");
  const nextButton = $("helpNextLesson");

  if (
    !buttons.length ||
    !category ||
    !position ||
    !title ||
    !description ||
    !body ||
    !navigationStatus ||
    !previousButton ||
    !nextButton
  ) {
    console.warn("SIGMA KEY: Help Academy elements were not found.");
    return;
  }

  let currentLesson = 0;

  function showLesson(index) {
    currentLesson = Math.max(
      0,
      Math.min(HELP_ACADEMY_LESSONS.length - 1, index)
    );

    const lesson = HELP_ACADEMY_LESSONS[currentLesson];
    const lessonNumber = String(currentLesson + 1).padStart(2, "0");
    const total = String(HELP_ACADEMY_LESSONS.length).padStart(2, "0");

    category.textContent = lesson.category;
    position.textContent = `LESSON ${lessonNumber} / ${total}`;
    title.textContent = lesson.title;
    description.textContent = lesson.description;
    body.innerHTML = lesson.body;
    navigationStatus.textContent = `${lessonNumber} / ${total}`;

    buttons.forEach(button => {
      const selected = Number(button.dataset.helpLesson) === currentLesson;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-current", selected ? "step" : "false");
    });

    previousButton.disabled = currentLesson === 0;
    nextButton.disabled = currentLesson === HELP_ACADEMY_LESSONS.length - 1;
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      showLesson(Number(button.dataset.helpLesson));
    });
  });

  previousButton.addEventListener("click", () => {
    showLesson(currentLesson - 1);
  });

  nextButton.addEventListener("click", () => {
    showLesson(currentLesson + 1);
  });

  showLesson(0);
}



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

  $("nameLabel")?.classList.toggle("hidden", state.authMode !== "signup" || signedIn);
  $("playerName")?.classList.toggle("hidden", state.authMode !== "signup" || signedIn);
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

  setText("authSubmitBtn", state.authMode === "signup" ? "CREATE ACCOUNT" : "SIGN IN");

  let modalAvatar = $("modalProfileAvatar");

  if (signedIn) {
    if (!modalAvatar) {
      modalAvatar = document.createElement("div");
      modalAvatar.id = "modalProfileAvatar";
      modalAvatar.style.cssText = "display:flex;justify-content:center;margin:18px 0;";
      $("authTitle")?.insertAdjacentElement("afterend", modalAvatar);
    }

    modalAvatar.replaceChildren(createAvatar(state.profileName, state.avatarUrl, 64));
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

on("signInBtn", "click", openAuthModal);
on("closeAuthBtn", "click", closeAuthModal);

on("authModal", "click", event => {
  if (event.target === $("authModal")) closeAuthModal();
});

on("authModeBtn", "click", () => {
  state.authMode = state.authMode === "signin" ? "signup" : "signin";
  setText("authMessage", "");
  updateAuthModal();
});


/* ==========================================================
   34. GOOGLE SIGN IN
   ========================================================== */

on("googleSignInBtn", "click", async () => {
  if (!supabaseClient) {
    setText("authMessage", "Supabase is not configured. Please check the project URL and public key.");
    return;
  }

  const googleButton = $("googleSignInBtn");

  if (googleButton) {
    googleButton.disabled = true;
    googleButton.textContent = "CONNECTING TO GOOGLE...";
  }

  setText("authMessage", "Redirecting to Google sign-in...");

  try {
    const redirectTo = new URL(
      window.location.pathname,
      window.location.origin
    ).toString();

    const { error } = await supabaseClient.auth.signInWithOAuth({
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
    console.error("Google sign-in error:", error);

    setText(
      "authMessage",
      error.message || "Google sign-in could not be started."
    );

    if (googleButton) {
      googleButton.disabled = false;
      googleButton.textContent = "Sign in with Google";
    }
  }
});


/* ==========================================================
   35. EMAIL AUTHENTICATION
   ========================================================== */

on("authForm", "submit", async event => {
  event.preventDefault();

  if (!supabaseClient) {
    setText("authMessage", "Supabase is not configured yet. Add your project URL and public key.");
    return;
  }

  const email = $("authEmail")?.value.trim() || "";
  const password = $("authPassword")?.value || "";
  const displayName = $("playerName")?.value.trim() || email.split("@")[0];

  const submitButton = $("authSubmitBtn");
  if (submitButton) submitButton.disabled = true;

  setText("authMessage", "Please wait...");

  try {
    if (state.authMode === "signup") {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName } }
      });

      if (error) throw error;

      if (data.user && data.session) {
        state.user = data.user;
        state.avatarUrl = getUserAvatar(data.user);

        await saveProfile(displayName);
        state.profileName = displayName;

        await loadAccountSettings(data.user);
        await loadDailyGoal(data.user);
        setText("authMessage", "Account created and signed in.");
      } else {
        setText("authMessage", "Account request sent. Check your email to confirm, then sign in.");
        return;
      }

    } else {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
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
      setText("authMessage", "Signed in successfully.");
    }

    updateAuthButton();
    updateAuthModal();
    await loadLeaderboard();

  } catch (error) {
    setText("authMessage", error.message || "Authentication failed.");
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});


/* ==========================================================
   36. SAVE PLAYER PROFILE
   ========================================================== */

async function saveProfile(displayName) {
  if (!supabaseClient || !state.user) return;

  const safeName = String(displayName || "Player").trim().slice(0, 24) || "Player";
  const avatarUrl = getUserAvatar(state.user) || state.avatarUrl || null;

  const { error } = await supabaseClient
    .from("sigma_profiles")
    .upsert({
      user_id: state.user.id,
      display_name: safeName,
      avatar_url: avatarUrl,
      updated_at: new Date().toISOString()
    }, {
      onConflict: "user_id"
    });

  if (error) throw error;

  state.profileName = safeName;
  state.avatarUrl = avatarUrl || "";
}


/* ==========================================================
   37. SIGN OUT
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

    button.appendChild(createAvatar(name, state.avatarUrl, 25));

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
   39. GET CURRENT SUPABASE USER
   ========================================================== */

async function getCurrentUser() {
  if (!supabaseClient) throw new Error("Supabase client is not initialized.");

  const { data, error } = await supabaseClient.auth.getSession();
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
   40. INITIALIZE AUTHENTICATION — GOOGLE OAUTH + SETTINGS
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
      const { data: profile, error: profileError } =
        await supabaseClient
          .from("sigma_profiles")
          .select("display_name, avatar_url")
          .eq("user_id", user.id)
          .maybeSingle();

      if (profileError) throw profileError;
      if (state.user?.id !== user.id) return;

      if (profile?.display_name) {
        state.profileName = profile.display_name;
      }

      state.avatarUrl =
        profile?.avatar_url ||
        getUserAvatar(user) ||
        "";

      if (
        !profile ||
        !profile.display_name ||
        !profile.avatar_url
      ) {
        await saveProfile(state.profileName);
      }

      updateAuthButton();
      updateAuthModal();

    } catch (error) {
      console.error("Profile sync error:", error);
    } finally {
      if (profileSyncUserId === user.id) {
        profileSyncUserId = null;
      }
    }
  }

  supabaseClient.auth.onAuthStateChange((event, session) => {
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
        }, 0);
      }

      window.setTimeout(() => {
        if (state.user?.id === user.id) {
          loadLeaderboard();
        }
      }, 0);

      return;
    }

    if (event === "SIGNED_OUT") {
      clearUserSession();
      loadDailyGoal(null);
      profileSyncUserId = null;

      window.setTimeout(() => {
        loadLeaderboard();
      }, 0);
    }
  });

  try {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) throw error;

    const session = data?.session || null;

    if (session?.user) {
      applyUserSession(session.user);

      await syncUserProfile(session.user);
      await loadAccountSettings(session.user);
      await loadDailyGoal(session.user);

   } else {
  await loadDailyGoal(null);
  console.info("SIGMA KEY: No active login session was found.");
  } 

    initializationComplete = true;

    updateAuthButton();
    updateAuthModal();

    await loadLeaderboard();

  } catch (error) {
    console.error("Authentication initialization error:", error);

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

async function publishScore(record, previousLocalBest = 0) {
  // Supabase unavailable: use local comparison only.
  if (!supabaseClient) {
    if (Number(record.score) > Number(previousLocalBest)) {
      showPersonalBestToast();
    }

    throw new Error("Supabase client is not initialized.");
  }

  const user = await getCurrentUser();

  if (!user) {
    // Signed-out player: compare against local previous best.
    if (Number(record.score) > Number(previousLocalBest)) {
      showPersonalBestToast();
    }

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

  const { error: profileError } = await supabaseClient
    .from("sigma_profiles")
    .upsert({
      user_id: user.id,
      display_name: displayName,
      avatar_url: avatarUrl,
      updated_at: new Date().toISOString()
    }, {
      onConflict: "user_id"
    });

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

  const { data: existingRecord, error: fetchError } = await supabaseClient
    .from("sigma_scores")
    .select("id, score, wpm")
    .eq("user_id", user.id)
    .maybeSingle();

  if (fetchError) {
    throw new Error(`Existing score lookup failed: ${fetchError.message}`);
  }

  let savedRecord = existingRecord;
  let achievedNewPersonalBest = false;

  if (!existingRecord) {
    const { data, error } = await supabaseClient
      .from("sigma_scores")
      .insert(scorePayload)
      .select()
      .single();

    if (error) {
      throw new Error(`Score insert failed: ${error.message}`);
    }

    savedRecord = data;
    achievedNewPersonalBest = scorePayload.score > 0;

    setText("recordsStatus", "Your first leaderboard record has been saved!");

  } else {
    const oldScore = Number(existingRecord.score) || 0;
    const newScore = Number(scorePayload.score) || 0;

    if (newScore > oldScore) {
      const { data, error } = await supabaseClient
        .from("sigma_scores")
        .update(scorePayload)
        .eq("id", existingRecord.id)
        .select()
        .single();

      if (error) {
        throw new Error(`Best score update failed: ${error.message}`);
      }

      savedRecord = data;
      achievedNewPersonalBest = true;

      setText(
        "recordsStatus",
        `New personal best! Your score improved from ${oldScore} to ${newScore}.`
      );

    } else {
      setText(
        "recordsStatus",
        `Your score was ${newScore}. Your personal best remains ${oldScore}.`
      );
    }
  }

  /*
    IMPORTANT MESSAGE PRIORITY:

    1. Refresh leaderboard first.
    2. Check whether the user is currently Rank #1.
    3. If Rank #1 was newly achieved, show Rank #1 message.
    4. If user is Rank #1 already, do not show Personal Best.
    5. If user is not Rank #1 and achieved a new personal best,
       show Personal Best message.
  */

  const leaderboardStatus = await loadLeaderboard();

  const isCurrentlyRankOne = Boolean(
    leaderboardStatus?.isRankOne
  );

  // Rank #1 message has priority.
  // Personal Best is suppressed whenever the user is Rank #1.
  if (isCurrentlyRankOne) {
    if (leaderboardStatus.achievedRankOne) {
      showGlobalRankOneToast();
    }
  } else if (achievedNewPersonalBest) {
    showPersonalBestToast();
  }

  return savedRecord;
}


/* ==========================================================
   42. SHARED TOP 100 RECORDS — ONE RECORD PER USER
   + GLOBAL RANK #1 DETECTION
   ========================================================== */

async function loadLeaderboard() {
  if (!supabaseClient) {
    setText(
      "recordsStatus",
      "Supabase setup required. Local results are available in the Results tab."
    );

    return {
      isRankOne: false,
      achievedRankOne: false
    };
  }

setText("recordsStatus", "Loading Top 10 players...");
  const tbody = $("recordsBody");

  if (tbody) {
    tbody.innerHTML =
      '<tr><td colspan="5" class="muted">Loading records...</td></tr>';
  }

  try {
    const { data: ranked, error: scoreError } = await supabaseClient
      .from("sigma_scores")
      .select("user_id, result, wpm, score, accuracy, mistakes, words, created_at")
      .order("score", { ascending: false })
      .order("wpm", { ascending: false })
      .order("created_at", { ascending: true })
      .limit(10);
    if (scoreError) throw scoreError;

    // Get current Rank #1 status and whether Rank #1 was newly achieved.
    const rankStatus = updateGlobalRankOneStatus(ranked || []);

    setText("recordCount", String(ranked?.length || 0));

    if (tbody) tbody.replaceChildren();

    if (!ranked || ranked.length === 0) {
      if (tbody) {
        tbody.innerHTML =
          '<tr><td colspan="5" class="muted">No shared records yet.</td></tr>';
      }

      setText(
        "recordsStatus",
        "No shared records yet. Complete a mission while signed in."
      );

      return rankStatus;
    }

    const userIds = [
      ...new Set(ranked.map(row => row.user_id).filter(Boolean))
    ];

    let profiles = [];

    if (userIds.length) {
      const { data, error: profileError } = await supabaseClient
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

      const profile = profileMap.get(row.user_id) || {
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
      `Showing the Top ${ranked.length} players by personal best score.`    );

    // Return rank information to publishScore().
    return rankStatus;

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

    return {
      isRankOne: false,
      achievedRankOne: false
    };
  }
}

on("refreshRecordsBtn", "click", loadLeaderboard);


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
    : ["small", "big", "numbers", "symbols"];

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

  prepareDailyGoalUI();
  loadDailyGoal(null).catch(console.error);
  startDailyGoalTracking();

  prepareImageGuide();
  prepareKeyboardInputTarget();
  prepareCapsLockWarning();

  updateCapsLockWarning(false);

  prepareMission();

  updateLastMissionStats();

  renderHistory();
  updateTopStats();

  updateAuthButton();
  initHelpAcademy();
  updateLearningScene();

  initAuth();
}


/* ==========================================================
   44. START APPLICATION
   ========================================================== */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialize, { once: true });
} else {
  initialize();
}

/* ==========================================================
   45. ONLINE BATTLE — MODE & DIFFICULTY SELECTION
   ========================================================== */

(() => {
  let selectedBattleMode = null;
  let selectedBattleDifficulty = "beginner";

  const computerBtn = document.getElementById("computerModeBtn");
  const playerBtn = document.getElementById("playerModeBtn");
  const status = document.getElementById("battleSelectionStatus");

  const difficultyButtons = document.querySelectorAll(
    ".difficulty-btn"
  );

  function updateBattleStatus() {
    if (!status) return;

    const modeName =
      selectedBattleMode === "computer"
        ? "PLAY WITH COMPUTER"
        : selectedBattleMode === "player"
        ? "PLAY WITH PLAYER"
        : null;

    const difficultyName = selectedBattleDifficulty.toUpperCase();

    if (!modeName) {
      status.textContent =
        `DIFFICULTY SELECTED: ${difficultyName} // SELECT A BATTLE MODE.`;

      return;
    }

    status.textContent =
      `${modeName} // ${difficultyName} // MODE SELECTED.`;
  }

  computerBtn?.addEventListener("click", () => {
    selectedBattleMode = "computer";

    computerBtn.classList.add("selected");
    playerBtn?.classList.remove("selected");

    updateBattleStatus();

    console.log("Battle Mode:", selectedBattleMode);
    console.log("Difficulty:", selectedBattleDifficulty);
  });

playerBtn?.addEventListener("click", () => {
    selectedBattleMode = "player";

    playerBtn.classList.add("selected");
    computerBtn?.classList.remove("selected");

    updateBattleStatus();

    console.log("Battle Mode:", selectedBattleMode);
    console.log("Difficulty:", selectedBattleDifficulty);
});
   
 difficultyButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedBattleDifficulty = button.dataset.difficulty;

        difficultyButtons.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        updateBattleStatus();

        console.log("Difficulty:", selectedBattleDifficulty);

        // OPEN PLAYER BATTLE AFTER DIFFICULTY SELECTION
        if (selectedBattleMode === "player") {
            switchPage("player-battle");
        }
    });
});

  updateBattleStatus();

})();

/* ==========================================================
   SIGMA KEY — END OF SCRIPT
   ========================================================== */
