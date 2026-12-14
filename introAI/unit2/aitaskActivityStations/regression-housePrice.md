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
            <p class="station">Regression station</p>
            <h1>Price the house</h1>
            <p class="intro">These eight homes sold recently in the same neighborhood. Each has three bedrooms.</p>
            <table>
                <caption>Recent home sales</caption>
                <thead>
                    <tr>
                        <th scope="col">Size (sq ft)</th>
                        <th scope="col">Sale price</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1,200</td>
                        <td>$320,000</td>
                    </tr>
                    <tr>
                        <td>1,300</td>
                        <td>$350,000</td>
                    </tr>
                    <tr>
                        <td>1,400</td>
                        <td>$340,000</td>
                    </tr>
                    <tr>
                        <td>1,500</td>
                        <td>$390,000</td>
                    </tr>
                    <tr>
                        <td>1,600</td>
                        <td>$380,000</td>
                    </tr>
                    <tr>
                        <td>1,800</td>
                        <td>$450,000</td>
                    </tr>
                    <tr>
                        <td>1,900</td>
                        <td>$440,000</td>
                    </tr>
                    <tr>
                        <td>2,000</td>
                        <td>$480,000</td>
                    </tr>
                </tbody>
            </table>
            <ol class="steps">
                <li>
                    <h2>Plot the sales</h2>
                    <p>Put one dot on the graph for each house. Use square footage on the horizontal axis and sale price
                        on the vertical axis.</p>
                </li>
                <li>
                    <h2>Draw one straight line</h2>
                    <p>Use a ruler or straightedge. Draw a line that follows the overall pattern, with some dots above
                        and some below it.</p>
                </li>
                <li>
                    <h2>Predict the price of a 1,700 sq ft house</h2>
                    <p>Start at 1,700 on the horizontal axis. Go up to your line, then across to the price axis. Record
                        your estimate on your worksheet.</p>
                </li>
            </ol>
        </section>
        <section class="page board">
            <p class="station">Regression station</p>
            <h1>Price the house</h1>
            <!-- Blank graph for projecting or printing as page 2. -->
            <svg class="graph" viewBox="0 0 900 500" role="img"
                aria-label="Blank graph with house size on the horizontal axis and sale price on the vertical axis.">
                <text x="10" y="20" font-size="17" font-weight="700">Sale price</text>
                <path d="M100 38H870" stroke="#9caba5" />
                <text x="89" y="43" text-anchor="end" font-size="15">$500,000</text>
                <path d="M100 57H870" stroke="#d9e2dc" />
                <path d="M100 76H870" stroke="#9caba5" />
                <text x="89" y="81" text-anchor="end" font-size="15">$480,000</text>
                <path d="M100 95H870" stroke="#d9e2dc" />
                <path d="M100 114H870" stroke="#9caba5" />
                <text x="89" y="119" text-anchor="end" font-size="15">$460,000</text>
                <path d="M100 133H870" stroke="#d9e2dc" />
                <path d="M100 152H870" stroke="#9caba5" />
                <text x="89" y="157" text-anchor="end" font-size="15">$440,000</text>
                <path d="M100 171H870" stroke="#d9e2dc" />
                <path d="M100 190H870" stroke="#9caba5" />
                <text x="89" y="195" text-anchor="end" font-size="15">$420,000</text>
                <path d="M100 209H870" stroke="#d9e2dc" />
                <path d="M100 228H870" stroke="#9caba5" />
                <text x="89" y="233" text-anchor="end" font-size="15">$400,000</text>
                <path d="M100 247H870" stroke="#d9e2dc" />
                <path d="M100 266H870" stroke="#9caba5" />
                <text x="89" y="271" text-anchor="end" font-size="15">$380,000</text>
                <path d="M100 285H870" stroke="#d9e2dc" />
                <path d="M100 304H870" stroke="#9caba5" />
                <text x="89" y="309" text-anchor="end" font-size="15">$360,000</text>
                <path d="M100 323H870" stroke="#d9e2dc" />
                <path d="M100 342H870" stroke="#9caba5" />
                <text x="89" y="347" text-anchor="end" font-size="15">$340,000</text>
                <path d="M100 361H870" stroke="#d9e2dc" />
                <path d="M100 380H870" stroke="#9caba5" />
                <text x="89" y="385" text-anchor="end" font-size="15">$320,000</text>
                <path d="M100 399H870" stroke="#d9e2dc" />
                <path d="M100 418H870" stroke="#9caba5" />
                <text x="89" y="423" text-anchor="end" font-size="15">$300,000</text>
                <path d="M100 38V418" stroke="#9caba5" />
                <text x="100" y="442" text-anchor="middle" font-size="15">1,100</text>
                <path d="M177 38V418" stroke="#9caba5" />
                <text x="177" y="442" text-anchor="middle" font-size="15">1,200</text>
                <path d="M254 38V418" stroke="#9caba5" />
                <text x="254" y="442" text-anchor="middle" font-size="15">1,300</text>
                <path d="M331 38V418" stroke="#9caba5" />
                <text x="331" y="442" text-anchor="middle" font-size="15">1,400</text>
                <path d="M408 38V418" stroke="#9caba5" />
                <text x="408" y="442" text-anchor="middle" font-size="15">1,500</text>
                <path d="M485 38V418" stroke="#9caba5" />
                <text x="485" y="442" text-anchor="middle" font-size="15">1,600</text>
                <path d="M562 38V418" stroke="#9caba5" />
                <text x="562" y="442" text-anchor="middle" font-size="15">1,700</text>
                <path d="M639 38V418" stroke="#9caba5" />
                <text x="639" y="442" text-anchor="middle" font-size="15">1,800</text>
                <path d="M716 38V418" stroke="#9caba5" />
                <text x="716" y="442" text-anchor="middle" font-size="15">1,900</text>
                <path d="M793 38V418" stroke="#9caba5" />
                <text x="793" y="442" text-anchor="middle" font-size="15">2,000</text>
                <path d="M870 38V418" stroke="#9caba5" />
                <text x="870" y="442" text-anchor="middle" font-size="15">2,100</text>
                <path d="M100 38V418H870" stroke="#192d2b" stroke-width="2" fill="none" />
                <text x="485" y="478" text-anchor="middle" font-size="17" font-weight="700">House size (sq ft)</text>
            </svg>
        </section>
    </main>
</body>