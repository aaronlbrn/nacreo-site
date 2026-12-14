// Nacreo — site de présentation : langue FR/EN, démo de l'island, apparitions.

// Lien de téléchargement : à changer ici seulement.
const DOWNLOAD_URL = "https://github.com/aaronlbrn/nacreo-site/releases/latest/download/Nacreo-setup.exe";

const EN = {
  // Captures du guide
  gImgTour: "assets/guide/tour-en.webp",
  gAltTour: "First step of the guided tour: “Welcome to Nacreo”.",
  gCapTour: "The guided tour opens on first launch.",
  gImgGen: "assets/guide/general-en.webp",
  gAltGen: "Settings › General: Start Nacreo with Windows, Search for an update, Install updates automatically.",
  gCapGen: "Settings › General: startup and updates.",
  gImgAgents: "assets/guide/agents-en.webp",
  gAltAgents: "Settings › Claude and agents: connected agents, with Reinstall and Remove buttons.",
  gCapAgents: "Settings › Claude and agents: hook status, and the buttons to reinstall or remove them.",
  gCapApprove: "A Claude Code request, with its four buttons.",
  gCapTabs: "The Volume tab of the card.",
  gCapSearch: "Alt + Space, then a few letters.",
  gCapTaskbar: "The Windows 11 style. The macOS-style dock is in the same menu.",
  gImgWidgets: "assets/guide/widgets-en.webp",
  gAltWidgets: "Widgets window: clock, weather, now playing and batteries, each with its own switch.",
  gCapWidgets: "The widgets window: one switch per widget.",
  gImgDiag: "assets/guide/diag-en.webp",
  gAltDiag: "Settings › Diagnostics: three things to fix, each with its button (Restart, Reopen, Relaunch).",
  gCapDiag: "Settings › Diagnostics: what's wrong, and the button that fixes it.",
  // Guide et FAQ
  gI0: "Nacreo runs on 64-bit Windows 10 and 11. It's free.",
  gI1: "<b>Download the installer.</b> The Download button gets the latest .exe; the .msi is under <a href=\"https://github.com/aaronlbrn/nacreo-site/releases\">all versions</a>.",
  gI2: "<b>Run it.</b> Windows may show “Windows protected your PC” because the installer isn't signed with a paid certificate yet. Click <i>More info</i>, then <i>Run anyway</i>.",
  gI3: "<b>A sparkle appears at the top of the screen.</b> A guided tour shows you around in a minute: arrow keys move between steps, Esc closes it.",
  gI4t: "Open the settings",
  gI4: "Click the Nacreo icon in the notification area (sometimes under the ^ arrow), then <b>Settings…</b> You can also type “settings” in the search (<kbd>Alt</kbd> + <kbd>Space</kbd>). <kbd>Ctrl</kbd> + <kbd>F</kbd> finds a setting by name, and three profiles set everything at once: <i>Essential</i>, <i>Full</i> and <i>Saver</i>.",
  gI5t: "Updates",
  gI5: "When it starts, Nacreo checks for a new version and lets you know. Install it from <b>Settings</b> › <b>General</b> › <b>Check for updates</b>. Tick <i>Install updates automatically</i> to stop thinking about it. Your settings are kept.",
  gI6t: "Starting with Windows",
  gI6: "Nacreo starts with Windows. To change that: <b>Settings</b> › <b>General</b> › <b>Start Nacreo with Windows</b>. To see the guided tour again: icon menu, <b>Guided tour</b>.",
  gI7: "Coming from Windows Island? The installer removes the old app and keeps your settings, your hooks and start-with-Windows.",
  gA0: "Nacreo sees what your agents are doing through hooks: a few lines added to their settings that notify the island on your PC (127.0.0.1). Nothing goes over the internet.",
  gA1: "<b>Hover the island and click Install.</b> Or: <b>Settings</b> › <b>Claude and agents</b> › <b>Connect</b>.",
  gA2: "<b>Restart your sessions</b> of Claude Code, Codex or Antigravity. That's it.",
  gA3: "Nacreo connects Claude Code, plus Codex and Antigravity if they're on your PC. Your existing hooks are kept, with a backup.",
  gA4t: "Agent by agent",
  gA5: "Terminal, VS Code, JetBrains and the Code tab of Claude Desktop. Nothing else to do.",
  gA6: "The first time it starts after setup, Codex asks you to accept the new hooks with <code>/hooks</code>. Accept them once.",
  gA7: "The island steps in on commands. <i>Allow</i> runs them, <i>Deny</i> blocks them, <i>Antigravity</i> lets the app decide with its own settings.",
  gA8: "Chat and Cowork: nothing to install. Nacreo reads its approval buttons through Windows accessibility, and your click presses the real button.",
  gA9t: "The four buttons",
  gA10: "<b>Allow</b>: this action, once.",
  gA11: "<b>Always</b>: allows it and adds the rule Claude Code suggests, so you don't have to approve it again.",
  gA12: "<b>Deny</b>: the agent gets the refusal.",
  gA13: "<b>Terminal</b>: lets the usual prompt show in the terminal.",
  gA14: "With no answer after 2 minutes, control goes back to the terminal. Several requests at once line up in a queue (1 / 3…).",
  gD1t: "The 5 px bar",
  gD1: "At rest, the island folds into a thin bar at the very top of the screen that lets clicks through. Its colour tells the state: grey at rest, orange while an agent works, yellow when it waits for you, green for music. To bring it down, rest the mouse at the very top of the screen for a moment. Approvals and notifications come down on their own.",
  gD2t: "Gestures",
  gD2: "Hold the left button on the pill and drag: left or right to switch between activities (music, agent, match…), down to keep it expanded, up to tuck it away.",
  gD3t: "The tabbed card",
  gD3: "Click the island: a card opens with Agents, Music, Clipboard, Volume, Usage and Shelf. It closes when the mouse leaves. Stats and QR code are turned on in <b>Settings</b> › <b>Island</b>; Discord needs a small Discord app of your own, in <b>Settings</b> › <b>Advanced</b> › <b>Discord</b>.",
  gD4t: "Search",
  gD4: "<kbd>Alt</kbd> + <kbd>Space</kbd> opens a bar in the middle of the screen: apps, files, Windows actions, clipboard, maths (<code>12*3.5</code>) and web search. Arrows to pick, <kbd>Enter</kbd> to open, <kbd>Tab</kbd> to switch category, <kbd>Esc</kbd> to close.",
  gD5t: "Replace the taskbar",
  gD5: "<b>Settings</b> › <b>Taskbar</b> › <b>Replace the Windows taskbar</b>, then pick a style: Windows 11 or a macOS-style dock. To get the Windows taskbar back: right-click Nacreo's Start button, <i>Turn off the dock</i>, or quit Nacreo.",
  gD6t: "Widgets",
  gD6: "Icon menu, <b>Desktop widgets…</b>, or “widgets” in the search. Turn on the ones you want. On the desktop, hold the left button to move one; right-click for its size and settings (city, team, stop…).",
  gD7t: "The animated wallpaper",
  gD7: "<b>Settings</b> › <b>Music</b> › <b>Music-driven animated wallpaper</b>. It pauses behind a maximised window, stops during games, and your normal wallpaper comes back after 15 s without music.",
  gD8t: "Themes and shape",
  gD8: "<b>Settings</b> › <b>Appearance</b>: nine themes, floating pill or notch, size from 85 to 125%. Everything applies right away.",
  gT1q: "I can't see the island",
  gT1a: "At rest it's a thin 5 px bar at the very top: rest the mouse on it for a moment. It also hides during a game or a full-screen video. With several screens, check <b>Settings</b> › <b>Island</b> › <b>Screen</b>. If Nacreo is closed, start it again from the Start menu.",
  gT2q: "My agent doesn't go through the island",
  gT2a: "Open <b>Settings</b> › <b>Diagnostics</b>: Nacreo shows which agents it found and whether their hooks are installed, with a <i>Connect</i> button. Then restart the agent's session. For Codex, accept the hooks with <code>/hooks</code>. If the local server is flagged (port taken by another app), click <i>Restart</i>.",
  gT3q: "Lyrics don't show, or they're the wrong ones",
  gT3a: "Lyrics come from lrclib.net. There are none for what plays in a browser, nor for a song that can't be found or an instrumental. If they're wrong, the <i>Wrong lyrics</i> button at the bottom of the Music tab drops them for that song.",
  gT4q: "The Windows taskbar is gone",
  gT4a: "Nacreo's bar is replacing it. To get it back: right-click Nacreo's Start button, <i>Turn off the dock</i>, or quit Nacreo. If Nacreo was force-closed, it comes back on its own 2 seconds later. As a last resort, restart Windows Explorer from Task Manager.",
  gT5q: "The animated wallpaper doesn't show",
  gT5a: "That's expected while it's paused: no music for 15 s, behind a maximised window or during a game. Otherwise, <b>Settings</b> › <b>Diagnostics</b>, <i>Reopen</i> button.",
  gT6q: "Report a problem",
  gT6a: "<b>Settings</b> › <b>Diagnostics</b> › <b>Report a problem</b>: describe what happened and Nacreo adds its version, the Windows version and the end of its log, with your personal folders masked. <i>Open on GitHub</i> prepares an issue: nothing is sent until you send it yourself. You can also <a href=\"https://github.com/aaronlbrn/nacreo-site/issues/new\">open an issue</a> directly.",
  gU1t: "Remove only the hooks",
  gU1: "<b>Settings</b> › <b>Claude and agents</b> › <b>Remove</b>. Your agents go back to their previous settings, and Nacreo stays installed.",
  gU2t: "Uninstall Nacreo",
  gU2: "Windows Settings › Apps, then Nacreo in the list › <b>Uninstall</b>. The uninstaller stops Nacreo, gives the Windows taskbar back, removes the hooks from Claude Code, Codex and Antigravity, and turns off start-with-Windows.",
  gU3: "Your settings, clipboard history and shelf stay in <code>%APPDATA%\\Nacreo</code>. Delete that folder to erase everything.",
  gS1: "Install",
  gS2: "Connect your agents",
  gS3: "Everyday use",
  gS4: "Troubleshooting",
  gS5: "Uninstall",
  gTitle: "Getting started with Nacreo",
  gLead: "Install the app, connect your agents, use it every day, and what to do if something's off.",
  gToc: "Contents",
  gEnd: "A question that isn't here?",
  gTocLabel: "Guide contents",
  gAsk: "Ask on GitHub",
  _gTitle: "Nacreo guide · Install, connect, troubleshoot",
  _gDesc: "The Nacreo guide: install the app, connect Claude Code, Codex, Antigravity and Claude Desktop, use it every day, troubleshoot and uninstall.",
  fq1: "Is it really free?",
  fa1: "Yes. No account, no subscription, no ads.",
  fq2: "Windows says “Windows protected your PC”. Is that normal?",
  fa2: "Yes: the installer isn't signed with a paid certificate yet. Click <i>More info</i>, then <i>Run anyway</i>.",
  fq3: "Does my data leave my PC?",
  fa3: "Your agents' requests stay on your PC (127.0.0.1), as do your clipboard and shelf. Only the song title goes out, to find its lyrics, plus the update check and what your widgets need (a city for the weather, a team for scores). Lyrics can be turned off in the settings.",
  fq4: "Does it slow down my games?",
  fa4: "The island hides during games, the animated wallpaper stops, and readings (stats, batteries) pause. Only your agents' approvals still come through.",
  fq5: "What if I close Nacreo while an agent is working?",
  fa5: "The agent carries on as usual: requests go back to the terminal. If you stop using Nacreo, remove the hooks in the settings.",
  fq6: "How do I uninstall it?",
  fa6: "Windows Settings › Apps › Nacreo › Uninstall. The uninstaller gives the Windows taskbar back and removes the hooks from your agents.",
  fqTitle: "Frequently asked questions",
  fqMore: "The full guide: install, connect, troubleshoot",
  navGuide: "Guide",
  skip: "Skip to content",
  langLabel: "Language",
  ctaShort: "Download",
  eyebrow: "Windows 10 and 11 · version 2.4",
  h1: "The Dynamic Island<br>for Windows",
  lead: "Approve Claude Code, Codex or Antigravity from the top of your screen, without going back to the terminal. Your music, lyrics and clipboard stay one hover away.",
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
  agTitle: "Approve your AI agents without leaving what you're doing",
  agLead: "When an agent wants to run a command or edit a file, the request drops into the island. One click, and your terminal keeps the focus.",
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
  dkTitle: "Music, search, widgets and taskbar",
  dkLead: "Hover the island and a tabbed card opens. It closes when the mouse leaves.",
  bMusicT: "Music and synced lyrics",
  bMusicD: "Cover, controls, progress bar. Lyrics scroll line by line, sometimes word by word; click a line to jump to it. <a href=\"#fond\">They can even animate your wallpaper.</a>",
  wTitle: "Your music becomes your wallpaper",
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
  cTitle: "A thin bar when you don't need it",
  c1t: "A 5 px bar",
  c1d: "At rest, the island folds into a thin bar that lets clicks through. Its colour tells the state: orange while the agent works, yellow when it waits for you, green for music.",
  c2t: "Steps aside for games",
  c2d: "Full-screen game, full-screen video, Steam, Epic or Riot: the island goes quiet. Only approvals still come through.",
  c3t: "Never steals your keyboard",
  c3d: "The island never takes focus: your typing stays in the terminal while you click.",
  c4t: "In your language",
  c4d: "English, French, German, Spanish and Chinese. It follows your Windows language.",
  iTitle: "Ready in a minute.",
  iLead: "A guided tour opens on first launch. The installer keeps your settings from the old Windows Island.",
  s1t: "Download the installer",
  s1d: ".exe or .msi, from the latest release.",
  s2t: "Launch Nacreo",
  s2d: "A spark appears at the top of the screen.",
  s3t: "Install the hooks",
  s3d: "Hover the island, click Install, then restart your sessions. Your existing hooks are kept, with a backup.",
  fTitle: "Give your Windows an island",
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
// Plusieurs attributs possibles : "src:clé;alt:clé".
const attrPairs = (el) => el.dataset.i18nAttr.split(";").map((p) => p.split(":"));
document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
  for (const [attr, key] of attrPairs(el)) FR[key] ??= el.getAttribute(attr);
});
const isGuide = document.body.classList.contains("guide-page");
if (isGuide) { EN._title = EN._gTitle; EN._desc = EN._gDesc; }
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
    for (const [attr, key] of attrPairs(el)) el.setAttribute(attr, t(key));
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

