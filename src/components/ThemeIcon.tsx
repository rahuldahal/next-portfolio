const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];

/** A sun that closes into a moon. The .light class on <html> decides which one you see. */
export function ThemeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="theme-icon pointer-events-none size-4.5">
      <mask id="theme-icon-mask">
        <rect width="24" height="24" fill="white" />
        <circle className="theme-icon-shadow" cx="12" cy="12" r="7.5" fill="black" />
      </mask>
      <g mask="url(#theme-icon-mask)">
        <circle className="theme-icon-disc" cx="12" cy="12" r="8.5" fill="currentColor" />
      </g>
      <g className="theme-icon-rays" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
        {RAYS.map((angle) => (
          <path key={angle} d="M12 2.5V4.25" transform={`rotate(${angle} 12 12)`} />
        ))}
      </g>
    </svg>
  );
}
