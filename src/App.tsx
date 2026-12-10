import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, SearchX } from 'lucide-react';
import { SEED_SKILLS } from './data/skills';
import { SEED_TEMPLATES } from './data/templates';
import { CatalogMode } from './types/template';
import {
  CatalogItem,
  UNIFIED_CATEGORIES,
  UnifiedCategory,
  buildUnifiedCatalog,
  filterCatalogItems,
  getSimilarCatalogItems,
} from './utils/catalogUtils';
import {
  copyTextToClipboard,
  triggerMarkdownDownload,
} from './utils/browserActions';
import { Header } from './components/Header';
import { GalleryCard } from './components/GalleryCard';
import { SpotlightModal } from './components/SpotlightModal';
import { Toast, ToastMessage } from './components/Toast';

const DOCK_CATEGORIES = UNIFIED_CATEGORIES.filter((c) => c !== 'All');

export default function App() {
  const [catalogMode, setCatalogMode] = useState<CatalogMode>('all');
  const [selectedCategory, setSelectedCategory] =
    useState<UnifiedCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [gridColumns, setGridColumns] = useState<3 | 4>(3);
  const [spreadSeed, setSpreadSeed] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const allItems = useMemo(
    () => buildUnifiedCatalog(SEED_TEMPLATES, SEED_SKILLS),
    []
  );

  const showToast = useCallback((text: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), text });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const visibleItems = useMemo(
    () =>
      filterCatalogItems(allItems, {
        mode: catalogMode,
        category: selectedCategory,
        query: searchQuery,
        sortBy: 'curated',
        columns: gridColumns,
        spreadSeed,
      }),
    [
      allItems,
      catalogMode,
      selectedCategory,
      searchQuery,
      gridColumns,
      spreadSeed,
    ]
  );

  const activeEntry = useMemo(
    () =>
      activeId ? allItems.find((item) => item.id === activeId) ?? null : null,
    [allItems, activeId]
  );

  const navigationPool = useMemo(() => {
    if (!activeEntry) return visibleItems;
    const isInVisible = visibleItems.some((item) => item.id === activeEntry.id);
    return isInVisible ? visibleItems : allItems;
  }, [activeEntry, visibleItems, allItems]);

  const activeIndex = useMemo(
    () =>
      activeEntry
        ? navigationPool.findIndex((item) => item.id === activeEntry.id)
        : -1,
    [activeEntry, navigationPool]
  );

  const handlePrevSpecimen = useCallback(() => {
    if (navigationPool.length <= 1 || activeIndex < 0) return;
    const prevIdx =
      (activeIndex - 1 + navigationPool.length) % navigationPool.length;
    setActiveId(navigationPool[prevIdx].id);
  }, [navigationPool, activeIndex]);

  const handleNextSpecimen = useCallback(() => {
    if (navigationPool.length <= 1 || activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % navigationPool.length;
    setActiveId(navigationPool[nextIdx].id);
  }, [navigationPool, activeIndex]);

  const similarItems = useMemo(
    () => (activeEntry ? getSimilarCatalogItems(activeEntry, allItems, 4) : []),
    [activeEntry, allItems]
  );

  const handleCopyText = useCallback(
    async (text: string, successMessage: string) => {
      const ok = await copyTextToClipboard(text);
      showToast(
        ok
          ? successMessage
          : 'Clipboard unavailable — select and copy manually.'
      );
    },
    [showToast]
  );

  const handleDownloadMarkdown = useCallback(
    (entry: CatalogItem) => {
      const filename =
        entry.kind === 'template'
          ? `${entry.slug}-template-SKILL.md`
          : `${entry.slug}-SKILL.md`;
      triggerMarkdownDownload(filename, entry.item.skillMarkdown);
      showToast(`Downloaded ${filename}`);
    },
    [showToast]
  );

  const handleResetFilters = useCallback(() => {
    setCatalogMode('all');
    setSelectedCategory('All');
    setSearchQuery('');
    setSpreadSeed(0);
  }, []);

  const handleRemixSpread = useCallback(() => {
    setSpreadSeed((prev) => prev + 1);
    showToast('Remixed card spread for visual variety');
  }, [showToast]);

  const isAllSelected = catalogMode === 'all' && selectedCategory === 'All';

  return (
    <div className="studio-mat-bg min-h-screen text-[#111210] flex flex-col">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        gridColumns={gridColumns}
        onGridColumnsChange={setGridColumns}
        onRemixSpread={handleRemixSpread}
        onResetHome={() => {
          handleResetFilters();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Main Physical Specimen Light-Table Grid */}
      <main className="mx-auto w-full max-w-[1520px] flex-1 px-4 pt-6 pb-28 sm:px-6 sm:pt-7 lg:px-8">
        {visibleItems.length === 0 ? (
          <section
            data-testid="empty-directory-state"
            className="specimen-card mx-auto mt-12 flex max-w-md flex-col items-center justify-center rounded-[24px] px-6 py-14 text-center"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DFE1DA] bg-[#F7F8F5] text-[#63665E]">
              <SearchX className="h-5 w-5" aria-hidden="true" />
            </div>
            <h1 className="mt-4 font-display text-2xl text-[#111210]">
              No matching specimens
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-[#63665E]">
              Try another keyword or clear your active filter in the studio dock.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-full bg-[#2B4EFF] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1E3EE0]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          </section>
        ) : (
          <div
            data-testid="gallery-grid"
            data-columns={gridColumns}
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${
              gridColumns === 4
                ? 'gap-5 xl:grid-cols-4'
                : 'gap-6 lg:gap-7 xl:grid-cols-3'
            }`}
          >
            {visibleItems.map((entry, idx) => (
              <GalleryCard
                key={entry.id}
                entry={entry}
                index={idx}
                onOpenPreview={(item) => setActiveId(item.id)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Quiet Studio Footer (padded cleanly above the floating dock) */}
      <footer className="border-t border-[#DFE1DA] bg-[#F1F2EE]/80 pb-20">
        <div className="mx-auto flex max-w-[1520px] flex-col gap-2 px-4 py-6 text-xs text-[#63665E] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            <span className="font-semibold text-[#111210]">DesignSkills</span> ·
            Curated website templates &amp; frontend design systems.
          </p>
          <p className="font-mono text-[11px]">
            MIT · CC-BY-4.0 · Apache-2.0
          </p>
        </div>
      </footer>

      {/* Original Floating Bottom Studio Command Dock */}
      <nav
        aria-label="Filter specimens by format and category"
        data-testid="floating-studio-dock"
        className="fixed bottom-4 left-1/2 z-30 max-w-[calc(100vw-1.5rem)] -translate-x-1/2 rounded-full border border-white/12 bg-[#141513]/92 p-1.5 shadow-[0_16px_42px_-10px_rgba(17,18,16,0.48)] backdrop-blur-xl"
      >
        <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
          {/* Format Mode Switcher */}
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'templates', label: 'Websites' },
              { id: 'styles', label: 'Styles' },
            ] as const
          ).map((mode) => {
            const active =
              mode.id === 'all'
                ? isAllSelected
                : catalogMode === mode.id && selectedCategory === 'All';
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  setCatalogMode(mode.id);
                  setSelectedCategory('All');
                }}
                aria-pressed={active}
                className={`h-8 rounded-full px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#2B4EFF] text-white shadow-[0_2px_8px_rgba(43,78,255,0.45)]'
                    : 'text-[#C7CAC2] hover:bg-white/8 hover:text-white'
                }`}
              >
                {mode.label}
              </button>
            );
          })}

          <span
            aria-hidden="true"
            className="mx-1 h-4 w-px shrink-0 bg-white/15"
          />

          {/* Category Quick-Filters */}
          {DOCK_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  if (active) {
                    setSelectedCategory('All');
                  } else {
                    setSelectedCategory(category);
                    setCatalogMode('all');
                  }
                }}
                aria-pressed={active}
                className={`h-8 rounded-full px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#111210] font-semibold'
                    : 'text-[#A4A89F] hover:bg-white/8 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </nav>

      <SpotlightModal
        entry={activeEntry}
        currentIndex={activeIndex}
        totalCount={navigationPool.length}
        onPrev={handlePrevSpecimen}
        onNext={handleNextSpecimen}
        similarItems={similarItems}
        onSelectEntry={(next) => setActiveId(next.id)}
        onClose={() => setActiveId(null)}
        onCopyText={handleCopyText}
        onDownloadMarkdown={handleDownloadMarkdown}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
