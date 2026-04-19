// SECTION — Tours carousel
const SectionHeading = ({cap, sans, italic, sub, center=true, dark=false}) => (
  <div className={`${center?"text-center":""} ${center?"mx-auto":""}`}>
    <div className="caption mb-6" style={{color: dark?"rgba(245,241,234,.75)":"var(--midnight)", opacity:.85}}>{cap}</div>
    <h2 className="font-display font-bold leading-[0.95]" style={{fontSize:"clamp(36px, 5vw, 64px)", color: dark?"var(--ivory)":"var(--midnight)"}}>{sans}</h2>
    <h2 className="font-italic -mt-1 leading-[0.95]" style={{fontSize:"clamp(52px, 8vw, 108px)", color: dark?"var(--ivory)":"var(--midnight)"}}>{italic}</h2>
    {sub && <p className={`mt-6 ${center?"mx-auto":""} text-[17px] leading-[1.6] max-w-[620px]`} style={{color: dark?"rgba(245,241,234,.75)":"rgba(10,37,64,.72)"}}>{sub}</p>}
  </div>
);

const Tours = () => {
  const railRef = React.useRef(null);
  const [progress, setProgress] = React.useState(0);

  const onScroll = () => {
    const el = railRef.current; if (!el) return;
    const p = el.scrollLeft / Math.max(1,(el.scrollWidth - el.clientWidth));
    setProgress(p);
  };
  const scrollBy = (dir) => {
    const el = railRef.current; if (!el) return;
    el.scrollBy({left: dir * 380, behavior:"smooth"});
  };

  React.useEffect(()=>{
    const el = railRef.current; if (!el) return;
    el.addEventListener("scroll", onScroll, {passive:true});
    return ()=> el.removeEventListener("scroll", onScroll);
  },[]);

  const fmt = (n) => "₹" + n.toLocaleString("en-IN");

  return (
    <section id="tours" className="relative" style={{padding:"clamp(100px,14vw,160px) 0", background:"var(--ivory)"}}>
      <div className="px-8 md:px-16">
        <SectionHeading
          cap="— our destinations"
          sans="Curated packages"
          italic="for every journey."
          sub="From boardrooms in Mumbai to backwaters in Kerala — hand-picked routes for work and wonder."
        />
      </div>
      <div ref={railRef} className="hide-scroll mt-16 flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-pl-8" style={{paddingLeft:"clamp(32px,5vw,64px)", paddingRight:"clamp(32px,5vw,64px)"}}>
        {TOURS.map((t,i)=>(
          <button type="button" onClick={()=>window.openCallback(`${t.title} (${t.city})`)} key={i} className="snap-start group relative shrink-0 overflow-hidden rounded-[2rem] bg-white ring-crisp text-left" style={{width:340, height:480, border:0, cursor:"pointer"}}>
            <div className="relative h-[62%] overflow-hidden">
              <img loading="lazy" src={t.img} alt={t.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"/>
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md" style={{background:"rgba(10,37,64,.5)", color:"var(--ivory)"}}>
                <IPlus size={14}/>
              </div>
            </div>
            <div className="p-5 h-[38%] flex flex-col justify-between transition-transform duration-500 group-hover:-translate-y-2">
              <div>
                <div className="font-mono text-[10.5px] mb-1.5" style={{color:"rgba(10,37,64,.6)"}}>{t.city.toUpperCase()}</div>
                <div className="font-display font-bold text-[22px] leading-tight">{t.title}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all group-hover:gap-3" style={{background:"var(--midnight)", color:"var(--ivory)"}}>
                  <span>Inquire Now</span>
                  <IArrow size={13}/>
                </div>
                <div className="font-mono text-[10.5px] italic" style={{fontFamily:"'Cormorant Garamond', serif", color:"rgba(10,37,64,.6)", fontStyle:"italic"}}>
                  tailored for you
                </div>
              </div>
            </div>
          </button>
        ))}
        <div className="shrink-0 w-8"/>
      </div>
      <div className="mt-12 flex items-center gap-6 px-8 md:px-16 justify-center">
        <button onClick={()=>scrollBy(-1)} className="w-11 h-11 rounded-full ring-1 flex items-center justify-center transition-all hover:bg-black/5" style={{borderColor:"rgba(10,37,64,.2)", boxShadow:"inset 0 0 0 1px rgba(10,37,64,.2)"}}>
          <IChev size={16} style={{transform:"scaleX(-1)"}}/>
        </button>
        <div className="rail-track w-[220px]">
          <div className="rail-thumb" style={{width:`${Math.max(20, progress*100)}%`}}/>
        </div>
        <button onClick={()=>scrollBy(1)} className="w-11 h-11 rounded-full ring-1 flex items-center justify-center transition-all hover:bg-black/5" style={{borderColor:"rgba(10,37,64,.2)", boxShadow:"inset 0 0 0 1px rgba(10,37,64,.2)"}}>
          <IChev size={16}/>
        </button>
      </div>
    </section>
  );
};

Object.assign(window,{Tours, SectionHeading});
