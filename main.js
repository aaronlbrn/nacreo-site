// Nacreo — site de présentation : langue FR/EN, démo de l'island, apparitions.

// Lien de téléchargement : à changer ici seulement.
const DOWNLOAD_URL = "https://github.com/aaronlbrn/nacreo-site/releases/download/v2.4.2/Nacreo_2.4.2_x64-setup.exe";

const EN = {
  skip: "Skip to content",
  navLabel: "Sections",
  navAgents: "AI agents",
  navDesk: "Desktop",
  navWall: "Wallpaper",
  navCalm: "Quiet",
  navInstall: "Install",
  langLabel: "Language",
  ctaShort: "Download",
  eyebrow: "Windows 10 and 11 · version 2.4",
  h1: "The Dynamic Island<br><span class=\"nacre\">for Windows.</span>",
  lead: "Nacreo sits at the top of your screen. Approve what Claude Code, Codex or Antigravity want to do without going back to the terminal, and keep your music, lyrics, clipboard and volume one hover away.",
  cta: "Download for Windows",
  ctaDemo: "Try the island",
  heroMeta: "Free · .exe or .msi installer · English, French, German, Spanish, Chinese",
  dWorking: "Editing App.tsx",
  dCommand: "Command",
  dCmdDesc: "Install the test dependencies",
  dDeny: "Deny",
  dAlways: "Always",
  dAllow: "Allow",
  dAllowed: "Allowed",
  dDemoNote: " · demo, nothing is sent",
  dLyric: "And the city lights up under my feet",
  dDone: "Task done",
  dDoneSub: " · 3 tests added, all green",
  dTermWait: "… waiting for the island",
  dTermPrompt: "add tests for the cart",
  statesLabel: "Island states",
  sWorking: "Activity",
  sApprove: "Approval",
  sDone: "Done",
  sMusic: "Music",
  sAuto: "Auto-play",
  stageHint: "Click “Allow” or “Deny”: this is exactly the card you'll see.",
  agKicker: "For AI agents",
  agTitle: "Your agents ask. You answer from the top.",
  agLead: "When an agent wants to run a command or edit a file, the request drops into the island with the command, file or tool. Deny, Always, Allow: one click, and your terminal keeps the focus.",
  agCC: "Terminal, VS Code, JetBrains and the Code tab of Claude Desktop.",
  agCC1: "Allow, Always, Deny",
  agActivity: "Activity and task done",
  agCD: "Chat and Cowork, read through Windows accessibility, in every language it ships in.",
  agCD1: "Your click presses the real button",
  agCX: "OpenAI's CLI, connected through its hooks.",
  agCX1: "Allow, Deny",
  agAG: "Google's app, IDE and CLI.",
  agAG1: "Approval for commands",
  altApprove: "Nacreo approval card: the npm install command, with Deny, Terminal, Always and Allow buttons.",
  f1t: "Several sessions at once",
  f1d: "Requests line up in a queue (1 / 3…), with a bar showing the time left.",
  f2t: "Your subscription usage",
  f2d: "How much of Claude, Codex and Antigravity you've used: the 5-hour window, the week, the reset time.",
  f3t: "Everything stays on your PC",
  f3d: "HTTP hooks to 127.0.0.1, no script to install. Island closed: the agent carries on as usual.",
  flowLabel: "How it works",
  flow1: "Your agent",
  flow2: "request",
  flow3: "your click",
  flow4: "allow / deny",
  dkKicker: "For your desktop",
  dkTitle: "Everything you check ten times a day, in one place.",
  dkLead: "Hover the island and a tabbed card opens. It closes when the mouse leaves.",
  bMusicT: "Music and synced lyrics",
  bMusicD: "Cover, controls, progress bar. Lyrics scroll line by line, sometimes word by word; click a line to jump to it. <a href=\"#fond\">They can even animate your wallpaper.</a>",
  wKicker: "Animated wallpaper",
  wTitle: "Your music becomes your wallpaper.",
  wLead: "A nebula replaces your desktop background, behind your icons. While music plays, the lyrics land word by word, lyric-edit style, and the image pulses on the bass in the colours of the cover art.",
  wAlt: "Nacreo's animated wallpaper: the word “glow” in big glowing pink letters over a purple nebula.",
  wPlay: "Play the animation",
  wCaption: "Nacreo's real wallpaper, running live in this page, on a song and lyrics made up for the demo.",
  wStylesLabel: "Lyrics style",
  wsAuto: "Auto",
  wsBig: "Big words",
  wsType: "Typewriter",
  wsPill: "Pill",
  wsCollage: "Collage",
  wsSearch: "Search bar",
  wsMessage: "Message",
  wsCall: "Incoming call",
  wsTape: "Tape",
  wsReel: "Reel",
  w1t: "Ten lyric styles",
  w1d: "By default the style changes on every line. You can lock one, or have it change on strong words: a bass hit, a long word.",
  w2t: "Every word on time",
  w2d: "With word-timed lyrics, each word lands at its exact moment. Otherwise they're placed by their syllables.",
  w3t: "Easy on your PC",
  w3d: "Pauses as soon as a maximised window covers the screen, stops during games, 30 frames/s on battery, and your normal wallpaper returns after 15 s without music.",
  wFrameTitle: "Animated wallpaper demo",
  wNoGL: "Nacreo's wallpaper, captured from the app. Your browser has WebGL turned off, so the live demo can't run here.",
  ly1: "We drove without knowing where",
  ly2: "And the city lights up under my feet",
  ly3: "The neon counts the hours",
  ly4: "Until the morning",
  bTabsT: "One card, nine tabs",
  tAgents: "Agents",
  tMusic: "Music",
  tDiscord: "Discord",
  tClip: "Clipboard",
  tVolume: "Volume",
  tStats: "Stats",
  tUsage: "Usage",
  tQR: "QR code",
  tShelf: "Shelf",
  altTabs: "Volume tab of the card: audio output and one slider per app.",
  bClipT: "Clipboard",
  bClipD: "Text, links, images and files. One click to copy again, a pin to keep.",
  bShelfT: "Shelf",
  bShelfD: "Drop files on the island, drag them later to Explorer, Discord or a browser.",
  bSearchT: "Spotlight-style search",
  bSearchD: "<kbd>Alt</kbd> + <kbd>Space</kbd>: apps, files, actions, clipboard, maths and the web, in a glass bar.",
  altSearch: "Nacreo search bar: typing “spo” suggests Spotify and a web search.",
  bDockT: "Another taskbar",
  bDockD: "Windows 11 style or a macOS-style dock, with live window previews. One click to get the Windows taskbar back.",
  dockLabel: "Dock style",
  dockWin: "Windows 11",
  altTaskbar: "Nacreo's Windows 11 style bar.",
  altDock: "Nacreo's macOS-style dock.",
  bWidgetsT: "Desktop widgets",
  bWidgetsD: "Clock, weather, music, pomodoro, photos, audio spectrum, batteries, football scores, F1, tennis, transit.",
  altWidgets: "Six Nacreo widgets: clock, weather, football score, pomodoro, audio spectrum and batteries.",
  bThemesT: "Nine themes, live",
  bThemesD: "Glass tinted by your wallpaper, Graphite, Midnight, Aurora, Ember, Lime, Raspberry, Pure black for OLED and Paper, the light theme. Floating pill or notch.",
  th1: "Glass", th2: "Graphite", th3: "Midnight", th4: "Aurora", th5: "Ember",
  th6: "Lime", th7: "Raspberry", th8: "Pure black", th9: "Paper",
  cKicker: "Quiet by default",
  cTitle: "There when it matters. Invisible the rest of the time.",
  c1t: "A 5 px bar",
  c1d: "At rest, the island folds into a thin bar that lets clicks through. Its colour tells the state: orange while the agent works, yellow when it waits for you, green for music.",
  c2t: "Steps aside for games",
  c2d: "Full-screen game, full-screen video, Steam, Epic or Riot: the island goes quiet. Only approvals still come through.",
  c3t: "Never steals your keyboard",
  c3d: "The island never takes focus: your typing stays in the terminal while you click.",
  c4t: "In your language",
  c4d: "English, French, German, Spanish and Chinese. It follows your Windows language.",
  iKicker: "Install",
  iTitle: "Ready in a minute.",
  iLead: "A guided tour opens on first launch. The installer keeps your settings from the old Windows Island.",
  s1t: "Download the installer",
  s1d: ".exe or .msi, from the latest release.",
  s2t: "Launch Nacreo",
  s2d: "A spark appears at the top of the screen.",
  s3t: "Install the hooks",
  s3d: "Hover the island, click Install. Your existing hooks are kept, with a backup.",
  s4t: "Restart your sessions",
  s4d: "Claude Code, Codex or Antigravity now go through the island. Updates arrive on their own.",
  fTitle: "Give your Windows an island.",
  ctaGithub: "All versions",
  fMeta: "Windows 10 and 11 · x64",
  footNote: "Nacreo is not affiliated with Apple, Anthropic, OpenAI or Google. Names mentioned belong to their owners.",
  // texts set from JS
  _title: "Nacreo · The Dynamic Island for Windows",
  _desc: "Nacreo puts a Dynamic Island at the top of your Windows screen: approve Claude Code, Codex or Antigravity without going back to the terminal, and keep your music, lyrics, clipboard and volume one hover away.",
  _answers: { allow: "Allowed", always: "Always allowed", deny: "Denied", terminal: "Sent back to the terminal" },
  _term: { allow: "✓ allowed from the island", always: "✓ always allowed", deny: "✗ denied from the island", terminal: "→ answer in the terminal" },
  _lyrics: ["We drove without knowing where", "And the city lights up under my feet", "The neon counts the hours", "Until the morning"],
};

