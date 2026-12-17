import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { getSupabaseConfig, isAuthorizedAdminEmail } from '@/lib/supabase/config';

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === '/admin/login';

  const config = getSupabaseConfig();
  if (!config) {
    if (isLoginPage) {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  let response = NextResponse.next({
    request,
  });

  const supabase = createServerClient(config.url, config.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        response = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let isAuthorized = false;
  if (user && isAuthorizedAdminEmail(user.email)) {
    const { data: adminRow } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle();

    isAuthorized = Boolean(adminRow);
  }

  if (isLoginPage) {
    if (isAuthorized) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    return response;
  }

  if (!user) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  if (!isAuthorized) {
    return NextResponse.redirect(
      new URL('/admin/login?error=unauthorized', request.url)
    );
  }

  return response;
}

export const config = {
  matcher: ['/admin/:path*'],
};
