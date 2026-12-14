<style>
    :root {
        font: 16px/1.4 system-ui, sans-serif;
        color: #172b29;
        background: #e9eeeb;
    }

    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }

    body {
        margin: 0;
    }

    h1,
    h2,
    p {
        margin: 0;
    }

    .sheet {
        max-width: 8.5in;
        margin: 1rem auto;
        padding: .48in;
        background: #fff;
        border: 1px solid #c7d2cc;
    }

    .title {
        padding-bottom: .82rem;
        border-bottom: 2px solid #275d50;
    }

    h1 {
        font: 700 2.45rem/1.08 Georgia, serif;
        letter-spacing: -.025em;
    }

    .title>p {
        margin-top: .4rem;
    }

    .identity {
        display: grid;
        grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
        gap: .85rem;
        margin-top: .75rem;
    }

    .identity p,
    .price,
    .route-counts p {
        display: flex;
        align-items: baseline;
        gap: .45rem;
    }

    .blank {
        display: inline-block;
        flex: 1;
        min-width: 1.5rem;
        height: .95em;
        border-bottom: 1px solid #657a73;
    }

    .station {
        --accent: #215c4c;
        --tint: #eaf4ef;
        margin-top: .95rem;
        break-inside: avoid;
    }

    .regression {
        --accent: #795123;
        --tint: #f8efe1;
    }

    .generation {
        --accent: #484480;
        --tint: #f0eef9;
    }

    .clustering {
        --accent: #315c78;
        --tint: #eaf2f8;
    }

    .optimization {
        --accent: #7a414d;
        --tint: #f8edf0;
    }

    .station-header {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        gap: .18rem .72rem;
        padding: .39rem .63rem;
        border-left: .27rem solid var(--accent);
        background: var(--tint);
    }

    .task-type {
        color: var(--accent);
        font-size: .74rem;
        font-weight: 800;
        letter-spacing: .06em;
        text-transform: uppercase;
    }

    h2 {
        font: 700 1.24rem/1.2 Georgia, serif;
    }

    .directions {
        margin: .46rem 0 .5rem;
    }

    .email-answers {
        display: grid;
        grid-template-columns: repeat(10, minmax(0, 1fr));
        padding: 0;
        margin: 0 0 .18rem;
        list-style: none;
        border-top: 1px solid #abbab3;
        border-left: 1px solid #abbab3;
    }

    .email-answers li {
        min-height: 2.4rem;
        padding: .2rem .35rem;
        border-right: 1px solid #abbab3;
        border-bottom: 1px solid #abbab3;
    }

    .email-answers span {
        font-weight: 700;
        font-size: .78rem;
    }

    .questions {
        padding-left: 1.28rem;
        margin: .46rem 0 0;
    }

    .questions li+li {
        margin-top: .4rem;
    }

    .question {
        margin: .58rem 0 0;
    }

    .answer-line {
        display: block;
        min-height: 1.4rem;
        border-bottom: 1px solid #a6b5ae;
    }

    .price .blank {
        max-width: 10rem;
    }

    .route-counts {
        margin-top: .7rem;
    }

    .route-counts p {
        margin-top: .55rem;
    }

    .route-counts .blank {
        max-width: 5rem;
    }

    .table-wrap {
        margin-top: .6rem;
        overflow-x: auto;
    }

    table {
        border-collapse: collapse;
        width: 100%;
    }

    th,
    td {
        border: 1px solid #a6b5ae;
        padding: .32rem .43rem;
        text-align: left;
        vertical-align: top;
    }

    thead th {
        background: var(--tint);
        font-size: .82rem;
    }

    tbody th {
        font-weight: 500;
    }

    .predictions {
        table-layout: fixed;
    }

    .predictions .sentence-col {
        width: 49%;
    }

    .predictions tbody td {
        height: 2.05rem;
    }

    .sentence-number {
        color: var(--accent);
        font-weight: 750;
    }

    .sorts {
        table-layout: fixed;
    }

    .sorts .sort-col {
        width: 11%;
    }

    .sorts .feature-col {
        width: 17%;
    }

    .sorts tbody th {
        font-weight: 700;
    }

    .sorts tbody th,
    .sorts tbody td {
        height: 4rem;
    }

    .sorts td small {
        display: block;
        color: #40544e;
        font-size: .72rem;
        margin-top: .35rem;
    }

    .sorts .answer-line {
        min-height: .66rem;
    }

    .side-title {
        font: 700 1.25rem/1.2 Georgia, serif;
        padding-bottom: .45rem;
        border-bottom: 2px solid #275d50;
    }

    @media screen and (max-width: 600px) {
        .sheet {
            margin: .55rem;
            padding: .85rem;
        }

        h1 {
            font-size: 2rem;
        }

        .email-answers {
            grid-template-columns: repeat(5, minmax(0, 1fr));
        }

        table {
            min-width: 30rem;
        }
    }

    @page {
        size: letter;
        margin: .48in;
    }

    @media print {
        :root {
            font-size: 11pt;
            background: #fff;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
        }

        .sheet {
            max-width: none;
            margin: 0;
            padding: 0;
            border: 0;
        }

        .sheet+.sheet {
            break-before: page;
        }

        .table-wrap {
            overflow: visible;
        }
    }
