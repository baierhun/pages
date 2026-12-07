<style>
.debate-prep {
  max-width: 880px;
  margin: 0 auto;
  color: #183237;
  font: 14px/1.4 Arial, sans-serif;
}
.debate-prep * {
  box-sizing: border-box;
}
.debate-prep h1 {
  margin: 0 0 12px;
  padding-bottom: 7px;
  border-bottom: 3px solid #075c63;
  color: #075c63;
  font-size: 24px;
}
.debate-prep h2 {
  margin: 16px 0 6px;
  color: #075c63;
  font-size: 17px;
}
.debate-prep p {
  margin: 0 0 8px;
}
.debate-prep .details {
  display: grid;
  grid-template-columns: 3fr 1fr;
  gap: 16px;
}
.debate-prep .write-in {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.debate-prep .write-in span {
  flex: 1;
  min-width: 0;
  border-bottom: 1px solid #839b9e;
}
.debate-prep table {
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  margin: 8px 0 12px;
}
.debate-prep th,
.debate-prep td {
  padding: 7px 9px;
  border: 1px solid #b9cdce;
  text-align: left;
  vertical-align: top;
  overflow-wrap: anywhere;
}
.debate-prep th {
  background: #e6f2f2;
  color: #16484c;
}
.debate-prep .roles td {
  height: 36px;
}
.debate-prep .arguments td {
  height: 124px;
}
.debate-prep .arguments th:first-child {
  width: 40%;
}
.debate-prep .prompt {
  margin: 9px 0 0;
  font-weight: bold;
}
.debate-prep .claim-space {
  height: 42px;
}
.debate-prep .question-space {
  height: 56px;
}
.debate-prep .back {
  margin-top: 24px;
}
.debate-prep .back .arguments td {
  height: 164px;
}
.debate-prep .back .claim-space {
  height: 56px;
}
.debate-prep .back .question-space {
  height: 80px;
}
@media print {
  .debate-prep .back {
    margin-top: 0;
    page-break-before: always;
    break-before: page;
  }
  .debate-prep tr {
    break-inside: avoid;
  }
  .debate-prep h2 {
    break-after: avoid;
  }
  .debate-prep th {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>
<div class="debate-prep">
<section>
<h1>Team Debate Prep Sheet</h1>
<div class="details">
<p class="write-in"><strong>Debate topic or policy question</strong><span></span></p>
<p class="write-in"><strong>Team</strong><span></span></p>
</div>
<h2>1. Assign Roles for Both Sides</h2>
<p>Give every teammate a speaking part on both sides. Decide who will ask and answer questions during cross-examination.</p>
<table class="roles" aria-label="Team roles for both sides">
<thead>
<tr>
<th scope="col">Team member</th>
<th scope="col">Role(s) if we support the proposal</th>
<th scope="col">Role(s) if we oppose the proposal</th>
</tr>
</thead>
<tbody>
<tr><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td></tr>
</tbody>
</table>
<h2>2. If We Support the Proposal</h2>
<p class="prompt">Our main claim</p>
<div class="claim-space"></div>
<table class="arguments" aria-label="Arguments for supporting the proposal">
<thead>
<tr>
<th scope="col">Our argument and evidence</th>
<th scope="col">Their likely counterargument</th>
<th scope="col">Our response</th>
</tr>
</thead>
<tbody>
<tr><td>1.</td><td></td><td></td></tr>
<tr><td>2.</td><td></td><td></td></tr>
<tr><td>3.</td><td></td><td></td></tr>
</tbody>
</table>
<p class="prompt">One question we’d ask the opposing team</p>
</section>
<section class="back">
<h1>Team Debate Prep Sheet</h1>
<h2>3. If We Oppose the Proposal</h2>
<p class="prompt">Our main claim</p>
<div class="claim-space"></div>
<table class="arguments" aria-label="Arguments for opposing the proposal">
<thead>
<tr>
<th scope="col">Our argument and evidence</th>
<th scope="col">Their likely counterargument</th>
<th scope="col">Our response</th>
</tr>
</thead>
<tbody>
<tr><td>1.</td><td></td><td></td></tr>
<tr><td>2.</td><td></td><td></td></tr>
<tr><td>3.</td><td></td><td></td></tr>
</tbody>
</table>
<p class="prompt">One question we’d ask the supporting team</p>
<div class="question-space"></div>
</section>
</div>