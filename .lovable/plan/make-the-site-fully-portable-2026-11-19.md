# Make the site fully portable

## Current state
- **Photos and logos:** NOT inside the project as real image files. Each one is a small pointer file whose link points to Lovable's own file server. Run locally or on another host, every photo would disappear.
- **Code:** standard open-source React (TanStack Start + Tailwind). It already runs in VS Code with `npm install` and `npm run dev`.
- **Build settings:** use one helper package from Lovable that is published openly on npm. It installs and works anywhere, but it is still a Lovable package.
- **Small error-reporting helpers:** do nothing outside the Lovable editor, so they are harmless.
- **Database:** none. The site does not use Lovable's database.
- **Fonts:** load from Google Fonts, which works from anywhere.

## Changes
1. Download all 17 images (aircraft, team, events, logo, sponsor logos) into the project as real `.jpg`/`.png` files under `src/assets/img/`.
2. Point every image on the page to those local files, then delete the pointer files.
3. Replace the Lovable build helper with the standard, openly documented build setup (TanStack Start, React and Tailwind plugins), so no package with "lovable" in its name is required.
4. Remove the Lovable-only error-reporting helper from the error screen.
5. Check that the site still looks identical and that the build passes.

## Result
You can download the code (Project settings, then Git, then Download codebase, or via GitHub), open it in VS Code, and run `npm install` and `npm run dev`. All photos load from the project folder, and you can host it anywhere: Vercel, Netlify, Cloudflare or your own server.

## Technical details
- Images change from `import x from "...jpg.asset.json"` with `x.url` to `import x from "...jpg"` (a Vite asset URL).
- `vite.config.ts` gets an explicit `tanstackStart()`, `viteReact()`, `tailwindcss()` and `tsconfigPaths()` setup. The deploy target is set to a generic Node server, which can be switched to a specific host later.
- `@lovable.dev/vite-tanstack-config` is removed from the dependencies.
