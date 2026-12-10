import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CatalogItem } from '../utils/catalogUtils';
import { TemplateRenderer } from './TemplateRenderer';
import { MiniPreview } from './MiniPreview';

interface GalleryCardProps {
  entry: CatalogItem;
  index: number;
  onOpenPreview: (entry: CatalogItem) => void;
}

export const GalleryCard: React.FC<GalleryCardProps> = ({
  entry,
  index,
  onOpenPreview,
}) => {
  const specimenNumber = String(index + 1).padStart(2, '0');

  return (
    <article
      data-testid={`gallery-card-${entry.slug}`}
      data-tone={entry.tone}
      data-category={entry.category}
      className="specimen-card group rounded-[20px] p-3"
    >
      <button
        type="button"
        onClick={() => onOpenPreview(entry)}
        aria-label={`Inspect ${entry.name}`}
        className="block w-full text-left focus-visible:outline-offset-4"
      >
        {/* Crisp Recessed Visual Artwork Surface */}
        <div className="overflow-hidden rounded-[12px] bg-[#161616] ring-1 ring-[#111210]/[0.09]">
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
        </div>

        {/* Minimalist Physical Cardstock Footer Strip */}
        <div className="flex items-center justify-between gap-3 px-1 pt-3 pb-0.5">
          <div className="flex min-w-0 items-baseline gap-2.5">
            <span className="font-mono text-[11px] font-medium tabular-nums text-[#8A8D84]">
              {specimenNumber}
            </span>
            <h2 className="truncate text-[13.5px] font-semibold tracking-tight text-[#111210] transition-colors group-hover:text-[#2B4EFF]">
              {entry.name}
            </h2>
          </div>

          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E4E6DF] bg-[#F7F8F5] text-[#63665E] transition-colors duration-150 group-hover:border-[#2B4EFF] group-hover:bg-[#2B4EFF] group-hover:text-white"
          >
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.1]" />
          </span>
        </div>
      </button>
    </article>
  );
};
