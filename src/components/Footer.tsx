import { ArrowRight } from 'lucide-react';
import type { ModalContent, PageRoute } from '../types';
import { GOVERNANCE_MODAL, PRIVACY_MODAL, ROUTE_PATHS } from '../data/hubData';
import { VinixLogo } from './VinixLogo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (content: ModalContent) => void;
}

export function Footer({ onNavigate, onOpenModal }: FooterProps) {
  const go = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#041238] text-white">
      <div className="vinix-container py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href={ROUTE_PATHS.home}
              onClick={(e) => go(e, 'home')}
              className="inline-block focus:outline-none"
              aria-label="VINIX7 Home"
            >
              <VinixLogo variant="footer" />
            </a>
            <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-slate-300">
              PT. VINIX SEVEN AURUM — AI Innovation Hub. Engineering applied artificial
              intelligence, machine learning, and enterprise automation across Southeast Asia.
            </p>
            <p className="mt-4 text-[12.5px] text-slate-400">
              Jl. Watugede No. 58, Sariharjo, Sleman, DI Yogyakarta
            </p>
          </div>

          {/* Innovation Hub Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[14px] font-bold text-white">Innovation Hub</h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-slate-300">
              <li>
                <a href={ROUTE_PATHS.home} onClick={(e) => go(e, 'home')} className="hover:text-[#FDC425] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href={ROUTE_PATHS.about} onClick={(e) => go(e, 'about')} className="hover:text-[#FDC425] transition-colors">
                  About AI Innovation
                </a>
              </li>
              <li>
                <a href={ROUTE_PATHS['vision-mission']} onClick={(e) => go(e, 'vision-mission')} className="hover:text-[#FDC425] transition-colors">
                  Vision &amp; Mission
                </a>
              </li>
              <li>
                <a href={ROUTE_PATHS.projects} onClick={(e) => go(e, 'projects')} className="hover:text-[#FDC425] transition-colors">
                  AI Projects
                </a>
              </li>
              <li>
                <a href={ROUTE_PATHS.insights} onClick={(e) => go(e, 'insights')} className="hover:text-[#FDC425] transition-colors">
                  AI Insights
                </a>
              </li>
            </ul>
          </div>

          {/* AI Capabilities Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-bold text-white">AI Capabilities</h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-slate-300">
              <li>
                <a href={ROUTE_PATHS.solutions} onClick={(e) => go(e, 'solutions')} className="hover:text-[#FDC425] transition-colors">
                  All AI Solutions
                </a>
              </li>
              <li>
                <a href={ROUTE_PATHS['ai-development']} onClick={(e) => go(e, 'ai-development')} className="hover:text-[#FDC425] transition-colors">
                  AI Development
                </a>
              </li>
              <li>
                <a href={ROUTE_PATHS['ml-analytics']} onClick={(e) => go(e, 'ml-analytics')} className="hover:text-[#FDC425] transition-colors">
                  ML &amp; Data Analytics
                </a>
              </li>
              <li>
                <a href={ROUTE_PATHS['ai-automation']} onClick={(e) => go(e, 'ai-automation')} className="hover:text-[#FDC425] transition-colors">
                  AI Automation
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <h3 className="text-[14px] font-bold text-white">Connect</h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-slate-300">
              <li>
                <a href="mailto:vinix7.idn@gmail.com" className="hover:text-white transition-colors">
                  vinix7.idn@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+6287759779655" className="hover:text-white transition-colors">
                  +62 877-5977-9655
                </a>
              </li>
              <li>Mon – Fri, 08:00 – 17:00 WIB</li>
            </ul>
            <a
              href={ROUTE_PATHS.contact}
              onClick={(e) => go(e, 'contact')}
              className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#FDC425] hover:text-[#FFE07D] transition-colors"
            >
              Contact Engineering Team
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="vinix-container flex flex-col items-start justify-between gap-3 py-5 text-[12.5px] text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 PT. VINIX SEVEN AURUM (VINIX7). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenModal(GOVERNANCE_MODAL)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              AI Governance
            </button>
            <button
              type="button"
              onClick={() => onOpenModal(PRIVACY_MODAL)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
