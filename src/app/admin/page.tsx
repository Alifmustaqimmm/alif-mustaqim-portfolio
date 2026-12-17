import { Suspense } from 'react';
import { FALLBACK_PORTFOLIO_DATA } from '@/lib/fallback-data';
import { requireAdminSession } from '@/lib/supabase/auth';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';
import type {
  Certificate,
  ContactMessage,
  Education,
  Experience,
  Profile,
  Project,
  SiteSettings,
  Skill,
  SocialLink,
} from '@/types/portfolio';

async function AdminDashboardContent() {
  const session = await requireAdminSession();
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return null;
  }

  const [
    profileRes,
    settingsRes,
    skillsRes,
    projectsRes,
    experiencesRes,
    educationRes,
    certificatesRes,
    socialRes,
    messagesRes,
  ] = await Promise.all([
    supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle(),
    supabase
      .from('site_settings')
      .select('*')
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle(),
    supabase
      .from('skills')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true }),
    supabase
      .from('projects')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false }),
    supabase
      .from('experiences')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false }),
    supabase
      .from('education')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false }),
    supabase
      .from('certificates')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false }),
    supabase
      .from('social_links')
      .select('*')
      .order('sort_order', { ascending: true }),
    supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false }),
  ]);

  return (
    <AdminDashboardClient
      adminEmail={session.email}
      profile={(profileRes.data as Profile | null) ?? FALLBACK_PORTFOLIO_DATA.profile}
      settings={(settingsRes.data as SiteSettings | null) ?? FALLBACK_PORTFOLIO_DATA.settings}
      skills={(skillsRes.data as Skill[] | null) ?? []}
      projects={(projectsRes.data as Project[] | null) ?? []}
      experiences={(experiencesRes.data as Experience[] | null) ?? []}
      education={(educationRes.data as Education[] | null) ?? []}
      certificates={(certificatesRes.data as Certificate[] | null) ?? []}
      socialLinks={(socialRes.data as SocialLink[] | null) ?? []}
      messages={(messagesRes.data as ContactMessage[] | null) ?? []}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#09090B]">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#8B5CF6] border-t-transparent" />
        </div>
      }
    >
      <AdminDashboardContent />
    </Suspense>
  );
}
