import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#090909] px-6 text-center text-[#F5F5F5]">
      <p className="font-mono text-sm text-[#3B82F6] tabular-nums">404</p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
        Page not found.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
        The route you requested does not exist on this portfolio. Return to the main showcase to
        explore projects, skills, and contact details.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:bg-[#3B82F6]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>
    </main>
  );
}
