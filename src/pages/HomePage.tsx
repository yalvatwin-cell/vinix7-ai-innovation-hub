import { ArrowRight, BrainCircuit, GitBranch, TrendingUp } from 'lucide-react';
import type { PageRoute } from '../types';
import { NETWORK_PARTNERS, ROUTE_PATHS } from '../data/hubData';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const go = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div>
      {/* 1. Hero Section — Dark Navy */}
      <section className="bg-[#041238] text-white">
        <div className="vinix-container py-16 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full bg-[#FDC425] px-3.5 py-1 text-[11px] font-bold tracking-[0.04em] text-[#041238] uppercase">
                  PT. VINIX SEVEN AURUM
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[12px] font-medium text-sky-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                  Enterprise AI Lab
                </span>
              </div>

              <h1 className="mt-6 text-[36px] leading-[1.08] font-extrabold tracking-[-0.02em] text-white sm:text-[48px] lg:text-[52px]">
                Engineering Applied Intelligence for Modern Enterprise
              </h1>

              <p className="mt-6 max-w-xl text-[16px] leading-[1.65] text-slate-300 sm:text-[17px]">
                The VINIX7 AI Innovation Hub unites applied machine learning research,
                enterprise automation, and production-grade AI engineering to help
                organizations make faster, verifiable decisions.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={ROUTE_PATHS.solutions}
                  onClick={(e) => go(e, 'solutions')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FDC425] px-6 py-3.5 text-[14.5px] font-semibold text-[#041238] transition-colors hover:bg-[#EBB318]"
                >
                  Explore AI Solutions
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={ROUTE_PATHS.projects}
                  onClick={(e) => go(e, 'projects')}
                  className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-white/5 px-6 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  View Case Studies
                </a>
              </div>

              {/* Hero Metrics */}
              <div className="mt-12 grid grid-cols-3 gap-5 border-t border-white/10 pt-8 sm:gap-8">
                <div>
                  <div className="font-display text-[22px] font-extrabold text-[#FDC425] sm:text-[26px]">
                    11,338+
                  </div>
                  <div className="mt-1 text-[11.5px] text-slate-300 sm:text-[12.5px]">
                    Production Records Modeled
                  </div>
                </div>
                <div>
                  <div className="font-display text-[22px] font-extrabold text-sky-400 sm:text-[26px]">
                    99.94%
                  </div>
                  <div className="mt-1 text-[11.5px] text-slate-300 sm:text-[12.5px]">
                    Inference API Uptime
                  </div>
                </div>
                <div>
                  <div className="font-display text-[22px] font-extrabold text-white sm:text-[26px]">
                    68%
                  </div>
                  <div className="mt-1 text-[11.5px] text-slate-300 sm:text-[12.5px]">
                    Faster Knowledge Retrieval
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual + Pipeline Status Card */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0A1E4E] shadow-2xl">
                <img
                  src="/assets/vinix/hero-lab.jpg"
                  alt="VINIX7 AI Innovation Hub engineering lab"
                  className="h-[300px] w-full object-cover sm:h-[370px]"
                />
              </div>

              {/* Neural Pipeline Status Card */}
              <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/15 bg-[#071947] p-5 sm:flex-row sm:items-center">
                <div className="max-w-sm">
                  <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.06em] uppercase">
                    <span className="text-sky-400">NEURAL PIPELINE STATUS</span>
                    <span className="text-[#FDC425]">• Active</span>
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-300">
                    Multi-model RAG &amp; Predictive Telemetry across Jakarta &amp; Yogyakarta nodes.
                  </p>
                </div>

                {/* Sparkline SVG matching Figma */}
                <svg
                  viewBox="0 0 180 48"
                  className="h-12 w-full max-w-[180px] shrink-0"
                  role="img"
                  aria-label="Neural pipeline throughput trend"
                >
                  <line
                    x1="6"
                    y1="40"
                    x2="174"
                    y2="40"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                  />
                  <polyline
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points="8,36 42,27 78,31 114,21 142,23 170,11"
                  />
                  <circle cx="8" cy="36" r="3" fill="#60A5FA" />
                  <circle cx="78" cy="31" r="3" fill="#60A5FA" />
                  <circle cx="114" cy="21" r="3.5" fill="#FDC425" />
                  <circle cx="170" cy="11" r="3.5" fill="#FDC425" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Research & Industry Network Bar */}
      <section className="border-b border-slate-200 bg-white">
        <div className="vinix-container py-9">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <span className="shrink-0 text-[11px] font-bold tracking-[0.09em] text-slate-500 uppercase">
              Research &amp; Industry Network
            </span>
            <div className="grid w-full grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 lg:flex lg:w-auto lg:flex-nowrap lg:items-center lg:gap-12">
              {NETWORK_PARTNERS.map((partner) => (
                <span
                  key={partner}
                  className="font-display text-[15px] font-bold leading-snug text-[#041238] sm:max-w-[130px]"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Specialized AI Engineering Practices */}
      <section className="bg-[#F8F9FF] py-20 lg:py-24">
        <div className="vinix-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-[11.5px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                Core Architecture
              </span>
              <h2 className="mt-2.5 max-w-lg text-[32px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[38px]">
                Three Specialized AI Engineering Practices
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#4A5562]">
                Every engagement is built on transparent data pipelines, auditable model
                performance, and measurable business ROI.
              </p>
            </div>
            <a
              href={ROUTE_PATHS.solutions}
              onClick={(e) => go(e, 'solutions')}
              className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-bold text-[#001A53] hover:text-[#1D4ED8] transition-colors"
            >
              All AI Solutions
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Practice 01 — Large Left Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs lg:col-span-7 lg:p-9">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center rounded-full bg-[#DBEAFE] px-3.5 py-1 text-[12px] font-semibold text-[#1D4ED8]">
                    01 • Applied Intelligence
                  </span>
                  <BrainCircuit className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-[24px] font-bold tracking-[-0.015em] text-[#041238] sm:text-[26px]">
                  Artificial Intelligence Development
                </h3>
                <p className="mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-[#4A5562]">
                  Custom LLM integration, Retrieval-Augmented Generation (RAG) knowledge
                  engines, and domain-specific AI assistants engineered for strict enterprise
                  data governance.
                </p>

                <div className="mt-6 overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
                  <img
                    src="/assets/vinix/ai-dev-nodes.jpg"
                    alt="Connected AI neural node architecture"
                    className="h-[195px] w-full object-cover sm:h-[220px]"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <span className="text-[12.5px] font-medium text-slate-500">
                  RAG • Vector Search • Guardrails
                </span>
                <a
                  href={ROUTE_PATHS['ai-development']}
                  onClick={(e) => go(e, 'ai-development')}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#001A53] hover:text-[#1D4ED8] transition-colors"
                >
                  Explore AI Development
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Stack: Practice 02 (Navy) & Practice 03 (White) */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {/* Practice 02 */}
              <div className="flex flex-1 flex-col justify-between rounded-2xl bg-[#001A53] p-7 text-white shadow-sm lg:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center rounded-full bg-[#FDC425] px-3.5 py-1 text-[12px] font-bold text-[#041238]">
                      02 • Predictive Systems
                    </span>
                    <TrendingUp className="h-5 w-5 text-[#FDC425]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-[21px] font-bold tracking-[-0.015em] text-white">
                    Machine Learning &amp; Data Analytics
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-slate-300">
                    End-to-end CRISP-DM modeling, forecasting pipelines, and executive BI
                    dashboards turning raw operational records into clarity.
                  </p>
                </div>

                <a
                  href={ROUTE_PATHS['ml-analytics']}
                  onClick={(e) => go(e, 'ml-analytics')}
                  className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#FDC425] hover:text-[#FFE07D] transition-colors"
                >
                  Explore ML &amp; Analytics
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* Practice 03 */}
              <div className="flex flex-1 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs lg:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center rounded-full bg-[#DBEAFE] px-3.5 py-1 text-[12px] font-semibold text-[#1D4ED8]">
                      03 • Process Velocity
                    </span>
                    <GitBranch className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-[21px] font-bold tracking-[-0.015em] text-[#041238]">
                    AI Automation
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#4A5562]">
                    Intelligent document extraction, automated ticket routing, and API-first
                    workflow orchestration that eliminate manual bottlenecks.
                  </p>
                </div>

                <a
                  href={ROUTE_PATHS['ai-automation']}
                  onClick={(e) => go(e, 'ai-automation')}
                  className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#001A53] hover:text-[#1D4ED8] transition-colors"
                >
                  Explore AI Automation
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Deployment */}
      <section className="bg-white py-20 lg:py-24">
        <div className="vinix-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm">
                <img
                  src="/assets/vinix/featured-monitor.jpg"
                  alt="Jabodetabek Real Estate Valuation analytics monitor"
                  className="h-[290px] w-full object-cover sm:h-[370px]"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full bg-[#DBEAFE] px-3.5 py-1 text-[12px] font-semibold text-[#1D4ED8]">
                Featured Deployment
              </span>
              <h2 className="mt-4 text-[30px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[36px]">
                Jabodetabek Real Estate Valuation &amp; RAG Intelligence
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4A5562]">
                Combining statistical modeling across 11,338 property listings with an internal
                RAG query assistant, enabling analysts to benchmark market pricing drivers in
                seconds.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-slate-200 pt-6">
                <div>
                  <div className="font-display text-[26px] font-extrabold text-[#041238]">
                    93.3%
                  </div>
                  <div className="mt-1 text-[12.5px] text-slate-500">
                    Model Validation Benchmark
                  </div>
                </div>
                <div>
                  <div className="font-display text-[26px] font-extrabold text-[#1D4ED8]">
                    &lt; 1.2s
                  </div>
                  <div className="mt-1 text-[12.5px] text-slate-500">
                    Average RAG Response Latency
                  </div>
                </div>
              </div>

              <a
                href={ROUTE_PATHS.projects}
                onClick={(e) => go(e, 'projects')}
                className="mt-7 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#001A53] hover:text-[#1D4ED8] transition-colors"
              >
                Inspect All AI Case Studies
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA Banner */}
      <section className="bg-[#F8F9FF] py-16 lg:py-20">
        <div className="vinix-container">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-[#041238] px-8 py-12 text-white shadow-lg sm:px-12 lg:flex-row lg:items-center lg:px-14 lg:py-16">
            <div className="max-w-2xl">
              <span className="text-[11.5px] font-bold tracking-[0.08em] text-sky-400 uppercase">
                Start a Technical Discovery
              </span>
              <h2 className="mt-3 text-[28px] leading-[1.18] font-extrabold tracking-[-0.02em] text-white sm:text-[36px]">
                Ready to Deploy Verified AI in Your Organization?
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                Schedule an architecture briefing with our AI engineers and data scientists in
                Jakarta or Yogyakarta.
              </p>
            </div>

            <a
              href={ROUTE_PATHS.contact}
              onClick={(e) => go(e, 'contact')}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#FDC425] px-6 py-3.5 text-[14.5px] font-semibold text-[#041238] transition-colors hover:bg-[#EBB318]"
            >
              Schedule Briefing
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
