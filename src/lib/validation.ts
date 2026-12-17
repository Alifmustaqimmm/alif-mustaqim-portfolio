import type { StorageBucket } from '@/types/portfolio';

export const ALLOWED_UPLOAD_RULES: Record<
  StorageBucket,
  {
    maxBytes: number;
    maxLabel: string;
    mimeTypes: string[];
    extensions: string[];
  }
> = {
  'profile-images': {
    maxBytes: 5 * 1024 * 1024,
    maxLabel: '5 MB',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    extensions: ['.jpg', '.jpeg', '.png', '.webp', '.avif'],
  },
  'project-images': {
    maxBytes: 5 * 1024 * 1024,
    maxLabel: '5 MB',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    extensions: ['.jpg', '.jpeg', '.png', '.webp', '.avif'],
  },
  certificates: {
    maxBytes: 10 * 1024 * 1024,
    maxLabel: '10 MB',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'],
    extensions: ['.jpg', '.jpeg', '.png', '.webp', '.pdf'],
  },
  resumes: {
    maxBytes: 10 * 1024 * 1024,
    maxLabel: '10 MB',
    mimeTypes: ['application/pdf'],
    extensions: ['.pdf'],
  },
};

export function validateUploadFile(
  file: File,
  bucket: StorageBucket
): { valid: true } | { valid: false; error: string } {
  const rule = ALLOWED_UPLOAD_RULES[bucket];
  if (!rule) {
    return { valid: false, error: 'Unsupported storage bucket.' };
  }

  if (file.size <= 0) {
    return { valid: false, error: 'Selected file is empty.' };
  }

  if (file.size > rule.maxBytes) {
    return {
      valid: false,
      error: `File exceeds the maximum allowed size of ${rule.maxLabel}.`,
    };
  }

  const lowerName = file.name.toLowerCase();
  const hasValidExt = rule.extensions.some((ext) => lowerName.endsWith(ext));
  const hasValidMime = rule.mimeTypes.includes(file.type);

  if (!hasValidExt || !hasValidMime) {
    return {
      valid: false,
      error: `Invalid file format. Allowed formats: ${rule.extensions.join(', ')}`,
    };
  }

  return { valid: true };
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function sanitizeExternalUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('mailto:')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}
