import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, FolderGit2, Layers } from 'lucide-react';
import { GithubIcon } from '@/components/icon-mapper';
import { getPublicPortfolioData, getPublishedProjectBySlug } from '@/lib/portfolio-data';
import { Navbar } from '@/components/portfolio/Navbar';
import { Footer } from '@/components/portfolio/Footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { sanitizeExternalUrl } from '@/lib/validation';

export async function generateStaticParams() {
  const data = await getPublicPortfolioData();
  return data.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { project, settings } = await getPublishedProjectBySlug(slug);
  if (!project) {
    return { title: `Project Not Found — ${settings.site_title}` };
  }
  return {
    title: `${project.title} — ${settings.site_title}`,
    description: project.short_description,
  };
}

async function ProjectDetailContent({ slug }: { slug: string }) {
  const { project, allProjects, settings, profile } =
    await getPublishedProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const safeGithub = sanitizeExternalUrl(project.github_url);
  const safeLive = sanitizeExternalUrl(project.live_url);
  const otherProjects = allProjects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Navbar fullName={profile.full_name} />

      <main className="mx-auto max-w-5xl px-4 pt-32 pb-24 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <div className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge>{project.category}</Badge>
            {project.is_featured && (
              <Badge variant="secondary">Featured Project</Badge>
            )}
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {project.short_description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {safeLive && (
              <Button asChild size="lg">
                <a href={safeLive} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              </Button>
            )}
            {safeGithub && (
              <Button asChild variant="outline" size="lg">
                <a href={safeGithub} target="_blank" rel="noopener noreferrer">
                  <GithubIcon className="h-4 w-4" />
                  Source Code
                </a>
              </Button>
            )}
          </div>
        </div>

        {/* Cover Thumbnail */}
        <div className="glass-panel mt-10 overflow-hidden rounded-3xl">
          <div className="relative aspect-[16/9] w-full bg-[#09090B]">
            {project.thumbnail_url ? (
              <Image
                src={project.thumbnail_url}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_top_right,_rgba(168,85,247,0.28),_rgba(9,9,11,0.96))] p-8 text-center">
                <FolderGit2 className="h-14 w-14 text-[#C4B5FD]/80" />
                <p className="mt-3 font-mono text-xs uppercase tracking-widest text-[#A1A1AA]">
                  {project.category}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Tech Stack & Detailed Overview */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-8">
            <h2 className="font-display text-xl font-bold text-[#FAFAFA]">
              Project Overview
            </h2>
            <div className="mt-4 whitespace-pre-line text-sm leading-7 text-[#A1A1AA] sm:text-base">
              {project.full_description || project.short_description}
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 lg:col-span-4">
            <div className="flex items-center gap-2 font-display text-base font-semibold text-[#FAFAFA]">
              <Layers className="h-4 w-4 text-[#A855F7]" />
              Tech Stack
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech_stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1.5 font-mono text-xs text-[#C4B5FD]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery */}
        {project.gallery_urls && project.gallery_urls.length > 0 && (
          <div className="mt-12">
            <h2 className="font-display text-xl font-bold text-[#FAFAFA]">
              Project Gallery
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {project.gallery_urls.map((imgUrl, index) => (
                <div
                  key={`${imgUrl}-${index}`}
                  className="glass-panel relative aspect-[16/10] overflow-hidden rounded-2xl"
                >
                  <Image
                    src={imgUrl}
                    alt={`${project.title} screenshot ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 460px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* More Projects */}
        {otherProjects.length > 0 && (
          <div className="mt-16 border-t border-white/10 pt-12">
            <h2 className="font-display text-xl font-bold text-[#FAFAFA]">
              More Projects
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {otherProjects.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <Badge>{item.category}</Badge>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#FAFAFA]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-[#A1A1AA]">
                    {item.short_description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer fullName={profile.full_name} settings={settings} />
    </div>
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#09090B]">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#8B5CF6] border-t-transparent" />
        </div>
      }
    >
      <ProjectDetailContent slug={slug} />
    </Suspense>
  );
}
