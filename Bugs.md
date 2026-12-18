# Defect register

Windows · Chrome 158.0.8127.108 · Clean context per case · Run npm start and open /original before each reproduction.

## BUG-01 · Skip link replaces My notes with Sessions

**Severity** · Medium   **Case** · TC-01   **Status** · Open for release review, fixed and verified locally

**Steps** — Open #notes. Focus Skip to course content with Tab and press Enter.

**Expected** — Focus moves to the main area and My notes stays open.

**Actual** — The heading changes from My notes to Course sessions.

**Candidate change** — The skip fragment triggers the default route. Focus the main element without changing the hash.

**Evidence** — Chrome measured `"Course sessions"` on the original and `"My notes"` after the fix. See the [interactive report](https://jhon7864.github.io/energy-modelling-qa/#BUG-01) for paired screenshots and the ZIP for raw results.

## BUG-02 · Displayed session number finds no lesson

**Severity** · Medium   **Case** · TC-02   **Status** · Open for release review, fixed and verified locally

**Steps** — Open Search and enter Session 01 exactly as shown on the card.

**Expected** — The first lesson appears in the results.

**Actual** — No matches appear for Session 01.

**Candidate change** — Include both padded and plain session numbers in the search index.

**Evidence** — Chrome measured `false` on the original and `true` after the fix. See the [interactive report](https://jhon7864.github.io/energy-modelling-qa/#BUG-02) for paired screenshots and the ZIP for raw results.

## BUG-03 · First blank line disappears on reload

**Severity** · Medium   **Case** · TC-03   **Status** · Open for release review, fixed and verified locally

**Steps** — Open My notes. Start the first note with Enter, type Grid and reload.

**Expected** — The first line stays blank and Grid stays on line two.

**Actual** — Reload displays Grid on line one.

**Candidate change** — HTML removes a leading newline after the textarea tag. Supply a separate initial newline.

**Evidence** — Chrome measured `"Grid"` on the original and `"\nGrid"` after the fix. See the [interactive report](https://jhon7864.github.io/energy-modelling-qa/#BUG-03) for paired screenshots and the ZIP for raw results.

## BUG-04 · Saving in another tab erases a different note

**Severity** · High   **Case** · TC-04   **Status** · Open for release review, fixed and verified locally

**Steps** — Open My notes in two tabs before editing. In A enter Alpha for lesson 1. In B enter Beta for lesson 2. Reload A.

**Expected** — Both Alpha and Beta remain in their respective fields.

**Actual** — Only Beta remains. The first note is empty.

**Candidate change** — Merge fields that changed independently since the last save instead of replacing the whole stored record.

**Evidence** — Chrome measured `" / Beta"` on the original and `"Alpha / Beta"` after the fix. See the [interactive report](https://jhon7864.github.io/energy-modelling-qa/#BUG-04) for paired screenshots and the ZIP for raw results.

## BUG-05 · Unsaved draft labelled as saved

**Severity** · High   **Case** · TC-05   **Status** · Open for release review, fixed and verified locally

**Steps** — Use a test profile with storage writes blocked, or use the quota simulation in TC-05. Enter Draft under My notes. Switch to Sessions and return.

**Expected** — The draft remains in memory and its status still warns that storage is unavailable.

**Actual** — The field says Saved in this browser while the page warns that storage is unavailable.

**Candidate change** — Build the field status from the last storage outcome when recreating the view.

**Evidence** — Chrome measured `"Saved in this browser"` on the original and `"Storage unavailable"` after the fix. See the [interactive report](https://jhon7864.github.io/energy-modelling-qa/#BUG-05) for paired screenshots and the ZIP for raw results.

## BUG-06 · Next session leaves keyboard focus behind

**Severity** · Medium   **Case** · TC-06   **Status** · Open for release review, fixed and verified locally

**Steps** — Open #session-1. Tab to Next session and press Enter. Check the focused element.

**Expected** — Focus is inside the newly opened second lesson.

**Actual** — The second lesson opens but keyboard focus is outside it.

**Candidate change** — Focus the destination summary when a lesson link is followed.

**Evidence** — Chrome measured `false` on the original and `true` after the fix. See the [interactive report](https://jhon7864.github.io/energy-modelling-qa/#BUG-06) for paired screenshots and the ZIP for raw results.

## BUG-07 · Long note extends beyond print width

**Severity** · Medium   **Case** · TC-07   **Status** · Open for release review, fixed and verified locally

**Steps** — At 1280 px width enter 300 consecutive capital W characters in My notes. Emulate print media and check the right edge.

**Expected** — The note wraps with no horizontal overflow.

**Actual** — The document is 3,252 CSS pixels wider than the print viewport.

**Candidate change** — Allow unbroken strings to wrap in the printed note.

**Evidence** — Chrome measured `3252` on the original and `0` after the fix. See the [interactive report](https://jhon7864.github.io/energy-modelling-qa/#BUG-07) for paired screenshots and the ZIP for raw results.

## BUG-08 · Hidden route text generates irrelevant results

**Severity** · Low   **Case** · TC-08   **Status** · Open for release review, fixed and verified locally

**Steps** — On a clean profile search for #resource- including the hyphen.

**Expected** — No content matches this internal URL fragment.

**Actual** — All eight resources match the hidden fragment.

**Candidate change** — Exclude routing metadata from the searchable fields.

**Evidence** — Chrome measured `8` on the original and `0` after the fix. See the [interactive report](https://jhon7864.github.io/energy-modelling-qa/#BUG-08) for paired screenshots and the ZIP for raw results.

## BUG-09 · Topic search lands above the requested topic

**Severity** · Medium   **Case** · TC-09   **Status** · Open for release review, fixed and verified locally

**Steps** — At 375 × 600 search for Future electricity markets. Select the overview result.

**Expected** — The chosen heading is visible immediately after navigation.

**Actual** — The overview opens with the selected heading below the visible area.

**Candidate change** — Give each overview topic its own anchor and route.

**Evidence** — Chrome measured `false` on the original and `true` after the fix. See the [interactive report](https://jhon7864.github.io/energy-modelling-qa/#BUG-09) for paired screenshots and the ZIP for raw results.

## BUG-10 · Ctrl+/ unexpectedly triggers module search

**Severity** · Low   **Case** · TC-10   **Status** · Open for release review, fixed and verified locally

**Steps** — With focus outside an input, press Ctrl and slash together on Windows.

**Expected** — A modified key combination leaves the plain slash shortcut inactive.

**Actual** — The search dialog opens on Ctrl+/.

**Candidate change** — Ignore shortcuts with Control, Alt or Meta pressed.

**Evidence** — Chrome measured `true` on the original and `false` after the fix. See the [interactive report](https://jhon7864.github.io/energy-modelling-qa/#BUG-10) for paired screenshots and the ZIP for raw results.