<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Teachable Machine Lab | Directions &amp; Feedback</title>
<style>
  @page { size: letter portrait; margin: 0.6in; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 1.5rem 1rem;
    background: #f2f3f8;
    color: #18233d;
    font-family: Arial, Helvetica, sans-serif;
    font-size: 11pt;
    line-height: 1.25;
  }
  .sheet {
    width: 100%;
    max-width: 8.5in;
    margin: 0 auto;
    padding: .6in;
    background: white;
    box-shadow: 0 4px 16px #18233d1a;
  }
  h1, h2, p { margin: 0; }
  header {
    padding-bottom: 10pt;
    border-bottom: 2pt solid #473ba5;
    margin-bottom: 16pt;
  }
  .lab {
    color: #473ba5;
    font-size: 11pt;
    font-weight: bold;
    letter-spacing: .065em;
    text-transform: uppercase;
  }
  h1 {
    margin-top: 8pt;
    font-size: 30pt;
    line-height: 1.08;
  }
  h2 {
    margin-bottom: 4pt;
    color: #473ba5;
    font-size: 12pt;
  }
  .creator {
    display: flex;
    align-items: baseline;
    gap: 10pt;
    margin-bottom: 16pt;
    font-weight: bold;
  }
  .creator span {
    flex: 1;
    min-height: 1.2em;
    border-bottom: .75pt solid #8996ae;
  }
  .station-info { margin-bottom: 16pt; }
  .hint { color: #374763; font-size: 10.5pt; }
  .writing-lines div { height: 22pt; border-bottom: .75pt solid #8996ae; }
  .feedback { margin-top: 22pt; }
  .feedback h2 {
    margin-bottom: 7pt;
    color: #18233d;
    font-size: 16pt;
  }
  table {
    width: 100%;
    margin-top: 9pt;
    border-collapse: collapse;
    table-layout: fixed;
  }
  th, td { border: .75pt solid #8996ae; }
  th { padding: 7pt 9pt; background: #ece9ff; text-align: left; }
  td { height: 36pt; }
  @media screen and (max-width: 620px) {
    .sheet { padding: 1.25rem; }
    h1 { font-size: clamp(21pt, 6vw, 30pt); }
  }
  @media print {
    body { padding: 0; background: white; }
    .sheet { max-width: none; padding: 0; box-shadow: none; }
    header, .station-info, tr { break-inside: avoid; }
    th {
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
  }
</style>
</head>
<body>
<main class="sheet">
  <header>
    <p class="lab">Teachable Machine Lab</p>
    <h1>Directions &amp; Feedback</h1>
  </header>
  <p class="creator">Model creator <span aria-hidden="true"></span></p>
  <section class="station-info" aria-labelledby="categories">
    <h2 id="categories">Categories visitors can try</h2>
    <div class="writing-lines" aria-hidden="true">
      <div></div>
      <div></div>
    </div>
  </section>
  <section class="station-info" aria-labelledby="directions">
    <h2 id="directions">Directions for visitors</h2>
    <p class="hint">Tell visitors what to draw or how to show a pose to the camera.</p>
    <div class="writing-lines" aria-hidden="true">
      <div></div>
      <div></div>
      <div></div>
    </div>
  </section>
  <section class="feedback" aria-labelledby="feedback">
    <h2 id="feedback">Visitor feedback</h2>
    <p class="hint" id="feedback-instructions">Try a few different examples. If you notice a pattern, write down what the model handled well or what seemed to confuse it.</p>
    <table aria-labelledby="feedback" aria-describedby="feedback-instructions">
      <thead>
        <tr>
          <th scope="col">What did you notice?</th>
        </tr>
      </thead>
      <tbody>
        <tr><td></td></tr>
        <tr><td></td></tr>
        <tr><td></td></tr>
        <tr><td></td></tr>
        <tr><td></td></tr>
        <tr><td></td></tr>
        <tr><td></td></tr>
        <tr><td></td></tr>
      </tbody>
    </table>
  </section>
</main>
</body>
</html>
