import { createClient } from '@supabase/supabase-js';
import { cacheLife, cacheTag } from 'next/cache';
import { FALLBACK_PORTFOLIO_DATA } from './fallback-data';
import { getSupabaseConfig } from './supabase/config';
import type {
  Certificate,
  Education,
  Experience,
  PortfolioData,
  Profile,
  Project,
  SiteSettings,
  Skill,
  SocialLink,
} from '@/types/portfolio';

function createPublicSupabaseClient() {
  const config = getSupabaseConfig();
  if (!config) return null;
  return createClient(config.url, config.anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export async function getPublicPortfolioData(): Promise<PortfolioData> {
  'use cache';
  cacheTag('portfolio');
  cacheLife('hours');

  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return FALLBACK_PORTFOLIO_DATA;
  }

  try {
    const [
      profileRes,
      settingsRes,
      skillsRes,
      projectsRes,
      experiencesRes,
      educationRes,
      certificatesRes,
      socialRes,
    ] = await Promise.all([
      supabase
        .from('profiles')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: true })
        .limit(1)
        .maybeSingle(),
      supabase
        .from('site_settings')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: true })
        .limit(1)
        .maybeSingle(),
      supabase
        .from('skills')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true }),
      supabase
        .from('projects')
        .select('*')
        .eq('is_published', true)
        .order('is_featured', { ascending: false })
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
      supabase
        .from('experiences')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
      supabase
        .from('education')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
      supabase
        .from('certificates')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false }),
      supabase
        .from('social_links')
        .select('*')
        .eq('is_published', true)
        .order('sort_order', { ascending: true }),
    ]);

    if (
      profileRes.error &&
      settingsRes.error &&
      projectsRes.error &&
      skillsRes.error
    ) {
      return FALLBACK_PORTFOLIO_DATA;
    }

    return {
      isSupabaseConfigured: true,
      profile: (profileRes.data as Profile | null) ?? FALLBACK_PORTFOLIO_DATA.profile,
      settings: (settingsRes.data as SiteSettings | null) ?? FALLBACK_PORTFOLIO_DATA.settings,
      skills: (skillsRes.data as Skill[] | null) ?? [],
      projects: (projectsRes.data as Project[] | null) ?? [],
      experiences: (experiencesRes.data as Experience[] | null) ?? [],
      education: (educationRes.data as Education[] | null) ?? [],
      certificates: (certificatesRes.data as Certificate[] | null) ?? [],
      socialLinks: (socialRes.data as SocialLink[] | null) ?? [],
    };
  } catch {
    return FALLBACK_PORTFOLIO_DATA;
  }
}

export async function getPublishedProjectBySlug(
  slug: string
): Promise<{ project: Project | null; allProjects: Project[]; settings: SiteSettings; profile: Profile }> {
  'use cache';
  cacheTag('portfolio');
  cacheLife('hours');

  const data = await getPublicPortfolioData();
  const project = data.projects.find((item) => item.slug === slug) ?? null;

  return {
    project,
    allProjects: data.projects,
    settings: data.settings,
    profile: data.profile,
  };
}
