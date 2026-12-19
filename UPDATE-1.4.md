# ActiCheck 1.4.0 update (rules v0.5)

Files changed: rules.js, app.js, index.html, sw.js, plus this note. sw.js is now acticheck-v40, so phones pick up the update on their next open.
To roll back, restore the v1.3.1 versions of those four files.

Every new rule, range and wording below is a DRAFT for doctor review, like the rest of the rules (reviewed stays false).

## 1. Rule gaps closed
- Fever alone no longer gives an empty list. Malaria no longer requires fever (fever now adds 3 points instead of being required), which also matches the app's own limit text: "malaria can happen without fever".
- Children and infants: pulse and blood pressure are now read by age, so the shock warning can fire for a child.
  - Infant (under 1): pulse over 160 fast, under 100 slow. Child (1 to 11): pulse over 140 fast, under 60 slow.
  - Child or infant top BP number under 70 is low (possible shock), 70 to 79 low-normal.
  - Please have a doctor check these ranges. The breathing rate cut-offs are unchanged.
- New warnings:
  - Convulsion: a seizure with fever, or any seizure in a child or infant.
  - Low temperature in a child: under 36 degrees in an infant or child.
  - Very high temperature: 40 degrees or above.
  - Check blood pressure now: pregnant with headache, swelling or vision change and no BP entered.
- Three "do not miss" illnesses are now on the list, not only in the warnings: Severe malaria, Meningitis or brain infection, Lassa fever. Each has draft exam steps (no demos yet). Lumbar puncture and Lassa PCR results now move the list. "Severe malaria as its own illness" is removed from the "not covered" list.
- Appendicitis, Heart-related chest pain, Stroke and Pre-eclampsia are also tagged "Do not miss".
- Pre-eclampsia starts at 1 point in pregnancy, so headache or swelling in pregnancy puts it on the list.
- Viral respiratory infection no longer shows when the neck is stiff or the patient is confused or fitting.
- Malaria's pregnancy bonus now needs fever.

## 2. List bugs fixed
- A test result can now bring an illness onto the list. Before, the list was fixed at the first 6 matches, and results only re-sorted those (for example a positive malaria test could not add malaria).
- Results can be recorded for any available test linked to an illness with at least one matching finding.
- The list no longer stops silently at 6: a "Show N more possibilities" button shows the rest. Next illness on the illness page walks through every shown illness.

## 3. Honest wording
- Labels are fixed, not relative to the top item: Strong match (8 points or more), Possible match (5 to 7), Weak match (3 to 4), Less likely now (under 3). The bar is on a fixed scale too, so a lone weak match shows a short bar.
- Each illness says which of its usual features were not reported, for example "Usual features not reported: painful or frequent urination."
- The wizard's "Leaning toward so far" card uses the same labels.

## 4. Patient names stay on the phone
- The QR code, the full file, the card image, the printed card and the share text no longer carry the file name or ward. The card shows the case number and "No name on this card. Match it to the patient by case number."
- The name still shows on your own screen.
- A scanned case arrives named "Case" plus its number, and you can rename it.
- A PIN lock now needs 6 to 8 digits (was 4 to 8).

## 5. Results screen redesign (answer first)
- The results screen now opens with a one-line case summary, then warning signs, then the vitals as small chips, then the possibilities. Before, the doctor scrolled past the handover card and a full grid of vitals cards first (the first possibility sat about 2 screens down on a 360 px phone).
- Warning signs are one red card that only shows when something fires. The first 2 show in full, the rest behind "Show N more". With none, a single line says so.
- Vitals chips keep the reading in words as well as colour (for example "SpO2 88% very low").
- Each possibility shows "Matches" and "Not reported" on their own lines. Source and review status moved to the illness page (the footnote under the list says so), which makes each card shorter.
- "N of 25 fit" next to the Possibilities heading.
- A bar stays at the bottom of the results: Edit, Hand over (jumps to the QR card) and Tests to do (jumps to the tests). "All files" is a link at the end.
- Dark mode: the blue link colour now has enough contrast.
- The illness list, warnings and labels are exactly the same as without the redesign (checked on all 30 cases).

## Tested
In the real app in headless Chrome at phone size, with sign-in switched off in a local test copy: 30 patient cases before and after (see before-after-cases.md in the review folder), the full wizard, Show more, opening an illness beyond the first 6, Next illness, the QR code contents, the card image text, the PIN, a scan round trip, the results screen at 360 and 390 px in light and dark (Edit, Hand over, Tests to do, Show more warnings), and accessibility checks (no WCAG A or AA problems). No script errors.
Known and unchanged from 1.3.1: on results the page is laid out about 13 px wider than a 360 px screen, so it can move sideways slightly.
Not tested: a real phone, real sign-in, and printing.
