'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Award, Calendar, ExternalLink, Eye, FileText } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SectionHeader } from './SectionHeader';
import { sanitizeExternalUrl } from '@/lib/validation';
import type { Certificate } from '@/types/portfolio';

export function CertificatesSection({
  certificates,
}: {
  certificates: Certificate[];
}) {
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute left-1/3 top-1/4 h-80 w-80 rounded-full bg-[#8B5CF6]/10 blur-[130px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials"
          title="Certificates &amp; Recognition"
          subtitle="Verified coursework, technical certifications, and continuous learning credentials."
        />

        {certificates.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center text-sm text-[#A1A1AA]">
            No published certificates available yet.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, idx) => {
              const safeCredUrl = sanitizeExternalUrl(cert.credential_url);

              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.06, 0.24) }}
                  className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-3xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#09090B]">
                    {cert.file_url && cert.file_type === 'image' ? (
                      <Image
                        src={cert.file_url}
                        alt={cert.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,_rgba(139,92,246,0.22),_rgba(9,9,11,0.96))] p-6 text-center">
                        {cert.file_type === 'pdf' ? (
                          <FileText className="h-10 w-10 text-[#C4B5FD]" />
                        ) : (
                          <Award className="h-10 w-10 text-[#C4B5FD]" />
                        )}
                        <span className="mt-2 font-mono text-xs uppercase tracking-widest text-[#A1A1AA]">
                          {cert.file_url ? 'PDF Certificate' : cert.issuer}
                        </span>
                      </div>
                    )}

                    <div className="absolute right-3 top-3">
                      <Badge>{cert.file_type.toUpperCase()}</Badge>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#FAFAFA]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#C4B5FD]">{cert.issuer}</p>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#A1A1AA]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
                          {cert.issue_date}
                        </span>
                        {cert.credential_id && (
                          <span className="font-mono text-[11px] text-[#A1A1AA]/80">
                            ID: {cert.credential_id}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                      {cert.file_url && (
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => setSelected(cert)}
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Preview
                        </Button>
                      )}
                      {safeCredUrl && (
                        <Button asChild variant="outline" size="sm">
                          <a
                            href={safeCredUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Verify
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Preview Modal */}
      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{selected?.title}</DialogTitle>
            <DialogDescription>
              {selected?.issuer} • Issued {selected?.issue_date}
            </DialogDescription>
          </DialogHeader>
          {selected?.file_url && (
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#09090B]">
              {selected.file_type === 'pdf' ? (
                <iframe
                  src={selected.file_url}
                  title={selected.title}
                  className="h-[65vh] w-full"
                />
              ) : (
                <div className="relative aspect-[16/11] w-full">
                  <Image
                    src={selected.file_url}
                    alt={selected.title}
                    fill
                    className="object-contain"
                  />
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
