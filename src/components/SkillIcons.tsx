import type { ReactNode } from "react";

type IconProps = {
  className?: string;
};

function StrokeIcon({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {children}
    </svg>
  );
}

export function IconCode({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M8 7 3 12l5 5" />
      <path d="m16 7 5 5-5 5" />
      <path d="m14 4-4 16" />
    </StrokeIcon>
  );
}

export function IconTypeScript({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path d="M8 10.5h8" />
      <path d="M12 10.5V17" />
      <path d="M14.5 17h2" />
    </StrokeIcon>
  );
}

export function IconReact({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <circle cx="12" cy="12" r="2.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        transform="rotate(120 12 12)"
      />
    </StrokeIcon>
  );
}

export function IconNext({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M9 8v8" />
      <path d="M9 8h3.2a3 3 0 0 1 0 6H9" />
      <path d="m14.5 14 2.5 2" />
    </StrokeIcon>
  );
}

export function IconTailwind({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M4.5 12c1.5-4 3.5-6 6-6 2.5 0 3.5 2 5 2s3.5-2 4.5-2" />
      <path d="M4.5 16c1.5-4 3.5-6 6-6 2.5 0 3.5 2 5 2s3.5-2 4.5-2" />
    </StrokeIcon>
  );
}

export function IconServer({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <rect x="3.5" y="4" width="17" height="6" rx="1.5" />
      <rect x="3.5" y="14" width="17" height="6" rx="1.5" />
      <path d="M7 7h.01" />
      <path d="M7 17h.01" />
      <path d="M11 7h4" />
      <path d="M11 17h4" />
    </StrokeIcon>
  );
}

export function IconNest({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M12 3.5c-3.5 1.5-6 4.8-6 8.7 0 4 2.7 7.3 6 8.3 3.3-1 6-4.3 6-8.3 0-3.9-2.5-7.2-6-8.7Z" />
      <circle cx="12" cy="13" r="2" />
      <path d="M12 3.5V7" />
    </StrokeIcon>
  );
}

export function IconApi({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M4 8h6" />
      <path d="M4 12h10" />
      <path d="M4 16h7" />
      <path d="M16 8h4" />
      <path d="M18 8v10" />
      <circle cx="18" cy="18" r="1.2" fill="currentColor" stroke="none" />
    </StrokeIcon>
  );
}

export function IconDatabase({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <ellipse cx="12" cy="6" rx="7" ry="2.5" />
      <path d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" />
      <path d="M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
    </StrokeIcon>
  );
}

export function IconPrisma({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="m12 3 7 16H5L12 3Z" />
      <path d="m12 3-2.5 13.5" />
    </StrokeIcon>
  );
}

export function IconCloud({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M7.5 18h9.2a4.3 4.3 0 0 0 .6-8.55 5.5 5.5 0 0 0-10.5 1.7A3.7 3.7 0 0 0 7.5 18Z" />
    </StrokeIcon>
  );
}

export function IconGit({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="6" r="2" />
      <circle cx="12" cy="18" r="2" />
      <path d="M6 8v2a4 4 0 0 0 4 4h0a4 4 0 0 0 4-4V8" />
      <path d="M12 14v2" />
    </StrokeIcon>
  );
}

export function IconTerminal({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="m7.5 9 3 2.5-3 2.5" />
      <path d="M13 14h3.5" />
    </StrokeIcon>
  );
}

export function IconLock({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      <path d="M12 15v2" />
    </StrokeIcon>
  );
}

export function IconTriangle({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="m12 4 9 15H3L12 4Z" />
    </StrokeIcon>
  );
}