const FR_JS = {
  _answers: { allow: "Autorisé", always: "Toujours autorisé", deny: "Refusé", terminal: "Renvoyé au terminal" },
  _term: { allow: "✓ autorisé depuis l'island", always: "✓ toujours autorisé", deny: "✗ refusé depuis l'island", terminal: "→ réponds dans le terminal" },
  _lyrics: ["On roulait sans savoir où", "Et la ville s'allume sous mes pas", "Les néons comptent les heures", "Jusqu'au matin"],
  altDock: "Dock façon macOS de Nacreo.",
  wFrameTitle: "Démo du fond d'écran animé",
  wNoGL: "Le fond d'écran de Nacreo, capturé dans l'appli. Ton navigateur a WebGL désactivé\u00a0: la démo en direct ne peut pas tourner ici.",
};

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const dockImg = document.getElementById("dockImg");
let dockKind = "taskbar";

/* ---------------- Langue ---------------- */

// Le français est dans le HTML : on le relève au chargement pour pouvoir y revenir.
const FR = { ...FR_JS };
document.querySelectorAll("[data-i18n]").forEach((el) => { FR[el.dataset.i18n] ??= el.textContent; });
document.querySelectorAll("[data-i18n-html]").forEach((el) => { FR[el.dataset.i18nHtml] ??= el.innerHTML; });
document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
  const [attr, key] = el.dataset.i18nAttr.split(":");
  FR[key] ??= el.getAttribute(attr);
});
FR._title = document.title;
FR._desc = document.querySelector('meta[name="description"]').content;

