export interface Profile {
  id: string;
  full_name: string;
  headline: string;
  tagline: string;
  typing_phrases: string[];
  bio: string;
  career_goals: string;
  location: string;
  email: string;
  availability_status: string;
  avatar_url: string | null;
  resume_url: string | null;
  resume_filename: string | null;
  resume_updated_at: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  icon_name: string;
  proficiency: number;
  sort_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string;
  category: string;
  tech_stack: string[];
  thumbnail_url: string | null;
  gallery_urls: string[];
  github_url: string | null;
  live_url: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Experience {
  id: string;
  title: string;
  organization: string;
  employment_type: string;
  location: string | null;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  description: string;
  highlights: string[];
  sort_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  field_of_study: string | null;
  location: string | null;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  gpa: string | null;
  description: string;
  sort_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issue_date: string;
  credential_id: string | null;
  credential_url: string | null;
  file_url: string | null;
  file_type: 'image' | 'pdf';
  sort_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  label: string;
  url: string;
  icon_name: string;
  sort_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface SiteSettings {
  id: string;
  site_title: string;
  site_description: string;
  hero_badge: string;
  cta_primary_text: string;
  cta_secondary_text: string;
  contact_heading: string;
  contact_subheading: string;
  footer_text: string;
  show_availability_badge: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface PortfolioData {
  profile: Profile;
  settings: SiteSettings;
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
  education: Education[];
  certificates: Certificate[];
  socialLinks: SocialLink[];
  isSupabaseConfigured: boolean;
}

export type StorageBucket =
  | 'profile-images'
  | 'project-images'
  | 'certificates'
  | 'resumes';
