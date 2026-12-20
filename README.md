# Fitbitly Security Hardening

A real web app I built and use daily: a household meal, check-in and workout planner, a small PHP API and SQLite on shared hosting, used as a hands-on security project. Version 1 worked but was written for function, not defence. This repo documents taking it from an unhardened baseline to a reasonably secure multi-household deployment, one change at a time, with evidence, and then keeping it that way while the product grew (v20.0 at the time of writing).

Live instance: invitation only. The code is public; the people, targets and data are not.

## Contents

- [What's here](#whats-here)
- [The app](#the-app)
- [Architecture](#architecture)
- [Threat model](#threat-model)
- [Fixes, in order](#fixes-in-order)
- [Results](#results)
- [How it is tested](#how-it-is-tested)
- [Run it for your own household](#run-it-for-your-own-household)
- [Status](#status)

## What's here

- `index.html`, `app.js`, `app.css`, `sw.js`, `api.php`, `db.php`, `mail.php`, `.htaccess`, `manifest.json`, `fonts/`, `splash/`, icons: the application
- `setup.php`: first-run page. Creates `config.php`, the SQLite database and the first account (or upgrades a v15 install), then deletes itself
- `backup.php`: nightly backup, command line only (cron). Consistent SQLite copy, integrity check, gzip, rotation
- `.well-known/security.txt`: RFC 9116 contact for vulnerability reports
- `config.example.php`: structure of the server config for a manual install. The real `config.php` holds the password hash and the data path and is never committed
- `data/.htaccess`: blocks web access to the data folder. The data files themselves are git-ignored
- `reports/`: OWASP ZAP and securityheaders.com results, before and after each phase. Embedded response bodies have been removed from the HTML reports because they contained application source (see fix 9)
- `SETUP.md`: how to deploy on cPanel shared hosting
- `.cpanel.yml`: cPanel Git deploy task. Copies the app files only, never `config.php` or `data/`
- One commit per fix, so the diff is the explanation

## The app

- **Front end**: HTML, vanilla JS, self-hosted fonts, installable PWA with a service worker (page network-first, versioned assets cache-first, API never cached), offline shell, iOS splash screens, light and dark theme, launch animation, pull to refresh that also picks up new deploys.
- **Back end**: `api.php` over SQLite (`db.php`). Accounts (e-mail + bcrypt), households, one JSON document per person with revision-checked merges so two phones never overwrite each other, session tokens, one-time e-mail tokens for verify, reset, invite and join.
- **Auth**: sign in by e-mail and password once; a 256-bit session token does the rest (30 idle days, 180 total, listed and revocable per device). Lockout is per IP and per account; a wrong re-entered password on the account page has its own counter and never locks the app.
- **Households**: the first account owns a household and invites family by e-mail (up to 8). The owner sees and edits everyone's logs and profiles; members only their own. Every data request is checked against the caller's household. Members can be moved out to a household of their own with all their data, or invited to join one; nothing is deleted silently and Delete asks for the owner's password.
- **Sign-up**: invitation only. Admins listed in `ADMIN_EMAILS` (server config) create one-use links, optionally e-mailed by the app; each creates a separate household the admin cannot read. Links are stored only as hashes, so a lost link is never shown again: Send again rotates the hash on the same invite and the old link stops working. Revoked invites are removed and unused expired ones purge themselves after 30 days. Landing page, browser-only demo, privacy page.
- **Onboarding**: one question per screen in four parts (about you, training, your body, food): goal and the reason behind it, experience, training type, the weekdays you can train, home equipment as an icon grid, body stats and units, goal weight with a steady-pace estimate, activity, pace, food types (multi-select), veg and fasting days, foods to avoid, cuisines. Calorie and protein targets by Mifflin-St Jeor with hard floors (never below the resting rate or 1,200/1,500 kcal), a soft 20 percent cap with a warning up to 30 percent, and a weekly loss-trend check. Everything stays editable in Profiles. Adults only.
- **Logging**: three meals a day and a food library of about 740 Indian (including Telugu home dishes), Canadian and eating-out items tagged by cuisine, one row per dish, on one portion standard (grams, ml, pieces, spoons or servings; no bowls), with favourites, thalis and combos that log "as parts", same-as-last-day, move and copy, quick add, and typed logging ("3 eggs, 2 rotis, dal 1 katori") parsed on the device against the person's own list. Nothing leaves the server.
- **Workouts**: the week is built from the profile and the weekdays the person picks (gym, home with dumbbells, a kettlebell, bands or bodyweight, walking, yoga, sport), or from their own routine picked exercise by exercise, with sets and reps from the goal, form videos, a Today session with a rest timer and a per-exercise log. Rest days lower that day's calorie target automatically, never below the floor.
- **Built-in coach**: suggestions such as the next weight and reps for a lift come from fixed rules over the person's own log and run on the device. There is no third-party AI service; nothing about a person's food, weight or training is sent anywhere to produce them.
- **Account**: profile photo cropped on the device and stored in the database, served only to household members; name and e-mail changes (new address confirmed by link); password change that signs out other devices; signed-in devices; activity log in plain language.
- **Admin**: a security view built from the audit log (failed sign-ins, lockouts, bad tokens and invite links by IP), the newest backup, and a households overview that shows account facts only, never anyone's data.
- **E-mail**: branded transactional mail through the Brevo API from the app's own authenticated domain (SPF, DKIM, DMARC); links carry tokens in the fragment, never in query strings or logs. A refused send is written to the audit log with the provider's status code.
- **Identity**: the code knows no one. Names, targets and notes live in the database and are returned only to a signed-in member of the same household.
- **Hosting**: LiteSpeed on cPanel shared hosting, HTTPS via AutoSSL, deployed from this repo with cPanel Git Version Control, data and backups above the web root. Deploys are pull-based: a cron job on the server checks this repo every five minutes and runs the cPanel deploy only when `main` has a new commit (fast-forward only), so no deploy key or API token exists anywhere. cPanel API tokens cannot be scoped, so a push-based deploy would have put full control of the hosting account into CI secrets.

## Architecture

```
 Phone / Mac (PWA)                         Shared host (cPanel, PHP 8.5, LiteSpeed)
 +-----------------------------+           +-------------------------------------------+
 | index.html  app.js  app.css |  HTTPS    | .htaccess  CSP, HSTS, no-store on HTML    |
 | sw.js  (shell cache only)   |---------->| api.php    one entry point, action allow- |
 | localStorage: session token |  JSON     |            list, body validation, audit   |
 |   + the person's document   |<----------| db.php     SQLite (PDO), schema, tokens   |
 +-----------------------------+           | mail.php   Brevo API (key in config.php)  |
                                           +-------------------+-----------------------+
                                                               |
                                   /home/<account>/meal-data   |   (mode 0700, above the web root)
                                   +---------------------------v-----------------------+
                                   | app.db  households, users, docs, sessions, tokens |
                                   |         attempts, signup_codes                    |
                                   | audit.log  one JSON line per request              |
                                   | backups/app-YYYY-MM-DD-HHMM.db.gz  (30 kept)      |
                                   +---------------------------------------------------+
```

Every request: TLS → `.htaccess` headers → `api.php` resolves the action from an allow-list → rate limit and lockout check → session token (SHA-256 looked up, never stored raw) → household check → validated body → SQLite → one audit line. Passwords exist only in `login`, `signup`, `reset` and the re-entry checks; everything else is a token.

## Threat model

| Asset | Who might want it | How they would try | What stops them |
|---|---|---|---|
| A household's logs, weights, photos | Another household; a stranger with the URL | Guessing passwords; replaying a token; asking for another household's id | bcrypt, per-IP and per-account lockout, password deny list; tokens hashed at rest, expiring, revocable; every data action scoped to the caller's household; photos served to household members only |
| The server's data files | Anyone who can reach a URL | Guessing paths like `/data/app.db` | Data, log and backups above the web root (0700); `.htaccess` deny as a second layer; `config.php` and `backup.php` blocked from the web |
| Secrets (Brevo key, admin list) | Anyone cloning the repo | Reading the source | They live only in `config.php`, which is never committed; the public code carries no names, keys or hosts |
| The people's identities | Anyone cloning the repo or scanning the site | Reading the client, reading scan reports | Names, targets and notes come from the server after sign-in; evidence files scrubbed (fix 9) |
| The admin role | A member who wants other households' data | Using the admin endpoints | Admin sees account facts and the audit log, never documents; the admin flag lives in server config, not the database |
| A device | Thief or borrower | Opening the installed app | Session token only, no password on the device; sign out other devices; sessions listed in the app |
| The e-mail channel | Phishers | Faking the app's mail | Authenticated sending domain (SPF, DKIM, DMARC); links with one-time tokens in the fragment |
| Integrity of stored data | A compromised or buggy client | Writing malformed or oversized documents | Strict allow-listed schema with depth, size, type and range limits; revision checks; `422` with a reason, logged as `rejected` |
| Availability | Anyone | Flooding the API | Body limits, lockouts, cheap SQLite reads; nightly verified backups for recovery |

Out of scope and acknowledged: the hosting provider itself (shared hosting staff can read the disk), browser extensions on the person's own device, and the pre-v13 commit history that still contains first names and targets (fix 9).

## Fixes, in order

| # | Fix | OWASP 2021 | Status |
|---|-----|-----------|--------|
| 1 | Password stored as bcrypt hash | A02 Cryptographic Failures | done |
| 2 | Rate limiting and lockout on the API | A07 Identification and Authentication Failures | done |
| 3 | Security headers: HSTS, CSP, nosniff, frame deny, referrer policy, permissions policy | A05 Security Misconfiguration | done |
| 3b | Strict CSP: inline script and styles moved to files, `unsafe-inline` removed, fonts self-hosted, COOP/CORP added | A05 Security Misconfiguration | done |
| 3c | Forced HTTPS redirect so HSTS has a secure first visit | A02 Cryptographic Failures | done |
| 4 | Audit log of every read and write | A09 Security Logging and Monitoring Failures | done |
| 4b | Activity screen in the app: the audit log readable after sign-in, file still blocked from the web | A09 Security Logging and Monitoring Failures | done |
| 5 | Strict validation of the request body | A03 Injection | done |
| 6 | Data, backups and logs moved outside the web root | A05 Security Misconfiguration | done |
| 6b | Nightly verified SQLite backups with rotation (cron, CLI-only script) | A05 Security Misconfiguration | done |
| 7 | Per-account credentials and per-account lockout | A01 Broken Access Control | done |
| 7b | Password deny list and no e-mail name in passwords; owner re-enters password to delete a member | A07 Identification and Authentication Failures | done |
| 7c | Members move between households with their data (no silent deletion); join needs the invitee's acceptance | A01 Broken Access Control | done |
| 8 | Service worker never caches the API; `worker-src 'self'` in CSP | A05 Security Misconfiguration | done |
| 9 | Personal data removed from the public code and reports; served from server config after sign-in | A01 Broken Access Control, A04 Insecure Design | done |
| 10 | Session tokens: the password is sent once at sign-in and never stored on the device; sessions expire, are listed in the app and can be revoked per device | A07 Identification and Authentication Failures, A02 Cryptographic Failures | done |
| 11 | security.txt (RFC 9116) with private vulnerability reporting | A05 Security Misconfiguration | done |
| 12 | Typed food logging parsed on the device; new document fields allow-listed and validated server-side | A03 Injection, A08 Software and Data Integrity | done |
| 13 | Wrong re-entered password answers 403 with its own counter, so a typo on the account page cannot end the session or lock the app | A07 Identification and Authentication Failures | done |
| 14 | Service worker serves the page network-first; cached pages no longer outlive a deploy (icons, splash and CSP changes land on the next open) | A08 Software and Data Integrity | done |
| 15 | Sign-up links never stored or shown twice: hash only, rotation instead of reissue, revoked and expired links removed | A07 Identification and Authentication Failures, A04 Insecure Design | done |
| 16 | Domain move: old host answers only with a 301 to the new one and a self-clearing service worker, so installed copies cannot keep serving a stale app; mail sender re-authenticated for the new domain | A05 Security Misconfiguration | done |

## Results

| Check | Before | After fix 3 | After fix 3b |
|-------|--------|-------------|--------------|
| securityheaders.com grade | **F** (6 headers missing) | **A** | **A+** |
| OWASP ZAP alerts (high / medium / low / info) | **0 / 3 / 2 / 3** | **0 / 3 / 0 / 3** | **0 / 0 / 0 / 3** |

Evidence: `reports/headers-before.png`, `reports/headers-after-fix3.png`, `reports/headers-after-fix3b.png`, `reports/zap-before.html`, `reports/zap-after-fix3.html`, `reports/zap-after-fix3b.html`.

### Baseline (09 Nov 2026)

**securityheaders.com: F.** Missing: Strict-Transport-Security, Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.

**OWASP ZAP 2.17.0, automated scan, Dev Standard policy.**

| Risk | Alert | Addressed in |
|------|-------|--------------|
| Medium | Content Security Policy (CSP) header not set | Fix 3 |
| Medium | Missing anti-clickjacking header (X-Frame-Options) | Fix 3 |
| Medium | Strict-Transport-Security header not set | Fix 3 |
| Low | X-Content-Type-Options header missing | Fix 3 |
| Low | Sub Resource Integrity attribute missing (Google Fonts) | Fix 3b |
| Info | Information disclosure: suspicious comments in JS | Fix 5 |
| Info | Modern web application (JS-driven) | n/a |
| Info | Re-examine cache-control directives | Fix 3 |

**What the scanners cannot see.** Neither tool reports the plain-text password in `config.php`, the absence of rate limiting on `api.php`, the lack of an audit log, the unvalidated JSON body, or the personal information hard-coded in the client. These come from the threat model, not from scanning. Fixes 1, 2, 4, 5 and 9 address them.

### After fix 3

All six headers sent. Grade F to A. ZAP's three "header not set" Mediums and the nosniff Low cleared. Three new Mediums appeared: the CSP existed but allowed `unsafe-inline` for scripts and styles, and the Google Fonts stylesheet had no integrity hash. Having a header is not the same as having a strict one.

### After fix 3b

Inline `<script>` moved to `app.js`, `<style>` to `app.css`, 36 inline `style=""` attributes converted to CSS rules, Google Fonts replaced by self-hosted woff2 files. CSP is now `script-src 'self'; style-src 'self'; font-src 'self'` with no `unsafe-inline`, plus `object-src 'none'`, COOP and CORP. Grade A+. ZAP: zero High, Medium or Low. Three Informational notes remain (suspicious comments in JS, "modern web application", cache-control review), none a vulnerability.

### Fix 4: audit log

Every API request appends one JSON line to the audit log: timestamp, IP, action, account, outcome (`ok`, `bad_password`, `no_key`, `locked`, `bad_body`, `too_large`, `rejected`, `unknown_action`), revision and payload size for writes, truncated user agent. Passwords and data content are never written. The log currently lives beside the data it protects, inside the web-blocked `data/` folder; fix 6 moves both outside the web root.

### Fix 4b: making the log readable

A log nobody reads is not monitoring. `api.php` gained an `audit` action, allowed only with a valid password, that returns the last 300 lines. The app's Settings has an Activity screen that shows them in plain language: time, what happened (opened the app, saved changes, wrong password, locked out), which account, which device type and IP, with 24-hour counts of saves, wrong passwords, lockouts and distinct IPs, filters, and a CSV download. The file itself stays blocked by `.htaccess`; the only path to it is the authenticated API, and reading it is itself logged.

This paid off immediately: after a password change, the log showed each device retrying its stored old password every 20 seconds and tripping the IP lockout on its own. The client was fixed to forget a rejected password after one failure and to pause while locked out.

### Fix 2 observation

Testing the per-IP lockout (`reports/attempts-after-fix2.json`): my own browser was locked out after 5 failures as designed, but six probes from one tester spread across four IP addresses counted once each and never triggered the limit. Per-IP limiting is bypassed by distributed attempts. Fix 7 adds per-account lockout so the limit follows the credential, not the address.

### Fix 5: input validation on the API

**Problem.** `api.php` accepted any JSON body up to 2 MB and wrote it to disk unchanged. A valid password holder, or a stolen key, could store arbitrary content, oversized documents, or malformed records that would break the client for the other person.

**Fix.** Every `put` passes two checks before anything is written:
- `validateDoc()` walks the whole document: max depth 7, max 5,000 entries per object, strings capped at 400 UTF-8 characters, numbers must be finite and under 10 million, no other types.
- `validateShape()` enforces the schema: only known top-level fields; day keys must be `YYYY-MM-DD` plus the veg and egg flags; item ids `^[a-z0-9_]{1,40}$`; quantities 0 to 50; weights 20 to 300 kg with a valid date; custom food macros 0 to 5,000; migration flags `^m\d{1,2}$`.
- Account and action are matched against an allow-list; anything else is a 400 or 404 before any file path is built. Body limit lowered to 1 MB.

Rejections return `422` with the reason and are logged as `rejected`. The client shows "Not saved: server rejected the data" instead of silently dropping the write.

**Lesson.** The first deploy of fix 5 rejected real writes: a client-side migration flag was not on the allow-list. Strict validation needs a test run against live data before it is trusted.

### Fix 6: data outside the web root

**Problem.** `data/` sat inside the site folder, protected only by `data/.htaccess`. One mis-deploy, a server switch that ignores `.htaccess`, or a hosting change and every JSON file is one URL away.

**Fix.** `DATA_DIR` in `config.php` now points above the web root (`/home/USER/meal-data`), created with mode 0700 on first request. No URL can reach it whatever the server config. `api.php` moves the existing JSON and log files from the old folder on the first request after the change, so nothing is lost and no manual step is needed. `data/.htaccess` stays as a second layer in case someone keeps the old path.

**Also in this release.** Future dates are read-only (the plan is shown, nothing can be logged, check-in and weigh-in are closed), so a stray tap can never create a record for a day that has not happened. Weigh-in dates are capped at today on both client and server validation paths.

### Fix 7: per-account credentials and per-account lockout (v15, superseded by accounts in v16)

**Problem.** One shared password meant one credential to leak, no way to revoke one person without resetting both, and the per-IP lockout could be bypassed by rotating IPs.

**Fix.**
- `config.php` can hold `APP_USERS`, a bcrypt hash per account (`p1`, `p2`), or a single `APP_PASSWORD_HASH` shared by both. The server reports which mode is active and the client adapts.
- Sign-in sends `X-App-User` and `X-App-Key` to `a=login`. In per-account mode the hash looked up is the one for that account. A wrong pair never reveals which part was wrong. Every later request carries the session token from fix 10 instead.
- Lockout is two-layered: 5 failures per IP **and** 20 failures per account across all IPs, both for 15 minutes.
- Each stored record carries `by`, the account that wrote it, which the audit log also records.
- `gen.php` creates the hashes in one call and is deleted after use, as with fix 1.

### Fix 10: session tokens instead of a stored password

**Problem.** Until v15.7 the phone kept the password in local storage and sent it with every request. Anyone with the device, a backup of it, or a browser extension could read the password itself, and there was no way to sign one device out from another.

**Fix.**
- `POST api.php?a=login` verifies the password once and returns a 256-bit random token. The client stores only the token; the password field is cleared and never written anywhere.
- Every other action requires `X-App-Token`. The server keeps only the SHA-256 of each token in `sessions.json` (mode 0600, outside the web root) with user, creation time, last use, IP and user agent.
- Sessions expire after 30 idle days or 180 days total. A bad token counts toward the IP lockout like a bad password.
- `a=sessions` lists every active session; `a=revoke` ends one by id; `a=logout` ends the current one. The app shows them under Settings, Signed-in devices, and Sign out also revokes the token server-side before wiping the device.
- Devices that still held a password from an older build trade it for a token once, on first load, and delete it.

### Fix 8: service worker

The app shell (HTML, JS, CSS, fonts, icons, splash images) is cached for offline use. `api.php` is excluded from the cache so authentication and data are always live and never stored in the browser's cache storage. CSP gained `worker-src 'self'`.

### Fix 9: personal data out of the public code

**Problem.** The repo is public as a portfolio. Until v13 the client source contained both users' first names, body weights, calorie and protein targets and personal dietary notes. Anyone cloning the repo got them, and so did the ZAP reports, which embed the scanned response bodies.

**Fix.**
- The code refers only to `p1` and `p2`. Title, manifest, workout cues and sign-in screen are generic ("Fitbitly", "Person 1", "Person 2").
- Names, targets and notes live server-side (`profiles.json` in the data folder; `APP_PROFILES` in `config.php` is accepted as a starting point for older installs). `ping` returns them only after a correct password. Unauthenticated `ping` returns nothing personal. Since v15 they are edited in the app and validated by `api.php` (field allow-list, ranges, tags stripped).
- Old data files are renamed to the generic account ids on first request (`APP_LEGACY_FILES`), so no history is lost.
- Embedded response bodies and oversized evidence cells were stripped from the three ZAP HTML reports and replaced with a note. Alert tables and header evidence are unchanged.
- Caveat: earlier commits in this repo's history still contain the pre-v13 source. Rewriting history is the only way to remove that; for now the exposure is first names and nutrition targets, not credentials or data.

**OWASP:** A01 Broken Access Control (data exposed without authentication), A04 Insecure Design (secrets in client code).

### Lessons so far

- A scanner tells you what the server sends, not what the code does. Half the fixes came from reading the code with an attacker's questions.
- The first CSP was a false sense of security: present, graded A, and still allowing inline scripts. Strictness is the point, not presence.
- Removing the third-party font dependency fixed a security finding and made the app work offline. Fewer origins, fewer problems.
- Testing the lockout revealed its own bypass. Every control should be attacked after it is built.
- Strict validation broke a legitimate write on day one. Allow-lists need a test against real traffic.
- Evidence can leak too. The scan reports that proved the fixes also carried the source they scanned.
- A domain move broke e-mail silently for five days. The sender address followed the request host, and the mail provider refuses domains it has not verified, so resets and invites failed while the app kept answering "sent" (on purpose, so the reset form cannot reveal which accounts exist). A move needs a checklist that includes mail, and a failed send needs to reach the admin, not only the log.
- Provenance is part of the record. Two commits were pushed under a tool's default identity instead of mine. History was rewritten so every commit carries my name, and the leftover objects were reported to GitHub for removal. The author line is now checked before every push.

## How it is tested

Every change is run through the same harness before it is pushed, against a copy of the real records rather than seed data:

- **Three-state regression**: a fresh install, a broken half-migrated install, and a populated one upgraded from the previous major version. Each runs sign-in, logging, sync between two sessions, revision conflicts, deletes, profiles, invites and photos in headless Chrome under the live CSP (strict `script-src` and `style-src`), so an inline style that would be blocked in production fails the test.
- **Feature tests**: onboarding (every screen of the current flow, re-runs from Profiles, keep-current-targets), typed logging (phrase by phrase, including Telugu and Hindi words and chain slang), households (move out, join with data, delete needs the owner's password), workouts (all 504 profile combinations build a valid week).
- **Data-safety checks** for anything touching stored data: after the food-library merge, every logged day's calories and protein were recomputed before and after (32 days, zero differences); backups are restored and compared field for field while the app is writing.
- **Food-library audit** on every change to the food list: no duplicate ids or same-dish rows, every portion readable, macros that add up to the calories, no veg tag on a meat or egg dish, every folded row pointing at a visible one, and search finding a list of everyday dishes by Telugu, Hindi and English names.
- **API smoke** on every endpoint, static files and headers.

The first deploy of fix 5 rejected real writes because the test data lacked a flag that real data had. That is why the suite uses a copy of the real records.

## Run it for your own household

The app has no names, targets or household rules baked in. To host your own copy:

1. Fork or clone this repo and deploy the app files to any PHP 8+ host with HTTPS and `pdo_sqlite` (cPanel's Git Version Control works with the included `.cpanel.yml`; edit the deploy path).
2. Upload `setup.php` and open it once in a browser. It asks for your name, e-mail and password, creates `config.php`, the database and your account, and deletes itself. (On a v15 install it offers the upgrade instead.)
3. Open the app and sign in. Add family under Settings → People and invites; they get an e-mail link to set their own password. Everything else (targets, notes, veg days, theme) is editable in Settings.

`SETUP.md` has the longer version. Nothing personal ever goes into git: `config.php` and the data folder are ignored, and the data folder sits above the web root.

## Status

v20.0: accounts and households on SQLite, invitation-only sign-up with rotating links, branded e-mail from an authenticated domain, nightly verified backups, admin security view, redesigned app and onboarding with safety floors, typed logging, a food library of about 740 items on one portion standard, workout plans built from the profile and chosen training days, a built-in coach that keeps data on the device, a weekly check-in that suggests a 100 kcal step only when the numbers support it and never below a safe floor (the server enforces the same limits), pull to refresh. securityheaders.com F to A+. ZAP 8 alerts to 3 informational. Sixteen fixes documented above. Next on the security side: passkeys (WebAuthn), an off-server backup copy, and a GitHub Action that runs the API tests on every push.

## Author

Krish, based in Canada. Enterprise product designer, now building and securing my own systems end to end. Every fix here is documented, tested and mapped to OWASP so the work speaks for itself.
