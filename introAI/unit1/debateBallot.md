<style>
.debate-ballot {
  --ink: #1e293b;
  --purple: #3730a3;
  --rule: #cbd5e1;
  max-width: 720px;
  margin: 0 auto;
  border-top: 4px solid #6366f1;
  padding-top: 12px;
  color: var(--ink);
  font: 14px/1.4 Arial, sans-serif;
}
.debate-ballot, .debate-ballot * { box-sizing: border-box; }
.debate-ballot h1 { margin: 0 0 10px; color: var(--purple); font-size: 24px; }
.debate-ballot legend { color: var(--purple); font-size: 16px; font-weight: bold; }
.debate-ballot p { margin: 4px 0 8px; }
.debate-ballot fieldset {
  min-width: 0;
  margin: 12px 0;
  padding: 8px 12px;
  border: 1px solid var(--rule);
}
.debate-ballot .vote { background: #eef2ff; }
.debate-ballot .choices { display: flex; flex-wrap: wrap; gap: 5px 18px; }
.debate-ballot .choices label { display: inline-flex; align-items: baseline; gap: 5px; }
.debate-ballot input { font: inherit; }
.debate-ballot input[type="text"] {
  width: min(70%, 260px);
  border: 0;
  border-bottom: 1px solid var(--rule);
}
.debate-ballot textarea {
  display: block;
  width: 100%;
  min-height: 100px;
  border: 1px solid var(--rule);
  font: inherit;
}
@media print {
  .debate-ballot { break-inside: avoid; print-color-adjust: exact; }
  .debate-ballot textarea { border: 0; resize: none; }
}
</style>
<div class="debate-ballot">
  <h1>AI Debate Vote &amp; Reflection</h1>
  <p><label><strong>Name</strong> <input type="text" name="student-name"></label></p>
  <fieldset>
    <legend>Debate topic</legend>
    <div class="choices">
      <label><input type="radio" name="debate-topic" value="school"> Student Use of AI</label>
      <label><input type="radio" name="debate-topic" value="society"> AI’s Impact on Society</label>
    </div>
  </fieldset>
  <fieldset class="vote">
    <legend>1. Cast your vote</legend>
    <p>Which team made the stronger case in this debate?</p>
    <div class="choices">
      <label><input type="radio" name="debate-vote" value="affirmative"> Affirmative team</label>
      <label><input type="radio" name="debate-vote" value="negative"> Negative team</label>
    </div>
  </fieldset>
  <fieldset>
    <legend>2. Explain your vote</legend>
    <p><label for="debate-reflection">In 2–3 sentences, identify one specific argument or piece of evidence that influenced your vote. Explain why it mattered.</label></p>
    <div style="height: 4in;"></div>
  </fieldset>
  <p><strong>Grading</strong> · Your explanation counts toward Preparation &amp; Reflection. Your vote and the class result have no effect on your grade.</p>
</div>