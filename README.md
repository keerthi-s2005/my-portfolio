# Keerthiga Sri S — Developer Portfolio (Nova)

Personal developer portfolio for **Keerthiga Sri S**, Full-Stack Developer and MCA student at Periyar University, Salem.

- **Production URL:** https://keerthigasri.vercel.app
- **Email:** keerthigasris2805@gmail.com
- **Repository:** https://github.com/keerthi-s2005/my-portfolio
- **Tech Stack:** Static HTML5, CSS3, Vanilla JavaScript, Vercel Serverless Functions (Resend)

## Featured Projects

1. **AI-Driven Dynamic Pricing System**
2. **Guest Faculty Information & Academic Dossier Management System**
3. **HealthWise AI**
4. **Expense Tracker**

## Local Development

```bash
npm run dev
```

Starts the local Node.js development server at `http://127.0.0.1:4173/`, serving both the static frontend and the `POST /api/contact` serverless endpoint.

## Environment Variables (Server-Side Only)

Configure these in Vercel Project Settings (and optionally in `.env.local`, never committed to Git):

- `RESEND_API_KEY` — Resend API key used by `/api/contact`
- `CONTACT_RECEIVER_EMAIL` — `keerthigasris2805@gmail.com`
- `CONTACT_FROM_EMAIL` — Authorized Resend sender address

## Testing

```bash
npm test
```

Runs the mocked `/api/contact` unit test suite using Node's built-in test runner (`node --test tests/*.test.mjs`).

## Vercel Deployment Settings

- **Framework Preset:** Other (Static)
- **Build Command:** *(none)*
- **Output Directory:** `.` (root)
- **Serverless Function:** `/api/contact` (`api/contact.js`)
