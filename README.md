# FitHome – Final Project (Phases 1–4)
Open index.html in Chrome for the offline demo. All payments, appointments and orders are simulated. No real addresses or payment details are stored in the database.

## Activate the real database
1. Open https://console.firebase.google.com/ and create a project.
2. Project settings > General > Your apps > Web (</>) > Register app. Copy the firebaseConfig object.
3. Web configuration for fithome-49f49 is already inserted. Do not use a service account key.
4. Authentication > Sign-in method > Anonymous > Enable and Save.
5. Firestore Database > Create database (production mode). In Rules, paste the contents of firestore.rules and Publish. The rules restrict access to the signed-in anonymous user's own document.
6. Host index.html via Netlify Drop (https://app.netlify.com/drop) or Firebase Hosting. For Firebase CLI, run `firebase login`, `firebase use --add`, then `firebase deploy --only hosting,firestore:rules` from this folder. Choose your own project. If using Netlify, upload the folder containing index.html; publish rules separately in Firebase console.
7. Open the live HTTPS URL, complete a sample workout, booking and order, then visit Progress. Database status should say Firestore connected — saved. In Firestore console inspect users/{uid}/data/fithome. Reload on the same browser and check history. Anonymous accounts are browser-specific; clearing site data can lose access. Capture screenshots of the live URL, successful cloud status and Firestore document for your report.

## Implementation and limitations
Original teal/pale teal/peach CSS retained. Date choices now generated relative to current date. Adaptive help after 20 seconds of inactivity or two errors; contrast after three combined friction events unless manually disabled. This is a rule-based proxy for difficulty, not a validated cognitive-load measurement. Firestore read on connection, queued writes on changes; local cache fallback, explicit connection status. Single-user demo, bounded histories, no multi-device conflict resolution, no real billing or shipping.

## Verification
JavaScript syntax check passed. Chromium isolated set_content test with temporary in-memory storage and 1-second dwell threshold passed for workout, booking errors/quick pick/payment, order validation/sample address, history, contrast, log clear, dwell and restore; no uncaught JS errors. Actual file/URL navigation blocked by test environment policy. Real browser local storage persistence, full button coverage, production Firebase authentication/read/write and deployment not verified. Test on hosted site before submission.

## Phase 4 — Task 1: usability refinements (18 December 2026)
This revision keeps the original Firebase web configuration, Firestore rules,
data path, local-history key, color palette and three simulated task flows.
The following changes are implemented:
1. Arabic/English switch on every screen; Arabic right-to-left presentation and
   local language preference. Canonical filter values, dates, product names and
   stored record structures remain unchanged. Verify Arabic wrapping and labels
   on the deployed site before submission.
2. Workout result counts, a Clear filters action, and adaptive views that retain
   selected filters and state how many matching programs are shown.
3. Checkout identifies the simulation before any address entry, puts the sample
   address action first, labels fictional address and simulated payment, and
   keeps validation. No real order or payment is performed.
A metadata description was also added based on the earlier Lighthouse report.

### Update the existing deployment
Unzip this archive. Keep index.html and firestore.rules. Deploy the updated
index.html to the same Netlify project (do not create a different Firebase
project). The existing rules file is unchanged; no database migration is needed.
Verify the live URL and Sync database; take comparative screenshots from
the deployed revised interface. For a purely local preview, open index.html;
cloud connection may fail from a file URL, so verify Firestore on HTTPS.

### Verification scope
JavaScript syntax and 26 source-level checks passed using a Node.js VM with
minimal view mocks; the checks cover core flows, filters, adaptive state,
language logic and record structure. The runtime browser could not load the
local preview, so actual screen rendering, accessibility, live Firestore and
the Before/After screenshot comparisons have not been independently verified.
No live production records were written during this task. Do not report a
post-change SUS or Lighthouse score until a new actual test is conducted.

## Phase 4 — Task 2: Post-launch monitoring (18 December 2026)

This archive extends the deployed Task 1 revision, including the bilingual UI,
workout filter result feedback and demo checkout notice. It also corrects the
singular text "1 program matches your filters".

### Deploy to the existing Netlify project
Upload all files at the archive root to the existing FitHome site using Drop
new files. Keep index.html, dashboard.html, and metrics.js together.
The existing Firebase web configuration and firestore.rules are unchanged.
Do NOT make Firestore publicly readable or relax its rules. There is no new
database schema or rule deployment required.

### Open and demonstrate the dashboard
1. Open https://gilded-torte-799cf1.netlify.app/ in your usual test browser.
2. Click Get Started > Progress. Scroll to UX test monitoring and select
   Enable test tracking (optional, off by default).
3. Open monitoring dashboard; it opens another tab. Sample data shows
   explicitly fictional aggregate metrics. Select Live test data to subscribe
   to your current anonymous test record. Keep both tabs open in the same
   browser/profile and same production origin.
4. Return to FitHome. Complete a sample workout, confirm a nutrition booking,
   and place a demo order. To demonstrate drop-off, enter Workouts or Cart and
   leave via navigation/back to another service before completion. Do not
   close the browser tab to simulate a tracked exit.
5. To demonstrate errors, submit appointment without a date twice. To
   demonstrate hesitation/adaptation, allow a watched screen to stay idle for
   normally 20 seconds. Existing contrast and adaptive flows are unchanged.
6. In Progress > UX test monitoring > Give test feedback, select one sentiment
   and optionally submit all 10 SUS questions (honest 1–5 answers only).
   No names, free-text or payment information are requested for analytics.
7. Return to the dashboard. It should say Firestore live — own test record.
   Capture the full Sample Data and Live Test Data dashboards. For the bonus,
   demonstrate that metrics change in the live tab after an app task and
   capture the corresponding Firestore Console document if available.
   A Local preview or Firestore cache badge is NOT proof of live data.

### Definitions and privacy
All live analytics are scoped to the current anonymous user document
users/{uid}/data/fithome, with the existing owner-only Firestore rules.
The dashboard reads with onSnapshot and does not query all users or write.
New task events are added to the existing bounded log array; no new fields
at the document root. The dashboard calculates latest 50 retained events.
Start, visit, completion and explicit in-app exit logging is opt-in. Older
friction logs may coexist with new task analytics. Stopping tracking does not
erase existing records. The existing friction log clear action clears friction
events only. Closed tabs/reloads are not classified as drop-offs; starts with
no recorded ending remain unresolved until they leave the rolling window.
Task completion denominator = completed + explicitly exited tracked attempts;
mean duration uses completed attempts only. Sentiment is self-reported choice,
not NLP. SUS uses the latest up to 10 voluntary scores in the retained window.
Missing responses/denominators are displayed as unavailable, never mock values.
Saved histories are a separate record count, not a proxy for attempts.
Database-wide analytics would require a separate authorized, privacy-reviewed
admin aggregation architecture; this demo is intentionally not such a system.

### Validation scope
JavaScript syntax checks and 48 source-level checks (including Task 1
regressions, telemetry, metric calculations and dashboard rendering logic) were
run using Node.js with view mocks. This is not a full browser, Firestore or
accessibility test. Do not claim live connection until the deployed dashboard
shows the server-backed status and actually updates after a task. No external
Firebase writes were performed by these checks.
