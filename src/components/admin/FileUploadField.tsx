'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { FileText, Loader2, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { ALLOWED_UPLOAD_RULES, validateUploadFile } from '@/lib/validation';
import type { StorageBucket } from '@/types/portfolio';

interface FileUploadFieldProps {
  label: string;
  bucket: StorageBucket;
  value: string | null;
  onUploaded: (url: string | null, filename?: string) => void;
  accept?: string;
}

export function FileUploadField({
  label,
  bucket,
  value,
  onUploaded,
  accept,
}: FileUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const rule = ALLOWED_UPLOAD_RULES[bucket];
  const isPdf = value?.toLowerCase().includes('.pdf') || bucket === 'resumes';

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const check = validateUploadFile(file, bucket);
    if (!check.valid) {
      toast.error(check.error);
      e.target.value = '';
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('bucket', bucket);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Upload failed.');
        return;
      }

      onUploaded(data.url, data.filename);
      toast.success(`${label} uploaded successfully.`);
    } catch {
      toast.error('Network error while uploading file.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
          {label}
        </span>
        <span className="text-[11px] text-[#A1A1AA]/80">
          {rule.extensions.join(', ')} • Max {rule.maxLabel}
        </span>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#09090B]/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        {value ? (
          <div className="flex items-center gap-3 overflow-hidden">
            {isPdf ? (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                <FileText className="h-5 w-5" />
              </div>
            ) : (
              <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10">
                <Image src={value} alt={label} fill className="object-cover" />
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-[#FAFAFA]">
                Uploaded asset
              </p>
              <a
                href={value}
                target="_blank"
                rel="noopener noreferrer"
                className="block truncate text-[11px] text-[#C4B5FD] hover:underline"
              >
                {value}
              </a>
            </div>
          </div>
        ) : (
          <p className="text-xs text-[#A1A1AA]">No file uploaded yet.</p>
        )}

        <div className="flex shrink-0 items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept={accept || rule.extensions.join(',')}
            onChange={handleFileChange}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
          >
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5" />
            )}
            {uploading ? 'Uploading...' : value ? 'Replace' : 'Upload'}
          </Button>
          {value && (
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={() => onUploaded(null, undefined)}
              aria-label={`Remove ${label}`}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
