'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { requireAdminSession } from '@/lib/supabase/auth';
import { slugify } from '@/lib/validation';

function revalidateAllPortfolio(slug?: string) {
  updateTag('portfolio');
  revalidatePath('/');
  revalidatePath('/admin');
  if (slug) {
    revalidatePath(`/projects/${slug}`);
  }
}

export async function signOutAction() {
  const supabase = await createServerSupabaseClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect('/admin/login');
}

export async function saveProfileAction(payload: {
  id?: string;
  full_name: string;
  headline: string;
  tagline: string;
  typing_phrases: string[];
  bio: string;
  career_goals: string;
  location: string;
  email: string;
  availability_status: string;
  avatar_url: string | null;
  resume_url: string | null;
  resume_filename: string | null;
  resume_updated_at: string | null;
  is_published: boolean;
}) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const record = {
    full_name: payload.full_name.trim(),
    headline: payload.headline.trim(),
    tagline: payload.tagline.trim(),
    typing_phrases: payload.typing_phrases.filter(Boolean),
    bio: payload.bio.trim(),
    career_goals: payload.career_goals.trim(),
    location: payload.location.trim(),
    email: payload.email.trim(),
    availability_status: payload.availability_status.trim(),
    avatar_url: payload.avatar_url,
    resume_url: payload.resume_url,
    resume_filename: payload.resume_filename,
    resume_updated_at: payload.resume_updated_at,
    is_published: payload.is_published,
  };

  if (payload.id && !payload.id.startsWith('fallback-')) {
    const { error } = await supabase
      .from('profiles')
      .update(record)
      .eq('id', payload.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from('profiles').insert(record);
    if (error) return { error: error.message };
  }

  revalidateAllPortfolio();
  return { ok: true };
}

export async function saveSiteSettingsAction(payload: {
  id?: string;
  site_title: string;
  site_description: string;
  hero_badge: string;
  cta_primary_text: string;
  cta_secondary_text: string;
  contact_heading: string;
  contact_subheading: string;
  footer_text: string;
  show_availability_badge: boolean;
  is_published: boolean;
}) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const record = {
    site_title: payload.site_title.trim(),
    site_description: payload.site_description.trim(),
    hero_badge: payload.hero_badge.trim(),
    cta_primary_text: payload.cta_primary_text.trim(),
    cta_secondary_text: payload.cta_secondary_text.trim(),
    contact_heading: payload.contact_heading.trim(),
    contact_subheading: payload.contact_subheading.trim(),
    footer_text: payload.footer_text.trim(),
    show_availability_badge: payload.show_availability_badge,
    is_published: payload.is_published,
  };

  if (payload.id && !payload.id.startsWith('fallback-')) {
    const { error } = await supabase
      .from('site_settings')
      .update(record)
      .eq('id', payload.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from('site_settings').insert(record);
    if (error) return { error: error.message };
  }

  revalidateAllPortfolio();
  return { ok: true };
}

export async function upsertSkillAction(payload: {
  id?: string;
  name: string;
  category: string;
  icon_name: string;
  proficiency: number;
  sort_order: number;
  is_published: boolean;
}) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const record = {
    name: payload.name.trim(),
    category: payload.category.trim(),
    icon_name: payload.icon_name.trim() || 'Code2',
    proficiency: Math.max(0, Math.min(100, Number(payload.proficiency) || 0)),
    sort_order: Number(payload.sort_order) || 0,
    is_published: payload.is_published,
  };

  if (payload.id) {
    const { error } = await supabase.from('skills').update(record).eq('id', payload.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from('skills').insert(record);
    if (error) return { error: error.message };
  }

  revalidateAllPortfolio();
  return { ok: true };
}

export async function deleteSkillAction(id: string) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const { error } = await supabase.from('skills').delete().eq('id', id);
  if (error) return { error: error.message };

  revalidateAllPortfolio();
  return { ok: true };
}

export async function upsertProjectAction(payload: {
  id?: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string;
  category: string;
  tech_stack: string[];
  thumbnail_url: string | null;
  gallery_urls: string[];
  github_url: string | null;
  live_url: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
}) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const normalizedSlug = slugify(payload.slug || payload.title);
  if (!normalizedSlug) {
    return { error: 'Project slug or title is required.' };
  }

  const record = {
    title: payload.title.trim(),
    slug: normalizedSlug,
    short_description: payload.short_description.trim(),
    full_description: payload.full_description.trim(),
    category: payload.category.trim() || 'Web Application',
    tech_stack: payload.tech_stack.filter(Boolean),
    thumbnail_url: payload.thumbnail_url || null,
    gallery_urls: payload.gallery_urls.filter(Boolean),
    github_url: payload.github_url?.trim() || null,
    live_url: payload.live_url?.trim() || null,
    is_featured: payload.is_featured,
    is_published: payload.is_published,
    sort_order: Number(payload.sort_order) || 0,
  };

  if (payload.id) {
    const { error } = await supabase
      .from('projects')
      .update(record)
      .eq('id', payload.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from('projects').insert(record);
    if (error) return { error: error.message };
  }

  revalidateAllPortfolio(normalizedSlug);
  return { ok: true };
}

export async function toggleProjectPublishAction(
  id: string,
  slug: string,
  isPublished: boolean
) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const { error } = await supabase
    .from('projects')
    .update({ is_published: isPublished })
    .eq('id', id);
  if (error) return { error: error.message };

  revalidateAllPortfolio(slug);
  return { ok: true };
}

