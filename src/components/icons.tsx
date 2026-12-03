import type { ReactNode } from "react";

interface IconProps {
  className?: string;
}

function Svg({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}

export const Icons = {
  copy: (props: IconProps) => (
    <Svg {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" />
    </Svg>
  ),
  check: (props: IconProps) => (
    <Svg {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Svg>
  ),
  checkCircle: (props: IconProps) => (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.8 2.8 5.7-5.8" />
    </Svg>
  ),
  sun: (props: IconProps) => (
    <Svg {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
    </Svg>
  ),
  moon: (props: IconProps) => (
    <Svg {...props}>
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
    </Svg>
  ),
  auto: (props: IconProps) => (
    <Svg {...props}>
      <rect x="3" y="4.5" width="18" height="12" rx="2.5" />
      <path d="M8.5 20h7M12 16.5V20" />
    </Svg>
  ),
  speakerOn: (props: IconProps) => (
    <Svg {...props}>
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" />
      <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
    </Svg>
  ),
  speakerOff: (props: IconProps) => (
    <Svg {...props}>
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" />
      <path d="M16 9.5l5 5M21 9.5l-5 5" />
    </Svg>
  ),
  map: (props: IconProps) => (
    <Svg {...props}>
      <path d="M4 6.5h16M4 12h16M4 17.5h10" />
    </Svg>
  ),
  close: (props: IconProps) => (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  ),
  prev: (props: IconProps) => (
    <Svg {...props}>
      <path d="M15 5l-7 7 7 7" />
    </Svg>
  ),
  next: (props: IconProps) => (
    <Svg {...props}>
      <path d="M9 5l7 7-7 7" />
    </Svg>
  ),
  play: (props: IconProps) => (
    <Svg {...props}>
      <path d="M8 5.5v13l11-6.5z" />
    </Svg>
  ),
  pause: (props: IconProps) => (
    <Svg {...props}>
      <path d="M8 5.5v13M16 5.5v13" />
    </Svg>
  ),
  skipPrev: (props: IconProps) => (
    <Svg {...props}>
      <path d="M6 5.5v13M18 5.5l-9 6.5 9 6.5z" />
    </Svg>
  ),
  skipNext: (props: IconProps) => (
    <Svg {...props}>
      <path d="M18 5.5v13M6 5.5l9 6.5-9 6.5z" />
    </Svg>
  ),
  replay: (props: IconProps) => (
    <Svg {...props}>
      <path d="M4 12a8 8 0 1 0 2.6-5.9M4 4.5v4.8h4.8" />
    </Svg>
  ),
  shuffle: (props: IconProps) => (
    <Svg {...props}>
      <path d="M3.5 7h3.2c3 0 4.6 2 6.3 5s3.3 5 6.3 5H21M3.5 17h3.2c1.4 0 2.5-.5 3.4-1.4M13 8.4c1-1 2.1-1.4 3.4-1.4H21M18.5 4.5L21 7l-2.5 2.5M18.5 14.5L21 17l-2.5 2.5" />
    </Svg>
  ),
  link: (props: IconProps) => (
    <Svg {...props}>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </Svg>
  ),
  lock: (props: IconProps) => (
    <Svg {...props}>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </Svg>
  ),
  unlock: (props: IconProps) => (
    <Svg {...props}>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 0 1 7.7-1.5" />
    </Svg>
  ),
  bulb: (props: IconProps) => (
    <Svg {...props}>
      <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
    </Svg>
  ),
  book: (props: IconProps) => (
    <Svg {...props}>
      <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v16H6.5A1.5 1.5 0 0 0 5 20.5z" />
      <path d="M5 20.5A1.5 1.5 0 0 0 6.5 22H19" />
    </Svg>
  ),
  warning: (props: IconProps) => (
    <Svg {...props}>
      <path d="M12 3.5l9.5 16.5h-19z" />
      <path d="M12 10v4.5M12 17.2v.1" />
    </Svg>
  ),
  star: (props: IconProps) => (
    <Svg {...props}>
      <path d="M12 3.5l2.6 5.6 6 .7-4.5 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.5-4.1 6-.7z" />
    </Svg>
  ),
  trophy: (props: IconProps) => (
    <Svg {...props}>
      <path d="M7 4h10v4a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20.5h7M10 17h4" />
    </Svg>
  ),
  pencil: (props: IconProps) => (
    <Svg {...props}>
      <path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19zM14 7l3 3" />
    </Svg>
  ),
  compass: (props: IconProps) => (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5z" />
    </Svg>
  ),
  sparkles: (props: IconProps) => (
    <Svg {...props}>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    </Svg>
  ),
  note: (props: IconProps) => (
    <Svg {...props}>
      <path d="M5 4h14v12l-5 5H5zM14 21v-5h5" />
    </Svg>
  ),
  flip: (props: IconProps) => (
    <Svg {...props}>
      <path d="M4 9a8 8 0 0 1 14-3M20 15a8 8 0 0 1-14 3M18.5 2.5v4h-4M5.5 21.5v-4h4" />
    </Svg>
  ),
  chevronDown: (props: IconProps) => (
    <Svg {...props}>
      <path d="M6 9l6 6 6-6" />
    </Svg>
  ),
  hash: (props: IconProps) => (
    <Svg {...props}>
      <path d="M9 4L7 20M17 4l-2 16M4.5 9h15M3.5 15h15" />
    </Svg>
  ),
};
