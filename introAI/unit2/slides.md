<style>
  :root {
    color-scheme: light;
    --ink: #202631;
    --muted: #4d5867;
    --paper: #fffdf8;
    --bg: #f4f1ea;
    --line: #d9dcd9;
    --accent: #115d56;
    --wash: #e3f1eb;
    --orange: #a94722;
    --sans: Inter, "Segoe UI", system-ui, sans-serif;
    --serif: Georgia, "Times New Roman", serif
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box
  }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--ink);
    font: 16px/1.55 var(--sans)
  }
  [hidden] {
    display: none !important
  }
  a {
    color: var(--accent);
    text-underline-offset: .2em
  }
  button {
    font: inherit;
    cursor: pointer
  }
  button:disabled {
    opacity: .4;
    cursor: default
  }
  :focus-visible {
    outline: 3px solid #286ab7;
    outline-offset: 4px
  }
  .skip {
    position: absolute;
    left: 1rem;
    top: -5rem;
    background: white;
    padding: .6rem;
    z-index: 5
  }
  .skip:focus {
    top: 1rem
  }
  .app {
    max-width: 1440px;
    margin: auto;
    padding: 0 clamp(14px, 4vw, 64px)
  }
  .bar,
  .controls,
  .toolbar,
  .choices {
    display: flex;
    align-items: center;
    gap: .65rem;
    flex-wrap: wrap
  }
  .bar {
    justify-content: space-between;
    padding: 1rem 0
  }
  .brand {
    font-weight: 750;
    text-decoration: none;
    color: var(--ink);
    display: inline-flex;
    align-items: center;
    gap: .55rem
  }
  .brand::before {
    content: "";
    width: .9rem;
    height: .9rem;
    border: 3px solid var(--accent);
    border-radius: 50%
  }
  .brand small {
    font-size: .84em;
    color: var(--muted);
    font-weight: 550
  }
  .button {
    padding: .42rem .8rem;
    border: 1px solid #b9c0bf;
    background: var(--paper);
    border-radius: .55rem;
    color: var(--ink);
    font-weight: 650
  }
  .button:hover:not(:disabled),
  .button[aria-pressed=true] {
    background: var(--wash);
    border-color: var(--accent)
  }
  .primary {
    background: #143f3d;
    color: white;
    border-color: #143f3d
  }
  .primary:hover:not(:disabled) {
    background: #215b58;
    color: white
  }
  .slide {
    min-width: 0;
    min-height: min(670px, calc(100svh - 145px));
    background: var(--paper);
    border: 1px solid var(--line);
    border-radius: 22px;
    box-shadow: 0 10px 28px #2026310b;
    padding: clamp(21px, 4vw, 56px);
    margin-bottom: .75rem;
    position: relative;
    overflow: hidden
  }
  .slide:focus {
    outline: none
  }
  .slide:focus-visible {
    outline: 3px solid #286ab7;
    outline-offset: 3px
  }
  .slide h2,
  .slide h1 {
    font: normal clamp(2rem, 4.4vw, 4.2rem)/1.04 var(--serif);
    letter-spacing: -.045em;
    margin: .18em 0 .36em;
    text-wrap: balance
  }
  .slide h3 {
    font-size: clamp(1rem, 1.45vw, 1.28rem);
    line-height: 1.25;
    margin: 0 0 .4em
  }
  .kicker {
    font-size: .78rem;
    text-transform: uppercase;
    letter-spacing: .16em;
    font-weight: 800;
    color: var(--accent);
    margin: 0;
    display: flex;
    align-items: center;
    gap: .65em
  }
  .kicker::before {
    content: "";
    width: 1.2em;
    height: 2px;
    background: currentColor
  }
  .slide p {
    margin: .35em 0 .78em
  }
  .lede {
    font-size: clamp(1.05rem, 1.7vw, 1.42rem);
    color: var(--muted);
    max-width: 63ch
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(12px, 2.1vw, 28px);
    align-items: start
  }
  .grid.three {
    grid-template-columns: repeat(3, minmax(0, 1fr))
  }
  .card {
    min-width: 0;
    padding: clamp(12px, 1.9vw, 24px);
    border: 1px solid var(--line);
    border-radius: 14px;
    background: #fff;
    font-size: clamp(1rem, 1.4vw, 1.2rem)
  }
  .card p:last-child,
  .callout p:last-child {
    margin-bottom: 0
  }
  .callout,
  .question {
    padding: .7em 1em;
    background: var(--wash);
    border-left: 4px solid var(--accent);
    border-radius: 0 9px 9px 0;
    margin-top: 1rem
  }
  .question {
    font-size: clamp(1rem, 1.6vw, 1.23rem)
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: clamp(.95rem, 1.35vw, 1.13rem);
    line-height: 1.35
  }
  th,
  td {
    padding: .63em .7em;
    border-bottom: 1px solid var(--line);
    text-align: left;
    vertical-align: top
  }
  thead th {
    background: #e5eee9;
    color: #234642;
    font-size: .93em
  }
  tbody th {
    font-weight: 750
  }
  tbody tr:nth-child(even) {
    background: #f7f8f4
  }
  .scroll {
    overflow-x: auto;
    margin: .7rem 0
  }
  .steps {
    counter-reset: step;
    list-style: none;
    margin: .7rem 0;
    padding: 0;
    display: grid;
    gap: .58rem;
    max-width: 76ch;
    font-size: clamp(1rem, 1.65vw, 1.25rem)
  }
  .steps li {
    counter-increment: step;
    display: grid;
    grid-template-columns: 1.85rem 1fr;
    align-items: start;
    gap: .65rem
  }
  .steps li::before {
    content: counter(step);
    font: 750 .86rem/1.75rem var(--sans);
    text-align: center;
    border-radius: 50%;
    background: var(--wash);
    width: 1.75rem;
    color: var(--accent)
  }
  .steps li>div {
    min-width: 0
  }
  .flow {
    display: flex;
    align-items: stretch;
    gap: .5rem;
    flex-wrap: wrap;
    margin: .85rem 0
  }
  .flow span {
    background: var(--wash);
    padding: .55rem .72rem;
    border-radius: .55rem;
    font-weight: 750
  }
  .flow b {
    align-self: center;
    color: var(--accent)
  }
  .cover {
    color: #f7f6ec;
    background: #172c2f;
    border-color: #172c2f;
    display: grid;
    align-items: center;
    grid-template-columns: 1.1fr .9fr;
    gap: 2rem
  }
  .cover .kicker {
    color: #9ee4c8
  }
  .cover h1 {
    font-size: clamp(4rem, 9vw, 8.5rem);
    line-height: .87;
    margin: .22em 0 .22em
  }
  .cover .lede {
    color: #d5e6df
  }
  .cover .button {
    background: #bdebd9;
    color: #183235;
    border-color: #bdebd9
  }
  .cover-path {
    display: grid;
    gap: .9rem;
    padding: 1.45rem;
    border: 1px solid #739991;
    border-radius: 32px;
    transform: rotate(-3deg);
    background: radial-gradient(circle, #829b9277 1px, transparent 1.5px);
    background-size: 16px 16px
  }
  .cover-node {
    background: #203d3d;
    border: 1px solid #659c8d;
    border-radius: 12px;
    padding: 1rem 1.25rem;
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    align-items: center
  }
  .cover-node strong {
    font: normal clamp(1.25rem, 3vw, 2.5rem)/1 var(--serif)
  }
  .cover-node span {
    color: #b5dcd0;
    font-size: .88rem;
    text-align: right
  }
  .cover-node:nth-child(2) {
    margin-left: 10%
  }
  .cover-node:nth-child(3) {
    margin-left: 20%
  }
  .lesson-cover {
    background: linear-gradient(135deg, #fffdf8 48%, #e0efe9)
  }
  .lesson-cover .grid {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr);
    align-items: center;
    min-height: clamp(280px, 47vh, 520px)
  }
  .lesson-cover h2 {
    font-size: clamp(2.8rem, 6.4vw, 6rem)
  }
  .lesson-cover .question {
    margin-top: 0;
    font: normal clamp(1.5rem, 2.5vw, 2.5rem)/1.25 var(--serif);
    padding: 1em
  }
  .controls {
    justify-content: space-between;
    padding: .25rem 0 .85rem
  }
  .status {
    color: var(--muted);
    font-size: .88rem;
    font-variant-numeric: tabular-nums
  }
  .progress {
    height: 4px;
    background: #d9dedb;
    border-radius: 3px;
    margin-bottom: .65rem;
    overflow: hidden
  }
  .progress span {
    display: block;
    width: 0;
    height: 100%;
    background: var(--accent);
    transition: width .18s ease
  }
  dialog {
    width: min(800px, calc(100% - 24px));
    max-height: 88vh;
    border: 1px solid var(--line);
    border-radius: 16px;
    background: var(--paper);
    color: var(--ink);
    padding: clamp(14px, 3vw, 30px)
  }
  dialog::backdrop {
    background: #102729a0
  }
  .dialog-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem
  }
  .dialog-title h2 {
    font: normal 2rem var(--serif);
    margin: .15em 0
  }
  nav .toc-link {
    display: block;
    padding: .44rem .55rem;
    border-radius: .35rem;
    text-decoration: none
  }
  .toc-link:hover,
  .toc-link[aria-current=page] {
    background: var(--wash)
  }
  nav details {
    border-bottom: 1px solid var(--line);
    padding: .35rem 0
  }
  summary {
    cursor: pointer;
    font-weight: 700
  }
  .plot {
    position: relative;
    margin: 0;
    min-width: 0
  }
  .plot canvas {
    display: block;
    width: 100%;
    height: clamp(210px, 32vh, 345px);
    border-radius: 12px;
    background: #f6f8f3
  }
  .plot figcaption {
    color: var(--muted);
    font-size: .85rem;
    margin-top: .35rem
  }
  .tree {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: .65rem;
    text-align: center;
    align-items: start
  }
  .tree .root {
    grid-column: 1/-1
  }
  .tree-node {
    display: block;
    background: var(--wash);
    border: 1px solid #9fc8b7;
    border-radius: 8px;
    padding: .38rem .55rem
  }
  .tree-node.selected {
    outline: 3px solid var(--accent);
    outline-offset: 1px;
    font-weight: 750
  }
  .tree small {
    display: block;
    color: var(--muted);
    font-weight: 700;
    padding: .22rem
  }
  .tree .branch {
    display: grid;
    gap: .3rem;
    grid-template-columns: 1fr 1fr
  }
  .tree .branch>strong {
    grid-column: 1/-1
  }
  .feedback {
    min-height: 1.5em;
    color: var(--accent);
    font-weight: 700
  }
  .digit {
    font: bold 6rem/1 var(--serif);
    text-align: center;
    color: var(--accent);
    padding: .12em;
    background: var(--wash);
    border-radius: 14px
  }
  .all-mode .slide {
    min-height: auto;
    margin-bottom: 1.4rem
  }
  .all-mode .cover {
    min-height: 460px
  }
  .all-mode .progress,
  .all-mode .controls {
    display: none
  }
  :fullscreen {
    background: var(--bg);
    overflow: auto
  }
  @media(max-width:730px) {
    .grid,
    .grid.three,
    .cover,
    .lesson-cover .grid {
      grid-template-columns: 1fr
    }
    .cover {
      gap: 1rem
    }
    .cover-path {
      transform: none;
      padding: .7rem
    }
    .cover-node {
      padding: .55rem
    }
    .lesson-cover .grid {
      min-height: 0;
      gap: .85rem
    }
    .slide {
      min-height: 0
    }
    .scroll table {
      min-width: 490px
    }
    .app {
      padding-inline: 12px
    }
  }
  @media(max-width:420px) {
    .brand small {
      display: none
    }
    .toolbar {
      gap: .3rem
    }
    .button {
      padding: .35rem .55rem
    }
    .cover h1 {
      font-size: 3.6rem
    }
  }
  @media(prefers-reduced-motion:reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      transition: none !important
    }
  }
  @media print {
    body,
    .app {
      background: white;
      max-width: none;
      padding: 0
    }
    .bar,
    .controls,
    .progress,
    .choices,
    dialog,
    .skip,
    .print-hide {
      display: none !important
    }
    .slide[hidden],
    .slide {
      display: block !important;
      break-after: page;
      min-height: 0 !important;
      box-shadow: none;
      border: 0;
      border-radius: 0;
      padding: 0;
      color: var(--ink);
      background: white
    }
    .cover .lede,
    .cover .kicker {
      color: var(--ink)
    }
    .cover-path {
      display: none
    }
    .slide:last-child {
      break-after: auto
    }
    .scroll {
      overflow: visible
    }
    .grid,
    .grid.three {
      grid-template-columns: repeat(2, minmax(0, 1fr))
    }
    .slide,
    table {
      print-color-adjust: exact
    }
    .plot canvas {
      height: 200px
    }
  }
