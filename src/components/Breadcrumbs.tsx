import React from 'react';
import { ChevronRight } from 'lucide-react';
import { BreadcrumbItem } from '../utils/router';
import { AppLink } from './AppLink';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5 min-w-0">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-600 shrink-0" aria-hidden="true" />}
              {item.href && !isLast ? (
                <AppLink
                  href={item.href}
                  className="hover:text-[#9a6f26] dark:hover:text-[#e5c787] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a] rounded-sm"
                >
                  {item.label}
                </AppLink>
              ) : (
                <span aria-current="page" className="text-zinc-900 dark:text-zinc-100 font-semibold">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
