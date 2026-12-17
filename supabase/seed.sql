-- =============================================================================
-- Alif Mustaqim Personal Portfolio - Starter Seed Data (Editable via /admin)
-- =============================================================================
-- Run this AFTER 001_initial_schema.sql to populate initial editable placeholders.
-- Note: Do NOT invent personal achievements; replace placeholders in /admin.

INSERT INTO public.profiles (
  full_name,
  headline,
  tagline,
  typing_phrases,
  bio,
  career_goals,
  location,
  email,
  availability_status
)
SELECT
  'ALIF MUSTAQIM',
  'Full-Stack Developer & Digital Experience Builder',
  'Beyond Ideas, Into Digital Experiences.',
  ARRAY[
    'Full-Stack Web Development',
    'Interactive UI & 3D Web Experiences',
    'Modern TypeScript & Next.js Architecture',
    'Scalable Cloud & Database Systems'
  ],
  'I am Alif Mustaqim, a dedicated developer focused on turning ambitious ideas into refined, high-performance digital products. This bio is an editable placeholder — update it anytime from the private admin dashboard.',
  'Continuously growing as a software engineer by building impactful web applications, mastering modern full-stack architectures, and collaborating on thoughtful digital experiences.',
  'Indonesia',
  'alifmustaqim018@gmail.com',
  'Open to Opportunities'
WHERE NOT EXISTS (SELECT 1 FROM public.profiles);

INSERT INTO public.site_settings (
  site_title,
  site_description,
  hero_badge,
  cta_primary_text,
  cta_secondary_text,
  contact_heading,
  contact_subheading,
  footer_text,
  show_availability_badge
)
SELECT
  'ALIF MUSTAQIM — Portfolio',
  'Beyond Ideas, Into Digital Experiences. Personal developer portfolio of Alif Mustaqim.',
  'DIGITAL ARCHITECT & DEVELOPER',
  'Explore My Work',
  'Download CV',
  'Let''s Build Something Meaningful',
  'Interested in collaborating, discussing a project, or connecting? Send me a message below.',
  'Designed & built by Alif Mustaqim.',
  TRUE
WHERE NOT EXISTS (SELECT 1 FROM public.site_settings);

INSERT INTO public.skills (name, category, icon_name, proficiency, sort_order)
SELECT v.name, v.category, v.icon_name, v.proficiency, v.sort_order
FROM (
  VALUES
    ('Next.js', 'Frontend', 'Layers', 90, 1),
    ('TypeScript', 'Frontend', 'FileCode2', 88, 2),
    ('React', 'Frontend', 'Atom', 90, 3),
    ('Tailwind CSS', 'Frontend', 'Palette', 92, 4),
    ('Three.js / R3F', 'Creative & 3D', 'Box', 78, 5),
    ('GSAP & Motion', 'Creative & 3D', 'Sparkles', 84, 6),
    ('PostgreSQL', 'Backend & Database', 'Database', 82, 7),
    ('Supabase', 'Backend & Database', 'ShieldCheck', 86, 8),
    ('Node.js', 'Backend & Database', 'Server', 84, 9),
    ('Git & GitHub', 'Tools & DevOps', 'GitBranch', 88, 10),
    ('Vercel', 'Tools & DevOps', 'Cloud', 86, 11)
) AS v(name, category, icon_name, proficiency, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.skills);

INSERT INTO public.projects (
  title,
  slug,
  short_description,
  full_description,
  category,
  tech_stack,
  github_url,
  live_url,
  is_featured,
  is_published,
  sort_order
)
SELECT v.title, v.slug, v.short_description, v.full_description, v.category, v.tech_stack, v.github_url, v.live_url, v.is_featured, v.is_published, v.sort_order
FROM (
  VALUES
    (
      'Sample Project — Interactive Web Platform',
      'sample-interactive-web-platform',
      'Placeholder project card demonstrating clean architecture, responsive UI, and Supabase integration. Replace with your real project in /admin.',
      'This is a placeholder project entry so you can preview how individual project detail pages look and function. You can edit the title, description, cover image, tech stack, GitHub repository link, and live demo URL directly from the Admin Dashboard.',
      'Full-Stack Web',
      ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
      'https://github.com',
      'https://example.com',
      TRUE,
      TRUE,
      1
    ),
    (
      'Sample Project — 3D Visual Showcase',
      'sample-3d-visual-showcase',
      'Placeholder showcase highlighting interactive WebGL scenes, GSAP scroll choreography, and smooth performance.',
      'This placeholder project highlights creative frontend capabilities including WebGL rendering with React Three Fiber, motion choreography, and accessible dark-mode UI patterns. Update or delete it from the Admin Dashboard once your live projects are ready.',
      'Creative Frontend',
      ARRAY['React', 'Three.js', 'GSAP', 'Motion'],
      'https://github.com',
      NULL,
      TRUE,
      TRUE,
      2
    )
) AS v(title, slug, short_description, full_description, category, tech_stack, github_url, live_url, is_featured, is_published, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.projects);

INSERT INTO public.experiences (
  title,
  organization,
  employment_type,
  location,
  start_date,
  end_date,
  is_current,
  description,
  highlights,
  sort_order
)
SELECT
  'Full-Stack Developer (Placeholder)',
  'Your Organization / Studio',
  'Project / Freelance',
  'Indonesia',
  '2025',
  'Present',
  TRUE,
  'Placeholder experience entry. Replace this with your actual work, internship, or organizational experience in the Admin Dashboard.',
  ARRAY[
    'Editable highlight item 1 — update from /admin',
    'Editable highlight item 2 — update from /admin'
  ],
  1
WHERE NOT EXISTS (SELECT 1 FROM public.experiences);

INSERT INTO public.education (
  degree,
  institution,
  field_of_study,
  location,
  start_date,
  end_date,
  is_current,
  description,
  sort_order
)
SELECT
  'Your Degree / Program (Placeholder)',
  'Your University or School',
  'Computer Science / Information Technology',
  'Indonesia',
  '2022',
  '2026',
  TRUE,
  'Placeholder education entry. Update with your real institution, dates, and academic focus in the Admin Dashboard.',
  1
WHERE NOT EXISTS (SELECT 1 FROM public.education);

INSERT INTO public.certificates (
  title,
  issuer,
  issue_date,
  credential_id,
  credential_url,
  file_type,
  sort_order
)
SELECT
  'Sample Certificate (Placeholder)',
  'Issuing Organization',
  '2025',
  'CERT-SAMPLE-001',
  'https://example.com',
  'image',
  1
WHERE NOT EXISTS (SELECT 1 FROM public.certificates);

INSERT INTO public.social_links (platform, label, url, icon_name, sort_order)
SELECT v.platform, v.label, v.url, v.icon_name, v.sort_order
FROM (
  VALUES
    ('GitHub', 'GitHub', 'https://github.com', 'Github', 1),
    ('LinkedIn', 'LinkedIn', 'https://linkedin.com', 'Linkedin', 2),
    ('Instagram', 'Instagram', 'https://instagram.com', 'Instagram', 3),
    ('Email', 'Email Me', 'mailto:alifmustaqim018@gmail.com', 'Mail', 4)
) AS v(platform, label, url, icon_name, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.social_links);
