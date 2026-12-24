const FRAME =
  "M23 76V70C23 62 19 56 14 56C19 56 23 50 23 42V27Q23 18 32 18H80Q89 18 89 27V42C89 50 93 56 98 56C93 56 89 62 89 70V85Q89 94 80 94H33";
const MONOGRAM = "M55 74V38H60C87 38 87 74 60 74ZM55 38H45C29 38 29 57 45 57H55M45 57L34 74";

/** public/logo.svg inlined, so its brace can trace how far down the page you are. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 112 112" aria-hidden className={className}>
      <rect width="112" height="112" rx="39" fill="white" />
      <g fill="none" stroke="black" strokeLinecap="round" strokeLinejoin="round">
        <path strokeWidth="5.5" d={FRAME} />
        <path strokeWidth="5.5" d={FRAME} pathLength={1} className="logo-progress" />
        <path strokeWidth="6.5" d={MONOGRAM} pathLength={1} className="logo-monogram" />
      </g>
    </svg>
  );
}
