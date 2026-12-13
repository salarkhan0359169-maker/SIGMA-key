
/* ==========================================================
   SIGMA KEY — CYBER TYPING ARENA
   Updated script.js — Typing Error Correction + Top 100
   + Google Profile Avatars
   ========================================================== */

const SUPABASE_URL = "https://aswswcrhebinwygrwqkz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_a0W_ZQpe1wXPCN0QnVfsOQ_Xr3neDUB";

const WORDS = [
  "access", "admin", "algorithm", "analyze", "anonymous", "archive",
  "artificial", "backup", "binary", "breach", "browser", "buffer",
  "cipher", "client", "cloud", "command", "compile", "console",
  "control", "core", "crypto", "cyber", "data", "database", "debug",
  "decode", "deploy", "device", "digital", "domain", "download",
  "encrypt", "engine", "execute", "exploit", "firewall", "framework",
  "gateway", "hacker", "hash", "host", "initialize", "input",
  "interface", "kernel", "key", "logic", "machine", "matrix",
  "memory", "mission", "module", "network", "node", "operation",
  "packet", "password", "payload", "process", "protocol", "proxy",
  "quantum", "query", "reboot", "remote", "request", "response",
  "root", "router", "runtime", "scan", "script", "secure",
  "server", "session", "signal", "socket", "source", "system",
  "terminal", "thread", "token", "trace", "transfer", "update",
  "upload", "user", "vector", "virtual", "virus", "void",
  "watchdog", "web", "wireless", "zero", "accesspoint", "firewall",
  "permission", "security", "authentication", "encryption", "networking"
];

const SYMBOLS = [
  "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-",
  "+", "=", "[", "]", "{", "}", ";", ":", ",", ".", "?", "/", "\\"
];

const $ = (id) => document.getElementById(id);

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

  // New typing error correction tracking
  pendingErrorPositions: new Set(),
  errorPositions: new Set(),

  results: readLocalResults(),
  user: null,
  profileName: "",
  avatarUrl: "",
  authMode: "signin"
};

let supabaseClient = null;

const hasSupabaseConfig =
  SUPABASE_URL.startsWith("https://") &&
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_URL.includes("YOUR_SUPABASE") &&
  !SUPABASE_ANON_KEY.includes("YOUR_SUPABASE");

if (hasSupabaseConfig && window.supabase?.createClient) {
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

/* -------------------- PROFILE AVATARS -------------------- */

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

/* -------------------- MATRIX BACKGROUND -------------------- */

(function initMatrix() {
  const canvas = $("matrix");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let columns = 0;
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

/* -------------------- NAVIGATION -------------------- */

function switchPage(pageName) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.toggle("active", page.id === `page-${pageName}`);
  });

  document.querySelectorAll(".nav-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.page === pageName);
  });

  if (pageName === "results") renderHistory();
  if (pageName === "records") loadLeaderboard();
}

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    switchPage(button.dataset.page);
  });
});

/* -------------------- SETTINGS -------------------- */

function selectedWordCount() {
  const choice = $("wordCountSetting").value;

  if (choice === "custom") {
    const custom = Number($("customWords").value);

    return Math.max(
      1,
      Math.min(5000, Number.isFinite(custom) ? Math.floor(custom) : 20)
    );
  }

  return Number(choice);
}

function selectedTime() {
  const choice = $("timeSetting").value;

  if (choice === "custom") {
    const custom = Number($("customTime").value);

    return Math.max(
      10,
      Math.min(3600, Number.isFinite(custom) ? Math.floor(custom) : 60)
    );
  }

  return Number(choice);
}

$("wordCountSetting").addEventListener("change", () => {
  $("customWordsRow").classList.toggle(
    "hidden",
    $("wordCountSetting").value !== "custom"
  );
});

$("timeSetting").addEventListener("change", () => {
  $("customTimeRow").classList.toggle(
    "hidden",
    $("timeSetting").value !== "custom"
  );
});

