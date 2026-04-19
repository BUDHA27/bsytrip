// CompassButton — the elevated conversion CTA for Bsytrip
// Variants: flare (amber, primary) | anchor (midnight, secondary)
// Sizes:    sm (148×44) | md (184×52) | lg (220×60)

const CompassRose = () => (
  <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="absolute inset-y-0 h-full w-auto" style={{left:0}}>
    <defs>
      <filter id="cb-noise" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2"/>
        <feColorMatrix values="0 0 0 0 0.04  0 0 0 0 0.14  0 0 0 0 0.25  0 0 0 0.25 0"/>
        <feComposite in2="SourceGraphic" operator="in"/>
      </filter>
    </defs>
    {/* concentric medallion */}
    <circle cx="500" cy="500" r="500" fill="#0A2540"/>
    <circle cx="500" cy="500" r="475" fill="#0E3B5C"/>
    <circle cx="500" cy="500" r="425" fill="#F5F1EA"/>
    <circle cx="500" cy="500" r="380" fill="#0A2540"/>
    <circle cx="500" cy="500" r="330" fill="#E86A33"/>
    {/* tick marks on outer midnight ring */}
    {Array.from({length:32}).map((_,i)=>{
      const a = (i*360/32) * Math.PI/180;
      const r1 = 498, r2 = i%8===0 ? 462 : 478;
      const x1 = 500 + Math.cos(a)*r1, y1 = 500 + Math.sin(a)*r1;
      const x2 = 500 + Math.cos(a)*r2, y2 = 500 + Math.sin(a)*r2;
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F5F1EA" strokeOpacity={i%8===0?0.9:0.35} strokeWidth={i%8===0?5:2}/>;
    })}
    {/* 8-point compass rose star */}
    {/* diagonal blunt arms (NE, SE, SW, NW) */}
    <g fill="#F5F1EA" opacity="0.75">
      <path d="M500,500 L620,380 L560,500 Z"/>
      <path d="M500,500 L620,620 L500,560 Z"/>
      <path d="M500,500 L380,620 L440,500 Z"/>
      <path d="M500,500 L380,380 L500,440 Z"/>
    </g>
    {/* cardinal tapered arms (N, E, S, W) */}
    <g fill="#F5F1EA">
      <path d="M500,180 Q510,420 530,500 L500,490 L470,500 Q490,420 500,180 Z"/>
      <path d="M820,500 Q580,510 500,530 L510,500 L500,470 Q580,490 820,500 Z"/>
      <path d="M500,820 Q490,580 470,500 L500,510 L530,500 Q510,580 500,820 Z"/>
      <path d="M180,500 Q420,490 500,470 L490,500 L500,530 Q420,510 180,500 Z"/>
    </g>
    {/* center hub */}
    <circle cx="500" cy="500" r="28" fill="#0A2540"/>
    <circle cx="500" cy="500" r="10" fill="#E86A33"/>
  </svg>
);

const CompassButton = React.forwardRef(function CompassButton(
  { variant="flare", size="md", className="", children, onClick, ...rest }, ref
) {
  const sizes = {
    sm: { w:148, h:44, fs:13 },
    md: { w:184, h:52, fs:14 },
    lg: { w:220, h:60, fs:15 },
  }[size] || { w:184, h:52, fs:14 };

  const chrome = variant === "anchor"
    ? { bg:"#0A2540", label:"#F5F1EA" }
    : { bg:"#E86A33", label:"#0A2540" };

  const label = typeof children === "string" ? children : null;

  return (
    <button
      ref={ref}
      onClick={onClick}
      aria-label={rest["aria-label"] || label || undefined}
      {...rest}
      className={`cb-root group relative inline-flex items-center justify-center overflow-hidden rounded-full border-none ${className}`}
      style={{
        width: sizes.w, height: sizes.h, background: chrome.bg,
        boxShadow: "0 16px 40px -12px rgba(10,37,64,0.35), 0 4px 12px -2px rgba(10,37,64,0.15)",
        transition: "transform 300ms ease, box-shadow 300ms ease",
        cursor: "pointer"
      }}
    >
      {/* Spinning compass — pinned left, expands on hover */}
      <span
        aria-hidden="true"
        className="cb-compass motion-safe:animate-[cb-spin_8s_linear_infinite] motion-reduce:animate-none absolute inset-y-0 pointer-events-none"
        style={{
          left: -sizes.h,
          height: sizes.h,
          width: sizes.h,
          transition: "left 350ms ease, width 350ms ease",
        }}
      >
        <CompassRose/>
      </span>
      {/* Label */}
      <span
        className="cb-label relative z-10 transition-colors duration-300"
        style={{
          color: chrome.label,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 600,
          fontSize: sizes.fs,
          letterSpacing: "0.02em",
          whiteSpace: "nowrap",
        }}
      >
        {children}
      </span>

      <style>{`
        @keyframes cb-spin { from { transform: rotate(0deg);} to { transform: rotate(360deg);} }
        .cb-compass > svg { animation: inherit; }
        .cb-root:hover { transform: translateY(3px);
          box-shadow: 0 6px 20px -8px rgba(10,37,64,0.30), 0 2px 6px -1px rgba(10,37,64,0.12) !important;
        }
        .cb-root:hover .cb-compass { left: 0 !important; width: 100% !important; }
        .cb-root:hover .cb-label { color: transparent !important; }
        .cb-root:focus-visible { outline: none; box-shadow: 0 0 0 2px #F5F1EA, 0 0 0 4px #E86A33 !important; }
        .cb-root:disabled { opacity: .5; pointer-events:none; box-shadow:none; }
        @media (prefers-reduced-motion: reduce){
          .cb-root:hover .cb-compass { left: ${-sizes.h}px !important; width: ${sizes.h}px !important; }
          .cb-root:hover .cb-label { color: ${chrome.label} !important; opacity:.8 !important; }
        }
      `}</style>
    </button>
  );
});

Object.assign(window,{CompassButton, CompassRose});
