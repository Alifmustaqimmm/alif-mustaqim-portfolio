'use client';

import { motion } from 'motion/react';
import { Download, ExternalLink, FileCheck2, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionHeader } from './SectionHeader';
import type { Profile } from '@/types/portfolio';

export function ResumeSection({ profile }: { profile: Profile }) {
  const hasResume = Boolean(profile.resume_url);

  return (
    <section id="resume" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Curriculum Vitae"
          title="Resume &amp; CV"
          subtitle="Preview or download my latest resume directly in PDF format."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="glass-panel overflow-hidden rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                {hasResume ? (
                  <FileCheck2 className="h-6 w-6" />
                ) : (
                  <FileText className="h-6 w-6" />
                )}
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#FAFAFA]">
                  {profile.resume_filename || `${profile.full_name} — Curriculum Vitae.pdf`}
                </h3>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                  {hasResume
                    ? `Published PDF${
                        profile.resume_updated_at
                          ? ` • Updated ${new Date(
                              profile.resume_updated_at
                            ).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}`
                          : ''
                      }`
                    : 'No CV PDF uploaded yet. Upload your CV from the private Admin Dashboard.'}
                </p>
              </div>
            </div>

            {hasResume && profile.resume_url && (
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild variant="outline">
                  <a
                    href={profile.resume_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open PDF
                  </a>
                </Button>
                <Button asChild>
                  <a
                    href={profile.resume_url}
                    download={profile.resume_filename || 'Alif-Mustaqim-CV.pdf'}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="h-4 w-4" />
                    Download CV
                  </a>
                </Button>
              </div>
            )}
          </div>

          {hasResume && profile.resume_url ? (
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#09090B]">
              <iframe
                src={`${profile.resume_url}#view=FitH`}
                title="Curriculum Vitae Preview"
                className="h-[520px] w-full sm:h-[620px]"
              />
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#09090B]/60 px-6 py-16 text-center">
              <FileText className="h-12 w-12 text-[#8B5CF6]/70" />
              <p className="mt-4 font-display text-base font-semibold text-[#FAFAFA]">
                CV Preview Ready
              </p>
              <p className="mt-1 max-w-md text-sm text-[#A1A1AA]">
                Once you upload a PDF resume inside the Admin Dashboard, visitors will be able to preview it inline and download it here.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
