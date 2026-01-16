'use client';

import React from 'react';
import type { BrandContainerSettings } from '../types';

interface BrandHeaderContainerProps {
  settings?: BrandContainerSettings;
  className?: string;
  children: React.ReactNode;
}

export function BrandHeaderContainer({ settings, className = '', children }: BrandHeaderContainerProps) {
  const height = `${settings?.height ?? '220'}${settings?.heightUnit ?? 'px'}`;
  const width = settings?.width ?? '100%';

  const style: React.CSSProperties = {
    height,
    width,
    maxWidth: '100%',
    backgroundColor: settings?.bgColor,
    backgroundImage: settings?.bgImage ? `url('${settings.bgImage}')` : undefined,
    backgroundSize: settings?.bgSize ?? 'cover',
    backgroundPosition: settings?.bgPosition ?? 'center center',
    backgroundRepeat: 'no-repeat',
  };

  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}
