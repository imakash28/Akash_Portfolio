# Akash Maurya — Portfolio

Vite + React portfolio site with live GitHub/LeetCode/CodeChef stats and CMS-editable content (so you can update your resume, experience, and projects without touching code or redeploying).

## 1. Local setup

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. The Coding Profiles section's LeetCode/CodeChef cards need the serverless functions in `api/`, which plain `vite dev` doesn't run — install the Vercel CLI and use `vercel dev` instead if you want those working locally:

```bash
npm i -g vercel
vercel dev
```

Without that, those two cards will just show "temporarily unavailable" locally — GitHub's calendar still works either way since it's a client-side library.

## 2. Add your real photo and resume

- Your photo lives at `public/Akash_Maurya_Photo.jpg` (1024×1024), referenced via `image: '/Akash_Maurya_Photo.jpg'` in `src/data/profile.js` — replace the file (keep the same name) or update both to change it.
- Your resume PDF lives at `public/Akash_Maurya_Resume.pdf` (built in Overleaf/LaTeX; matches the path set in `src/data/profile.js`). Replace it with a new export using the same file name.

## 3. Content editing without redeploying (Sanity CMS)

Right now the site reads from the static files in `src/data/*.js`. To make it editable from a web UI instead:

1. Create a free account at [sanity.io](https://www.sanity.io) and run:
   ```bash
   npm create sanity@latest -- --project akash-portfolio-cms --dataset production --template clean --typescript false
   ```
2. Copy every file from this project's `studio-schemas/` folder into the new Sanity project's `schemaTypes/` (or `schemas/`) folder, and register them in its `sanity.config.js`:
   ```js
   import { schemaTypes } from './schemaTypes';
   export default defineConfig({ /* ... */ schema: { types: schemaTypes } });
   ```
3. Run `npx sanity dev` inside that Sanity project — it opens a studio UI at `localhost:3333` where you create one `Profile` document, and any number of `Experience`, `Project`, `SkillGroup`, `Education`, and `Certification` documents, uploading your resume PDF and photo directly as file/image fields.
4. Deploy the studio somewhere you can reach anytime: `npx sanity deploy` (gives you a free `yourname.sanity.studio` URL — this is your permanent admin panel).
5. Back in **this** project, copy `.env.example` to `.env` and set:
   ```
   VITE_SANITY_PROJECT_ID=<the project ID Sanity gave you>
   VITE_SANITY_DATASET=production
   ```
6. Redeploy this site once. From then on, editing content in the Sanity Studio takes effect immediately (within Sanity's CDN cache window) — no more code changes or redeploys needed.

Until you do this, the site works fine off the static `src/data/*.js` files — the Sanity integration is additive, not required.

## 4. Deploy

```bash
npm i -g vercel
vercel
```

Follow the prompts (link to a new project, accept the defaults — Vite is auto-detected). The `api/` folder is picked up automatically as serverless functions; `vercel.json` handles SPA routing for the rest.

## 5. Environment variables on Vercel

In the Vercel project dashboard → Settings → Environment Variables, set the same variables from `.env` (`VITE_SANITY_PROJECT_ID`, `VITE_SANITY_DATASET`, `VITE_WEB3FORMS_ACCESS_KEY`, and the coding-profile usernames if you ever change handles). Redeploy after changing them — `VITE_*` values are baked in at build time.

## Contact form (Web3Forms)

The Contact section posts to [Web3Forms](https://web3forms.com) (free: 250 submissions/month, no backend). Each submission arrives by email with the visitor's name, email, optional phone, reason, and message; **Reply-To is set to the visitor**, so hitting Reply in Gmail answers them directly. Your own phone number is never shown on the site.

1. Go to https://web3forms.com, enter the inbox that should receive messages, and copy the access key emailed to you.
2. Put it in `.env` as `VITE_WEB3FORMS_ACCESS_KEY=...` (local) and in Vercel's Environment Variables (production), then redeploy.
3. In the Web3Forms dashboard, optionally restrict the key to your site's domain.

Without the key, the form shows a message asking visitors to email you instead. A hidden honeypot field filters basic spam bots.

## Notes on the coding-profile integrations

- **GitHub**: uses the `react-github-calendar` library, which reads GitHub's public contribution data — no token needed, works for any public profile.
- **LeetCode**: `api/leetcode-stats.js` calls LeetCode's own (unofficial, undocumented) GraphQL endpoint server-side. This can break or get rate-limited without warning since it's not an officially supported API — the frontend shows a graceful fallback message if it fails.
- **CodeChef**: `api/codechef-stats.js` scrapes the public profile page HTML (CodeChef has no public API). Verified against the real page structure at the time this was built — same caveat as above if CodeChef changes their markup.
