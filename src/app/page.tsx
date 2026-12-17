import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getPublicPortfolioData } from '@/lib/portfolio-data';
import { Navbar } from '@/components/portfolio/Navbar';
import { HeroSection } from '@/components/portfolio/HeroSection';
import { AboutSection } from '@/components/portfolio/AboutSection';
import { SkillsSection } from '@/components/portfolio/SkillsSection';
import { ProjectsSection } from '@/components/portfolio/ProjectsSection';
import { ExperienceEducationSection } from '@/components/portfolio/ExperienceEducationSection';
import { CertificatesSection } from '@/components/portfolio/CertificatesSection';
import { ResumeSection } from '@/components/portfolio/ResumeSection';
import { ContactSection } from '@/components/portfolio/ContactSection';
import { Footer } from '@/components/portfolio/Footer';

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPublicPortfolioData();
  return {
    title: data.settings.site_title,
    description: data.settings.site_description,
  };
}

async function PortfolioContent() {
  const data = await getPublicPortfolioData();

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <Navbar fullName={data.profile.full_name} />
      <main>
        <HeroSection profile={data.profile} settings={data.settings} />
        <AboutSection profile={data.profile} />
        <SkillsSection skills={data.skills} />
        <ProjectsSection projects={data.projects} />
        <ExperienceEducationSection
          experiences={data.experiences}
          education={data.education}
        />
        <CertificatesSection certificates={data.certificates} />
        <ResumeSection profile={data.profile} />
        <ContactSection
          profile={data.profile}
          settings={data.settings}
          socialLinks={data.socialLinks}
        />
      </main>
      <Footer fullName={data.profile.full_name} settings={data.settings} />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#09090B]">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#8B5CF6] border-t-transparent" />
        </div>
      }
    >
      <PortfolioContent />
    </Suspense>
  );
}
