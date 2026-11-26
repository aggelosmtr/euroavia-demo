# Running the site on Vercel

## Short answer
You probably don't need to change anything. The build setup only uses Cloudflare as a fallback. When the build runs on Vercel, the build tool recognises Vercel and builds for it. The setting can also be forced with one environment variable on Vercel: `NITRO_PRESET=vercel`. Publishing on Lovable stays as it is.

## What I'll do
1. Run a test build in Vercel mode here and confirm it produces Vercel's expected output (`.vercel/output`).
2. If the test passes, add a short "Deploy on Vercel" section to the README with these steps:
   - Push the code to GitHub (or download it).
   - On Vercel: New Project, then import the repo. Framework: "Other". Build command: `npm run build`.
   - Optional: under Environment Variables, add `NITRO_PRESET` = `vercel`.
3. If the test fails, make a small change to `vite.config.ts` so it picks Vercel when that variable is set, without affecting Lovable publishing.

No changes to the design or the page content.
