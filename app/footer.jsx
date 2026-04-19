// FOOTER — deep obsidian archive
const Footer = () => {
  const cols = [
    { h:"Company", items:["About","Corporate travel","MICE","Careers","Press","Blog"] },
    { h:"Support", items:["Help center","Booking policies","Refund policy","Terms","Privacy","Security"] },
  ];
  return (
    <footer style={{background:"var(--obsidian)", color:"var(--ivory)", borderTopLeftRadius:"3rem", borderTopRightRadius:"3rem", padding:"clamp(90px,10vw,120px) 2rem 3rem"}} className="relative overflow-hidden">
      <div className="relative max-w-[1280px] mx-auto">
        {/* Top */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 pb-12 border-b" style={{borderColor:"rgba(245,241,234,.12)"}}>
          <div>
            <div className="font-display font-extrabold leading-none flex items-center" style={{fontSize:"clamp(72px, 12vw, 160px)"}}>
              bsytrip<span className="inline-block rounded-full ml-3" style={{background:"var(--amber)", width:"0.55em", height:"0.22em", borderRadius:"9999px"}}/>
            </div>
            <div className="font-italic mt-3 text-[26px] md:text-[32px]" style={{color:"rgba(245,241,234,.7)"}}>Corporate travel, made precise.</div>
          </div>
          <button onClick={()=>window.openCallback("Plan a trip")} className="magnetic shrink-0 inline-flex items-center gap-2 rounded-full text-white text-[14px] font-semibold px-6 py-4" style={{background:"var(--amber)", border:0, cursor:"pointer"}}>Request Callback <IArrow size={15}/></button>
        </div>

        {/* 4 columns */}
        <div className="grid md:grid-cols-4 gap-10 md:gap-8 py-14">
          <div>
            <div className="font-mono text-[10.5px] mb-4" style={{color:"rgba(245,241,234,.5)"}}>ABOUT</div>
            <p className="text-[14px] leading-[1.6]" style={{color:"rgba(245,241,234,.75)"}}>A product by Vani Commercials Limited — crafted for travel desks and the teams they serve.</p>
            <div className="flex items-center gap-3 mt-6" style={{color:"rgba(245,241,234,.6)"}}>
              {[IInsta, ILinked, IXsoc, IYT].map((I,i)=>(
                <a key={i} href="#" className="w-10 h-10 rounded-full grid place-items-center transition-all hover:text-[color:var(--amber)]" style={{boxShadow:"inset 0 0 0 1px rgba(245,241,234,.15)"}}><I size={16}/></a>
              ))}
            </div>
          </div>
          {cols.map(c=>(
            <div key={c.h}>
              <div className="font-mono text-[10.5px] mb-4" style={{color:"rgba(245,241,234,.5)"}}>{c.h.toUpperCase()}</div>
              <ul className="space-y-3 text-[14px]" style={{color:"rgba(245,241,234,.8)"}}>
                {c.items.map(x => <li key={x}><a href="#" className="hover:text-[color:var(--amber)] transition-colors">{x}</a></li>)}
              </ul>
            </div>
          ))}
          <div>
            <div className="font-mono text-[10.5px] mb-4" style={{color:"rgba(245,241,234,.5)"}}>CONTACT</div>
            <div className="text-[13px] space-y-3" style={{color:"rgba(245,241,234,.8)"}}>
              <div>
                <div className="font-mono text-[10px] opacity-60 mb-1">REGISTERED OFFICE</div>
                <div className="italic" style={{fontFamily:"'Cormorant Garamond',serif", fontSize:15}}>To be confirmed.</div>
              </div>
              <div className="font-mono text-[12px]">+91 80 4000 0000</div>
              <div className="font-mono text-[12px]">desk@bsytrip.in</div>
              <div className="font-mono text-[11px] opacity-70">MON–SAT · 07:00 – 23:00 IST</div>
            </div>
          </div>
        </div>

        {/* Utility */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 py-6 border-t" style={{borderColor:"rgba(245,241,234,.12)"}}>
          <div className="flex items-center gap-3">
            <span className="pulse-dot inline-block w-2.5 h-2.5 rounded-full" style={{background:"var(--moss)"}}/>
            <span className="font-mono text-[11px]" style={{color:"rgba(245,241,234,.8)"}}>SYSTEM OPERATIONAL · UPTIME 99.98% · 90D</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap" style={{color:"rgba(245,241,234,.6)"}}>
            {["VISA","MASTERCARD","AMEX","RUPAY","UPI","NETBANKING"].map(p=>(
              <span key={p} className="font-mono text-[10px] px-3 py-1.5 rounded-full" style={{boxShadow:"inset 0 0 0 1px rgba(245,241,234,.15)"}}>{p}</span>
            ))}
          </div>
        </div>

        <div className="pt-6 font-mono text-[10.5px] flex flex-col md:flex-row justify-between gap-3" style={{color:"rgba(245,241,234,.4)"}}>
          <span>© 2026 BSYTRIP · A VANI COMMERCIALS LIMITED PRODUCT · ALL RIGHTS RESERVED.</span>
          <span>IATA-ACCREDITED · GSTIN TO BE DISPLAYED</span>
        </div>
      </div>
    </footer>
  );
};
Object.assign(window,{Footer});
