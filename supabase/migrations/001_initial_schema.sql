-- =============================================================================
-- Alif Mustaqim Personal Portfolio - Initial PostgreSQL Schema & RLS Policies
-- =============================================================================

-- Enable pgcrypto for gen_random_uuid() if not already enabled
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- -----------------------------------------------------------------------------
-- 1. Helper Trigger Function for updated_at
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- -----------------------------------------------------------------------------
-- 2. Single Authorized Administrator Registry
-- -----------------------------------------------------------------------------
-- Enforces at the database level that at most ONE user can be registered as admin.
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  is_singleton BOOLEAN NOT NULL DEFAULT TRUE UNIQUE CHECK (is_singleton = TRUE),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Only the signed-in admin can read their own admin record; no public access or self-insert.
CREATE POLICY "Admin can view own admin_users row"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Security-definer helper used by all RLS and Storage policies.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
  );
$$;

-- -----------------------------------------------------------------------------
-- 3. Portfolio Content Tables
-- -----------------------------------------------------------------------------

-- Profiles (singleton-friendly personal info, hero & about content, CV URL)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL DEFAULT 'ALIF MUSTAQIM',
  headline TEXT NOT NULL DEFAULT 'Full-Stack Developer & Creative Technologist',
  tagline TEXT NOT NULL DEFAULT 'Beyond Ideas, Into Digital Experiences.',
  typing_phrases TEXT[] NOT NULL DEFAULT ARRAY[
    'Building Interactive Web Applications',
    'Crafting 3D & Motion Experiences',
    'Architecting Scalable Full-Stack Systems',
    'Designing Futuristic User Interfaces'
  ],
  bio TEXT NOT NULL DEFAULT '',
  career_goals TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT 'Indonesia',
  email TEXT NOT NULL DEFAULT 'alifmustaqim018@gmail.com',
  availability_status TEXT NOT NULL DEFAULT 'Available for Opportunities',
  avatar_url TEXT,
  resume_url TEXT,
  resume_filename TEXT,
  resume_updated_at TIMESTAMPTZ,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Skills & Technologies
CREATE TABLE IF NOT EXISTS public.skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'Code2',
  proficiency INTEGER NOT NULL DEFAULT 80 CHECK (proficiency >= 0 AND proficiency <= 100),
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_skills_category_order ON public.skills (category, sort_order);

CREATE TRIGGER set_skills_updated_at
  BEFORE UPDATE ON public.skills
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Projects
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Web Application',
  tech_stack TEXT[] NOT NULL DEFAULT '{}',
  thumbnail_url TEXT,
  gallery_urls TEXT[] NOT NULL DEFAULT '{}',
  github_url TEXT,
  live_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_published_featured ON public.projects (is_published, is_featured, sort_order);
CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects (slug);

CREATE TRIGGER set_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Work & Internship Experiences
CREATE TABLE IF NOT EXISTS public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  organization TEXT NOT NULL,
  employment_type TEXT NOT NULL DEFAULT 'Full-time',
  location TEXT,
  start_date TEXT NOT NULL,
  end_date TEXT,
  is_current BOOLEAN NOT NULL DEFAULT FALSE,
  description TEXT NOT NULL,
  highlights TEXT[] NOT NULL DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_experiences_order ON public.experiences (sort_order, created_at DESC);

CREATE TRIGGER set_experiences_updated_at
  BEFORE UPDATE ON public.experiences
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Education
CREATE TABLE IF NOT EXISTS public.education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  degree TEXT NOT NULL,
  institution TEXT NOT NULL,
  field_of_study TEXT,
  location TEXT,
  start_date TEXT NOT NULL,
  end_date TEXT,
  is_current BOOLEAN NOT NULL DEFAULT FALSE,
  gpa TEXT,
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_education_order ON public.education (sort_order, created_at DESC);

