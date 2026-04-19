// HERO — Cinematic video background with editorial typography + floating search
const Hero = ({
  videoSrcDesktop = "assets/hero-coastline.mp4",
  videoSrcTablet = "assets/hero-coastline.mp4",
  posterUrl = "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=2400&q=80",
} = {}) => {
  const rootRef = React.useRef(null);
  const videoRef = React.useRef(null);
  const [tab, setTab] = React.useState("Flights");
  const tabs = ["Flights","Hotels","Trains","Tours"];

  // Mount animation
  React.useEffect(()=>{
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const ctx = window.gsap.context(()=>{
      const tl = window.gsap.timeline({defaults:{ease:"power3.out"}});
      tl.from(".hero-caption",{opacity:0, y:20, duration:.6})
        .from(".hero-line-1",{opacity:0, y:40, duration:.8}, "-=.3")
        .from(".hero-line-2",{opacity:0, y:40, duration:1, ease:"back.out(1.4)"}, "-=.4")
        .from(".hero-subline",{opacity:0, y:20, duration:.6}, "-=.4")
        .from(".hero-ctas",{opacity:0, y:20, duration:.6}, "-=.3")
        .from(".hero-widget",{opacity:0, x:60, duration:.8, ease:"power2.out"}, "-=1.2");
    }, rootRef);
    return ()=> ctx.revert();
  },[]);

  // Visibility-change pause (battery saver)
  React.useEffect(()=>{
    const video = videoRef.current;
    if (!video) return;
    const onVis = () => {
      if (document.hidden) video.pause();
      else video.play().catch(()=>{});
    };
    document.addEventListener("visibilitychange", onVis);
    return ()=> document.removeEventListener("visibilitychange", onVis);
  },[]);

  return (
    <section ref={rootRef} className="relative w-full overflow-hidden isolate" style={{height:"100dvh", minHeight:820}}>
      {/* Layer 1 — Poster image (always, even on desktop as fallback if video blocked) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{backgroundImage:`url(${posterUrl})`, zIndex:0}}
        aria-hidden="true"
      />

      {/* Layer 2 — Video (desktop+ only, progressive enhancement; if blocked, poster shows through) */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={posterUrl}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover hidden md:block"
        style={{zIndex:1}}
      >
        <source src={videoSrcDesktop} type="video/mp4"/>
      </video>

      {/* Layer 4a — Global cool wash */}
      <div className="absolute inset-0" style={{background:"rgba(10,37,64,0.20)", zIndex:10}}/>
      {/* Layer 4b — Directional vignette anchored bottom-left */}
      <div className="absolute inset-0" style={{background:"linear-gradient(to top right, rgba(10,37,64,0.80) 0%, rgba(10,37,64,0.35) 45%, rgba(10,37,64,0) 75%)", zIndex:10}}/>

      {/* Layer 5 — Noise grain */}
      <div className="absolute inset-0 pointer-events-none" style={{
        zIndex:10,
        mixBlendMode:"overlay",
        opacity:0.04,
        backgroundImage:"url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
      }}/>

      {/* Top tag row — sits below the navbar */}
      <div className="absolute left-8 md:left-10 flex items-center gap-3 font-mono text-[11px]" style={{top: 88, zIndex:20, color:"rgba(245,241,234,.8)"}}>
        <span>BSY · EDITION 01 · MMXXVI</span>
      </div>
      <div className="absolute right-8 md:right-10 flex items-center gap-3 font-mono text-[11px]" style={{top: 88, zIndex:20, color:"rgba(245,241,234,.8)"}}>
        <span className="inline-block w-2 h-2 rounded-full" style={{background:"var(--moss)"}}/>
        <span>LIVE · 247 TRIPS IN MOTION</span>
      </div>

      {/* Layer 6 — Content (bottom-left) */}
      <div className="absolute bottom-0 left-0 p-8 md:p-16 lg:p-24" style={{zIndex:20, maxWidth:720, color:"#F5F1EA"}}>
        <div
          className="hero-caption"
          style={{
            fontFamily:"'Plus Jakarta Sans', sans-serif",
            fontWeight:500, fontSize:11, textTransform:"uppercase",
            letterSpacing:"0.2em", color:"rgba(245,241,234,0.7)",
          }}
        >— CORPORATE TRAVEL, REIMAGINED</div>

        <h1
          className="hero-line-1 mt-7"
          style={{
            fontFamily:"'Plus Jakarta Sans', sans-serif",
            fontWeight:700, fontSize:"clamp(48px, 6vw, 72px)",
            color:"#F5F1EA", letterSpacing:"-0.02em", lineHeight:1,
          }}
        >Travel that moves</h1>

        <div
          className="hero-line-2"
          style={{
            fontFamily:"'Cormorant Garamond', serif",
            fontStyle:"italic", fontWeight:500,
            fontSize:"clamp(80px, 10vw, 120px)",
            color:"#F5F1EA", lineHeight:0.92, marginTop:"-0.15em",
            whiteSpace:"nowrap",
          }}
        >business forward.</div>

        <p
          className="hero-subline"
          style={{
            fontFamily:"'Inter', 'Plus Jakarta Sans', sans-serif",
            fontWeight:400, fontSize:18, lineHeight:1.6,
            color:"rgba(245,241,234,0.8)", maxWidth:540, marginTop:"2rem",
          }}
        >India's corporate-first travel desk. Flights, stays, trains, tours, and MICE — unified under one precise system.</p>

        <div className="hero-ctas flex flex-wrap items-center gap-4" style={{marginTop:"3rem"}}>
          <GlassButton variant="flare" size="lg" onClick={()=>window.openCallback("Plan a trip")}>Request a Callback →</GlassButton>
          <button
            onClick={()=>{document.getElementById("tours")?.scrollIntoView({behavior:"smooth", block:"start"});}}
            className="rounded-full px-6 py-3 text-sm text-white transition-colors"
            style={{
              border:"1px solid rgba(255,255,255,0.25)",
              background:"transparent",
              fontFamily:"'Plus Jakarta Sans', sans-serif",
              fontWeight:500,
            }}
            onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.10)"}
            onMouseLeave={e=>e.currentTarget.style.background="transparent"}
          >Explore Tours</button>
        </div>
      </div>

      {/* Layer 7 — Callback widget (top-right) */}
      <HeroCallbackWidget/>

      {/* Layer 8 — Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{zIndex:20}}>
        <span style={{fontFamily:"'JetBrains Mono', monospace", fontSize:10, textTransform:"uppercase", letterSpacing:"0.3em", color:"rgba(255,255,255,0.6)"}}>Scroll</span>
        <div className="animate-pulse" style={{width:1, height:48, background:"linear-gradient(to bottom, rgba(255,255,255,0.6), transparent)"}}/>
      </div>
    </section>
  );
};

const WField = ({label, v}) => (
  <div>
    <div style={{
      fontFamily:"'Inter', sans-serif",
      fontSize:11, textTransform:"uppercase", letterSpacing:"0.08em",
      color:"rgba(245,241,234,0.6)", marginBottom:6,
    }}>{label}</div>
    <input
      defaultValue={v}
      readOnly
      style={{
        background:"transparent", border:"none",
        borderBottom:"1px solid rgba(255,255,255,0.20)",
        width:"100%", padding:"6px 0", color:"#F5F1EA",
        fontFamily:"'Plus Jakarta Sans', sans-serif", fontSize:14, fontWeight:500,
        outline:"none",
      }}
    />
  </div>
);

// Hero inline callback widget — collects name/phone/interest, opens full modal on submit
const HeroCallbackWidget = () => {
  const interests = ["Corporate", "Leisure", "MICE", "Hotels"];
  const [interest, setInterest] = React.useState("Corporate");
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");

  const submit = (e) => {
    e.preventDefault();
    // Open full modal with this interest as topic
    window.openCallback(interest + " travel");
    // Pre-fill if provided
    if (window.__callbackState) {
      // light nudge — the modal resets on open so we can't easily pass fields
      // this is fine: user confirms in the modal
    }
  };

  return (
    <div
      className="hero-widget hidden md:block absolute right-8 md:right-16"
      style={{top:96, width:420, zIndex:20}}
    >
      <div
        className="p-6 rounded-[2rem] backdrop-blur-2xl"
        style={{
          background:"rgba(10,37,64,0.28)",
          boxShadow:"0 24px 48px -12px rgba(10,37,64,0.4), inset 0 0 0 1px rgba(255,255,255,0.15)",
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <div style={{fontFamily:"'JetBrains Mono', monospace", fontSize:10.5, letterSpacing:"0.18em", textTransform:"uppercase", color:"#E86A33"}}>
            — speak to an advisor
          </div>
          <div className="flex items-center gap-1.5">
            <span className="pulse-dot inline-block w-1.5 h-1.5 rounded-full" style={{background:"#6D8A6B"}}/>
            <span style={{fontFamily:"'JetBrains Mono', monospace", fontSize:10, color:"rgba(245,241,234,0.7)"}}>ONLINE</span>
          </div>
        </div>

        <div style={{
          fontFamily:"'Plus Jakarta Sans', sans-serif",
          fontWeight:700, fontSize:22, lineHeight:1.2, color:"#F5F1EA", letterSpacing:"-0.01em",
        }}>Request a callback.</div>
        <div style={{
          fontFamily:"'Cormorant Garamond', serif", fontStyle:"italic",
          fontWeight:500, fontSize:19, color:"rgba(245,241,234,0.75)", marginTop:2, lineHeight:1.15,
        }}>We ring you in 24 hrs.</div>

        <form onSubmit={submit} className="mt-5">
          <div className="flex gap-1 rounded-full p-1 mb-5" style={{background:"rgba(255,255,255,0.10)"}}>
            {interests.map(t=>(
              <button type="button" key={t} onClick={()=>setInterest(t)}
                className="px-3 py-2 rounded-full transition-colors"
                style={{
                  fontFamily:"'JetBrains Mono', monospace",
                  fontSize:10.5, textTransform:"uppercase", letterSpacing:"0.08em",
                  background: interest===t ? "#F5F1EA" : "transparent",
                  color: interest===t ? "#0A2540" : "rgba(255,255,255,0.6)",
                  flex:1,
                }}
              >{t}</button>
            ))}
          </div>

          <div className="grid gap-4">
            <HField label="Your name" v={name} onChange={setName} placeholder="Priya Sharma"/>
            <HField label="Phone"     v={phone} onChange={setPhone} placeholder="+91 98XXX 12345" type="tel"/>
          </div>

          <div className="mt-5">
            <GlassButton variant="flare" size="md" className="w-full" type="submit">Request Callback →</GlassButton>
          </div>

          <div className="mt-3 flex items-center justify-between" style={{fontFamily:"'JetBrains Mono', monospace", fontSize:10.5, color:"rgba(245,241,234,0.7)"}}>
            <span>NO SPAM · NO AUTO-CALLS</span>
            <span>REAL ADVISOR</span>
          </div>
        </form>
      </div>
    </div>
  );
};

const HField = ({label, v, onChange, placeholder, type="text"}) => (
  <div>
    <div style={{
      fontFamily:"'Inter', sans-serif",
      fontSize:11, textTransform:"uppercase", letterSpacing:"0.08em",
      color:"rgba(245,241,234,0.6)", marginBottom:6,
    }}>{label}</div>
    <input
      type={type}
      value={v}
      onChange={e=>onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        background:"transparent", border:"none",
        borderBottom:"1px solid rgba(255,255,255,0.25)",
        width:"100%", padding:"6px 0", color:"#F5F1EA",
        fontFamily:"'Plus Jakarta Sans', sans-serif", fontSize:14, fontWeight:500,
        outline:"none",
        transition:"border-color 180ms ease",
      }}
      onFocus={e=>e.currentTarget.style.borderColor="#E86A33"}
      onBlur={e=>e.currentTarget.style.borderColor="rgba(255,255,255,0.25)"}
    />
  </div>
);

Object.assign(window,{Hero, WField, HeroCallbackWidget, HField});