$("saveSettingsBtn").addEventListener("click", () => {
  state.words = selectedWordCount();
  state.seconds = selectedTime();
  state.mode = $("modeSetting").value;
  state.caseMode = $("caseSetting").value;

  $("settingsMessage").textContent =
    `Settings saved: ${state.words} words / ${state.seconds} seconds.`;

  if (!state.started) prepareMission();
  updateTopStats();
});

/* -------------------- MISSION TEXT -------------------- */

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
  let output = "";
  const length = 3 + Math.floor(Math.random() * 5);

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
  return Array.from({ length: state.words }, makeToken).join(" ");
}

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

  $("typingInput").value = "";
  $("typingInput").disabled = true;
  $("inputStatus").textContent = "LOCKED";
  $("missionHint").textContent = "Press START MISSION to begin.";
  $("timeLeft").innerHTML = `${state.seconds}<span>s</span>`;
  $("wpm").innerHTML = `0 <span>WPM</span>`;
  $("accuracy").innerHTML = `100<span>%</span>`;
  $("mistakes").innerHTML = `0 <span>/ 5 MAX</span>`;
  $("charCount").textContent = "0";
  $("wordCount").textContent = `0 / ${state.words}`;
  $("resultOverlay").classList.add("hidden");
  $("resultOverlay").classList.remove("failed");
  $("startBtn").disabled = false;
  $("startBtn").textContent = "▶ START MISSION";

  renderTarget("");
}