let lang = "fr";
const t = (key) => (lang === "en" ? EN : FR)[key] ?? FR[key];

function setLang(next) {
  lang = next === "en" ? "en" : "fr";
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    const [attr, key] = el.dataset.i18nAttr.split(":");
    el.setAttribute(attr, t(key));
  });
  document.title = t("_title");
  document.querySelector('meta[name="description"]').content = t("_desc");
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  syncDockAlt();
  // Toujours enregistrée : le fond d'écran (wallpaper/) lit cette clé, sinon il suivrait la
  // langue du navigateur (site forcé en français par ?lang=fr dans un navigateur anglais).
  try { localStorage.setItem("nacreo-lang", lang); } catch {}
  // On le relance dans la langue choisie.
  document.dispatchEvent(new Event("nacreo-lang"));
}

document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

let saved = null;
try { saved = localStorage.getItem("nacreo-lang"); } catch {}
const initial = new URLSearchParams(location.search).get("lang") || saved || (navigator.language || "fr").slice(0, 2);
if (initial === "en" || (initial !== "fr" && !saved)) setLang("en");
else try { localStorage.setItem("nacreo-lang", "fr"); } catch {} // la page est déjà en français

document.querySelectorAll("[data-download]").forEach((a) => { a.href = DOWNLOAD_URL; });

