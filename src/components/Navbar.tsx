import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../types';
import { ROUTE_PATHS } from '../data/hubData';
import { VinixLogo } from './VinixLogo';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute; match?: PageRoute[] }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About AI', route: 'about' },
  { label: 'Vision & Mission', route: 'vision-mission' },
  {
    label: 'AI Solutions',
    route: 'solutions',
    match: ['solutions', 'ai-development', 'ml-analytics', 'ai-automation'],
  },
  { label: 'Projects', route: 'projects' },
  { label: 'Insights', route: 'insights' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (item: (typeof NAV_ITEMS)[number]) =>
    item.match ? item.match.includes(currentRoute) : currentRoute === item.route;

  const handleLinkClick = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="vinix-container flex h-[74px] items-center justify-between gap-4">
        {/* Brand */}
        <a
          href={ROUTE_PATHS.home}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center gap-3.5 whitespace-nowrap focus:outline-none"
          aria-label="VINIX7 AI Innovation Hub Home"
        >
          <VinixLogo variant="header" />
          <span className="h-5 w-px bg-slate-300" aria-hidden="true" />
          <span className="text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase sm:text-[12px]">
            AI INNOVATION HUB
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <a
                key={item.route}
                href={ROUTE_PATHS[item.route]}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`relative py-2 text-[14px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'font-semibold text-[#041238]'
                    : 'text-[#334155] hover:text-[#041238]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute right-0 -bottom-[2px] left-0 h-[2.5px] rounded-full bg-[#FDC425]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={ROUTE_PATHS.contact}
            onClick={(e) => handleLinkClick(e, 'contact')}
            className={`hidden items-center justify-center rounded-lg px-5 py-2.5 text-[14px] font-semibold transition-colors lg:inline-flex whitespace-nowrap ${
              currentRoute === 'contact'
                ? 'bg-[#FDC425] text-[#041238] hover:bg-[#EBB318]'
                : 'bg-[#041238] text-white hover:bg-[#0D235E]'
            }`}
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#041238] hover:bg-slate-50 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="vinix-container flex flex-col gap-1 py-4" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <a
                  key={item.route}
                  href={ROUTE_PATHS[item.route]}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-[15px] font-medium transition-colors ${
                    active
                      ? 'bg-[#F8F9FF] font-semibold text-[#041238] border-l-4 border-[#FDC425]'
                      : 'text-[#334155] hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3">
              <a
                href={ROUTE_PATHS.contact}
                onClick={(e) => handleLinkClick(e, 'contact')}
                className="flex w-full items-center justify-center rounded-lg bg-[#041238] px-5 py-3 text-[15px] font-semibold text-white hover:bg-[#0D235E]"
              >
                Contact Us
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
