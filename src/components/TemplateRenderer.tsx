import React, { useEffect, useRef, useState } from 'react';
import { TemplateVariant } from '../types/template';
import { TerravaTemplate } from './TerravaTemplate';
import { MarenHoltTemplate } from './MarenHoltTemplate';
import { VanguardTemplate } from './VanguardTemplate';

interface TemplateRendererProps {
  variant: TemplateVariant;
  mode: 'thumbnail' | 'full';
  viewport?: 'desktop' | 'mobile';
}

export const TemplateRenderer: React.FC<TemplateRendererProps> = ({
  variant,
  mode,
  viewport = 'desktop',
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.36);

  const isFull = mode === 'full';
  const isMobile = isFull && viewport === 'mobile';
  const baseWidth = 1040;

  useEffect(() => {
    if (isFull) return;
    const el = hostRef.current;
    if (!el) return;

    const update = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) {
        setScale(width / baseWidth);
      }
    };

    update();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [isFull]);

  const content =
    variant === 'terrava-studio' ? (
      <TerravaTemplate isFull={isFull} isMobile={isMobile} />
    ) : variant === 'maren-holt-3d' ? (
      <MarenHoltTemplate isFull={isFull} isMobile={isMobile} />
    ) : variant === 'vanguard-bold-studio' ? (
      <VanguardTemplate isFull={isFull} isMobile={isMobile} />
    ) : null;

  const backdropColor =
    variant === 'maren-holt-3d'
      ? 'bg-[#EFECE4]'
      : variant === 'vanguard-bold-studio'
        ? 'bg-[#8D0F19]'
        : 'bg-[#111312]';

  if (mode === 'thumbnail') {
    return (
      <div
        ref={hostRef}
        className={`relative aspect-[16/10] w-full overflow-hidden select-none ${backdropColor}`}
      >
        <div
          className="pointer-events-none grid origin-top-left"
          style={{
            width: `${baseWidth}px`,
            minHeight: '654px',
            transform: `scale(${scale})`,
          }}
        >
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-[inherit]">{content}</div>
  );
};