/* ---------------- Démo de l'island ---------------- */

const island = document.getElementById("island");
const stage = document.getElementById("demo");
const autoBtn = document.getElementById("autoplay");
const answerText = document.getElementById("answerText");
const termLine = stage.querySelector('[data-i18n="dTermWait"]');
const lyricEl = island.querySelector(".lyric");
const states = [...island.querySelectorAll(".st")];
const gotoBtns = [...stage.querySelectorAll("[data-goto]")];

const DURATION = { working: 2600, approve: 6500, answered: 2200, done: 3200, music: 6400 };
const NEXT = { working: "approve", approve: "done", answered: "done", done: "music", music: "working" };
island.style.setProperty("--approve-ms", DURATION.approve + "ms");

let current = "approve";
let timer = 0;
let lyricTimer = 0;
let autoplay = !reduceMotion;
let hovering = false;
let visible = true;

// Un live region à part : seules les actions de la personne sont annoncées, pas le défilement auto.
const status = document.createElement("p");
status.setAttribute("role", "status");
status.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap";
stage.appendChild(status);

function show(state) {
  current = state;
  island.dataset.state = state;
  for (const el of states) el.inert = !el.classList.contains("st-" + state);
  const btnState = state === "answered" ? "approve" : state;
  gotoBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.goto === btnState)));
  if (state === "approve") termLine.textContent = t("dTermWait");

  island.classList.remove("timing");
  if (state === "approve" && running()) { void island.offsetWidth; island.classList.add("timing"); }

  clearInterval(lyricTimer);
  if (state === "music") {
    const lines = t("_lyrics");
    let i = 1;
    lyricEl.textContent = lines[i];
    if (!reduceMotion) lyricTimer = setInterval(() => { i = (i + 1) % lines.length; lyricEl.textContent = lines[i]; }, 1600);
  }
  schedule();
}

const running = () => autoplay && !hovering && visible && !document.hidden;

function schedule() {
  clearTimeout(timer);
  if (current === "answered") { timer = setTimeout(() => show(NEXT.answered), DURATION.answered); return; }
  if (!running()) { island.classList.remove("timing"); return; }
  timer = setTimeout(() => show(NEXT[current]), DURATION[current]);
}

function resume() {
  if (current === "approve" && running() && !island.classList.contains("timing")) { void island.offsetWidth; island.classList.add("timing"); }
  schedule();
}

island.querySelectorAll("[data-answer]").forEach((b) => b.addEventListener("click", () => {
  const a = b.dataset.answer;
  answerText.textContent = t("_answers")[a];
  termLine.textContent = t("_term")[a];
  status.textContent = t("_answers")[a];
  show("answered");
}));

gotoBtns.forEach((b) => b.addEventListener("click", () => show(b.dataset.goto)));

autoBtn.addEventListener("click", () => {
  autoplay = !autoplay;
  autoBtn.setAttribute("aria-pressed", String(autoplay));
  autoplay ? resume() : schedule();
});
autoBtn.setAttribute("aria-pressed", String(autoplay));

// Pause pendant le survol ou le focus clavier : on ne retire pas une carte sous la souris.
const screen = stage.querySelector(".screen");
screen.addEventListener("pointerenter", () => { hovering = true; schedule(); });
screen.addEventListener("pointerleave", () => { hovering = false; resume(); });
island.addEventListener("focusin", () => { hovering = true; schedule(); });
island.addEventListener("focusout", () => { hovering = false; resume(); });
document.addEventListener("visibilitychange", () => resume());
new IntersectionObserver(([e]) => { visible = e.isIntersecting; resume(); }, { threshold: 0.2 }).observe(stage);

show("approve");

/* ---------------- Dock : Windows 11 / macOS ---------------- */

