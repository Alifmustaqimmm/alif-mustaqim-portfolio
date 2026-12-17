'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertTriangle, ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function AdminLoginForm({
  supabaseReady,
  initialError,
}: {
  supabaseReady: boolean;
  initialError: string | null;
}) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!supabaseReady) {
      setError('Supabase environment variables are not configured yet.');
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError('Unable to initialize Supabase client.');
      return;
    }

    setLoading(true);
    try {
      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (signInError || !data.user) {
        setError(signInError?.message || 'Invalid credentials.');
        toast.error('Login failed.');
        return;
      }

      const { data: adminRow, error: adminCheckError } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', data.user.id)
        .maybeSingle();

      if (adminCheckError || !adminRow) {
        await supabase.auth.signOut();
        setError(
          'Access denied. This account is not registered as the portfolio administrator.'
        );
        toast.error('Unauthorized account.');
        return;
      }

      toast.success('Welcome back, Admin.');
      router.push('/admin');
      router.refresh();
    } catch {
      setError('Unexpected error during sign-in.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#09090B] px-4 py-12 text-[#FAFAFA]">
      <div className="purple-grid-bg pointer-events-none fixed inset-0 opacity-50" />
      <div className="pointer-events-none fixed top-1/4 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#8B5CF6]/20 blur-[140px]" />

      <div className="relative z-10 w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <div className="glass-panel rounded-3xl p-7 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-[#FAFAFA]">
                Admin Access
              </h1>
              <p className="text-xs text-[#A1A1AA]">
                Private portfolio management console
              </p>
            </div>
          </div>

          {!supabaseReady && (
            <div className="mb-5 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
              <div className="mb-1 flex items-center gap-2 font-semibold">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                Supabase Setup Required
              </div>
              <p>
                Copy <code className="font-mono">.env.local.example</code> to{' '}
                <code className="font-mono">.env.local</code>, add your Supabase URL and Anon Key, run{' '}
                <code className="font-mono">supabase/migrations/001_initial_schema.sql</code>, and register your single admin user in{' '}
                <code className="font-mono">admin_users</code>.
              </p>
            </div>
          )}

          {error && (
            <div className="mb-5 rounded-2xl border border-red-500/35 bg-red-500/10 p-3.5 text-xs text-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-email">Administrator Email</Label>
              <Input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="admin-password">Password</Label>
              <Input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={loading || !supabaseReady}
            >
              <ShieldCheck className="h-4 w-4" />
              {loading ? 'Verifying...' : 'Sign In to Dashboard'}
            </Button>
          </form>

          <p className="mt-6 border-t border-white/10 pt-4 text-center text-[11px] text-[#A1A1AA]">
            Single-administrator authentication. Public registration is disabled.
          </p>
        </div>
      </div>
    </div>
  );
}
