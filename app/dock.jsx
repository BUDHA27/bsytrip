// SERVICE PILLAR DOCK — editorial hardware for Bsytrip
// Two variants: default (labeled hover-expand) + compact (fixed icon-only bottom nav)

const SERVICES = [
  { key:"flights",   title:"Flights",   Icon:IPlane, from:"#0A2540", to:"#0E3B5C", target:"#hero"      },
  { key:"hotels",    title:"Hotels",    Icon:IBuild, from:"#0E3B5C", to:"#E86A33", target:"#hotels"    },
  { key:"trains",    title:"Trains",    Icon:ITrain, from:"#1A2F1F", to:"#4F7A5F", target:"#hero"      },
  { key:"tours",     title:"Tours",     Icon:IMap,   from:"#E86A33", to:"#C94A1F", target:"#tours"     },
  { key:"corporate", title:"Corporate", Icon:IBrief, from:"#0A2540", to:"#0F0F10", target:"#corporate" },
];

const scrollToService = (key) => {
  const s = SERVICES.find(x=>x.key===key);
  if (!s) return;
  const el = document.querySelector(s.target);
  if (el) window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - 80, behavior:"smooth"});
};

// --- Desktop / primary: labeled hover-expand pill dock ---
const ServicePillarDock = ({onSelect}) => {
  return (
    <nav role="navigation" aria-label="Service selector"
         className="inline-flex items-center gap-3 rounded-full backdrop-blur-xl px-4 py-3"
         style={{
           background:"rgba(245,241,234,.72)",
           boxShadow:"0 12px 40px rgba(10,37,64,0.08), inset 0 0 0 1px rgba(10,37,64,.08)"
         }}>
      {SERVICES.map(s => {
        const Icon = s.Icon;
        return (
          <button key={s.key}
            onClick={()=>{ onSelect?.(s.key); scrollToService(s.key); }}
            aria-label={s.title}
            style={{ "--gf": s.from, "--gt": s.to }}
            className="spdock-pill group relative h-[56px] w-[56px] hover:w-[200px] rounded-full flex items-center justify-center overflow-hidden cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          >
            {/* rest fill */}
            <span className="absolute inset-0 rounded-full transition-opacity duration-500 group-hover:opacity-0"
                  style={{background:"#F5F1EA", boxShadow:"inset 0 0 0 1px rgba(10,37,64,.08), 0 4px 20px rgba(10,37,64,.08)"}}/>
            {/* hover gradient */}
            <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{background:"linear-gradient(135deg, var(--gf), var(--gt))"}}/>
            {/* hover gradient noise overlay */}
            <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none mix-blend-overlay"
                  style={{background:"url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='.6'/></svg>\")", opacity:0}}
                  onMouseEnter={()=>{}}
            />
            {/* subtle underlight — darker hue only, opacity 0.22 */}
            <span className="absolute -inset-2 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-[0.22] -z-10"
                  style={{background:"var(--gf)", filter:"blur(20px)"}}/>
            {/* icon (rest) */}
            <span className="relative z-10 transition-all duration-500 group-hover:scale-0"
                  style={{color:"#0A2540"}}>
              <Icon size={20} sw={1.75}/>
            </span>
            {/* label (hover) */}
            <span className="absolute z-10 scale-0 group-hover:scale-100 transition-transform duration-500"
                  style={{
                    transitionDelay:"150ms",
                    color:"#F5F1EA",
                    fontFamily:"'Plus Jakarta Sans', sans-serif",
                    fontWeight:600,
                    fontSize:"12px",
                    letterSpacing:"0.18em",
                    textTransform:"uppercase",
                    whiteSpace:"nowrap"
                  }}>
              {s.title}
            </span>
          </button>
        );
      })}
      <style>{`
        .spdock-pill{ transition: width 500ms cubic-bezier(0.34, 1.56, 0.64, 1); }
        .spdock-pill:focus-visible{ box-shadow: 0 0 0 2px #E86A33; }
      `}</style>
    </nav>
  );
};

// --- Compact: mobile bottom nav, icon-only, no expansion. ---
const ServicePillarDockCompact = ({onSelect}) => {
  const [active, setActive] = React.useState("flights");
  React.useEffect(()=>{
    const onScroll = () => {
      let best = SERVICES[0].key, bestTop = Infinity;
      for (const s of SERVICES){
        const el = document.querySelector(s.target);
        if (!el) continue;
        const t = Math.abs(el.getBoundingClientRect().top - 120);
        if (t < bestTop) { bestTop = t; best = s.key; }
      }
      setActive(best);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, {passive:true});
    return ()=> window.removeEventListener("scroll", onScroll);
  },[]);
  return (
    <nav role="navigation" aria-label="Service selector"
         className="inline-flex items-center gap-2 rounded-full backdrop-blur-xl px-2.5 py-2.5"
         style={{
           background:"rgba(245,241,234,.85)",
           boxShadow:"0 18px 50px rgba(10,37,64,0.18), inset 0 0 0 1px rgba(10,37,64,.08)"
         }}>
      {SERVICES.map(s => {
        const Icon = s.Icon; const isA = active === s.key;
        return (
          <button key={s.key}
            onClick={()=>{ onSelect?.(s.key); setActive(s.key); scrollToService(s.key); }}
            aria-label={s.title}
            className="relative w-[40px] h-[40px] rounded-full flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-offset-1 transition-all duration-300"
            style={{
              background: isA ? "#E86A33" : "transparent",
              color: isA ? "#F5F1EA" : "#0A2540",
              boxShadow: isA ? "0 4px 14px rgba(232,106,51,.35)" : "inset 0 0 0 1px rgba(10,37,64,.08)"
            }}>
            <Icon size={17} sw={1.75}/>
          </button>
        );
      })}
    </nav>
  );
};

Object.assign(window,{ServicePillarDock, ServicePillarDockCompact, SERVICES, scrollToService});
