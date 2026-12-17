<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tech Habit Challenge</title>
<style>
  :root {
    color-scheme: light;
    font-family: system-ui, sans-serif;
    background: #101525;
    color: #fff;
  }
  * { box-sizing: border-box; }
  body { margin: 0; }
  h1, h2, h3, p, ol, ul, blockquote, dl, dd { margin: 0; }
  [hidden] { display: none !important; }
  .shell {
    min-height: 100svh;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 12px;
    padding: 12px;
  }
  .deck, .controls {
    width: min(1480px, calc(100vw - 24px), calc((100svh - 86px) * 16 / 9));
  }
  .deck {
    aspect-ratio: 16 / 9;
    container-type: inline-size;
  }
  .slide {
    --paper: #fff9ef;
    --ink: #172137;
    --accent: #233db5;
    --panel: #e7ecff;
    --line: #bbc7f1;
    --u: 1cqw;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: calc(2.2 * var(--u));
    min-height: 100%;
    padding: calc(4.2 * var(--u)) calc(5.3 * var(--u));
    border-radius: 14px;
    color: var(--ink);
    background: var(--paper);
    font-size: calc(2.54 * var(--u));
    line-height: 1.28;
  }
  .dark {
    --paper: #172452;
    --ink: #fff;
    --accent: #e1fb8b;
    --panel: #25356c;
    --line: #778ac8;
  }
  .blue {
    --paper: #203ba9;
    --ink: #fff;
    --accent: #e1fb8b;
    --panel: #172b83;
    --line: #a6b6ff;
  }
  .lime {
    --paper: #e1fb8b;
    --ink: #172137;
    --accent: #253780;
    --panel: #f3ffcb;
    --line: #7c973c;
  }
  .eyebrow {
    color: var(--accent);
    font-size: calc(1.55 * var(--u));
    font-weight: 800;
    letter-spacing: .095em;
    text-transform: uppercase;
  }
  h1, h2, h3 { letter-spacing: -.045em; line-height: 1.04; }
  h1 { font-size: calc(9.8 * var(--u)); }
  h2 { font-size: calc(5.95 * var(--u)); text-wrap: balance; }
  h3 { font-size: calc(3.08 * var(--u)); }
  .large-title { font-size: calc(7.2 * var(--u)); }
  .lead { font-size: calc(3.1 * var(--u)); }
  .small { font-size: calc(1.95 * var(--u)); }
  .muted { color: var(--accent); font-weight: 650; }
  .stack { display: grid; gap: calc(1.65 * var(--u)); }
  .split, .tiles { display: grid; gap: calc(2.1 * var(--u)); }
  .split { grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr); align-items: center; }
  .tiles { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .panel {
    background: var(--panel);
    padding: calc(2.05 * var(--u));
    border-radius: calc(1.2 * var(--u));
  }
  .panel h3 { margin-bottom: calc(.9 * var(--u)); }
  .tile { border-top: calc(.48 * var(--u)) solid var(--accent); }
  .tile p { font-size: calc(2.4 * var(--u)); }
  .cover { gap: calc(3 * var(--u)); }
  .cover em { display: block; color: var(--accent); font-style: normal; }
  .cover-question {
    max-width: 31ch;
    border-top: 2px solid var(--line);
    padding-top: calc(1.7 * var(--u));
    font-size: calc(2.85 * var(--u));
  }
  .phone {
    justify-self: center;
    width: calc(24.5 * var(--u));
    display: grid;
    gap: calc(1.3 * var(--u));
    padding: calc(1.5 * var(--u)) calc(1.45 * var(--u)) calc(2.3 * var(--u));
    border: calc(.56 * var(--u)) solid #a6b6ff;
    border-radius: calc(3.75 * var(--u));
    background: #142668;
    box-shadow: calc(1.35 * var(--u)) calc(1.35 * var(--u)) 0 #101c50;
    transform: rotate(7deg);
  }
  .speaker {
    width: 28%;
    height: calc(.48 * var(--u));
    justify-self: center;
    border-radius: 99px;
    background: #a6b6ff;
  }
  .phone p {
    border-radius: calc(1.05 * var(--u));
    padding: calc(1.3 * var(--u));
    font-size: calc(2.1 * var(--u));
    font-weight: 700;
  }
  .phone .before { color: #fff; background: #293d91; }
  .phone .after { color: #172137; background: #e1fb8b; }
  .phone small { display: block; font-size: .72em; margin-bottom: .3em; }
  .phone .down { justify-self: center; color: #e1fb8b; font-weight: 800; }
  .warmup { align-items: stretch; }
  .warmup .question { display: grid; align-content: center; }
  .warmup .question p { font-size: calc(4.05 * var(--u)); font-weight: 780; line-height: 1.1; letter-spacing: -.04em; }
  .video, .video:visited {
    display: grid;
    gap: calc(1.1 * var(--u));
    align-content: center;
    min-height: calc(27 * var(--u));
    color: #172137;
    background: #e1fb8b;
    text-decoration: none;
  }
  .video:hover { color: #172137; background: #f1ffbd; }
  .video strong { font-size: calc(3.75 * var(--u)); line-height: 1.08; }
  .video .play { font-size: calc(2.25 * var(--u)); font-weight: 800; }
  .discussion { list-style: none; padding: 0; }
  .discussion li {
    border-top: 2px solid var(--line);
    padding-top: calc(1.4 * var(--u));
    font-size: calc(3.05 * var(--u));
    font-weight: 690;
  }
  .wellbeing { grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr); }
  .wellbeing .panel { font-size: calc(2.28 * var(--u)); }
  .wellbeing dt { font-weight: 800; margin-bottom: .25em; }
  blockquote { border-left: calc(.52 * var(--u)) solid var(--accent); }
  .quote-label { display: block; margin-bottom: .4em; }
  .interview { gap: calc(1.45 * var(--u)); }
  .interview ol {
    list-style: none;
    padding: 0;
    counter-reset: question;
  }
  .interview li {
    display: grid;
    grid-template-columns: 1.5em minmax(0, 1fr);
    gap: .5em;
    align-items: baseline;
    counter-increment: question;
    padding: calc(.78 * var(--u)) 0;
    border-top: 1px solid var(--line);
    font-size: calc(2.4 * var(--u));
  }
  .interview li::before {
    content: counter(question, decimal-leading-zero);
    color: var(--accent);
    font-size: .73em;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
  }
  .checklist { padding-left: 1.1em; }
  .checklist li::marker { color: var(--accent); }
  .plan-line { font-size: calc(3.85 * var(--u)); font-weight: 760; letter-spacing: -.035em; color: var(--accent); }
  .blank {
    display: inline-block;
    width: 2.5em;
    border-bottom: .09em solid currentColor;
    color: var(--line);
  }
  .source { font-size: calc(1.36 * var(--u)); }
  .source a, .source a:visited { color: inherit; text-underline-offset: .2em; }
  .controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 7px;
    color: #fff;
    background: #101525;
  }
  .counter { font-size: .95rem; font-variant-numeric: tabular-nums; }
  .actions { display: flex; gap: 7px; }
  .controls button {
    appearance: none;
    border: 2px solid transparent;
    border-radius: 8px;
    padding: .49em .78em;
    background: #e7ecff;
    color: #172137;
    font: inherit;
    font-weight: 750;
    line-height: 1.2;
    cursor: pointer;
  }
  .controls button:hover:not(:disabled) { background: #fff; color: #172137; }
  .controls #next { background: #e1fb8b; color: #172137; }
  .controls #next:hover:not(:disabled) { background: #f1ffbd; color: #172137; }
  .controls button:disabled, .controls #next:disabled {
    background: #29344e;
    color: #cbd4e9;
    cursor: default;
  }
  .controls button:focus-visible, .video:focus-visible {
    outline: 3px solid #fff;
    outline-offset: 3px;
    box-shadow: 0 0 0 3px #172137;
  }
  @media (max-width: 720px) and (orientation: portrait), (max-height: 300px) {
    .shell { place-content: start stretch; }
    .deck, .controls { width: 100%; }
    .deck { aspect-ratio: auto; }
    .slide { --u: clamp(7.6px, 1.4cqw, 10px); min-height: 68svh; }
    h1 { font-size: clamp(38px, 12cqw, 76px); }
    h2, .large-title { font-size: clamp(29px, 8cqw, 55px); }
    .split, .tiles, .wellbeing { grid-template-columns: 1fr; }
    .phone { display: none; }
    .video { min-height: 0; }
    .controls { font-size: .84rem; }
    .controls button { padding-inline: .49em; }
  }
  @media (forced-colors: active) {
    .controls button, .video { border: 2px solid ButtonText; }
  }
  @media print {
    .shell { display: block; padding: 0; }
    .deck { width: 100%; aspect-ratio: auto; }
    .controls { display: none; }
    .slide, .slide[hidden] {
      display: flex !important;
      min-height: 48cqw;
      break-inside: avoid;
      break-after: page;
      print-color-adjust: exact;
    }
    .slide:last-child { break-after: auto; }
  }
</style>
</head>
<body>
<main class="shell">
  <div class="deck" aria-label="Tech Habit Challenge slideshow">
    <section class="slide cover blue">
      <div class="split">
        <div class="stack">
          <p class="eyebrow">Grades 9–12</p>
          <h1>Tech Habit <em>Challenge</em></h1>
        </div>
        <div class="phone" aria-hidden="true">
          <span class="speaker"></span>
          <p class="before"><small>Usual habit</small>Scroll in bed</p>
          <span class="down">↓</span>
          <p class="after"><small>Try instead</small>Read a few pages</p>
        </div>
      </div>
      <p class="cover-question"><span class="eyebrow">Essential question</span><br>How can I build positive habits around media and tech to support my well-being?</p>
    </section>
    <section class="slide" hidden>
      <h2>Learning objectives</h2>
      <div class="tiles">
        <div class="panel tile"><h3>Reflect</h3><p>Explore how media and tech help us and where they can cause problems.</p></div>
        <div class="panel tile"><h3>Listen</h3><p>Use active listening to help a partner think about their tech habits.</p></div>
        <div class="panel tile"><h3>Plan</h3><p>Create a personal challenge that supports your well-being.</p></div>
      </div>
    </section>
    <section class="slide lime" hidden>
      <p class="eyebrow">Warm-up</p>
      <div class="split warmup">
        <div class="stack">
          <h2 class="large-title">What are habits?</h2>
          <p>Habits are things we do regularly, often without thinking much about them.</p>
        </div>
        <div class="panel question"><p>What’s a good habit you already have?</p></div>
      </div>
      <p class="muted">What makes it a good habit? Why do habits matter?</p>
    </section>
    <section class="slide dark" hidden>
      <h2>Watch &amp; discuss</h2>
      <div class="split">
        <a class="video panel" href="https://www.commonsense.org/education/videos/teen-voices-healthy-tech-habits" target="_blank" rel="noopener noreferrer" aria-label="Play Teen Voices: Healthy Tech Habits on Common Sense Education in a new tab">
          <span class="play">▶ Play video ↗</span>
          <strong>Teen Voices<br>Healthy Tech Habits</strong>
          <span class="small">Common Sense Education</span>
        </a>
        <ul class="discussion stack">
          <li>What stood out to you?</li>
          <li>Did any of the teens’ experiences feel familiar?</li>
        </ul>
      </div>
    </section>
    <section class="slide" hidden>
      <div class="split wellbeing">
        <div class="stack">
          <p class="eyebrow">Key vocabulary</p>
          <h2 class="large-title">Digital well-being</h2>
          <p>Using media and technology in ways that support your health.</p>
        </div>
        <dl class="tiles two">
          <div class="panel"><dt>Mental</dt><dd>Focus on a task.</dd></div>
          <div class="panel"><dt>Physical</dt><dd>Get enough sleep.</dd></div>
          <div class="panel"><dt>Social</dt><dd>Stay connected.</dd></div>
          <div class="panel"><dt>Emotional</dt><dd>Manage stress.</dd></div>
        </dl>
      </div>
    </section>
    <section class="slide blue" hidden>
      <p class="eyebrow">Partner interview</p>
      <h2>Practice active listening</h2>
      <div class="tiles">
        <div class="panel tile"><h3>Focus</h3><p>Give your partner your attention and keep the conversation on their experience.</p></div>
        <div class="panel tile"><h3>Check</h3><p>Say back what you heard and ask if you understood it correctly.</p></div>
        <div class="panel tile"><h3>Pause</h3><p>Respond supportively. Let your partner take their time and break the silence.</p></div>
      </div>
      <blockquote class="panel small" style="color: #e1fb8b">“It sounds like group chats help you feel connected and can also get overwhelming. Did I get that right?”</blockquote>
    </section>
    <section class="slide interview" hidden>
      <h2>Interview guide</h2>
      <p class="muted small">Take turns asking and answering. Share only what you’re comfortable sharing.</p>
      <ol>
        <li>What’s an early memory of an app, show, or device?</li>
        <li>What media or tech do you use every day, and why?</li>
        <li>What do you like most about how you use it?</li>
        <li>When does media or tech cause stress or difficult feelings? Why?</li>
        <li>What tech habit would you like to change or start?</li>
      </ol>
      <p class="small"><strong>Switch roles</strong> after the first interview.</p>
    </section>
    <section class="slide lime" hidden>
      <p class="eyebrow">Your challenge</p>
      <h2 class="large-title">Start small</h2>
      <div class="split">
        <ul class="checklist stack">
          <li>Choose a change you actually want to make.</li>
          <li>Decide what you’ll do and when.</li>
          <li>Take a first step that feels doable.</li>
        </ul>
        <blockquote class="panel">
          <span class="eyebrow quote-label">Example</span>
          “On school nights, I’ll charge my phone across the room at bedtime and read a few pages.”
        </blockquote>
      </div>
    </section>
    <section class="slide" hidden>
      <p class="eyebrow">Your challenge</p>
      <h2>Choose a habit</h2>
      <div class="tiles">
        <div class="panel tile"><h3>What?</h3><p>Pick one tech habit to change or start.</p></div>
        <div class="panel tile"><h3>Why?</h3><p>Explain how the change could support your well-being.</p></div>
        <div class="panel tile"><h3>How?</h3><p>Decide when to do it. If you’re replacing a habit, name what you’ll do instead.</p></div>
      </div>
    </section>
    <section class="slide" hidden>
      <p class="eyebrow">Your challenge</p>
      <h2>Make it easier to stick with</h2>
      <div class="tiles two">
        <div class="panel tile">
          <h3>Change your setup</h3>
          <p>How can you make the old habit harder and the new one easier?</p>
        </div>
        <div class="panel tile">
          <h3>Ask for support</h3>
          <p>Who could help you stick with your challenge? What could they do?</p>
        </div>
      </div>
      <p class="small"><strong>Example.</strong> Put a book by your bed. Ask someone at home to help set up a charging spot across the room.</p>
    </section>
    <section class="slide dark" hidden>
      <h2>Write your plan</h2>
      <blockquote class="panel plan-line">When <span class="blank" aria-label="blank"></span>, I’ll <span class="blank" aria-label="blank"></span> because <span class="blank" aria-label="blank"></span>.</blockquote>
      <div class="tiles">
        <div class="panel tile"><p>What will make your new habit easier?</p></div>
        <div class="panel tile"><p>Who can help, and how?</p></div>
        <div class="panel tile"><p>When will you try it for the first time?</p></div>
      </div>
      <p class="source">Lesson source <a href="https://www.commonsense.org/education/digital-citizenship/lesson/tech-habit-challenge" target="_blank" rel="noopener noreferrer">Common Sense Education</a>, co-created with the Center for Digital Thriving.</p>
    </section>
  </div>
  <nav class="controls" aria-label="Slideshow controls">
    <div class="actions"><button type="button" id="fullscreen" aria-keyshortcuts="F">Full screen</button></div>
    <output class="counter" id="counter" aria-live="polite"></output>
    <div class="actions">
      <button type="button" id="previous" aria-keyshortcuts="ArrowLeft">← Previous</button>
      <button type="button" id="next" aria-keyshortcuts="ArrowRight">Next →</button>
    </div>
  </nav>
</main>
<script>
  const slides = Array.from(document.querySelectorAll('.slide'));
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  const counter = document.querySelector('#counter');
  const fullscreen = document.querySelector('#fullscreen');
  let current = 0;
  function showSlide(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, position) => {
      slide.hidden = position !== current;
    });
    counter.value = (current + 1) + ' / ' + slides.length;
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
  }
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      fullscreen.hidden = true;
    }
  }
  previous.addEventListener('click', () => showSlide(current - 1));
  next.addEventListener('click', () => showSlide(current + 1));
  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', () => {
    fullscreen.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen';
  });
  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    switch (event.key) {
      case 'ArrowRight':
      case 'PageDown':
        showSlide(current + 1);
        break;
      case 'ArrowLeft':
      case 'PageUp':
        showSlide(current - 1);
        break;
      case 'Home':
        showSlide(0);
        break;
      case 'End':
        showSlide(slides.length - 1);
        break;
      case 'f':
      case 'F':
        if (!fullscreen.hidden) toggleFullscreen();
        break;
      default:
        return;
    }
    event.preventDefault();
  });
  showSlide(0);
</script>
</body>
</html>
