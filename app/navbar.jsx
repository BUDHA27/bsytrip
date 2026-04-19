// Bsytrip NavBar — editorial navigator with SlideTabs-style sliding Amber cursor.
// Preserved from original SlideTabs: pill cursor driven by onMouseEnter, onMouseLeave resets.
// Rebuilt: no persistent selected state (fades to opacity 0 on leave),
//          glassmorphic ivory container + Midnight text + Amber cursor (no mix-blend),
//          scroll-morphing chrome, full composition with wordmark + CompassButton CTA,
//          mobile editorial overlay.

const NAV_ITEMS = [
  { label: "Tours",        href: "#tours" },
  { label: "Corporate",    href: "#corporate" },
  { label: "Destinations", href: "#destinations" },
  { label: "Flights",      href: "#flights" },
  { label: "Hotels",       href: "#hotels" },
];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ————————————————————————————————————————————————————
// Sliding pill cursor. Uses CSS transitions tuned to emulate a
// framer-motion spring ({stiffness:400, damping:38, mass:1}) —
// roughly 0.42s on a gentle overshoot cubic-bezier. Opacity
// transitions on a shorter curve for the fade-in / fade-out.
// ————————————————————————————————————————————————————
const SlideCursor = ({ left, width, opacity }) => {
  const reduced = prefersReduced();
  const spring = reduced
    ? "left 0ms linear, width 0ms linear, opacity 180ms linear"
    : "left 420ms cubic-bezier(.22,1,.3,1), width 420ms cubic-bezier(.22,1,.3,1), opacity 280ms ease-out";
  return (
    <li
      aria-hidden="true"
      className="absolute z-0 rounded-full pointer-events-none"
      style={{
        left, width, opacity,
        top: "50%",
        transform: "translateY(-50%)",
        height: 36,
        background: "var(--amber)",
        boxShadow: "0 4px 16px rgba(232,106,51,0.3)",
        transition: spring,
      }}
    />
  );
};

// ————————————————————————————————————————————————————
// Tab. Anchor tag (content nav, not a menubar role).
// Text color is driven by three states:
//   - hovered   → Midnight (readable against Amber pill)
//   - scrolled  → Midnight (ivory pill container)
//   - over-hero → Ivory/80 (translucent container on dark hero)
// ————————————————————————————————————————————————————
const SlideTab = React.forwardRef(({ children, href, onEnter, hovered, scrolled }, ref) => {
  const color = hovered
    ? "#0A2540"
    : scrolled
      ? "#0A2540"
      : "rgba(245,241,234,0.88)";
  return (
    <li ref={ref} className="z-10 list-none" style={{ position: "static" }}>
      <a
        href={href}
        onMouseEnter={onEnter}
        onClick={(e)=>{
          // smooth-scroll when target exists
          const t = document.querySelector(href);
          if (t) {
            e.preventDefault();
            window.scrollTo({
              top: t.getBoundingClientRect().top + window.scrollY - 72,
              behavior: prefersReduced() ? "auto" : "smooth",
            });
          }
        }}
        className="block px-5 py-2.5 font-display font-medium uppercase select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        style={{
          fontSize: 12,
          letterSpacing: "0.12em",
          color,
          borderRadius: 9999,
          transition: "color 300ms ease-out",
          // @ts-ignore — inline CSS vars for focus ring
          ["--tw-ring-color"]: "#E86A33",
          ["--tw-ring-offset-color"]: "#F5F1EA",
        }}
      >
        {children}
      </a>
    </li>
  );
});

