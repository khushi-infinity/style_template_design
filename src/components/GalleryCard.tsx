import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CatalogItem } from '../utils/catalogUtils';
import { TemplateRenderer } from './TemplateRenderer';
import { MiniPreview } from './MiniPreview';

interface GalleryCardProps {
  entry: CatalogItem;
  onOpenPreview: (entry: CatalogItem) => void;
  onOpenPrompt: (entry: CatalogItem) => void;
}

export const GalleryCard: React.FC<GalleryCardProps> = ({
  entry,
  onOpenPreview,
  onOpenPrompt,
}) => {
  return (
    <article
      data-testid={`gallery-card-${entry.slug}`}
      className="group flex flex-col rounded-[18px] border border-[#232323] bg-[#161616] p-2.5 transition-colors duration-150 hover:border-[#3A3A3A] hover:bg-[#191919]"
    >
      {/* Top Action Row: Quiet Title + Iconic Off-White "Get prompt" Button */}
      <div className="flex items-center justify-between gap-2 px-1 pb-2.5">
        <span className="truncate text-xs font-medium text-[#7A7A7A] transition-colors group-hover:text-[#E5E5E5]">
          {entry.name}
        </span>

        <button
          type="button"
          onClick={() => onOpenPrompt(entry)}
          aria-label={`Get prompt for ${entry.name}`}
          className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full bg-[#F4F3EE] px-3 text-[11px] font-semibold text-[#111111] transition-colors hover:bg-white whitespace-nowrap"
        >
          <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
          <span>Get prompt</span>
        </button>
      </div>

      {/* Pure Visual Artwork Frame — Zero Metadata Clutter */}
      <button
        type="button"
        onClick={() => onOpenPreview(entry)}
        aria-label={`Inspect ${entry.name}`}
        className="block w-full overflow-hidden rounded-[12px] border border-[#262626] bg-[#111111] text-left transition-transform duration-200 focus-visible:outline-offset-2"
      >
        {entry.kind === 'template' ? (
          <TemplateRenderer
            variant={entry.item.templateVariant}
            mode="thumbnail"
          />
        ) : (
          <MiniPreview
            tokens={entry.item.tokens}
            variant={entry.item.previewVariant}
            title={entry.item.name}
          />
        )}
      </button>
    </article>
  );
};
