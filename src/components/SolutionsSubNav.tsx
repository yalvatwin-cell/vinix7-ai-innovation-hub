import type { PageRoute } from '../types';
import { ROUTE_PATHS } from '../data/hubData';

interface SolutionsSubNavProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  variant?: 'light' | 'dark';
}

const TABS: { label: string; route: PageRoute }[] = [
  { label: 'All AI Solutions', route: 'solutions' },
  { label: 'Artificial Intelligence Development', route: 'ai-development' },
  { label: 'Machine Learning & Data Analytics', route: 'ml-analytics' },
  { label: 'AI Automation', route: 'ai-automation' },
];

export function SolutionsSubNav({
  currentRoute,
  onNavigate,
  variant = 'light',
}: SolutionsSubNavProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label="AI Solutions Navigation">
      {TABS.map((tab) => {
        const active = currentRoute === tab.route;
        let classes =
          'inline-flex items-center rounded-full px-4 py-2 text-[13px] font-semibold transition-colors whitespace-nowrap ';

        if (variant === 'dark') {
          classes += active
            ? 'bg-[#FDC425] text-[#041238]'
            : 'border border-white/15 bg-[#0A1E4E] text-slate-200 hover:bg-[#102B6C]';
        } else {
          classes += active
            ? 'bg-[#041238] text-white'
            : 'bg-[#EEF2FF] text-[#041238] hover:bg-[#DCE5FF]';
        }

        return (
          <a
            key={tab.route}
            href={ROUTE_PATHS[tab.route]}
            role="tab"
            aria-selected={active}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(tab.route);
            }}
            className={classes}
          >
            {tab.label}
          </a>
        );
      })}
    </div>
  );
}
