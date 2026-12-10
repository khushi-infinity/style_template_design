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

export default function App() {
  const [catalogMode, setCatalogMode] = useState<CatalogMode>('all');
  const [selectedCategory, setSelectedCategory] =
    useState<UnifiedCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSpotlight, setActiveSpotlight] = useState<{
    id: string;
    view: 'preview' | 'code';
  } | null>(null);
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
      }),
    [allItems, catalogMode, selectedCategory, searchQuery]
  );

  const activeEntry = useMemo(
    () =>
      activeSpotlight
        ? allItems.find((item) => item.id === activeSpotlight.id) ?? null
        : null,
    [allItems, activeSpotlight]
  );

  const similarItems = useMemo(
    () => (activeEntry ? getSimilarCatalogItems(activeEntry, allItems, 6) : []),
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
  }, []);

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#FAFAFA] flex flex-col">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        catalogMode={catalogMode}
        onCatalogModeChange={(nextMode) => {
          setCatalogMode(nextMode);
          setSelectedCategory('All');
        }}
        onResetHome={() => {
          handleResetFilters();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Centered Recordmee-Style Category Filter Strip */}
      <nav
        aria-label="Filter designs by category"
        className="w-full px-4 pt-5 pb-3 sm:px-6"
      >
        <div className="no-scrollbar mx-auto flex max-w-[1600px] items-center justify-start gap-2 overflow-x-auto sm:justify-center">
          {UNIFIED_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  if (category !== 'All') {
                    setCatalogMode('all');
                  }
                }}
                aria-pressed={active}
                className={`h-8 rounded-full border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#404040] bg-[#262626] text-[#FAFAFA]'
                    : 'border-[#242424] bg-[#161616] text-[#8E8E8E] hover:border-[#3A3A3A] hover:text-[#FAFAFA]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main 4-Column Visual Gallery Wall */}
      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 pt-2 pb-16 sm:px-6">
        {visibleItems.length === 0 ? (
          <section
            data-testid="empty-directory-state"
            className="mx-auto mt-14 flex max-w-md flex-col items-center justify-center rounded-[18px] border border-[#242424] bg-[#161616] px-6 py-14 text-center"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2E2E2E] bg-[#1D1D1D] text-[#8E8E8E]">
              <SearchX className="h-5 w-5" aria-hidden="true" />
            </div>
            <h1 className="mt-4 text-lg font-semibold text-[#FAFAFA]">
              No matching designs
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-[#8E8E8E]">
              Try another keyword or clear your active category filter.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-full bg-[#F97316] px-4 text-xs font-semibold text-[#0F0F0F] transition-colors hover:bg-[#EA580C]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          </section>
        ) : (
          <div
            data-testid="gallery-grid"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {visibleItems.map((entry) => (
              <GalleryCard
                key={entry.id}
                entry={entry}
                onOpenPreview={(item) =>
                  setActiveSpotlight({ id: item.id, view: 'preview' })
                }
                onOpenPrompt={(item) =>
                  setActiveSpotlight({ id: item.id, view: 'code' })
                }
              />
            ))}
          </div>
        )}
      </main>

      {/* Quiet Dark Gallery Footer */}
      <footer className="border-t border-[#1E1E1E] bg-[#0F0F0F]">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-4 py-6 text-xs text-[#737373] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            <span className="font-semibold text-[#FAFAFA]">DesignSkills</span> ·
            Curated website templates &amp; frontend design prompts.
          </p>
          <p className="font-mono text-[11px]">
            MIT · CC-BY-4.0 · Apache-2.0
          </p>
        </div>
      </footer>

      <SpotlightModal
        entry={activeEntry}
        initialView={activeSpotlight?.view ?? 'preview'}
        similarItems={similarItems}
        onSelectEntry={(next) =>
          setActiveSpotlight({ id: next.id, view: 'preview' })
        }
        onClose={() => setActiveSpotlight(null)}
        onCopyText={handleCopyText}
        onDownloadMarkdown={handleDownloadMarkdown}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
