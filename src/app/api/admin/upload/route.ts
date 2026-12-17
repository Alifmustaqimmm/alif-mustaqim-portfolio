import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/supabase/auth';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { validateUploadFile } from '@/lib/validation';
import type { StorageBucket } from '@/types/portfolio';

const VALID_BUCKETS: StorageBucket[] = [
  'profile-images',
  'project-images',
  'certificates',
  'resumes',
];

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Supabase is not configured.' },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const bucket = String(formData.get('bucket') ?? '') as StorageBucket;

    if (!VALID_BUCKETS.includes(bucket)) {
      return NextResponse.json({ error: 'Invalid bucket.' }, { status: 400 });
    }

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
    }

    const validation = validateUploadFile(file, bucket);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const safeFileName = file.name
      .toLowerCase()
      .replace(/[^a-z0-9.\-_]/g, '-');
    const path = `${Date.now()}-${safeFileName}`;

    const arrayBuffer = await file.arrayBuffer();
    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(path, arrayBuffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json(
        { error: uploadError.message },
        { status: 500 }
      );
    }

    const { data: publicUrlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(path);

    return NextResponse.json({
      url: publicUrlData.publicUrl,
      filename: file.name,
      path,
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to process file upload.' },
      { status: 500 }
    );
  }
}
