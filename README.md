# Sahil Sinha — Portfolio

Personal portfolio website built with Next.js, React, Tailwind CSS, and TypeScript.

It brings together my selected engineering and research projects, domains I work across, skills and coursework, education, internship timeline, and direct contact channels in a responsive dark theme.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI & Styling:** React 19, Tailwind CSS v4, TypeScript
- **Motion:** Framer Motion, Lenis
- **Icons:** Lucide React

## Routes & Structure

```text
src/
├── app/
│   ├── page.tsx                  # Home page
│   ├── projects/
│   │   ├── page.tsx              # All projects archive
│   │   └── [slug]/page.tsx       # Individual project case studies
│   ├── layout.tsx                # Root layout, fonts, and metadata
│   └── globals.css               # Theme tokens and shared styles
├── components/
│   ├── layout/                   # Navbar and Footer
│   ├── providers/                # SmoothScroll and Theme providers
│   ├── sections/                 # Hero, Projects, Domains, Skills, About, Experience, Contact
│   └── ui/                       # Interactive cards, timeline, GitHub activity, and backgrounds
└── data/
    ├── profile.ts                # Bio, education, affiliations, domains, and social links
    ├── projects.ts               # Project entries and case-study copy
    ├── skills.ts                 # Skill levels, tools, and coursework
    └── experience.ts             # Research internships and milestones
public/
├── images/                       # Project logos, portraits, stack icons, and artwork
└── videos/                       # Hero hardware disc and internship background loops
```

## Local Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Other Scripts

```bash
npm run lint     # Run ESLint checks
npm run build    # Build for production
npm run start    # Serve the production build
```

## Contact Backend (Supabase + Vercel)

Direct messages and Phone call requests post to `POST /api/contact` (`src/app/api/contact/route.ts`), which stores submissions in Supabase and forwards notifications to `sahilsinha386386@gmail.com`.

1. Connect the **Supabase** integration (`SahilSinha.x01`) to your Vercel project so `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are injected automatically.
2. Run [`supabase/schema.sql`](./supabase/schema.sql) once in **Supabase Dashboard → SQL Editor** to create the `public.contact_submissions` table and RLS policy.
3. Optional: add `RESEND_API_KEY` in Vercel Environment Variables for server-side email delivery alongside Supabase persistence (with a manual `Email App` `mailto:` fallback if the API fails).

## Links

- **GitHub:** [github.com/SahilSinhaX01](https://github.com/SahilSinhaX01)
- **LinkedIn:** [linkedin.com/in/sahil-sinha-arjuna-x01](https://www.linkedin.com/in/sahil-sinha-arjuna-x01/)
- **Email:** sahilsinha386386@gmail.com
