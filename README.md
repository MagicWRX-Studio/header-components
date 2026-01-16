# @magicwrx/header-components

Reusable React + TypeScript components extracted from the Amazingly Strange legacy header/nav tooling.

## Install

```bash
npm i @magicwrx/header-components
```

## Exports

- `BrandNavbar` (navbar links + dropdowns + right-aligned links)
- `BrandHeaderContainer` (header background container styling)
- `HeaderSlidingImages` (promo slides, timed show/pause/fade sequence)
- `useHeaderSlider` (hook powering the sliding promo behavior)
- types in `src/types.ts`

## Minimal usage

```tsx
import {
  BrandHeaderContainer,
  BrandNavbar,
  HeaderSlidingImages,
  type NavbarLink,
  type NavbarSettings,
  type PromoLink,
  type BrandContainerSettings,
} from '@magicwrx/header-components';

const navbarSettings: NavbarSettings = {
  bgColor: '#000',
  linkColor: '#fff',
  hoverColor: '#ddd',
};

const links: NavbarLink[] = [
  { title: 'Home', url: '/', rightAlign: false },
  {
    title: 'Shop',
    url: '#',
    dropdownItems: [
      { title: 'Stickers', url: '/stickers' },
      { title: 'Prints', url: '/prints' },
    ],
  },
  { title: 'Contact', url: '/contact', rightAlign: true },
];

const containerSettings: BrandContainerSettings = {
  height: '220',
  heightUnit: 'px',
  bgColor: '#111',
};

const promos: PromoLink[] = [
  {
    id: 'promo-1',
    title: 'Promo 1',
    url: '/promo',
    imageUrl: 'https://example.com/promo.png',
    position: 'center',
  },
];

export function ExampleHeader() {
  return (
    <header>
      <BrandNavbar settings={navbarSettings} links={links} />
      <BrandHeaderContainer settings={containerSettings} className="relative">
        <HeaderSlidingImages promoLinks={promos} />
      </BrandHeaderContainer>
    </header>
  );
}
```

## Notes

- Components are intentionally backend-agnostic; provide settings + links as props.
- Styling is minimal and designed to work in Tailwind projects; you can wrap with your own layout classes.