function renderTarget(typedText) {
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < state.target.length; i++) {
    const span = document.createElement("span");
    span.textContent = state.target[i];

    if (i < typedText.length) {
      // Show red only AFTER the correct character is accepted.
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

  $("targetText").replaceChildren(fragment);
}

function startMission() {
  if (state.started && !state.finished) return;

  state.words = selectedWordCount();
  state.seconds = selectedTime();
  state.mode = $("modeSetting").value;
  state.caseMode = $("caseSetting").value;

  prepareMission();

  state.started = true;
  state.startTime = Date.now();

  $("typingInput").disabled = false;
  $("typingInput").focus();
  $("inputStatus").textContent = "ACTIVE";
  $("missionHint").textContent =
    "MISSION ACTIVE // Type the target exactly.";
  $("startBtn").disabled = true;
  $("startBtn").textContent = "MISSION RUNNING";

  state.timerId = window.setInterval(updateTimer, 100);
  renderTarget("");
}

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
  return $("typingInput").value;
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

  return Math.round((correct / 5) / (elapsedSeconds() / 60));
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

/* -------------------- TIMER -------------------- */

function updateTimer() {
  if (!state.started || state.finished) return;

  const elapsed = (Date.now() - state.startTime) / 1000;
  const remaining = Math.max(0, state.seconds - elapsed);

  $("timeLeft").innerHTML = `${Math.ceil(remaining)}<span>s</span>`;

  updateLiveStats();

  // Existing 5-mistake rule intentionally unchanged.
  if (state.mistakes > 5) {
    finishMission(false, "FAILED: MORE THAN 5 MISTAKES");
    return;
  }

  if (remaining <= 0) {
    const success =
      isTargetComplete(getTyped()) && state.mistakes <= 5;

    finishMission(
      success,
      success ? "MISSION COMPLETE" : "TIME EXPIRED"
    );
  }
}

function updateLiveStats() {
  const typed = getTyped();
  const wpm = getWpm();
  const accuracy = getAccuracy();

  const completedWords = typed.trim()
    ? typed.trim().split(/\s+/).length
    : 0;

  $("wpm").innerHTML = `${wpm} <span>WPM</span>`;
  $("accuracy").innerHTML = `${accuracy}<span>%</span>`;
  $("mistakes").innerHTML = `${state.mistakes} <span>/ 5 MAX</span>`;
  $("charCount").textContent = String(typed.length);
  $("wordCount").textContent =
    `${Math.min(completedWords, state.words)} / ${state.words}`;
}

/* -------------------- TYPING INPUT -------------------- */

// Block incorrect characters BEFORE they enter the typing input.
$("typingInput").addEventListener("keydown", (event) => {
  if (!state.started || state.finished) return;

  // Allow browser shortcuts, navigation and editing keys.
  if (
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    event.isComposing
  ) {
    return;
  }

  // Backspace and navigation keys are not character input.
  if (event.key === "Backspace" || event.key.startsWith("Arrow")) {
    return;
  }

  // Only handle printable single characters.
  if (event.key.length !== 1) return;

  const input = $("typingInput");
  const position = input.selectionStart ?? input.value.length;

  // This game types forward from the current end of the input.
  if (position !== input.value.length) return;

  const expectedChar = state.target[position];

  if (expectedChar === undefined) {
    event.preventDefault();
    return;
  }

  if (!compareChars(event.key, expectedChar)) {
    event.preventDefault();

    // Wrong key is counted, but NOT inserted into the input.
    state.totalKeys++;
    state.mistakes++;

    // Remember this position. Red appears only after correction.
    state.pendingErrorPositions.add(position);

    updateLiveStats();
    renderTarget(getTyped());

    // Existing 5-mistake rule intentionally unchanged.
    if (state.mistakes > 5) {
      finishMission(false, "FAILED: MORE THAN 5 MISTAKES");
    }
  }
});

// Prevent pasting text to bypass character-by-character checking.
$("typingInput").addEventListener("paste", (event) => {
  if (state.started && !state.finished) {
    event.preventDefault();
  }
});

// Handle accepted characters and mark corrected positions red.
$("typingInput").addEventListener("input", () => {
  if (!state.started || state.finished) return;

  const input = $("typingInput");
  const typed = getTyped();
  const previous = state.lastTyped;

  // Handle deletion/backspace.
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

  // Safety check for input methods that bypass keydown.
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

        if (state.mistakes > 5) {
          finishMission(false, "FAILED: MORE THAN 5 MISTAKES");
        }

        return;
      }

      // Correct character accepted.
      state.totalKeys++;

      // If this position had a previous wrong attempt,
      // show its red indication now.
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

  // Existing 5-mistake rule intentionally unchanged.
  if (state.mistakes > 5) {
    finishMission(false, "FAILED: MORE THAN 5 MISTAKES");
    return;
  }

  if (isTargetComplete(typed)) {
    const remaining =
      state.seconds - (Date.now() - state.startTime) / 1000;

    if (remaining > 0 && state.mistakes <= 5) {
      finishMission(true, "MISSION COMPLETE");
    } else {
      finishMission(false, "TIME EXPIRED");
    }
  }
});

/* -------------------- RESULTS -------------------- */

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

  $("typingInput").disabled = true;
  $("inputStatus").textContent = "LOCKED";
  $("startBtn").disabled = false;
  $("startBtn").textContent = "▶ START NEW MISSION";

  const overlay = $("resultOverlay");

  overlay.classList.remove("hidden");
  overlay.classList.toggle("failed", !success);

  $("resultWord").textContent = success ? "SUCCESS" : "FAILED";
  $("resultMessage").textContent = message;
  $("finalWpm").textContent = `${wpm} WPM`;
  $("finalScore").textContent = String(score);
  $("finalMistakes").textContent = String(state.mistakes);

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

  $("recordsStatus").textContent =
    "Mission record is being submitted...";

  publishScore(record).catch((error) => {
    console.error("Score publishing error:", error);

    $("recordsStatus").textContent =
      `Record not saved: ${error.message || "Unknown error"}`;
  });
}

$("startBtn").addEventListener("click", startMission);
$("resetBtn").addEventListener("click", prepareMission);

$("overlayRetry").addEventListener("click", () => {
  prepareMission();
  startMission();
});

/* -------------------- LOCAL HISTORY -------------------- */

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
    (best, row) => Math.max(best, Number(row[field]) || 0),
    0
  );
}

