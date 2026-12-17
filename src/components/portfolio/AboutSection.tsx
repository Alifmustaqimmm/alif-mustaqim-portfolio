'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Compass, MapPin, Sparkles, Target, User } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import type { Profile } from '@/types/portfolio';

export function AboutSection({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering Ideas Into Refined Products"
          subtitle="Background, focus areas, and the principles guiding my work."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Portrait & Quick Facts */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="glass-panel glass-panel-hover overflow-hidden rounded-3xl p-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#09090B]">
                {profile.avatar_url ? (
                  <Image
                    src={profile.avatar_url}
                    alt={`${profile.full_name} portrait`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,_rgba(139,92,246,0.22),_rgba(9,9,11,0.98))] p-6 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                      <User className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <p className="mt-3 font-display text-sm font-semibold text-[#FAFAFA]">
                      {profile.full_name}
                    </p>
                    <p className="mt-1 text-xs text-[#A1A1AA]">
                      Profile photo editable in Admin Dashboard
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-[#09090B]/70 p-3.5">
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                    <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                    Location
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#FAFAFA]">
                    {profile.location || 'Indonesia'}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#09090B]/70 p-3.5">
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                    <Sparkles className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
                    Status
                  </div>
                  <p className="mt-1 truncate text-sm font-medium text-[#C4B5FD]">
                    {profile.availability_status || 'Open to Work'}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio & Career Goals */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2.5 font-display text-lg font-semibold text-[#FAFAFA]">
                <Compass className="h-5 w-5 text-[#A855F7]" aria-hidden="true" />
                Personal Introduction
              </div>
              <p className="whitespace-pre-line text-sm leading-7 text-[#A1A1AA] sm:text-base">
                {profile.bio}
              </p>
            </div>

            <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2.5 font-display text-lg font-semibold text-[#FAFAFA]">
                <Target className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />
                Focus &amp; Career Goals
              </div>
              <p className="whitespace-pre-line text-sm leading-7 text-[#A1A1AA] sm:text-base">
                {profile.career_goals}
              </p>

              {profile.typing_phrases.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {profile.typing_phrases.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 px-3 py-1.5 text-xs font-medium text-[#C4B5FD]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
