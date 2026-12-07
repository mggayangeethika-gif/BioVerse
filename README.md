# BioVerse — Explore the Science of Life

A premium-dark, responsive university Biology learning platform built with React, TypeScript and Vite. The included starter curriculum covers the seven modules specified for this project and provides interactive learning tools that work locally in the browser.

## What's included

- Seven module environments: BIO 1201, BIO 1202, BIO 1203, BOT 1201, BOT 1202, ZOO 1201 and ZOO 1302.
- Structured lessons with learning outcomes, explanations, key terminology, exam points and further reading.
- Search, module filters, lesson completion, bookmarks and local study notes.
- Quiz centre with immediate feedback and an examination practice timer.
- Practical learning guides with safety notes.
- Descriptive statistics calculator (mean, median, sample standard deviation, minimum and maximum).
- Scientific reference shelf and glossary.
- Progress dashboard, XP and local study-data export.
- PWA manifest and service worker for caching the app shell after first load.
- Supabase schema starter for future online authentication and cloud data.
- AI tutor interface and a secure server-side integration pattern (provider connection must be configured separately).

## Requirements

- Node.js 20 LTS or newer recommended
- npm 10 or newer

## Run locally

1. Extract `Biology-Learning-Platform.zip`.
2. Open a terminal in the `Biology-Learning-Platform` folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run typecheck
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Publish with GitHub Pages

1. Create a GitHub repository named `Biology-Learning-Platform` (or update the `base` setting in `vite.config.ts` to match your repository path).
2. Upload the contents of this folder to the repository root. Keep `package.json`, `index.html`, `vite.config.ts`, `src/` and `public/` at the top level.
3. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
4. The included workflow `.github/workflows/deploy.yml` builds the site and publishes `dist/` automatically on pushes to `main`.
5. The workflow sets `GITHUB_PAGES=true` so Vite uses `/Biology-Learning-Platform/` as the base path. If your repository has a different name, edit that value in the workflow and the `base` path in `vite.config.ts`.

GitHub Pages hosts the frontend only. It does not provide a database, server-side AI proxy or secure user-account service.

## Online accounts and cloud sync (optional Supabase setup)

The app is fully usable without accounts; notes, bookmarks and progress are stored in the current browser's local storage. To enable online accounts and cross-device synchronisation:

1. Create a Supabase project.
2. Copy the project URL and anon/public key into a local `.env` file using `.env.example` as a guide.
3. Run the SQL in `supabase/schema.sql` in the Supabase SQL editor.
4. Configure email/password or another supported authentication provider in Supabase Auth.
5. Implement the application-level sign-in and sync flow before advertising cloud sync as active. Keep Row Level Security enabled.

Never expose a Supabase service-role key in frontend environment variables. Only the anon/public key belongs in a browser application, protected by RLS policies.

## AI tutor setup (optional)

The included AI tutor page is an honest preview and study-planning interface. It does not call an AI provider until you deploy and configure a server-side endpoint. A Supabase Edge Function starter is in `supabase/functions/ai-tutor/index.ts`.

- Store the AI provider key as a server-side secret, for example `AI_PROVIDER_API_KEY`.
- Deploy the Edge Function and add authentication, rate limiting, input limits and usage monitoring.
- Update the frontend tutor handler to call your deployed function.
- Never put provider API keys in `VITE_*` variables or commit secrets to GitHub.

The Edge Function file is a secure integration template, not a complete provider-specific deployment. Adapt the provider endpoint and request format to the service you choose.

## Offline behaviour

The PWA manifest enables installation in supported browsers. The service worker caches the app shell and same-origin GET resources after they are requested. The first visit requires an internet connection. External fonts and any future remote media may not be available offline. For reliable offline course content, keep lesson data and essential assets bundled locally or implement explicit module-download caching.

## Academic content note

The learning units are a structured introductory-to-undergraduate study foundation, not a replacement for the university's official lecture notes, laboratory manuals, prescribed reading list or current taxonomic authorities. Check the current module outline and lecturer guidance before using material in assessed work. The lesson references are suggested textbooks; verify edition and bibliographic details against the copy consulted. This package deliberately does not invent citations, experimental results or institution-specific grading rules.

The statistical tool reports descriptive summaries only. It does not automatically select inferential tests or verify assumptions. Practical guides are educational overviews and do not replace supervised laboratory procedures, risk assessments or biosafety rules.

## Project structure

```text
Biology-Learning-Platform/
├── .github/workflows/deploy.yml
├── public/                 # PWA manifest, icon and service worker
├── src/                    # React application, content and styling
├── supabase/               # Optional database schema and AI function starter
├── .env.example
├── index.html
├── package.json
├── README.md
├── tailwind.config.js
├── tsconfig*.json
└── vite.config.ts
```

## License

Educational starter project. Review and add a license before public redistribution. Third-party packages remain subject to their own licenses.
