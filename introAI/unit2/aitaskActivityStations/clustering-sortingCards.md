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

    * {
        box-sizing: border-box;
    }

    body {
        margin: 0;
    }

    .page {
        background: white;
        max-width: 8.5in;
        margin: 1.5rem auto;
        padding: .48in;
        border: 1px solid var(--line);
    }

    .board {
        max-width: 11in;
    }

    h1,
    h2,
    p,
    figure {
        margin: 0;
    }

    h1,
    .song h2 {
        font-family: Georgia, serif;
        line-height: 1.1;
    }

    h1 {
        font-size: 2.5rem;
        margin: .25rem 0 .6rem;
    }

    h2 {
        font-size: 1.05rem;
        line-height: 1.25;
    }

    .station,
    .card-id {
        color: var(--accent);
        font-weight: 750;
        font-size: .75rem;
        text-transform: uppercase;
        letter-spacing: .075em;
    }

    .intro {
        max-width: 68ch;
    }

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

    .card h2 {
        margin: .25rem 0;
    }

    .sender {
        color: var(--muted);
        font-size: .78rem;
        overflow-wrap: anywhere;
    }

    .message {
        font-size: .9rem;
        margin-top: .3rem;
    }

    .songs {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .song {
        min-height: 1.65in;
    }

    .song h2 {
        font-size: 1.16rem;
        margin: .55rem 0 .5rem;
    }

    .note {
        margin-top: 1rem;
    }

    table {
        border-collapse: collapse;
        width: 100%;
        margin: 1.15rem 0;
        font-variant-numeric: tabular-nums;
    }

    caption {
        font-weight: 700;
        text-align: left;
        margin-bottom: .4rem;
    }

    th,
    td {
        text-align: left;
        padding: .45rem .8rem;
        border: 1px solid var(--line);
        width: 50%;
    }

    th,
    tr:nth-child(even) {
        background: var(--tint);
    }

    ol.steps {
        margin: 0;
        padding-left: 1.4rem;
    }

    ol.steps li {
        padding-left: .25rem;
        margin-top: .7rem;
    }

    ol.steps li p {
        margin-top: .18rem;
    }

    .prompt,
    .sentences {
        margin-top: 1.1rem;
    }

    .prompt {
        border: 1px solid var(--line);
        background: var(--tint);
        padding: .75rem .9rem;
    }

    .prompt p+p {
        margin-top: .35rem;
    }

    .sentences {
        padding-left: 1.7rem;
    }

    .sentences li {
        margin-top: .56rem;
        padding: .75rem .75rem;
        border-bottom: 1px solid var(--line);
    }

    .graph,
    .maze {
        display: block;
        width: 100%;
        height: auto;
    }

    .graph {
        margin-top: .5rem;
    }

    .maze {
        width: min(100%, 6.2in);
        margin: 1rem auto 0;
    }

    svg text {
        font-family: system-ui, sans-serif;
        fill: #192d2b;
    }

    .svg-definitions {
        position: absolute;
        pointer-events: none;
    }

    @media screen and (max-width: 590px) {
        .page {
            margin: .6rem;
            padding: 1rem;
        }

        h1 {
            font-size: 2rem;
        }

        .card-grid,
        .songs {
            grid-template-columns: 1fr;
        }

        .song {
            min-height: 0;
        }
    }

    @page {
        size: letter;
        margin: .48in;
    }

    @page board {
        size: letter landscape;
        margin: .42in;
    }

    @media print {
        :root {
            font-size: 11pt;
            background: white;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
        }

        .page {
            margin: 0;
            padding: 0;
            max-width: none;
            border: 0;
        }

        .page+.page {
            break-before: page;
        }

        .board {
            page: board;
        }
    }
</style>

<body>
    <!-- Edit the text and data directly below. Use your browser's Print command for handouts. -->
    <main>
        <section class="page">
            <p class="station">Clustering station</p>
            <h1>Group the songs</h1>
            <p class="intro">Sort all nine cards into three groups using one feature the songs share. Name each group
                and record its letters on your worksheet. Then choose a different feature and sort the same cards into
                three new groups.</p>
            <div class="card-grid songs" aria-label="Song cards">
                <article class="card song">
                    <p class="card-id">A</p>
                    <h2>Midnight Windows</h2>
                    <p>Slow tempo with piano out front. No vocals.</p>
                </article>
                <article class="card song">
                    <p class="card-id">B</p>
                    <h2>Go Time</h2>
                    <p>Fast tempo with synth out front. One singer.</p>
                </article>
                <article class="card song">
                    <p class="card-id">C</p>
                    <h2>Back Road</h2>
                    <p>Medium tempo with guitar out front. Group vocals.</p>
                </article>
                <article class="card song">
                    <p class="card-id">D</p>
                    <h2>Porch Light</h2>
                    <p>Medium tempo with piano out front. One singer.</p>
                </article>
                <article class="card song">
                    <p class="card-id">E</p>
                    <h2>Low Tide</h2>
                    <p>Slow tempo with guitar out front. One singer.</p>
                </article>
                <article class="card song">
                    <p class="card-id">F</p>
                    <h2>Final Bell</h2>
                    <p>Fast tempo with piano out front. Group vocals.</p>
                </article>
                <article class="card song">
                    <p class="card-id">G</p>
                    <h2>Switchback</h2>
                    <p>Fast tempo with guitar out front. No vocals.</p>
                </article>
                <article class="card song">
                    <p class="card-id">H</p>
                    <h2>Night Signal</h2>
                    <p>Slow tempo with synth out front. Group vocals.</p>
                </article>
                <article class="card song">
                    <p class="card-id">I</p>
                    <h2>City Lights</h2>
                    <p>Medium tempo with synth out front. No vocals.</p>
                </article>
            </div>
            <p class="note">Use each card once in each sort. Leave the cards at the station for the next group.</p>
        </section>
    </main>
</body>