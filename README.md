# Indian Tales — SIH 2025 Idea Submission & Prototype

Live demo: https://indiantales.vercel.app/

Short summary
---------------

Indian Tales is a prototype platform to preserve, celebrate, and share India's cultural heritage. This repository contains the SIH 2025 idea submission and the prototype front-end built with React + TypeScript and Vite. The site showcases heritage sites, festival calendars, AR/VR experiences, an artisan marketplace, and a volunteer dashboard for community contribution.

Goal (SIH 2025)
-----------------

- Submit a working idea & prototype for the Smart India Hackathon 2025 under the Heritage & Culture theme.
- Demonstrate a clear problem statement: many heritage assets are undocumented and under-promoted; communities need accessible digital tools to preserve their stories.
- Deliverables for SIH: prototype web app, documentation, migration scripts for Supabase, and a short demo video.

Team & Roles
-------------

Team Techify — contributors and primary responsibilities:

- Parth Athu — Full Stack Developer (Frontend & Backend architecture, integrations)
- Kabir Juneja — Full Stack Developer (Database design, APIs, authentication)
- Rahul Solanki — UI/UX Designer (Visual design, accessibility, animations)
- Sunny Regar — AR/VR & Interactive Features (3D experiences and maps)
- Jiya Bhanushali — Research & Presentation (content, documentation)
- Dhruv Vaghela — Backend & Security (Supabase, RLS, auth)

Why this idea matters
----------------------

- Cultural preservation at scale: a single platform to capture stories, images, and context for heritage sites across India.
- Community-powered: volunteers and local contributors can add content and validate entries.
- Technology-enabled experiences: AR/VR helpers, interactive maps, festival calendars, and an e-commerce channel for artisans.

Prototype highlights
--------------------

- Responsive React + TypeScript front-end scaffolded with Vite.
- Tailwind CSS for rapid styling and Radix UI components for accessibility.
- Supabase used for authentication, storage, and database (migrations included under `supabase/`).
- Key pages: Home, About (Team), Heritage, Gallery, Festivals, Marketplace, Volunteer Dashboard.

Journey — Fun, Learning & Progress
----------------------------------

This project began as an idea during the Smart India Hackathon preparations and evolved through rapid prototyping:

1. Ideation — We defined the problem: heritage documentation and community participation gaps.
2. Team formation — Assembled a multidisciplinary team with dev, design, and domain expertise.
3. Prototyping — Built core pages (About, Heritage list, Gallery) and integrated Supabase for quick backend functionality.
4. AR/VR experiments — Added a basic AR viewer and interactive map samples to show potential immersive features.
5. Refinement — UX polish, responsive behaviour, and volunteer flows.

What we learned (fun & learning)
--------------------------------

- Rapid prototyping is powerful: we were able to iterate UI and data flows quickly with Vite + React.
- Supabase accelerates backend work: auth, storage, and RLS reduced setup time.
- Accessibility and responsive design require intentional choices; we prioritized Radix UI and Tailwind utilities.
- AR/VR adds excitement but needs careful performance and device testing — a valuable next-phase work item.

How to run locally (Windows PowerShell)
--------------------------------------

1. Clone the repo and open the folder.

```powershell
git clone <YOUR_REPO_URL>
cd "Indians Tales"
```

2. Install dependencies (pick one):

```powershell
npm install
# or
pnpm install
# or
bun install
```

3. Create a `.env.local` with your Supabase keys (if you want auth/storage):
4. Start the dev server:

```powershell
npm run dev
```

Available npm scripts (exact from `package.json`):

```powershell
npm run dev        # start Vite dev server
npm run build      # build for production (vite build)
npm run build:dev  # build using development mode
npm run lint       # run ESLint across the repo
npm run preview    # preview production build locally
```

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=public-anon-key
```

4. Start the dev server:

```powershell
npm run dev
# or
pnpm dev
# or
bun dev
```

Notes
-----

- Live demo is deployed at: https://indiantales.vercel.app/
- Supabase migrations and sample SQL are available in `supabase/` and `scripts/supabase/`.
- The project currently uses placeholder images for team photos — replace files in `public/assets/images/` as needed.

Helpful docs & submission files
-------------------------------

- SIH submission one-pager: `docs/submission/SIH_SUBMISSION.html`
- Contribution guidelines: `.github/CONTRIBUTING.md`
- License: `LICENSE`

Contributing & Next steps
--------------------------

- Add real content for heritage entries and festival data.
- Improve AR/VR performance and broaden device testing.
- Add CI checks for lint/type and a preview deploy step for PRs.

Acknowledgements
----------------

Built by Team Techify — where heritage meets innovation.

---

If you'd like, I can also:
- Add a one-page submission PDF for SIH summarizing goals and demo steps.
- Create a small CONTRIBUTING.md with a PR checklist.
- Add a LICENSE file (MIT or Apache) and prepare a branch/PR for you.

