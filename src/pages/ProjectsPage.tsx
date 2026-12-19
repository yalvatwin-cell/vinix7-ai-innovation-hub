import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ModalContent, PageRoute, ProjectCategory } from '../types';
import { CASE_STUDIES } from '../data/hubData';

interface ProjectsPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (content: ModalContent) => void;
}

const CATEGORIES: ProjectCategory[] = ['All Cases', 'RAG & LLM', 'Predictive ML', 'Automation'];

export function ProjectsPage({ onNavigate, onOpenModal }: ProjectsPageProps) {
  const [selected, setSelected] = useState<ProjectCategory>('All Cases');

  const filtered =
    selected === 'All Cases'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === selected);

  const featured = filtered.find((c) => c.featured);
  const rest = filtered.filter((c) => !c.featured);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14 lg:py-16">
        <div className="vinix-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <span className="inline-flex items-center rounded-full bg-[#DBEAFE] px-3.5 py-1 text-[12px] font-semibold text-[#1D4ED8]">
                Deployed Intelligence
              </span>
              <h1 className="mt-4 text-[34px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[42px]">
                AI Projects &amp; Case Studies
              </h1>
              <p className="mt-3 text-[15.5px] text-[#4A5562]">
                Real-world machine learning, RAG knowledge engines, and enterprise automation
                systems built by VINIX7.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter case studies">
              {CATEGORIES.map((cat) => {
                const active = selected === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelected(cat)}
                    className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#041238] text-white'
                        : 'bg-[#EEF2FF] text-[#041238] hover:bg-[#DCE5FF]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="bg-[#F8F9FF] py-16 lg:py-20">
        <div className="vinix-container space-y-8">
          {/* Featured Dark Navy Case Study Card */}
          {featured && (
            <div className="overflow-hidden rounded-3xl bg-[#041238] text-white shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="h-[280px] w-full object-cover sm:h-[380px] lg:h-full"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-5 lg:p-11">
                  <div>
                    <span className="inline-flex items-center rounded-full bg-[#FDC425] px-3.5 py-1 text-[12px] font-bold text-[#041238]">
                      {featured.tagLabel}
                    </span>
                    <h2 className="mt-5 text-[28px] leading-[1.18] font-extrabold text-white sm:text-[32px]">
                      {featured.title}
                    </h2>
                    <p className="mt-4 text-[14.5px] leading-relaxed text-slate-300">
                      {featured.summary}
                    </p>

                    {featured.metrics && (
                      <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6">
                        {featured.metrics.map((m, idx) => (
                          <div key={m.label}>
                            <div
                              className={`font-display text-[22px] font-extrabold ${
                                idx === 0 ? 'text-[#FDC425]' : 'text-sky-400'
                              }`}
                            >
                              {m.value}
                            </div>
                            <div className="mt-0.5 text-[12px] text-slate-300">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenModal(featured.modal)}
                      className="mt-7 inline-flex items-center gap-2 text-[14px] font-bold text-[#FDC425] hover:text-[#FFE07D] transition-colors cursor-pointer"
                    >
                      Request Technical Brief
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Secondary Case Study Cards */}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {rest.map((study) => (
                <article
                  key={study.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="h-[230px] overflow-hidden bg-slate-100 sm:h-[260px]">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                        {study.tagLabel}
                      </span>
                      <h3 className="mt-2.5 text-[21px] font-bold text-[#041238]">
                        {study.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#4A5562]">
                        {study.summary}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onOpenModal(study.modal)}
                        className="text-[13.5px] font-bold text-[#001A53] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                      >
                        View Architecture
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('contact')}
                        className="text-[13px] font-medium text-slate-500 hover:text-[#041238] transition-colors cursor-pointer"
                      >
                        Inquire →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
