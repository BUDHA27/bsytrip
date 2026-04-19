// NEWSLETTER CTA — panoramic parallax
const Newsletter = () => {
  const bgRef = React.useRef(null);
  const sectionRef = React.useRef(null);

  React.useEffect(()=>{
    const ctx = window.gsap.context(()=>{
      window.gsap.to(bgRef.current, {
        yPercent: -15,
        ease:"none",
        scrollTrigger:{ trigger: sectionRef.current, start:"top bottom", end:"bottom top", scrub: true }
      });
    }, sectionRef);
    return ()=> ctx.revert();
  },[]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden" style={{minHeight:"90vh"}}>
      <div ref={bgRef} className="absolute -inset-y-20 inset-x-0">
        <img src={IMG("photo-1507525428034-b723cf961d3e",2400)} alt="" className="w-full h-full object-cover"/>
      </div>
      <div className="absolute inset-0" style={{background:"linear-gradient(to bottom, rgba(10,37,64,.45) 0%, rgba(10,37,64,.15) 40%, rgba(10,37,64,.6) 100%)"}}/>
      <div className="relative min-h-[90vh] flex items-center justify-center px-6 py-24">
        <div className="text-center" style={{color:"var(--ivory)"}}>
          <div className="caption mb-6">— begin your journey</div>
          <h2 className="font-display font-bold leading-[0.95]" style={{fontSize:"clamp(40px, 6vw, 72px)"}}>Let's take you</h2>
          <h2 className="font-italic leading-[0.92] -mt-1" style={{fontSize:"clamp(64px, 10vw, 120px)"}}>around the world.</h2>
          <p className="mt-8 mx-auto max-w-[520px] text-[16px] leading-[1.65]" style={{color:"rgba(245,241,234,.82)"}}>
            Monthly drops — destination guides, corporate travel tips, and rate alerts. No spam. Unsubscribe anytime.
          </p>
          <form onSubmit={e=>e.preventDefault()} className="mt-10 mx-auto flex items-center gap-2 pl-5 pr-2 py-2 rounded-full backdrop-blur-xl" style={{maxWidth:560, background:"rgba(255,255,255,.1)", boxShadow:"inset 0 0 0 1px rgba(245,241,234,.25)"}}>
            <input placeholder="you@company.com" className="flex-1 bg-transparent outline-none px-2 py-3 text-[14.5px] placeholder:text-white/50" style={{color:"var(--ivory)"}}/>
            <GlassButton variant="flare" size="md" type="submit">Subscribe →</GlassButton>
          </form>
          <div className="mt-6 font-mono text-[10.5px]" style={{color:"rgba(245,241,234,.55)"}}>
            12,400+ TRAVEL LEADS · NO SPAM · EDITED IN BENGALURU
          </div>
        </div>
      </div>
    </section>
  );
};
Object.assign(window,{Newsletter});