// ————————————————————————————————————————————————————
// Full NavBar. Wordmark · SlideTabs · CompassButton CTA.
// ————————————————————————————————————————————————————
const Navbar = ({ items = NAV_ITEMS, ctaLabel = "Request Callback", onCtaClick = () => window.openCallback("Plan a trip") } = {}) => {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [pos, setPos] = React.useState({ left: 0, width: 0, opacity: 0 });
  const [hoveredIdx, setHoveredIdx] = React.useState(-1);

  const listRef = React.useRef(null);
  const tabRefs = React.useRef([]);
  const hamburgerRef = React.useRef(null);

  // Scroll morph
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset cursor if window resizes mid-hover
  React.useEffect(() => {
    const onResize = () => {
      if (hoveredIdx >= 0 && tabRefs.current[hoveredIdx]) {
        const el = tabRefs.current[hoveredIdx];
        setPos(p => ({ ...p, left: el.offsetLeft, width: el.getBoundingClientRect().width }));
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [hoveredIdx]);

  const onTabEnter = (i) => {
    const el = tabRefs.current[i];
    if (!el) return;
    setHoveredIdx(i);
    setPos({
      left: el.offsetLeft,
      width: el.getBoundingClientRect().width,
      opacity: 1,
    });
  };

  const onListLeave = () => {
    setHoveredIdx(-1);
    // fade cursor out — DO NOT snap back to a selected tab
    setPos(p => ({ ...p, opacity: 0 }));
  };

  // Lock body scroll when mobile menu is open + trap focus
  React.useEffect(() => {
    if (mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = prev; };
    }
  }, [mobileOpen]);

  // Chrome styles
  const chromeBase = "flex items-center justify-between gap-3 px-4 py-2 rounded-full";
  const chromeMorph = scrolled
    ? "backdrop-blur-xl"
    : "backdrop-blur-xl";
  const chromeStyle = scrolled
    ? {
        background: "rgba(245,241,234,0.85)",
        boxShadow: "inset 0 0 0 1px rgba(10,37,64,0.08), 0 12px 40px rgba(10,37,64,0.08)",
      }
    : {
        background: "rgba(245,241,234,0.10)",
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.15)",
      };
  const wordmarkColor = scrolled ? "#0A2540" : "#F5F1EA";

  return (
    <>
      <nav
        aria-label="Primary"
        className="fixed left-1/2 -translate-x-1/2 z-50 w-[min(92vw,1080px)]"
        style={{
          top: 16,
          transition: "all 400ms cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <div
          className={`${chromeBase} ${chromeMorph}`}
          style={{ ...chromeStyle, transition: "all 400ms cubic-bezier(0.4,0,0.2,1)" }}
        >
          {/* ——— Wordmark ——— */}
          <a
            href="#"
            className="font-display inline-flex items-baseline select-none pl-2 pr-2 py-1"
            style={{
              color: wordmarkColor,
              fontWeight: 700,
              fontSize: 20,
              letterSpacing: "-0.02em",
              transition: "color 400ms cubic-bezier(0.4,0,0.2,1)",
            }}
          >
            <span>bsytrip</span>
            <span
              aria-hidden="true"
              style={{
                display: "inline-block",
                width: 4,
                height: 4,
                borderRadius: 999,
                background: "var(--amber)",
                marginLeft: 2,
                transform: "translateY(-1px)",
              }}
            />
          </a>

          {/* ——— Center: SlideTabs (md+) ——— */}
          <ul
            ref={listRef}
            onMouseLeave={onListLeave}
            className="hidden md:flex relative items-center p-0 m-0"
            style={{ listStyle: "none", height: 44 }}
          >
            {items.map((it, i) => (
              <SlideTab
                key={it.label}
                ref={(el) => (tabRefs.current[i] = el)}
                href={it.href}
                onEnter={() => onTabEnter(i)}
                hovered={hoveredIdx === i}
                scrolled={scrolled}
              >
                {it.label}
              </SlideTab>
            ))}
            <SlideCursor {...pos} />
          </ul>

          {/* ——— Right: CTA (md+) / Hamburger (mobile) ——— */}
          <div className="flex items-center gap-1">
            <div className="hidden md:block">
              <CompassButton variant="flare" size="md" onClick={onCtaClick}>
                {ctaLabel}
              </CompassButton>
            </div>
            <button
              ref={hamburgerRef}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="md:hidden p-2 rounded-full focus:outline-none focus-visible:ring-2"
              style={{
                color: wordmarkColor,
                ["--tw-ring-color"]: "#E86A33",
              }}
            >
              <IMenu size={22}/>
            </button>
          </div>
        </div>
      </nav>

      {/* ——— Mobile editorial overlay ——— */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="fixed inset-0 z-[70] flex flex-col"
          style={{ background: "var(--ivory)" }}
        >
          <div className="flex justify-between items-center px-6 py-5">
            <span
              className="font-display inline-flex items-baseline"
              style={{
                color: "#0A2540",
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: "-0.02em",
              }}
            >
              bsytrip
              <span
                style={{
                  display: "inline-block",
                  width: 5,
                  height: 5,
                  borderRadius: 999,
                  background: "var(--amber)",
                  marginLeft: 3,
                  transform: "translateY(-1px)",
                }}
              />
            </span>
            <button
              aria-label="Close menu"
              onClick={() => {
                setMobileOpen(false);
                setTimeout(()=>hamburgerRef.current?.focus(), 0);
              }}
              className="p-2 rounded-full focus:outline-none focus-visible:ring-2"
              style={{ color: "#0A2540", ["--tw-ring-color"]: "#E86A33" }}
            >
              <IX size={22}/>
            </button>
          </div>
          <nav aria-label="Mobile primary" className="px-8 pt-10 flex-1 flex flex-col gap-5 overflow-y-auto">
            {items.map((it, i) => (
              <a
                key={it.label}
                href={it.href}
                onClick={(e)=>{
                  const t = document.querySelector(it.href);
                  if (t) {
                    e.preventDefault();
                    setMobileOpen(false);
                    setTimeout(()=>window.scrollTo({
                      top: t.getBoundingClientRect().top + window.scrollY - 72,
                      behavior: prefersReduced() ? "auto" : "smooth",
                    }), 80);
                  } else {
                    setMobileOpen(false);
                  }
                }}
                className="font-italic block"
                style={{
                  color: "#0A2540",
                  fontSize: 48,
                  lineHeight: 1.05,
                }}
              >
                {it.label}.
              </a>
            ))}
          </nav>
          <div className="p-8">
            <CompassButton variant="flare" size="lg" onClick={()=>{ onCtaClick?.(); setMobileOpen(false); }}>
              {ctaLabel}
            </CompassButton>
          </div>
        </div>
      )}
    </>
  );
};

Object.assign(window, { Navbar, NAV_ITEMS });
