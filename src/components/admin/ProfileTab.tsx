'use client';

import { useState } from 'react';
import { Save } from 'lucide-react';
import { toast } from 'sonner';
import { saveProfileAction } from '@/app/admin/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { FileUploadField } from './FileUploadField';
import type { Profile } from '@/types/portfolio';

export function ProfileTab({ profile }: { profile: Profile }) {
  const [fullName, setFullName] = useState(profile.full_name);
  const [headline, setHeadline] = useState(profile.headline);
  const [tagline, setTagline] = useState(profile.tagline);
  const [typingPhrases, setTypingPhrases] = useState(
    profile.typing_phrases.join('\n')
  );
  const [bio, setBio] = useState(profile.bio);
  const [careerGoals, setCareerGoals] = useState(profile.career_goals);
  const [location, setLocation] = useState(profile.location);
  const [email, setEmail] = useState(profile.email);
  const [availabilityStatus, setAvailabilityStatus] = useState(
    profile.availability_status
  );
  const [avatarUrl, setAvatarUrl] = useState<string | null>(profile.avatar_url);
  const [resumeUrl, setResumeUrl] = useState<string | null>(profile.resume_url);
  const [resumeFilename, setResumeFilename] = useState<string | null>(
    profile.resume_filename
  );
  const [resumeUpdatedAt, setResumeUpdatedAt] = useState<string | null>(
    profile.resume_updated_at
  );
  const [isPublished, setIsPublished] = useState(profile.is_published);
  const [saving, setSaving] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const result = await saveProfileAction({
        id: profile.id,
        full_name: fullName,
        headline,
        tagline,
        typing_phrases: typingPhrases
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean),
        bio,
        career_goals: careerGoals,
        location,
        email,
        availability_status: availabilityStatus,
        avatar_url: avatarUrl,
        resume_url: resumeUrl,
        resume_filename: resumeFilename,
        resume_updated_at: resumeUpdatedAt,
        is_published: isPublished,
      });

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success('Profile, Hero & CV updated on public website.');
      }
    } catch {
      toast.error('Failed to save profile.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Hero &amp; Personal Identity</CardTitle>
          <CardDescription>
            Update the 3D headline, tagline, typing phrases, profile photo, and CV PDF.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="prof-name">Display Name (3D Hero Headline)</Label>
              <Input
                id="prof-name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="prof-tagline">Main Tagline</Label>
              <Input
                id="prof-tagline"
                required
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="prof-headline">Professional Role / Headline</Label>
            <Input
              id="prof-headline"
              required
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="prof-email">Contact Email</Label>
              <Input
                id="prof-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="prof-location">Location</Label>
              <Input
                id="prof-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="prof-availability">Availability Badge</Label>
              <Input
                id="prof-availability"
                value={availabilityStatus}
                onChange={(e) => setAvailabilityStatus(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="prof-typing">
              Hero Typing Animation Phrases (one per line)
            </Label>
            <Textarea
              id="prof-typing"
              rows={4}
              value={typingPhrases}
              onChange={(e) => setTypingPhrases(e.target.value)}
            />
          </div>

          <div className="grid gap-6 pt-2 md:grid-cols-2">
            <FileUploadField
              label="Profile Photo"
              bucket="profile-images"
              value={avatarUrl}
              onUploaded={(url) => setAvatarUrl(url)}
            />

            <FileUploadField
              label="Resume / CV (PDF)"
              bucket="resumes"
              value={resumeUrl}
              accept=".pdf"
              onUploaded={(url, filename) => {
                setResumeUrl(url);
                setResumeFilename(filename ?? null);
                setResumeUpdatedAt(url ? new Date().toISOString() : null);
              }}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>About Me Section</CardTitle>
          <CardDescription>
            Edit your biography and career objectives shown in the About section.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="prof-bio">Personal Introduction / Bio</Label>
            <Textarea
              id="prof-bio"
              rows={5}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="prof-goals">Interests &amp; Career Goals</Label>
            <Textarea
              id="prof-goals"
              rows={4}
              value={careerGoals}
              onChange={(e) => setCareerGoals(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#09090B]/60 p-4">
            <div>
              <p className="text-sm font-medium text-[#FAFAFA]">
                Publish Profile Publicly
              </p>
              <p className="text-xs text-[#A1A1AA]">
                Keep enabled so visitors can view your updated profile and CV.
              </p>
            </div>
            <Switch checked={isPublished} onCheckedChange={setIsPublished} />
          </div>

          <div className="flex justify-end">
            <Button type="submit" size="lg" disabled={saving}>
              <Save className="h-4 w-4" />
              {saving ? 'Saving Changes...' : 'Save Profile & CV'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
