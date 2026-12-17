<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#111a2b">
<title>Computer Ethics · Intro to CS</title>
<style>
  :root {
    color-scheme: dark;
    --bg: #111a2b;
    --panel: #1b2940;
    --ink: #f5f4ee;
    --muted: #bdc9d9;
    --line: #41536d;
    --accent: #91e9ce;
    --blue: #a9ceff;
    --body-size: clamp(1.15rem, 2.55vw, 2.6rem);
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
    background: var(--bg);
    color: var(--ink);
    font-family: "Avenir Next", "Segoe UI", system-ui, sans-serif;
  }
  button, a { font: inherit; }
  button, .action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: .45em;
    min-height: 2.65rem;
    padding: .45rem .85rem;
    border: 1px solid var(--line);
    border-radius: .6rem;
    background: transparent;
    color: var(--ink);
    text-decoration: none;
    cursor: pointer;
  }
  button:hover, .action:hover { background: var(--panel); border-color: var(--accent); }
  button:disabled { opacity: .42; cursor: default; }
  :focus-visible { outline: 3px solid var(--accent); outline-offset: 4px; }
  .topbar, .controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: .75rem;
    padding: .7rem clamp(1rem, 4.5vw, 4rem);
  }
  .topbar { border-bottom: 1px solid var(--line); }
  .brand { font-weight: 700; color: var(--muted); }
  .tools, .navigation { display: flex; align-items: center; gap: .55rem; }
  .progress {
    position: fixed;
    inset: 0 0 auto;
    height: .22rem;
    background: var(--accent);
    transform-origin: left;
    pointer-events: none;
  }
  main {
    min-width: 0;
    display: grid;
    align-items: center;
    padding: clamp(1.2rem, 4.7vh, 3.5rem) clamp(1rem, 6vw, 6.5rem);
  }
  .slide { width: min(100%, 96rem); margin-inline: auto; }
  .section {
    margin: 0 0 .7rem;
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: .115em;
    font-size: clamp(.77rem, 1.22vw, 1.15rem);
    font-weight: 800;
  }
  h1 {
    margin: 0 0 .43em;
    font-size: clamp(2.15rem, 5.05vw, 5.2rem);
    line-height: 1.01;
    letter-spacing: -.045em;
    text-wrap: balance;
  }
  h1:focus { outline: none; }
  p, ul, ol { margin: 0; }
  .copy { display: grid; gap: .68em; font-size: var(--body-size); line-height: 1.37; }
  .copy > p { max-width: 57ch; }
  .prompt {
    margin-top: .25em;
    padding: .55em .8em;
    border-left: .19em solid var(--accent);
    border-radius: 0 .45em .45em 0;
    background: #193537;
    color: #ddfff5;
    font-weight: 650;
    max-width: 100%;
  }
  .small { color: var(--muted); font-size: .78em; }
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .65em; }
  .card {
    padding: .72em .82em;
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: .55em;
  }
  .card h2 { margin: 0 0 .32em; font-size: 1em; color: var(--blue); line-height: 1.2; }
  .card p + p { margin-top: .52em; }
  .hero {
    border-top: .2rem solid var(--accent);
    border-bottom: 1px solid var(--line);
    padding: clamp(1.75rem, 7vh, 5rem) 0;
  }
  .hero h1 { font-size: clamp(3.25rem, 10vw, 9.5rem); margin-bottom: .21em; }
  .hero .copy > p { max-width: 40ch; }
  .option strong { display: block; font-size: 1.8em; line-height: 1.06; color: var(--blue); }
  .action {
    justify-self: start;
    border-color: var(--accent);
    color: var(--accent);
    font-weight: 700;
    padding-inline: .75em;
    margin-top: .1em;
  }
  .framework .card { min-height: 3.6em; }
  .rules { list-style: none; padding: 0; display: grid; gap: .38em; }
  .rules li {
    display: grid;
    grid-template-columns: 1.65em 1fr;
    gap: .6em;
    padding: .28em .6em;
    background: var(--panel);
    border-radius: .4em;
  }
  .rules span { color: var(--accent); font-weight: 800; font-variant-numeric: tabular-nums; }
  .directions { padding-left: 1.2em; }
  .directions li + li { margin-top: .35em; }
  .case .copy { font-size: clamp(1.12rem, 2.4vw, 2.4rem); }
  .case .copy > p { max-width: 65ch; }
  .case .scenario { padding: .72em .85em; background: var(--panel); border-radius: .48em; }
  .controls { border-top: 1px solid var(--line); }
  .shortcut, .counter { color: var(--muted); }
  .counter { min-width: 4.4rem; text-align: center; font-variant-numeric: tabular-nums; }
  .next { background: var(--accent); color: #112823; border-color: var(--accent); font-weight: 800; }
  .next:hover { background: #c3ffed; }
  dialog {
    width: min(33rem, calc(100% - 2rem));
    max-height: min(85dvh, 45rem);
    padding: 1rem 1.2rem 1.2rem;
    color: var(--ink);
    background: var(--bg);
    border: 1px solid var(--line);
    border-radius: .8rem;
  }
  dialog::backdrop { background: #050b15c9; }
  .dialog-header {
    position: sticky;
    top: -1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--bg);
    padding: .5rem 0;
  }
  .dialog-header h2 { margin: 0; }
  #slide-list { list-style: none; padding: 0; display: grid; gap: .35rem; }
  #slide-list button { width: 100%; justify-content: flex-start; text-align: left; }
  #slide-list button[aria-current="true"] { border-color: var(--accent); color: var(--accent); }
  .group { margin-top: .6rem; font-weight: 700; color: var(--muted); }
  [hidden] { display: none !important; }
  @media (min-width: 850px) and (max-height: 750px) {
    :root { --body-size: clamp(1.2rem, min(2.4vw, 4.65vh), 2.15rem); }
    .case .copy { font-size: var(--body-size); }
    h1 { font-size: clamp(2.35rem, min(4.7vw, 8vh), 4.5rem); }
  }
  @media (max-width: 620px) {
    .grid { grid-template-columns: 1fr; }
    .shortcut { display: none; }
    .controls { justify-content: flex-end; }
    .topbar { flex-wrap: wrap; }
  }
</style>
</head>
<body>
<div class="progress" id="progress" aria-hidden="true"></div>
<header class="topbar">
  <span class="brand">Intro to CS</span>
  <div class="tools">
    <button type="button" id="open-menu" aria-haspopup="dialog">Slides</button>
    <button type="button" id="fullscreen">Full screen</button>
  </div>
</header>
<main id="deck" aria-label="Computer Ethics slideshow"></main>
<footer class="controls">
  <span class="shortcut">← → Navigate · Space advances</span>
  <nav class="navigation" aria-label="Slideshow controls">
    <button type="button" id="previous">← Back</button>
    <span class="counter" id="counter" aria-live="polite"></span>
    <button type="button" id="next" class="next">Next →</button>
  </nav>
</footer>
<dialog id="menu" aria-labelledby="menu-title">
  <div class="dialog-header">
    <h2 id="menu-title">Jump to a slide</h2>
    <button type="button" id="close-menu">Close</button>
  </div>
  <ol id="slide-list"></ol>
</dialog>

<script>
const slides = [];
const foundations = 'Ethics and morals';
const trolley = 'The trolley problem';
const technology = 'Technology ethics';
const cases = 'Table discussion';

function add(section, title, content, style = '') {
  slides.push({ section, title, content, style });
}
function prompt(text) {
  return `<aside class="prompt">${text}</aside>`;
}
function card(title, content, style = '') {
  return `<section class="card ${style}"><h2>${title}</h2>${content}</section>`;
}
function externalLink(url, label) {
  return `<a class="action" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
}

add(foundations, 'Computer Ethics',
  '<p>How do we decide what’s right when our choices affect other people?</p>', 'hero');

add(foundations, 'What makes a choice ethical?', 
  '<p><strong>Ethics</strong> are moral principles that guide how people act or carry out an activity.</p>' +
  '<p>Being <strong>moral</strong> means caring about what makes behavior right or wrong.</p>' +
  prompt('What makes an action right or wrong? What would you need to know before deciding?'));

add(foundations, 'Morals and ethics',
  '<div class="grid">' +
  card('Personal morals', '<p>Your beliefs about right and wrong. Family, culture, religion, and experience can shape them.</p><p class="small"><strong>Example</strong> · You believe lying is always wrong.</p>') +
  card('Shared or professional ethics', '<p>Standards that guide the members of a group or profession.</p><p class="small"><strong>Example</strong> · A doctor has a duty to protect a patient’s private information.</p>') +
  '</div>');

add(foundations, 'When duties and beliefs collide',
  '<div class="grid">' +
  card('A lawyer’s duty', '<p>A lawyer believes their client deserves punishment. Their professional duty still calls for them to defend the client.</p>') +
  card('A group’s survival rule', '<p>A group agrees to take supplies from someone who has extra so everyone can survive. One member still believes taking them is wrong.</p>') +
  '</div>' +
  prompt('In each example, which choice fits the person’s beliefs? Which fits the group’s rules?'));

add(foundations, 'What about the law?',
  '<p><strong>Laws</strong> are rules enforced by governments. A decision can raise legal, ethical, and moral questions at the same time.</p>' +
  prompt('Could an action feel morally right and fit a group’s ethics even if it breaks a law? Can you think of an example?'));

add(trolley, 'The trolley problem',
  '<p>As you watch, decide what you would do and name one reason for your choice.</p>' +
  externalLink('https://www.youtube.com/watch?v=bOpf6KcWYyw', 'Watch the trolley problem'));

add(trolley, 'Would you pull the switch?',
  '<p>A runaway trolley is heading toward five people. You can pull a switch to divert it onto a track with one person.</p>' +
  '<div class="grid">' +
  card('Leave the switch alone', '<p><strong>5</strong>People on the main track die.</p>', 'option') +
  card('Pull the switch', '<p><strong>1</strong>Person on the side track dies.</p>', 'option') +
  '</div>' +
  prompt('What would you do? What principle guides your choice?'));

add(trolley, 'What if there were a footbridge?',
  '<p>The trolley is heading toward five people. There is no switch. In this version, pushing a person from a footbridge would stop the trolley and save the five, but the person would die.</p>' +
  prompt('Would you push the person? Does the way you save the five change your answer?'));

add(trolley, 'What if you knew the one person?',
  '<p>You’re back at the switch. The five people on the main track are strangers. The one person on the side track is your best friend.</p>' +
  prompt('Would you make the same choice? Do you have a special duty to someone you care about?'));

add(technology, 'What is a hacker?',
  '<p>As you watch, listen for what might make the same technical skill helpful in one situation and harmful in another.</p>' +
  externalLink('https://www.youtube.com/watch?v=DKzi5CYNFAg', 'Watch “What is a hacker?”') +
  prompt('How does permission change your judgment of someone’s actions?'));

add(technology, 'Four questions for technology ethics',
  '<div class="grid framework">' +
  card('Intent', '<p>What was the person trying to accomplish?</p>') +
  card('Consent', '<p>Did the people affected know and agree? Did the person have permission?</p>') +
  card('Responsibility', '<p>What obligations did the person have?</p>') +
  card('Impact', '<p>Who could benefit or be harmed? What actually happened?</p>') +
  '</div>');

add(technology, 'Apply the framework',
  '<p>Read the worksheet scenario. Use all four questions to explain your verdict.</p>' +
  externalLink('./cyberEthicsScenario', 'Open the scenario worksheet'));

const rules = [
  'Be kind, respectful, and responsible when using technology.',
  'Think about how your code or actions affect people.',
  'Give credit where it’s due.',
  'Don’t use others’ devices or accounts without asking.',
  'Only use software, hardware, and resources you have permission to use.',
  'Be honest online.',
  'Don’t steal or cheat with computers.',
  'Ask before you look at someone’s files.',
  'Don’t interfere with someone else’s work.',
  'Don’t use technology to hurt others.'
];
function ruleList(start, end) {
  return '<ol class="rules" reversed start="' + (10 - start) + '">' +
    rules.slice(start, end).map((rule, index) =>
      `<li><span aria-hidden="true">${10 - start - index}</span>${rule}</li>`).join('') + '</ol>';
}
add(technology, 'Top Ten Computer Ethics', ruleList(0, 5));
add(technology, 'Top Ten Computer Ethics', ruleList(5, 10));

add(cases, 'Make a decision at your table',
  '<ol class="directions">' +
  '<li>Decide whether the action was <strong>ethical</strong> or <strong>unethical</strong>. Try to agree as a table.</li>' +
  '<li>Consider the person’s intent and the actual or possible impact. Use a rule from the <strong>Top Ten</strong> to explain your verdict.</li>' +
  '<li>Name one change to the scenario that could reverse your decision.</li>' +
  '<li>If your group can’t agree, record where your reasoning differs.</li>' +
  '</ol>');

function addCase(number, title, scenario, question) {
  add(cases + ' · Case ' + number, title,
    `<p class="scenario">${scenario}</p>` + prompt(question), 'case');
}

addCase(1, 'Concert tickets',
  'Mr. Baier is going to a concert this weekend. After school, he uses his Hun laptop and a school printer to print his tickets.',
  'Was it ethical to use school resources for this?');

addCase(2, 'Sharing a school program',
  'As part of his job at Hun, Mr. Baier writes a program to help Hun teachers build their Raidernet homepages. He shares it with a friend who teaches at Lawrenceville.',
  'How would you judge Mr. Baier’s decision to share the program?');

addCase(3, 'The open email',
  'A Hun student finds a teacher’s laptop open in an unattended office. An email addressed only to Upper School faculty is on the screen. The student reads it out of curiosity and does nothing with the information.',
  'Was it ethical for the student to read the email?');

addCase(4, 'The blank Google Doc',
  'A Computer Science paper is due Friday. Mr. Baier is away that day and will start grading Monday. Papers Raidernet marks late will lose points. A student submits a blank Google Doc on Friday and finishes the paper over the weekend.',
  'Was it ethical to submit the blank document to avoid a late penalty?');

const artCase = 'Hun pays for individual drawing software accounts for students in an art class. Student B loves art but isn’t enrolled. Student A gives Student B their username and password, which Student B uses to access the program for free.';
addCase(5, 'Sharing an art account', artCase,
  'How would you judge Student A’s decision to share their login?');
addCase(6, 'Using an art account', artCase,
  'How would you judge Student B’s decision to use the login?');

addCase(7, 'The college acceptance list',
  'The head of school tells a college counselor to add colleges to this year’s public acceptance list, even though no seniors were accepted there this year. The head says past acceptances make it okay. The counselor questions the request but goes along with it out of fear of losing their job.',
  'How would you judge the counselor’s decision?');

addCase(8, 'The tagged comment',
  'Morgan disagrees with a classmate in an online forum. Frustrated, she posts a sarcastic, critical comment and tags the classmate by name.',
  'Was it ethical for Morgan to post and tag the classmate?');

const codingCase = 'Jordan is stuck on a coding exercise and asks Taylor for help. Taylor shows Jordan her completed assignment on her laptop. Jordan looks at it, starts to understand the solution, and uses the ideas to finish her own assignment.';
addCase(9, 'Getting help with code', codingCase,
  'How would you judge Jordan’s use of Taylor’s work?');
addCase(10, 'Showing completed code', codingCase,
  'How would you judge Taylor’s decision to show her completed work?');

const mathCase = 'Sam can’t figure out a math exercise and texts Mike for help. Mike sends a screenshot of his completed assignment. Sam studies the steps and uses Mike’s final answers.';
addCase(11, 'Using a friend’s answers', mathCase,
  'How would you judge Sam’s use of the screenshot and the final answers?');
addCase(12, 'Sending a screenshot', mathCase,
  'How would you judge Mike’s decision to send his completed work?');

const deck = document.querySelector('#deck');
const menu = document.querySelector('#menu');
const slideList = document.querySelector('#slide-list');
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const counter = document.querySelector('#counter');
const progress = document.querySelector('#progress');
const fullScreen = document.querySelector('#fullscreen');

let lastSection;
const jumpButtons = slides.map((slide, index) => {
  const group = slide.section.split(' · ')[0];
  if (group !== lastSection) {
    const label = document.createElement('li');
    label.className = 'group';
    label.textContent = group;
    slideList.append(label);
    lastSection = group;
  }
  const row = document.createElement('li');
  const button = document.createElement('button');
  button.type = 'button';
  const range = index === 12 ? ' · 10–6' : index === 13 ? ' · 5–1' : '';
  button.textContent = `${index + 1}. ${slide.title}${range}`;
  button.addEventListener('click', () => {
    menu.close();
    show(index, true);
  });
  row.append(button);
  slideList.append(row);
  return button;
});

function slideFromHash() {
  const match = /^#slide-(\d+)$/.exec(location.hash);
  const index = match ? Number(match[1]) - 1 : 0;
  return index >= 0 && index < slides.length ? index : 0;
}

let current = slideFromHash();
function show(index, focusHeading = false, updateHash = true) {
  current = Math.max(0, Math.min(index, slides.length - 1));
  const slide = slides[current];
  deck.innerHTML = `<article class="slide ${slide.style}" aria-labelledby="slide-title">
    <p class="section">${slide.section}</p>
    <h1 id="slide-title" tabindex="-1">${slide.title}</h1>
    <div class="copy">${slide.content}</div>
  </article>`;
  counter.textContent = `${current + 1} / ${slides.length}`;
  previous.disabled = current === 0;
  next.disabled = current === slides.length - 1;
  progress.style.transform = `scaleX(${(current + 1) / slides.length})`;
  jumpButtons.forEach((button, index) => {
    if (index === current) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
  if (updateHash) history.replaceState(null, '', `#slide-${current + 1}`);
  if (focusHeading) deck.querySelector('h1').focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

previous.addEventListener('click', () => show(current - 1, true));
next.addEventListener('click', () => show(current + 1, true));
document.querySelector('#open-menu').addEventListener('click', () => {
  menu.showModal();
  jumpButtons[current].focus();
});
document.querySelector('#close-menu').addEventListener('click', () => menu.close());
window.addEventListener('hashchange', () => show(slideFromHash(), true, false));

fullScreen.hidden = !document.fullscreenEnabled;
fullScreen.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    fullScreen.hidden = true;
  }
});
document.addEventListener('fullscreenchange', () => {
  fullScreen.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen';
});

document.addEventListener('keydown', (event) => {
  if (menu.open || event.altKey || event.ctrlKey || event.metaKey) return;
  const onControl = event.target instanceof Element && event.target.closest('button, a');
  const destinations = {
    ArrowLeft: current - 1,
    ArrowRight: current + 1,
    PageUp: current - 1,
    PageDown: current + 1,
    Home: 0,
    End: slides.length - 1
  };
  const destination = event.key === ' ' && !onControl
    ? current + (event.shiftKey ? -1 : 1)
    : destinations[event.key];
  if (typeof destination !== 'number') return;
  event.preventDefault();
  if (destination >= 0 && destination < slides.length) show(destination, true);
});

show(current, false, false);
</script>
</body>
</html>
