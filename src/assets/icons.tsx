import type { SVGProps } from 'react';

export type IconName =
  | 'tire'
  | 'oil'
  | 'suspension'
  | 'brake'
  | 'electric'
  | 'paint'
  | 'spray'
  | 'alignment'
  | 'storage'
  | 'shop'
  | 'wash'
  | 'phone'
  | 'route'
  | 'calendar'
  | 'card'
  | 'star'
  | 'shield'
  | 'clock'
  | 'menu'
  | 'close'
  | 'arrow';

const baseProps = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

type IconComponent = (props: SVGProps<SVGSVGElement>) => JSX.Element;

export const icons: Record<IconName, IconComponent> = {
  tire: (props) => (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 4v3M12 17v3M4 12h3M17 12h3M6.3 6.3l2.1 2.1M15.6 15.6l2.1 2.1M17.7 6.3l-2.1 2.1M8.4 15.6l-2.1 2.1" />
    </svg>
  ),
  oil: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M4 15.5 13.5 6l4.5 4.5-8.8 8.8H4v-3.8Z" />
      <path d="M13.5 6 12 4.5 14.5 2l1.5 1.5" />
      <path d="M18 14c1.3 1.2 2 2.3 2 3.4a2 2 0 0 1-4 0c0-1.1.7-2.2 2-3.4Z" />
    </svg>
  ),
  suspension: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M6 4v16M18 4v16M9 7h6M9 12h6M9 17h6" />
      <path d="M5 8h2M17 8h2M5 16h2M17 16h2" />
    </svg>
  ),
  brake: (props) => (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="2" />
      <path d="M4 6.5 2.5 5M20 6.5 21.5 5M4 17.5 2.5 19M20 17.5l1.5 1.5" />
    </svg>
  ),
  electric: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M13 2 5 13h6l-1 9 8-12h-6l1-8Z" />
    </svg>
  ),
  paint: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M4 14h10a4 4 0 0 0 0-8H8a4 4 0 0 0-4 4v4Z" />
      <path d="M7 14v5M13 14v5M6 19h8M16 10h4M18 8v4" />
    </svg>
  ),
  spray: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M8 3h7v5H8zM10 8v3h3V8" />
      <path d="M7 21h7l-1-10H8L7 21Z" />
      <path d="M17 6h4M19 3v6M18 13h3M19 17h2" />
    </svg>
  ),
  alignment: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M4 6h16M4 18h16M8 10l4-4 4 4M8 14l4 4 4-4" />
    </svg>
  ),
  storage: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M4 7h16v12H4zM6 7l2-3h8l2 3" />
      <path d="M8 11h8M8 15h8" />
    </svg>
  ),
  shop: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M4 10h16l-1.5-5h-13L4 10Z" />
      <path d="M6 10v10h12V10M9 20v-6h6v6" />
    </svg>
  ),
  wash: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M6 16h12l-1.5-5h-9L6 16Z" />
      <path d="M7 16v3M17 16v3M8 8l2-4M12 8l2-5M16 8l2-4" />
    </svg>
  ),
  phone: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M7 4h3l1.5 4-2 1.2a11 11 0 0 0 5.3 5.3l1.2-2 4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 5 6.2 2 2 0 0 1 7 4Z" />
    </svg>
  ),
  route: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M6 4a3 3 0 0 0-3 3c0 2.5 3 5.5 3 5.5S9 9.5 9 7a3 3 0 0 0-3-3Z" />
      <path d="M18 11a3 3 0 0 0-3 3c0 2.5 3 5.5 3 5.5s3-3 3-5.5a3 3 0 0 0-3-3Z" />
      <path d="M6 7h.01M18 14h.01M8 18c-3 0-3-4 0-4h7" />
    </svg>
  ),
  calendar: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M7 3v3M17 3v3M4 8h16M5 5h14v15H5z" />
    </svg>
  ),
  card: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M3 6h18v12H3zM3 10h18M7 15h4" />
    </svg>
  ),
  star: (props) => (
    <svg {...baseProps} {...props}>
      <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
    </svg>
  ),
  shield: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-5" />
    </svg>
  ),
  clock: (props) => (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l3 2" />
    </svg>
  ),
  menu: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  close: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
  arrow: (props) => (
    <svg {...baseProps} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
};

type SvgIconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  label?: string;
};

export function SvgIcon({ name, label, ...props }: SvgIconProps) {
  const Icon = icons[name];

  return <Icon aria-hidden={label ? undefined : true} aria-label={label} focusable="false" {...props} />;
}
