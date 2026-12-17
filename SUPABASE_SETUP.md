# Supabase & Vercel Setup Guide

Follow these steps to connect your live Supabase database, storage, and single-administrator authentication, and deploy the portfolio to Vercel.

---

## 1. Create Your Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new free project.
2. Open **Project Settings → API** and copy:
   - **Project URL** (`NEXT_PUBLIC_SUPABASE_URL`)
   - **anon public key** (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   > Never expose or copy the `service_role` key into frontend code or `NEXT_PUBLIC_*` variables.

---

## 2. Configure Local Environment Variables
1. Duplicate `.env.local.example` as `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```
2. Fill in your credentials inside `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ADMIN_EMAIL=alifmustaqim018@gmail.com
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
   *(Never commit `.env.local` to Git; it is already excluded in `.gitignore`.)*

---

## 3. Run Database Migrations & Starter Seed Data
1. In the Supabase Dashboard, open **SQL Editor**.
2. Run [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql).
   - Creates all tables (`admin_users`, `profiles`, `skills`, `projects`, `experiences`, `education`, `certificates`, `social_links`, `site_settings`, `contact_messages`).
   - Enables **Row Level Security (RLS)** on every table.
   - Creates storage buckets (`profile-images`, `project-images`, `certificates`, `resumes`) with MIME type, file size limits, and admin-only write policies.
3. *(Optional)* Run [`supabase/seed.sql`](supabase/seed.sql) to populate starter editable entries.

---

## 4. Create & Lock Your Single Administrator Account
1. In Supabase Dashboard, go to **Authentication → Providers → Email**.
2. **Disable** `"Allow new users to sign up"` (so no public registration can ever happen).
3. Go to **Authentication → Users → Add user → Create new user**.
4. Enter your admin email (matching `ADMIN_EMAIL`) and a strong password. Check **Auto Confirm User**.
5. Open **SQL Editor** and run [`supabase/register_admin.sql`](supabase/register_admin.sql) (updating the email inside the query if different) to register that single user in `public.admin_users`.
   - `public.admin_users` enforces a database-level singleton constraint (`is_singleton = TRUE`), ensuring only one administrator account can ever exist.

---

## 5. Deploy to GitHub & Vercel
1. Push this repository to a private or public GitHub repository.
2. Import the repository in [vercel.com](https://vercel.com).
3. Add the environment variables from `.env.local` into **Vercel Project Settings → Environment Variables** (updating `NEXT_PUBLIC_SITE_URL` to your production Vercel domain).
4. Click **Deploy** and verify both `/` and `/admin/login`.
