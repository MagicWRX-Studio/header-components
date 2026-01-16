'use client';

import React, { useMemo, useState } from 'react';
import type { NavbarLink, NavbarSettings } from '../types';

type AlignGroup = 'left' | 'right';

interface BrandNavbarProps {
  settings?: NavbarSettings;
  links: NavbarLink[];
  className?: string;
}

function splitByAlignment(links: NavbarLink[]): { left: NavbarLink[]; right: NavbarLink[] } {
  const left: NavbarLink[] = [];
  const right: NavbarLink[] = [];

  for (const link of links) {
    if (link.rightAlign) right.push(link);
    else left.push(link);
  }

  return { left, right };
}

function normalizeUrl(url: string): string {
  // Legacy manager stores relative or absolute URLs.
  // Keep as-is, but ensure non-empty.
  return url?.trim() || '#';
}

function normalizeUrlMaybe(url: string | undefined): string {
  return normalizeUrl(url ?? '');
}

export function BrandNavbar({ settings, links, className = '' }: BrandNavbarProps) {
  const { left, right } = useMemo(() => splitByAlignment(links), [links]);

  const bgColor = settings?.bgColor ?? '#000000';
  const textColor = settings?.textColor ?? '#ffffff';

  const style: React.CSSProperties = {
    backgroundColor: bgColor,
    height: settings?.height
      ? `${settings.height}${settings.heightUnit ?? 'px'}`
      : undefined,
  };

  return (
    <nav className={className} style={style} aria-label="Primary">
      <div className="mx-auto flex items-center gap-3 px-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <NavGroup links={left} textColor={textColor} align="left" />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
          <NavGroup links={right} textColor={textColor} align="right" />
        </div>
      </div>
    </nav>
  );
}

function NavGroup({
  links,
  textColor,
  align,
}: {
  links: NavbarLink[];
  textColor: string;
  align: AlignGroup;
}) {
  return (
    <ul className={`flex items-center gap-1 ${align === 'right' ? 'justify-end' : ''}`}>
      {links.map((link, idx) => (
        <li key={`${link.title}-${idx}`} className="relative">
          <NavItem link={link} textColor={textColor} />
        </li>
      ))}
    </ul>
  );
}

function NavItem({
  link,
  textColor,
}: {
  link: NavbarLink;
  textColor: string;
}) {
  const hasDropdown = !!link.dropdown?.length;
  const [open, setOpen] = useState(false);

  const itemStyle: React.CSSProperties = {
    color: textColor,
  };

  if (!hasDropdown) {
    return (
      <a
        href={normalizeUrlMaybe(link.url)}
        className="inline-flex items-center rounded px-3 py-2 text-sm transition-opacity hover:opacity-80"
        style={itemStyle}
      >
        {link.title}
      </a>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="inline-flex items-center gap-1 rounded px-3 py-2 text-sm transition-opacity hover:opacity-80"
        style={itemStyle}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {link.title}
        <span className="text-xs" aria-hidden>
          ▾
        </span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 z-50 mt-1 min-w-48 overflow-hidden rounded border border-black/10 bg-white shadow"
        >
          {link.dropdown?.map((item, idx) => (
            <a
              key={`${item.title}-${idx}`}
              role="menuitem"
              href={normalizeUrl(item.url)}
              className="block px-3 py-2 text-sm text-black hover:bg-black/5"
            >
              {item.title}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
