# Security Policy

## Scope
Freelance Proposal Kit is a static, browser-side drafting tool. It has no backend, account system, database, or form-submission endpoint. Proposal text is processed locally by the page and is not intentionally transmitted by the application.

## Safeguards
- No application secrets, API keys, or credentials are required.
- The application does not load third-party JavaScript libraries, analytics, or external runtime dependencies.
- Proposal text is placed in text fields rather than interpreted as HTML.
- Vercel response headers provide MIME-sniffing protection, clickjacking protection, a restrictive permissions policy, referrer policy, and a Content Security Policy.

## Reporting
Report suspected security issues privately to the repository owner. Include the affected page or file, reproduction steps, and potential impact. Do not include confidential client information.

These safeguards reduce risk; they do not guarantee protection against compromised accounts, malicious browser extensions, device compromise, or hosting-provider incidents. Protect the hosting account with strong authentication and review deployments.
