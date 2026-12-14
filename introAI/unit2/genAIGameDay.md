<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Generative AI Game Day</title>
<style>
  :root {
    color-scheme: light;
    --background: #fffaf0;
    --surface: #fffefa;
    --line: #c5d3ca;
    --text: #183a31;
    --muted: #405b51;
    --accent: #a12c45;
    --wash: #fbe5e9;
    font-family: "Avenir Next", system-ui, sans-serif;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100dvh;
    color: var(--text);
    background:
      radial-gradient(ellipse at 92% 1%, #e1f2e9, transparent 48%),
      radial-gradient(ellipse at 0% 63%, #fff1cc, transparent 52%),
      var(--background);
    border-top: 7px solid transparent;
    border-image: repeating-linear-gradient(125deg, #b5304d 0 11px, #fffaf0 11px 22px, #247958 22px 33px, #fffaf0 33px 44px) 1;
  }
  button, input, select { font: inherit; }
  button, select, input {
    min-height: 44px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: var(--surface);
    color: var(--text);
    padding: .5rem .75rem;
  }
  button, select { cursor: pointer; }
  button:hover:not(:disabled), select:hover { border-color: var(--accent); }
  button:disabled { opacity: .4; cursor: default; }
  :focus-visible { outline: 3px solid #1c6cb1; outline-offset: 3px; }
  a { color: var(--accent); text-underline-offset: .2em; }
  .shell { width: min(1450px, 100%); margin: auto; padding: 0 clamp(1rem, 4vw, 4rem); }
  .topbar, .navigation, .controls, .timer, .scoring, .links { display: flex; align-items: center; gap: .6rem; flex-wrap: wrap; }
  .topbar { justify-content: space-between; min-height: 65px; border-bottom: 1px solid var(--line); padding-block: .5rem; }
  .brand { display: flex; align-items: center; gap: .55rem; font-weight: 850; letter-spacing: .025em; font-size: 1rem; }
  .brand-mark { display: grid; place-items: center; width: 2rem; aspect-ratio: 1; background: #e0f1e7; border-radius: 50%; color: #176444; font-size: 1.3rem; line-height: 1; }
  .navigation { justify-content: space-between; border-top: 1px solid var(--line); padding-block: .7rem; }
  select { max-width: min(100%, 24rem); }
  main { min-height: calc(100dvh - 151px); display: grid; align-items: center; padding: clamp(1rem, 3vh, 2.6rem) 0; }
  .eyebrow { margin: 0 0 .55rem; font-size: clamp(.85rem, 1.45vw, 1.1rem); text-transform: uppercase; letter-spacing: .12em; font-weight: 850; color: var(--accent); }
  h1, h2, p { margin-top: 0; }
  h1 {
    margin-bottom: .65rem;
    font-size: clamp(2.35rem, 6.1vw, 6.3rem);
    line-height: .96;
    letter-spacing: -.055em;
    font-weight: 900;
    text-wrap: balance;
  }
  .cover h1 { color: #17583e; }
  .cover h1 span { color: #a12c45; }
  .prompt-card {
    border: 1px solid var(--line);
    border-left: 6px solid var(--accent);
    border-radius: 20px;
    background: linear-gradient(105deg, var(--surface) 45%, var(--wash));
    padding: clamp(.9rem, 2.3vw, 1.65rem);
  }
  .round h1 { font-size: clamp(2rem, 5vw, 5.4rem); max-width: 29ch; line-height: 1.06; margin-bottom: 0; }
  .superlative {
    color: var(--accent);
    background: var(--wash);
    border-radius: .12em;
    padding-inline: .08em;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }
  .prompt-card .lede { margin: .65rem 0 0; }
  h2 { font-size: 1.15rem; margin-bottom: .5rem; }
  .lede { font-size: clamp(1.05rem, 2vw, 1.55rem); line-height: 1.38; max-width: 70ch; color: var(--muted); margin-bottom: 1rem; }
  .setup, .game-intro, .standings { display: grid; grid-template-columns: 1.35fr 1fr; gap: clamp(1rem, 3vw, 2.75rem); align-items: start; }
  .panel { padding: clamp(.9rem, 2.2vw, 1.6rem); background: var(--surface); border: 1px solid var(--line); border-radius: 20px; box-shadow: 0 5px 0 #183a310d; }
  .panel p:last-child { margin-bottom: 0; }
  .game-list { padding: 0; list-style: none; margin: 1.25rem 0; max-width: 42rem; }
  .game-list li + li { margin-top: .4rem; }
  .game-list button { display: flex; align-items: center; justify-content: space-between; gap: .75rem; width: 100%; text-align: left; background: var(--game-wash); border-color: transparent; border-left: 4px solid var(--game-accent); color: var(--game-accent); font-weight: 800; }
  .game-list button:hover { border-color: var(--game-accent); }
  .game-list button span { font-size: .84rem; white-space: nowrap; }
  .muted { color: var(--muted); }
  .fields { display: grid; gap: .7rem; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .fields label { font-size: .9rem; display: grid; gap: .25rem; font-weight: 700; }
  .fields input { width: 100%; }
  .full { grid-column: 1 / -1; }
  .setup-rules { margin: 1rem 0 0; padding-top: 1rem; border-top: 1px solid var(--line); line-height: 1.45; color: var(--muted); }
  .game-intro ol { line-height: 1.5; font-size: clamp(1.05rem, 1.8vw, 1.4rem); padding-inline-start: 1.4em; margin-bottom: 1rem; }
  .game-intro li + li { margin-top: .5rem; }
  .schedule { width: 100%; border-collapse: collapse; }
  .schedule th, .schedule td { padding: .5rem .25rem; border-top: 1px solid var(--line); text-align: left; vertical-align: top; overflow-wrap: anywhere; }
  .schedule thead th { color: var(--muted); font-size: .85rem; }
  .round-head { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: .35rem 1rem; margin-bottom: .65rem; }
  .round-head .eyebrow { margin: 0; }
  .timer { font-variant-numeric: tabular-nums; }
  output { font-weight: 800; font-size: 1.45rem; min-width: 3.1ch; }
  output.expired { color: #a12c45; }
  .roles { display: grid; grid-template-columns: 3fr 1fr; gap: .7rem; margin: 1.15rem 0 .9rem; }
  .role-group { min-width: 0; background: var(--surface); border: 1px solid var(--line); border-radius: 13px; padding: .66rem; }
  .role-group.judge { background: var(--wash); border-color: var(--accent); }
  .role-title { margin: 0 0 .4rem; font-size: .8rem; color: var(--muted); font-weight: 850; letter-spacing: .09em; text-transform: uppercase; }
  .names { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .5rem; }
  .names span, .judge-name { display: block; overflow-wrap: anywhere; font-size: clamp(1rem, 2.1vw, 1.8rem); font-weight: 850; }
  .names span { border-left: 3px solid var(--accent); padding-left: .45rem; }
  .round-notes { display: grid; grid-template-columns: 1.25fr 1fr; gap: .7rem 1.4rem; margin-bottom: .85rem; }
  .round-notes p { margin: 0; line-height: 1.4; font-size: clamp(.96rem, 1.5vw, 1.19rem); color: var(--muted); }
  .round-notes strong { color: var(--text); }
  .scoring { padding-top: .8rem; border-top: 1px solid var(--line); }
  .scoring strong { margin-right: .2rem; }
  .scoring button { max-width: 16rem; overflow-wrap: anywhere; }
  .primary, button[aria-pressed="true"] { background: var(--accent); color: #fff; border-color: var(--accent); font-weight: 850; }
  .timer button, .scoring button { min-height: 39px; }
  .links { margin-top: .8rem; gap: 1.15rem; }
  .score-list { list-style: none; margin: 0; padding: 0; display: grid; gap: .65rem; }
  .score-list li { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 1rem; border: 1px solid var(--line); background: var(--surface); border-radius: 12px; padding: .7rem 1rem; }
  .score-list .leader { border-color: var(--accent); background: var(--wash); }
  .score-list strong { font-size: clamp(1.05rem, 2.4vw, 2rem); overflow-wrap: anywhere; }
  .score-list b { font-size: clamp(1.5rem, 3vw, 2.8rem); color: var(--accent); font-variant-numeric: tabular-nums; }
  .small { font-size: .89rem; color: var(--muted); }
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  @media (max-width: 730px) {
    .setup, .game-intro, .standings, .round-notes { grid-template-columns: 1fr; }
    .roles { grid-template-columns: 1fr; }
    .navigation { justify-content: flex-start; }
    .navigation > select { order: 2; width: 100%; max-width: none; }
  }
  @media (min-width: 731px) and (max-height: 750px) {
    .topbar { min-height: 57px; }
    main { min-height: calc(100dvh - 132px); padding-block: .8rem; }
    .round h1 { font-size: clamp(2.1rem, 4.65vw, 3.65rem); }
    .lede, .roles { margin-bottom: .65rem; }
    .roles { margin-top: .7rem; }
  }
</style>
</head>
<body>
<div class="shell">
  <header class="topbar">
    <div class="brand"><span class="brand-mark" aria-hidden="true">❄</span> Generative AI Game Day</div>
    <div class="controls">
      <button type="button" id="setup-button">Setup</button>
      <button type="button" id="scores-button">Scores</button>
      <button type="button" id="fullscreen">Full screen</button>
    </div>
  </header>
  <main id="slide"></main>
  <footer class="navigation" aria-label="Slide navigation">
    <div class="controls">
      <button type="button" id="previous" aria-label="Previous slide">← Back</button>
      <button type="button" id="next" aria-label="Next slide">Next →</button>
    </div>
    <label class="sr-only" for="jump">Go to slide</label>
    <select id="jump"></select>
    <span class="small" id="position"></span>
  </footer>
</div>
<script>
"use strict";
const games = [
  {
    title: "Image Showdown", tool: "Google Slides + an image generator", color: "#a12c45", wash: "#fbe5e9", seconds: 120,
    steps: [
      "Use an image generator to make one image for the prompt.",
      "Add one new slide at the end of the shared Google Slides deck. Title it with the round number and your team name, then insert your image.",
      "The judge team looks at the three images and picks a winner."
    ],
    submit: "Add one slide to the shared deck with your image, team name, and round number.",
    judge: "Pick the image that takes the superlative furthest.",
    rounds: [
      ["Make the", "jolliest", "image"],
      ["Make the", "greenest", "room"],
      ["Make the", "widest", "sandwich"],
      ["Make the", "fluffiest", "creature"],
      ["Make the", "most overdressed", "snowman"],
      ["Make the", "shiniest", "puddle"],
      ["Make the", "tiniest", "parade"],
      ["Make the", "most chaotic", "gift-wrapping scene"]
    ]
  },
  {
    title: "Unexpected Hits", tool: "Suno or Udio", color: "#176444", wash: "#e0f1e7", seconds: 180,
    steps: [
      "Generate an original song for the round’s superlative. Use any genre that helps you pull it off.",
      "Choose one excerpt of up to 20 seconds. Cue it on your device, or give the host a playable link and a timestamp.",
      "The judge team hears all three clips and picks the one that best fits the superlative."
    ],
    submit: "Cue up to 20 seconds that best shows off your song.",
    judge: "Pick the clip that best fits the superlative through its sound or lyrics.",
    rounds: [
      ["Make the", "catchiest", "song about a missing sock"],
      ["Make the", "sleepiest", "dance song"],
      ["Make the", "most dramatic", "song about burnt toast"],
      ["Make the", "bounciest", "song about a grumpy penguin"]
    ]
  },
  {
    title: "Terrible Inventions", tool: "Any class-approved chatbot", color: "#80500d", wash: "#fff0ca", seconds: 90,
    steps: [
      "Use AI to brainstorm a product that fits the round’s superlative. Use it to help draft a pitch you can deliver in 20 seconds.",
      "Include the product name, a slogan, and a reason someone would buy it.",
      "One teammate delivers the pitch live. The judge team hears all three."
    ],
    submit: "Deliver one live pitch of up to 20 seconds with a name, slogan, and reason to buy.",
    judge: "Pick the pitch that makes the superlative easiest to imagine.",
    rounds: [
      ["Invent the", "most useless", "kitchen gadget"],
      ["Invent the", "fanciest", "snow shovel"],
      ["Invent the", "silliest", "classroom gadget"],
      ["Invent the", "loudest", "pair of slippers"]
    ]
  },
  {
    title: "Stay in Character", tool: "Any class-approved chatbot", color: "#24598b", wash: "#e4efff", seconds: 90,
    steps: [
      "Prompt the chatbot to play a character that fits the round’s superlative. Ask it the interview question on the slide.",
      "Choose a reply of up to three sentences. You can refine your prompt and try the question again.",
      "Read or display the reply. The judge team picks the character that best fits the superlative."
    ],
    submit: "Share one chatbot reply of up to three sentences.",
    judge: "Pick the reply that best fits the superlative and answers the question.",
    rounds: [
      ["Interview the", "politest", "villain", "Ask “What are you planning to steal?”"],
      ["Interview the", "grumpiest", "snowman", "Ask “What’s your favorite thing about winter?”"],
      ["Interview the", "most suspicious", "squirrel", "Ask “Where were you when the birdseed went missing?”"],
      ["Interview the", "most confused", "robot", "Ask “Can you explain how to make a sandwich?”"]
    ]
  }
];
const teamIds = [0, 1, 2, 3];
const defaultNames = ["Team 1", "Team 2", "Team 3", "Team 4"];
const storageKey = "intro-ai-game-day-v1";
const slides = [{ type: "setup", label: "Setup" }];
const gameStarts = [];
const allRounds = [];
for (const [gameIndex, game] of games.entries()) {
  gameStarts.push(slides.length);
  slides.push({ type: "intro", gameIndex, label: game.title + " · Directions" });
  game.rounds.forEach(([action, superlative, subject, question], roundIndex) => {
    const round = {
      type: "round", gameIndex, roundIndex, action, superlative, subject, question,
      id: gameIndex + "-" + roundIndex,
      judge: allRounds.length % teamIds.length,
      label: game.title + " · Round " + (roundIndex + 1)
    };
    allRounds.push(round);
    slides.push(round);
  });
}
const scoresIndex = slides.length;
slides.push({ type: "scores", label: "Scoreboard" });
let storageAvailable = true;
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem(storageKey) || "{}") || {};
} catch {
  storageAvailable = false;
}
const names = teamIds.map(id => typeof saved.names?.[id] === "string" ? saved.names[id].slice(0, 36) : "");
let deckUrl = typeof saved.deckUrl === "string" ? saved.deckUrl : "";
let winners = {};
for (const round of allRounds) {
  const winner = saved.winners?.[round.id];
  if (teamIds.includes(winner) && winner !== round.judge) winners[round.id] = winner;
}
let current = Number.isInteger(saved.current) && slides[saved.current] ? saved.current : 0;
let interval;
let deadline = 0;
let remaining = 0;
let timerRound = null;
let returnFromScores = null;
const $ = id => document.getElementById(id);
const slideBody = $("slide");
function save() {
  if (!storageAvailable) return;
  try {
    localStorage.setItem(storageKey, JSON.stringify({ names, deckUrl, winners, current }));
  } catch {
    storageAvailable = false;
    if ($("storage-status")) $("storage-status").textContent = storageMessage();
  }
}
function storageMessage() {
  return storageAvailable
    ? "Team names, the deck link, and scores save in this browser."
    : "Browser storage is unavailable. Keep this tab open to retain names and scores.";
}
function teamName(id) {
  return names[id].trim() || defaultNames[id];
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function teamLabel(id) {
  return escapeHtml(teamName(id));
}
function playingTeams(round) {
  return teamIds.filter(id => id !== round.judge);
}
function go(index) {
  if (!slides[index] || index === current) return;
  const nextSlide = slides[index];
  if (nextSlide.type === "round" && nextSlide.id !== timerRound) {
    clearInterval(interval);
    timerRound = nextSlide.id;
    deadline = 0;
    remaining = games[nextSlide.gameIndex].seconds;
  }
  current = index;
  save();
  render(true);
}
function links(gameIndex) {
  if (gameIndex === 0) {
    try {
      const url = new URL(deckUrl.trim());
      if (url.origin === "https://docs.google.com" && url.pathname.startsWith("/presentation/")) {
        return '<div class="links"><a target="_blank" rel="noopener noreferrer" href="' +
          escapeHtml(url.href) + '">Open shared Google Slides deck ↗</a></div>';
      }
    } catch {}
    return "";
  }
  if (gameIndex === 1) {
    return '<div class="links"><a href="https://suno.com/" target="_blank" rel="noopener noreferrer">Open Suno ↗</a><a href="https://www.udio.com/" target="_blank" rel="noopener noreferrer">Open Udio ↗</a></div>';
  }
  return "";
}
function setupMarkup() {
  return `<section class="setup">
    <div class="cover">
      <h1>Generative AI<br><span>Game Day</span></h1>
      <p class="lede">Three teams create. One team judges. The judge rotates every round.</p>
      <ul class="game-list">${games.map((game, index) => `<li>
        <button type="button" data-slide="${gameStarts[index]}" style="--game-accent: ${game.color}; --game-wash: ${game.wash}">${game.title}<span>${game.rounds.length} rounds</span></button>
      </li>`).join("")}</ul>
      <p class="small">Short on time? Play any complete block of four rounds so each team judges once.</p>
      <button type="button" class="primary" data-slide="${gameStarts[0]}">Start Image Showdown →</button>
    </div>
    <div class="panel">
      <h2>Team and deck setup</h2>
      <div class="fields">
        ${teamIds.map(id => `<label>Team ${id + 1} name
          <input data-team="${id}" maxlength="36" autocomplete="off" placeholder="${defaultNames[id]}" value="${escapeHtml(names[id])}">
        </label>`).join("")}
        <label class="full">Shared Google Slides link (optional)
          <input id="deck-url" type="url" placeholder="https://docs.google.com/presentation/…" value="${escapeHtml(deckUrl)}">
        </label>
      </div>
      <p class="setup-rules">Before playing, create a shared Google Slides deck and give each team edit access. Use one submission per playing team each round. When time is up, the judge picks one winner and gives a quick reason. Each win earns 1 point. Teams tied for first share the win.</p>
      <p class="small" id="storage-status">${storageMessage()}</p>
    </div>
  </section>`;
}
function introMarkup(gameIndex) {
  const game = games[gameIndex];
  const rounds = allRounds.filter(round => round.gameIndex === gameIndex);
  return `<section class="game-intro">
    <div>
      <p class="eyebrow">Mini game ${gameIndex + 1} · ${game.tool}</p>
      <h1>${game.title}</h1>
      <ol>${game.steps.map(step => `<li>${step}</li>`).join("")}</ol>
      ${links(gameIndex)}
    </div>
    <div class="panel">
      <h2>Round assignments</h2>
      <table class="schedule">
        <thead><tr><th scope="col">Round</th><th scope="col">Playing</th><th scope="col">Judge</th></tr></thead>
        <tbody>${rounds.map(round => `<tr>
          <th scope="row">${round.roundIndex + 1}</th>
          <td>${playingTeams(round).map(teamLabel).join(", ")}</td>
          <td>${teamLabel(round.judge)}</td>
        </tr>`).join("")}</tbody>
      </table>
    </div>
  </section>`;
}
function roundMarkup(round) {
  const game = games[round.gameIndex];
  const players = playingTeams(round);
  return `<section class="round">
    <div class="round-head">
      <p class="eyebrow">${game.title} · Round ${round.roundIndex + 1} of ${game.rounds.length}</p>
      <div class="timer">
        <output id="timer" aria-live="off" aria-label="Time remaining"></output>
        <span id="timer-status" class="sr-only" role="status"></span>
        <button type="button" id="timer-toggle">Start timer</button>
        <button type="button" id="timer-reset" aria-label="Reset timer">Reset</button>
      </div>
    </div>
    <div class="prompt-card">
      <h1>${round.action} <span class="superlative">${round.superlative}</span> ${round.subject}.</h1>
      ${round.question ? `<p class="lede">${round.question}</p>` : ""}
    </div>
    <div class="roles">
      <div class="role-group">
        <p class="role-title">Playing</p>
        <div class="names">${players.map(id => `<span>${teamLabel(id)}</span>`).join("")}</div>
      </div>
      <div class="role-group judge">
        <p class="role-title">Judging</p>
        <span class="judge-name">${teamLabel(round.judge)}</span>
      </div>
    </div>
    <div class="round-notes">
      <p><strong>Submit.</strong> ${game.submit}</p>
      <p><strong>Judge.</strong> ${game.judge}</p>
    </div>
    <div class="scoring" aria-label="Round scoring">
      <strong>Award 1 point</strong>
      ${players.map(id => `<button type="button" data-winner="${id}" aria-pressed="${winners[round.id] === id}">${teamLabel(id)}</button>`).join("")}
      <button type="button" id="clear-winner" ${winners[round.id] === undefined ? "disabled" : ""}>Clear point</button>
      <span class="sr-only" id="point-status" role="status"></span>
    </div>
    ${links(round.gameIndex)}
  </section>`;
}
function scoreboardMarkup() {
  const totals = teamIds.map(id => ({ id, points: 0 }));
  for (const id of Object.values(winners)) totals[id].points++;
  totals.sort((a, b) => b.points - a.points || a.id - b.id);
  const scored = Object.keys(winners).length;
  const leaders = totals.filter(team => team.points === totals[0].points).map(team => teamLabel(team.id));
  const result = !scored ? "Award a point on a round slide to start scoring."
    : leaders.length === 1 ? `${leaders[0]} leads with ${totals[0].points} ${totals[0].points === 1 ? "point" : "points"}.`
    : `${leaders.join(", ")} share the lead with ${totals[0].points} ${totals[0].points === 1 ? "point" : "points"} each.`;
  return `<section class="standings">
    <div>
      <h1>Scoreboard</h1>
      <p class="lede">${result}</p>
      <p class="muted">${scored} of ${allRounds.length} rounds scored</p>
      ${returnFromScores === null ? "" : `<button type="button" data-slide="${returnFromScores}">Return to slide</button>`}
    </div>
    <ol class="score-list" aria-label="Team standings">${totals.map(team =>
      `<li class="${scored && team.points === totals[0].points ? "leader" : ""}">
        <strong>${teamLabel(team.id)}</strong><b>${team.points}<span class="sr-only"> points</span></b>
      </li>`).join("")}</ol>
  </section>`;
}
function updateTimer() {
  if (deadline) {
    remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    if (remaining === 0) {
      deadline = 0;
      clearInterval(interval);
      if ($("timer-status")) $("timer-status").textContent = "Time is up.";
    }
  }
  if (!$("timer")) return;
  $("timer").value = Math.floor(remaining / 60) + ":" + String(remaining % 60).padStart(2, "0");
  $("timer").classList.toggle("expired", remaining === 0);
  $("timer-toggle").textContent = deadline ? "Pause" : remaining === games[slides[current].gameIndex].seconds ? "Start timer" : "Resume";
  $("timer-toggle").disabled = remaining === 0;
}
function render(focusHeading = false) {
  const page = slides[current];
  const game = games[page.gameIndex];
  document.body.style.setProperty("--accent", game?.color || "#a12c45");
  document.body.style.setProperty("--wash", game?.wash || "#fbe5e9");
  if (page.type === "setup") slideBody.innerHTML = setupMarkup();
  if (page.type === "intro") slideBody.innerHTML = introMarkup(page.gameIndex);
  if (page.type === "round") {
    if (timerRound !== page.id) {
      timerRound = page.id;
      remaining = games[page.gameIndex].seconds;
    }
    slideBody.innerHTML = roundMarkup(page);
    updateTimer();
  }
  if (page.type === "scores") slideBody.innerHTML = scoreboardMarkup();
  $("previous").disabled = current === 0;
  $("next").disabled = current === slides.length - 1;
  $("position").textContent = "Slide " + (current + 1) + " of " + slides.length;
  $("jump").value = current;
  if (focusHeading) {
    const heading = slideBody.querySelector("h1");
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}
function setWinner(round, winner) {
  if (winner === null) delete winners[round.id];
  else winners[round.id] = winner;
  save();
  slideBody.querySelectorAll("[data-winner]").forEach(button => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.winner) === winner));
  });
  $("clear-winner").disabled = winner === null;
  $("point-status").textContent = winner === null ? "Round point cleared." : "One point awarded to " + teamName(winner) + ".";
  if (winner === null) slideBody.querySelector("[data-winner]").focus();
}
for (const [index, slide] of slides.entries()) $("jump").add(new Option(slide.label, index));
$("jump").addEventListener("change", event => go(Number(event.target.value)));
$("previous").addEventListener("click", () => go(current - 1));
$("next").addEventListener("click", () => go(current + 1));
$("setup-button").addEventListener("click", () => go(0));
$("scores-button").addEventListener("click", () => {
  if (current === scoresIndex) {
    if (returnFromScores !== null) go(returnFromScores);
    return;
  }
  returnFromScores = current;
  go(scoresIndex);
});
$("fullscreen").hidden = !document.fullscreenEnabled;
$("fullscreen").addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    $("fullscreen").textContent = "Full screen unavailable";
  }
});
document.addEventListener("fullscreenchange", () => {
  $("fullscreen").textContent = document.fullscreenElement ? "Exit full screen" : "Full screen";
});
slideBody.addEventListener("input", event => {
  const input = event.target;
  if (input.matches("[data-team]")) names[Number(input.dataset.team)] = input.value;
  else if (input.id === "deck-url") deckUrl = input.value;
  else return;
  save();
});
slideBody.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.slide !== undefined) {
    go(Number(button.dataset.slide));
    return;
  }
  const round = slides[current];
  if (round.type !== "round") return;
  if (button.dataset.winner !== undefined) setWinner(round, Number(button.dataset.winner));
  if (button.id === "clear-winner") setWinner(round, null);
  if (button.id === "timer-toggle") {
    if (deadline) {
      updateTimer();
      deadline = 0;
      clearInterval(interval);
    } else {
      deadline = Date.now() + remaining * 1000;
      interval = setInterval(updateTimer, 150);
    }
    updateTimer();
  }
  if (button.id === "timer-reset") {
    clearInterval(interval);
    deadline = 0;
    remaining = games[round.gameIndex].seconds;
    $("timer-status").textContent = "";
    updateTimer();
  }
});
document.addEventListener("keydown", event => {
  if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey ||
      event.target.closest("input, select, textarea, [contenteditable]")) return;
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    go(current + (event.key === "ArrowRight" ? 1 : -1));
  }
});
render();
</script>
</body>
</html>
