import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const base = (size: number): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
  focusable: false,
});

export function YouTubeIcon({ size = 20, ...rest }: IconProps) {
  return (
    <svg {...base(size)} {...rest}>
      <path
        fill="currentColor"
        d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9l5.8 3.1-5.8 3.1Z"
      />
    </svg>
  );
}

export function InstagramIcon({ size = 20, ...rest }: IconProps) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth={2} {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ArrowIcon({ size = 18, ...rest }: IconProps) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" {...rest}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ExternalIcon({ size = 16, ...rest }: IconProps) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" {...rest}>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function MenuIcon({ open, size = 24 }: { open: boolean; size?: number }) {
  return (
    <svg {...base(size)} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
      {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
    </svg>
  );
}

/** Soft organic blob used behind illustrations, echoing the grassy patches in the book art. */
export function Blob({ color, className, variant = 0 }: { color: string; className?: string; variant?: 0 | 1 | 2 }) {
  const paths = [
    'M421 76c58 48 84 135 60 212s-96 144-182 157S121 418 72 350 13 187 63 114 166 4 258 3s105 25 163 73Z',
    'M437 118c41 64 40 159-6 226s-138 107-224 98S48 383 23 304 14 134 77 79 222-6 302 8s94 46 135 110Z',
    'M455 210c10 84-44 172-127 211s-196 30-262-24S-11 248 37 166 165 22 262 20s183 106 193 190Z',
  ];
  return (
    <svg className={className} viewBox="0 0 500 460" aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <path fill={color} d={paths[variant]} />
    </svg>
  );
}
