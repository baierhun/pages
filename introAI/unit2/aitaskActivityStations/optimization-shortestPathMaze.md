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
    <svg class="svg-definitions" width="0" height="0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <pattern id="square-dots" width="32" height="32" patternUnits="userSpaceOnUse">
                <circle cx="16" cy="16" r="1.15" fill="#879992" />
            </pattern>
            <!-- Shared walls for the student and teacher copies. -->
            <g id="maze-grid">
                <path d="M0 0h32v32H0Z M384 384h32v32h-32Z" fill="#e3efe7" />
                <rect width="416" height="416" fill="url(#square-dots)" />
                <g fill="none" stroke="#192d2b" stroke-width="1.85" stroke-linecap="round">
                    <rect width="416" height="416" />
                    <path
                        d="M0 32h32 M64 0v32 M96 32h32 M160 32h32 M224 32h32 M256 32h32 M320 32h32 M352 32h32 M32 64h32 M64 32v32 M64 64h32 M128 32v32 M160 32v32 M192 32v32 M224 64h32 M256 64h32 M288 64h32 M320 64h32 M352 64h32 M0 96h32 M32 96h32 M96 64v32 M96 96h32 M128 64v32 M160 64v32 M192 96h32 M224 96h32 M320 64v32 M352 96h32 M64 96v32 M96 96v32 M128 128h32 M160 96v32 M192 96v32 M256 96v32 M288 96v32 M320 96v32 M320 128h32 M352 128h32 M32 128v32 M32 160h32 M64 128v32 M96 128v32 M160 128v32 M224 128v32 M256 160h32 M288 160h32 M352 160h32 M384 128v32 M32 160v32 M64 192h32 M96 160v32 M128 160v32 M160 160v32 M192 160v32 M224 160v32 M256 192h32 M288 192h32 M320 192h32 M352 160v32 M384 192h32 M32 224h32 M64 192v32 M64 224h32 M128 192v32 M128 224h32 M192 192v32 M224 192v32 M224 224h32 M288 224h32 M320 224h32 M352 224h32 M384 192v32 M0 256h32 M32 256h32 M96 224v32 M96 256h32 M160 224v32 M224 224v32 M256 256h32 M288 224v32 M320 256h32 M352 256h32 M32 256v32 M64 288h32 M96 256v32 M128 288h32 M160 256v32 M192 256v32 M192 288h32 M224 288h32 M288 288h32 M320 256v32 M32 288v32 M32 320h32 M64 320h32 M96 320h32 M128 288v32 M160 288v32 M224 320h32 M256 320h32 M288 320h32 M320 320h32 M352 288v32 M384 288v32 M64 320v32 M160 320v32 M192 320v32 M192 352h32 M224 320v32 M256 352h32 M288 352h32 M320 352h32 M352 352h32 M32 352v32 M32 384h32 M64 384h32 M96 352v32 M128 352v32 M128 384h32 M160 352v32 M160 384h32 M224 384h32 M256 352v32 M288 384h32 M320 384h32 M384 352v32" />
                </g>
                <g text-anchor="middle" font-size="6.5" font-weight="750">
                    <text x="16" y="10">START</text>
                    <text x="400" y="394">FINISH</text>
                </g>
            </g>
        </defs>
    </svg>
    <!-- Edit the text and data directly below. Use your browser's Print command for handouts. -->
    <main>
        <section class="page">
            <p class="station">Optimization station</p>
            <h1>Find the shortest path</h1>
            <p class="intro">Find two different routes from START to FINISH. Move up, down, left, or right through an
                opening. Each move from one dot to the next counts as one step. Start counting when you leave START.</p>
            <svg class="maze" viewBox="-2 -2 420 420" role="img">
                <title>Maze with start in the upper left and finish in the lower right</title>
                <use href="#maze-grid" />
            </svg>
            <p class="note">Record the number of steps in each route on your worksheet. Can you find a shorter one?</p>
        </section>
    </main>
</body>