# Energy Modelling · QA portfolio

Humayun Kahn • Functional testing, browser automation and API testing • 18 December 2026

[Open the interactive report](https://jhon7864.github.io/energy-modelling-qa/) · [Defect reports](Bugs.md) · [Manual cases](Manual.csv) · [Regression results](Regression.md) · [Test summary](Summary.md)

## What I tested

The target is a snapshot of [Energy Modelling, Module 2](https://jhon7864.github.io/energy-modelling/). Students can navigate seven lessons, save notes and track progress. The highest risk is losing saved work. This portfolio compares the existing app with a separate local candidate. The public course stays unchanged.

The most consequential finding was reproducible in two tabs. A student taking notes in one lesson could lose them when saving a different lesson in another tab. See BUG-04 and TC-04 for the exact sequence.

## Reproduce the study

Use the extracted **Energy-QA.zip** project (or its unpacked project root) with Node.js 22+ and npm. The archive contains all source, screenshots, test data and reports. Open index.html directly for the offline report.

```sh
npm ci
npx playwright install chromium firefox
npm test
```

The runner starts its own loopback server and creates a clean browser context for each case. Original failures document the baseline. Candidate failures and test errors set a non-zero exit code. For a single build use `node tests/run.cjs candidate`. Set ENGINES to chromium or firefox to select one engine. Set CHROME=1 for installed Google Chrome instead of bundled Chromium. Test output replaces local run JSON and Chromium screenshots. The portfolio report and Markdown documents describe the recorded run.

To review the two builds manually, run `npm start` and open http://127.0.0.1:4176/original or http://127.0.0.1:4176/candidate in separate clean profiles. They use the same browser storage key on this origin. Start each case with empty site data unless it explicitly requires a reload or a second tab. Use the default desktop size of 1280 × 800 unless a case specifies another width. TC-05 uses a simulated quota exception. TC-07 uses print media emulation.

## Postman

Keep npm start running. Import postman/course.json as a collection in Postman and run the full collection in order, or use `npm run api` for Newman. The baseUrl variable points to the loopback server. Runs reset the two test records. Use synthetic notes only.

The public app uses localStorage. The separate in-memory Node.js companion API exercises the same session and note-length boundaries. GET /api/course returns limits. PUT /api/notes/{id} accepts a JSON object with a text string of 0–20,000 UTF-16 units. Session IDs run from 1 to 7. GET reads a note and DELETE clears it. The collection exercises 200, 201, 400, 404, 405, 415 and 422 responses, including preservation of the previous value after a rejected update.

## Evidence and limits

- tests/run.cjs contains Playwright checks. app/original.html is the untouched snapshot. Run node candidate.cjs to regenerate app/candidate.html.
- reports/ contains browser results and Newman assertion outcomes. evidence/ holds original and candidate screenshots. Some outcomes such as focus, leading whitespace and storage require reading the recorded values as well.
- High severity means data loss or a misleading persistence claim. Medium affects a workflow with a workaround. Low covers nuisance behaviour. Search relevance and modifier handling are usability findings based on explicit acceptance criteria.
- No external videos, third-party services, production API or physical phones were tested. Simultaneous edits to the same field still need conflict handling.
