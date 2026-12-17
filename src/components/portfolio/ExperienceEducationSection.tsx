'use client';

import { motion } from 'motion/react';
import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { SectionHeader } from './SectionHeader';
import type { Education, Experience } from '@/types/portfolio';

export function ExperienceEducationSection({
  experiences,
  education,
}: {
  experiences: Experience[];
  education: Education[];
}) {
  return (
    <section id="journey" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Background"
          title="Experience &amp; Education"
          subtitle="Academic foundation, work milestones, and hands-on industry learning."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Experience Column */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#FAFAFA]">
                Work &amp; Internships
              </h3>
            </div>

            {experiences.length === 0 ? (
              <div className="glass-panel rounded-2xl p-6 text-sm text-[#A1A1AA]">
                No experience entries published yet.
              </div>
            ) : (
              <div className="relative space-y-6 border-l border-[#8B5CF6]/30 pl-6">
                {experiences.map((exp, idx) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="glass-panel glass-panel-hover relative rounded-2xl p-5"
                  >
                    <span
                      className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-[#09090B] bg-[#A855F7] shadow-[0_0_12px_#A855F7]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-base font-semibold text-[#FAFAFA]">
                          {exp.title}
                        </h4>
                        <p className="text-sm font-medium text-[#C4B5FD]">
                          {exp.organization}
                        </p>
                      </div>
                      <Badge variant={exp.is_current ? 'success' : 'secondary'}>
                        {exp.employment_type}
                      </Badge>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs text-[#A1A1AA]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
                        {exp.start_date} — {exp.is_current ? 'Present' : exp.end_date || 'N/A'}
                      </span>
                      {exp.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
                          {exp.location}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                      {exp.description}
                    </p>

                    {exp.highlights.length > 0 && (
                      <ul className="mt-3 space-y-1.5 text-xs text-[#A1A1AA]">
                        {exp.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Education Column */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#FAFAFA]">
                Education
              </h3>
            </div>

            {education.length === 0 ? (
              <div className="glass-panel rounded-2xl p-6 text-sm text-[#A1A1AA]">
                No education entries published yet.
              </div>
            ) : (
              <div className="relative space-y-6 border-l border-[#8B5CF6]/30 pl-6">
                {education.map((edu, idx) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="glass-panel glass-panel-hover relative rounded-2xl p-5"
                  >
                    <span
                      className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-[#09090B] bg-[#8B5CF6] shadow-[0_0_12px_#8B5CF6]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-base font-semibold text-[#FAFAFA]">
                          {edu.degree}
                        </h4>
                        <p className="text-sm font-medium text-[#C4B5FD]">
                          {edu.institution}
                        </p>
                        {edu.field_of_study && (
                          <p className="mt-0.5 text-xs text-[#A1A1AA]">
                            {edu.field_of_study}
                          </p>
                        )}
                      </div>
                      {edu.gpa && <Badge>GPA: {edu.gpa}</Badge>}
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs text-[#A1A1AA]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
                        {edu.start_date} — {edu.is_current ? 'Present' : edu.end_date || 'N/A'}
                      </span>
                      {edu.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
                          {edu.location}
                        </span>
                      )}
                    </div>

                    {edu.description && (
                      <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                        {edu.description}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
