'use client';

import Link from 'next/link';
import {
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  FolderGit2,
  LogOut,
  Mail,
  Settings,
  ShieldCheck,
  User,
} from 'lucide-react';
import { signOutAction } from '@/app/admin/actions';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProfileTab } from './ProfileTab';
import { SkillsTab } from './SkillsTab';
import { ProjectsTab } from './ProjectsTab';
import { ExperienceEducationTab } from './ExperienceEducationTab';
import { CertificatesTab } from './CertificatesTab';
import { SocialSettingsTab } from './SocialSettingsTab';
import { MessagesTab } from './MessagesTab';
import type {
  Certificate,
  ContactMessage,
  Education,
  Experience,
  Profile,
  Project,
  SiteSettings,
  Skill,
  SocialLink,
} from '@/types/portfolio';

interface AdminDashboardProps {
  adminEmail: string;
  profile: Profile;
  settings: SiteSettings;
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
  education: Education[];
  certificates: Certificate[];
  socialLinks: SocialLink[];
  messages: ContactMessage[];
}

export function AdminDashboardClient({
  adminEmail,
  profile,
  settings,
  skills,
  projects,
  experiences,
  education,
  certificates,
  socialLinks,
  messages,
}: AdminDashboardProps) {
  const unreadMessages = messages.filter((m) => !m.is_read).length;

  const stats = [
    {
      label: 'Published Projects',
      value: projects.filter((p) => p.is_published).length,
      total: projects.length,
      icon: FolderGit2,
    },
    {
      label: 'Skills Listed',
      value: skills.filter((s) => s.is_published).length,
      total: skills.length,
      icon: Code2,
    },
    {
      label: 'Certificates',
      value: certificates.filter((c) => c.is_published).length,
      total: certificates.length,
      icon: Award,
    },
    {
      label: 'Unread Messages',
      value: unreadMessages,
      total: messages.length,
      icon: Mail,
    },
  ];

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      <div className="purple-grid-bg pointer-events-none fixed inset-0 opacity-40" />

      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090B]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold tracking-wide text-[#FAFAFA]">
                Portfolio Admin Console
              </h1>
              <p className="text-xs text-[#A1A1AA]">Signed in as {adminEmail}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button asChild variant="outline" size="sm">
              <Link href="/" target="_blank">
                <ExternalLink className="h-3.5 w-3.5" />
                View Live Site
              </Link>
            </Button>

            <form action={signOutAction}>
              <Button type="submit" variant="secondary" size="sm">
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </Button>
            </form>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Overview Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="glass-panel rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                    {stat.label}
                  </span>
                  <Icon className="h-4 w-4 text-[#A855F7]" />
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-bold text-[#FAFAFA]">
                    {stat.value}
                  </span>
                  <span className="text-xs text-[#A1A1AA]">
                    / {stat.total} total
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Management Tabs */}
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="profile">
              <User className="h-4 w-4" />
              Profile, Hero &amp; CV
            </TabsTrigger>
            <TabsTrigger value="projects">
              <FolderGit2 className="h-4 w-4" />
              Projects
            </TabsTrigger>
            <TabsTrigger value="skills">
              <Code2 className="h-4 w-4" />
              Skills
            </TabsTrigger>
            <TabsTrigger value="journey">
              <Briefcase className="h-4 w-4" />
              Experience &amp; Education
            </TabsTrigger>
            <TabsTrigger value="certificates">
              <Award className="h-4 w-4" />
              Certificates
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="h-4 w-4" />
              Social &amp; Settings
            </TabsTrigger>
            <TabsTrigger value="messages">
              <Mail className="h-4 w-4" />
              Inbox {unreadMessages > 0 ? `(${unreadMessages})` : ''}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <ProfileTab profile={profile} />
          </TabsContent>

          <TabsContent value="projects">
            <ProjectsTab projects={projects} />
          </TabsContent>

          <TabsContent value="skills">
            <SkillsTab skills={skills} />
          </TabsContent>

          <TabsContent value="journey">
            <ExperienceEducationTab
              experiences={experiences}
              education={education}
            />
          </TabsContent>

          <TabsContent value="certificates">
            <CertificatesTab certificates={certificates} />
          </TabsContent>

          <TabsContent value="settings">
            <SocialSettingsTab socialLinks={socialLinks} settings={settings} />
          </TabsContent>

          <TabsContent value="messages">
            <MessagesTab messages={messages} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
