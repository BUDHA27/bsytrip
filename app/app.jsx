// App composition + global scroll reveal
window.gsap.registerPlugin(window.ScrollTrigger);

const App = () => {
  const rootRef = React.useRef(null);
  React.useEffect(()=>{
    const ctx = window.gsap.context(()=>{
      window.gsap.utils.toArray(".reveal").forEach(el=>{
        window.gsap.from(el, {y:40, opacity:0, duration:.9, ease:"power3.out",
          scrollTrigger:{ trigger: el, start:"top 85%" }});
      });
    }, rootRef);
    return ()=> ctx.revert();
  },[]);

  return (
    <div ref={rootRef}>
      <GlassFilter/>
      <Navbar/>
      <Hero/>
      {/* Service Pillar Dock — bridges hero → tours */}
      <div className="relative z-30 hidden md:flex justify-center" style={{marginTop:"-32px", marginBottom:"-32px", pointerEvents:"auto"}}>
        <ServicePillarDock/>
      </div>
      {/* Compact dock — mobile floating bottom nav */}
      <div className="md:hidden fixed left-1/2 -translate-x-1/2 z-[60]" style={{bottom:"16px"}}>
        <ServicePillarDockCompact/>
      </div>
      <div className="reveal"><Tours/></div>
      <div className="reveal"><Corporate/></div>
      <div className="reveal"><Why/></div>
      <div className="reveal"><Hotels/></div>
      <div className="reveal"><Deals/></div>
      <div className="reveal"><Faq/></div>
      <Newsletter/>
      <Footer/>
      <CallbackModal/>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
