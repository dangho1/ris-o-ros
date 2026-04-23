# Ris & Ros-lada

Single-page feedback site for your badminton club, built with SvelteKit form actions.

## What it does

- Collects feedback with required message and optional name
- Sends submissions via Resend to `FEEDBACK_TO_EMAIL`
- Uses a server-side action (`src/routes/+page.server.ts`) so API keys stay private
- Includes a honeypot field to reduce simple bot spam

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create env file:

```bash
cp .env.example .env
```

3. Set `RESEND_API_KEY` in `.env`

4. Start local dev server:

```bash
npm run dev
```

## Deploy

This project is configured with `@sveltejs/adapter-netlify`.

- Set environment variables in your hosting provider:
  - `RESEND_API_KEY`
  - `FEEDBACK_TO_EMAIL` (optional, defaults to `dangho98@gmail.com`)
  - `FEEDBACK_FROM_EMAIL` (optional, defaults to `onboarding@resend.dev`)

## Notes for later Google Sheets integration

When you want to log feedback to Sheets, add it in `src/routes/+page.server.ts` right after the validation and before/after the email call. The frontend form does not need to change.
