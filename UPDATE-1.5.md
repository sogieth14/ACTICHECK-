# ActiCheck 1.5.0 update (rules unchanged)

Files changed: demos.js, demos2.js, firstrun.js, sw.js, index.html, app.js (version line only). New: videos.js, videos/ (84 MP4s, 64.6 MB). sw.js is now acticheck-v41, so phones pick up the update on their next open.

Every demo is still a DRAFT for doctor review.

- Every exam step and test now plays a 3D video. The app draws the caption, step bars and result label itself.
- The drawn demos are still there and show if a video cannot load.
- Six checks have a demo for the first time (video only): too weak to sit or stand, deep or laboured breathing, stiff neck when bending forward, rash that does not fade, bleeding, swelling of the face or neck.
- Rapid test cassettes: the control line is at C and the test line is at T. They were swapped.
- Blood pressure: the rest clock counts down from 15:00, matching the caption. It was 5:00.
- Lassa PCR: the first step shows protective equipment.
- Offline: the app saves first, then the videos save one at a time in their own cache (`acticheck-videos-1`) while the app is open. App updates do not download them again. Phones with data saver on skip this and play videos over the internet.

If a video changes, raise the cache number in videos.js.
