import { ArrowUp } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';

interface FooterProps {
  profile: ProfileData;
}

export function Footer({ profile }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090909] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-[#F5F5F5]">{profile.name}</p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#A1A1AA]">
          <a href="#about" className="transition-colors hover:text-[#F5F5F5]">
            About
          </a>
          <a href="#projects" className="transition-colors hover:text-[#F5F5F5]">
            Projects
          </a>
          <a href="#contact" className="transition-colors hover:text-[#F5F5F5]">
            Contact
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] px-3 py-1.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-white/[0.24]"
            aria-label="Scroll back to top"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
