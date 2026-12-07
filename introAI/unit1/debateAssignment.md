<style>
.ai-debates {
  --ink: #1e293b;
  --muted: #475569;
  --border: #d5dfe9;
  width: 100%;
  max-width: 880px;
  margin: 0 auto;
  color: var(--ink);
  font-family: Arial, sans-serif;
  font-size: 15px;
  line-height: 1.5;
}
.ai-debates * { box-sizing: border-box; }
.ai-debates h1, .ai-debates h2, .ai-debates h3, .ai-debates p { margin: 0; }
.ai-debates .debate-header {
  padding: clamp(18px, 4vw, 30px);
  border: 1px solid #c7d2fe;
  border-top: 5px solid #4f46e5;
  border-radius: 12px;
  background: #eef2ff;
}
.ai-debates .debate-header h1 {
  color: #312e81;
  font-size: clamp(23px, 4vw, 34px);
  line-height: 1.15;
  margin-bottom: 8px;
}
.ai-debates .debate-assignment {
  margin-top: 12px;
  padding-left: 12px;
  border-left: 3px solid #6366f1;
  color: #312e81;
}
.ai-debates section { margin-top: 22px; }
.ai-debates h2 {
  font-size: 21px;
  line-height: 1.2;
  margin-bottom: 10px;
}
.ai-debates .topic-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.ai-debates .topic-card {
  padding: 15px;
  border: 1px solid var(--border);
  border-top: 4px solid var(--accent);
  border-radius: 9px;
  background: var(--tint);
}
.ai-debates .topic-school { --accent: #0f766e; --tint: #f0fdfa; }
.ai-debates .topic-society { --accent: #6d28d9; --tint: #f5f3ff; }
.ai-debates .topic-card h3 {
  font-size: 16px;
  line-height: 1.25;
  color: var(--accent);
}
.ai-debates .topic-card .resolution {
  margin: 7px 0;
  font-size: 16px;
  line-height: 1.35;
  font-weight: bold;
}
.ai-debates .topic-card .guiding-question { color: var(--muted); }
.ai-debates ul { margin: 8px 0 10px; padding-left: 22px; }
.ai-debates li + li { margin-top: 3px; }
.ai-debates .paper-note {
  padding: 8px 11px;
  border-left: 3px solid #b7791f;
  background: #fffbeb;
}
.ai-debates .debate-schedule {
  width: 100%;
  margin: 10px 0 8px;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: 14px;
}
.ai-debates .debate-schedule th,
.ai-debates .debate-schedule td {
  padding: 7px 9px;
  border: 1px solid var(--border);
  text-align: left;
  vertical-align: top;
  overflow-wrap: anywhere;
}
.ai-debates .debate-schedule thead th {
  background: #3730a3;
  color: #fff;
}
.ai-debates .debate-schedule tbody tr:nth-child(even) { background: #f8fafc; }
.ai-debates .debate-schedule tfoot th,
.ai-debates .debate-schedule tfoot td {
  background: #eef2ff;
  font-weight: bold;
}
.ai-debates .debate-note { color: var(--muted); font-size: 14px; }
@media (max-width: 580px) {
  .ai-debates .topic-grid { grid-template-columns: minmax(0, 1fr); }
  .ai-debates .debate-schedule th,
  .ai-debates .debate-schedule td { padding: 6px; }
}
@media print {
  .ai-debates { font-size: 10pt; line-height: 1.35; }
  .ai-debates .debate-header, .ai-debates .topic-card { padding: 10px; }
  .ai-debates section { margin-top: 12px; }
  .ai-debates .debate-schedule { font-size: 9pt; }
  .ai-debates .debate-schedule thead th { color: #1e293b; background: #eef2ff; }
  .ai-debates .topic-card, .ai-debates .debate-schedule tr { break-inside: avoid; }
}
</style>
<div class="ai-debates">
  <header class="debate-header">
    <h1>Class Debates: AI and Society</h1>
    <p>Our class will hold two debates. You’ll participate in one debate and speak in at least one formal round.</p>
    <p class="debate-assignment"><strong>You’ll know your topic in advance, but you’ll find out which side you’re arguing on debate day.</strong> Prepare both sides of your topic.</p>
  </header>
  <section aria-labelledby="ai-debate-teams">
    <h2 id="ai-debate-teams">Team Assignments</h2>
    <table class="debate-schedule" aria-labelledby="ai-debate-teams">
      <colgroup>
        <col style="width: 36%">
        <col style="width: 16%">
        <col style="width: 48%">
      </colgroup>
      <thead>
        <tr><th scope="col">Debate Topic</th><th scope="col">Team</th><th scope="col">Team Members</th></tr>
      </thead>
      <tbody>
        <tr><td>Debate 1 · Student Use of AI</td><th scope="row">Team A</th><td>
            Izzy B,
            Chase K,
            Anna O,
            Camren R
        </td></tr>
        <tr><td>Debate 1 · Student Use of AI</td><th scope="row">Team B</th><td>
            Jackson C,
            Terry D,
            Colin M
        </td></tr>
        <tr><td>Debate 2 · AI’s Impact on Society</td><th scope="row">Team C</th><td>
            Daniel D,
            Gowri P,
            Aryana S,
            Alexander X
        </td></tr>
        <tr><td>Debate 2 · AI’s Impact on Society</td><th scope="row">Team D</th><td>
            Aidan H,
            Reaghan M,
            Brendan W,
            Cooper B
        </td></tr>
      </tbody>
    </table>
  </section>
  <section aria-labelledby="ai-debate-topics">
    <h2 id="ai-debate-topics">Debate Topics</h2>
    <div class="topic-grid">
      <article class="topic-card topic-school">
        <h3>Debate 1 · Student Use of AI</h3>
        <p class="resolution">High school students should be allowed to use generative AI for schoolwork if they disclose how they used it.</p>
        <p class="guiding-question">Where should schools draw the line? Consider studying for a quiz, brainstorming a project, revising an essay, generating a draft, or answering a test question. When is disclosure enough, and when should a teacher set limits?</p>
      </article>
      <article class="topic-card topic-society">
        <h3>Debate 2 · AI’s Impact on Society</h3>
        <p class="resolution">The benefits of artificial intelligence to society outweigh its potential harms.</p>
        <p class="guiding-question">Consider healthcare, education, accessibility, jobs, privacy, or misinformation. Use evidence to explain which effects matter most. Think about how many people are affected, how seriously, and who bears the costs.</p>
      </article>
    </div>
  </section>
  <section aria-labelledby="ai-debate-prep">
    <h2 id="ai-debate-prep">How to Prepare</h2>
    <p>Each debate has two teams. The <strong>affirmative</strong> team supports the resolution, and the <strong>negative</strong> team challenges it.</p>
    <ul>
      <li>Prepare <strong>at least two arguments for each side</strong>. Explain why each argument matters and find reliable evidence that supports it.</li>
      <li>Write down where your evidence came from so you can name your sources during the debate.</li>
      <li>Pick the strongest argument each side could make and prepare a response or a question.</li>
    </ul>
    <p class="paper-note"><strong>Bring paper notes.</strong> Computers are not allowed during the debate.</p>
  </section>
  <section aria-labelledby="ai-debate-day">
    <h2 id="ai-debate-day">Debate Day</h2>
    <p>Once you learn your side, choose your <strong>2–3 strongest arguments</strong> and confirm your speaking order. On four-person teams, two students share the opening, one gives the rebuttal, and one gives the closing. On three-person teams, one student takes each section. Everyone helps prepare and participates in cross-examination.</p>
    <table class="debate-schedule" aria-labelledby="ai-debate-day">
      <colgroup>
        <col style="width: 26%">
        <col style="width: 21%">
        <col style="width: 53%">
      </colgroup>
      <thead>
        <tr><th scope="col">Round</th><th scope="col">Time</th><th scope="col">What to do</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">Setup</th><td>5 min</td><td>Learn your side, choose your arguments, and announce your speaking order.</td></tr>
        <tr><th scope="row">Opening</th><td>4 min per team</td><td>Present your main arguments. Explain your reasoning and name your sources as you use them.</td></tr>
        <tr><th scope="row">Rebuttal</th><td>4 min per team</td><td>Respond directly to the other team’s claims, reasoning, or evidence.</td></tr>
        <tr><th scope="row">Cross-examination</th><td>10 min total</td><td>Take turns asking questions. Any teammate may answer, and another may add a brief clarification. Share the speaking time.</td></tr>
        <tr><th scope="row">Closing</th><td>3 min per team</td><td>Explain why your strongest arguments outweigh the other team’s strongest points.</td></tr>
        <tr><th scope="row">Vote and reflection</th><td>3 min</td><td>Vote for the team that made the stronger case. Identify the argument or evidence that most influenced your vote and explain why.</td></tr>
      </tbody>
      <tfoot>
        <tr><th scope="row">Total</th><td colspan="2">40 min</td></tr>
      </tfoot>
    </table>
    <p class="debate-note">The affirmative team speaks first in the opening, rebuttal, and closing rounds. Listen without interrupting and jot down points to address when it’s your turn.</p>
  </section>
</div>