</style>

<body>
    <main>
        <!-- The two sheets are laid out as front and back for US Letter printing. -->
        <div class="sheet">
            <header class="title">
                <h1>AI Task Stations</h1>
                <p>Visit all five stations in any order. Work at your own pace and record your answers on this
                    worksheet.</p>
                <div class="identity">
                    <p><strong>Name</strong><span class="blank" aria-hidden="true"></span></p>
                    <p><strong>Date</strong><span class="blank" aria-hidden="true"></span></p>
                </div>
            </header>
            <section class="station" aria-labelledby="classification">
                <div class="station-header">
                    <p class="task-type">Classification</p>
                    <h2 id="classification">Sort the Inbox</h2>
                </div>
                <p class="directions">Read the 10 emails at the station. Write <strong>S</strong> for spam or
                    <strong>N</strong> for not spam.</p>
                <ol class="email-answers" aria-label="Email answers">
                    <li><span>1</span></li>
                    <li><span>2</span></li>
                    <li><span>3</span></li>
                    <li><span>4</span></li>
                    <li><span>5</span></li>
                    <li><span>6</span></li>
                    <li><span>7</span></li>
                    <li><span>8</span></li>
                    <li><span>9</span></li>
                    <li><span>10</span></li>
                </ol>
                <ol class="questions">
                    <li>A spam filter flags every email that contains the word “free.” Which email would it label
                        incorrectly? What clue could help it make a better prediction?
                        <span class="answer-line" aria-hidden="true"></span>
                    </li>
                    <li>What examples would you give an AI so it could learn to tell spam from not spam? How would you
                        label those examples?
                        <span class="answer-line" aria-hidden="true"></span>
                    </li>
                </ol>
            </section>
            <section class="station regression" aria-labelledby="regression">
                <div class="station-header">
                    <p class="task-type">Regression</p>
                    <h2 id="regression">Price the House</h2>
                </div>
                <p class="directions">After plotting the sales and drawing your line on the board, use your line to
                    predict the price of a <strong>1,700 sq ft</strong> house.</p>
                <p class="price"><strong>Predicted price</strong> $<span class="blank" aria-hidden="true"></span></p>
                <ol class="questions">
                    <li>How did you use your line to find your prediction?
                        <span class="answer-line" aria-hidden="true"></span>
                    </li>
                    <li>What is one feature besides square footage that could help you make a better prediction?
                        <span class="answer-line" aria-hidden="true"></span>
                    </li>
                </ol>
            </section>
            <section class="station generation" aria-labelledby="generation">
                <div class="station-header">
                    <p class="task-type">Generation</p>
                    <h2 id="generation">Predict the Next Word</h2>
                </div>
                <p class="directions">For each sentence, write two different words that could fill the blank. Then use
                    the prompt at the station to ask Gemini for one word and record its answer.</p>
                <div class="table-wrap">
                    <table class="predictions" aria-label="Next-word predictions">
                        <colgroup>
                            <col class="sentence-col">
                            <col span="3">
                        </colgroup>
                        <thead>
                            <tr>
                                <th scope="col">Sentence</th>
                                <th scope="col">My first word</th>
                                <th scope="col">My second word</th>
                                <th scope="col">Gemini’s word</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th scope="row"><span class="sentence-number">1.</span> When I opened my backpack, I
                                    found a ____.</th>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <th scope="row"><span class="sentence-number">2.</span> Before the game, our coach told
                                    us to ____.</th>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <th scope="row"><span class="sentence-number">3.</span> The lights went out, and
                                    everyone ____.</th>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p class="question">Pick one sentence. Which of the three words fits best, and what clue in the sentence
                    helped you decide?
                    <span class="answer-line" aria-hidden="true"></span>
                </p>
            </section>
        </div>
        <div class="sheet">
            <header class="side-title">AI Task Stations · continued</header>
            <section class="station clustering" aria-labelledby="clustering">
                <div class="station-header">
                    <p class="task-type">Clustering</p>
                    <h2 id="clustering">Group the Songs</h2>
                </div>
                <p class="directions">Sort all nine cards into three groups. Give each group a name and record its card
                    letters. Then sort the same cards into three new groups using a different feature.</p>
                <div class="table-wrap">
                    <table class="sorts" aria-label="Song groupings">
                        <colgroup>
                            <col class="sort-col">
                            <col class="feature-col">
                            <col span="3">
                        </colgroup>
                        <thead>
                            <tr>
                                <th scope="col">Sort</th>
                                <th scope="col">Feature you used</th>
                                <th scope="col">Group 1</th>
                                <th scope="col">Group 2</th>
                                <th scope="col">Group 3</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th scope="row">First</th>
                                <td></td>
                                <td><small>Name</small><span class="answer-line"></span><small>Letters</small><span
                                        class="answer-line"></span></td>
                                <td><small>Name</small><span class="answer-line"></span><small>Letters</small><span
                                        class="answer-line"></span></td>
                                <td><small>Name</small><span class="answer-line"></span><small>Letters</small><span
                                        class="answer-line"></span></td>
                            </tr>
                            <tr>
                                <th scope="row">Second</th>
                                <td></td>
                                <td><small>Name</small><span class="answer-line"></span><small>Letters</small><span
                                        class="answer-line"></span></td>
                                <td><small>Name</small><span class="answer-line"></span><small>Letters</small><span
                                        class="answer-line"></span></td>
                                <td><small>Name</small><span class="answer-line"></span><small>Letters</small><span
                                        class="answer-line"></span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p class="question">Pick two songs that were together in one sort and apart in the other. What did they
                    have in common? What separated them?
                    <span class="answer-line" aria-hidden="true"></span>
                    <span class="answer-line" aria-hidden="true"></span>
                </p>
            </section>
            <section class="station optimization" aria-labelledby="optimization">
                <div class="station-header">
                    <p class="task-type">Optimization</p>
                    <h2 id="optimization">Find the Shortest Path</h2>
                </div>
                <p class="directions">Find two different routes through the maze. Each move from one dot to the next
                    counts as one step.</p>
                <div class="route-counts">
                    <p>First route <span class="blank" aria-hidden="true"></span> steps</p>
                    <p>Second route <span class="blank" aria-hidden="true"></span> steps</p>
                    <p><strong>Shortest route you found</strong> <span class="blank" aria-hidden="true"></span> steps
                    </p>
                </div>
                <p class="question">How could you check whether an even shorter route exists?
                    <span class="answer-line" aria-hidden="true"></span>
                    <span class="answer-line" aria-hidden="true"></span>
                </p>
            </section>
        </div>
    </main>
</body>