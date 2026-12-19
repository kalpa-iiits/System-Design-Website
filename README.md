# System Atlas

System Atlas is a system design interview revision site built with HTML, CSS, and vanilla JavaScript. It covers 68 case studies.

**[Open the live site on Vercel](https://system-design-revision.vercel.app/)**

## Study features

- **Overview** tracks topics reviewed, saved topics, and first-attempt accuracy on interview questions.
- **Topic home** lets you browse case studies by category or search topics and chapter text.
- **Chapter cards** organize each case study into Requirements, Estimates, API & Data Contract, Architecture, Deep Dives, and Failure Handling.
- **Interactive architecture diagrams** let you select components in the original diagrams and step through request flows.
- **Interview questions** give each topic 50 multiple-choice questions with answers you can reveal after making a selection.
- **Backend** adds 190 reveal-answer cards across Python, Django, DRF, PostgreSQL, Redis, Celery, APIs, scalability, debugging, and supplemental practice.
- **DSA** adds 385 Python practice problems across 13 topics, with 613 built-in tests. The editor supports syntax highlighting, autocomplete, method argument hints, and custom tests. Press Right Arrow to accept the selected suggestion.
- **AI Security, Agentic AI, ML, RAG, and MCP** each have a dedicated tab with searchable study notes and diagram transcripts.
- **RAG** organizes its two cumulative sources into topic cards and grouped interview questions with revealable answers.
- **MCP** organizes the guide into searchable topic cards across eight chapters, with interactive diagram walkthroughs, and separate interview practice with revealable answers.

## Run locally

Clone the repository and start a static server from its root directory. The commands below use Python 3.

```sh
git clone https://github.com/kalpa-iiits/System-Design-Website.git
cd System-Design-Website
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). The diagram images and generated study content are included. The study pages run without a build step. You can also open `index.html` directly in a browser.

Lessons remember your chapter card, reading position, and expanded answers. You can study without signing in; guest progress remains on that browser. Choose **Sign in → Register** to create an email/password account and optionally include your guest progress. Sign in to the same account on other devices to sync your progress automatically. Sign out to return to a separate guest workspace. The former sync-code cloud profiles are no longer accessible through the app; create your account on the device containing your existing progress to import its local copy.

The hosted account and sync APIs store password hashes, sessions, reading positions, reviews, bookmarks, interview results and DSA drafts in Redis. Passwords use scrypt with a random salt, and sessions use secure HTTP-only cookies (30-day expiry). The browser keeps separate offline copies and queues pending account changes. A standalone static server supports guest progress only. For authentication and cloud sync, deploy the included `api/auth.js` and `api/progress.js` functions on Vercel with an Upstash Redis database and `KV_REST_API_URL` and `KV_REST_API_TOKEN` set on the server. Email verification and password recovery are not yet implemented.

Run account API and storage tests with `node --test tests/accounts.test.js`.

The DSA editor downloads its Python runtime the first time you run tests. That download requires an internet connection.

## Deployments

Vercel deploys the live site automatically when changes are pushed to `main`.

## Repository layout

| Path | Contents |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | Site shell, styling, navigation, and study analytics |
| `topics.js`, `chapter-cards.js`, `interview-questions.js` | Case study catalog, chapter cards, and multiple-choice practice |
| `flow-data.js`, `diagram-hotspots.js`, `walkthrough.js` | Diagram interactions and request flows |
| `reader.js`, `source-pages.js`, `source-headings.js`, `source-tables.js` | Chapter reader and generated study content |
| `source-figures/` | Architecture diagrams |
| `dsa.js`, `dsa-autocomplete.js`, `dsa-runner.js`, `dsa.css` | DSA practice interface, Python editor, and test runner |
| `dsa-data.js`, `dsa-practice.js`, `dsa-edge-tests.js` | DSA problems and test cases |
| `ai-study-data.js`, `ai-study.js`, `ai-study.css` | Navigation and presentation for the five AI and ML topics |
| `ai-source-index.js`, `ai-source-reader.js`, `ai-notes/` | Full-text notes, document navigation, and extracted source content |
| `tools/` | Scripts that generate study assets from local input files |
