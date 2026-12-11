import React, { useEffect, useRef } from 'react';
import { Columns3, LayoutGrid, Search, Shuffle, X } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  gridColumns: 3 | 4;
  onGridColumnsChange: (cols: 3 | 4) => void;
  visibleCount: number;
  onRemixSpread: () => void;
  onResetHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  gridColumns,
  onGridColumnsChange,
  visibleCount,
  onRemixSpread,
  onResetHome,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-[#DFE1DA] bg-[#F1F2EE]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1520px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={onResetHome}
          aria-label="DesignSkills home"
          className="inline-flex items-center gap-2.5 text-[#111210] transition-opacity hover:opacity-75 whitespace-nowrap shrink-0"
        >
          <span
            aria-hidden="true"
            className="grid h-6 w-6 grid-cols-2 gap-0.5 rounded-[7px] bg-[#111210] p-1"
          >
            <span className="rounded-[2px] bg-[#FFFFFF]" />
            <span className="rounded-[2px] bg-[#2B4EFF]" />
            <span className="rounded-[2px] bg-[#FFFFFF]/45" />
            <span className="rounded-[2px] bg-[#FFFFFF]" />
          </span>
          <span className="font-display text-[19px] font-medium tracking-tight">
            DesignSkills
          </span>
        </button>

        {/* Zone 2: Search */}
        <div className="relative flex-1 min-w-0 max-w-md">
          <label htmlFor="directory-search" className="sr-only">
            Search templates
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A7D74]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id="directory-search"
            type="search"
            maxLength={80}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search..."
            className="h-9 w-full rounded-full border border-[#D8DBD2] bg-[#FFFFFF] pl-9 pr-8 sm:pr-14 text-xs text-[#111210] placeholder:text-[#868980] shadow-[0_1px_2px_rgba(17,18,16,0.04)] transition-colors focus:border-[#2B4EFF] focus:outline-none"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-1.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#63665E] hover:bg-[#F1F2EE] hover:text-[#111210]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-[#E2E4DC] bg-[#F7F8F5] px-1.5 py-0.5 font-mono text-[10px] text-[#7A7D74] sm:inline-block"
            >
              ⌘K
            </kbd>
          )}
        </div>

        {/* Zone 3: Contextual Table Controls (only rendered when actionable) */}
        <div className="flex items-center gap-2 shrink-0">
          {visibleCount >= 2 && (
            <button
              type="button"
              onClick={onRemixSpread}
              aria-label="Shuffle templates"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D8DBD2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#111210] shadow-[0_1px_2px_rgba(17,18,16,0.04)] transition-colors hover:border-[#111210] whitespace-nowrap shrink-0"
            >
              <Shuffle className="h-3.5 w-3.5 text-[#2B4EFF]" aria-hidden="true" />
              <span className="hidden sm:inline">Shuffle</span>
            </button>
          )}

          {visibleCount >= 3 && (
            <div
              className="hidden xl:inline-flex items-center rounded-full border border-[#D8DBD2] bg-[#FFFFFF] p-0.5 shadow-[0_1px_2px_rgba(17,18,16,0.04)]"
              role="group"
              aria-label="Grid column density"
            >
              <button
                type="button"
                onClick={() => onGridColumnsChange(3)}
                aria-pressed={gridColumns === 3}
                aria-label="3-column gallery layout"
                className={`inline-flex h-7 w-8 items-center justify-center rounded-full transition-colors ${
                  gridColumns === 3
                    ? 'bg-[#111210] text-white'
                    : 'text-[#63665E] hover:text-[#111210]'
                }`}
              >
                <Columns3 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onGridColumnsChange(4)}
                aria-pressed={gridColumns === 4}
                aria-label="4-column gallery layout"
                className={`inline-flex h-7 w-8 items-center justify-center rounded-full transition-colors ${
                  gridColumns === 4
                    ? 'bg-[#111210] text-white'
                    : 'text-[#63665E] hover:text-[#111210]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
