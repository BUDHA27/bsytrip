// Global Callback Modal — any CTA that calls window.openCallback(topic) opens this
// State:     window.__callback = { open, topic, close() }
// Open API:  window.openCallback("Plan a trip") → preset topic
// Events:    dispatches 'callback:open' / 'callback:close' on window

(function initCallbackState(){
  if (window.__callbackInited) return;
  window.__callbackInited = true;
  let listeners = new Set();
  const state = { open: false, topic: "" };
  window.__callbackState = state;
  window.__callbackSubscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
  const notify = () => listeners.forEach(fn => fn({...state}));
  window.openCallback = (topic = "") => {
    state.open = true;
    state.topic = topic;
    notify();
    window.dispatchEvent(new CustomEvent("callback:open", {detail:{topic}}));
  };
  window.closeCallback = () => {
    state.open = false;
    notify();
    window.dispatchEvent(new CustomEvent("callback:close"));
  };
})();

const CallbackModal = () => {
  const [state, setState] = React.useState({...window.__callbackState});
  const [form, setForm] = React.useState({name:"", phone:"", email:"", company:"", when:"Within 24 hours"});
  const [submitted, setSubmitted] = React.useState(false);
  const dialogRef = React.useRef(null);

  React.useEffect(() => {
    return window.__callbackSubscribe(setState);
  },[]);

  // Reset when opening
  React.useEffect(() => {
    if (state.open) {
      setSubmitted(false);
      setForm({name:"", phone:"", email:"", company:"", when:"Within 24 hours"});
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  },[state.open]);

  // ESC to close
  React.useEffect(() => {
    if (!state.open) return;
    const onKey = (e) => { if (e.key === "Escape") window.closeCallback(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  },[state.open]);

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    // In production this would POST to an endpoint. For now: optimistic success.
    setSubmitted(true);
    setTimeout(() => window.closeCallback(), 2400);
  };

  if (!state.open) return null;

  return (
    <div
      role="dialog" aria-modal="true" aria-labelledby="cb-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) window.closeCallback(); }}
      style={{animation:"cb-fade 240ms ease-out both"}}
    >
      {/* Scrim */}
      <div className="absolute inset-0" style={{background:"rgba(10,37,64,0.65)", backdropFilter:"blur(8px)"}}/>

      {/* Card */}
      <div
        ref={dialogRef}
        className="relative w-full max-w-[480px] rounded-[1.5rem] overflow-hidden"
        style={{
          background:"#F5F1EA",
          color:"#0A2540",
          boxShadow:"0 32px 80px -12px rgba(10,37,64,0.5)",
          animation:"cb-rise 360ms cubic-bezier(.2,.8,.2,1) both",
        }}
      >
        {/* Header band */}
        <div className="px-7 pt-7 pb-5 relative" style={{borderBottom:"1px solid rgba(10,37,64,0.08)"}}>
          <button
            onClick={() => window.closeCallback()}
            aria-label="Close"
            className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            style={{background:"rgba(10,37,64,0.06)", color:"#0A2540"}}
            onMouseEnter={e=>e.currentTarget.style.background="rgba(10,37,64,0.12)"}
            onMouseLeave={e=>e.currentTarget.style.background="rgba(10,37,64,0.06)"}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1 1l12 12M13 1L1 13"/></svg>
          </button>
          <div style={{
            fontFamily:"'JetBrains Mono', monospace",
            fontSize:11, letterSpacing:"0.18em", textTransform:"uppercase",
            color:"#E86A33",
          }}>— request a callback</div>
          <h3 id="cb-title" className="mt-2" style={{
            fontFamily:"'Plus Jakarta Sans', sans-serif",
            fontWeight:700, fontSize:26, lineHeight:1.15, letterSpacing:"-0.01em",
          }}>Let's plan together.</h3>
          <div style={{
            fontFamily:"'Cormorant Garamond', serif",
            fontStyle:"italic", fontWeight:500, fontSize:22,
            color:"rgba(10,37,64,0.70)", marginTop:2, lineHeight:1.15,
          }}>We'll call you back.</div>
          {state.topic && (
            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full" style={{background:"rgba(232,106,51,0.12)", color:"#B4532A"}}>
              <span style={{width:6, height:6, borderRadius:999, background:"#E86A33"}}/>
              <span style={{fontFamily:"'Plus Jakarta Sans', sans-serif", fontSize:12, fontWeight:600}}>{state.topic}</span>
            </div>
          )}
        </div>

        {submitted ? (
          <div className="px-7 py-10 text-center">
            <div className="mx-auto w-14 h-14 rounded-full flex items-center justify-center mb-5" style={{background:"rgba(109,138,107,0.14)", color:"#6D8A6B"}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
            </div>
            <div style={{fontFamily:"'Plus Jakarta Sans', sans-serif", fontWeight:700, fontSize:20}}>Got it, {form.name.split(" ")[0] || "there"}.</div>
            <div className="mt-2" style={{fontFamily:"'Cormorant Garamond', serif", fontStyle:"italic", fontSize:18, color:"rgba(10,37,64,0.70)"}}>A travel advisor will call you within 24 hours.</div>
          </div>
        ) : (
          <form onSubmit={submit} className="px-7 py-6">
            <div className="grid gap-4">
              <CBField label="Your name"   req v={form.name}    onChange={(v)=>setForm({...form,name:v})}    placeholder="Priya Sharma"/>
              <CBField label="Phone"       req v={form.phone}   onChange={(v)=>setForm({...form,phone:v})}   placeholder="+91 98XXX 12345" type="tel"/>
              <CBField label="Email"           v={form.email}   onChange={(v)=>setForm({...form,email:v})}   placeholder="priya@company.com" type="email"/>
              <CBField label="Company"         v={form.company} onChange={(v)=>setForm({...form,company:v})} placeholder="Optional"/>
              <div>
                <CBLabel>Best time to call</CBLabel>
                <div className="flex flex-wrap gap-2 mt-2">
                  {["Within 24 hours","This week","Weekends"].map(opt => (
                    <button key={opt} type="button" onClick={()=>setForm({...form,when:opt})}
                      className="px-3.5 py-2 rounded-full transition-all"
                      style={{
                        fontFamily:"'Plus Jakarta Sans', sans-serif", fontSize:13, fontWeight:500,
                        background: form.when===opt ? "#0A2540" : "transparent",
                        color: form.when===opt ? "#F5F1EA" : "rgba(10,37,64,0.75)",
                        border:`1px solid ${form.when===opt ? "#0A2540" : "rgba(10,37,64,0.18)"}`,
                      }}
                    >{opt}</button>
                  ))}
                </div>
              </div>
            </div>

            <button type="submit" className="mt-6 w-full rounded-full py-3.5 transition-all"
              style={{
                background:"#E86A33", color:"#F5F1EA",
                fontFamily:"'Plus Jakarta Sans', sans-serif", fontWeight:600, fontSize:14,
                letterSpacing:"0.02em",
                boxShadow:"0 8px 24px -8px rgba(232,106,51,0.5)",
                opacity: (form.name && form.phone) ? 1 : 0.5,
                cursor: (form.name && form.phone) ? "pointer" : "not-allowed",
              }}
              disabled={!form.name || !form.phone}
              onMouseEnter={e => { if (form.name && form.phone) e.currentTarget.style.filter = "brightness(1.06)"; }}
              onMouseLeave={e => e.currentTarget.style.filter = ""}
            >
              Request Callback →
            </button>
            <div className="mt-3 text-center" style={{fontFamily:"'JetBrains Mono', monospace", fontSize:10.5, color:"rgba(10,37,64,0.55)", letterSpacing:"0.06em"}}>
              NO SPAM · NO AUTO-CALLS · A REAL ADVISOR RINGS YOU BACK
            </div>
          </form>
        )}
      </div>

      <style>{`
        @keyframes cb-fade { from{opacity:0} to{opacity:1} }
        @keyframes cb-rise { from{opacity:0; transform: translateY(12px) scale(0.98)} to{opacity:1; transform: translateY(0) scale(1)} }
      `}</style>
    </div>
  );
};

const CBLabel = ({children}) => (
  <div style={{
    fontFamily:"'Plus Jakarta Sans', sans-serif",
    fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.14em",
    color:"rgba(10,37,64,0.60)", marginBottom:4,
  }}>{children}</div>
);

const CBField = ({label, v, onChange, placeholder, type="text", req=false}) => (
  <div>
    <CBLabel>{label}{req && <span style={{color:"#E86A33", marginLeft:4}}>*</span>}</CBLabel>
    <input
      type={type}
      required={req}
      value={v}
      placeholder={placeholder}
      onChange={e=>onChange(e.target.value)}
      style={{
        width:"100%",
        border:"none",
        borderBottom:"1.5px solid rgba(10,37,64,0.18)",
        background:"transparent",
        padding:"8px 0",
        fontFamily:"'Plus Jakarta Sans', sans-serif",
        fontSize:15, fontWeight:500, color:"#0A2540",
        outline:"none",
        transition:"border-color 180ms ease",
      }}
      onFocus={e=>e.currentTarget.style.borderColor="#E86A33"}
      onBlur={e=>e.currentTarget.style.borderColor="rgba(10,37,64,0.18)"}
    />
  </div>
);

Object.assign(window, { CallbackModal, CBField, CBLabel });
