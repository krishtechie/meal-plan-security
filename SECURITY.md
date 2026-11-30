# Security policy

This is a personal project, but reports are welcome. Please use GitHub's private vulnerability reporting on this repository (or the contact in `/.well-known/security.txt` on the live site) rather than a public issue. I aim to acknowledge within 7 days. Only the current `main` branch is supported.

## Controls in place

- Passwords: bcrypt, 10+ characters, deny list, must not contain the e-mail name; re-entered for e-mail change, password change, member delete and account delete.
- Sessions: 256-bit random tokens, SHA-256 at rest, 30 idle / 180 total days, listed and revocable per device, all other devices signed out on password change.
- Lockouts: 5 failures per IP and 20 per account for 15 minutes; a separate 5-try counter for re-entered passwords that never locks the app.
- Access control: every data action scoped to the caller's household; admins see account facts and the audit log only; the admin list lives in server config.
- Input: action allow-list, 1 MB body limit, schema validation with depth, size, type and range limits on every stored document and profile field.
- Transport and browser: HTTPS forced, HSTS, strict CSP (`script-src 'self'; style-src 'self'`, no inline), frame-ancestors none, nosniff, referrer and permissions policies, COOP/CORP.
- Data at rest: SQLite, audit log and backups above the web root (0700); nightly verified, rotated backups; `config.php` holds all secrets and is never committed.
- E-mail: Brevo API from an authenticated domain (SPF, DKIM, DMARC); one-time tokens in URL fragments.
- Monitoring: one audit line per request; activity log in the app for each household; security view for admins.

See the README for the full fix history and the threat model.
