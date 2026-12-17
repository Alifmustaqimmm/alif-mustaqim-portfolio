import { redirect } from 'next/navigation';
import { isAuthorizedAdminEmail } from './config';
import { createServerSupabaseClient } from './server';

export interface AdminSession {
  userId: string;
  email: string;
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return null;
  }

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user || !user.email) {
    return null;
  }

  if (!isAuthorizedAdminEmail(user.email)) {
    return null;
  }

  const { data: adminRow, error: adminError } = await supabase
    .from('admin_users')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (adminError || !adminRow) {
    return null;
  }

  return {
    userId: user.id,
    email: user.email,
  };
}

export async function requireAdminSession(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }
  return session;
}
