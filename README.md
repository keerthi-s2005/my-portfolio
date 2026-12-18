# Keerthiga Sri S — Developer Portfolio

Personal developer portfolio for **Keerthiga Sri S**, Full-Stack Developer, Python Developer, and MCA student at Periyar University.

- **Production URL:** https://keerthigasri.vercel.app
- **Email:** keerthigasris2805@gmail.com
- **Repository:** https://github.com/keerthi-s2005/my-portfolio
- **Tech Stack:** React 19, Vite 8, React Icons, CSS Custom Properties, Vercel Serverless Functions (Resend)

## Featured Projects

1. **AI-Driven Dynamic Pricing System** — https://github.com/keerthi-s2005/AI-Dynamic-Pricing-System
2. **HealthWise AI** — https://github.com/keerthi-s2005/HealthWise-AI
3. **Expense Tracker** — https://github.com/keerthi-s2005/Expense-tracker

## Local Development

```bash
npm ci
npm run dev
```

To test the `/api/contact` serverless function locally alongside the frontend, configure `.env.local` (see `.env.example`) and run `vercel dev`.

## Environment Variables (Server-Side Only)

Configure these in Vercel Project Settings (and locally in `.env.local`, never prefixed with `VITE_` and never committed to Git):

- `RESEND_API_KEY` — Resend API key used by `/api/contact`
- `CONTACT_RECEIVER_EMAIL` — `keerthigasris2805@gmail.com`
- `CONTACT_FROM_EMAIL` — Authorized Resend sender address (e.g. `Keerthiga Sri S Portfolio <onboarding@resend.dev>`)

## Quality Checks & Build

```bash
npm run lint
npm run test
npm run build
npm run preview
```
