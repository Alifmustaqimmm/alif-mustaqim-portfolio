'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Award, Edit2, Plus } from 'lucide-react';
import { toast } from 'sonner';
import {
  deleteCertificateAction,
  upsertCertificateAction,
} from '@/app/admin/actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { ConfirmDeleteButton } from './ConfirmDeleteButton';
import { FileUploadField } from './FileUploadField';
import type { Certificate } from '@/types/portfolio';

export function CertificatesTab({
  certificates,
}: {
  certificates: Certificate[];
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Certificate | null>(null);

  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [credentialId, setCredentialId] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [fileType, setFileType] = useState<'image' | 'pdf'>('image');
  const [sortOrder, setSortOrder] = useState(0);
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  function openCreate() {
    setEditing(null);
    setTitle('');
    setIssuer('');
    setIssueDate('');
    setCredentialId('');
    setCredentialUrl('');
    setFileUrl(null);
    setFileType('image');
    setSortOrder(certificates.length + 1);
    setIsPublished(true);
    setOpen(true);
  }

  function openEdit(cert: Certificate) {
    setEditing(cert);
    setTitle(cert.title);
    setIssuer(cert.issuer);
    setIssueDate(cert.issue_date);
    setCredentialId(cert.credential_id ?? '');
    setCredentialUrl(cert.credential_url ?? '');
    setFileUrl(cert.file_url);
    setFileType(cert.file_type);
    setSortOrder(cert.sort_order);
    setIsPublished(cert.is_published);
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await upsertCertificateAction({
        id: editing?.id,
        title,
        issuer,
        issue_date: issueDate,
        credential_id: credentialId || null,
        credential_url: credentialUrl || null,
        file_url: fileUrl,
        file_type: fileType,
        sort_order: sortOrder,
        is_published: isPublished,
      });
      if (res.error) toast.error(res.error);
      else {
        toast.success(editing ? 'Certificate updated.' : 'Certificate added.');
        setOpen(false);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
        <div>
          <CardTitle>Certificates</CardTitle>
          <CardDescription>
            Upload certificate images or PDFs and attach verification links.
          </CardDescription>
        </div>
        <Button type="button" onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Add Certificate
        </Button>
      </CardHeader>

      <CardContent className="space-y-3">
        {certificates.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#A1A1AA]">
            No certificates added yet.
          </p>
        ) : (
          certificates.map((cert) => (
            <div
              key={cert.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#09090B]/70 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                  <Award className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-display text-sm font-semibold text-[#FAFAFA]">
                      {cert.title}
                    </h4>
                    <Badge>{cert.file_type.toUpperCase()}</Badge>
                    {!cert.is_published && <Badge variant="warning">Draft</Badge>}
                  </div>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">
                    {cert.issuer} • {cert.issue_date}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => openEdit(cert)}
                  aria-label={`Edit ${cert.title}`}
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </Button>
                <ConfirmDeleteButton
                  itemName={cert.title}
                  onConfirm={async () => {
                    const res = await deleteCertificateAction(cert.id);
                    if (res.error) toast.error(res.error);
                    else {
                      toast.success('Certificate deleted.');
                      router.refresh();
                    }
                  }}
                />
              </div>
            </div>
          ))
        )}
      </CardContent>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editing ? 'Edit Certificate' : 'Add Certificate'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cert-title">Certificate Title</Label>
              <Input
                id="cert-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="cert-issuer">Issuer</Label>
                <Input
                  id="cert-issuer"
                  required
                  value={issuer}
                  onChange={(e) => setIssuer(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cert-date">Issue Date</Label>
                <Input
                  id="cert-date"
                  required
                  placeholder="March 2025"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="cert-id">Credential ID</Label>
                <Input
                  id="cert-id"
                  value={credentialId}
                  onChange={(e) => setCredentialId(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>File Format</Label>
                <Select
                  value={fileType}
                  onValueChange={(v) => setFileType(v === 'pdf' ? 'pdf' : 'image')}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="image">Image</SelectItem>
                    <SelectItem value="pdf">PDF</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="cert-order">Sort Order</Label>
                <Input
                  id="cert-order"
                  type="number"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cert-url">Credential Verification URL</Label>
              <Input
                id="cert-url"
                type="url"
                placeholder="https://coursera.org/verify/..."
                value={credentialUrl}
                onChange={(e) => setCredentialUrl(e.target.value)}
              />
            </div>

            <FileUploadField
              label="Certificate Image or PDF"
              bucket="certificates"
              value={fileUrl}
              onUploaded={(url, filename) => {
                setFileUrl(url);
                if (filename?.toLowerCase().endsWith('.pdf')) {
                  setFileType('pdf');
                } else if (url) {
                  setFileType('image');
                }
              }}
            />

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#09090B]/70 p-3.5">
              <span className="text-sm text-[#FAFAFA]">Publish Publicly</span>
              <Switch checked={isPublished} onCheckedChange={setIsPublished} />
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save Certificate'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
