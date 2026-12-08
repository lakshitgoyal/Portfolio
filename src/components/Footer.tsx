import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#060910]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <p className="text-sm text-[#94A3B8]">
          © 2026 Lakshit Goyal. Built with React.
        </p>

        <a
          href="#top"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#60A5FA] whitespace-nowrap shrink-0"
        >
          <span>Back to top</span>
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
