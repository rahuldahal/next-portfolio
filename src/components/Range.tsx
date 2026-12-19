// Sample successive contour lines across a stylized Himalayan skyline.
export function Range() {
  const peaks = [178,157,164,137,145,112,91,106,115,104,78,65,36,54,82,88,109,96,77,98,122,128,150,144,164];
  return (
    <svg viewBox="0 0 480 244" aria-hidden="true" className="w-full text-accent">
      <defs>
        <linearGradient id="ridge">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".3" stopColor="currentColor" />
          <stop offset=".72" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="328" cy="56" r="23" fill="currentColor" />
      {Array.from({length: 46}, (_, i) => (
        <circle key={i} cx={i*137%460+10} cy={i*i*37%106+5} r={i%5 ? .7 : 1.2} fill="currentColor" opacity=".55" />
      ))}
      {Array.from({length: 38}, (_, i) => {
        const t = i/38;
        const points = Array.from({length: 241}, (_, j) => {
          const x = j*2;
          const k = Math.min(23, Math.floor(j/10));
          const height = peaks[k]+(peaks[k+1]-peaks[k])*(j/10-k);
          const ripple = 3*Math.sin(x*.32+i*.25)+1.4*Math.cos(x*.84-i*.23);
          const roll = Math.sin(x/58+i*.15)*18+Math.cos(x/28-i*.12)*8;
          const y = (height+ripple)*(1-t)**2 + (2*t-t*t)*(150+80*t+roll);
          return x+','+y.toFixed(1);
        });
        return <polyline key={i} points={points.join(' ')} fill="none" stroke="url(#ridge)" strokeWidth="1.2" opacity={1-t} />;
      })}
    </svg>
  );
}
