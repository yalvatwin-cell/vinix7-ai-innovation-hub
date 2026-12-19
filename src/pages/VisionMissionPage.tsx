import { MISSION_PILLARS } from '../data/hubData';

export function VisionMissionPage() {
  return (
    <div>
      {/* Dark Navy Hero */}
      <section className="bg-[#041238] py-16 text-white lg:py-24">
        <div className="vinix-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center rounded-full bg-[#FDC425] px-3.5 py-1 text-[12px] font-bold text-[#041238]">
                2045 Strategic Vision
              </span>
              <h1 className="mt-6 text-[34px] leading-[1.1] font-extrabold tracking-[-0.02em] text-white sm:text-[44px] lg:text-[46px]">
                Empowering Sovereign AI Infrastructure &amp; Human-Centered Intelligence Across
                Indonesia
              </h1>
              <p className="mt-6 max-w-2xl text-[15.5px] leading-[1.7] text-slate-300">
                Our vision is to build trustworthy, high-precision artificial intelligence
                systems that elevate institutional productivity while cultivating the next
                generation of Southeast Asian AI engineers.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/15 bg-[#071947] p-7">
                <span className="text-[11px] font-bold tracking-[0.08em] text-sky-400 uppercase">
                  Ethical AI Charter
                </span>
                <p className="mt-4 text-[14px] leading-relaxed text-white">
                  Every model deployed through VINIX7 adheres to four non-negotiable standards:
                </p>
                <ul className="mt-4 space-y-2 text-[13px] text-slate-300">
                  <li>• Verifiable data provenance</li>
                  <li>• Zero unvalidated hallucinations</li>
                  <li>• Enterprise privacy isolation</li>
                  <li>• Measurable human oversight</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Pillars */}
      <section className="bg-white py-20 lg:py-24">
        <div className="vinix-container">
          <span className="text-[11.5px] font-bold tracking-[0.08em] text-[#1D4ED8] uppercase">
            Mission Pillars
          </span>
          <h2 className="mt-2.5 text-[30px] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[36px]">
            How We Execute Our AI Mandate
          </h2>

          <div className="mt-10 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white px-7 shadow-xs sm:px-10">
            {MISSION_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="grid grid-cols-1 items-start gap-4 py-9 md:grid-cols-12 md:items-center md:gap-8"
              >
                <div className={`font-display text-[36px] font-extrabold md:col-span-2 ${pillar.color}`}>
                  {pillar.number}
                </div>
                <h3 className="text-[20px] font-bold text-[#041238] md:col-span-4">
                  {pillar.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[#4A5562] md:col-span-6">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
