# Living Technical Architecture
## Architecture decision record ADR-001
**Decision:** One Next.js App Router application with TypeScript and Tailwind CSS, using locale routes `/en` and `/fr`.
**Reason:** A public school marketing website does not require separate frontend and backend services at this stage.
**Trade-off:** Avoid overengineering; separate data and UI boundaries for future CMS integration.

## Planned integrations (not yet installed)
Sanity CMS, Resend email, Cloudflare Turnstile, Vercel hosting, Playwright, Vitest, monitoring.

## Boundaries
- `src/app`: routes, layouts and server endpoints
- `src/components`: reusable presentation
- `src/features`: domain functionality
- `src/data`: synthetic fixtures only
- `src/sanity`: future CMS schemas/queries
- `docs`: decisions, backlog, content status

## Security principles
No actual student/guardian submissions in demo; no document upload; no payments; no credentials in Git; no public official claims; protect private previews.

## Version policy
Dependencies use `latest` placeholders for first connected install. Once installed, commit the generated lockfile and pin reviewed versions. Verify compatibility with official package documentation at setup time.

## Open decisions
CMS hosting, form delivery and retention policy, approved domain, GitHub organisation, authorised school administrator.
