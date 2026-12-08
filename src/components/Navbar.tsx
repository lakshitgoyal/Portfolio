import { MouseEvent, useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { downloadResumePdf, RESUME_FILENAME } from '../utils/resumeDownload';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const handleResumeDownload = (event: MouseEvent<HTMLAnchorElement>, closeMobile = false) => {
    event.preventDefault();
    if (closeMobile) setMobileOpen(false);
    void downloadResumePdf();
  };

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080C14]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-base font-bold tracking-tight text-[#F1F5F9] transition-colors hover:text-[#60A5FA] whitespace-nowrap shrink-0"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#60A5FA]'
                    : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#3B82F6] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action / mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PROFILE.resumeHref}
            download={RESUME_FILENAME}
            onClick={(e) => handleResumeDownload(e)}
            className="hidden lg:inline-flex items-center gap-2 rounded-lg bg-[#1F3864] px-4 py-2 text-sm font-medium text-[#F1F5F9] transition-colors duration-150 hover:bg-[#27467C] whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-[#F1F5F9] transition-colors hover:border-[#3B82F6]/50 hover:bg-white/[0.04] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-white/[0.08] bg-[#0B111E] px-5 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1F3864]/60 text-[#60A5FA]'
                        : 'text-[#CBD5E1] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 border-t border-white/[0.08] pt-3">
            <a
              href={PROFILE.resumeHref}
              download={RESUME_FILENAME}
              onClick={(e) => handleResumeDownload(e, true)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1F3864] px-4 py-2.5 text-sm font-medium text-[#F1F5F9] transition-colors hover:bg-[#27467C]"
            >
              <Download className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
