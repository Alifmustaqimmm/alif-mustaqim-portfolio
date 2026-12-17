# ALIF MUSTAQIM — Personal Portfolio

> **Beyond Ideas, Into Digital Experiences.**

A modern, dark-themed developer portfolio built with Next.js App Router, TypeScript, Tailwind CSS, GSAP, Motion, Three.js / React Three Fiber, and Supabase.

## Features
- **Public Portfolio (`/`)**:
  - Interactive 3D WebGL background & 3D perspective hero typography (`ALIF MUSTAQIM`)
  - Typing animation, profile portrait, and quick-action CTAs
  - About Me, Skills & Technologies (with category filters), Featured Projects + dedicated project detail routes (`/projects/[slug]`)
  - Experience & Education timeline, Certificates gallery with inline image/PDF preview modal
  - Inline CV PDF preview & direct download
  - Contact form (persisted to Supabase `contact_messages` with mailto fallback) + editable social links
- **Private Admin Dashboard (`/admin`)**:
  - Single-administrator authentication via Supabase Auth + `admin_users` singleton enforcement
  - Full CRUD for Profile/Hero/CV, Projects (including publish/unpublish), Skills, Experience, Education, Certificates, Social Links, Website Settings, and Contact Inbox
  - Secure file uploads to Supabase Storage (`profile-images`, `project-images`, `certificates`, `resumes`) with MIME & size validation
  - Automatic cache revalidation (`updateTag` + `revalidatePath`) so public pages reflect admin updates immediately

## Local Development
```bash
npm install
cp .env.local.example .env.local
npm run dev
```

See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for complete Supabase database, RLS security, and Vercel deployment instructions.
