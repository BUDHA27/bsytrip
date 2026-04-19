// WHY CHOOSE US — vertical tabs + stage
const Why = () => {
  const [active, setActive] = React.useState(0);
  const timer = React.useRef(null);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(()=>{
    setProgress(0);
    let start = performance.now();
    let raf;
    const DUR = 5200;
    const step = (now) => {
      const p = Math.min(1, (now - start) / DUR);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(step);
      else setActive(a => (a+1) % WHY.length);
    };
    raf = requestAnimationFrame(step);
    return ()=> cancelAnimationFrame(raf);
  },[active]);

  const pickIcon = (k) => ({IPlane, IBuild, ITrain, IMap, IBrief, IUmb})[k];
  const cur = WHY[active];

  return (
    <section className="relative" style={{padding:"clamp(120px,16vw,180px) 0", background:"var(--obsidian)", color:"var(--ivory)"}}>
      <div className="px-8 md:px-16">
        <SectionHeading
          dark center
          cap="— why bsytrip"
          sans="Six reasons"
          italic={<>you'll never miss a <span className="amber-underline">flight.</span></>}
        />
      </div>
      <div className="mt-20 grid md:grid-cols-[2fr_3fr] gap-10 md:gap-14 px-8 md:px-16 items-start">
        {/* Tabs */}
        <div className="relative">
          {WHY.map((w, i) => {
            const Icon = pickIcon(w.icon);
            const isA = i === active;
            return (
              <button key={w.key} onMouseEnter={()=>setActive(i)} onClick={()=>setActive(i)} className="relative w-full text-left py-5 pl-6 pr-4 flex items-center gap-4 border-t" style={{borderColor:"rgba(245,241,234,.1)"}}>
                <span className="absolute left-0 top-0 bottom-0 w-[3px]" style={{background: isA? "var(--amber)":"transparent", transition:"background .3s"}}/>
                <span className="tab-serif-num w-8 shrink-0" style={{color: isA? "var(--amber)":"rgba(245,241,234,.35)"}}>0{i+1}</span>
                <Icon size={18} style={{color: isA? "var(--ivory)":"rgba(245,241,234,.4)"}}/>
                <span className="font-display font-semibold text-[17px] md:text-[19px]" style={{color: isA? "var(--ivory)":"rgba(245,241,234,.5)"}}>{w.label}</span>
                {isA && (
                  <span className="absolute left-0 right-0 bottom-[-1px] h-[2px]" style={{background:"rgba(245,241,234,.1)"}}>
                    <span className="block h-full" style={{width:`${progress*100}%`, background:"var(--amber)"}}/>
                  </span>
                )}
              </button>
            );
          })}
          <div className="border-t" style={{borderColor:"rgba(245,241,234,.1)"}}/>
        </div>

        {/* Stage */}
        <div className="relative rounded-[2rem] overflow-hidden" style={{aspectRatio:"5/4", background:"#111"}}>
          {WHY.map((w,i)=>(
            <div key={w.key} className="absolute inset-0 transition-all duration-500" style={{opacity: i===active?1:0, filter: i===active? "blur(0)":"blur(8px)", transform: i===active?"translateY(0)":"translateY(20px)"}}>
              <img src={w.img} alt={w.label} className="absolute inset-0 w-full h-full object-cover"/>
              <div className="absolute inset-0" style={{background:"linear-gradient(to top, rgba(15,15,16,.92), rgba(15,15,16,.25) 55%, rgba(15,15,16,0))"}}/>
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                <div className="font-mono text-[10.5px] mb-3" style={{color:"rgba(245,241,234,.7)"}}>0{i+1} / 0{WHY.length} · {w.label.toUpperCase()}</div>
                <h3 className="font-italic text-[40px] md:text-[56px] leading-[1] max-w-[600px]">{w.h}</h3>
                <p className="mt-4 text-[15px] max-w-[520px]" style={{color:"rgba(245,241,234,.8)"}}>{w.lede}</p>
                <div className="mt-5 flex flex-wrap gap-4">
                  {w.bullets.map((b,j)=>(
                    <div key={j} className="flex items-center gap-2 text-[13px]" style={{color:"rgba(245,241,234,.85)"}}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{background:"var(--amber)"}}/>{b}
                    </div>
                  ))}
                </div>
                <a href="#" className="mt-6 inline-flex items-center gap-2 font-semibold text-[13px]" style={{color:"var(--amber)"}}>Learn more <IArrow size={14}/></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
Object.assign(window,{Why});
