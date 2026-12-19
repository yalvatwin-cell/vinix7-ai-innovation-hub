import { ArrowLeftRight, ArrowRight, FileText, Headset } from 'lucide-react';
import type { PageRoute } from '../types';
import { AUTOMATION_MODULES, ROUTE_PATHS } from '../data/hubData';
import { SolutionsSubNav } from '../components/SolutionsSubNav';

interface AiAutomationPageProps {
  onNavigate: (route: PageRoute) => void;
}

const ICONS = {
  parsing: FileText,
  triage: Headset,
  orchestration: ArrowLeftRight,
};

export function AiAutomationPage({ onNavigate }: AiAutomationPageProps) {
  return (
    <div>
      {/* Dark Navy Hero */}
      <section className="bg-[#041238] pt-12 pb-16 text-white lg:pb-20">
        <div className="vinix-container">
          <SolutionsSubNav
            currentRoute="ai-automation"
            onNavigate={onNavigate}
            variant="dark"
          />

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="text-[11.5px] font-bold tracking-[0.08em] text-sky-400 uppercase">
                Autonomous Workflows
              </span>
              <h1 className="mt-3 text-[36px] leading-[1.1] font-extrabold tracking-[-0.02em] text-white sm:text-[44px]">
                Enterprise AI Automation
              </h1>
              <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-slate-300">
                Eliminate repetitive manual processing across finance, operations, and
                customer support with resilient API-orchestrated AI agents.
              </p>
              <a
                href={ROUTE_PATHS.contact}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#FDC425] px-6 py-3.5 text-[14.5px] font-semibold text-[#041238] transition-colors hover:bg-[#EBB318]"
              >
                Automate Operations
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/10 shadow-xl">
                <img
                  src="/assets/vinix/detail-auto.jpg"
                  alt="Enterprise AI operations center"
                  className="h-[280px] w-full object-cover sm:h-[360px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Automation Modules */}
      <section className="bg-white py-20 lg:py-24">
        <div className="vinix-container">
          <span className="text-[11.5px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
            Production Workflows
          </span>
          <h2 className="mt-2.5 text-[30px] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[36px]">
            High-Impact Automation Modules
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {AUTOMATION_MODULES.map((mod) => {
              const Icon = ICONS[mod.id as keyof typeof ICONS] ?? FileText;
              return (
                <div
                  key={mod.id}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-colors hover:border-[#1D4ED8]/40"
                >
                  <Icon className="h-6 w-6 text-[#1D4ED8]" aria-hidden="true" />
                  <h3 className="mt-5 text-[18px] font-bold text-[#041238]">{mod.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#4A5562]">
                    {mod.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
