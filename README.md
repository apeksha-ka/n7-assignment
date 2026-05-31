# N7 Banking Frontend Assignment

Responsive React implementation for the Codelinear SDE Full Stack assignment based on the N7 banking design direction.

## Features

- Responsive landing page for desktop, tablet, and mobile
- Sticky navigation with working section links
- Smooth interactions, hover states, and subtle animations
- Account creation modal
- Multi-account banking dashboard
- Account switcher for all created accounts
- INR balance display with Indian number formatting
- Transfer money flow with validation
- Credit and debit actions
- Per-account transaction history
- Local persistence using `localStorage`
- Production build and ESLint configured

## Tech Stack

- React
- Vite
- CSS
- ESLint

## Setup

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Scripts

```bash
npm run lint
npm run build
npm run preview
```

## Deployment

This project is ready to deploy on Vercel. Use the default Vite settings:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
