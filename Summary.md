# Final test summary

18 December 2026 · Humayun Kahn · Energy Modelling, Module 2

**Decision — hold the original build for fixes.** Two high-severity findings affect confidence in saved work. The candidate passed the Chrome regression suite. Review concurrent edits to the same field and validate a second engine before production rollout. The original public page has not been updated.

| Scope | Executed | Pass | Fail |
|---|---:|---:|---:|
| Manual baseline, ChatGPT in-app browser | 7 | 5 | 2 |
| Chrome 158.0.8127.108, original | 36 | 26 | 10 |
| Chrome 158.0.8127.108, candidate | 36 | 36 | 0 |
| Postman collection via Newman, assertions across 20 local requests | 40 | 40 | 0 |

**Coverage.** The 36 written cases cover navigation, search, lesson progress, checklist state, storage, downloads, keyboard use, printing and responsive layouts. The seven manual checks overlap automated cases. The other 29 were exercised by automation only. Manual TC-22 used ETAP and the automated variant used eTaP.

**Compatibility.** The in-app browser and Chrome agreed on TC-01, 02, 12, 13, 15, 16 and 22. Both reproduced the skip-link and session-label issues. This is a limited comparison across Chromium-based browsers. Firefox and Edge launches did not produce a validated test run. No Safari or hardware mobile coverage.

**Defects.** Two high, five medium and three low. The first two priorities are independent-tab note loss and the false saved indicator. Verify the candidate against production hosting before closing the issues. The original defects remain open for release review.

**API scope.** A standalone loopback service models lesson IDs and note persistence in memory. The browser app continues to use localStorage. Passing API checks do not establish production sync support. No real user data was used.