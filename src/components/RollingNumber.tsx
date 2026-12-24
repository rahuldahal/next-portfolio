const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** Rolls each digit to its next value. Screen readers get the plain text. */
export function RollingNumber({ value }: { value: string }) {
  return (
    <span className="tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden className="select-none">
        {[...value].map((char, index) => {
          // Keyed from the right, so the ones column survives when 10 becomes 9.
          const key = value.length - index;
          if (!/\d/.test(char)) return <span key={key}>{char}</span>;
          return (
            <span key={key} className="relative inline-block">
              <span className="invisible">{char}</span>
              <span className="absolute inset-0 overflow-hidden">
                <span className="rolling-column block" style={{ transform: `translateY(${-Number(char)}lh)` }}>
                  {DIGITS.map((digit) => <span key={digit} className="block">{digit}</span>)}
                </span>
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
