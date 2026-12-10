import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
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
  initialView: 'preview' | 'code';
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

export const SpotlightModal: React.FC<SpotlightModalProps> = ({
  entry,
  initialView,
  similarItems,
  onSelectEntry,
  onClose,
  onCopyText,
  onDownloadMarkdown,
}) => {
  const [stageView, setStageView] = useState<'preview' | 'code'>(initialView);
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
    setStageView(initialView);
    setViewport('desktop');
    setCompareMode('after');
    setActiveTab('skill');
    setAutoDeploy(true);
    setProjectTitle('Release v2.4');
    setMetricValue(148);
    setAlertMessage(`${entryName} tokens active across sandbox components.`);
    setShowAlert(true);
  }, [entryId, entryName, initialView]);

  useEffect(() => {
    if (!entry) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [entry, onClose]);

  if (!entry) return null;

  const isTemplate = entry.kind === 'template';
  const item = entry.item;
  const author = item.author;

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

  const handlePrimaryPromptAction = () => {
    if (stageView !== 'code') {
      setStageView('code');
      setActiveTab('skill');
    }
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

  const avatarBg = author?.avatarColor || '#262626';
  const avatarText = getContrastTextColor(avatarBg);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/82 backdrop-blur-md lg:flex-row"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Left / Center Stage: Unobstructed Visual Preview or Prompt Code */}
      <div
        className="flex min-h-0 flex-1 flex-col overflow-hidden"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {/* Stage Top Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-4 pb-3 sm:px-6">
          <div
            className="inline-flex rounded-full border border-[#2A2A2A] bg-[#141414]/95 p-1"
            role="group"
            aria-label="Spotlight stage view"
          >
            <button
              type="button"
              onClick={() => setStageView('preview')}
              aria-pressed={stageView === 'preview'}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                stageView === 'preview'
                  ? 'bg-[#2A2A2A] text-white'
                  : 'text-[#8E8E8E] hover:text-white'
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isTemplate ? 'Live Website' : 'Live Sandbox'}</span>
            </button>
            <button
              type="button"
              onClick={() => setStageView('code')}
              aria-pressed={stageView === 'code'}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                stageView === 'code'
                  ? 'bg-[#F97316] text-[#0F0F0F] font-semibold'
                  : 'text-[#8E8E8E] hover:text-white'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Prompt &amp; Code</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {stageView === 'preview' && isTemplate && (
              <div
                className="hidden sm:inline-flex rounded-full border border-[#2A2A2A] bg-[#141414]/95 p-1"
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
                      ? 'bg-[#2A2A2A] text-white'
                      : 'text-[#8E8E8E] hover:text-white'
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
                      ? 'bg-[#2A2A2A] text-white'
                      : 'text-[#8E8E8E] hover:text-white'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            {stageView === 'preview' && !isTemplate && (
              <div
                className="inline-flex rounded-full border border-[#2A2A2A] bg-[#141414]/95 p-1"
                role="group"
                aria-label="Compare before generic AI and after DesignStyle"
              >
                <button
                  type="button"
                  onClick={() => setCompareMode('before')}
                  aria-pressed={isBefore}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    isBefore
                      ? 'bg-[#2A2A2A] text-white'
                      : 'text-[#8E8E8E] hover:text-white'
                  }`}
                >
                  Before (Generic AI)
                </button>
                <button
                  type="button"
                  onClick={() => setCompareMode('after')}
                  aria-pressed={!isBefore}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    !isBefore
                      ? 'bg-[#F97316] text-[#0F0F0F] font-semibold'
                      : 'text-[#8E8E8E] hover:text-white'
                  }`}
                >
                  After (Style)
                </button>
              </div>
            )}

            {stageView === 'code' && (
              <div
                className="inline-flex rounded-full border border-[#2A2A2A] bg-[#141414]/95 p-1"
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
                      className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors whitespace-nowrap ${
                        selected
                          ? 'bg-[#2A2A2A] text-white'
                          : 'text-[#8E8E8E] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Mobile quick-close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close spotlight"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#141414] text-[#D4D4D4] hover:border-[#4A4A4A] hover:text-white lg:hidden"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Stage Viewport Content */}
        <div
          className="flex flex-1 items-start justify-center overflow-y-auto px-4 pb-6 sm:px-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          {stageView === 'code' ? (
            <div className="flex w-full max-w-[820px] flex-col overflow-hidden rounded-[16px] border border-[#262626] bg-[#121212] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#222222] bg-[#161616] px-4 py-3">
                <span className="font-mono text-xs text-[#A3A3A3]">
                  {entry.slug} / {tabLabel}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyActiveTab}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#303030] bg-[#1F1F1F] px-3 text-xs font-medium text-[#FAFAFA] hover:border-[#525252]"
                  >
                    {copiedFlag ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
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
              </div>
              <pre
                data-testid="spotlight-code-viewer"
                className="max-h-[68vh] overflow-auto p-5 font-mono text-xs leading-relaxed text-[#E5E5E5] whitespace-pre-wrap break-words"
              >
                <code>{tabContent}</code>
              </pre>
            </div>
          ) : isTemplate ? (
            <div
              data-testid="live-template-viewport"
              data-viewport={viewport}
              className={`w-full overflow-hidden rounded-[16px] border border-[#2A2A2A] bg-[#111111] shadow-2xl transition-all duration-200 ${
                viewport === 'mobile' ? 'max-w-[390px]' : 'max-w-[980px]'
              }`}
            >
              <TemplateRenderer
                variant={entry.item.templateVariant}
                mode="full"
                viewport={viewport}
              />
            </div>
          ) : (
            <div className="my-auto w-full max-w-[660px]">
              <div
                data-testid="live-sandbox-canvas"
                data-compare-mode={compareMode}
                className="ds-preview-scope rounded-[18px] border border-[#2A2A2A] p-6 shadow-2xl sm:p-7"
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
                          setAlertMessage('Sandbox state reset to default tokens.');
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
                              getContrastTextColor(sandboxTokens.surface) === '#141413' &&
                              getContrastTextColor(sandboxTokens.primary) === '#141413'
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

      {/* Right Inspector Drawer (Recordmee-Inspired Structure) */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="spotlight-drawer-title"
        className="flex max-h-[48vh] w-full shrink-0 flex-col overflow-y-auto border-t border-[#242424] bg-[#141414] p-5 lg:max-h-none lg:w-[376px] lg:border-t-0 lg:border-l xl:w-[400px]"
      >
        {/* Top Drawer Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2
              id="spotlight-drawer-title"
              className="text-xl font-semibold tracking-tight text-[#FAFAFA]"
            >
              {entry.name}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#8E8E8E]">
              {item.tagline}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close design inspector"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#1C1C1C] text-[#A3A3A3] transition-colors hover:border-[#4A4A4A] hover:text-white lg:flex"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Stacked Recordmee-Style Pill CTAs */}
        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            onClick={handlePrimaryPromptAction}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#F97316] px-5 text-sm font-semibold text-[#0F0F0F] transition-colors hover:bg-[#EA580C]"
          >
            <span>Get Prompt + Skill</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onDownloadMarkdown(entry)}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#242424] px-5 text-sm font-medium text-[#F5F5F5] transition-colors hover:bg-[#2F2F2F]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download SKILL.md</span>
          </button>
        </div>

        {/* Metadata Rows (Revealed Only On Click) */}
        <div className="mt-5 space-y-3 border-t border-[#222222] pt-4 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#8E8E8E]">Category</span>
            <span className="rounded-md bg-[#222222] px-2.5 py-1 font-medium text-[#FAFAFA]">
              {entry.category}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-[#8E8E8E]">Format</span>
            <span className="font-medium text-[#E5E5E5]">
              {isTemplate ? 'Website Template' : 'Design Style'}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-[#8E8E8E]">License</span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[#E5E5E5]">{item.license}</span>
              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex items-center gap-1 rounded-md border border-[#2A2A2A] bg-[#1C1C1C] px-2 py-1 font-mono text-[10px] text-[#D4D4D4] transition-colors hover:border-[#4A4A4A] hover:text-white"
              >
                <Braces className="h-3 w-3" aria-hidden="true" />
                <span>JSON</span>
              </button>
            </div>
          </div>

          {/* Conditional Author Row (only when real author data is present) */}
          {author && (
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[#8E8E8E]">Creator</span>
              <div className="flex items-center gap-2">
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold"
                  style={{ backgroundColor: avatarBg, color: avatarText }}
                  aria-hidden="true"
                >
                  {author.avatarInitials || getInitials(author.name)}
                </span>
                {author.portfolioUrl ? (
                  <a
                    href={author.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#FAFAFA] hover:text-[#F97316]"
                  >
                    <span>{author.name}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-medium text-[#FAFAFA]">{author.name}</span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Color Palette Section */}
        <div className="mt-5 border-t border-[#222222] pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#FAFAFA]">
              Color Palette
            </h3>
            <span className="font-mono text-[10px] text-[#737373]">
              Click to copy hex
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#2A2A2A] bg-[#1B1B1B] px-2 py-1 font-mono text-[11px] text-[#E5E5E5] transition-colors hover:border-[#525252]"
              >
                <span
                  className="h-3 w-3 rounded-full border border-white/15"
                  style={{ backgroundColor: hex }}
                />
                <span>{hex}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Section Blueprint (Templates) or Typography/Radius (Styles) */}
        <div className="mt-5 border-t border-[#222222] pt-4">
          {entry.kind === 'template' ? (
            <>
              <h3 className="text-xs font-semibold text-[#FAFAFA]">
                Section Blueprint
              </h3>
              <ol className="mt-2.5 divide-y divide-[#222222] border-t border-[#222222]">
                {entry.item.sections.map((section, idx) => (
                  <li
                    key={section}
                    className="flex items-center gap-2.5 py-2 text-xs text-[#D4D4D4]"
                  >
                    <span className="font-mono text-[11px] text-[#F97316] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{section}</span>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <h3 className="text-xs font-semibold text-[#FAFAFA]">
                Type &amp; Geometry
              </h3>
              <dl className="mt-2.5 grid grid-cols-3 gap-2 text-xs">
                <div className="rounded-lg border border-[#242424] bg-[#1A1A1A] p-2">
                  <dt className="text-[10px] text-[#737373]">Display</dt>
                  <dd className="mt-0.5 truncate font-mono text-[11px] text-[#E5E5E5]">
                    {entry.item.tokens.fontDisplay.split(',')[0].replace(/"/g, '')}
                  </dd>
                </div>
                <div className="rounded-lg border border-[#242424] bg-[#1A1A1A] p-2">
                  <dt className="text-[10px] text-[#737373]">Body</dt>
                  <dd className="mt-0.5 truncate font-mono text-[11px] text-[#E5E5E5]">
                    {entry.item.tokens.fontBody.split(',')[0].replace(/"/g, '')}
                  </dd>
                </div>
                <div className="rounded-lg border border-[#242424] bg-[#1A1A1A] p-2">
                  <dt className="text-[10px] text-[#737373]">Radius</dt>
                  <dd className="mt-0.5 font-mono text-[11px] text-[#E5E5E5]">
                    {entry.item.tokens.radius}
                  </dd>
                </div>
              </dl>
            </>
          )}
        </div>

        {/* Recordmee-Style "Similar designs" 2x3 Visual Switcher */}
        <section
          aria-label="Similar designs"
          className="mt-5 rounded-[16px] border border-[#242424] bg-[#191919] p-3.5"
        >
          <h3 className="text-xs font-semibold text-[#FAFAFA]">
            Similar designs
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {similarItems.map((sim) => (
              <button
                key={sim.id}
                type="button"
                onClick={() => onSelectEntry(sim)}
                aria-label={`View similar design ${sim.name}`}
                className="group overflow-hidden rounded-[10px] border border-[#2A2A2A] bg-[#111111] text-left transition-colors hover:border-[#F97316]"
              >
                <div className="pointer-events-none">
                  {sim.kind === 'template' ? (
                    <TemplateRenderer
                      variant={sim.item.templateVariant}
                      mode="thumbnail"
                    />
                  ) : (
                    <MiniPreview
                      tokens={sim.item.tokens}
                      variant={sim.item.previewVariant}
                      title={sim.item.name}
                    />
                  )}
                </div>
              </button>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
};
