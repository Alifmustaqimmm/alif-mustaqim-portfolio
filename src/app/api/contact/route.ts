import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getSupabaseConfig } from '@/lib/supabase/config';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const sender_name = String(body?.sender_name ?? '').trim();
    const sender_email = String(body?.sender_email ?? '').trim();
    const subject = String(body?.subject ?? 'Portfolio Inquiry').trim();
    const message = String(body?.message ?? '').trim();

    if (sender_name.length < 2 || sender_name.length > 120) {
      return NextResponse.json(
        { error: 'Name must be between 2 and 120 characters.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(sender_email) || sender_email.length > 200) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (subject.length < 2 || subject.length > 200) {
      return NextResponse.json(
        { error: 'Subject must be between 2 and 200 characters.' },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 5000) {
      return NextResponse.json(
        { error: 'Message must be between 10 and 5000 characters.' },
        { status: 400 }
      );
    }

    const config = getSupabaseConfig();
    if (!config) {
      return NextResponse.json(
        { ok: true, fallback: true },
        { status: 200 }
      );
    }

    const supabase = createClient(config.url, config.anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { error } = await supabase.from('contact_messages').insert({
      sender_name,
      sender_email,
      subject,
      message,
    });

    if (error) {
      return NextResponse.json(
        { error: 'Unable to store your message right now.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, fallback: false }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
