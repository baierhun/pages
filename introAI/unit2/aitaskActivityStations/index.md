<style>
    :root {
        color-scheme: light;
        font: 16px/1.5 system-ui, sans-serif;
        color: #192d2b;
        background: #eef2ee;
    }

    * {
        box-sizing: border-box;
    }

    body {
        margin: 0;
    }

    h1,
    p {
        margin: 0;
    }

    .layout {
        max-width: 950px;
        margin: 0 auto;
        padding: clamp(1rem, 4vw, 3rem) 1rem 2.25rem;
    }

    header {
        display: flex;
        align-items: end;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 1rem;
        padding: clamp(1.2rem, 4vw, 2rem);
        border-radius: 16px;
        background: #153c35;
        color: white;
    }

    h1 {
        font: 700 clamp(2.1rem, 6vw, 3.7rem)/1.08 Georgia, serif;
        letter-spacing: -.025em;
    }

    header p {
        margin-top: .5rem;
        color: #e4efe8;
    }

    .worksheet {
        padding: .66rem .94rem;
        border-radius: 8px;
        background: #f4e2a8;
        color: #192d2b;
        font-weight: 750;
        text-underline-offset: .2em;
    }

    .worksheet:hover {
        background: #f8edca;
    }

    ul {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: .75rem;
        list-style: none;
        margin: 1rem 0 0;
        padding: 0;
    }

    .station {
        --accent: #215c4c;
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        grid-template-rows: auto auto 1fr;
        column-gap: .7rem;
        min-height: 100%;
        padding: 1rem 1.05rem;
        border: 1px solid #bccac2;
        border-left: .28rem solid var(--accent);
        border-radius: 10px;
        background: #fff;
        color: inherit;
        text-decoration: none;
    }

    .regression {
        --accent: #795123;
    }

    .generation {
        --accent: #484480;
    }

    .clustering {
        --accent: #315c78;
    }

    .optimization {
        --accent: #7a414d;
    }

    .type,
    .activity,
    .description {
        grid-column: 1;
    }

    .type {
        color: var(--accent);
        font-size: .75rem;
        font-weight: 800;
        letter-spacing: .07em;
        text-transform: uppercase;
    }

    .activity {
        margin-top: .22rem;
        font: 700 1.45rem/1.18 Georgia, serif;
    }

    .description {
        margin-top: .35rem;
        color: #40564e;
        font-size: .94rem;
    }

    .arrow {
        grid-area: 2 / 2;
        align-self: center;
        color: var(--accent);
        font-size: 1.35rem;
    }

    .station:hover {
        background: #fafcfb;
        border-color: var(--accent);
    }

    .station:hover .activity {
        text-decoration: underline;
        text-underline-offset: .18em;
    }

    a:focus-visible {
        outline: 3px solid #9c510d;
        outline-offset: 4px;
    }

    .worksheet:focus-visible {
        outline-color: white;
    }

    @media (max-width: 620px) {
        ul {
            grid-template-columns: 1fr;
        }
    }
</style>

<body>
    <main class="layout">
        <header>
            <div>
                <h1>AI Task Stations</h1>
                <p>Visit all five stations in any order. Record your answers on the worksheet.</p>
            </div>
            <a class="worksheet" href="../aiTaskActivityWorksheet">Student worksheet</a>
        </header>
        <nav aria-label="Station activities">
            <ul>
                <li>
                    <a class="station" href="classification-emailCards">
                        <span class="type">Classification</span>
                        <span class="activity">Sort the Inbox</span>
                        <span class="description">Read ten emails and decide which are spam.</span>
                        <span class="arrow" aria-hidden="true">→</span>
                    </a>
                </li>
                <li>
                    <a class="station regression" href="regression-housePrice">
                        <span class="type">Regression</span>
                        <span class="activity">Price the House</span>
                        <span class="description">Plot home sales and use the pattern to predict a price.</span>
                        <span class="arrow" aria-hidden="true">→</span>
                    </a>
                </li>
                <li>
                    <a class="station generation" href="generation-nextWord">
                        <span class="type">Generation</span>
                        <span class="activity">Predict the Next Word</span>
                        <span class="description">Fill in three blanks and compare your guesses with Gemini’s.</span>
                        <span class="arrow" aria-hidden="true">→</span>
                    </a>
                </li>
                <li>
                    <a class="station clustering" href="clustering-sortingCards">
                        <span class="type">Clustering</span>
                        <span class="activity">Group the Songs</span>
                        <span class="description">Sort nine songs twice, using a different feature each time.</span>
                        <span class="arrow" aria-hidden="true">→</span>
                    </a>
                </li>
                <li>
                    <a class="station optimization" href="optimization-shortestPathMaze">
                        <span class="type">Optimization</span>
                        <span class="activity">Find the Shortest Path</span>
                        <span class="description">Try different routes through the maze and compare the number of
                            steps.</span>
                        <span class="arrow" aria-hidden="true">→</span>
                    </a>
                </li>
            </ul>
        </nav>
    </main>
</body>