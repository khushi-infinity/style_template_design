import React from 'react';
import { Search, X } from 'lucide-react';
import { CatalogMode } from '../types/template';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  catalogMode: CatalogMode;
  onCatalogModeChange: (mode: CatalogMode) => void;
  onResetHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  catalogMode,
  onCatalogModeChange,
  onResetHome,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-[#1E1E1E] bg-[#0F0F0F]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Zone 1: Brand Mark + Wordmark */}
        <button
          type="button"
          onClick={onResetHome}
          aria-label="DesignSkills home"
          className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-[#FAFAFA] transition-opacity hover:opacity-80 whitespace-nowrap shrink-0"
        >
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center rounded-full border border-[#333333] bg-[#181818]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
          </span>
          <span>DesignSkills</span>
        </button>

        {/* Zone 2: Minimal Search Field */}
        <div className="relative flex-1 min-w-0 max-w-sm">
          <label htmlFor="directory-search" className="sr-only">
            Search website templates and design styles
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#737373]"
            aria-hidden="true"
          />
          <input
            id="directory-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search designs, templates, tags..."
            className="h-9 w-full rounded-full border border-[#242424] bg-[#161616] pl-8.5 pr-8 text-xs text-[#FAFAFA] placeholder:text-[#737373] transition-colors focus:border-[#4A4A4A] focus:bg-[#1A1A1A] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-1.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#8E8E8E] hover:bg-[#262626] hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Zone 3: Type Filter Segmented Control */}
        <div
          className="hidden sm:inline-flex items-center rounded-full border border-[#242424] bg-[#161616] p-0.5 shrink-0"
          role="tablist"
          aria-label="Filter by catalog type"
        >
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'templates', label: 'Websites' },
              { id: 'styles', label: 'Styles' },
            ] as const
          ).map((tab) => {
            const active = catalogMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCatalogModeChange(tab.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#2A2A2A] text-[#FAFAFA]'
                    : 'text-[#8E8E8E] hover:text-[#FAFAFA]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
