# ActiCheck 1.1 update (on top of 0.7)

Files changed: demos.js, demos2.js (new), app.js, index.html, rules.js, ux.js, sw.js. Copy them over your repo, commit and push.
sw.js is now acticheck-v36, so phones pick up the update on their next open.
To roll back, restore the previous versions of those files and delete demos2.js.

## What is new
- Every exam item and every test now has a demo. I audited all 22 illnesses: 65 exam items (59 different ones) and 17 tests. Before this, 40 exam items and all 17 tests had none. Now none are missing. The new file demos2.js holds the new ones, and the old demos.js was refactored to support them.
- Wrong demo fixed: "Pale palms or nail beds" used to show the eyelid demo. It now has its own palm and nail-bed demo.
- Tests show a "How this test is done" demo too (rapid test, blood draw, urine dipstick, blood sugar, ECG, X-rays, CT, ultrasound, lumbar puncture, sputum, HIV test, lab tests). Where a test records a result, the demo button sits above it.
- History questions (cough length, black stool, dark urine, pain pattern and so on) show the question being asked and what to note, since they cannot be examined.
- Measurements (temperature, pulse, blood pressure, weight, blood sugar) use EXAMPLE VALUES, and the demo says so. They teach the steps, not real numbers.
- Please have a doctor check every demo, especially the clinical wording and the thresholds (38 degrees, 140/90, 100 beats, 2 seconds for the skin pinch, 2 weeks of cough, 30 to 70 degrees for the leg raise).
- Motion and speed changes, based on a UI/UX tips video. Hick's law (fewer choices) was deliberately NOT applied.
  - Fitts' law: Yes/No buttons are 52 px tall, list cards are at least 64 px, the main buttons are 52 px, and the illness page has a sticky bottom bar with List and Next illness.
  - Animate less with use: after a doctor has opened 5 illness pages on a phone, the app stops animating transitions and stops opening demos by itself. The counter is "acticheck_uses" in localStorage. Delete it to reset. Reduced motion in the phone settings switches all of it off from the start.
  - Pulse to confirm: a small "Saved on this phone" chip with a drawn tick and a pulse whenever a case saves (once every 3 seconds at most, and just a quiet tick after 5 pages).
  - Expand the same element: the illness card grows into its page (and shrinks back on close) with a short dim of the list behind it, under 350 ms.
  - Reveal with masks: the page sections and the likelihood bar wipe in with a mask instead of a plain fade.
  - Crossfade with blur: the theme icon and the Show/Hide demo button swap with a short scale and blur.
  - Rubber band: pulling the illness page past its top or bottom stretches and springs back. This is only on Android and other non-iPhone browsers because iPhones already do it natively.
  - Responding fast: every transition is under 350 ms and the page is usable from the first frame.
- A full page for each illness. Tap an illness in the list and a page opens with why it is suggested, its source and review status, urgent signs to look for, the physical exam with the demos (the first demo opens by itself), the tests, a place to record test results, and what it can miss. Yes and No taps and test results update the list behind it. Back, the phone back button and Escape all close it.
- All 23 exam demos are redrawn in one new style: a full patient, a clear result on screen, step bars you can tap, and tap the picture to pause. Belly (8), chest (4), back (1), face (5), arms (1), swollen ankle (2) and straight leg raise (1). The exam item names are unchanged, so every existing "Show demo" button works.
- The straight leg raise has a live angle readout, the shaded 30 to 70 degree zone and a pain pulse.
- Every illness card shows its Source and a "Doctor review pending" tag. Only Sciatica (NICE NG59) and Malaria (Nigeria national malaria guidelines, 4th edition) have a reference so far, and both say "Section to confirm". The rest say "not added yet".
- New "What ActiCheck does not cover" block at the end of the list. Edit the two lists at the top of rules.js (gaps and limits).
- Left and right fix: in the old demos the sinking arm and the drooping face were drawn on the patient's left while the words said right. Left and right are now the patient's own, so the patient's right is on the viewer's left.
- The app says v1.1. Rules are still v0.4 (the rules themselves did not change).

## How to add a source
In rules.js, change the source text on a condition, for example source:"Nigeria Standard Treatment Guidelines, 3rd edition (2022), chapter on typhoid fever". Keep "Section to confirm" until the exact section is checked.

## Important
- Every demo is a draft until a doctor has checked it. The exam steps and the 30 to 70 degree range come from your earlier demos.
- The source-mapping.csv file lists suggested references to check for each of the 22 conditions. They are suggestions, not confirmed sources.
- The old inline "open the card" behaviour is replaced by the page. The list cards now say "tap to open the page".

## Tested
Chrome, headless, clicking through the real app (with the sign-in screen bypassed in a test copy): started a case, reached the results, opened an illness page, tapped Yes, opened and used a demo, and closed the page with Back, Escape and the browser back button, with no script errors. Also tested: the Next illness button, the save chip, quiet mode after repeated use and reduced motion. Not tested: real Google or email sign-in, touch gestures (the rubber band) and a real phone. Please open a case on a phone and tap through an illness before you publish.
The predeploy check still flags the Firebase vendor files (source maps, test strings in the SDK). Those files did not change.
