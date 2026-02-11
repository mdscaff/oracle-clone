# Municipal Permitting & Licensing Platform — PRD

A beautifully designed Product Requirements Document based on Oracle's Permitting and Licensing 26A capabilities, built as a Next.js web application.

## Deploy to Vercel (One Command)

```bash
# Extract, install, and deploy
tar -xzf prd-app.tar.gz && cd prd-app && npm install && npx vercel --yes --prod
```

Or step by step:

```bash
# 1. Extract
tar -xzf prd-app.tar.gz
cd prd-app

# 2. Install dependencies
npm install

# 3. Deploy to Vercel
npx vercel --yes --prod
```

You'll be prompted to log in to Vercel on first run. After that, the app will be live at your Vercel URL.

## Alternative: Deploy via Vercel Dashboard

1. Push this project to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo — Vercel auto-detects Next.js
4. Click **Deploy**

## Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Tech Stack

- Next.js 16 + React 19
- TypeScript
- Tailwind CSS v4
- Google Fonts (DM Serif Display + Instrument Sans + JetBrains Mono)
