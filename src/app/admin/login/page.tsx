import { Suspense } from 'react';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { AdminLoginForm } from '@/components/admin/AdminLoginForm';

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const supabaseReady = isSupabaseConfigured();

  return (
    <AdminLoginForm
      supabaseReady={supabaseReady}
      initialError={
        params.error === 'unauthorized'
          ? 'Access denied. Only the authorized administrator account can enter this dashboard.'
          : null
      }
    />
  );
}

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#09090B]">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#8B5CF6] border-t-transparent" />
        </div>
      }
    >
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
