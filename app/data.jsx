// Curated Unsplash imagery (photo IDs chosen for India / travel fit).
const IMG = (id, w=1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const TOURS = [
  { city:"Jaipur, Rajasthan",     title:"Heritage Circuit",      nights:6, from:18400, img:IMG("photo-1599661046289-e31897846e41") },
  { city:"Alleppey, Kerala",      title:"Backwaters Voyage",     nights:5, from:24900, img:IMG("photo-1602216056096-3b40cc0c9944") },
  { city:"Leh, Ladakh",           title:"High-Altitude Expedition", nights:8, from:42600, img:IMG("photo-1589308078054-832be5af53a1") },
  { city:"Anjuna, Goa",           title:"Coastal Long Weekend",  nights:3, from:12200, img:IMG("photo-1512343879784-a960bf40e7f2") },
  { city:"Rishikesh, Uttarakhand",title:"Ganges Retreat",        nights:4, from:16800, img:IMG("photo-1544085701-3dd6ca47dca8") },
  { city:"Havelock, Andaman",     title:"Archipelago Dive",      nights:7, from:58400, img:IMG("photo-1586500036706-41963de24d8b") },
  { city:"Udaipur, Rajasthan",    title:"City of Lakes",         nights:4, from:21900, img:IMG("photo-1477587458883-47465ed62424") },
];

const HOTELS = [
  { name:"Taj Lake Palace",           loc:"Udaipur, Rajasthan",   rating:4.9, rev:412, price:42800, was:58000, tag:"25% off",  img:IMG("photo-1582719508461-905c673771fd") },
  { name:"The Leela Palace",          loc:"Bengaluru, Karnataka", rating:4.8, rev:318, price:18900, was:null,   tag:null,       img:IMG("photo-1578683010236-d716f9a3f461") },
  { name:"Aman-i-Khás",               loc:"Ranthambore, Rajasthan",rating:4.9,rev:147, price:96400, was:null,   tag:null,       img:IMG("photo-1566073771259-6a8506099945") },
  { name:"Radisson Blu Resort",       loc:"Cavelossim, Goa",      rating:4.6, rev:512, price:9200,  was:18400,  tag:"50% off",  img:IMG("photo-1571896349842-33c89424de2d") },
  { name:"ITC Grand Chola",           loc:"Chennai, Tamil Nadu",  rating:4.7, rev:623, price:14800, was:null,   tag:null,       img:IMG("photo-1445019980597-93fa8acb246c") },
  { name:"Six Senses Fort Barwara",   loc:"Barwara, Rajasthan",   rating:4.9, rev:198, price:74200, was:94000,  tag:"20% off",  img:IMG("photo-1564501049412-61c2a3083791") },
];

const WHY = [
  { key:"flight",   label:"Flight bookings",    icon:"IPlane",
    h:"Fares before they move.",
    lede:"A domestic + international engine tuned on corporate fares, policy caps, and live GDS inventory.",
    bullets:["Negotiated corporate RBDs","Auto-reroute on schedule changes"],
    img:IMG("photo-1542296332-2e4473faf563") },
  { key:"hotel",    label:"Hotel stays",        icon:"IBuild",
    h:"Rates worth the signature.",
    lede:"Preferred-partner rates across 1,200+ properties, with GST invoices routed to finance on checkout.",
    bullets:["Member rates at 400+ chains","Auto-billed GSTIN invoices"],
    img:IMG("photo-1611892440504-42a792e24d32") },
  { key:"train",    label:"Train reservations", icon:"ITrain",
    h:"The railway, without the queue.",
    lede:"IRCTC-connected bookings with waitlist intelligence and tatkal windows watched for you.",
    bullets:["Live PNR + waitlist nudges","Group bookings up to 40 pax"],
    img:IMG("photo-1474487548417-781cb71495f3") },
  { key:"tour",     label:"Tour packages",      icon:"IMap",
    h:"Itineraries, hand-set.",
    lede:"Curated domestic + international circuits. Fixed departures or custom-built to your brief.",
    bullets:["28 fixed-departure circuits","Bespoke desk for 8+ pax"],
    img:IMG("photo-1514222134-b57cbb8ce073") },
  { key:"mice",     label:"Corporate MICE",     icon:"IBrief",
    h:"Offsites that ship.",
    lede:"Venue sourcing, DMC coordination, and run-of-show — offsites, conferences, incentives.",
    bullets:["Venue RFPs in 48 hours","On-ground event managers"],
    img:IMG("photo-1540575467063-178a50c2df87") },
  { key:"insure",   label:"Travel insurance",   icon:"IUmb",
    h:"Coverage that keeps up.",
    lede:"Underwritten policies for corporate travelers — medical, trip delay, and baggage, issued in-cart.",
    bullets:["Single-trip + annual multi-trip","Claims SLA under 72 hours"],
    img:IMG("photo-1483450388369-9ed95738483c") },
];

const TESTIS = [
  { name:"Priya Sharma",   role:"VP People Ops, Kora Studios",            quote:"Bsytrip turned our travel desk from a shared inbox into a system. Policy, approvals, and invoices all land where they should — without the monthly reconciliation fire drill.", portrait:IMG("photo-1573496359142-b8d87734a5a2",700) },
  { name:"Arjun Kapoor",   role:"HR Head, Helios SaaS",                   quote:"Our team books in minutes, finance gets clean GSTINs, and I get a dashboard that finally makes quarterly travel spend defensible to the board.", portrait:IMG("photo-1560250097-0b93528c311a",700) },
  { name:"Meera Iyer",     role:"Founder, Studio Ink & Other Verbs",      quote:"It reads like a magazine, works like software. We shifted every client trip over in a fortnight and have not looked at another tool since.", portrait:IMG("photo-1580489944761-15a19d654956",700) },
  { name:"Rohan Nair",     role:"Travel Desk Lead, Vistara Bank",         quote:"Duty-of-care coverage and real-time traveler tracking gave our risk committee the one thing they never had before: a live view of who is where, and what it cost.", portrait:IMG("photo-1507003211169-0a1dd7228f2d",700) },
];

const FAQS = [
  { q:"What services does Bsytrip offer for corporate clients?",
    a:"Flights, hotels, trains, tour packages, MICE (meetings, incentives, conferences, events), and travel insurance — all booked and reconciled through a single desk, with dedicated account management above a threshold." },
  { q:"Can I customise a corporate travel itinerary and set policies?",
    a:"Yes. Every account has a policy engine covering cabin class, hotel star caps, per-diems, and approver routing by cost-centre. Itineraries are built by your desk and edited by your travellers within those rails." },
  { q:"How do I track bookings and expense compliance?",
    a:"A real-time dashboard shows bookings, savings versus market fare, policy compliance, and GSTIN-ready invoices. Exports flow into SAP Concur, Zoho, Tally, or a custom CSV schedule." },
  { q:"How do I reach support during an active trip?",
    a:"24×7 concierge over phone, WhatsApp, and email, with an SLA-backed escalation path. Every active trip has a named on-call desk assigned to it." },
  { q:"What duty-of-care coverage do travellers get?",
    a:"Live traveller tracking, disruption alerts, a risk feed, and optional underwritten travel insurance covering medical, trip delay, and baggage — claims acknowledged within 72 hours." },
];

Object.assign(window,{IMG,TOURS,HOTELS,WHY,TESTIS,FAQS});
