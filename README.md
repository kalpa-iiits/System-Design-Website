# System Atlas

System Atlas is a system design interview revision site built with HTML, CSS, and vanilla JavaScript. It covers 68 case studies from the bundled [System Design PDF](System_design_final.pdf).

**[Open the live site on Vercel](https://system-design-revision.vercel.app/)**

## Study features

- **Overview** tracks topics reviewed, saved topics, and first-attempt accuracy on interview questions.
- **Topic home** lets you browse case studies by category or search the topics and PDF text.
- **Chapter cards** organize each case study into Requirements, Estimates, API & Data Contract, Architecture, Deep Dives, and Failure Handling.
- **Interactive architecture diagrams** let you select components in the original diagrams and step through request flows.
- **Interview questions** give each topic 50 multiple-choice questions with answers you can reveal after making a selection.
- **Backend** adds 190 reveal-answer cards across Python, Django, DRF, PostgreSQL, Redis, Celery, APIs, scalability, debugging, and supplemental practice. The [backend textbook](backend-interview-textbook.pdf) is bundled with the site.
- **DSA** adds 385 Python practice problems across 13 topics, with 613 built-in tests and the original topic PDFs. The editor supports syntax highlighting, autocomplete, method argument hints, and custom tests.

## Run locally

Clone the repository and start a static server from its root directory. The commands below use Python 3.

```sh
git clone https://github.com/kalpa-iiits/System-Design-Website.git
cd System-Design-Website
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). The source PDF, diagram images, and generated study content are included. The site requires no package installation, build step, or backend. You can also open `index.html` directly in a browser.

Progress is saved in your browser’s local storage. Each site address has its own progress, so the local and hosted versions maintain separate histories.

The DSA editor downloads its Python runtime the first time you run tests. That download requires an internet connection.

## Deployments

Vercel deploys the live site automatically when changes are pushed to `main`.

## Repository layout

| Path | Contents |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | Site shell, styling, navigation, and study analytics |
| `topics.js`, `chapter-cards.js`, `interview-questions.js` | Case study catalog, chapter cards, and multiple-choice practice |
| `flow-data.js`, `diagram-hotspots.js`, `walkthrough.js` | Diagram interactions and request flows |
| `reader.js`, `source-pages.js`, `source-headings.js`, `source-tables.js` | PDF reader and generated study content |
| `System_design_final.pdf`, `source-figures/` | Original source PDF and extracted diagrams |
| `dsa.js`, `dsa-autocomplete.js`, `dsa-runner.js`, `dsa.css` | DSA practice interface, Python editor, and test runner |
| `dsa-data.js`, `dsa-practice.js`, `dsa-edge-tests.js`, `dsa-sources/` | DSA problems, test cases, and source PDFs |
| `tools/` | Scripts used to regenerate study assets from source PDFs |