if (document.getElementById("demo")) {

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
// Temps restant de la carte d'approbation : on le met en pause au survol au lieu de le remettre à zéro.
let approveLeft = DURATION.approve, approveStart = 0, approveTicking = false;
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
  if (state === "approve") {
    approveLeft = DURATION.approve; approveTicking = false;
    if (!reduceMotion) { void island.offsetWidth; island.classList.add("timing"); }
  }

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
  const go = running();
  if (current === "approve") {
    // La barre et la minuterie s'arrêtent là où elles en sont, et repartent de là.
    const now = performance.now();
    if (approveTicking) approveLeft = Math.max(0, approveLeft - (now - approveStart));
    approveTicking = go; approveStart = now;
    island.classList.toggle("paused", !go);
    if (go) timer = setTimeout(() => show(NEXT.approve), approveLeft);
    return;
  }
  if (go) timer = setTimeout(() => show(NEXT[current]), DURATION[current]);
}
const resume = schedule;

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
}

/* ---------------- Dock : Windows 11 / macOS ---------------- */

function syncDockAlt() {
  if (!dockImg) return;
  dockImg.alt = dockKind === "dock" ? t("altDock") : t("altTaskbar");
}
// L'image se change pendant qu'elle est invisible. Un nouveau clic annule l'échange en cours ;
// si on revient à l'image encore affichée, elle réapparaît depuis son opacité du moment.
let dockShown = "taskbar", dockSwap = 0;
document.querySelectorAll("[data-dock]").forEach((b) => b.addEventListener("click", () => {
  dockKind = b.dataset.dock;
  document.querySelectorAll("[data-dock]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  dockImg.dataset.i18nAttr = dockKind === "dock" ? "alt:altDock" : "alt:altTaskbar";
  clearTimeout(dockSwap);
  if (dockKind === dockShown) { dockImg.style.opacity = "1"; return; }
  dockImg.style.opacity = "0";
  dockSwap = setTimeout(() => { dockShown = dockKind; dockImg.src = `assets/${dockKind}.webp`; syncDockAlt(); dockImg.style.opacity = "1"; }, reduceMotion ? 0 : 180);
}));
new Image().src = "assets/dock.webp";

/* ---------------- Fond d'écran animé ---------------- */

// Le vrai fond d'écran de l'appli (wallpaper/), monté seulement quand il est à l'écran :
// hors de l'écran, l'iframe est retirée et la chanson reprend où elle en était.
if (document.getElementById("wallDesk")) {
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
  // La nouvelle animation se pose par-dessus l'ancienne, qui reste visible jusqu'à ce qu'elle soit prête.
  f.addEventListener("load", () => setTimeout(() => {
    if (!f.isConnected) return; // remplacée entre-temps
    f.classList.add("on"); desk.classList.add("live");
    setTimeout(() => { for (const old of [...wallFrame.children]) if (old !== f && f.isConnected) old.remove(); }, reduceMotion ? 0 : 650);
  }, 250));
  wallFrame.append(f);
  wallStart = performance.now();
}
// Changer de style ou de langue : on garde l'image en cours, sans repasser par le noir.
function wallSwap() {
  if (!wallOn) return wallMount();
  wallOffset += (performance.now() - wallStart) / 1000;
  wallOn = false;
  for (const old of [...wallFrame.children]) if (!old.classList.contains("on")) old.remove(); // une animation pas encore prête : inutile
  wallMount();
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
  wallSwap();
}));
new IntersectionObserver(([e]) => { wallSeen = e.isIntersecting; wallSeen ? wallMount() : wallUnmount(); }, { rootMargin: "120px 0px" }).observe(desk);
document.addEventListener("nacreo-lang", () => { if (wallOn) wallSwap(); });
}

/* ---------------- Apparitions au défilement ---------------- */

if (!reduceMotion && "IntersectionObserver" in window) {
  const groups = [".faq details", ".g-sec", ".sec-head", ".wall-stage", ".wall-facts li", ".agent", ".split > *", ".feat", ".mini-feats li", ".calm-item", ".final-in"];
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

/* ---------------- Guide : sommaire qui suit la lecture ---------------- */

const toc = document.querySelector(".g-toc");
if (toc && "IntersectionObserver" in window) {
  const links = new Map([...toc.querySelectorAll("a")].map((a) => [a.hash.slice(1), a]));
  const seen = new Set();
  const mark = () => {
    const first = [...links.keys()].find((id) => seen.has(id));
    if (first) links.forEach((a, id) => a.toggleAttribute("aria-current", id === first));
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id);
    mark();
  }, { rootMargin: "-80px 0px -55% 0px" });
  document.querySelectorAll(".g-sec").forEach((s) => io.observe(s));
}
