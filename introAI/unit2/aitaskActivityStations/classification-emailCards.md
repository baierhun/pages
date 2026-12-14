<html lang="en">
  <style>
  :root {
    color: #192d2b;
    background: #eef2ee;
    font: 16px/1.45 system-ui, sans-serif;
    --accent: #1d5748;
    --muted: #455b55;
    --line: #9caba5;
    --tint: #edf4ef;
  }
  * { box-sizing: border-box; }
  body { margin: 0; }
  .page {
    background: white;
    max-width: 8.5in;
    margin: 1.5rem auto;
    padding: .48in;
    border: 1px solid var(--line);
  }
  .board { max-width: 11in; }
  h1, h2, p, figure { margin: 0; }
  h1, .song h2 { font-family: Georgia, serif; line-height: 1.1; }
  h1 { font-size: 2.5rem; margin: .25rem 0 .6rem; }
  h2 { font-size: 1.05rem; line-height: 1.25; }
  .station, .card-id {
    color: var(--accent);
    font-weight: 750;
    font-size: .75rem;
    text-transform: uppercase;
    letter-spacing: .075em;
  }
  .intro { max-width: 68ch; }
  .card-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: 1.2rem;
    border-top: 1px solid var(--line);
    border-left: 1px solid var(--line);
  }
  .card {
    padding: .65rem .75rem .75rem;
    border-right: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
    break-inside: avoid;
  }
  .card h2 { margin: .25rem 0; }
  .sender { color: var(--muted); font-size: .78rem; overflow-wrap: anywhere; }
  .message { font-size: .9rem; margin-top: .3rem; }
  .songs { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .song { min-height: 1.65in; }
  .song h2 { font-size: 1.16rem; margin: .55rem 0 .5rem; }
  .note { margin-top: 1rem; }
  table { border-collapse: collapse; width: 100%; margin: 1.15rem 0; font-variant-numeric: tabular-nums; }
  caption { font-weight: 700; text-align: left; margin-bottom: .4rem; }
  th, td { text-align: left; padding: .45rem .8rem; border: 1px solid var(--line); width: 50%; }
  th, tr:nth-child(even) { background: var(--tint); }
  ol.steps { margin: 0; padding-left: 1.4rem; }
  ol.steps li { padding-left: .25rem; margin-top: .7rem; }
  ol.steps li p { margin-top: .18rem; }
  .prompt, .sentences { margin-top: 1.1rem; }
  .prompt { border: 1px solid var(--line); background: var(--tint); padding: .75rem .9rem; }
  .prompt p + p { margin-top: .35rem; }
  .sentences { padding-left: 1.7rem; }
  .sentences li { margin-top: .56rem; padding: .75rem .75rem; border-bottom: 1px solid var(--line); }
  .graph, .maze { display: block; width: 100%; height: auto; }
  .graph { margin-top: .5rem; }
  .maze { width: min(100%, 6.2in); margin: 1rem auto 0; }
  svg text { font-family: system-ui, sans-serif; fill: #192d2b; }
  .svg-definitions { position: absolute; pointer-events: none; }
  @media screen and (max-width: 590px) {
    .page { margin: .6rem; padding: 1rem; }
    h1 { font-size: 2rem; }
    .card-grid, .songs { grid-template-columns: 1fr; }
    .song { min-height: 0; }
  }
  @page { size: letter; margin: .48in; }
  @page board { size: letter landscape; margin: .42in; }
  @media print {
    :root { font-size: 11pt; background: white; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
    .page { margin: 0; padding: 0; max-width: none; border: 0; }
    .page + .page { break-before: page; }
    .board { page: board; }
  }
  </style>
<body>
<!-- Edit the text and data directly below. Use your browser's Print command for handouts. -->
<main>
  <section class="page">
    <p class="station">Classification station</p>
    <h1>Sort the inbox</h1>
    <p class="intro">Read all 10 emails. Record <strong>Spam</strong> or <strong>Not spam</strong> for each number on your worksheet. Use clues from the sender, subject, and message.</p>
    <div class="card-grid" aria-label="Emails to classify">
      <article class="card">
        <p class="card-id">Email 01</p>
        <h2>Robotics practice moved</h2>
        <p class="sender">From robotics@hunschool.org</p>
        <p class="message">Hi team! The lab is being used today. Meet in Room 212 at 3:15 instead. Bring your design notebook.</p>
      </article>
      <article class="card">
        <p class="card-id">Email 02</p>
        <h2>Your school account will close today</h2>
        <p class="sender">From helpdesk@hunschool-access.org</p>
        <p class="message">We couldn’t verify your account. Reply with your username and password by 4 p.m. to keep your account open.</p>
      </article>
      <article class="card">
        <p class="card-id">Email 03</p>
        <h2>Yearbook order confirmation</h2>
        <p class="sender">From yearbook@hunschool.org</p>
        <p class="message">Thanks for ordering a yearbook. Pick up your copy at the main office on Friday. Bring your student ID.</p>
      </article>
      <article class="card">
        <p class="card-id">Email 04</p>
        <h2>Free pizza at Chess Club</h2>
        <p class="sender">From chessclub@hunschool.org</p>
        <p class="message">We have leftover pizza from the tournament. Stop by Room 108 after school if you want a slice.</p>
      </article>
      <article class="card">
        <p class="card-id">Email 05</p>
        <h2>Claim your free game console</h2>
        <p class="sender">From prizes@instant-winner.net</p>
        <p class="message">You’ve been selected to receive a free game console! Send your card number within 10 minutes to claim your prize.</p>
      </article>
      <article class="card">
        <p class="card-id">Email 06</p>
        <h2>Receipt for your new subscription</h2>
        <p class="sender">From billing@account-notices.info</p>
        <p class="message">Your $299 subscription is active. If you didn’t make this purchase, reply with your card number so we can cancel it.</p>
      </article>
      <article class="card">
        <p class="card-id">Email 07</p>
        <h2>We missed your delivery</h2>
        <p class="sender">From updates@parcel-check.mail</p>
        <p class="message">Your package is on hold. Pay a $1.99 redelivery fee today. We’ll send the tracking number after you pay.</p>
      </article>
      <article class="card">
        <p class="card-id">Email 08</p>
        <h2>Action needed today for Friday’s trip</h2>
        <p class="sender">From fieldtrips@hunschool.org</p>
        <p class="message">Please bring your signed permission slip to the main office by 3 p.m. today if you’re going on Friday’s field trip.</p>
      </article>
      <article class="card">
        <p class="card-id">Email 09</p>
        <h2>Quick favor before practice</h2>
        <p class="sender">From athletics@hunschool.org</p>
        <p class="message">I’m stuck in a meeting. Buy two $50 gift cards and reply with the codes before practice. I’ll pay you back.</p>
      </article>
      <article class="card">
        <p class="card-id">Email 10</p>
        <h2>Your library hold is ready</h2>
        <p class="sender">From holds@townlibrary.org</p>
        <p class="message">The book you put on hold is ready at the library desk. We’ll set it aside for you through Thursday.</p>
      </article>
    </div>
  </section>
</main>
</body>
