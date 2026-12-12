import React from 'react';

interface IconProps {
  className?: string;
}

export function BehanceIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M8.84 10.89c1.2-.5 1.88-1.41 1.88-2.76 0-2.16-1.6-3.38-4.27-3.38H1.5v14.5h5.27c2.9 0 4.65-1.39 4.65-3.95 0-1.76-.86-3.03-2.58-3.41zM4.3 7.11h2.15c1.1 0 1.72.46 1.72 1.38 0 .93-.63 1.43-1.72 1.43H4.3V7.11zm2.28 9.75H4.3v-3.54h2.36c1.25 0 1.98.56 1.98 1.77 0 1.19-.73 1.77-2.06 1.77zM14.72 6.08h5.35v1.63h-5.35V6.08zm2.72 2.93c-3.07 0-5.05 2.13-5.05 5.31 0 3.24 1.96 5.21 5.14 5.21 2.26 0 3.9-.98 4.64-2.78h-2.56c-.38.58-1.08.92-1.99.92-1.45 0-2.4-.84-2.55-2.34h7.3c.05-.36.08-.77.08-1.15 0-3.13-1.88-5.17-5.01-5.17zm-2.31 4.13c.21-1.31 1.04-2.14 2.28-2.14 1.27 0 2.09.82 2.24 2.14h-4.52z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
