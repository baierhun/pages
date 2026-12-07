<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <title>Social Sleuth | Profile Index</title>
    <style>
        :root {
            font-family: system-ui, sans-serif;
            background: #f3f5f7;
            color: #182633;
        }
        * {
            box-sizing: border-box;
        }
        body {
            margin: 0;
        }
        main {
            max-width: 68rem;
            margin: 0 auto;
            padding: clamp(1.25rem, 5vw, 4rem);
        }
        h1 {
            margin: 0 0 1.5rem;
            font-size: clamp(2.2rem, 6vw, 3.5rem);
            letter-spacing: -0.045em;
            line-height: 1.1;
        }
        nav {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 1rem;
        }
        section {
            --accent: #245584;
            --tint: #ebf3fb;
            min-width: 0;
            overflow: hidden;
            border: 1px solid #d7dfe7;
            border-radius: 0.85rem;
            background: #fff;
        }
        .chirpr {
            --accent: #22634b;
            --tint: #eaf5ee;
        }
        .instantframe {
            --accent: #7f345b;
            --tint: #faedf3;
        }
        h2 {
            margin: 0;
            padding: 0.85rem 1rem;
            background: var(--tint);
            color: var(--accent);
            font-size: 1.125rem;
        }
        ul {
            margin: 0;
            padding: 0.4rem 0.85rem;
            list-style: none;
        }
        li + li {
            border-top: 1px solid #e7ecf0;
        }
        a {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 0.75rem;
            min-height: 3.1rem;
            padding: 0.6rem 0.2rem;
            color: #182633;
            font-weight: 600;
            text-decoration: none;
            overflow-wrap: anywhere;
        }
        a:hover, a:focus-visible {
            color: var(--accent);
            text-decoration: underline;
        }
        a:focus-visible {
            outline: 2px solid var(--accent);
            outline-offset: -2px;
            border-radius: 0.25rem;
        }
        a span {
            color: var(--accent);
        }
        .worksheet-link {
            --accent: #173c61;
            display: inline-flex;
            margin-bottom: 1.5rem;
            padding: 0.65rem 1rem;
            border-radius: 0.45rem;
            background: #245584;
            color: #fff;
        }
        .worksheet-link:hover,
        .worksheet-link:focus-visible {
            background: var(--accent);
            color: #fff;
        }
        .worksheet-link:focus-visible {
            outline-offset: 3px;
        }
        @media (max-width: 43rem) {
            nav {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <main>
        <h1>Social Sleuth</h1>
        <a class="worksheet-link" href="https://docs.google.com/document/d/1aws7k8f035lQUdEWEsupgho-8fZVPe4SBG8Od5QIdN8/edit?usp=sharing" target="_blank">Fill out the Social Sleuth worksheet</a>
        <p>Please read the instructions in the worksheet above and use the social media profiles below to fill out as much information about 2 people as possible. Once finished, answer the two questions at the end of the worksheet. Please submit your completed worksheet in person.</p>
        <nav aria-label="Social media profiles">
            <section aria-labelledby="facespace">
                <h2 id="facespace">FaceSpace</h2>
                <ul>
                    <li><a href="facespace-haley.html">Haley G <span aria-hidden="true">→</span></a></li>
                    <li><a href="facespace-john.html">John T <span aria-hidden="true">→</span></a></li>
                    <li><a href="facespace-lizzie.html">Lizzie <span aria-hidden="true">→</span></a></li>
                </ul>
            </section>
            <section class="chirpr" aria-labelledby="chirpr">
                <h2 id="chirpr">Chirpr</h2>
                <ul>
                    <li><a href="flyinghail-chirpr.html">@flyinghail <span aria-hidden="true">→</span></a></li>
                    <li><a href="johnsnow-chirpr.html">@johnsnow <span aria-hidden="true">→</span></a></li>
                    <li><a href="lillizard-chirpr.html">@lillizard <span aria-hidden="true">→</span></a></li>
                </ul>
            </section>
            <section class="instantframe" aria-labelledby="instantframe">
                <h2 id="instantframe">Instantframe</h2>
                <ul>
                    <li><a href="instantframe-desertrider.html">desertrider <span aria-hidden="true">→</span></a></li>
                    <li><a href="instantframe-johnsnow.html">johnsnow <span aria-hidden="true">→</span></a></li>
                    <li><a href="instantframe-photolizzie.html">photolizzie <span aria-hidden="true">→</span></a></li>
                </ul>
            </section>
        </nav>
    </main>
</body>
