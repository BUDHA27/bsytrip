// Bsytrip GlassButton — primary conversion CTA.
// Adapted from LiquidButton: preserved (1) SVG displacementMap filter,
// (2) layered inset shadow glass geometry, (3) subtle hover scale.
// Rebuilt: palette tinted to Bsytrip (no pure black/white), restrained
// refraction (scale=28, not 70), two variants (flare|anchor), three sizes.
//
// The <GlassFilter/> SVG def should be mounted ONCE per page (see App root).
// All GlassButton instances reference it via backdrop-filter: url(#bsytrip-glass).

const GlassFilter = () => (
  <svg className="hidden" aria-hidden="true" style={{position:"absolute",width:0,height:0,pointerEvents:"none"}}>
    <defs>
      <filter id="bsytrip-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.015 0.015" numOctaves="2" seed="3" result="turbulence"/>
        <feGaussianBlur in="turbulence" stdDeviation="1.5" result="softNoise"/>
        <feDisplacementMap in="SourceGraphic" in2="softNoise" scale="28" xChannelSelector="R" yChannelSelector="G" result="displaced"/>
        <feGaussianBlur in="displaced" stdDeviation="1.2" result="finalBlur"/>
        <feComposite in="finalBlur" in2="finalBlur" operator="over"/>
      </filter>
    </defs>
  </svg>
);

const GLASS_SIZES = {
  sm: { h: 40, px: 20, fs: 13 },
  md: { h: 52, px: 28, fs: 14 },
  lg: { h: 60, px: 36, fs: 15 },
};

// Palette-tinted inset shadow stacks. All colors come from Bsytrip palette.
// Midnight #0A2540 = 10,37,64  ·  Ivory #F5F1EA = 245,241,234  ·  Amber #E86A33 = 232,106,51
const FLARE_SHADOW = [
  "0 0 6px rgba(10,37,64,0.04)",
  "0 2px 6px rgba(10,37,64,0.10)",
  "inset 3px 3px 0.5px -3px rgba(10,37,64,0.95)",
  "inset -3px -3px 0.5px -3px rgba(10,37,64,0.85)",
  "inset 1px 1px 1px -0.5px rgba(10,37,64,0.60)",
  "inset -1px -1px 1px -0.5px rgba(10,37,64,0.60)",
  "inset 0 0 6px 6px rgba(245,241,234,0.12)",
  "inset 0 0 2px 2px rgba(245,241,234,0.06)",
  "0 0 12px rgba(232,106,51,0.25)",
].join(", ");
const FLARE_SHADOW_HOVER = FLARE_SHADOW.replace(
  "0 0 12px rgba(232,106,51,0.25)",
  "0 0 18px rgba(232,106,51,0.40)"
);

const ANCHOR_SHADOW = [
  "0 0 6px rgba(10,37,64,0.06)",
  "0 2px 8px rgba(10,37,64,0.14)",
  "inset 3px 3px 0.5px -3px rgba(10,37,64,0.95)",
  "inset -3px -3px 0.5px -3px rgba(10,37,64,0.85)",
  "inset 1px 1px 1px -0.5px rgba(10,37,64,0.60)",
  "inset -1px -1px 1px -0.5px rgba(10,37,64,0.60)",
  "inset 0 0 6px 6px rgba(245,241,234,0.10)",
  "inset 0 0 2px 2px rgba(245,241,234,0.05)",
  "0 0 12px rgba(245,241,234,0.18)",
].join(", ");
const ANCHOR_SHADOW_HOVER = ANCHOR_SHADOW.replace(
  "0 0 12px rgba(245,241,234,0.18)",
  "0 0 18px rgba(245,241,234,0.30)"
);

const GlassButton = React.forwardRef(function GlassButton(
  { variant = "flare", size = "md", className = "", children, disabled, style, ...rest },
  ref
) {
  const s = GLASS_SIZES[size] || GLASS_SIZES.md;
  const isFlare = variant === "flare";
  const fill = isFlare ? "#E86A33" : "#0A2540";
  const labelColor = isFlare ? "#0A2540" : "#F5F1EA";
  const baseShadow = isFlare ? FLARE_SHADOW : ANCHOR_SHADOW;
  const hoverShadow = isFlare ? FLARE_SHADOW_HOVER : ANCHOR_SHADOW_HOVER;

  return (
    <button
      ref={ref}
      disabled={disabled}
      {...rest}
      className={`gb-root group relative inline-flex items-center justify-center overflow-hidden rounded-full border-0 ${className}`}
      style={{
        height: s.h,
        paddingLeft: s.px,
        paddingRight: s.px,
        background: fill,
        boxShadow: baseShadow,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "transform 400ms cubic-bezier(0.22,1,0.36,1), filter 400ms cubic-bezier(0.22,1,0.36,1), box-shadow 400ms cubic-bezier(0.22,1,0.36,1)",
        ...style,
      }}
    >
      {/* Glass distortion overlay — mounted behind content, isolates own filter context */}
      <span
        aria-hidden="true"
        className="gb-glass absolute inset-0 isolate rounded-full pointer-events-none"
        style={{
          backdropFilter: disabled ? "none" : "url(#bsytrip-glass)",
          WebkitBackdropFilter: disabled ? "none" : "url(#bsytrip-glass)",
          zIndex: 0,
        }}
      />
      {/* Label */}
      <span
        className="gb-label relative pointer-events-none"
        style={{
          zIndex: 1,
          color: labelColor,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 600,
          fontSize: s.fs,
          letterSpacing: "0.02em",
          whiteSpace: "nowrap",
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        {children}
      </span>

      <style>{`
        .gb-root:focus-visible { outline: none; box-shadow: ${baseShadow}, 0 0 0 2px #F5F1EA, 0 0 0 4px #E86A33 !important; }
        @media (hover: hover) {
          .gb-root:hover:not(:disabled) {
            transform: scale(1.03);
            filter: brightness(1.06);
            box-shadow: ${hoverShadow} !important;
          }
          .gb-root:active:not(:disabled) {
            transform: scale(0.98);
            filter: brightness(0.95);
            transition-duration: 120ms !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .gb-root { transition: opacity 200ms ease !important; }
          .gb-root:hover:not(:disabled) { transform: none !important; filter: none !important; }
          .gb-root:active:not(:disabled) { transform: none !important; }
        }
        @supports not (backdrop-filter: url(#bsytrip-glass)) {
          .gb-glass { background: rgba(245,241,234,0.06); border: 1px solid rgba(245,241,234,0.12); }
        }
      `}</style>
    </button>
  );
});

Object.assign(window, { GlassButton, GlassFilter });
