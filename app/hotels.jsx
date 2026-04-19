// HOTELS — filter strip + carousel
const Hotels = () => {
  const railRef = React.useRef(null);
  const [progress, setProgress] = React.useState(0);
  const onScroll = () => {
    const el = railRef.current; if (!el) return;
    setProgress(el.scrollLeft / Math.max(1,(el.scrollWidth - el.clientWidth)));
  };
  React.useEffect(()=>{
    const el = railRef.current; if (!el) return;
    el.addEventListener("scroll", onScroll, {passive:true});
    return ()=> el.removeEventListener("scroll", onScroll);
  },[]);
  const scrollBy = (d) => railRef.current?.scrollBy({left:d*360, behavior:"smooth"});

  const fmt = (n) => "₹" + n.toLocaleString("en-IN");

  return (
    <section id="hotels" style={{padding:"clamp(100px,14vw,160px) 0", background:"var(--ivory)"}}>
      <div className="px-8 md:px-16">
        <SectionHeading
          cap="— featured stays"
          sans="Handpicked hotels"
          italic="at the best possible rates."
        />
      </div>

      {/* Filter strip */}
      <div className="mt-12 mx-auto px-6 md:px-16" style={{maxWidth:1200}}>
        <div className="flex flex-col md:flex-row items-stretch p-2 rounded-full ring-1" style={{background:"#fff", borderColor:"rgba(10,37,64,.08)", boxShadow:"0 30px 60px -30px rgba(10,37,64,.25)"}}>
          <FilterCell label="City"        v="Udaipur, RJ"       ico={<ILoc size={14}/>}/>
          <FilterCell label="Check-in"    v="Fri · 15 May 26"    ico={<ICal size={14}/>} divider/>
          <FilterCell label="Check-out"   v="Mon · 18 May 26"    ico={<ICal size={14}/>} divider/>
          <FilterCell label="Rooms · Guests" v="1 room · 2 adults" ico={<IUsers size={14}/>} divider/>
          <button className="magnetic mt-2 md:mt-0 ml-auto md:ml-2 rounded-full text-white text-[13.5px] font-semibold px-6 py-4 flex items-center gap-2 justify-center" style={{background:"var(--amber)"}}>
            Search <IArrow size={14}/>
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div ref={railRef} className="hide-scroll mt-14 flex gap-5 overflow-x-auto snap-x snap-mandatory" style={{paddingLeft:"clamp(32px,5vw,64px)", paddingRight:"clamp(32px,5vw,64px)"}}>
        {HOTELS.map((h,i)=>(
          <a href="#" key={i} className="snap-start group shrink-0 overflow-hidden rounded-[2rem] bg-white ring-crisp" style={{width:320, height:440}}>
            <div className="relative h-[58%] overflow-hidden">
              <img loading="lazy" src={h.img} alt={h.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"/>
              {h.tag && <div className="absolute top-4 left-4 rounded-full px-3 py-1.5 font-mono text-[10.5px] font-semibold text-white" style={{background:"var(--amber)"}}>{h.tag.toUpperCase()}</div>}
              <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10.5px] backdrop-blur-md" style={{background:"rgba(255,255,255,.88)", color:"var(--midnight)"}}>
                <IStar size={11} style={{color:"var(--amber)"}}/> {h.rating} · {h.rev} reviews
              </div>
            </div>
            <div className="p-5 h-[42%] flex flex-col justify-between">
              <div>
                <div className="font-display font-semibold text-[18px] leading-tight">{h.name}</div>
                <div className="font-mono text-[10.5px] mt-1.5" style={{color:"rgba(10,37,64,.6)"}}>{h.loc.toUpperCase()}</div>
              </div>
              <div className="flex items-end justify-between">
                <div className="font-mono text-[12px]" style={{color:"rgba(10,37,64,.8)"}}>
                  {h.was && <span className="line-through opacity-50 mr-2">{fmt(h.was)}</span>}
                  <span className="font-semibold text-[15px]">{fmt(h.price)}</span>
                  <span className="opacity-60 text-[10.5px]"> / night</span>
                </div>
                <div className="w-9 h-9 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1.5" style={{background:"var(--midnight)", color:"var(--ivory)"}}><IArrow size={13}/></div>
              </div>
            </div>
          </a>
        ))}
        <div className="shrink-0 w-8"/>
      </div>
      <div className="mt-12 flex items-center gap-6 justify-center">
        <button onClick={()=>scrollBy(-1)} className="w-11 h-11 rounded-full ring-1 flex items-center justify-center" style={{boxShadow:"inset 0 0 0 1px rgba(10,37,64,.2)"}}><IChev size={16} style={{transform:"scaleX(-1)"}}/></button>
        <div className="rail-track w-[220px]"><div className="rail-thumb" style={{width:`${Math.max(20, progress*100)}%`}}/></div>
        <button onClick={()=>scrollBy(1)} className="w-11 h-11 rounded-full ring-1 flex items-center justify-center" style={{boxShadow:"inset 0 0 0 1px rgba(10,37,64,.2)"}}><IChev size={16}/></button>
      </div>
    </section>
  );
};

const FilterCell = ({label,v,ico,divider}) => (
  <div className={`flex-1 px-5 py-2.5 md:py-1 flex items-center gap-3 ${divider?"md:border-l":""}`} style={{borderColor:"rgba(10,37,64,.1)"}}>
    <div className="flex-1">
      <div className="flex items-center gap-1.5 font-mono text-[10px] mb-0.5" style={{color:"rgba(10,37,64,.55)"}}>{ico}{label.toUpperCase()}</div>
      <div className="text-[14px] font-medium">{v}</div>
    </div>
    <IChev size={13} style={{color:"rgba(10,37,64,.35)"}}/>
  </div>
);

Object.assign(window,{Hotels});
