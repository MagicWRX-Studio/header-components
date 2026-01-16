'use client';

import React, { useMemo } from 'react';
import type { PromoLink, SlidingImagesConfig } from '../types';
import { useHeaderSlider } from '../hooks/useHeaderSlider';

interface HeaderSlidingImagesProps {
  promoLinks: PromoLink[];
  config?: SlidingImagesConfig;
  className?: string;
}

export function HeaderSlidingImages({ promoLinks, config, className = '' }: HeaderSlidingImagesProps) {
  const enabled = promoLinks.length > 0;

  const { index, phase } = useHeaderSlider({
    count: promoLinks.length,
    enabled,
    config,
  });

  const current = promoLinks[index];

  const classes = useMemo(() => {
    // Legacy classes: hidden, animating, fading-out.
    // We translate them into Tailwind transitions.
    const base = 'absolute inset-y-0 flex items-center justify-center transition-all duration-500';

    if (phase === 'hidden') {
      return `${base} opacity-0 pointer-events-none translate-x-12`;
    }

    if (phase === 'slide-in') {
      return `${base} opacity-100 translate-x-0`;
    }

    if (phase === 'pause') {
      return `${base} opacity-100 translate-x-0`;
    }

    // fade-out
    return `${base} opacity-0 translate-x-0`;
  }, [phase]);

  if (!current) return null;

  return (
    <div className={`relative w-full h-full ${className}`}>
      <a
        href={current.url}
        className={classes}
        data-position={current.position}
        aria-label={current.title}
      >
        <img
          src={current.imageUrl}
          alt={current.altText || current.title}
          className="max-h-full max-w-full object-contain"
          loading="lazy"
        />
      </a>
    </div>
  );
}
