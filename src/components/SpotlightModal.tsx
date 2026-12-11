import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Braces,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Download,
  Eye,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import { CatalogItem } from '../utils/catalogUtils';
import { sanitizeExternalUrl } from '../utils/security';
import { getContrastTextColor, getInitials } from '../utils/skillUtils';
import { generateTemplateJsonExport } from '../utils/templateUtils';
import { TemplateRenderer } from './TemplateRenderer';

interface SpotlightModalProps {
  entry: CatalogItem | null;
  currentIndex: number;
  totalCount: number;
  onPrev: () => void;
  onNext: () => void;
  similarItems: CatalogItem[];
  onSelectEntry: (entry: CatalogItem) => void;
  onClose: () => void;
  onCopyText: (text: string, label: string) => void;
  onDownloadMarkdown: (entry: CatalogItem) => void;
}

type CodeTab = 'skill' | 'agents' | 'css';

export const SpotlightModal: React.FC<SpotlightModalProps> = ({
  entry,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
  similarItems,
  onSelectEntry,
  onClose,
  onCopyText,
  onDownloadMarkdown,
}) => {
  const [stageView, setStageView] = useState<'preview' | 'code'>('preview');
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState<CodeTab>('skill');
  const [copiedFlag, setCopiedFlag] = useState(false);

  const entryId = entry?.id;

  useEffect(() => {
    if (!entryId) return;
    setStageView('preview');
    setViewport('desktop');
    setActiveTab('skill');
    setCopiedFlag(false);
  }, [entryId]);

  useEffect(() => {
    if (!entry) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      const target = e.target as HTMLElement | null;
      const isEditingField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isEditingField) return;

      if (e.key === 'ArrowLeft' && totalCount > 1) {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight' && totalCount > 1) {
        e.preventDefault();
        onNext();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [entry, totalCount, onPrev, onNext, onClose]);

  if (!entry) return null;

  const item = entry.item;
  const author = item.author;
  const safeAuthorUrl = sanitizeExternalUrl(author?.portfolioUrl);
  const safeSourceUrl = sanitizeExternalUrl(item.sourceUrl);
  const specimenLabel =
    currentIndex >= 0 && totalCount > 0
      ? `${String(currentIndex + 1).padStart(2, '0')} / ${String(
          totalCount
        ).padStart(2, '0')}`
      : null;

  const tabContent =
    activeTab === 'skill'
      ? item.skillMarkdown
      : activeTab === 'agents'
        ? item.agentsSnippet
        : item.cssVariables;

  const tabLabel =
    activeTab === 'skill'
      ? 'SKILL.md'
      : activeTab === 'agents'
        ? 'AGENTS.md'
        : 'CSS Tokens';

  const handleCopyPrompt = () => {
    onCopyText(item.skillMarkdown, `${item.name} SKILL.md copied`);
    setCopiedFlag(true);
    window.setTimeout(() => setCopiedFlag(false), 1600);
  };

  const handleCopyActiveTab = () => {
    onCopyText(tabContent, `${tabLabel} copied`);
    setCopiedFlag(true);
    window.setTimeout(() => setCopiedFlag(false), 1600);
  };

  const handleCopyJson = () => {
    onCopyText(generateTemplateJsonExport(item), 'JSON copied');
  };

  const avatarBg = author?.avatarColor || '#111210';
  const avatarText = getContrastTextColor(avatarBg);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111210]/45 p-0 backdrop-blur-sm sm:p-4 lg:p-6"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lookbook-sheet-title"
        className="flex h-full w-full max-w-[1440px] flex-col overflow-hidden bg-[#FFFFFF] shadow-[0_32px_90px_-16px_rgba(17,18,16,0.35),0_0_0_1px_rgba(17,18,16,0.08)] sm:rounded-[24px] lg:flex-row"
      >
        {/* Left Workbench Stage */}
        <div className="studio-mat-bg flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#DFE1DA] bg-[#F8F9F6]/90 px-4 py-3 backdrop-blur-md sm:px-5">
            <div className="flex items-center gap-1.5">
              {totalCount > 1 && (
                <div
                  className="inline-flex items-center rounded-full border border-[#D8DBD2] bg-[#FFFFFF] p-0.5 shadow-[0_1px_2px_rgba(17,18,16,0.04)]"
                  role="group"
                  aria-label="Browse templates"
                >
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous template"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#111210] transition-colors hover:bg-[#F1F2EE]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {specimenLabel && (
                    <span
                      data-testid="lookbook-counter"
                      className="px-2 font-mono text-[11px] font-medium tabular-nums text-[#63665E]"
                    >
                      {specimenLabel}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next template"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#111210] transition-colors hover:bg-[#F1F2EE]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}

              <div
                className="inline-flex rounded-full border border-[#D8DBD2] bg-[#FFFFFF] p-0.5 shadow-[0_1px_2px_rgba(17,18,16,0.04)]"
                role="group"
                aria-label="Preview mode"
              >
                <button
                  type="button"
                  onClick={() => setStageView('preview')}
                  aria-pressed={stageView === 'preview'}
                  className={`inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                    stageView === 'preview'
                      ? 'bg-[#111210] text-white'
                      : 'text-[#63665E] hover:text-[#111210]'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStageView('code')}
                  aria-pressed={stageView === 'code'}
                  className={`inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                    stageView === 'code'
                      ? 'bg-[#2B4EFF] text-white'
                      : 'text-[#63665E] hover:text-[#111210]'
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Code</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {stageView === 'preview' && (
                <div
                  className="hidden sm:inline-flex rounded-full border border-[#D8DBD2] bg-[#FFFFFF] p-0.5"
                  role="group"
                  aria-label="Preview viewport"
                >
                  <button
                    type="button"
                    onClick={() => setViewport('desktop')}
                    aria-pressed={viewport === 'desktop'}
                    aria-label="Desktop preview"
                    className={`inline-flex h-7 w-8 items-center justify-center rounded-full transition-colors ${
                      viewport === 'desktop'
                        ? 'bg-[#111210] text-white'
                        : 'text-[#63665E] hover:text-[#111210]'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('mobile')}
                    aria-pressed={viewport === 'mobile'}
                    aria-label="Mobile preview"
                    className={`inline-flex h-7 w-8 items-center justify-center rounded-full transition-colors ${
                      viewport === 'mobile'
                        ? 'bg-[#111210] text-white'
                        : 'text-[#63665E] hover:text-[#111210]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}

              {stageView === 'code' && (
                <div
                  className="inline-flex rounded-full border border-[#D8DBD2] bg-[#FFFFFF] p-0.5"
                  role="tablist"
                  aria-label="Export formats"
                >
                  {(
                    [
                      { id: 'skill', label: 'SKILL.md' },
                      { id: 'agents', label: 'AGENTS.md' },
                      { id: 'css', label: 'CSS Tokens' },
                    ] as const
                  ).map((tab) => {
                    const selected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`h-7 rounded-full px-3 font-mono text-[11px] font-medium transition-colors whitespace-nowrap ${
                          selected
                            ? 'bg-[#111210] text-white'
                            : 'text-[#63665E] hover:text-[#111210]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8DBD2] bg-[#FFFFFF] text-[#111210] transition-colors hover:border-[#111210] lg:hidden"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-1 items-start justify-center overflow-y-auto p-4 sm:p-6">
            {stageView === 'code' ? (
              <div className="flex w-full max-w-[820px] flex-col overflow-hidden rounded-[18px] border border-[#D8DBD2] bg-[#141513] shadow-[0_20px_50px_-14px_rgba(17,18,16,0.28)]">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#1B1C19] px-4 py-3">
                  <span className="font-mono text-xs text-[#C7CAC2]">
                    {entry.slug} / {tabLabel}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyActiveTab}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 text-xs font-medium text-white transition-colors hover:bg-white/15"
                  >
                    {copiedFlag ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[#7BA0FF]"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy {tabLabel}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre
                  data-testid="spotlight-code-viewer"
                  className="max-h-[65vh] overflow-auto p-5 font-mono text-xs leading-relaxed text-[#EBEDE8] whitespace-pre-wrap break-words"
                >
                  <code>{tabContent}</code>
                </pre>
              </div>
            ) : (
              <div
                data-testid="live-template-viewport"
                data-viewport={viewport}
                className={`w-full overflow-hidden rounded-[16px] bg-[#FFFFFF] shadow-[0_22px_54px_-14px_rgba(17,18,16,0.22),0_0_0_1px_rgba(17,18,16,0.1)] transition-all duration-200 ${
                  viewport === 'mobile' ? 'max-w-[390px]' : 'max-w-[940px]'
                }`}
              >
                <TemplateRenderer
                  variant={item.templateVariant}
                  mode="full"
                  viewport={viewport}
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Specification Sheet */}
        <aside className="flex max-h-[46vh] w-full shrink-0 flex-col overflow-y-auto border-t border-[#DFE1DA] bg-[#FFFFFF] p-5 sm:p-6 lg:max-h-none lg:w-[376px] lg:border-t-0 lg:border-l xl:w-[400px]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-[11px] text-[#7A7D74]">
                {entry.category}
              </p>
              <h2
                id="lookbook-sheet-title"
                className="mt-1 font-display text-[26px] leading-tight tracking-tight text-[#111210]"
              >
                {entry.name}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#63665E]">
                {item.tagline}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DFE1DA] bg-[#F7F8F5] text-[#63665E] transition-colors hover:border-[#111210] hover:text-[#111210] lg:flex"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Actions */}
          <div className="mt-5 space-y-2">
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#2B4EFF] px-4 text-xs font-semibold text-white shadow-[0_4px_14px_-2px_rgba(43,78,255,0.45)] transition-colors hover:bg-[#1E3EE0]"
            >
              {copiedFlag ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy SKILL.md</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onDownloadMarkdown(entry)}
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-[#111210] px-3 text-xs font-medium text-white transition-colors hover:bg-[#2A2C28]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download .md</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setStageView((prev) => (prev === 'code' ? 'preview' : 'code'))
                }
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-[#D8DBD2] bg-[#F7F8F5] px-3 text-xs font-medium text-[#111210] transition-colors hover:border-[#111210]"
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{stageView === 'code' ? 'Preview' : 'Code'}</span>
              </button>
            </div>
          </div>

          {/* Palette */}
          <div className="mt-6 border-t border-[#ECEDE8] pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-[#111210]">Palette</h3>
              <span className="font-mono text-[10px] text-[#7A7D74]">
                Copy hex
              </span>
            </div>
            <div
              className="mt-2.5 flex flex-wrap gap-1.5"
              role="group"
              aria-label={`${entry.name} color palette`}
            >
              {item.palette.map((hex) => (
                <button
                  key={`swatch-${hex}`}
                  type="button"
                  onClick={() => onCopyText(hex, `Copied ${hex}`)}
                  aria-label={`Copy ${hex}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E4DC] bg-[#F9FAF8] px-2 py-1 font-mono text-[11px] text-[#111210] transition-colors hover:border-[#2B4EFF]"
                >
                  <span
                    className="h-3 w-3 rounded-full ring-1 ring-black/15"
                    style={{ backgroundColor: hex }}
                  />
                  <span>{hex}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Section Blueprint */}
          <div className="mt-5 border-t border-[#ECEDE8] pt-4">
            <h3 className="text-xs font-semibold text-[#111210]">Sections</h3>
            <ol className="mt-2.5 divide-y divide-[#F0F1EC] border-t border-[#F0F1EC]">
              {item.sections.map((section, idx) => (
                <li
                  key={section}
                  className="flex items-center gap-2.5 py-2 text-xs text-[#383A35]"
                >
                  <span className="font-mono text-[11px] font-medium text-[#2B4EFF] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{section}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Provenance & License */}
          <div className="mt-5 space-y-2.5 border-t border-[#ECEDE8] pt-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#63665E]">License</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-medium text-[#111210]">
                  {item.license}
                </span>
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="inline-flex items-center gap-1 rounded-md border border-[#DFE1DA] bg-[#F8F9F6] px-2 py-0.5 font-mono text-[10px] text-[#111210] transition-colors hover:border-[#2B4EFF] hover:text-[#2B4EFF]"
                >
                  <Braces className="h-3 w-3" aria-hidden="true" />
                  <span>JSON</span>
                </button>
              </div>
            </div>

            {author && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#63665E]">Creator</span>
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold"
                    style={{ backgroundColor: avatarBg, color: avatarText }}
                    aria-hidden="true"
                  >
                    {author.avatarInitials || getInitials(author.name)}
                  </span>
                  {safeAuthorUrl ? (
                    <a
                      href={safeAuthorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#111210] hover:text-[#2B4EFF]"
                    >
                      <span>{author.name}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-medium text-[#111210]">
                      {author.name}
                    </span>
                  )}
                </div>
              </div>
            )}

            {safeSourceUrl && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#63665E]">Source</span>
                <a
                  href={safeSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#2B4EFF] hover:underline"
                >
                  <span>{item.sourceLabel || 'Original Source'}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* More Templates */}
          {similarItems.length > 0 && (
            <section
              aria-label="More templates"
              className="mt-6 border-t border-[#ECEDE8] pt-4"
            >
              <h3 className="text-xs font-semibold text-[#111210]">
                More Templates
              </h3>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {similarItems.slice(0, 4).map((sim) => (
                  <button
                    key={sim.id}
                    type="button"
                    onClick={() => onSelectEntry(sim)}
                    aria-label={`Inspect ${sim.name}`}
                    className="group overflow-hidden rounded-[12px] border border-[#E2E4DC] bg-[#FFFFFF] p-1.5 text-left shadow-[0_2px_6px_rgba(17,18,16,0.05)] transition-all hover:-translate-y-0.5 hover:border-[#2B4EFF]"
                  >
                    <div className="pointer-events-none overflow-hidden rounded-[8px] ring-1 ring-black/8">
                      <TemplateRenderer
                        variant={sim.item.templateVariant}
                        mode="thumbnail"
                      />
                    </div>
                    <p className="mt-1.5 truncate px-0.5 text-[11px] font-medium text-[#111210] group-hover:text-[#2B4EFF]">
                      {sim.name}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
};
