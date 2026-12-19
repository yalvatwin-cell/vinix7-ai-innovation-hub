import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ModalContent, PageRoute } from '../types';

interface DetailModalProps {
  content: ModalContent | null;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function DetailModal({ content, onClose, onNavigate }: DetailModalProps) {
  useEffect(() => {
    if (!content) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [content, onClose]);

  if (!content) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041238]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#041238] shadow-sm ring-1 ring-slate-200 hover:bg-slate-100 cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="h-4 w-4" />
        </button>

        {content.image && (
          <div className="h-56 w-full overflow-hidden bg-[#041238]">
            <img
              src={content.image}
              alt={content.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          {content.badge && (
            <span className="inline-flex items-center rounded-full bg-[#DBEAFE] px-3 py-1 text-[12px] font-semibold text-[#1D4ED8]">
              {content.badge}
            </span>
          )}
          <h2 id="modal-title" className="mt-3 text-2xl font-bold text-[#041238]">
            {content.title}
          </h2>
          {content.subtitle && (
            <p className="mt-1.5 text-[14px] text-[#4A5562]">{content.subtitle}</p>
          )}

          {content.metrics && content.metrics.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-[#041238] p-5 text-white sm:grid-cols-3">
              {content.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-xl font-bold text-[#FDC425]">{m.value}</div>
                  <div className="mt-0.5 text-[12px] text-slate-300">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 space-y-5">
            {content.sections.map((section) => (
              <div key={section.heading}>
                <h3 className="text-[15px] font-bold text-[#041238]">{section.heading}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#4A5562]">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-[14px] font-semibold text-[#041238] hover:bg-slate-50 cursor-pointer"
            >
              Close
            </button>
            {content.actionLabel && content.actionRoute && (
              <button
                type="button"
                onClick={() => {
                  const route = content.actionRoute!;
                  onClose();
                  onNavigate(route);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#FDC425] px-5 py-2.5 text-[14px] font-semibold text-[#041238] hover:bg-[#EBB318] cursor-pointer"
              >
                {content.actionLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
