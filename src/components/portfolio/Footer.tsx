import Link from 'next/link';
import { Lock } from 'lucide-react';
import type { SiteSettings } from '@/types/portfolio';

export function Footer({
  fullName,
  settings,
}: {
  fullName: string;
  settings: SiteSettings;
}) {
  return (
    <footer className="border-t border-white/10 bg-[#09090B] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold tracking-wider text-[#FAFAFA]">
            {fullName}
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">{settings.footer_text}</p>
        </div>

        <div className="flex items-center gap-5 text-xs text-[#A1A1AA]">
          <Link href="/#about" className="transition-colors hover:text-[#FAFAFA]">
            About
          </Link>
          <Link href="/#projects" className="transition-colors hover:text-[#FAFAFA]">
            Projects
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-[#FAFAFA]">
            Contact
          </Link>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1 text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#C4B5FD]"
          >
            <Lock className="h-3 w-3" />
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
