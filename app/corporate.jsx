// CORPORATE SPOTLIGHT — differentiator + dashboard mockup
const Corporate = () => {
  const rootRef = React.useRef(null);

  React.useEffect(()=>{
    const ctx = window.gsap.context(()=>{
      // Count up numbers
      window.gsap.utils.toArray(".cnum").forEach(el=>{
        const target = parseFloat(el.dataset.target);
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const dec = parseInt(el.dataset.dec||"0");
        window.gsap.fromTo(el, {innerText:0}, {
          innerText: target, duration:1.6, ease:"power2.out", snap:{innerText:dec?0.1:1},
          scrollTrigger:{ trigger: el, start:"top 85%" },
          onUpdate(){
            const v = parseFloat(el.innerText);
            const shown = dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-IN");
            el.innerText = prefix + shown + suffix;
          }
        });
      });
      // Bars
      window.gsap.utils.toArray(".dbar").forEach((el,i)=>{
        const w = el.dataset.w;
        window.gsap.fromTo(el, {width:0}, {width:w, duration:1.1, ease:"power3.out", delay:.1 + i*.08,
          scrollTrigger:{ trigger: el, start:"top 90%" }});
      });
      // Cursor loop
      const c = rootRef.current?.querySelector(".fake-cursor");
      if (c) {
        const tl = window.gsap.timeline({repeat:-1, repeatDelay:1.5, defaults:{ease:"power2.inOut"}});
        tl.fromTo(c, {x:120, y:40, opacity:0}, {opacity:1, duration:.3})
          .to(c, {x:220, y:180, duration:1.2})
          .to(c, {x:260, y:210, duration:.4})
          .to(c, {opacity:0, duration:.4}, "+=0.6");
      }
    }, rootRef);
    return ()=> ctx.revert();
  },[]);

  const routes = [
    { r:"BOM → BLR", w:"92%", v:"1,842" },
    { r:"DEL → BOM", w:"78%", v:"1,521" },
    { r:"BLR → HYD", w:"61%", v:"1,188" },
    { r:"DEL → GOI", w:"44%", v:"  862" },
    { r:"BOM → CCU", w:"32%", v:"  610" },
  ];
  const trips = [
    { name:"A. Kapoor",   route:"BLR→BOM", status:"Boarded",   tone:"moss"  },
    { name:"P. Sharma",   route:"DEL→GOI", status:"Confirmed", tone:"mid"   },
    { name:"M. Iyer",     route:"BOM→CCU", status:"Hold 24h",  tone:"amber" },
  ];

  return (
    <section ref={rootRef} id="corporate" className="relative overflow-hidden" style={{padding:"clamp(120px,16vw,180px) 0", background:"var(--midnight)", color:"var(--ivory)"}}>
      {/* faint grid */}
      <div className="absolute inset-0 pointer-events-none" style={{backgroundImage:"linear-gradient(rgba(245,241,234,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(245,241,234,.05) 1px, transparent 1px)", backgroundSize:"80px 80px", maskImage:"linear-gradient(to bottom, black 30%, transparent)"}}/>
      <div className="relative grid md:grid-cols-[6fr_5fr] gap-16 px-8 md:px-16 items-center">
        {/* Left */}
        <div>
          <SectionHeading
            dark center={false}
            cap="— for travel desks"
            sans="Built for teams"
            italic="that travel with intent."
            sub="Policy-compliant bookings, real-time expense sync, approval workflows, and duty-of-care coverage. One desk, zero friction."
          />
          <div className="mt-12 divide-y" style={{borderColor:"rgba(245,241,234,.1)"}}>
            {[
              {I:IShield, h:"Policy-compliant booking",  d:"Your travel policy enforced at the cart."},
              {I:IFlow,   h:"Approval workflows",         d:"SSO with Okta · Azure AD · Slack + Teams."},
              {I:IHeart,  h:"24×7 duty of care",          d:"Real-time traveler tracking & disruption alerts."},
            ].map((f,i)=>{
              const Icon = f.I;
              return (
                <div key={i} className="flex items-start gap-5 py-6 border-t first:border-t-0" style={{borderColor:"rgba(245,241,234,.12)"}}>
                  <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0" style={{background:"rgba(245,241,234,.08)", color:"var(--amber)"}}><Icon size={18}/></div>
                  <div>
                    <div className="font-display font-semibold text-[18px]">{f.h}</div>
                    <div className="text-[14.5px] mt-1" style={{color:"rgba(245,241,234,.7)"}}>{f.d}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-10 inline-block">
            <GlassButton variant="anchor" size="md" onClick={()=>window.openCallback("Corporate demo")}>Request Corporate Demo →</GlassButton>
          </div>
        </div>

        {/* Right — Dashboard */}
        <div className="relative">
          <div className="absolute -inset-6 rounded-[2.5rem] blur-3xl" style={{background:"radial-gradient(circle at 30% 30%, rgba(232,106,51,.25), transparent 60%)"}}/>
          <div className="relative rounded-[2rem] bg-white text-[color:var(--midnight)] p-6 md:p-7" style={{transform:"rotate(1.5deg)", boxShadow:"0 60px 120px -40px rgba(0,0,0,.6)", fontSize:14}}>
            {/* Top chrome */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-[15px]">bsytrip<span className="inline-block w-[6px] h-[6px] rounded-full ml-1" style={{background:"var(--amber)"}}/></span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full" style={{background:"rgba(10,37,64,.06)"}}>CONSOLE</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[10px]" style={{color:"rgba(10,37,64,.55)"}}>
                <span className="inline-block w-2 h-2 rounded-full pulse-dot" style={{background:"var(--moss)"}}/> LIVE · Q2 FY26
              </div>
            </div>
            {/* KPIs */}
            <div className="grid grid-cols-3 gap-3">
              {[
                {l:"Bookings", t:142, p:"", s:""},
                {l:"Saved v. market", t:4.8, p:"₹", s:"L", dec:1},
                {l:"Policy compliance", t:98, p:"", s:"%"},
              ].map((k,i)=>(
                <div key={i} className="rounded-[1.2rem] p-4" style={{background:"var(--sand)"}}>
                  <div className="font-mono text-[10px] mb-2" style={{color:"rgba(10,37,64,.6)"}}>{k.l.toUpperCase()}</div>
                  <div className="font-mono font-semibold text-[26px] leading-none cnum" data-target={k.t} data-prefix={k.p} data-suffix={k.s} data-dec={k.dec||0}>{k.p}0{k.s}</div>
                </div>
              ))}
            </div>
            {/* Chart */}
            <div className="mt-5 rounded-[1.2rem] p-4 ring-crisp">
              <div className="flex items-center justify-between mb-3">
                <div className="font-display font-semibold text-[13.5px]">Top 5 routes · this month</div>
                <div className="font-mono text-[10px]" style={{color:"rgba(10,37,64,.55)"}}>PAX</div>
              </div>
              <div className="space-y-2.5">
                {routes.map((r,i)=>(
                  <div key={i} className="grid grid-cols-[90px_1fr_48px] items-center gap-3">
                    <div className="font-mono text-[11px]">{r.r}</div>
                    <div className="h-3 rounded-full overflow-hidden" style={{background:"rgba(10,37,64,.06)"}}>
                      <div className="dbar h-full rounded-full" data-w={r.w} style={{width:0, background:"linear-gradient(90deg, var(--midnight), var(--amber))"}}/>
                    </div>
                    <div className="font-mono text-[11px] text-right" style={{color:"rgba(10,37,64,.7)"}}>{r.v.trim()}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Feed */}
            <div className="mt-4 rounded-[1.2rem] p-4 ring-crisp">
              <div className="flex items-center justify-between mb-3">
                <div className="font-display font-semibold text-[13.5px]">Upcoming trips</div>
                <div className="font-mono text-[10px]" style={{color:"rgba(10,37,64,.55)"}}>NEXT 7 DAYS</div>
              </div>
              <div className="space-y-2.5">
                {trips.map((t,i)=>{
                  const tone = t.tone==="moss" ? {bg:"rgba(79,122,95,.14)", c:"var(--moss)"} : t.tone==="amber" ? {bg:"rgba(232,106,51,.14)", c:"var(--amber)"} : {bg:"rgba(10,37,64,.08)", c:"var(--midnight)"};
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full grid place-items-center font-mono text-[10px] font-semibold" style={{background:"var(--midnight)", color:"var(--ivory)"}}>{t.name.split(" ").map(x=>x[0]).join("")}</div>
                      <div className="flex-1 flex items-center justify-between gap-2">
                        <div className="text-[13px]">{t.name}</div>
                        <span className="font-mono text-[10.5px] px-2 py-0.5 rounded-full" style={{background:"rgba(10,37,64,.06)"}}>{t.route}</span>
                      </div>
                      <span className="font-mono text-[10.5px] px-2 py-1 rounded-full" style={{background:tone.bg, color:tone.c}}>{t.status.toUpperCase()}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            {/* Fake cursor */}
            <svg className="fake-cursor absolute top-0 left-0 pointer-events-none" width="22" height="22" viewBox="0 0 24 24" style={{filter:"drop-shadow(0 2px 4px rgba(0,0,0,.25))"}}>
              <path d="M4 3l7 17 2.5-7.5L21 10z" fill="#0A2540" stroke="#fff" strokeWidth="1"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
Object.assign(window,{Corporate});