</style>
<body>
  <a class="skip" href="#slides">Skip to slides</a>
  <div class="app" id="deck">
    <header class="bar">
      <a class="brand" href="#start">Intro to AI <small>/ Unit 2</small></a>
      <div class="toolbar">
        <button class="button" id="contents" type="button">Contents</button>
        <button class="button" id="view" type="button" aria-pressed="false">All slides</button>
        <button class="button" id="present" type="button" aria-pressed="false" hidden>Fullscreen</button>
      </div>
    </header>
    <main id="slides" tabindex="-1">
      <section class="slide cover" id="start" data-lesson="0" tabindex="-1" aria-labelledby="start-title">
        <div>
          <p class="kicker">Unit 2</p>
          <h1 id="start-title">How AI<br>Works</h1>
          <p class="lede">From rules and training data to predictions, decisions, and the systems we use.</p><a
            class="button print-hide" href="#lesson-1">Start Lesson 1 →</a>
        </div>
        <div class="cover-path" aria-hidden="true">
          <div class="cover-node"><strong>Input</strong><span>Examples or new data</span></div>
          <div class="cover-node"><strong>Model</strong><span>Rules or learned patterns</span></div>
          <div class="cover-node"><strong>Output</strong><span>A response, score, or action</span></div>
        </div>
      </section>
      <section class="slide lesson-cover" id="lesson-1" data-lesson="1" tabindex="-1" aria-labelledby="lesson-1-title">
        <div class="grid">
          <div>
            <p class="kicker">Lesson 1</p>
            <h2 id="lesson-1-title">What AI Does</h2>
          </div>
          <p class="question">What can an AI system do, and how does it decide what to do?</p>
        </div>
      </section>
      <section class="slide" id="rules-and-learning" data-lesson="1" tabindex="-1"
        aria-labelledby="rules-and-learning-title">
        <p class="kicker">Lesson 1</p>
        <h2 id="rules-and-learning-title">Rules and learned patterns</h2>
        <p class="lede">AI is a broad term for computer systems that perform tasks such as recognizing objects, using
          language, solving problems, or making decisions.</p>
        <div class="grid">
          <div class="card">
            <h3>Symbolic AI</h3>
            <p>Uses explicit rules or representations of knowledge. A scripted chatbot might use an IF–THEN rule to
              answer a question about store hours.</p>
          </div>
          <div class="card">
            <h3>Machine learning</h3>
            <p>Uses data or experience to learn patterns. A spam filter can learn from emails labeled <em>spam</em> or
              <em>not spam</em>.
            </p>
          </div>
        </div>
        <p class="callout">Systems can combine approaches. A filter might block known senders by rule and check other
          messages with a learned model.</p>
      </section>
      <section class="slide" id="chatbot-demo" data-lesson="1" tabindex="-1" aria-labelledby="chatbot-demo-title">
        <p class="kicker">Lesson 1 · Demo</p>
        <h2 id="chatbot-demo-title">Try a scripted chatbot</h2>
        <ol class="steps">
          <li>
            <div>Try a phrase that matches a chatbot rule.</div>
          </li>
          <li>
            <div>Reword it so the request means the same thing.</div>
          </li>
          <li>
            <div>Compare the responses. Find the rule in the code that explains what happened.</div>
          </li>
        </ol>
        <p><a href="https://github.com/sylviapap/chatbot">Open the scripted chatbot example</a></p>
      </section>
      <section class="slide" id="ai-tasks" data-lesson="1" tabindex="-1" aria-labelledby="ai-tasks-title">
        <p class="kicker">Lesson 1</p>
        <h2 id="ai-tasks-title">Five common AI tasks</h2>
        <p class="lede">The <strong>task</strong> is what the system does. The <strong>approach</strong> is how it does
          it. A spam filter can classify messages using rules or a learned model.</p>
        <div class="scroll" tabindex="0" role="region" aria-label="Task table">
          <table>
            <thead>
              <tr>
                <th scope="col">Task</th>
                <th scope="col">What it does</th>
                <th scope="col">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Classification</th>
                <td>Assigns an existing category.</td>
                <td>Label an email as spam or not spam.</td>
              </tr>
              <tr>
                <th scope="row">Regression</th>
                <td>Predicts a numeric value.</td>
                <td>Estimate a house’s sale price.</td>
              </tr>
              <tr>
                <th scope="row">Generation</th>
                <td>Produces content such as text, images, or music.</td>
                <td>Draft an invitation from a prompt.</td>
              </tr>
              <tr>
                <th scope="row">Clustering</th>
                <td>Groups similar items without preset category labels.</td>
                <td>Group songs by tempo and energy.</td>
              </tr>
              <tr>
                <th scope="row">Optimization</th>
                <td>Searches for the best option given a goal and constraints.</td>
                <td>Find the shortest route that visits every stop.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="callout">A streaming service can <strong>predict</strong> how much you’ll like each movie and then
          <strong>rank</strong> the movies by those predictions.
        </p>
      </section>
      <section class="slide" id="tasks-by-hand" data-lesson="1" tabindex="-1" aria-labelledby="tasks-by-hand-title">
  <p class="kicker">Lesson 1 · Activity</p>
  <h2 id="tasks-by-hand-title">AI Task Stations</h2>
  <p class="lede">Visit all five stations in any order. Work at your own pace and record your answers on your worksheet.</p>
  <div class="scroll" tabindex="0" role="region" aria-label="AI station activities">
    <table>
      <thead>
        <tr>
          <th scope="col">Station</th>
          <th scope="col">What you’ll do</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Classification</th>
          <td>Read 10 emails and label each one spam or not spam.</td>
        </tr>
        <tr>
          <th scope="row">Regression</th>
          <td>Plot the home sales, draw a line that follows the pattern, and predict the price of a 1,700 sq ft house.</td>
        </tr>
        <tr>
          <th scope="row">Generation</th>
          <td>For each of three sentences, write two possible next words, then see what word Gemini generates.</td>
        </tr>
        <tr>
          <th scope="row">Clustering</th>
          <td>Sort nine songs into three groups. Then sort them again using a different feature.</td>
        </tr>
        <tr>
          <th scope="row">Optimization</th>
          <td>Find two routes through the maze, count the steps in each, and see how short you can make your route.</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="callout">At each station, complete the task and answer the follow-up questions on your worksheet.</p>
      </section>
      <section class="slide lesson-cover" id="lesson-2" data-lesson="2" tabindex="-1" aria-labelledby="lesson-2-title">
        <div class="grid">
          <div>
            <p class="kicker">Lesson 2</p>
            <h2 id="lesson-2-title">How AI Learns from Data</h2>
          </div>
          <p class="question">How does a model learn, and how can we tell whether it works on new examples?</p>
        </div>
      </section>
      <section class="slide" id="training-testing-inference" data-lesson="2" tabindex="-1"
        aria-labelledby="training-testing-inference-title">
        <p class="kicker">Lesson 2</p>
        <h2 id="training-testing-inference-title">Training, testing, and inference</h2>
        <p class="lede">A machine learning model uses learned patterns to produce an output from an input.</p>
        <div class="grid three">
          <div class="card">
            <h3>Training</h3>
            <p>Learn from examples or experience. The filter learns from emails labeled spam or not spam.</p>
          </div>
          <div class="card">
            <h3>Testing</h3>
            <p>Run the model on examples held out of training and compare its predictions with the known labels.</p>
          </div>
          <div class="card">
            <h3>Inference</h3>
            <p>Use the trained model to produce an output. The filter predicts whether an incoming email is spam.</p>
          </div>
        </div>
        <p class="callout">Testing uses inference to measure performance. During regular use, the correct answer may be
          unknown.</p>
      </section>
      <section class="slide" id="ways-to-learn" data-lesson="2" tabindex="-1" aria-labelledby="ways-to-learn-title">
        <p class="kicker">Lesson 2</p>
        <h2 id="ways-to-learn-title">Three ways models learn</h2>
        <div class="grid three">
          <div class="card">
            <h3>Supervised learning</h3>
            <p>Examples come with labels or target values. A model learns from labeled emails or past home prices.</p>
          </div>
          <div class="card">
            <h3>Unsupervised learning</h3>
            <p>The model looks for structure in unlabeled data. It might group shoppers with similar habits.</p>
          </div>
          <div class="card">
            <h3>Reinforcement learning</h3>
            <p>An agent tries actions and learns from rewards. It might learn which game moves tend to lead to wins.</p>
          </div>
        </div>
      </section>
      <section class="slide" id="human-classifier" data-lesson="2" tabindex="-1"
        aria-labelledby="human-classifier-title">
        <p class="kicker">Lesson 2 · Activity</p>
        <h2 id="human-classifier-title">Train a human classifier</h2>
        <ol class="steps">
          <li>
            <div>With a partner, choose three categories and make up names such as <strong>Zorp</strong>,
              <strong>Blen</strong>, and <strong>Kavo</strong>. Keep their meanings private.
            </div>
          </li>
          <li>
            <div>Show classmates several labeled examples from each category. Ask them to infer the pattern.</div>
          </li>
          <li>
            <div>Show new examples without labels. Have classmates predict each category and explain what features they
              used.</div>
          </li>
          <li>
            <div>Reveal the labels. Discuss which examples helped and which test examples were difficult.</div>
          </li>
        </ol>
      </section>
      <section class="slide" id="mnist-lab" data-lesson="2" tabindex="-1" aria-labelledby="mnist-lab-title">
        <p class="kicker">Lesson 2 · Lab</p>
        <h2 id="mnist-lab-title">Classify handwritten digits</h2>
        <p class="lede">Use Teachable Machine and handwritten digit images from the MNIST dataset on Kaggle. Choose
          three digits.</p>
        <ol class="steps">
          <li>
            <div>Prepare labeled image files and set some aside for testing. If your copy contains a CSV of pixel
              values, export the examples as images first.</div>
          </li>
          <li>
            <div>Create one image class per digit. Train on the training images.</div>
          </li>
          <li>
            <div>Test on the held-out images. Record the actual digit, the prediction, and any pattern in the errors.
            </div>
          </li>
          <li>
            <div>Decide what to add to the training set. If you retrain based on what you saw, use fresh images for a
              final check.</div>
          </li>
        </ol>
        <p><a href="https://teachablemachine.withgoogle.com/">Open Teachable Machine</a></p>
      </section>
      <section class="slide lesson-cover" id="lesson-3" data-lesson="3" tabindex="-1" aria-labelledby="lesson-3-title">
        <div class="grid">
          <div>
            <p class="kicker">Lesson 3</p>
            <h2 id="lesson-3-title">AI Models and How They Work</h2>
          </div>
          <p class="question">How do different models turn inputs into predictions?</p>
        </div>
      </section>
      <section class="slide" id="compare-models" data-lesson="3" tabindex="-1" aria-labelledby="compare-models-title">
        <p class="kicker">Lesson 3</p>
        <h2 id="compare-models-title">Four models to compare</h2>
        <p class="lede">A <strong>feature</strong> is one piece of information a model uses, such as the size of a house
          in square feet.</p>
        <div class="scroll" tabindex="0" role="region" aria-label="Model table">
          <table>
            <thead>
              <tr>
                <th scope="col">Model</th>
                <th scope="col">What goes in?</th>
                <th scope="col">How does it use it?</th>
                <th scope="col">What comes out?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Decision tree</th>
                <td>Whether it’s raining and whether the court is wet.</td>
                <td>Follows questions along branches to a leaf. Training can learn splits that separate labels.</td>
                <td>Play or don’t play.</td>
              </tr>
              <tr>
                <th scope="row">Linear regression</th>
                <td>A home’s square footage.</td>
                <td>Uses a relationship fitted to past sales. With one feature, you can draw it as a line.</td>
                <td>Estimated sale price.</td>
              </tr>
              <tr>
                <th scope="row">Support vector machine (SVM)</th>
                <td>Transaction amount and recent activity.</td>
                <td>In this example, learns a boundary with a wide margin from the closest training points.</td>
                <td>Flag for review or don’t flag.</td>
              </tr>
              <tr>
                <th scope="row">Neural network</th>
                <td>Numbers representing image pixels.</td>
                <td>Passes values through connected layers with learned weights.</td>
                <td>Scores for each possible digit.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section class="slide" id="tennis-tree" data-lesson="3" tabindex="-1" aria-labelledby="tennis-tree-title">
        <p class="kicker">Lesson 3 · Activity</p>
        <h2 id="tennis-tree-title">Follow a decision tree</h2>
        <p class="lede">Read the tree as you decide whether to play tennis on an outdoor court. For each case, record
          the inputs, the path, and the prediction.</p>
        <div class="grid">
          <div>
            <div class="tree" id="tennis-diagram" aria-label="Tennis decision tree">
              <strong id="rain-node" class="tree-node root">Is it raining?</strong>
              <div><small>Yes ↓</small><span id="rain-stop" class="tree-node">Don’t play</span></div>
              <div><small>No ↓</small>
                <div class="branch"><strong id="wet-node" class="tree-node">Is the court wet?</strong>
                  <div><small>Yes ↓</small><span id="wet-stop" class="tree-node">Don’t play</span></div>
                  <div><small>No ↓</small><span id="play-node" class="tree-node">Play</span></div>
                </div>
              </div>
            </div>
            <p class="feedback" id="tree-result" role="status"></p>
          </div>
          <div>
            <div class="choices" aria-label="Tennis scenarios">
              <button class="button" type="button" data-scenario="a" aria-pressed="false">Trace A</button>
              <button class="button" type="button" data-scenario="b" aria-pressed="false">Trace B</button>
              <button class="button" type="button" data-scenario="c" aria-pressed="false">Trace C</button>
            </div>
            <div class="scroll" tabindex="0" role="region" aria-label="Situation table">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Situation</th>
                    <th scope="col">Raining?</th>
                    <th scope="col">Court wet?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">A. Rain is still falling.</th>
                    <td>Yes</td>
                    <td>Not checked</td>
                  </tr>
                  <tr>
                    <th scope="row">B. The rain just stopped.</th>
                    <td>No</td>
                    <td>Yes</td>
                  </tr>
                  <tr>
                    <th scope="row">C. The court has dried.</th>
                    <td>No</td>
                    <td>No</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <p class="callout">Which situation reaches a prediction after one question? Why do B and C reach different
          predictions?</p>
      </section>
      <section class="slide" id="house-regression" data-lesson="3" tabindex="-1"
        aria-labelledby="house-regression-title">
        <p class="kicker">Lesson 3 · Activity</p>
        <h2 id="house-regression-title">Read a line of best fit</h2>
        <p class="lede">Sketch a line that follows the four sales. Use it to estimate the sale price of a
          <strong>1,500-square-foot</strong> house. What feature and what part of the model did you use?
        </p>
        <div class="grid">
          <div>
            <div class="scroll" tabindex="0" role="region" aria-label="Square feet table">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Square feet</th>
                    <th scope="col">Sale price</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">1,000</th>
                    <td>$200,000</td>
                  </tr>
                  <tr>
                    <th scope="row">1,250</th>
                    <td>$245,000</td>
                  </tr>
                  <tr>
                    <th scope="row">1,750</th>
                    <td>$355,000</td>
                  </tr>
                  <tr>
                    <th scope="row">2,000</th>
                    <td>$400,000</td>
                  </tr>
                </tbody>
              </table>
            </div><button class="button print-hide" id="reg-toggle" type="button" aria-pressed="false">Reveal a fitted
              line</button>
            <p class="feedback" id="reg-result" role="status"></p>
          </div>
          <figure class="plot"><canvas id="reg-plot" role="img"
              aria-label="Scatterplot of the four sales listed in the table."></canvas>
            <figcaption>Horizontal axis · square feet &nbsp; / &nbsp; Vertical axis · sale price</figcaption>
          </figure>
        </div>
      </section>
      <section class="slide" id="svm-boundary" data-lesson="3" tabindex="-1" aria-labelledby="svm-boundary-title">
        <p class="kicker">Lesson 3 · Activity</p>
        <h2 id="svm-boundary-title">Draw a classification boundary</h2>
        <p class="lede">Sketch a straight line that separates the two groups. Move it to leave as much room as possible
          on each side. How would it classify <strong>(6, 4)</strong>?</p>
        <div class="grid">
          <div>
            <div class="scroll" tabindex="0" role="region" aria-label="Group table">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Group</th>
                    <th scope="col">Transaction points</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Don’t flag</th>
                    <td>(1, 2), (2, 5), (3, 3)</td>
                  </tr>
                  <tr>
                    <th scope="row">Flag for review</th>
                    <td>(7, 3), (8, 5), (9, 2)</td>
                  </tr>
                </tbody>
              </table>
            </div><button class="button print-hide" id="svm-toggle" type="button" aria-pressed="false">Reveal a
              boundary</button>
            <p class="feedback" id="svm-result" role="status"></p>
            <p><a href="https://svmplayground.vercel.app/simulation">Open the SVM Playground</a></p>
          </div>
          <figure class="plot"><canvas id="svm-plot" role="img"
              aria-label="Scatterplot of the two transaction groups listed in the table and an unlabeled point at six, four."></canvas>
            <figcaption>Horizontal axis · purchase amount score &nbsp; / &nbsp; Vertical axis · recent activity
              score<br>Circles · Don’t flag &nbsp; / &nbsp; Squares · Flag for review &nbsp; / &nbsp; Outlined point ·
              New transaction</figcaption>
          </figure>
        </div>
      </section>
      <section class="slide lesson-cover" id="lesson-4" data-lesson="4" tabindex="-1" aria-labelledby="lesson-4-title">
        <div class="grid">
          <div>
            <p class="kicker">Lesson 4</p>
            <h2 id="lesson-4-title">How Neural Networks Learn</h2>
          </div>
          <p class="question">How does a neural network make a prediction and improve during training?</p>
        </div>
      </section>
      <section class="slide" id="network-parts" data-lesson="4" tabindex="-1" aria-labelledby="network-parts-title">
        <p class="kicker">Lesson 4</p>
        <h2 id="network-parts-title">Inside a neural network</h2>
        <p class="lede">An artificial neural network is a model made of connected processing units arranged in layers.
          Deep learning uses networks with multiple layers to transform inputs such as images, audio, or text.</p>
        <div class="flow"><span>Pixels in an image</span><b aria-hidden="true">→</b><span>Input layer</span><b
            aria-hidden="true">→</b><span>Hidden layers</span><b aria-hidden="true">→</b><span>Output layer</span><b
            aria-hidden="true">→</b><span>Digit scores</span></div>
        <div class="scroll" tabindex="0" role="region" aria-label="Part table">
          <table>
            <thead>
              <tr>
                <th scope="col">Part</th>
                <th scope="col">What it does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Input layer</th>
                <td>Receives data represented as numbers.</td>
              </tr>
              <tr>
                <th scope="row">Hidden layers</th>
                <td>Transform information between the input and output.</td>
              </tr>
              <tr>
                <th scope="row">Output layer</th>
                <td>Returns a result, such as one score for each possible digit.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="callout">The language models behind tools such as ChatGPT are examples of neural networks.</p>
      </section>
      <section class="slide" id="network-parameters" data-lesson="4" tabindex="-1"
        aria-labelledby="network-parameters-title">
        <p class="kicker">Lesson 4</p>
        <h2 id="network-parameters-title">What happens inside a node?</h2>
        <div class="flow"><span>Incoming values</span><b aria-hidden="true">→</b><span>Weighted sum + bias</span><b
            aria-hidden="true">→</b><span>Activation</span><b aria-hidden="true">→</b><span>Output</span></div>
        <div class="scroll" tabindex="0" role="region" aria-label="Term table">
          <table>
            <thead>
              <tr>
                <th scope="col">Term</th>
                <th scope="col">What it means</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Node</th>
                <td>A processing unit that combines incoming values and applies an activation function.</td>
              </tr>
              <tr>
                <th scope="row">Weight</th>
                <td>A learned value that controls how strongly an input influences a node.</td>
              </tr>
              <tr>
                <th scope="row">Bias</th>
                <td>A learned offset added to the weighted sum.</td>
              </tr>
              <tr>
                <th scope="row">Activation function</th>
                <td>A rule that transforms the combined input into an output.</td>
              </tr>
              <tr>
                <th scope="row">Loss function</th>
                <td>Calculates a number that measures how far the prediction is from the training target. The result is
                  the loss.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section class="slide" id="trace-digit" data-lesson="4" tabindex="-1" aria-labelledby="trace-digit-title">
        <p class="kicker">Lesson 4 · Activity</p>
        <h2 id="trace-digit-title">Trace a digit prediction</h2>
        <div class="grid">
          <div>
            <ol class="steps">
              <li>
                <div>Sketch a network with an input layer, a hidden layer, and an output layer. Label the nodes and
                  connections.</div>
              </li>
              <li>
                <div>Feed it an image of an <strong>8</strong>. Suppose the highest score is for <strong>3</strong>.
                  That prediction is a <strong>forward pass</strong>.</div>
              </li>
              <li>
                <div>In supervised training, compare the scores with the correct label, <strong>8</strong>, to calculate
                  the loss.</div>
              </li>
              <li>
                <div><strong>Backpropagation</strong> calculates how changes to weights and biases would affect the
                  loss. The <strong>optimizer</strong> uses that information to update them. Repeat with more examples.
                </div>
              </li>
            </ol>
          </div>
          <div class="card">
            <div class="digit" aria-label="Handwritten digit is eight">8</div>
            <p><strong>Input</strong> · An image of an 8</p>
            <p><strong>Prediction</strong> · 3 has the highest score</p>
            <p><strong>Training label</strong> · 8</p>
          </div>
        </div>
        <p class="callout">During regular use, the trained model runs a forward pass with the weights and biases it
          already has.</p>
      </section>
      <section class="slide lesson-cover" id="lesson-5" data-lesson="5" tabindex="-1" aria-labelledby="lesson-5-title">
        <div class="grid">
          <div>
            <p class="kicker">Lesson 5</p>
            <h2 id="lesson-5-title">How AI Processes Images, Sound, and Language</h2>
          </div>
          <p class="question">How does a system turn raw input into information it can use?</p>
        </div>
      </section>
      <section class="slide" id="processing-inputs" data-lesson="5" tabindex="-1"
        aria-labelledby="processing-inputs-title">
        <p class="kicker">Lesson 5</p>
        <h2 id="processing-inputs-title">From raw input to information</h2>
        <div class="scroll" tabindex="0" role="region" aria-label="Area table">
          <table>
            <thead>
              <tr>
                <th scope="col">Area</th>
                <th scope="col">Input</th>
                <th scope="col">Example output</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Computer vision</th>
                <td>Images or video</td>
                <td>The location and label of objects in a camera frame.</td>
              </tr>
              <tr>
                <th scope="row">Audio processing</th>
                <td>Sound, including speech</td>
                <td>A transcript of what someone said.</td>
              </tr>
              <tr>
                <th scope="row">Natural language processing (NLP)</th>
                <td>Language, such as text or transcribed speech</td>
                <td>The intent behind a request or a generated reply.</td>
              </tr>
              <tr>
                <th scope="row">Sensor fusion</th>
                <td>Readings from multiple sensors</td>
                <td>An estimate of where an object is and how far away it is.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="callout">A vision pipeline can use programmed edge detection and a learned model. Language systems can
          use grammar rules, learned models, or both.</p>
      </section>
      <section class="slide" id="follow-the-input" data-lesson="5" tabindex="-1"
        aria-labelledby="follow-the-input-title">
        <p class="kicker">Lesson 5 · Activity</p>
        <h2 id="follow-the-input-title">Follow the input</h2>
        <div class="grid">
          <div class="card">
            <h3>Voice assistant</h3>
            <p>“Set a timer for ten minutes.”</p>
            <div class="flow"><span>Recording</span><b aria-hidden="true">→</b><span>Recognized words</span><b
                aria-hidden="true">→</b><span>Timer request</span><b aria-hidden="true">→</b><span>Action</span></div>
            <p>At which step could background noise cause a problem?</p>
          </div>
          <div class="card">
            <h3>Self-driving car</h3>
            <p>A camera helps identify an object. Radar helps estimate its distance and relative speed.</p>
            <div class="flow"><span>Camera + radar</span><b aria-hidden="true">→</b><span>Combined estimate</span></div>
            <p>What can the system infer from both readings? What changes if one sensor is unreliable?</p>
          </div>
        </div>
      </section>
      <section class="slide lesson-cover" id="lesson-6" data-lesson="6" tabindex="-1" aria-labelledby="lesson-6-title">
        <div class="grid">
          <div>
            <p class="kicker">Lesson 6</p>
            <h2 id="lesson-6-title">How AI Systems Work Together</h2>
          </div>
          <p class="question">How do AI and ordinary software work together inside a real product?</p>
        </div>
      </section>
      <section class="slide" id="applied-ai" data-lesson="6" tabindex="-1" aria-labelledby="applied-ai-title">
        <p class="kicker">Lesson 6</p>
        <h2 id="applied-ai-title">From input to action</h2>
        <p class="lede">An applied AI system uses one or more AI components to do a real job. A voice assistant can use
          AI to interpret a request and ordinary software to start a timer.</p>
        <div class="scroll" tabindex="0" role="region" aria-label="System table">
          <table>
            <thead>
              <tr>
                <th scope="col">System</th>
                <th scope="col">Example input</th>
                <th scope="col">What it does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Recommendation engine</th>
                <td>Viewing history and movie information</td>
                <td>Scores and ranks movies to recommend.</td>
              </tr>
              <tr>
                <th scope="row">Autonomous system</th>
                <td>Camera images and other sensor readings</td>
                <td>Detects what is around it and decides how to move.</td>
              </tr>
              <tr>
                <th scope="row">Virtual assistant</th>
                <td>Spoken or typed requests</td>
                <td>Identifies what the user wants and responds or takes an action.</td>
              </tr>
              <tr>
                <th scope="row">Expert system</th>
                <td>Facts about a case, such as equipment readings</td>
                <td>Applies expert-written rules to suggest a next step.</td>
              </tr>
              <tr>
                <th scope="row">Fraud detector</th>
                <td>Transaction details and account history</td>
                <td>Scores or flags unusual transactions for review.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section class="slide" id="map-a-system" data-lesson="6" tabindex="-1" aria-labelledby="map-a-system-title">
        <p class="kicker">Lesson 6 · Activity</p>
        <h2 id="map-a-system-title">Map a real AI system</h2>
        <div class="flow"><span>Input</span><b aria-hidden="true">→</b><span>AI task or rule</span><b
            aria-hidden="true">→</b><span>Output or action</span></div>
        <ol class="steps">
          <li>
            <div>Choose a system and identify a specific input, the AI task or rule, and the output or action.</div>
          </li>
          <li>
            <div>If there are several components, show what each passes to the next. For a rule-based system, give one
              example rule.</div>
          </li>
          <li>
            <div>For a learned model, identify feedback that could help evaluate or retrain it later. A streaming
              service might log what viewers watch after seeing a recommendation.</div>
          </li>
          <li>
            <div>Share your map. Explain where a mistake could happen and what the user would see.</div>
          </li>
        </ol>
      </section>
    </main>
    <div class="progress" aria-hidden="true"><span id="progress"></span></div>
    <footer class="controls" aria-label="Slide navigation">
      <button class="button" type="button" id="prev">← Previous</button>
      <span class="status" id="status" aria-live="polite"></span>
      <button class="button primary" type="button" id="next">Next →</button>
    </footer>
  </div>
  <dialog id="outline" aria-labelledby="outline-title">
    <div class="dialog-title">
      <h2 id="outline-title">Contents</h2>
      <form method="dialog"><button type="submit" class="button">Close</button></form>
    </div>
    <nav id="outline-links" aria-label="Lessons and slides"></nav>
  </dialog>
  <noscript>
    <style>
      .toolbar,
      .controls,
      .progress,
      .choices,
      .print-hide {
        display: none !important
      }
      .slide {
        min-height: auto
      }
    </style>
  </noscript>
  <script>
    'use strict';
    const slides = [...document.querySelectorAll('.slide')];
    const byId = id => document.getElementById(id);
    const heading = slide => slide.querySelector('h1,h2');
    const outline = byId('outline');
    const outlineNav = byId('outline-links');
    const view = byId('view');
    const previous = byId('prev');
    const next = byId('next');
    const fullscreen = byId('present');
    let current = 0;
    let all = false;
    for (const slide of slides) {
      const link = document.createElement('a');
      link.className = 'toc-link';
      link.href = '#' + slide.id;
      link.textContent = heading(slide).textContent;
      if (slide.matches('.cover, .lesson-cover')) {
        if (slide.matches('.cover')) {
          link.textContent = 'How AI Works';
          outlineNav.append(link);
        } else {
          const group = document.createElement('details');
          group.id = 'contents-lesson-' + slide.dataset.lesson;
          const summary = document.createElement('summary');
          summary.textContent = 'Lesson ' + slide.dataset.lesson + ' · ' + link.textContent;
          link.textContent = 'Open lesson';
          group.append(summary, link);
          outlineNav.append(group);
        }
      } else {
        byId('contents-lesson-' + slide.dataset.lesson).append(link);
      }
    }
    function updateSlide(index, { writeHash = true, moveFocus = false } = {}) {
      current = Math.max(0, Math.min(slides.length - 1, index));
      const active = slides[current];
      slides.forEach((slide, position) => { slide.hidden = !all && position !== current; });
      previous.disabled = current === 0;
      next.disabled = current === slides.length - 1;
      byId('status').textContent = (current + 1) + ' / ' + slides.length +
        (active.dataset.lesson === '0' ? ' · Unit 2' : ' · Lesson ' + active.dataset.lesson);
      byId('progress').style.width = ((current + 1) / slides.length * 100) + '%';
      outlineNav.querySelectorAll('a').forEach(link => {
        if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
      if (writeHash && location.hash !== '#' + active.id) history.pushState(null, '', '#' + active.id);
      if (moveFocus) {
        active.focus({ preventScroll: true });
        if (all) active.scrollIntoView({ block: 'start' });
        else window.scrollTo(0, 0);
      }
      requestAnimationFrame(drawCharts);
    }
    function indexFromHash() {
      const match = slides.findIndex(slide => '#' + slide.id === location.hash);
      return match < 0 ? 0 : match;
    }
    previous.addEventListener('click', () => updateSlide(current - 1, { moveFocus: true }));
    next.addEventListener('click', () => updateSlide(current + 1, { moveFocus: true }));
    window.addEventListener('hashchange', () => updateSlide(indexFromHash(), { writeHash: false, moveFocus: true }));
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
      const index = slides.findIndex(slide => '#' + slide.id === link.hash);
      if (index === -1) return;
      event.preventDefault();
      if (outline.open) outline.close();
      updateSlide(index, { moveFocus: true });
    });
    byId('contents').addEventListener('click', () => {
      const group = outlineNav.querySelector('[aria-current]')?.closest('details');
      if (group) group.open = true;
      outline.showModal();
    });
    view.addEventListener('click', () => {
      all = !all;
      document.body.classList.toggle('all-mode', all);
      view.setAttribute('aria-pressed', String(all));
      view.textContent = all ? 'Slide view' : 'All slides';
      updateSlide(current, { writeHash: false });
    });
    document.addEventListener('keydown', event => {
      if (all || outline.open || event.altKey || event.metaKey || event.ctrlKey ||
        event.target.closest('input,textarea,select,[contenteditable],.scroll')) return;
      const keys = {
        ArrowLeft: current - 1, PageUp: current - 1, ArrowRight: current + 1,
        PageDown: current + 1, Home: 0, End: slides.length - 1
      };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      updateSlide(keys[event.key], { moveFocus: true });
    });
    if (document.fullscreenEnabled && document.documentElement.requestFullscreen) {
      fullscreen.hidden = false;
      fullscreen.addEventListener('click', async () => {
        try {
          if (document.fullscreenElement) await document.exitFullscreen();
          else await document.documentElement.requestFullscreen();
        } catch {
          fullscreen.textContent = 'Fullscreen unavailable';
        }
      });
      document.addEventListener('fullscreenchange', () => {
        const active = Boolean(document.fullscreenElement);
        fullscreen.setAttribute('aria-pressed', String(active));
        fullscreen.textContent = active ? 'Exit fullscreen' : 'Fullscreen';
        requestAnimationFrame(drawCharts);
      });
    }
    const treeCases = {
      a: [['rain-node', 'rain-stop'], 'Raining → Don’t play. One question was enough.'],
      b: [['rain-node', 'wet-node', 'wet-stop'], 'No rain → Wet court → Don’t play.'],
      c: [['rain-node', 'wet-node', 'play-node'], 'No rain → Dry court → Play.'],
    };
    const scenarioButtons = [...document.querySelectorAll('[data-scenario]')];
    scenarioButtons.forEach(button => {
      button.addEventListener('click', () => {
        const [path, result] = treeCases[button.dataset.scenario];
        scenarioButtons.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
        byId('tennis-diagram').querySelectorAll('.tree-node').forEach(node => {
          node.classList.toggle('selected', path.includes(node.id));
        });
        byId('tree-result').textContent = result;
      });
    });
    const plotConfig = {
      reg: {
        bounds: [900, 2100, 150, 450], xTicks: [1000, 1250, 1500, 1750, 2000],
        yTicks: [150, 200, 250, 300, 350, 400, 450],
        formatY: value => '$' + value + 'k',
        groups: [{ color: '#115d56', points: [[1000, 200], [1250, 245], [1750, 355], [2000, 400]] }],
        result: 'The fitted line estimates $300,000 at 1,500 square feet.',
        prompt: 'Reveal a fitted line',
        description: 'Scatterplot of the four sales listed in the table.',
      },
      svm: {
        bounds: [0, 10, 0, 6], xTicks: [0, 2, 4, 6, 8, 10], yTicks: [0, 1, 2, 3, 4, 5, 6],
        formatY: value => String(value),
        groups: [
          { color: '#115d56', points: [[1, 2], [2, 5], [3, 3]] },
          { color: '#a94722', points: [[7, 3], [8, 5], [9, 2]], square: true },
        ],
        result: 'A boundary at x = 5 puts (6, 4) on the flag-for-review side.',
        prompt: 'Reveal a boundary',
        description: 'Scatterplot of the two transaction groups listed in the table and an unlabeled point at six, four.',
      },
    };
    const revealed = new Set();
    function drawPlot(name) {
      const canvas = byId(name + '-plot');
      const plot = plotConfig[name];
      const visible = revealed.has(name);
      const width = canvas.clientWidth || 560;
      const height = canvas.clientHeight || 260;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const context = canvas.getContext('2d');
      if (!context) return;
      context.scale(dpr, dpr);
      const [xMin, xMax, yMin, yMax] = plot.bounds;
      const left = name === 'reg' ? 55 : 34;
      const right = width - 23;
      const top = 16;
      const bottom = height - 32;
      const x = value => left + (value - xMin) / (xMax - xMin) * (right - left);
      const y = value => bottom - (value - yMin) / (yMax - yMin) * (bottom - top);
      const line = (x1, y1, x2, y2, color, size = 1, dash = []) => {
        context.beginPath();
        context.setLineDash(dash);
        context.strokeStyle = color;
        context.lineWidth = size;
        context.moveTo(x(x1), y(y1));
        context.lineTo(x(x2), y(y2));
        context.stroke();
        context.setLineDash([]);
      };
      const dot = (pointX, pointY, color, { square = false, outlined = false } = {}) => {
        context.fillStyle = color;
        context.strokeStyle = '#202631';
        context.lineWidth = 2;
        if (square) context.fillRect(x(pointX) - 5, y(pointY) - 5, 10, 10);
        else {
          context.beginPath();
          context.arc(x(pointX), y(pointY), 5.5, 0, Math.PI * 2);
          context.fill();
          if (outlined) context.stroke();
        }
      };
      context.font = '12px system-ui, sans-serif';
      context.fillStyle = '#3b4653';
      context.textAlign = 'right';
      context.textBaseline = 'middle';
      for (const tick of plot.yTicks) {
        line(xMin, tick, xMax, tick, '#d8dfd9');
        context.fillText(plot.formatY(tick), left - 7, y(tick));
      }
      context.textAlign = 'center';
      context.textBaseline = 'top';
      for (const tick of plot.xTicks) {
        line(tick, yMin, tick, yMax, '#d8dfd9');
        context.fillText(tick.toLocaleString('en-US'), x(tick), bottom + 7);
      }
      line(xMin, yMin, xMax, yMin, '#586570', 1.3);
      line(xMin, yMin, xMin, yMax, '#586570', 1.3);
      if (visible && name === 'reg') {
        line(900, 177.6, 2100, 422.4, '#115d56', 2.5);
        line(1500, 150, 1500, 300, '#69747a', 1.5, [4, 4]);
        line(900, 300, 1500, 300, '#69747a', 1.5, [4, 4]);
        dot(1500, 300, '#fffdf8', { outlined: true });
      }
      if (visible && name === 'svm') {
        line(3, 0, 3, 6, '#748b87', 1.4, [5, 4]);
        line(7, 0, 7, 6, '#748b87', 1.4, [5, 4]);
        line(5, 0, 5, 6, '#202631', 2.5);
      }
      plot.groups.forEach(group => {
        group.points.forEach(([pointX, pointY]) => dot(pointX, pointY, group.color, group));
      });
      if (name === 'svm') dot(6, 4, visible ? '#eb956f' : '#fffdf8', { outlined: true });
      canvas.setAttribute('aria-label', plot.description + (visible ? ' ' + plot.result : ''));
    }
    function drawCharts() {
      Object.keys(plotConfig).forEach(drawPlot);
    }
    for (const [name, plot] of Object.entries(plotConfig)) {
      const toggle = byId(name + '-toggle');
      toggle.addEventListener('click', () => {
        if (revealed.has(name)) revealed.delete(name);
        else revealed.add(name);
        const visible = revealed.has(name);
        toggle.setAttribute('aria-pressed', String(visible));
        toggle.textContent = visible ? 'Hide answer' : plot.prompt;
        byId(name + '-result').textContent = visible ? plot.result : '';
        drawPlot(name);
      });
    }
    window.addEventListener('resize', () => requestAnimationFrame(drawCharts));
    window.addEventListener('beforeprint', drawCharts);
    updateSlide(indexFromHash(), { writeHash: false });
  </script>
</body>