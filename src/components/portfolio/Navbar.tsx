'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Lock, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Journey', href: '/#journey' },
  { label: 'Certificates', href: '/#certificates' },
  { label: 'Resume', href: '/#resume' },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar({ fullName }: { fullName: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled ? 'py-3' : 'py-5'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={cn(
            'flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300',
            scrolled
              ? 'glass-panel shadow-[0_8px_32px_rgba(0,0,0,0.55)]'
              : 'border border-transparent bg-transparent'
          )}
        >
          <Link
            href="/#hero"
            className="group flex items-center gap-2.5 font-display text-sm font-bold tracking-[0.16em] text-[#FAFAFA]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#A855F7]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="uppercase">{fullName}</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3.5 py-2 text-xs font-medium tracking-wide text-[#A1A1AA] transition-colors hover:bg-white/5 hover:text-[#FAFAFA]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/#contact"
              className="rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] px-4 py-2 text-xs font-semibold text-[#FAFAFA] shadow-[0_0_20px_-4px_rgba(139,92,246,0.6)] transition-all hover:brightness-110"
            >
              Let&apos;s Talk
            </Link>
            <Link
              href="/admin"
              title="Admin Dashboard"
              aria-label="Admin Dashboard"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#18181B]/70 text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#FAFAFA]"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#18181B]/80 text-[#FAFAFA] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="glass-panel mt-2 rounded-2xl p-4 shadow-2xl lg:hidden">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[#A1A1AA] transition-colors hover:bg-white/5 hover:text-[#FAFAFA]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 flex items-center gap-2 border-t border-white/10 pt-3">
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] px-4 py-2.5 text-center text-sm font-semibold text-[#FAFAFA]"
                >
                  Let&apos;s Talk
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#18181B] px-4 py-2.5 text-sm text-[#A1A1AA] hover:text-[#FAFAFA]"
                >
                  <Lock className="h-4 w-4" />
                  Admin
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