CREATE TRIGGER set_education_updated_at
  BEFORE UPDATE ON public.education
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Certificates
CREATE TABLE IF NOT EXISTS public.certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  issue_date TEXT NOT NULL,
  credential_id TEXT,
  credential_url TEXT,
  file_url TEXT,
  file_type TEXT NOT NULL DEFAULT 'image' CHECK (file_type IN ('image', 'pdf')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_certificates_order ON public.certificates (sort_order, created_at DESC);

CREATE TRIGGER set_certificates_updated_at
  BEFORE UPDATE ON public.certificates
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Social Links
CREATE TABLE IF NOT EXISTS public.social_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform TEXT NOT NULL,
  label TEXT NOT NULL,
  url TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'Globe',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_social_links_order ON public.social_links (sort_order);

CREATE TRIGGER set_social_links_updated_at
  BEFORE UPDATE ON public.social_links
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Site Settings
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_title TEXT NOT NULL DEFAULT 'ALIF MUSTAQIM — Portfolio',
  site_description TEXT NOT NULL DEFAULT 'Beyond Ideas, Into Digital Experiences. Personal developer portfolio of Alif Mustaqim.',
  hero_badge TEXT NOT NULL DEFAULT 'OPEN TO INNOVATE',
  cta_primary_text TEXT NOT NULL DEFAULT 'Explore My Work',
  cta_secondary_text TEXT NOT NULL DEFAULT 'Download CV',
  contact_heading TEXT NOT NULL DEFAULT 'Let''s Build Something Extraordinary',
  contact_subheading TEXT NOT NULL DEFAULT 'Have a project in mind, a collaboration idea, or just want to say hello? Drop a message below.',
  footer_text TEXT NOT NULL DEFAULT 'Crafted with precision by Alif Mustaqim.',
  show_availability_badge BOOLEAN NOT NULL DEFAULT TRUE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Contact Messages (public insert, admin-only read/manage)
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name TEXT NOT NULL CHECK (char_length(sender_name) BETWEEN 2 AND 120),
  sender_email TEXT NOT NULL CHECK (char_length(sender_email) BETWEEN 5 AND 200),
  subject TEXT NOT NULL DEFAULT 'Portfolio Inquiry' CHECK (char_length(subject) BETWEEN 2 AND 200),
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 10 AND 5000),
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created ON public.contact_messages (created_at DESC);

-- -----------------------------------------------------------------------------
-- 4. Enable Row Level Security (RLS) on All Tables
-- -----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Public Read Policies (only published rows) + Admin Full Access Policies
-- Profiles
CREATE POLICY "Public can read published profiles"
  ON public.profiles FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admin can manage profiles"
  ON public.profiles FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Skills
CREATE POLICY "Public can read published skills"
  ON public.skills FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admin can manage skills"
  ON public.skills FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Projects
CREATE POLICY "Public can read published projects"
  ON public.projects FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admin can manage projects"
  ON public.projects FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Experiences
CREATE POLICY "Public can read published experiences"
  ON public.experiences FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admin can manage experiences"
  ON public.experiences FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Education
CREATE POLICY "Public can read published education"
  ON public.education FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admin can manage education"
  ON public.education FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Certificates
CREATE POLICY "Public can read published certificates"
  ON public.certificates FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admin can manage certificates"
  ON public.certificates FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Social Links
CREATE POLICY "Public can read published social_links"
  ON public.social_links FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admin can manage social_links"
  ON public.social_links FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Site Settings
CREATE POLICY "Public can read published site_settings"
  ON public.site_settings FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admin can manage site_settings"
  ON public.site_settings FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Contact Messages: public can submit messages, only admin can read/update/delete
CREATE POLICY "Public can submit contact messages"
  ON public.contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (TRUE);

CREATE POLICY "Admin can read contact messages"
  ON public.contact_messages FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admin can update contact messages"
  ON public.contact_messages FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admin can delete contact messages"
  ON public.contact_messages FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- -----------------------------------------------------------------------------
-- 5. Storage Buckets & Storage RLS Policies
-- -----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('profile-images', 'profile-images', TRUE, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('project-images', 'project-images', TRUE, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('certificates', 'certificates', TRUE, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf']),
  ('resumes', 'resumes', TRUE, 10485760, ARRAY['application/pdf'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Public read access to portfolio asset buckets
CREATE POLICY "Public read access for portfolio storage"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id IN ('profile-images', 'project-images', 'certificates', 'resumes'));

-- Admin-only upload, update, delete on portfolio asset buckets
CREATE POLICY "Admin upload access for portfolio storage"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id IN ('profile-images', 'project-images', 'certificates', 'resumes')
    AND public.is_admin()
  );

CREATE POLICY "Admin update access for portfolio storage"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id IN ('profile-images', 'project-images', 'certificates', 'resumes')
    AND public.is_admin()
  )
  WITH CHECK (
    bucket_id IN ('profile-images', 'project-images', 'certificates', 'resumes')
    AND public.is_admin()
  );

CREATE POLICY "Admin delete access for portfolio storage"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id IN ('profile-images', 'project-images', 'certificates', 'resumes')
    AND public.is_admin()
  );
