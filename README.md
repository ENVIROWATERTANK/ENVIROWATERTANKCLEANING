# Enviro Water Tank Cleaning Services Karachi

Next.js 14 (App Router), TypeScript, Tailwind CSS, Lucide icons.

## Setup
```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL to your real domain
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Upload to GitHub
```bash
git init && git add . && git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USER/enviro-website.git
git push -u origin main
```

## Deploy (Vercel)
Import the repo at vercel.com/new, add the variables from `.env.example`, deploy. Netlify works the same (build: `npm run build`, with the Next.js runtime).

## Edit content
Business details, services, areas and FAQs live in `src/lib/site.ts`.
The contact form validates input, then opens WhatsApp with the details filled in. No data is stored or sent to a server.