export async function deleteProjectAction(id: string, slug?: string) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) return { error: error.message };

  revalidateAllPortfolio(slug);
  return { ok: true };
}

export async function upsertExperienceAction(payload: {
  id?: string;
  title: string;
  organization: string;
  employment_type: string;
  location: string | null;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  description: string;
  highlights: string[];
  sort_order: number;
  is_published: boolean;
}) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const record = {
    title: payload.title.trim(),
    organization: payload.organization.trim(),
    employment_type: payload.employment_type.trim() || 'Full-time',
    location: payload.location?.trim() || null,
    start_date: payload.start_date.trim(),
    end_date: payload.is_current ? 'Present' : payload.end_date?.trim() || null,
    is_current: payload.is_current,
    description: payload.description.trim(),
    highlights: payload.highlights.filter(Boolean),
    sort_order: Number(payload.sort_order) || 0,
    is_published: payload.is_published,
  };

  if (payload.id) {
    const { error } = await supabase
      .from('experiences')
      .update(record)
      .eq('id', payload.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from('experiences').insert(record);
    if (error) return { error: error.message };
  }

  revalidateAllPortfolio();
  return { ok: true };
}

export async function deleteExperienceAction(id: string) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const { error } = await supabase.from('experiences').delete().eq('id', id);
  if (error) return { error: error.message };

  revalidateAllPortfolio();
  return { ok: true };
}

export async function upsertEducationAction(payload: {
  id?: string;
  degree: string;
  institution: string;
  field_of_study: string | null;
  location: string | null;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  gpa: string | null;
  description: string;
  sort_order: number;
  is_published: boolean;
}) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const record = {
    degree: payload.degree.trim(),
    institution: payload.institution.trim(),
    field_of_study: payload.field_of_study?.trim() || null,
    location: payload.location?.trim() || null,
    start_date: payload.start_date.trim(),
    end_date: payload.is_current ? 'Present' : payload.end_date?.trim() || null,
    is_current: payload.is_current,
    gpa: payload.gpa?.trim() || null,
    description: payload.description.trim(),
    sort_order: Number(payload.sort_order) || 0,
    is_published: payload.is_published,
  };

  if (payload.id) {
    const { error } = await supabase
      .from('education')
      .update(record)
      .eq('id', payload.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from('education').insert(record);
    if (error) return { error: error.message };
  }

  revalidateAllPortfolio();
  return { ok: true };
}

export async function deleteEducationAction(id: string) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const { error } = await supabase.from('education').delete().eq('id', id);
  if (error) return { error: error.message };

  revalidateAllPortfolio();
  return { ok: true };
}

export async function upsertCertificateAction(payload: {
  id?: string;
  title: string;
  issuer: string;
  issue_date: string;
  credential_id: string | null;
  credential_url: string | null;
  file_url: string | null;
  file_type: 'image' | 'pdf';
  sort_order: number;
  is_published: boolean;
}) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const record = {
    title: payload.title.trim(),
    issuer: payload.issuer.trim(),
    issue_date: payload.issue_date.trim(),
    credential_id: payload.credential_id?.trim() || null,
    credential_url: payload.credential_url?.trim() || null,
    file_url: payload.file_url || null,
    file_type: payload.file_type === 'pdf' ? 'pdf' : 'image',
    sort_order: Number(payload.sort_order) || 0,
    is_published: payload.is_published,
  };

  if (payload.id) {
    const { error } = await supabase
      .from('certificates')
      .update(record)
      .eq('id', payload.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from('certificates').insert(record);
    if (error) return { error: error.message };
  }

  revalidateAllPortfolio();
  return { ok: true };
}

export async function deleteCertificateAction(id: string) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const { error } = await supabase.from('certificates').delete().eq('id', id);
  if (error) return { error: error.message };

  revalidateAllPortfolio();
  return { ok: true };
}

export async function upsertSocialLinkAction(payload: {
  id?: string;
  platform: string;
  label: string;
  url: string;
  icon_name: string;
  sort_order: number;
  is_published: boolean;
}) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const record = {
    platform: payload.platform.trim(),
    label: payload.label.trim(),
    url: payload.url.trim(),
    icon_name: payload.icon_name.trim() || 'Globe',
    sort_order: Number(payload.sort_order) || 0,
    is_published: payload.is_published,
  };

  if (payload.id) {
    const { error } = await supabase
      .from('social_links')
      .update(record)
      .eq('id', payload.id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from('social_links').insert(record);
    if (error) return { error: error.message };
  }

  revalidateAllPortfolio();
  return { ok: true };
}

export async function deleteSocialLinkAction(id: string) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const { error } = await supabase.from('social_links').delete().eq('id', id);
  if (error) return { error: error.message };

  revalidateAllPortfolio();
  return { ok: true };
}

export async function markMessageReadAction(id: string, isRead: boolean) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const { error } = await supabase
    .from('contact_messages')
    .update({ is_read: isRead })
    .eq('id', id);
  if (error) return { error: error.message };

  revalidatePath('/admin');
  return { ok: true };
}

export async function deleteMessageAction(id: string) {
  await requireAdminSession();
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Supabase is not configured.' };

  const { error } = await supabase.from('contact_messages').delete().eq('id', id);
  if (error) return { error: error.message };

  revalidatePath('/admin');
  return { ok: true };
}
