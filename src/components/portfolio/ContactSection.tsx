'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Mail, Send, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { DynamicIcon } from '@/components/icon-mapper';
import { SectionHeader } from './SectionHeader';
import { sanitizeExternalUrl } from '@/lib/validation';
import type { Profile, SiteSettings, SocialLink } from '@/types/portfolio';

export function ContactSection({
  profile,
  settings,
  socialLinks,
}: {
  profile: Profile;
  settings: SiteSettings;
  socialLinks: SocialLink[];
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSent(false);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender_name: name,
          sender_email: email,
          subject: subject || 'Portfolio Inquiry',
          message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || 'Failed to send message.');
        return;
      }

      if (data.fallback) {
        toast.success('Message prepared! Opening your email client as fallback.');
        const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
          subject || 'Portfolio Inquiry'
        )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
        window.location.href = mailto;
      } else {
        toast.success('Thank you! Your message has been delivered.');
      }

      setSent(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      toast.error('Network error while sending message.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-96 w-[600px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/15 blur-[150px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title={settings.contact_heading}
          subtitle={settings.contact_subheading}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels & Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#C4B5FD]">
                Direct Email
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 inline-flex items-center gap-2.5 text-base font-medium text-[#FAFAFA] transition-colors hover:text-[#C4B5FD] break-all"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#A855F7]" />
                {profile.email}
              </a>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[#C4B5FD]">
                Social Channels
              </p>
              <div className="grid gap-3">
                {socialLinks.map((social) => {
                  const safeUrl = sanitizeExternalUrl(social.url);
                  if (!safeUrl) return null;

                  return (
                    <a
                      key={social.id}
                      href={safeUrl}
                      target={safeUrl.startsWith('mailto:') ? undefined : '_blank'}
                      rel={safeUrl.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#09090B]/70 px-4 py-3 transition-all hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#C4B5FD]">
                          <DynamicIcon name={social.icon_name} className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#FAFAFA]">
                            {social.label}
                          </p>
                          <p className="text-xs text-[#A1A1AA]">{social.platform}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FAFAFA]" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Your Name</Label>
                  <Input
                    id="contact-name"
                    required
                    minLength={2}
                    maxLength={120}
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email Address</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={200}
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <Label htmlFor="contact-subject">Subject</Label>
                <Input
                  id="contact-subject"
                  required
                  minLength={2}
                  maxLength={200}
                  placeholder="Project collaboration or inquiry"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="mt-5 space-y-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={5}
                  placeholder="Tell me about your idea, timeline, or question..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                {sent ? (
                  <span className="inline-flex items-center gap-2 text-sm text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Message received!
                  </span>
                ) : (
                  <span className="text-xs text-[#A1A1AA]">
                    Usually responds within 24–48 hours.
                  </span>
                )}

                <Button type="submit" size="lg" disabled={submitting}>
                  <Send className="h-4 w-4" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
