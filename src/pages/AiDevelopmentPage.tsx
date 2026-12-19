import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types';
import { RAG_LAYERS, ROUTE_PATHS } from '../data/hubData';
import { SolutionsSubNav } from '../components/SolutionsSubNav';

interface AiDevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AiDevelopmentPage({ onNavigate }: AiDevelopmentPageProps) {
  return (
    <div>
      {/* Dark Navy Hero */}
      <section className="bg-[#041238] pt-12 pb-16 text-white lg:pb-20">
        <div className="vinix-container">
          <SolutionsSubNav
            currentRoute="ai-development"
            onNavigate={onNavigate}
            variant="dark"
          />

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="text-[11.5px] font-bold tracking-[0.08em] text-sky-400 uppercase">
                Custom LLM &amp; RAG Systems
              </span>
              <h1 className="mt-3 text-[36px] leading-[1.1] font-extrabold tracking-[-0.02em] text-white sm:text-[44px]">
                Artificial Intelligence Development
              </h1>
              <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-slate-300">
                We engineer private enterprise AI assistants, semantic vector search, and
                domain-tuned inference APIs designed for zero data leakage and verifiable
                accuracy.
              </p>
              <a
                href={ROUTE_PATHS.contact}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#FDC425] px-6 py-3.5 text-[14.5px] font-semibold text-[#041238] transition-colors hover:bg-[#EBB318]"
              >
                Build Custom AI
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/10 shadow-xl">
                <img
                  src="/assets/vinix/detail-ai-dev.jpg"
                  alt="Custom LLM and RAG neural network nodes"
                  className="h-[280px] w-full object-cover sm:h-[360px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RAG Reference Architecture */}
      <section className="bg-white py-20 lg:py-24">
        <div className="vinix-container">
          <span className="text-[11.5px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
            Reference Architecture
          </span>
          <h2 className="mt-2.5 max-w-xl text-[30px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[36px]">
            Retrieval-Augmented Generation (RAG) Stack
          </h2>
          <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-[#4A5562]">
            Structured four-layer pipeline connecting your private knowledge base to
            deterministic, citation-backed responses.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RAG_LAYERS.map((item) => (
              <div
                key={item.layer}
                className={
                  item.dark
                    ? 'rounded-2xl bg-[#001A53] p-7 text-white shadow-sm'
                    : 'rounded-2xl border border-slate-200 bg-white p-7 shadow-xs'
                }
              >
                <span
                  className={`text-[11px] font-bold tracking-[0.08em] uppercase ${
                    item.dark ? 'text-[#FDC425]' : 'text-[#1D4ED8]'
                  }`}
                >
                  {item.layer}
                </span>
                <h3
                  className={`mt-3 text-[18px] font-bold ${
                    item.dark ? 'text-white' : 'text-[#041238]'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2.5 text-[13.5px] leading-relaxed ${
                    item.dark ? 'text-slate-300' : 'text-[#4A5562]'
                  }`}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
