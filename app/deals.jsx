// EXCLUSIVE DEALS — two-card grid
const Deals = () => {
  return (
    <section style={{padding:"clamp(100px,12vw,140px) 0", background:"var(--ivory)"}}>
      <div className="px-8 md:px-16">
        <SectionHeading cap="— exclusive deals" sans="Rewards just" italic="for you."/>
      </div>
      <div className="mt-14 px-6 md:px-16 grid md:grid-cols-2 gap-6">
        <DealCard img={IMG("photo-1436491865332-7a61a109cc05",1600)}
          pct="50% off" sub="First corporate booking · Unlock rate"
          tag="LIMITED · 500 SEATS"/>
        <DealCard img={IMG("photo-1566073771259-6a8506099945",1600)}
          pct="25% off" sub="Preferred hotel partners · Member rate"
          tag="420 PROPERTIES"/>
      </div>
    </section>
  );
};

const DealCard = ({img, pct, sub, tag}) => {
  const ref = React.useRef(null);
  const imgRef = React.useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    ref.current.style.transform = `perspective(1200px) rotateX(${-y*3}deg) rotateY(${x*3}deg)`;
    if (imgRef.current) imgRef.current.style.transform = `translate(${-x*14}px, ${-y*14}px) scale(1.08)`;
  };
  const onLeave = () => {
    ref.current.style.transform = "";
    if (imgRef.current) imgRef.current.style.transform = "scale(1.02)";
  };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="relative overflow-hidden rounded-[2.5rem] ring-crisp transition-transform duration-300" style={{aspectRatio:"5/4", background:"#111"}}>
      <img ref={imgRef} src={img} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-300"/>
      <div className="absolute inset-0" style={{background:"linear-gradient(135deg, rgba(10,37,64,.1) 0%, rgba(10,37,64,.7) 70%)"}}/>
      <div className="absolute top-6 right-6 font-mono text-[10.5px] px-3 py-1.5 rounded-full" style={{background:"rgba(255,255,255,.18)", color:"var(--ivory)", backdropFilter:"blur(8px)"}}>{tag}</div>
      <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
        <div className="font-mono font-bold text-white leading-none" style={{fontSize:"clamp(56px,9vw,96px)", color:"var(--amber)", textShadow:"0 2px 30px rgba(0,0,0,.35)"}}>{pct}</div>
        <div className="mt-4 text-[15px] max-w-[320px]" style={{color:"rgba(245,241,234,.9)"}}>{sub}</div>
        <div className="mt-6 flex justify-end">
          <GlassButton variant="anchor" size="md" onClick={()=>window.openCallback(`${pct} — ${sub}`)}>Claim Offer →</GlassButton>
        </div>
      </div>
    </div>
  );
};
Object.assign(window,{Deals});
