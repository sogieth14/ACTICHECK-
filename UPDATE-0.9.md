# ActiCheck 0.9 update (on top of 0.7)

Files changed: demos.js, app.js, index.html, rules.js, ux.js, sw.js. Copy them over your repo, commit and push.
sw.js is now acticheck-v34, so phones pick up the update on their next open.
To roll back, restore the previous versions of those 6 files.

## What is new
- A full page for each illness. Tap an illness in the list and a page opens with why it is suggested, its source and review status, urgent signs to look for, the physical exam with the demos (the first demo opens by itself), the tests, a place to record test results, and what it can miss. Yes and No taps and test results update the list behind it. Back, the phone back button and Escape all close it.
- All 23 exam demos are redrawn in one new style: a full patient, a clear result on screen, step bars you can tap, and tap the picture to pause. Belly (8), chest (4), back (1), face (5), arms (1), swollen ankle (2) and straight leg raise (1). The exam item names are unchanged, so every existing "Show demo" button works.
- The straight leg raise has a live angle readout, the shaded 30 to 70 degree zone and a pain pulse.
- Every illness card shows its Source and a "Doctor review pending" tag. Only Sciatica (NICE NG59) and Malaria (Nigeria national malaria guidelines, 4th edition) have a reference so far, and both say "Section to confirm". The rest say "not added yet".
- New "What ActiCheck does not cover" block at the end of the list. Edit the two lists at the top of rules.js (gaps and limits).
- Left and right fix: in the old demos the sinking arm and the drooping face were drawn on the patient's left while the words said right. Left and right are now the patient's own, so the patient's right is on the viewer's left.
- The app says v0.9. Rules are still v0.4 (the rules themselves did not change).

## How to add a source
In rules.js, change the source text on a condition, for example source:"Nigeria Standard Treatment Guidelines, 3rd edition (2022), chapter on typhoid fever". Keep "Section to confirm" until the exact section is checked.

## Important
- Every demo is a draft until a doctor has checked it. The exam steps and the 30 to 70 degree range come from your earlier demos.
- The source-mapping.csv file lists suggested references to check for each of the 22 conditions. They are suggestions, not confirmed sources.
- The old inline "open the card" behaviour is replaced by the page. The list cards now say "tap to open the page".

## Tested
Chrome, headless, clicking through the real app (with the sign-in screen bypassed in a test copy): started a case, reached the results, opened an illness page, tapped Yes, opened and used a demo, and closed the page with Back, Escape and the browser back button, with no script errors. Not tested: real Google or email sign-in, and a real phone. Please open a case on a phone and tap through an illness before you publish.
The predeploy check still flags the Firebase vendor files (source maps, test strings in the SDK). Those files did not change.
