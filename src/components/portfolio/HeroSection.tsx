'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowDownRight, Download, MapPin, Sparkles, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Profile, SiteSettings } from '@/types/portfolio';

const HeroScene3D = dynamic(
  () => import('./HeroScene3D').then((mod) => mod.HeroScene3D),
  { ssr: false }
);

interface HeroSectionProps {
  profile: Profile;
  settings: SiteSettings;
}

export function HeroSection({ profile, settings }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const title3DRef = useRef<HTMLHeadingElement>(null);

  const phrases = useMemo(
    () =>
      profile.typing_phrases.length > 0
        ? profile.typing_phrases
        : ['Full-Stack Web Applications'],
    [profile.typing_phrases]
  );

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  // Typing effect
  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const currentPhrase = phrases[phraseIndex % phrases.length] ?? '';
    const typingSpeed = isDeleting ? 35 : 65;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentPhrase.length) {
          setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1400);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentPhrase.slice(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, phraseIndex, phrases, reducedMotion]);

  // GSAP 3D perspective entrance & pointer parallax for the headline
  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.from(title3DRef.current, {
        rotateX: 24,
        z: -80,
        opacity: 0,
        duration: 1.15,
        ease: 'power3.out',
      });
    }, containerRef);

    const handleMouseMove = (e: MouseEvent) => {
      if (!title3DRef.current) return;
      const xRatio = (e.clientX / window.innerWidth - 0.5) * 2;
      const yRatio = (e.clientY / window.innerHeight - 0.5) * 2;
      gsap.to(title3DRef.current, {
        rotateY: xRatio * 7,
        rotateX: -yRatio * 5,
        duration: 0.6,
        ease: 'power2.out',
        transformPerspective: 900,
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      ctx.revert();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      {/* Ambient purple background layers */}
      <div className="purple-grid-bg pointer-events-none absolute inset-0 opacity-65" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[720px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/20 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#A855F7]/12 blur-[130px]" />

      {/* 3D WebGL Scene */}
      <HeroScene3D reducedMotion={reducedMotion} />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Typography & CTA */}
          <div className="lg:col-span-8">
            <div className="hero-stagger mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B5FD]">
                <Sparkles className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
                {settings.hero_badge}
              </span>

              {settings.show_availability_badge && profile.availability_status && (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  {profile.availability_status}
                </span>
              )}
            </div>

            {/* 3D Perspective Typography Headline */}
            <div style={{ perspective: '1000px' }}>
              <h1
                ref={title3DRef}
                className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-7xl xl:text-8xl"
                style={{
                  transformStyle: 'preserve-3d',
                  textShadow:
                    '0 2px 0 rgba(139,92,246,0.45), 0 6px 24px rgba(168,85,247,0.35), 0 18px 48px rgba(0,0,0,0.85)',
                }}
              >
                <span className="text-gradient-purple block">
                  {profile.full_name}
                </span>
              </h1>
            </div>

            <p className="hero-stagger mt-6 max-w-2xl font-display text-xl font-medium text-[#FAFAFA]/90 sm:text-2xl">
              {profile.tagline}
            </p>

            {/* Typing Effect */}
            <div className="hero-stagger mt-4 flex min-h-[32px] items-center gap-2 font-mono text-sm text-[#C4B5FD] sm:text-base">
              <span className="text-[#A855F7]">&gt;_</span>
              <span>{reducedMotion ? (phrases[0] ?? '') : displayedText}</span>
              <span
                className="inline-block h-5 w-0.5 bg-[#A855F7] animate-pulse"
                aria-hidden="true"
              />
            </div>

            <p className="hero-stagger mt-5 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {profile.headline}
              {profile.location ? (
                <span className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]/90 sm:ml-3 sm:mt-0">
                  <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                  {profile.location}
                </span>
              ) : null}
            </p>

            {/* CTA Buttons */}
            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <Button asChild size="lg">
                <Link href="#projects">
                  {settings.cta_primary_text || 'Explore My Work'}
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>

              {profile.resume_url ? (
                <Button asChild variant="outline" size="lg">
                  <a
                    href={profile.resume_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {settings.cta_secondary_text || 'Download CV'}
                  </a>
                </Button>
              ) : (
                <Button asChild variant="outline" size="lg">
                  <Link href="#resume">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {settings.cta_secondary_text || 'Download CV'}
                  </Link>
                </Button>
              )}
            </div>
          </div>

          {/* Right Profile Photo Card */}
          <div className="hero-stagger flex justify-center lg:col-span-4 lg:justify-end">
            <div className="relative">
              {/* Neon glow ring */}
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#8B5CF6]/40 via-[#A855F7]/20 to-transparent blur-2xl" />

              <div className="glass-panel relative h-72 w-72 overflow-hidden rounded-[2rem] p-2.5 sm:h-80 sm:w-80">
                <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#09090B]">
                  {profile.avatar_url ? (
                    <Image
                      src={profile.avatar_url}
                      alt={profile.full_name}
                      fill
                      priority
                      sizes="(max-width: 640px) 288px, 320px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.28),_rgba(9,9,11,0.95))] p-6 text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD] shadow-[0_0_32px_rgba(139,92,246,0.3)]">
                        <User className="h-10 w-10" aria-hidden="true" />
                      </div>
                      <span className="mt-4 font-display text-lg font-bold tracking-widest text-[#FAFAFA]">
                        AM
                      </span>
                      <span className="mt-1 text-xs text-[#A1A1AA]">
                        Upload profile photo via Admin
                      </span>
                    </div>
                  )}
                </div>

                {/* Floating badge */}
                <div className="glass-panel absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl px-3.5 py-2 text-xs">
                  <span className="font-mono text-[#C4B5FD]">PORTFOLIO // 2026</span>
                  <span className="h-2 w-2 rounded-full bg-[#A855F7] shadow-[0_0_10px_#A855F7]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
