'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Edit2, Plus, Save } from 'lucide-react';
import { toast } from 'sonner';
import {
  deleteSocialLinkAction,
  saveSiteSettingsAction,
  upsertSocialLinkAction,
} from '@/app/admin/actions';
import { AVAILABLE_ICON_NAMES, DynamicIcon } from '@/components/icon-mapper';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { ConfirmDeleteButton } from './ConfirmDeleteButton';
import type { SiteSettings, SocialLink } from '@/types/portfolio';

export function SocialSettingsTab({
  socialLinks,
  settings,
}: {
  socialLinks: SocialLink[];
  settings: SiteSettings;
}) {
  const router = useRouter();

  // Social links modal state
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<SocialLink | null>(null);
  const [platform, setPlatform] = useState('');
  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');
  const [iconName, setIconName] = useState('Github');
  const [sortOrder, setSortOrder] = useState(0);
  const [isPublished, setIsPublished] = useState(true);
  const [savingSocial, setSavingSocial] = useState(false);

  // Site settings state
  const [siteTitle, setSiteTitle] = useState(settings.site_title);
  const [siteDesc, setSiteDesc] = useState(settings.site_description);
  const [heroBadge, setHeroBadge] = useState(settings.hero_badge);
  const [ctaPrimary, setCtaPrimary] = useState(settings.cta_primary_text);
  const [ctaSecondary, setCtaSecondary] = useState(settings.cta_secondary_text);
  const [contactHeading, setContactHeading] = useState(settings.contact_heading);
  const [contactSub, setContactSub] = useState(settings.contact_subheading);
  const [footerText, setFooterText] = useState(settings.footer_text);
  const [showAvailability, setShowAvailability] = useState(
    settings.show_availability_badge
  );
  const [savingSettings, setSavingSettings] = useState(false);

  function openCreateSocial() {
    setEditing(null);
    setPlatform('');
    setLabel('');
    setUrl('');
    setIconName('Github');
    setSortOrder(socialLinks.length + 1);
    setIsPublished(true);
    setOpen(true);
  }

  function openEditSocial(link: SocialLink) {
    setEditing(link);
    setPlatform(link.platform);
    setLabel(link.label);
    setUrl(link.url);
    setIconName(link.icon_name || 'Globe');
    setSortOrder(link.sort_order);
    setIsPublished(link.is_published);
    setOpen(true);
  }

  async function handleSaveSocial(e: React.FormEvent) {
    e.preventDefault();
    setSavingSocial(true);
    try {
      const res = await upsertSocialLinkAction({
        id: editing?.id,
        platform,
        label,
        url,
        icon_name: iconName,
        sort_order: sortOrder,
        is_published: isPublished,
      });
      if (res.error) toast.error(res.error);
      else {
        toast.success(editing ? 'Social link updated.' : 'Social link added.');
        setOpen(false);
        router.refresh();
      }
    } finally {
      setSavingSocial(false);
    }
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await saveSiteSettingsAction({
        id: settings.id,
        site_title: siteTitle,
        site_description: siteDesc,
        hero_badge: heroBadge,
        cta_primary_text: ctaPrimary,
        cta_secondary_text: ctaSecondary,
        contact_heading: contactHeading,
        contact_subheading: contactSub,
        footer_text: footerText,
        show_availability_badge: showAvailability,
        is_published: true,
      });
      if (res.error) toast.error(res.error);
      else {
        toast.success('Website settings saved.');
        router.refresh();
      }
    } finally {
      setSavingSettings(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Social Links */}
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
          <div>
            <CardTitle>Social Links</CardTitle>
            <CardDescription>
              Manage GitHub, LinkedIn, Instagram, Email, and custom social profiles.
            </CardDescription>
          </div>
          <Button type="button" onClick={openCreateSocial}>
            <Plus className="h-4 w-4" />
            Add Social Link
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {socialLinks.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#A1A1AA]">
              No social links added yet.
            </p>
          ) : (
            socialLinks.map((social) => (
              <div
                key={social.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#09090B]/70 p-4 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                    <DynamicIcon name={social.icon_name} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-[#FAFAFA]">
                        {social.label}
                      </p>
                      <Badge>{social.platform}</Badge>
                      {!social.is_published && <Badge variant="warning">Draft</Badge>}
                    </div>
                    <p className="truncate text-xs text-[#A1A1AA]">{social.url}</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => openEditSocial(social)}
                    aria-label={`Edit ${social.label}`}
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </Button>
                  <ConfirmDeleteButton
                    itemName={social.label}
                    onConfirm={async () => {
                      const res = await deleteSocialLinkAction(social.id);
                      if (res.error) toast.error(res.error);
                      else {
                        toast.success('Social link deleted.');
                        router.refresh();
                      }
                    }}
                  />
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Website Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Website Settings</CardTitle>
          <CardDescription>
            Customize SEO metadata, hero badges, CTA button text, contact headings, and footer.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveSettings} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="set-title">Site Title (SEO)</Label>
                <Input
                  id="set-title"
                  required
                  value={siteTitle}
                  onChange={(e) => setSiteTitle(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="set-badge">Hero Eyebrow Badge</Label>
                <Input
                  id="set-badge"
                  required
                  value={heroBadge}
                  onChange={(e) => setHeroBadge(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="set-desc">Site Description (SEO)</Label>
              <Textarea
                id="set-desc"
                rows={2}
                required
                value={siteDesc}
                onChange={(e) => setSiteDesc(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="set-cta1">Primary CTA Button Text</Label>
                <Input
                  id="set-cta1"
                  required
                  value={ctaPrimary}
                  onChange={(e) => setCtaPrimary(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="set-cta2">Secondary CTA Button Text</Label>
                <Input
                  id="set-cta2"
                  required
                  value={ctaSecondary}
                  onChange={(e) => setCtaSecondary(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="set-chead">Contact Section Heading</Label>
                <Input
                  id="set-chead"
                  required
                  value={contactHeading}
                  onChange={(e) => setContactHeading(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="set-footer">Footer Text</Label>
                <Input
                  id="set-footer"
                  required
                  value={footerText}
                  onChange={(e) => setFooterText(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="set-csub">Contact Section Subheading</Label>
              <Textarea
                id="set-csub"
                rows={2}
                required
                value={contactSub}
                onChange={(e) => setContactSub(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#09090B]/70 p-4">
              <div>
                <p className="text-sm font-medium text-[#FAFAFA]">
                  Show Availability Badge in Hero
                </p>
                <p className="text-xs text-[#A1A1AA]">
                  Displays your live availability status pill next to the hero badge.
                </p>
              </div>
              <Switch
                checked={showAvailability}
                onCheckedChange={setShowAvailability}
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button type="submit" size="lg" disabled={savingSettings}>
                <Save className="h-4 w-4" />
                {savingSettings ? 'Saving...' : 'Save Website Settings'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Social Link Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editing ? 'Edit Social Link' : 'Add Social Link'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveSocial} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="soc-plat">Platform</Label>
                <Input
                  id="soc-plat"
                  required
                  placeholder="GitHub"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="soc-label">Display Label</Label>
                <Input
                  id="soc-label"
                  required
                  placeholder="@alifmustaqim"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="soc-url">URL (https://... or mailto:...)</Label>
              <Input
                id="soc-url"
                required
                placeholder="https://github.com/username"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Icon</Label>
                <Select value={iconName} onValueChange={setIconName}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {AVAILABLE_ICON_NAMES.map((icon) => (
                      <SelectItem key={icon} value={icon}>
                        {icon}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="soc-order">Sort Order</Label>
                <Input
                  id="soc-order"
                  type="number"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#09090B]/70 p-3.5">
              <span className="text-sm text-[#FAFAFA]">Publish Publicly</span>
              <Switch checked={isPublished} onCheckedChange={setIsPublished} />
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={savingSocial}>
                {savingSocial ? 'Saving...' : 'Save Link'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
