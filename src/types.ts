export type CssLengthUnit = 'px' | 'rem' | 'em' | '%' | 'vh' | 'vw';

export interface NavbarSettings {
  height?: string;
  heightUnit?: CssLengthUnit;
  width?: string;
  bgColor?: string;
  textColor?: string;
  logoImage?: string;
  logoWidth?: string;
  logoHeight?: string; // supports 'auto'
  logoUnit?: CssLengthUnit;
  position?: 'relative' | 'fixed' | 'sticky';
}

export interface NavbarDropdownItem {
  title: string;
  url: string;
}

export interface NavbarLink {
  title: string;
  url?: string;
  rightAlign?: boolean;
  dropdown?: NavbarDropdownItem[];
}

export interface PromoLink {
  id: string;
  title: string;
  url: string;
  imageUrl: string;
  position: string; // legacy stores arbitrary values
  altText?: string;
}

export interface BrandContainerSettings {
  height?: string;
  heightUnit?: CssLengthUnit;
  width?: string;
  bgColor?: string;
  bgImage?: string;
  bgSize?: string;
  bgPosition?: string;
}

export interface SlidingImagesConfig {
  slideInDurationMs?: number;
  pauseDurationMs?: number;
  slideOutDurationMs?: number;
  intervalBetweenMs?: number;
}