function updateTopStats() {
  $("bestWpm").innerHTML = `${bestLocal("wpm")} <i>WPM</i>`;
  $("bestScore").textContent = String(bestLocal("score"));

  $("recordBestWpm").innerHTML =
    `${bestLocal("wpm")} <span>WPM</span>`;

  $("recordBestScore").textContent = String(bestLocal("score"));
}

function renderHistory() {
  const tbody = $("historyBody");

  tbody.replaceChildren();

  if (!state.results.length) {
    const tr = document.createElement("tr");
    tr.innerHTML =
      '<td colspan="7" class="muted">No records yet.</td>';

    tbody.appendChild(tr);

    $("latestReport").innerHTML =
      '<p class="muted">No mission completed yet. Complete a mission to see your report.</p>';

    return;
  }

  const latest = state.results[0];

  $("latestReport").innerHTML = `
    <p class="eyebrow">// LATEST MISSION REPORT</p>
    <h2>MISSION REPORT</h2>
    <div class="metrics">
      <div class="metric"><small>SPEED</small><strong>${latest.wpm}<span> WPM</span></strong></div>
      <div class="metric"><small>SCORE</small><strong>${latest.score}</strong></div>
      <div class="metric"><small>ACCURACY</small><strong>${latest.accuracy}<span>%</span></strong></div>
      <div class="metric"><small>MISTAKES</small><strong>${latest.mistakes}</strong></div>
    </div>
    <p class="muted small">Words configured: ${latest.words} · Time used: ${latest.seconds}s · Mode: ${escapeHTML(latest.mode)}</p>
  `;

  state.results.forEach((record) => {
    const tr = document.createElement("tr");
    const date = new Date(record.date).toLocaleString();

    tr.innerHTML = `
      <td>${escapeHTML(date)}</td>
      <td>${record.words}</td>
      <td class="wpm-cell">${record.wpm}</td>
      <td>${record.accuracy}%</td>
      <td>${record.mistakes}</td>
      <td class="score-cell">${record.score}</td>
    `;

    tbody.appendChild(tr);
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

/* -------------------- SIGN IN / SIGN UP -------------------- */

function openAuthModal() {
  $("authModal").classList.remove("hidden");
  updateAuthModal();
}

function closeAuthModal() {
  $("authModal").classList.add("hidden");
}

function updateAuthModal() {
  const signedIn = Boolean(state.user);

  $("nameLabel").classList.toggle(
    "hidden",
    state.authMode !== "signup" || signedIn
  );

  $("playerName").classList.toggle(
    "hidden",
    state.authMode !== "signup" || signedIn
  );

  $("authForm").classList.toggle("hidden", signedIn);
  $("authModeBtn").classList.toggle("hidden", signedIn);
  $("signOutBtn").classList.toggle("hidden", !signedIn);

  $("googleSignInBtn")?.classList.toggle("hidden", signedIn);

  $("authTitle").innerHTML = signedIn
    ? `PLAYER <span class="green">SIGNED IN</span>`
    : state.authMode === "signup"
      ? `CREATE <span class="green">ACCOUNT</span>`
      : `SIGN <span class="green">IN</span>`;

  $("authSubmitBtn").textContent =
    state.authMode === "signup" ? "CREATE ACCOUNT" : "SIGN IN";

  let modalAvatar = $("modalProfileAvatar");

  if (signedIn) {
    if (!modalAvatar) {
      modalAvatar = document.createElement("div");
      modalAvatar.id = "modalProfileAvatar";
      modalAvatar.style.cssText =
        "display:flex;justify-content:center;margin:18px 0;";

      $("authTitle").insertAdjacentElement("afterend", modalAvatar);
    }

    modalAvatar.replaceChildren(
      createAvatar(state.profileName, state.avatarUrl, 64)
    );
  } else if (modalAvatar) {
    modalAvatar.remove();
  }

  $("authMessage").textContent = signedIn
    ? `Signed in as ${state.profileName || state.user.email}.`
    : (
      supabaseClient
        ? ""
        : "Add your Supabase URL and public key in script.js first."
    );
}

$("signInBtn").addEventListener("click", openAuthModal);
$("closeAuthBtn").addEventListener("click", closeAuthModal);

$("googleSignInBtn")?.addEventListener("click", async () => {
  if (!supabaseClient) {
    $("authMessage").textContent =
      "Supabase is not configured. Please check the project URL and public key.";
    return;
  }

  const googleButton = $("googleSignInBtn");
  googleButton.disabled = true;
  googleButton.textContent = "CONNECTING TO GOOGLE...";
  $("authMessage").textContent = "Redirecting to Google sign-in...";

  try {
    const redirectTo =
      `${window.location.origin}${window.location.pathname}`;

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
    $("authMessage").textContent =
      error.message || "Google sign-in could not be started.";

    googleButton.disabled = false;
    googleButton.textContent = "Sign in with Google";
  }
});

$("authModal").addEventListener("click", (event) => {
  if (event.target === $("authModal")) closeAuthModal();
});

$("authModeBtn").addEventListener("click", () => {
  state.authMode =
    state.authMode === "signin" ? "signup" : "signin";

  $("authMessage").textContent = "";
  updateAuthModal();
});

$("authForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!supabaseClient) {
    $("authMessage").textContent =
      "Supabase is not configured yet. Add your project URL and public key.";
    return;
  }

  const email = $("authEmail").value.trim();
  const password = $("authPassword").value;
  const displayName =
    $("playerName").value.trim() || email.split("@")[0];

  $("authMessage").textContent = "Please wait...";

  try {
    if (state.authMode === "signup") {
      const { data, error } = await supabaseClient.auth.signUp({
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
        $("authMessage").textContent =
          "Account created and signed in.";
      } else {
        $("authMessage").textContent =
          "Account request sent. Check your email to confirm, then sign in.";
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

      $("authMessage").textContent = "Signed in successfully.";
    }

    updateAuthButton();
    updateAuthModal();

    await loadLeaderboard();
  } catch (error) {
    $("authMessage").textContent =
      error.message || "Authentication failed.";
  }
});

/* -------------------- SAVE PLAYER PROFILE -------------------- */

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

/* -------------------- SIGN OUT -------------------- */

$("signOutBtn").addEventListener("click", async () => {
  if (supabaseClient) {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      $("authMessage").textContent = error.message;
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

/* -------------------- AUTH BUTTON -------------------- */

function updateAuthButton() {
  const button = $("signInBtn");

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

/* -------------------- SUPABASE SESSION -------------------- */

async function getCurrentUser() {
  if (!supabaseClient) {
    throw new Error("Supabase client is not initialized.");
  }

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

    state.avatarUrl =
      getUserAvatar(user) ||
      state.avatarUrl ||
      "";
  }

  return user;
}

async function initAuth() {
  if (!supabaseClient) {
    $("recordsStatus").textContent =
      "Shared leaderboard is not configured. Check your Supabase URL and public key.";
    return;
  }

  try {
    const user = await getCurrentUser();

    if (user) {
      try {
        const { data: profile, error } = await supabaseClient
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

        if (!profile || !profile.avatar_url || !profile.display_name) {
          await saveProfile(state.profileName);
        }
      } catch (error) {
        console.error("Profile load error:", error);
        $("authMessage").textContent =
          `Signed in, but profile issue: ${error.message}`;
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

    $("recordsStatus").textContent =
      `Authentication error: ${error.message}`;
  }
}

/* -------------------- SCORE PUBLISHING -------------------- */

async function publishScore(record) {
  if (!supabaseClient) {
    throw new Error("Supabase client is not initialized.");
  }

  const user = await getCurrentUser();

  if (!user) {
    $("recordsStatus").textContent =
      "Record saved locally, but you are not signed in. Please sign in.";

    throw new Error("No active Supabase login session. Please sign in again.");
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
    result: "SUCCESS",
    wpm: Number(record.wpm) || 0,
    score: Number(record.score) || 0,
    accuracy: Number(record.accuracy) || 0,
    mistakes: Number(record.mistakes) || 0,
    words: Number(record.words) || 0,
    created_at: record.date || new Date().toISOString()
  };

  console.log("SIGMA KEY: Submitting mission record:", {
    user_id: scorePayload.user_id,
    wpm: scorePayload.wpm,
    score: scorePayload.score,
    accuracy: scorePayload.accuracy,
    mistakes: scorePayload.mistakes,
    words: scorePayload.words
  });

  const { data, error } = await supabaseClient
    .from("sigma_scores")
    .insert(scorePayload)
    .select();

  if (error) {
    throw new Error(`Score insert failed: ${error.message}`);
  }

  console.log("SIGMA KEY: Record successfully saved:", data);

  $("recordsStatus").textContent =
    "Your mission record has been saved to shared records.";

  await loadLeaderboard();

  return data;
}

/* -------------------- SHARED TOP 100 RECORDS -------------------- */

async function loadLeaderboard() {
  if (!supabaseClient) {
    $("recordsStatus").textContent =
      "Supabase setup required. Local results are available in the Results tab.";
    return;
  }

  $("recordsStatus").textContent = "Loading Top 100 records...";

  const tbody = $("recordsBody");

  tbody.innerHTML =
    '<tr><td colspan="5" class="muted">Loading records...</td></tr>';

  try {
    const { data: ranked, error: scoreError } = await supabaseClient
      .from("sigma_scores")
      .select("user_id, wpm, score, accuracy, mistakes, words, created_at")
      .order("score", { ascending: false })
      .order("wpm", { ascending: false })
      .order("created_at", { ascending: true })
      .limit(100);

    if (scoreError) throw scoreError;

    $("recordCount").textContent = String(ranked?.length || 0);
    tbody.replaceChildren();

    if (!ranked || !ranked.length) {
      tbody.innerHTML =
        '<tr><td colspan="5" class="muted">No shared records yet.</td></tr>';

      $("recordsStatus").textContent =
        "No shared records yet. Complete a mission while signed in.";

      return;
    }

    const userIds = [
      ...new Set(ranked.map((row) => row.user_id).filter(Boolean))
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
      profiles.map((profile) => [
        profile.user_id,
        {
          name: profile.display_name || "Player",
          avatar: profile.avatar_url || ""
        }
      ])
    );

    ranked.forEach((row, index) => {
      const tr = document.createElement("tr");

      const profile = profileMap.get(row.user_id) || {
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
        createAvatar(profile.name, profile.avatar, 30)
      );

      const playerName = document.createElement("span");
      playerName.textContent = profile.name;
      playerLayout.appendChild(playerName);

      playerCell.appendChild(playerLayout);

      const wpmCell = document.createElement("td");
      wpmCell.className = "wpm-cell";
      wpmCell.textContent = String(Number(row.wpm) || 0);

      const scoreCell = document.createElement("td");
      scoreCell.className = "score-cell";
      scoreCell.textContent = String(Number(row.score) || 0);

      const accuracyCell = document.createElement("td");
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

    $("recordsStatus").textContent =
      `Showing the Top ${ranked.length} individual records.`;
  } catch (error) {
    console.error("Leaderboard error:", error);

    $("recordsStatus").textContent =
      `Could not load records: ${error.message || "Check Supabase setup and policies."}`;

    tbody.innerHTML =
      '<tr><td colspan="5" class="muted">Records could not be loaded.</td></tr>';
  }
}

$("refreshRecordsBtn").addEventListener("click", loadLeaderboard);

/* -------------------- INITIALIZE -------------------- */

function initialize() {
  state.words = selectedWordCount();
  state.seconds = selectedTime();
  state.mode = $("modeSetting").value;
  state.caseMode = $("caseSetting").value;

  prepareMission();
  renderHistory();
  updateTopStats();
  updateAuthButton();
  initAuth();
}

initialize();