function syncDockAlt() {
  if (!dockImg) return;
  dockImg.alt = dockKind === "dock" ? t("altDock") : t("altTaskbar");
}
document.querySelectorAll("[data-dock]").forEach((b) => b.addEventListener("click", () => {
  dockKind = b.dataset.dock;
  document.querySelectorAll("[data-dock]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  dockImg.dataset.i18nAttr = dockKind === "dock" ? "alt:altDock" : "alt:altTaskbar";
  dockImg.style.opacity = "0";
  setTimeout(() => { dockImg.src = `assets/${dockKind}.webp`; syncDockAlt(); dockImg.style.opacity = "1"; }, reduceMotion ? 0 : 180);
}));
new Image().src = "assets/dock.webp";

/* ---------------- Fond d'écran animé ---------------- */

// Le vrai fond d'écran de l'appli (wallpaper/), monté seulement quand il est à l'écran :
// hors de l'écran, l'iframe est retirée et la chanson reprend où elle en était.
const desk = document.getElementById("wallDesk");
const wallFrame = document.getElementById("wallFrame");
const wallPlay = document.getElementById("wallPlay");
const wallBtns = [...document.querySelectorAll("[data-wstyle]")];
let wallStyle = "line", wallOffset = 4.2, wallStart = 0, wallOn = false, wallSeen = false, wallAllowed = !reduceMotion;
// Le fond dessine sa nébuleuse en WebGL : sans WebGL, on garde l'image fixe plutôt qu'un cadre noir.
const hasGL = (() => { try { return !!document.createElement("canvas").getContext("webgl"); } catch { return false; } })();
if (!hasGL) {
  wallAllowed = false;
  document.querySelector(".wall-styles").hidden = true;
  const cap = document.querySelector(".wall-stage figcaption");
  cap.dataset.i18n = "wNoGL";
  cap.textContent = t("wNoGL");
}

function wallMount() {
  if (wallOn || !wallAllowed || !wallSeen) return;
  wallOn = true;
  const f = document.createElement("iframe");
  f.src = `wallpaper/index.html?style=${wallStyle}&t=${(wallOffset % 66).toFixed(1)}&fps=30${reduceMotion ? "&intensity=0" : ""}`;
  f.title = t("wFrameTitle");
  f.tabIndex = -1;
  f.setAttribute("aria-hidden", "true");
  f.addEventListener("load", () => setTimeout(() => desk.classList.add("live"), 250));
  wallFrame.replaceChildren(f);
  wallStart = performance.now();
}
function wallUnmount() {
  if (!wallOn) return;
  wallOffset += (performance.now() - wallStart) / 1000;
  wallOn = false;
  desk.classList.remove("live");
  wallFrame.replaceChildren();
}

wallPlay.hidden = wallAllowed || !hasGL;
wallPlay.addEventListener("click", () => { wallAllowed = true; wallPlay.hidden = true; wallMount(); });
wallBtns.forEach((b) => b.addEventListener("click", () => {
  wallStyle = b.dataset.wstyle;
  wallBtns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  wallAllowed = true; wallPlay.hidden = true;
  wallUnmount(); wallMount();
}));
new IntersectionObserver(([e]) => { wallSeen = e.isIntersecting; wallSeen ? wallMount() : wallUnmount(); }, { rootMargin: "120px 0px" }).observe(desk);
document.addEventListener("nacreo-lang", () => { if (wallOn) { wallUnmount(); wallMount(); } });

/* ---------------- Apparitions au défilement ---------------- */

if (!reduceMotion && "IntersectionObserver" in window) {
  const groups = [".sec-head", ".wall-stage", ".wall-facts li", ".agent", ".split > *", ".flow", ".tile", ".calm-item", ".steps li", ".final-in"];
  const els = document.querySelectorAll(groups.join(","));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { rootMargin: "0px 0px -8% 0px" });
  els.forEach((el) => {
    const siblings = [...el.parentElement.children].filter((c) => c.matches(groups.join(",")));
    el.style.setProperty("--d", Math.min(siblings.indexOf(el), 5) * 60 + "ms");
    el.classList.add("reveal");
    io.observe(el);
  });
}
