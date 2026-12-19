import { Share2, ShieldCheck } from 'lucide-react';

export function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white py-16 lg:py-20">
        <div className="vinix-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full bg-[#DBEAFE] px-3.5 py-1 text-[12px] font-semibold text-[#1D4ED8]">
                About the Hub
              </span>
              <h1 className="mt-5 text-[34px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[44px]">
                Bridging Deep Research and Enterprise-Grade AI Delivery
              </h1>
              <p className="mt-5 max-w-xl text-[15.5px] leading-[1.7] text-[#4A5562]">
                Founded within PT. VINIX SEVEN AURUM (VINIX7), the AI Innovation Hub is a
                dedicated engineering and research division focused on turning complex machine
                learning concepts into reliable corporate infrastructure.
              </p>
            </div>

            {/* Hub Snapshot Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#041238] p-7 text-white shadow-lg sm:p-8">
                <span className="text-[11px] font-bold tracking-[0.08em] text-sky-400 uppercase">
                  Hub Snapshot 2026
                </span>
                <div className="mt-6 grid grid-cols-2 gap-6">
                  <div>
                    <div className="font-display text-[28px] font-extrabold text-[#FDC425] sm:text-[32px]">
                      1,159+
                    </div>
                    <div className="mt-1 text-[12.5px] text-slate-300">
                      Global Workforce &amp; Talent
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-[28px] font-extrabold text-white sm:text-[32px]">
                      39.8%
                    </div>
                    <div className="mt-1 text-[12.5px] text-slate-300">
                      Core Engineering Share
                    </div>
                  </div>
                </div>
                <p className="mt-6 border-t border-white/10 pt-5 text-[13px] leading-relaxed text-slate-300">
                  Headquartered in Sleman, Yogyakarta with distributed engineering nodes across
                  Southeast Asia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wide Office Banner */}
      <section className="bg-[#F8F9FF] py-14 lg:py-16">
        <div className="vinix-container">
          <div className="overflow-hidden rounded-3xl border border-slate-200/80 shadow-sm">
            <img
              src="/assets/vinix/about-team.jpg"
              alt="VINIX7 engineering and research team collaborating"
              className="h-[260px] w-full object-cover sm:h-[380px] lg:h-[420px]"
            />
          </div>

          {/* Philosophy Section */}
          <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm">
                <img
                  src="/assets/vinix/about-portrait.jpg"
                  alt="VINIX7 AI Innovation Hub leadership"
                  className="h-[360px] w-full object-cover object-top sm:h-[410px]"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <span className="text-[11.5px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
                Our Philosophy
              </span>
              <h2 className="mt-2.5 text-[30px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[36px]">
                Built for Precision, Governance, and Measurable Impact
              </h2>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#4A5562]">
                We reject black-box hype. Every AI system delivered by VINIX7 undergoes
                rigorous statistical validation, red-team security testing, and
                human-in-the-loop oversight.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
                  <ShieldCheck className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
                  <h3 className="mt-4 text-[16px] font-bold text-[#041238]">
                    Auditable Governance
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#4A5562]">
                    Full lineage tracking for training datasets, prompt guardrails, and
                    citation-backed RAG outputs.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
                  <Share2 className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
                  <h3 className="mt-4 text-[16px] font-bold text-[#041238]">
                    Academic Co-Innovation
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#4A5562]">
                    Joint research collaborations with Monash University, University of
                    Warwick, and UGM.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
