<style>
* { box-sizing: border-box; }
[hidden] { display: none !important; }
body {
    min-height: 100vh;
    min-height: 100dvh;
    margin: 0;
    padding: clamp(12px, 4vw, 36px);
    display: grid;
    place-items: center;
    background: radial-gradient(ellipse at 5% 5%, #f0dbff, transparent 48%),
                radial-gradient(ellipse at 100% 95%, #b9f2eb, transparent 54%), #f8f7ff;
    color: #242041;
    font: 1rem/1.55 system-ui, sans-serif;
}
main {
    width: min(100%, 52rem);
    display: grid;
    grid-template-columns: 1fr 1.1fr;
    overflow: hidden;
    border-radius: 28px;
    background: #fff;
    box-shadow: 0 22px 64px #35256824, 0 0 0 1px #4b2b8314;
}
header, .content { padding: clamp(24px, 5vw, 42px); }
header {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    background: linear-gradient(150deg, #472598, #6534bc 62%, #4932a1);
    color: white;
}
.brand {
    margin: 0 0 16px;
    padding: 4px 11px;
    border-radius: 6px;
    background: #d7faf1;
    color: #24454a;
    font-size: .84rem;
    font-weight: 750;
}
h1 { margin: 0; font-size: clamp(2rem, 4.7vw, 2.9rem); line-height: 1.05; }
h2 { margin: 0 0 4px; font-size: 1.65rem; line-height: 1.2; }
p { margin: 0; }
header > p:last-child { margin-top: 16px; color: #f0e6ff; }
.round { margin-bottom: 12px; color: #563398; font-size: .88rem; font-weight: 750; }
.description { margin-bottom: 18px; color: #514a6a; }
label { display: block; margin: 11px 0 4px; font-weight: 650; }
input, button { width: 100%; padding: 9px 12px; border-radius: 9px; font: inherit; }
input { border: 1px solid #a59bbd; color: inherit; background: #faf8ff; }
button {
    margin-top: 15px;
    border: 1px solid transparent;
    background: #5631ae;
    color: white;
    font-weight: 750;
    cursor: pointer;
}
button:hover { background: #442687; }
button:disabled { opacity: .65; cursor: default; }
:focus-visible { outline: 3px solid #00796e; outline-offset: 3px; }
#feedback { min-height: 1.55em; margin-top: 8px; color: #692b64; font-size: .92rem; }
details { margin-top: 4px; font-size: .92rem; }
summary { width: fit-content; color: #53309b; cursor: pointer; text-decoration: underline; }
.secondary { background: #efe7ff; color: #442687; }
.secondary:hover { background: #e2d4fa; }
#part-three-gate { margin-top: 14px; }
#part-three-gate p {
    padding: 10px 12px;
    border-radius: 9px;
    background: #e6f8f3;
    color: #24454a;
}
#demo-output {
    height: 9rem;
    overflow: auto;
    margin: 16px 0 8px;
    padding: 10px 14px;
    border-radius: 9px;
    background: #242041;
    color: #d7faf1;
}
#demo-output span {
    display: block;
    content-visibility: auto;
    contain-intrinsic-height: var(--batch-height);
}
#demo-result { color: #514a6a; }
details p { margin-top: 6px; padding: 8px 10px; border-radius: 8px; background: #fff1cc; }
.success { padding-top: 20px; text-align: center; }
.success p { margin-top: 8px; color: #514a6a; }
.confetti { display: flex; justify-content: center; gap: 11px; margin: 0 0 22px; }
.confetti span {
    width: 12px;
    height: 15px;
    border-radius: 3px;
    transform: translateY(var(--rise)) rotate(var(--tilt));
    background: var(--color);
    animation: pop .65s ease-out both;
}
@keyframes pop {
    from { opacity: 0; transform: translateY(18px) scale(.3); }
    to { opacity: 1; transform: translateY(var(--rise)) rotate(var(--tilt)); }
}
@media (prefers-reduced-motion: reduce) {
    .confetti span { animation: none; }
}
@media (max-width: 650px) {
    main { grid-template-columns: 1fr; }
}
</style>
<body>
  <main>
    <header>
      <p class="brand">Robotics Club Portal</p>
      <h1>Maya’s Password Challenge</h1>
      <p>Try signing in as Maya, a fictional student. You have unlimited guesses.</p>
    </header>
    <div class="content">
      <section id="login" aria-labelledby="login-title">
        <p class="round" id="round-label">Round 1 of 2</p>
        <h2 id="login-title" tabindex="-1">Sign in</h2>
        <p class="description" id="round-description">Maya is on the robotics team. Her dog is Waffles, and she graduates in 2030.</p>
        <form id="challenge" autocomplete="off" aria-describedby="round-description">
          <label for="username">Username</label>
          <input id="username" type="text" value="maya" autocapitalize="none" spellcheck="false" required>
          <label for="guess">Password</label>
          <input id="guess" type="password" autocapitalize="none" spellcheck="false" required>
          <button id="sign-in" type="submit" disabled>Sign in</button>
        </form>
        <p id="feedback" role="status"></p>
        <details id="hint" hidden>
          <summary>Show hint</summary>
          <p>A special character is required. Maya put it at the end of her password.</p>
        </details>
      </section>
      <section id="success" class="success" aria-labelledby="success-title" hidden>
        <div class="confetti" aria-hidden="true">
          <span style="--color: #eb659c; --rise: 3px; --tilt: -26deg"></span>
          <span style="--color: #ffbd4a; --rise: -6px; --tilt: 22deg"></span>
          <span style="--color: #8b62dc; --rise: 1px; --tilt: -15deg"></span>
          <span style="--color: #19a88d; --rise: -9px; --tilt: 35deg"></span>
          <span style="--color: #eb659c; --rise: 5px; --tilt: 24deg"></span>
        </div>
        <h2 id="success-title" tabindex="-1"></h2>
        <p id="success-message"></p>
        <button id="continue" type="button">Continue to Round 2</button>
      </section>
      <div id="part-three-gate" hidden>
        <p>Maya used unrelated words, so knowing her pet’s name or graduation year gives you fewer clues. Her longer passphrase also gives a computer far more combinations to try.</p>
        <button id="open-demo" class="secondary" type="button">Continue to Part 3</button>
      </div>
      <section id="demo" aria-labelledby="demo-title" hidden>
        <p class="round">Part 3</p>
        <h2 id="demo-title" tabindex="-1">Brute-force demo</h2>
        <p class="description" id="demo-description">Pick a made-up code with three characters. You can use uppercase or lowercase letters, digits, and symbols like ! or #. Watch the guesses a brute-force search would make.</p>
        <form id="demo-form" autocomplete="off" aria-describedby="demo-description">
          <label for="demo-code">Your three-character demo code</label>
          <input id="demo-code" type="password" pattern="[!-~]{3}" title="Enter three letters, digits, or punctuation marks, with no spaces." maxlength="3" autocapitalize="none" spellcheck="false" required>
          <button id="start-demo" type="submit">Start brute force</button>
        </form>
        <pre id="demo-output" tabindex="0" aria-label="Guesses in order" hidden></pre>
        <p id="demo-result" role="status"></p>
      </section>
      <noscript>Enable JavaScript to play.</noscript>
    </div>
  </main>
  <script>
    const CLASSROOM_USERNAME = 'maya';
    const passwords = ['Waffles2030!', 'cactus-violin-puddle-orbit'];
    const login = document.querySelector('#login');
    const loginTitle = document.querySelector('#login-title');
    const form = document.querySelector('#challenge');
    const username = document.querySelector('#username');
    const guess = document.querySelector('#guess');
    const feedback = document.querySelector('#feedback');
    const hint = document.querySelector('#hint');
    const success = document.querySelector('#success');
    const successTitle = document.querySelector('#success-title');
    const successMessage = document.querySelector('#success-message');
    const continueButton = document.querySelector('#continue');
    const openDemo = document.querySelector('#open-demo');
    const partThreeGate = document.querySelector('#part-three-gate');
    const UNLOCK_ATTEMPTS = 3;
    let roundIndex = 0;
    let attempts = 0;
    let roundTwoSolvedIn = 0;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (login.hidden) return;
      if (username.value.trim() !== CLASSROOM_USERNAME) {
        feedback.textContent = 'Use maya as the username.';
        username.focus();
        return;
      }
      const password = guess.value.trim();
      if (!password) {
        feedback.textContent = 'Enter a password guess.';
        guess.focus();
        return;
      }
      attempts += 1;
      guess.value = '';
      const correct = password === passwords[roundIndex];
      if (roundIndex === 1) {
        if (attempts >= UNLOCK_ATTEMPTS) partThreeGate.hidden = false;
        if (correct && !roundTwoSolvedIn) roundTwoSolvedIn = attempts;
        if (roundTwoSolvedIn && attempts < UNLOCK_ATTEMPTS) {
          const remaining = UNLOCK_ATTEMPTS - attempts;
          const unit = remaining === 1 ? 'guess' : 'guesses';
          feedback.textContent = `You solved Round 2! Make ${remaining} more ${unit} to open Part 3.`;
          guess.focus();
          return;
        }
      }
      const count = roundTwoSolvedIn || attempts;
      const guessCount = count === 1 ? '1 guess' : `${count} guesses`;
      if (!correct && !roundTwoSolvedIn) {
        feedback.textContent = `Try again. ${guessCount} so far.`;
        if (roundIndex === 0 && attempts >= 3) hint.hidden = false;
        guess.focus();
        return;
      }
      login.hidden = true;
      success.hidden = false;
      successTitle.textContent = roundIndex === 0 ? 'You’re in!' : 'Challenge complete!';
      successMessage.textContent = `You solved Round ${roundIndex + 1} in ${guessCount}.`;
      continueButton.hidden = roundIndex === 1;
      successTitle.focus();
    });
    continueButton.addEventListener('click', () => {
      roundIndex = 1;
      attempts = 0;
      document.querySelector('#round-label').textContent = 'Round 2 of 2';
      document.querySelector('#round-description').textContent =
        'Maya chose a longer passphrase. Can you guess it?';
      feedback.textContent = '';
      hint.hidden = true;
      hint.open = false;
      success.hidden = true;
      login.hidden = false;
      loginTitle.focus();
    });
    const demo = document.querySelector('#demo');
    const demoForm = document.querySelector('#demo-form');
    const demoCode = document.querySelector('#demo-code');
    const startDemo = document.querySelector('#start-demo');
    const demoOutput = document.querySelector('#demo-output');
    const demoResult = document.querySelector('#demo-result');
    const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";
    const base = alphabet.length;
    openDemo.addEventListener('click', () => {
      login.hidden = true;
      success.hidden = true;
      partThreeGate.hidden = true;
      demo.hidden = false;
      document.querySelector('#demo-title').focus();
    });
    demoForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (startDemo.disabled || !demoForm.reportValidity()) return;
      // The code's position in the guessing order is how many guesses the demo will show.
      const code = demoCode.value;
      let total = 0;
      for (const letter of code) {
        total = total * base + alphabet.indexOf(letter);
      }
      total += 1;
      let shown = 0;
      demoCode.value = '';
      demoCode.disabled = true;
      startDemo.disabled = true;
      demoOutput.textContent = '';
      demoOutput.hidden = false;
      demoResult.textContent = 'Trying combinations…';
      function showGuesses() {
        // Start slowly enough to see the order, then show batches to keep the wait short.
        const batchSize = shown < 12 ? 1 : 2500;
        const end = Math.min(shown + batchSize, total);
        const lines = [];
        for (; shown < end; shown += 1) {
          const first = Math.floor(shown / (base * base));
          const second = Math.floor(shown / base) % base;
          const third = shown % base;
          lines.push(`${shown + 1}. ${alphabet[first]}${alphabet[second]}${alphabet[third]}`);
        }
        const batch = document.createElement('span');
        batch.textContent = lines.join('\n');
        batch.style.setProperty('--batch-height', `${lines.length}lh`);
        demoOutput.append(batch);
        demoOutput.scrollTop = demoOutput.scrollHeight;
        if (shown < total) {
          window.setTimeout(showGuesses, shown < 12 ? 75 : 20);
          return;
        }
        const unit = total === 1 ? 'guess' : 'guesses';
        demoResult.textContent =
          `Found ${code} in ${total.toLocaleString('en-US')} ${unit}! Three characters from this set give ${(base ** 3).toLocaleString('en-US')} possibilities.`;
        demoCode.disabled = false;
        startDemo.disabled = false;
        demoCode.focus();
      }
      showGuesses();
    });
    document.querySelector('#sign-in').disabled = false;
  </script>
</body>
