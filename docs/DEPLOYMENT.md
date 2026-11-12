# Deployment

This project uses Astro server output with the Node adapter because quote delivery requires server-side validation and secret configuration.

1. Install dependencies with `npm install`.
2. Copy `.env.example` to the host's secure environment configuration.
3. Add and verify a sending domain or subdomain in Resend. A transactional subdomain such as `send.robertsmeatsandcatering.com` keeps website-email reputation separate from other mail.
4. Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `CONTACT_TO_EMAIL` in the host's secret environment configuration. Never expose the API key in browser code or commit it to the repository.
5. Optionally set `QUOTE_WEBHOOK_URL` and `QUOTE_WEBHOOK_TOKEN` as fallback delivery when Resend is unavailable or intentionally not configured.
6. Set `ALLOWED_ORIGINS` to the exact production origins.
7. Run `npm test` and deploy the standalone Node output from `dist/server` using the host's Astro Node instructions.

The contact and quote endpoints validate their required fields, sanitize control/angle characters, check origin, use a honeypot and minimum completion time, and apply an in-memory per-address rate limit. Resend receives only the submitted inquiry fields and sends them to the configured business inbox with the visitor's email as `reply_to`. For multi-instance production hosting, replace the in-memory limiter with a shared store. Confirm the business privacy policy, retention practices and recipient list before launch.
