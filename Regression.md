# Regression report

The same 36 Playwright checks ran in isolated contexts on Windows with Chrome 158.0.8127.108. The baseline finished at 2026-12-18T10:28:41.159Z and the candidate at 2026-12-18T10:29:38.243Z. TC-01 through TC-10 changed from fail to pass. All 26 passing controls stayed green. No new failures appeared within this scope.

Boundary checks covered session IDs 0, 1, 7 and 8, note lengths 0, 19,999, 20,000 and 20,001, and narrow layout at 320 CSS pixels. TC-05 simulated exhausted storage. TC-07 measured print layout, not a physical printer.

| ID | Check | Original | Candidate | Finding |
|---|---|---|---|---|
| TC-01 | Skip link replaces My notes with Sessions | FAIL | PASS | BUG-01 |
| TC-02 | Displayed session number finds no lesson | FAIL | PASS | BUG-02 |
| TC-03 | First blank line disappears on reload | FAIL | PASS | BUG-03 |
| TC-04 | Saving in another tab erases a different note | FAIL | PASS | BUG-04 |
| TC-05 | Unsaved draft labelled as saved | FAIL | PASS | BUG-05 |
| TC-06 | Next session leaves keyboard focus behind | FAIL | PASS | BUG-06 |
| TC-07 | Long note extends beyond print width | FAIL | PASS | BUG-07 |
| TC-08 | Hidden route text generates irrelevant results | FAIL | PASS | BUG-08 |
| TC-09 | Topic search lands above the requested topic | FAIL | PASS | BUG-09 |
| TC-10 | Ctrl+/ unexpectedly triggers module search | FAIL | PASS | BUG-10 |
| TC-11 | Lesson catalogue | PASS | PASS | — |
| TC-12 | Initial progress | PASS | PASS | — |
| TC-13 | Expand all lessons | PASS | PASS | — |
| TC-14 | Collapse all lessons | PASS | PASS | — |
| TC-15 | Complete a lesson | PASS | PASS | — |
| TC-16 | Reverse completion | PASS | PASS | — |
| TC-17 | Full completion | PASS | PASS | — |
| TC-18 | Resume position | PASS | PASS | — |
| TC-19 | Checklist persistence | PASS | PASS | — |
| TC-20 | Resource catalogue | PASS | PASS | — |
| TC-21 | Overview coverage | PASS | PASS | — |
| TC-22 | Topic lookup | PASS | PASS | — |
| TC-23 | No-match feedback | PASS | PASS | — |
| TC-24 | Dismiss search | PASS | PASS | — |
| TC-25 | Clear a saved note | PASS | PASS | — |
| TC-26 | Below the character limit | PASS | PASS | — |
| TC-27 | At the character limit | PASS | PASS | — |
| TC-28 | Above the character limit | PASS | PASS | — |
| TC-29 | Session below minimum | PASS | PASS | — |
| TC-30 | First valid session | PASS | PASS | — |
| TC-31 | Last valid session | PASS | PASS | — |
| TC-32 | Session above maximum | PASS | PASS | — |
| TC-33 | Unicode round trip | PASS | PASS | — |
| TC-34 | Download notes | PASS | PASS | — |
| TC-35 | Phone menu | PASS | PASS | — |
| TC-36 | Narrow viewport | PASS | PASS | — |