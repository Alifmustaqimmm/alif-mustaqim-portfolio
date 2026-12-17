'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, FolderGit2, Star } from 'lucide-react';
import { GithubIcon } from '@/components/icon-mapper';
import { Badge } from '@/components/ui/badge';
import { SectionHeader } from './SectionHeader';
import { sanitizeExternalUrl } from '@/lib/validation';
import { cn } from '@/lib/utils';
import type { Project } from '@/types/portfolio';

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#A855F7]/10 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="Explore interactive applications, architectural experiments, and full-stack builds."
        />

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

        {filtered.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center text-sm text-[#A1A1AA]">
            No published projects available yet. Add or publish projects in the Admin Dashboard.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((project, idx) => {
              const safeGithub = sanitizeExternalUrl(project.github_url);
              const safeLive = sanitizeExternalUrl(project.live_url);

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.08, 0.24) }}
                  className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-3xl"
                >
                  {/* Thumbnail */}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#09090B]"
                  >
                    {project.thumbnail_url ? (
                      <Image
                        src={project.thumbnail_url}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_top_right,_rgba(168,85,247,0.28),_rgba(9,9,11,0.96))] p-6 text-center">
                        <FolderGit2
                          className="h-10 w-10 text-[#C4B5FD]/80 transition-transform duration-300 group-hover:scale-110"
                          aria-hidden="true"
                        />
                        <span className="mt-2 font-mono text-xs uppercase tracking-widest text-[#A1A1AA]">
                          {project.category}
                        </span>
                      </div>
                    )}

                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <Badge>{project.category}</Badge>
                      {project.is_featured && (
                        <Badge variant="secondary" className="border-[#A855F7]/40 bg-black/60 text-[#C4B5FD]">
                          <Star className="h-3 w-3 fill-[#A855F7] text-[#A855F7]" />
                          Featured
                        </Badge>
                      )}
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <Link href={`/projects/${project.slug}`} className="group/title inline-flex items-center gap-2">
                        <h3 className="font-display text-xl font-bold text-[#FAFAFA] transition-colors group-hover/title:text-[#C4B5FD]">
                          {project.title}
                        </h3>
                        <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 group-hover/title:text-[#A855F7]" />
                      </Link>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                        {project.short_description}
                      </p>

                      {project.tech_stack.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.tech_stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-white/10 bg-[#09090B]/80 px-2.5 py-1 font-mono text-[11px] text-[#C4B5FD]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C4B5FD] transition-colors hover:text-[#FAFAFA]"
                      >
                        View Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>

                      <div className="flex items-center gap-2">
                        {safeGithub && (
                          <a
                            href={safeGithub}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#09090B]/80 px-3 py-1.5 text-xs text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#FAFAFA]"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                            Code
                          </a>
                        )}
                        {safeLive && (
                          <a
                            href={safeLive}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 px-3 py-1.5 text-xs font-medium text-[#C4B5FD] transition-colors hover:bg-[#8B5CF6]/30 hover:text-[#FAFAFA]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
