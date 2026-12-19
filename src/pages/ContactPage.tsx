import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';

interface ContactFormState {
  fullName: string;
  workEmail: string;
  organization: string;
  focusArea: string;
  scope: string;
}

const INITIAL_FORM: ContactFormState = {
  fullName: '',
  workEmail: '',
  organization: '',
  focusArea: 'Artificial Intelligence Development (RAG)',
  scope: '',
};

const FOCUS_OPTIONS = [
  'Artificial Intelligence Development (RAG)',
  'Machine Learning & Data Analytics',
  'Enterprise AI Automation',
  'AI Governance & Security Review',
  'Research & Fellowship Partnership',
];

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<ContactFormState | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.workEmail.trim() || !form.scope.trim()) {
      setError('Please complete your full name, work email, and project scope before submitting.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.workEmail.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError(null);
    setSubmitted({ ...form });
  };

  return (
    <section className="bg-[#F8F9FF] py-16 lg:py-20">
      <div className="vinix-container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full bg-[#FDC425] px-3.5 py-1 text-[12px] font-bold text-[#041238]">
              Technical Briefing
            </span>
            <h1 className="mt-5 text-[34px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#041238] sm:text-[42px]">
              Connect with VINIX7 AI Engineers
            </h1>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#4A5562]">
              Discuss custom AI development, predictive ML models, or enterprise workflow
              automation with our team.
            </p>

            {/* Contact Info Navy Card */}
            <div className="mt-8 divide-y divide-white/10 rounded-2xl bg-[#041238] px-7 py-2 text-white shadow-lg">
              <div className="flex items-start gap-4 py-6">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                <div>
                  <h2 className="text-[15px] font-bold text-white">Headquarters</h2>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-slate-300">
                    Kolektif Coworking, Jl. Watugede No. 58, Sariharjo, Sleman, DI Yogyakarta
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-6">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                <div>
                  <h2 className="text-[15px] font-bold text-white">Enterprise Inquiries</h2>
                  <a
                    href="mailto:vinix7.idn@gmail.com"
                    className="mt-1 block text-[13.5px] text-slate-300 hover:text-[#FDC425] transition-colors"
                  >
                    vinix7.idn@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-6">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                <div>
                  <h2 className="text-[15px] font-bold text-white">Direct Line</h2>
                  <a
                    href="tel:+6287759779655"
                    className="mt-1 block text-[13.5px] text-slate-300 hover:text-[#FDC425] transition-colors"
                  >
                    +62 877-5977-9655
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Consultation Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-10">
              {submitted ? (
                <div className="py-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-[24px] font-bold text-[#041238]">
                    Consultation Request Prepared
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4A5562]">
                    Thank you, <span className="font-semibold text-[#041238]">{submitted.fullName}</span>.
                    Your inquiry regarding{' '}
                    <span className="font-semibold text-[#041238]">{submitted.focusArea}</span> is
                    ready. To send directly to our engineering leads, open your email client below.
                  </p>

                  <div className="mt-6 rounded-xl bg-[#F8F9FF] p-5 text-[13.5px] text-[#334155]">
                    <div><strong className="text-[#041238]">Organization:</strong> {submitted.organization || '—'}</div>
                    <div className="mt-1"><strong className="text-[#041238]">Work Email:</strong> {submitted.workEmail}</div>
                    <div className="mt-1"><strong className="text-[#041238]">Scope:</strong> {submitted.scope}</div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:vinix7.idn@gmail.com?subject=${encodeURIComponent(
                        `[VINIX7 AI Hub] ${submitted.focusArea} — ${submitted.organization || submitted.fullName}`
                      )}&body=${encodeURIComponent(
                        `Full Name: ${submitted.fullName}\nWork Email: ${submitted.workEmail}\nOrganization: ${submitted.organization}\nAI Focus Area: ${submitted.focusArea}\n\nProject Scope:\n${submitted.scope}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#041238] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#0D235E]"
                    >
                      <Mail className="h-4 w-4" />
                      Send via Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setForm(INITIAL_FORM);
                      }}
                      className="rounded-lg border border-slate-200 px-5 py-3 text-[14px] font-semibold text-[#041238] hover:bg-slate-50 cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-[24px] font-extrabold text-[#041238] sm:text-[26px]">
                    Request AI Architecture Consultation
                  </h2>
                  <p className="mt-1.5 text-[14px] text-[#4A5562]">
                    Our engineering leads respond within 1 business day.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                    {error && (
                      <div
                        className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-red-700"
                        role="alert"
                      >
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-[13px] font-semibold text-[#041238]"
                        >
                          Full Name
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="Enter your full name"
                          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-[14px] text-[#041238] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                          required
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="workEmail"
                          className="block text-[13px] font-semibold text-[#041238]"
                        >
                          Work Email
                        </label>
                        <input
                          id="workEmail"
                          type="email"
                          value={form.workEmail}
                          onChange={(e) => setForm({ ...form, workEmail: e.target.value })}
                          placeholder="you@company.com"
                          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-[14px] text-[#041238] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="organization"
                          className="block text-[13px] font-semibold text-[#041238]"
                        >
                          Organization
                        </label>
                        <input
                          id="organization"
                          type="text"
                          value={form.organization}
                          onChange={(e) => setForm({ ...form, organization: e.target.value })}
                          placeholder="Company or institution"
                          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-[14px] text-[#041238] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="focusArea"
                          className="block text-[13px] font-semibold text-[#041238]"
                        >
                          AI Focus Area
                        </label>
                        <select
                          id="focusArea"
                          value={form.focusArea}
                          onChange={(e) => setForm({ ...form, focusArea: e.target.value })}
                          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-[#041238] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                        >
                          {FOCUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="scope"
                        className="block text-[13px] font-semibold text-[#041238]"
                      >
                        Project Scope
                      </label>
                      <textarea
                        id="scope"
                        rows={5}
                        value={form.scope}
                        onChange={(e) => setForm({ ...form, scope: e.target.value })}
                        placeholder="Describe your data environment, integration targets, and desired timeline..."
                        className="mt-2 w-full resize-y rounded-lg border border-slate-300 bg-white px-4 py-3 text-[14px] text-[#041238] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                        required
                      />
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#041238] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#0D235E] cursor-pointer"
                      >
                        Submit Inquiry
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
