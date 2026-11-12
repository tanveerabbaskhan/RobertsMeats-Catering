# Cloudflare Pages build settings (commit this file)
# Build command: npm run build
# Build output directory: dist
# Node.js version: 20

# No wrangler.toml needed for Pages — configure via the Cloudflare dashboard:
# Settings → Environment variables → Add for Production & Preview

# Required env vars (set in Cloudflare Pages dashboard):
# RESEND_API_KEY        — your Resend.com API key
# RESEND_FROM_EMAIL     — verified sender e.g. noreply@robertsmeatsandcatering.com
# CONTACT_TO_EMAIL      — recipient e.g. info@robertsmeatsandcatering.com
# ALLOWED_ORIGINS       — comma-separated: https://robertsmeatsandcatering.com,https://www.robertsmeatsandcatering.com
# QUOTE_WEBHOOK_URL     — (optional) fallback webhook if Resend is not configured
# QUOTE_WEBHOOK_TOKEN   — (optional) bearer token for the webhook
