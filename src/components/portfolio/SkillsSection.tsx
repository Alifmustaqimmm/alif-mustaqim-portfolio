'use client';

import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { DynamicIcon } from '@/components/icon-mapper';
import { SectionHeader } from './SectionHeader';
import { cn } from '@/lib/utils';
import type { Skill } from '@/types/portfolio';

export function SkillsSection({ skills }: { skills: Skill[] }) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(skills.map((s) => s.category)));
    return ['All', ...unique];
  }, [skills]);

  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'All') return skills;
    return skills.filter((s) => s.category === activeCategory);
  }, [skills, activeCategory]);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-[#8B5CF6]/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Skills &amp; Technologies"
          subtitle="Core technologies and tools I use to architect, design, and ship reliable software."
        />

        {/* Category Filter */}
        {categories.length > 1 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'cursor-pointer rounded-xl px-4 py-2 text-xs font-medium transition-all sm:text-sm',
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-[#FAFAFA] shadow-[0_0_20px_-4px_rgba(139,92,246,0.55)]'
                    : 'border border-white/10 bg-[#18181B]/70 text-[#A1A1AA] hover:border-[#8B5CF6]/40 hover:text-[#FAFAFA]'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {filteredSkills.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center text-sm text-[#A1A1AA]">
            No published skills in this category yet.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((skill, idx) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
                className="glass-panel glass-panel-hover group rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#C4B5FD] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#A855F7]">
                      <DynamicIcon name={skill.icon_name} className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#FAFAFA]">
                        {skill.name}
                      </h3>
                      <p className="text-xs text-[#A1A1AA]">{skill.category}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#C4B5FD]">
                    {skill.proficiency}%
                  </span>
                </div>

                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#A855F7]"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
