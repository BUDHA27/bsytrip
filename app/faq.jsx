// FAQ
const Faq = () => {
  const [open, setOpen] = React.useState(0);
  return (
    <section style={{padding:"clamp(100px,14vw,160px) 0", background:"var(--sand)"}}>
      <div className="px-8 md:px-16">
        <SectionHeading cap="— frequently asked questions" sans="You ask." italic="We answer."/>
      </div>
      <div className="mt-14 mx-auto px-6" style={{maxWidth:780}}>
        {FAQS.map((f,i)=>{
          const isO = i===open;
          return (
            <div key={i} className="border-t" style={{borderColor:"rgba(10,37,64,.15)"}}>
              <button onClick={()=>setOpen(isO? -1 : i)} className="w-full flex items-center justify-between gap-6 py-6 text-left">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-[11px] pt-1" style={{color:"rgba(10,37,64,.5)"}}>0{i+1}</span>
                  <span className="font-display font-semibold text-[17px] md:text-[19px]">{f.q}</span>
                </div>
                <span className="w-9 h-9 shrink-0 rounded-full grid place-items-center transition-transform" style={{background:"var(--amber)", color:"#fff", transform: isO?"rotate(45deg)":"rotate(0)"}}>
                  <IPlus size={14}/>
                </span>
              </button>
              <div className="overflow-hidden transition-all duration-300" style={{maxHeight: isO? 200:0}}>
                <div className="pl-11 pb-6 pr-12 text-[15px] leading-[1.65]" style={{color:"rgba(10,37,64,.78)"}}>{f.a}</div>
              </div>
            </div>
          );
        })}
        <div className="border-t" style={{borderColor:"rgba(10,37,64,.15)"}}/>
        <div className="flex justify-center mt-10">
          <a href="#" className="inline-flex items-center gap-2 rounded-full text-[13.5px] font-medium px-6 py-3.5 ring-1" style={{color:"var(--midnight)", boxShadow:"inset 0 0 0 1px rgba(10,37,64,.25)"}}>
            View all FAQs <IArrow size={14}/>
          </a>
        </div>
      </div>
    </section>
  );
};
Object.assign(window,{Faq});
