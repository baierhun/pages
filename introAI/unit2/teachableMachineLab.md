<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0e172a">
<title>Teachable Machine Lab</title>
<style>
  :root {
    font-family: Arial, Helvetica, sans-serif;
    color: #18233d;
    background: #0e172a;
    --ink: #18233d;
    --text: #303d53;
    --paper: #f7f6f2;
    --navy: #17233c;
    --yellow: #ffdc79;
  }
  *, *::before, *::after { box-sizing: border-box; }
  [hidden] { display: none !important; }
  body { margin: 0; }
  .presentation {
    min-height: 100vh;
    min-height: 100dvh;
    display: grid;
    align-content: center;
    justify-items: center;
    gap: 12px;
    padding: 12px;
  }
  .deck {
    width: min(100%, calc((100dvh - 83px) * 16 / 9));
    container-type: inline-size;
    background: var(--paper);
    box-shadow: 0 8px 32px #0005;
  }
  .slide {
    --accent: #473ba5;
    --tint: #ebe8ff;
    min-height: 56.25cqi;
    padding: 4.7cqi 6cqi 4.4cqi;
    font-size: clamp(1rem, 2.65cqi, 4rem);
    line-height: 1.28;
  }
  .build { --accent: #08675b; --tint: #dfefe8; }
  .gallery { --accent: #984024; --tint: #f4dfd5; }
  .dark {
    --accent: var(--yellow);
    background: var(--navy);
    color: #fff;
  }
  h1, h2, h3, p, ol, dl, dd { margin: 0; }
  h1, h2, h3 { line-height: 1.08; }
  h2 { font-size: clamp(1.75rem, 4.6cqi, 6.5rem); letter-spacing: -.025em; }
  h3 { font-size: 1.03em; }
  .section {
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: .09em;
    font-size: clamp(.74rem, 1.45cqi, 2rem);
    font-weight: 700;
    margin-bottom: 1.1cqi;
  }
  .cover {
    display: grid;
    grid-template-columns: 1.3fr 1fr;
    align-items: center;
    gap: 6cqi;
  }
  .cover h1 { font-size: clamp(2.5rem, 7.2cqi, 10rem); letter-spacing: -.045em; }
  .cover p { color: #e5eafe; margin-top: 2.35cqi; }
  .sticky {
    display: grid;
    place-items: center;
    justify-self: center;
    width: 27cqi;
    aspect-ratio: 1;
    background: var(--yellow);
    color: var(--navy);
    font-size: 17cqi;
    font-weight: 700;
    line-height: 1;
    transform: rotate(-8deg);
    box-shadow: 1.6cqi 1.6cqi #0d1528;
  }
  .steps {
    display: grid;
    gap: 2cqi;
    margin-top: 4cqi;
    padding-left: 1.5em;
  }
  .steps li { padding-left: .35em; }
  .steps li::marker { color: var(--accent); font-weight: 700; }
  .steps small {
    display: block;
    margin-top: .45em;
    color: var(--text);
    font-size: .76em;
  }
  .callout {
    margin-top: 3.2cqi;
    padding: 1.75cqi 2cqi;
    background: var(--tint);
    color: var(--ink);
  }
  .callout h3 { margin-bottom: .45em; color: var(--accent); }
  .callout p + p { margin-top: .25em; }
  .callout.compact { font-size: .82em; }
  .choices {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3.1cqi;
    margin-top: 4.6cqi;
  }
  .choices article { padding-top: 1.65cqi; border-top: 3px solid var(--accent); }
  .choices h3 { font-size: 1.35em; }
  .choices p { margin-top: .5em; color: var(--text); }
  .choices .project { color: var(--accent); font-weight: 700; font-size: .84em; }
  .target { margin-top: 3.4cqi; color: var(--accent); font-weight: 700; font-size: 1.16em; }
  .tips { display: grid; gap: 1.25cqi; margin-top: 2.5cqi; color: var(--text); }
  .train { margin-top: 2.3cqi; font-weight: 700; }
  .score { display: flex; align-items: center; flex-wrap: wrap; gap: .3em 1.4em; }
  .score strong { color: var(--accent); font-size: 1.6em; }
  .terms { margin-top: 3.8cqi; }
  .terms div {
    display: grid;
    grid-template-columns: minmax(7.1em, 1fr) 3fr;
    gap: .6em;
    padding: 1.5cqi 0;
    border-top: 1px solid #53627d;
  }
  .terms dt { font-weight: 700; color: var(--accent); }
  .connection { margin-top: 3.2cqi; font-size: .84em; color: #e5eafe; }
  .rotation .steps { gap: 2.6cqi; }
  .rotation .callout { background: var(--yellow); margin-top: 4.5cqi; font-weight: 700; }
  .reflection { font-size: 1.38em; font-weight: 700; padding: 3.1cqi 2.5cqi; }
  .controls {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px;
    color: #f2f5ff;
    font-size: .95rem;
  }
  .controls button {
    border: 1px solid #647391;
    border-radius: 6px;
    padding: 8px 12px;
    min-height: 40px;
    background: #253350;
    color: inherit;
    cursor: pointer;
    font: inherit;
  }
  .controls button:hover:not(:disabled) { background: #37496f; }
  .controls button:disabled { opacity: .5; cursor: default; }
  .controls output { min-width: 4.8em; text-align: center; font-variant-numeric: tabular-nums; }
  .controls button:focus-visible { outline: 3px solid var(--yellow); outline-offset: 2px; }
  .controls .fullscreen { margin-left: 6px; }
  .status:empty { display: none; }
  .status { width: 100%; margin-top: 4px; text-align: center; }
  @media (max-aspect-ratio: 4/3) {
    .deck { width: 100%; }
  }
  @media (max-width: 620px) {
    .slide { min-height: 64cqi; padding: 6cqi; }
    .cover { grid-template-columns: 1fr; min-height: 78cqi; }
    .sticky { justify-self: start; }
    .choices { gap: 5cqi; }
    .callout { padding: 3cqi; }
    .terms div { grid-template-columns: 1fr; gap: .2em; padding: 2cqi 0; }
  }
  @media (max-width: 400px) {
    .choices { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>
<div class="presentation" id="presentation">
  <main class="deck" id="deck" aria-label="Teachable Machine Lab slides">
    <section class="slide cover dark" id="start" aria-labelledby="title">
      <div>
        <h1 id="title">Teachable<br>Machine Lab</h1>
        <p>Train a classifier. Test it with new examples.</p>
      </div>
      <div class="sticky" aria-hidden="true">7</div>
    </section>
    <section class="slide" id="digit-warmup" aria-labelledby="digit-title">
      <p class="section">Part 1 · Digit warm-up</p>
      <h2 id="digit-title">Try the handwritten digit classifier</h2>
      <ol class="steps">
        <li>Download the project from Canvas and open it in Teachable Machine.</li>
        <li>The digit examples are loaded. Click <strong>Train Model</strong>.</li>
        <li>Write different digits on sticky notes. Hold them up to the camera one at a time.</li>
      </ol>
      <aside class="callout compact">
        <h3>What did you notice?</h3>
        <p>Which digits did the model recognize easily? Which gave it trouble?</p>
        <p>What happens if you write the same digit a different way?</p>
      </aside>
    </section>
    <section class="slide build" id="choose-a-model" aria-labelledby="choose-title">
      <p class="section">Part 2 · Build your own model</p>
      <h2 id="choose-title">Choose a classifier</h2>
      <div class="choices">
        <article>
          <h3>Doodles</h3>
          <p class="project">Image Project</p>
          <p>Teach the model to tell different drawings apart, such as stars, flowers, and lightning bolts.</p>
        </article>
        <article>
          <h3>Poses</h3>
          <p class="project">Pose Project</p>
          <p>Teach the model to recognize poses you choose. Pick poses classmates can easily copy.</p>
        </article>
      </div>
      <p class="callout"><strong>Choose at least 3 categories.</strong> Give each one a clear name.</p>
    </section>
    <section class="slide build" id="train" aria-labelledby="train-title">
      <p class="section">Part 2 · Build your own model</p>
      <h2 id="train-title">Collect examples and train</h2>
      <p class="target">Aim for at least 30 samples per category.</p>
      <div class="tips">
        <p><strong>Doodles.</strong> Draw several versions of each doodle.</p>
        <p><strong>Poses.</strong> Repeat each pose. Vary your angle or position.</p>
      </div>
      <p class="train">When your examples are ready, click Train Model.</p>
      <aside class="callout compact">
        <h3>Optional Background class for doodles</h3>
        <p>Add samples of the scene without a doodle, such as a blank sticky note. The model can then predict <strong>Background</strong>.</p>
      </aside>
    </section>
    <section class="slide build" id="test" aria-labelledby="test-title">
      <p class="section">Part 2 · Build your own model</p>
      <h2 id="test-title">Test with fresh examples</h2>
      <ol class="steps">
        <li>Try at least <strong>2 new examples</strong> per doodle or pose category.
          <small>Draw a fresh doodle or step out of the pose and try it again.</small>
        </li>
        <li>Pick the label you expect before you check the prediction.</li>
        <li>Count the correct predictions and the total tries.</li>
      </ol>
      <p class="callout score"><strong>5 out of 6</strong> <span>Be ready to share your total.</span></p>
    </section>
    <section class="slide dark" id="inference" aria-labelledby="inference-title">
      <p class="section">Part 2 · Build your own model</p>
      <h2 id="inference-title">Training, testing, and inference</h2>
      <dl class="terms">
        <div><dt>Training</dt><dd>The model learns from labeled examples.</dd></div>
        <div><dt>Testing</dt><dd>You compare predictions with the labels you expect.</dd></div>
        <div><dt>Inference</dt><dd>The trained model predicts a label for a new example.</dd></div>
      </dl>
      <p class="connection">You used inference each time your model made a prediction during testing.</p>
    </section>
    <section class="slide gallery" id="station-setup" aria-labelledby="setup-title">
      <p class="section">Part 3 · Gallery walk</p>
      <h2 id="setup-title">Set up your station</h2>
      <p class="target">Use your Directions and Feedback Sheet.</p>
      <ol class="steps">
        <li>List the doodle or pose categories visitors can try.</li>
        <li>Write a short instruction that tells them what to do.</li>
        <li>Leave your model open in <strong>Preview</strong>.</li>
      </ol>
    </section>
    <section class="slide gallery dark rotation" id="gallery-walk" aria-labelledby="walk-title">
      <p class="section">Part 3 · Gallery walk</p>
      <h2 id="walk-title">Try a classmate’s model</h2>
      <ol class="steps">
        <li>Read the station directions and pick a category.</li>
        <li>Try a fresh doodle or pose. Check the prediction.</li>
        <li>Record what the model predicted on the station sheet.</li>
      </ol>
      <p class="callout">Move to the next station when your teacher gives the signal.</p>
    </section>
    <section class="slide gallery" id="reflection" aria-labelledby="reflection-title">
      <p class="section">Part 3 · Gallery walk</p>
      <h2 id="reflection-title">Read your station feedback</h2>
      <p class="target">Return to your station and read what visitors noticed.</p>
      <p class="callout reflection">What training examples would you add next, and why?</p>
    </section>
  </main>
  <nav class="controls" aria-label="Slide controls" hidden>
    <button id="previous" type="button" aria-label="Previous slide" title="Previous slide (Left Arrow)">← Previous</button>
    <output id="slide-count" aria-live="polite"></output>
    <button id="next" type="button" aria-label="Next slide" title="Next slide (Right Arrow or Space)">Next →</button>
    <button id="fullscreen" class="fullscreen" type="button" title="Toggle fullscreen (F)">Fullscreen</button>
    <p class="status" id="status" role="status"></p>
  </nav>
</div>
<script>
  const presentation = document.getElementById('presentation');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const controls = document.querySelector('.controls');
  const previous = document.getElementById('previous');
  const next = document.getElementById('next');
  const slideCount = document.getElementById('slide-count');
  const fullscreen = document.getElementById('fullscreen');
  const status = document.getElementById('status');
  let current = 0;
  function showSlide(index, updateHash = true) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((slide, position) => { slide.hidden = position !== current; });
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    slideCount.textContent = (current + 1) + ' / ' + slides.length;
    status.textContent = '';
    if (updateHash) {
      history.replaceState(null, '', '#' + slides[current].id);
    }
    window.scrollTo(0, 0);
  }
  function showSlideFromHash() {
    const index = slides.findIndex(slide => '#' + slide.id === location.hash);
    showSlide(index, false);
  }
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await presentation.requestFullscreen();
      }
      status.textContent = '';
    } catch {
      status.textContent = 'Fullscreen is unavailable in this view. Open the HTML file in its own browser tab.';
    }
  }
  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', () => {
    fullscreen.textContent = document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen';
  });
  previous.addEventListener('click', () => showSlide(current - 1));
  next.addEventListener('click', () => showSlide(current + 1));
  window.addEventListener('hashchange', showSlideFromHash);
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    if (event.key === ' ' && event.target.closest('button')) return;
    const destinations = {
      ArrowRight: current + 1,
      PageDown: current + 1,
      ' ': current + 1,
      ArrowLeft: current - 1,
      PageUp: current - 1,
      Home: 0,
      End: slides.length - 1
    };
    if (Object.hasOwn(destinations, event.key)) {
      event.preventDefault();
      showSlide(destinations[event.key]);
    } else if (event.key.toLowerCase() === 'f' && !fullscreen.hidden && !event.repeat) {
      event.preventDefault();
      toggleFullscreen();
    }
  });
  showSlideFromHash();
  controls.hidden = false;
</script>
</body>
</html>
