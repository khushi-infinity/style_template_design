import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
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
  RotateCcw,
  Smartphone,
  X,
} from 'lucide-react';
import { DesignTokens } from '../types/skill';
import { CatalogItem } from '../utils/catalogUtils';
import { sanitizeExternalUrl } from '../utils/security';
import {
  generateSkillJsonExport,
  getContrastTextColor,
  getInitials,
} from '../utils/skillUtils';
import { generateTemplateJsonExport } from '../utils/templateUtils';
import { MiniPreview, tokensToCssVars } from './MiniPreview';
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

const GENERIC_AI_TOKENS: DesignTokens = {
  bg: '#0F172A',
  surface: 'rgba(30, 41, 59, 0.85)',
  text: '#F8FAFC',
  muted: '#94A3B8',
  primary: '#7C3AED',
  primaryText: '#FFFFFF',
  border: 'rgba(139, 92, 246, 0.35)',
  radius: '14px',
  shadow: '0 0 24px rgba(139, 92, 246, 0.2)',
  fontDisplay: '"Plus Jakarta Sans", sans-serif',
  fontBody: '"Plus Jakarta Sans", sans-serif',
};

const ScaledMiniThumb: React.FC<{
  tokens: DesignTokens;
  variant: string;
  title: string;
}> = ({ tokens, variant, title }) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.42);
  const baseWidth = 360;

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setScale(w / baseWidth);
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={hostRef}
      className="relative aspect-[16/10] w-full overflow-hidden"
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width: `${baseWidth}px`,
          transform: `scale(${scale})`,
        }}
      >
        <MiniPreview tokens={tokens} variant={variant} title={title} />
      </div>
    </div>
  );
};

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
  const [compareMode, setCompareMode] = useState<'after' | 'before'>('after');
  const [activeTab, setActiveTab] = useState<CodeTab>('skill');
  const [copiedFlag, setCopiedFlag] = useState(false);

  // Interactive sandbox states for Design Style items
  const [autoDeploy, setAutoDeploy] = useState(true);
  const [projectTitle, setProjectTitle] = useState('Release v2.4');
  const [metricValue, setMetricValue] = useState(148);
  const [alertMessage, setAlertMessage] = useState(
    'Design tokens active across sandbox components.'
  );
  const [showAlert, setShowAlert] = useState(true);

  const entryId = entry?.id;
  const entryName = entry?.name ?? '';

  useEffect(() => {
    if (!entryId) return;
    setStageView('preview');
    setViewport('desktop');
    setCompareMode('after');
    setActiveTab('skill');
    setCopiedFlag(false);
    setAutoDeploy(true);
    setProjectTitle('Release v2.4');
    setMetricValue(148);
    setAlertMessage(`${entryName} tokens active across sandbox components.`);
    setShowAlert(true);
  }, [entryId, entryName]);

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

  const isTemplate = entry.kind === 'template';
  const item = entry.item;
  const author = item.author;
  const safeAuthorUrl = sanitizeExternalUrl(author?.portfolioUrl);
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
    onCopyText(item.skillMarkdown, `${item.name} SKILL.md copied to clipboard`);
    setCopiedFlag(true);
    window.setTimeout(() => setCopiedFlag(false), 1600);
  };

  const handleCopyActiveTab = () => {
    onCopyText(tabContent, `${tabLabel} copied to clipboard`);
    setCopiedFlag(true);
    window.setTimeout(() => setCopiedFlag(false), 1600);
  };

  const handleCopyJson = () => {
    const json =
      entry.kind === 'template'
        ? generateTemplateJsonExport(entry.item)
        : generateSkillJsonExport(entry.item);
    onCopyText(json, 'Specification JSON copied to clipboard');
  };

  const isBefore = compareMode === 'before';
  const sandboxTokens =
    entry.kind === 'style'
      ? isBefore
        ? GENERIC_AI_TOKENS
        : entry.item.tokens
      : GENERIC_AI_TOKENS;
  const sandboxVariant =
    entry.kind === 'style'
      ? isBefore
        ? 'generic-ai'
        : entry.item.previewVariant
      : 'generic-ai';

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
      {/* Elevated Daylight Architectural Lookbook Sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lookbook-sheet-title"
        className="flex h-full w-full max-w-[1440px] flex-col overflow-hidden bg-[#FFFFFF] shadow-[0_32px_90px_-16px_rgba(17,18,16,0.35),0_0_0_1px_rgba(17,18,16,0.08)] sm:rounded-[24px] lg:flex-row"
      >
        {/* Left Workbench Stage: Drafting Mat + Live Preview or Prompt Studio */}
        <div className="studio-mat-bg flex min-h-0 flex-1 flex-col overflow-hidden">
          {/* Top Lookbook Control Rail */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#DFE1DA] bg-[#F8F9F6]/90 px-4 py-3 backdrop-blur-md sm:px-5">
            {/* Prev / Next Lookbook Flipper */}
            <div className="flex items-center gap-1.5">
              {totalCount > 1 && (
                <div
                  className="inline-flex items-center rounded-full border border-[#D8DBD2] bg-[#FFFFFF] p-0.5 shadow-[0_1px_2px_rgba(17,18,16,0.04)]"
                  role="group"
                  aria-label="Browse previous or next specimen"
                >
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous design"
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
                    aria-label="Next design"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#111210] transition-colors hover:bg-[#F1F2EE]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}

              {/* Preview vs Prompt Studio Toggle */}
              <div
                className="inline-flex rounded-full border border-[#D8DBD2] bg-[#FFFFFF] p-0.5 shadow-[0_1px_2px_rgba(17,18,16,0.04)]"
                role="group"
                aria-label="Lookbook workbench view"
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
                  <span>{isTemplate ? 'Live Website' : 'Live Sandbox'}</span>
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
                  <span>Prompt &amp; Code</span>
                </button>
              </div>
            </div>

            {/* Context Controls (Viewport / Before-After / Code Tabs) + Mobile Close */}
            <div className="flex items-center gap-2">
              {stageView === 'preview' && isTemplate && (
                <div
                  className="hidden sm:inline-flex rounded-full border border-[#D8DBD2] bg-[#FFFFFF] p-0.5"
                  role="group"
                  aria-label="Preview viewport width"
                >
                  <button
                    type="button"
                    onClick={() => setViewport('desktop')}
                    aria-pressed={viewport === 'desktop'}
                    aria-label="Desktop viewport preview"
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
                    aria-label="Mobile viewport preview"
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

              {stageView === 'preview' && !isTemplate && (
                <div
                  className="inline-flex rounded-full border border-[#D8DBD2] bg-[#FFFFFF] p-0.5"
                  role="group"
                  aria-label="Compare generic AI baseline with design style"
                >
                  <button
                    type="button"
                    onClick={() => setCompareMode('before')}
                    aria-pressed={isBefore}
                    className={`h-7 rounded-full px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                      isBefore
                        ? 'bg-[#111210] text-white'
                        : 'text-[#63665E] hover:text-[#111210]'
                    }`}
                  >
                    Generic AI
                  </button>
                  <button
                    type="button"
                    onClick={() => setCompareMode('after')}
                    aria-pressed={!isBefore}
                    className={`h-7 rounded-full px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                      !isBefore
                        ? 'bg-[#2B4EFF] text-white'
                        : 'text-[#63665E] hover:text-[#111210]'
                    }`}
                  >
                    Live Style
                  </button>
                </div>
              )}

              {stageView === 'code' && (
                <div
                  className="inline-flex rounded-full border border-[#D8DBD2] bg-[#FFFFFF] p-0.5"
                  role="tablist"
                  aria-label="Prompt and token export formats"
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
                aria-label="Close lookbook"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8DBD2] bg-[#FFFFFF] text-[#111210] transition-colors hover:border-[#111210] lg:hidden"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Mounted Specimen Canvas */}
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
            ) : isTemplate ? (
              <div
                data-testid="live-template-viewport"
                data-viewport={viewport}
                className={`w-full overflow-hidden rounded-[16px] bg-[#FFFFFF] shadow-[0_22px_54px_-14px_rgba(17,18,16,0.22),0_0_0_1px_rgba(17,18,16,0.1)] transition-all duration-200 ${
                  viewport === 'mobile' ? 'max-w-[390px]' : 'max-w-[940px]'
                }`}
              >
                <TemplateRenderer
                  variant={entry.item.templateVariant}
                  mode="full"
                  viewport={viewport}
                />
              </div>
            ) : (
              <div className="my-auto w-full max-w-[640px]">
                <div
                  data-testid="live-sandbox-canvas"
                  data-compare-mode={compareMode}
                  className="ds-preview-scope rounded-[18px] p-6 shadow-[0_22px_54px_-14px_rgba(17,18,16,0.22),0_0_0_1px_rgba(17,18,16,0.1)] sm:p-7"
                  data-variant={sandboxVariant}
                  style={tokensToCssVars(sandboxTokens)}
                >
                  <div className="space-y-4">
                    {/* Sandbox Metric Header */}
                    <div className="ds-surface flex items-center justify-between gap-4 p-4">
                      <div>
                        <p className="ds-muted text-xs">
                          {isBefore
                            ? 'Generic Dashboard Metric'
                            : `${projectTitle || 'Release'} · Active Nodes`}
                        </p>
                        <p
                          data-testid="sandbox-metric-value"
                          className="ds-display mt-1 text-2xl font-bold tabular-nums"
                        >
                          {metricValue}
                        </p>
                      </div>
                      <span
                        className="inline-block px-2.5 py-1 text-xs font-semibold tabular-nums"
                        style={{
                          backgroundColor: isBefore
                            ? 'rgba(139, 92, 246, 0.22)'
                            : sandboxTokens.bg,
                          color: isBefore
                            ? '#DDD6FE'
                            : getContrastTextColor(sandboxTokens.bg),
                          border: `1px solid ${sandboxTokens.border}`,
                          borderRadius: sandboxTokens.radius,
                        }}
                      >
                        {autoDeploy ? 'Auto-Sync ON' : 'Manual Mode'}
                      </span>
                    </div>

                    {/* Interactive Controls */}
                    <div className="ds-surface space-y-4 p-4">
                      <div>
                        <label
                          htmlFor="sandbox-release-input"
                          className="block text-xs font-semibold"
                        >
                          Deployment Label
                        </label>
                        <input
                          id="sandbox-release-input"
                          type="text"
                          value={projectTitle}
                          onChange={(e) => setProjectTitle(e.target.value)}
                          placeholder="Enter release label..."
                          className="ds-input mt-1.5 h-10 w-full px-3 text-sm focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold">
                            Automatic Token Sync
                          </p>
                          <p className="ds-muted text-[11px]">
                            Push style tokens on every build
                          </p>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={autoDeploy}
                          aria-label="Toggle automatic token sync"
                          onClick={() => setAutoDeploy((prev) => !prev)}
                          className="relative inline-flex h-7 w-12 shrink-0 items-center transition-colors"
                          style={{
                            backgroundColor: autoDeploy
                              ? sandboxTokens.primary
                              : sandboxTokens.bg,
                            border: `1.5px solid ${sandboxTokens.border}`,
                            borderRadius:
                              sandboxTokens.radius === '0px' ? '0px' : '9999px',
                          }}
                        >
                          <span
                            className="inline-block h-4 w-4 transition-transform duration-150"
                            style={{
                              backgroundColor: autoDeploy
                                ? sandboxTokens.primaryText
                                : getContrastTextColor(sandboxTokens.bg),
                              borderRadius:
                                sandboxTokens.radius === '0px' ? '0px' : '9999px',
                              transform: autoDeploy
                                ? 'translateX(24px)'
                                : 'translateX(4px)',
                            }}
                          />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setMetricValue((v) => v + 1);
                            setShowAlert(true);
                            setAlertMessage(
                              `Published "${projectTitle.trim() || 'Untitled'}" with ${
                                autoDeploy ? 'auto-sync enabled' : 'manual review'
                              }.`
                            );
                          }}
                          className="ds-btn-primary px-4 py-2 text-xs font-semibold"
                        >
                          Publish Update
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAutoDeploy(true);
                            setProjectTitle('Release v2.4');
                            setMetricValue(148);
                            setShowAlert(true);
                            setAlertMessage(
                              'Sandbox state reset to default tokens.'
                            );
                          }}
                          className="ds-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Reset</span>
                        </button>
                      </div>
                    </div>

                    {showAlert ? (
                      <div
                        role="status"
                        className="ds-surface flex items-start justify-between gap-3 p-3.5 text-xs"
                      >
                        <div className="flex items-start gap-2">
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{
                              color:
                                getContrastTextColor(sandboxTokens.surface) ===
                                  '#141413' &&
                                getContrastTextColor(sandboxTokens.primary) ===
                                  '#141413'
                                  ? sandboxTokens.text
                                  : sandboxTokens.primary,
                            }}
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{alertMessage}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowAlert(false)}
                          aria-label="Dismiss sandbox alert"
                          className="ds-muted shrink-0 hover:opacity-100"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowAlert(true)}
                        className="text-xs underline underline-offset-2"
                        style={{ color: getContrastTextColor(sandboxTokens.bg) }}
                      >
                        Restore notification preview
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Cardstock Specification Drawer (Details Revealed On Click Only) */}
        <aside className="flex max-h-[46vh] w-full shrink-0 flex-col overflow-y-auto border-t border-[#DFE1DA] bg-[#FFFFFF] p-5 sm:p-6 lg:max-h-none lg:w-[376px] lg:border-t-0 lg:border-l xl:w-[400px]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#7A7D74]">
                <span>{entry.category}</span>
                <span aria-hidden="true">·</span>
                <span>{isTemplate ? 'Website Template' : 'Design Style'}</span>
              </div>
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
              aria-label="Close specimen sheet"
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DFE1DA] bg-[#F7F8F5] text-[#63665E] transition-colors hover:border-[#111210] hover:text-[#111210] lg:flex"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Primary Actions */}
          <div className="mt-5 space-y-2">
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#2B4EFF] px-4 text-xs font-semibold text-white shadow-[0_4px_14px_-2px_rgba(43,78,255,0.45)] transition-colors hover:bg-[#1E3EE0]"
            >
              {copiedFlag ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Copied SKILL.md</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy SKILL.md Prompt</span>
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
                <span>{stageView === 'code' ? 'Back to Preview' : 'Inspect Code'}</span>
              </button>
            </div>
          </div>

          {/* Color Palette */}
          <div className="mt-6 border-t border-[#ECEDE8] pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-[#111210]">
                Color Palette
              </h3>
              <span className="font-mono text-[10px] text-[#7A7D74]">
                Click swatch to copy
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
                  onClick={() => onCopyText(hex, `Copied ${hex} to clipboard`)}
                  aria-label={`Copy palette hex ${hex}`}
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

          {/* Section Blueprint (Templates) or Type & Geometry (Styles) */}
          <div className="mt-5 border-t border-[#ECEDE8] pt-4">
            {entry.kind === 'template' ? (
              <>
                <h3 className="text-xs font-semibold text-[#111210]">
                  Section Blueprint
                </h3>
                <ol className="mt-2.5 divide-y divide-[#F0F1EC] border-t border-[#F0F1EC]">
                  {entry.item.sections.map((section, idx) => (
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
              </>
            ) : (
              <>
                <h3 className="text-xs font-semibold text-[#111210]">
                  Type &amp; Geometry
                </h3>
                <dl className="mt-2.5 grid grid-cols-3 gap-2 text-xs">
                  <div className="rounded-xl border border-[#E5E7E0] bg-[#F8F9F6] p-2.5">
                    <dt className="text-[10px] text-[#7A7D74]">Display</dt>
                    <dd className="mt-0.5 truncate font-mono text-[11px] font-medium text-[#111210]">
                      {entry.item.tokens.fontDisplay
                        .split(',')[0]
                        .replace(/"/g, '')}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-[#E5E7E0] bg-[#F8F9F6] p-2.5">
                    <dt className="text-[10px] text-[#7A7D74]">Body</dt>
                    <dd className="mt-0.5 truncate font-mono text-[11px] font-medium text-[#111210]">
                      {entry.item.tokens.fontBody.split(',')[0].replace(/"/g, '')}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-[#E5E7E0] bg-[#F8F9F6] p-2.5">
                    <dt className="text-[10px] text-[#7A7D74]">Radius</dt>
                    <dd className="mt-0.5 font-mono text-[11px] font-medium text-[#111210]">
                      {entry.item.tokens.radius}
                    </dd>
                  </div>
                </dl>
              </>
            )}
          </div>

          {/* Provenance & License (Author only rendered when verified author exists) */}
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
          </div>

          {/* Related Specimens 2x2 Switcher */}
          <section
            aria-label="Related specimens"
            className="mt-6 border-t border-[#ECEDE8] pt-4"
          >
            <h3 className="text-xs font-semibold text-[#111210]">
              Related Specimens
            </h3>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              {similarItems.slice(0, 4).map((sim) => (
                <button
                  key={sim.id}
                  type="button"
                  onClick={() => onSelectEntry(sim)}
                  aria-label={`Inspect related design ${sim.name}`}
                  className="group overflow-hidden rounded-[12px] border border-[#E2E4DC] bg-[#FFFFFF] p-1.5 text-left shadow-[0_2px_6px_rgba(17,18,16,0.05)] transition-all hover:-translate-y-0.5 hover:border-[#2B4EFF]"
                >
                  <div className="pointer-events-none overflow-hidden rounded-[8px] ring-1 ring-black/8">
                    {sim.kind === 'template' ? (
                      <TemplateRenderer
                        variant={sim.item.templateVariant}
                        mode="thumbnail"
                      />
                    ) : (
                      <ScaledMiniThumb
                        tokens={sim.item.tokens}
                        variant={sim.item.previewVariant}
                        title={sim.item.name}
                      />
                    )}
                  </div>
                  <p className="mt-1.5 truncate px-0.5 text-[11px] font-medium text-[#111210] group-hover:text-[#2B4EFF]">
                    {sim.name}
                  </p>
                </button>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};
