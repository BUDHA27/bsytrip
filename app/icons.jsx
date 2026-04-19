// Lightweight inline icon set (Lucide-style stroke). 24x24 viewBox, stroke currentColor.
const Ico = ({d, size=20, sw=1.6, children, style}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {d ? <path d={d}/> : children}
  </svg>
);
const IShield = (p)=> <Ico {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></Ico>;
const IFlow   = (p)=> <Ico {...p}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M14 17H8a5 5 0 0 1-5-5V9"/></Ico>;
const IHeart  = (p)=> <Ico {...p}><path d="M19 14c1.5-1.5 3-3.3 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2.5-1.5-2-2.7-2.5-4.5-2.5A5.5 5.5 0 0 0 2 8.5c0 2.2 1.5 4 3 5.5l7 7Z"/><path d="M3.5 13h5l1.5-2 2 4 1.5-3h5.5"/></Ico>;
const IPlane  = (p)=> <Ico {...p}><path d="M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 1 0-3-3L13 8 4.8 6.2 3.4 7.6l7.3 3.8-2.7 2.7L6 14l-1 1 3 2 2 3 1-1-.2-2 2.7-2.7 3.8 7.3Z"/></Ico>;
const IBuild  = (p)=> <Ico {...p}><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v8h4"/><path d="M18 9h2a2 2 0 0 1 2 2v11h-4"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></Ico>;
const ITrain  = (p)=> <Ico {...p}><rect x="4" y="3" width="16" height="16" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/><path d="m6 22 2-3"/><path d="m18 22-2-3"/></Ico>;
const IMap    = (p)=> <Ico {...p}><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15"/><path d="M15 6v15"/></Ico>;
const IBrief  = (p)=> <Ico {...p}><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M2 13h20"/></Ico>;
const IUmb    = (p)=> <Ico {...p}><path d="M12 2v2"/><path d="M2 12a10 10 0 0 1 20 0"/><path d="M12 12v7a2 2 0 0 0 4 0"/></Ico>;
const IArrow  = (p)=> <Ico {...p}><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></Ico>;
const IChev   = (p)=> <Ico {...p}><path d="m9 18 6-6-6-6"/></Ico>;
const IPlus   = (p)=> <Ico {...p}><path d="M12 5v14"/><path d="M5 12h14"/></Ico>;
const ISearch = (p)=> <Ico {...p}><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></Ico>;
const IStar   = (p)=> <Ico {...p} sw={0}><path d="m12 2 3 7 7 .6-5.3 4.7 1.7 7-6.4-4-6.4 4 1.7-7L2 9.6 9 9Z" fill="currentColor"/></Ico>;
const IDot    = (p)=> <Ico {...p}><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/></Ico>;
const IMenu   = (p)=> <Ico {...p}><path d="M4 7h16"/><path d="M4 17h16"/></Ico>;
const IX      = (p)=> <Ico {...p}><path d="M6 6l12 12"/><path d="M18 6 6 18"/></Ico>;
const ICal    = (p)=> <Ico {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/></Ico>;
const IUsers  = (p)=> <Ico {...p}><circle cx="9" cy="8" r="3"/><path d="M2 20a7 7 0 0 1 14 0"/><circle cx="17" cy="6" r="2.5"/><path d="M22 17a5 5 0 0 0-6-5"/></Ico>;
const ILoc    = (p)=> <Ico {...p}><path d="M12 22s7-7.5 7-13a7 7 0 0 0-14 0c0 5.5 7 13 7 13Z"/><circle cx="12" cy="9" r="2.5"/></Ico>;
const IInsta  = (p)=> <Ico {...p}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></Ico>;
const ILinked = (p)=> <Ico {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7"/><circle cx="7" cy="7" r="1" fill="currentColor" stroke="none"/><path d="M11 17v-4a3 3 0 0 1 6 0v4"/><path d="M11 10v7"/></Ico>;
const IXsoc   = (p)=> <Ico {...p}><path d="M4 4l16 16"/><path d="M20 4 4 20"/></Ico>;
const IYT     = (p)=> <Ico {...p}><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none"/></Ico>;

Object.assign(window,{Ico,IShield,IFlow,IHeart,IPlane,IBuild,ITrain,IMap,IBrief,IUmb,IArrow,IChev,IPlus,ISearch,IStar,IDot,IMenu,IX,ICal,IUsers,ILoc,IInsta,ILinked,IXsoc,IYT});
