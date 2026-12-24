/** The curly brace from the logo, opening beside the row in focus. Parent needs `group relative`. */
export function RowBrace() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 10 100"
      preserveAspectRatio="none"
      className="row-brace absolute -left-3.5 top-5 h-[calc(100%-2.5rem)] w-2 text-accent sm:-left-6 sm:w-2.5"
    >
      <path
        d="M9 1C5 1 5 4 5 9V41C5 47 4 50 1 50C4 50 5 53 5 59V91C5 96 5 99 9 99"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
