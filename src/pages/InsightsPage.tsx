import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { InsightTopic, ModalContent } from '../types';
import { INSIGHT_ARTICLES } from '../data/hubData';

interface InsightsPageProps {
  onOpenModal: (content: ModalContent) => void;
}

const TOPICS: InsightTopic[] = ['All Topics', 'RAG Architecture', 'MLOps', 'Governance'];

export function InsightsPage({ onOpenModal }: InsightsPageProps) {
  const [selected, setSelected] = useState<InsightTopic>('All Topics');

  const filtered =
    selected === 'All Topics'
      ? INSIGHT_ARTICLES
      : INSIGHT_ARTICLES.filter((a) => a.topic === selected);

  const featured = filtered.find((a) => a.featured);
  const rest = filtered.filter((a) => !a.featured);

  return (
    <div>
      {/* Header + Featured Research inside White Section */}
      <section className="border-b border-slate-200 bg-white pt-14 pb-16 lg:pt-16 lg:pb-20">
        <div className="vinix-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#DBEAFE] px-3.5 py-1 text-[12px] font-semibold text-[#1D4ED8]">
                Research &amp; Briefings
              </span>
              <h1 className="mt-4 text-[34px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[42px]">
                AI Insights &amp; Articles
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter insight topics">
              {TOPICS.map((topic) => {
                const active = selected === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelected(topic)}
                    className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#041238] text-white'
                        : 'bg-[#EEF2FF] text-[#041238] hover:bg-[#DCE5FF]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Dark Navy Card */}
          {featured && (
            <div className="mt-10 overflow-hidden rounded-3xl bg-[#041238] p-6 text-white shadow-lg sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-7">
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="h-[250px] w-full object-cover sm:h-[340px]"
                    />
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center rounded-full bg-[#FDC425] px-3.5 py-1 text-[12px] font-bold text-[#041238]">
                    {featured.metaTag}
                  </span>
                  <h2 className="mt-5 text-[26px] leading-[1.2] font-extrabold text-white sm:text-[30px]">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-slate-300">
                    {featured.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenModal(featured.modal)}
                    className="mt-6 inline-flex items-center gap-2 text-[14px] font-bold text-[#FDC425] hover:text-[#FFE07D] transition-colors cursor-pointer"
                  >
                    Read Technical Paper
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="bg-[#F8F9FF] py-16 lg:py-20">
        <div className="vinix-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {rest.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <span className="text-[12px] font-semibold text-[#1D4ED8]">
                    {article.date} • {article.metaTag}
                  </span>
                  <h3 className="mt-3 text-[18px] leading-[1.35] font-bold text-[#041238]">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#4A5562]">
                    {article.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal(article.modal)}
                  className="mt-6 inline-flex w-fit text-[13.5px] font-bold text-[#001A53] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                >
                  Read Article
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
