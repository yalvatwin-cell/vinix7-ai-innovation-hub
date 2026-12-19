import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types';
import { ROUTE_PATHS } from '../data/hubData';
import { SolutionsSubNav } from '../components/SolutionsSubNav';

interface SolutionsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function SolutionsPage({ onNavigate }: SolutionsPageProps) {
  const go = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div>
      {/* Header Band */}
      <section className="border-b border-slate-200 bg-white pt-14 pb-10 lg:pt-16">
        <div className="vinix-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-[#DBEAFE] px-3.5 py-1 text-[12px] font-semibold text-[#1D4ED8]">
                Enterprise AI Suite
              </span>
              <h1 className="mt-4 text-[34px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[42px]">
                Modular AI Solutions Engineered for Production
              </h1>
              <p className="mt-3 text-[15.5px] text-[#4A5562]">
                From custom language models to predictive analytics and automated operational
                pipelines.
              </p>
            </div>

            <a
              href={ROUTE_PATHS.contact}
              onClick={(e) => go(e, 'contact')}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#FDC425] px-5 py-3 text-[14px] font-semibold text-[#041238] transition-colors hover:bg-[#EBB318]"
            >
              Request Architecture Review
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-6">
            <SolutionsSubNav currentRoute="solutions" onNavigate={onNavigate} variant="light" />
          </div>
        </div>
      </section>

      {/* Alternating Solution Rows */}
      <section className="bg-[#F8F9FF] py-16 lg:py-20">
        <div className="vinix-container space-y-16 lg:space-y-20">
          {/* 01 */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm">
                <img
                  src="/assets/vinix/sol-ai-dev.jpg"
                  alt="AI engineer building custom LLM systems"
                  className="h-[280px] w-full object-cover sm:h-[340px]"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <span className="text-[11.5px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                01 / Custom AI Engineering
              </span>
              <h2 className="mt-3 text-[30px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[34px]">
                Artificial Intelligence Development
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4A5562]">
                Build private, citation-grounded enterprise knowledge assistants, semantic
                search engines, and custom LLM APIs tailored to your proprietary documents.
              </p>
              <a
                href={ROUTE_PATHS['ai-development']}
                onClick={(e) => go(e, 'ai-development')}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#041238] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#0D235E]"
              >
                Explore AI Development
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* 02 */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <span className="text-[11.5px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                02 / Predictive Intelligence
              </span>
              <h2 className="mt-3 text-[30px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[34px]">
                Machine Learning &amp; Data Analytics
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4A5562]">
                Transform fragmented operational databases into forecasting models, risk
                scoring engines, and executive BI dashboards built with CRISP-DM rigor.
              </p>
              <a
                href={ROUTE_PATHS['ml-analytics']}
                onClick={(e) => go(e, 'ml-analytics')}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#041238] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#0D235E]"
              >
                Explore ML &amp; Analytics
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm">
                <img
                  src="/assets/vinix/sol-ml.jpg"
                  alt="Machine learning forecasting and analytics monitor"
                  className="h-[280px] w-full object-cover sm:h-[340px]"
                />
              </div>
            </div>
          </div>

          {/* 03 */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm">
                <img
                  src="/assets/vinix/sol-auto.jpg"
                  alt="Enterprise AI operations and automation center"
                  className="h-[280px] w-full object-cover sm:h-[340px]"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <span className="text-[11.5px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                03 / Operational Velocity
              </span>
              <h2 className="mt-3 text-[30px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[34px]">
                AI Automation
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4A5562]">
                Automate invoice extraction, customer support triage, and cross-system ERP
                synchronization using resilient, human-auditable AI agents.
              </p>
              <a
                href={ROUTE_PATHS['ai-automation']}
                onClick={(e) => go(e, 'ai-automation')}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#041238] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#0D235E]"
              >
                Explore AI Automation
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
