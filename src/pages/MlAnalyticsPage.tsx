import type { PageRoute } from '../types';
import { ANALYTICS_STACK } from '../data/hubData';
import { SolutionsSubNav } from '../components/SolutionsSubNav';

interface MlAnalyticsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function MlAnalyticsPage({ onNavigate }: MlAnalyticsPageProps) {
  return (
    <div>
      {/* Light Hero */}
      <section className="bg-white pt-12 pb-16 lg:pb-20">
        <div className="vinix-container">
          <SolutionsSubNav
            currentRoute="ml-analytics"
            onNavigate={onNavigate}
            variant="light"
          />

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full bg-[#DBEAFE] px-3.5 py-1 text-[12px] font-semibold text-[#1D4ED8]">
                CRISP-DM &amp; Forecasting
              </span>
              <h1 className="mt-4 text-[36px] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[44px]">
                Machine Learning &amp; Data Analytics
              </h1>
              <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-[#4A5562]">
                Statistical rigor meets executive clarity. We build predictive models, anomaly
                detection engines, and Power BI / Looker Studio telemetry dashboards.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-5 border-t border-slate-200 pt-6">
                <div>
                  <div className="font-display text-[22px] font-extrabold text-[#041238] sm:text-[24px]">
                    11,338
                  </div>
                  <div className="mt-1 text-[12px] text-slate-500">Records Analyzed</div>
                </div>
                <div>
                  <div className="font-display text-[22px] font-extrabold text-[#1D4ED8] sm:text-[24px]">
                    93.3%
                  </div>
                  <div className="mt-1 text-[12px] text-slate-500">Validation Score</div>
                </div>
                <div>
                  <div className="font-display text-[22px] font-extrabold text-[#041238] sm:text-[24px]">
                    Real-Time
                  </div>
                  <div className="mt-1 text-[12px] text-slate-500">BI Telemetry</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm">
                <img
                  src="/assets/vinix/detail-ml.jpg"
                  alt="Predictive analytics and forecasting dashboard"
                  className="h-[280px] w-full object-cover sm:h-[360px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Telemetry Chart & Methodology */}
      <section className="bg-[#F8F9FF] py-20 lg:py-24">
        <div className="vinix-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Dark Telemetry Chart Card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-[#041238] p-7 text-white shadow-xl sm:p-10">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-[11px] font-bold tracking-[0.08em] text-sky-400 uppercase">
                      Model Performance Telemetry
                    </span>
                    <h2 className="mt-2 max-w-sm text-[22px] leading-snug font-bold text-white sm:text-[24px]">
                      Forecasting Accuracy Across Production Batches
                    </h2>
                  </div>
                  <span className="inline-flex shrink-0 items-center rounded-full bg-[#FDC425] px-4 py-1.5 text-[13px] font-bold text-[#041238]">
                    R² = 0.94
                  </span>
                </div>

                {/* SVG Line Chart matching Figma */}
                <div className="mt-8">
                  <svg
                    viewBox="0 0 560 190"
                    className="h-[190px] w-full"
                    role="img"
                    aria-label="Forecasting accuracy comparison chart showing Tuned Ensemble Model outperforming Baseline Regression"
                  >
                    {[30, 75, 120, 165].map((y) => (
                      <line
                        key={y}
                        x1="12"
                        y1={y}
                        x2="548"
                        y2={y}
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="1"
                      />
                    ))}
                    {/* Baseline Regression Dashed Amber */}
                    <polyline
                      fill="none"
                      stroke="#FDC425"
                      strokeWidth="2.5"
                      strokeDasharray="6 6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points="24,158 115,134 210,122 300,104 420,82 536,64"
                    />
                    {/* Tuned Ensemble Model Solid Blue */}
                    <polyline
                      fill="none"
                      stroke="#60A5FA"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points="24,148 115,121 210,109 300,88 420,58 536,44"
                    />
                    <circle cx="300" cy="88" r="5" fill="#FDC425" />
                    <circle cx="536" cy="44" r="5" fill="#60A5FA" />
                  </svg>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-6 text-[12.5px] text-slate-300">
                  <div className="flex items-center gap-2">
                    <span className="h-0.5 w-4 rounded bg-[#60A5FA]" aria-hidden="true" />
                    Tuned Ensemble Model
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-0.5 w-4 rounded bg-[#FDC425]" aria-hidden="true" />
                    Baseline Regression
                  </div>
                </div>
              </div>
            </div>

            {/* Methodology Stack */}
            <div className="lg:col-span-5">
              <h2 className="text-[28px] leading-[1.2] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[32px]">
                Structured Analytics Methodology
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4A5562]">
                Every dataset passes through Exploratory Data Analysis (EDA), feature
                engineering, cross-validation, and executive visualization.
              </p>

              <div className="mt-7 space-y-3.5">
                {ANALYTICS_STACK.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-4 rounded-xl border border-slate-200/90 bg-white px-5 py-4 shadow-xs"
                  >
                    <span className="text-[14.5px] font-bold text-[#041238]">{item.name}</span>
                    <span className="shrink-0 text-[12.5px] font-semibold text-[#1D4ED8]">
                      {item.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
