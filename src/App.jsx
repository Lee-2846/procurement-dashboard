import { useState } from "react";
import {
  LayoutDashboard, PlusCircle, FileText, CheckSquare,
  DollarSign, BarChart2, Bot, Bell, Search,
  AlertCircle, CheckCircle2, Clock, Plus, Trash2,
  Download, ThumbsUp, ThumbsDown, AlertTriangle,
  MessageSquare, Package, Activity, ChevronRight
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer
} from "recharts";

// ── DESIGN TOKENS ─────────────────────────────────────────────
const C = {
  navy:   "#0F2244", navyL:  "#1B3A6B",
  gold:   "#C9A84C",
  bg:     "#EEF2F7", white:  "#FFFFFF",
  green:  "#15803D", greenB: "#DCFCE7",
  amber:  "#B45309", amberB: "#FEF3C7",
  red:    "#B91C1C", redB:   "#FEE2E2",
  blue:   "#1D4ED8", blueB:  "#DBEAFE",
  purple: "#6D28D9", purpB:  "#EDE9FE",
  slate:  "#475569",
  border: "#E2E8F0",
  textD:  "#0F172A", textM:  "#334155", textL:  "#64748B",
};

// ── SAMPLE DATA ───────────────────────────────────────────────
const WBS = [
  { code: "WBS-001", name: "Infrastructure Capex",  budget: 5000000, consumed: 3800000 },
  { code: "WBS-002", name: "Software & Licenses",   budget: 2000000, consumed: 1850000 },
  { code: "WBS-003", name: "End User Devices",      budget: 3000000, consumed: 1200000 },
  { code: "WBS-004", name: "Network Equipment",     budget: 1500000, consumed: 900000  },
  { code: "WBS-005", name: "Security Systems",      budget: 1000000, consumed: 410000  },
];

const REQUESTS = [
  { id:"PR-2024-0047", date:"15 Jan 2024", requestor:"Rajesh Kumar",  dept:"IT Infrastructure", site:"Palava City",  category:"Hardware", wbs:"WBS-001", amount:450000,  status:"Pending L2",      priority:"High",     items:3,  sla:65  },
  { id:"PR-2024-0046", date:"14 Jan 2024", requestor:"Priya Sharma",  dept:"IT Applications",   site:"Thane HQ",    category:"Software", wbs:"WBS-002", amount:85000,   status:"Pending L1",      priority:"Medium",   items:1,  sla:30  },
  { id:"PR-2024-0045", date:"13 Jan 2024", requestor:"Amit Desai",    dept:"Network Ops",       site:"Worli Office",category:"Hardware", wbs:"WBS-004", amount:220000,  status:"SAP PR Pending",  priority:"Medium",   items:2,  sla:95  },
  { id:"PR-2024-0044", date:"12 Jan 2024", requestor:"Sneha Patel",   dept:"IT Security",       site:"BKC Tower",   category:"Security", wbs:"WBS-005", amount:180000,  status:"Approved",        priority:"High",     items:4,  sla:0   },
  { id:"PR-2024-0043", date:"11 Jan 2024", requestor:"Vikram Joshi",  dept:"IT Applications",   site:"Palava City", category:"Software", wbs:"WBS-002", amount:1200000, status:"Pending CIO",     priority:"Critical", items:5,  sla:55  },
  { id:"PR-2024-0042", date:"10 Jan 2024", requestor:"Deepa Nair",    dept:"IT Infrastructure", site:"Thane HQ",    category:"Hardware", wbs:"WBS-003", amount:320000,  status:"SAP PO Released", priority:"Low",      items:8,  sla:0   },
  { id:"PR-2024-0041", date:"09 Jan 2024", requestor:"Rahul Gupta",   dept:"Network Ops",       site:"Lower Parel", category:"Hardware", wbs:"WBS-004", amount:95000,   status:"Rejected",        priority:"Medium",   items:2,  sla:0   },
  { id:"PR-2024-0040", date:"08 Jan 2024", requestor:"Meera Singh",   dept:"IT Infrastructure", site:"Palava City", category:"Hardware", wbs:"WBS-001", amount:2800000, status:"Pending CIO",     priority:"Critical", items:12, sla:45  },
];

const TREND = [
  { month:"Aug", requests:12, approved:9,  spend:21.4 },
  { month:"Sep", requests:18, approved:14, spend:34.2 },
  { month:"Oct", requests:15, approved:11, spend:28.6 },
  { month:"Nov", requests:22, approved:18, spend:42.1 },
  { month:"Dec", requests:19, approved:15, spend:37.3 },
  { month:"Jan", requests:24, approved:17, spend:45.6 },
];

const STATUS_PIE = [
  { name:"Approved",         value:38, color:C.green  },
  { name:"Pending Approval", value:28, color:"#D97706"},
  { name:"SAP Processing",   value:20, color:C.blue   },
  { name:"Rejected",         value:8,  color:C.red    },
  { name:"Closed",           value:6,  color:C.slate  },
];

const SLA_DATA = [
  { stage:"Request Creation", sla:1, actual:0.8, pct:95 },
  { stage:"L1 Approval",      sla:2, actual:2.4, pct:72 },
  { stage:"L2 Approval",      sla:2, actual:1.9, pct:88 },
  { stage:"CIO Approval",     sla:2, actual:1.7, pct:91 },
  { stage:"SAP PR",           sla:1, actual:1.2, pct:78 },
  { stage:"SAP PO",           sla:2, actual:2.1, pct:85 },
];

const VENDORS = [
  { name:"Dell Technologies", orders:12, spend:1850000 },
  { name:"Cisco Systems",     orders:8,  spend:1200000 },
  { name:"Microsoft India",   orders:15, spend:980000  },
  { name:"HP Inc",            orders:10, spend:760000  },
  { name:"Fortinet",          orders:5,  spend:540000  },
];

// ── UTILS ─────────────────────────────────────────────────────
const fmt = n => n >= 100000 ? `₹${(n/100000).toFixed(1)}L` : `₹${n.toLocaleString("en-IN")}`;
const pct  = (a, b) => Math.round((a/b)*100);
const card = (x={}) => ({ background:C.white, borderRadius:12, boxShadow:"0 1px 4px rgba(15,34,68,0.08)", ...x });

const BADGE = {
  "Pending L1":     [C.amberB, C.amber,  "Pending L1"],
  "Pending L2":     [C.blueB,  C.blue,   "Pending L2"],
  "Pending CIO":    [C.purpB,  C.purple, "Pending CIO"],
  "SAP PR Pending": ["#FFF7ED","#C2410C","SAP PR Pending"],
  "SAP PO Released":[C.greenB, C.green,  "PO Released"],
  "Approved":       [C.greenB, C.green,  "Approved"],
  "Rejected":       [C.redB,   C.red,    "Rejected"],
  "Closed":         ["#F8FAFC",C.slate,  "Closed"],
};
const PCOL = { Critical:"#DC2626", High:"#EA580C", Medium:C.blue, Low:C.green };

function Badge({ status }) {
  const [bg, col, lbl] = BADGE[status] || ["#F8FAFC", C.slate, status];
  return <span style={{ background:bg, color:col, padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:700, whiteSpace:"nowrap" }}>{lbl}</span>;
}
function Dot({ p }) {
  return <span style={{ display:"flex", alignItems:"center", gap:5, fontSize:12, color:PCOL[p]||C.slate, fontWeight:600 }}><span style={{ width:7, height:7, borderRadius:"50%", background:PCOL[p]||C.slate }}/>{p}</span>;
}
function SLABar({ v }) {
  const col = v>=90?C.red:v>=70?"#F59E0B":C.green;
  return <div style={{ display:"flex", alignItems:"center", gap:6 }}><div style={{ flex:1, height:5, background:"#F1F5F9", borderRadius:3, overflow:"hidden" }}><div style={{ width:`${Math.min(v,100)}%`, height:"100%", background:col, borderRadius:3 }}/></div><span style={{ fontSize:11, color:col, fontWeight:600, minWidth:28 }}>{v}%</span></div>;
}

const TH_S  = { padding:"8px 12px", fontSize:11, color:C.textL, fontWeight:600, textAlign:"left", whiteSpace:"nowrap", letterSpacing:"0.03em", borderBottom:`2px solid ${C.border}`, background:"#F8FAFC" };
const TD_FN = i => ({ padding:"10px 12px", fontSize:12, borderBottom:`1px solid ${C.border}`, background:i%2===0?C.white:"#FAFBFC" });

// ── SIDEBAR ───────────────────────────────────────────────────
const NAV = [
  { id:"dashboard",  label:"Dashboard",     Icon:LayoutDashboard         },
  { id:"newRequest", label:"New Request",   Icon:PlusCircle              },
  { id:"myRequests", label:"My Requests",   Icon:FileText                },
  { id:"approvals",  label:"Approvals",     Icon:CheckSquare, badge:3   },
  { id:"budget",     label:"Budget Tracker",Icon:DollarSign              },
  { id:"reports",    label:"Reports",       Icon:BarChart2               },
  { id:"ai",         label:"AI Assistant",  Icon:Bot                     },
];

function Sidebar({ view, onNav }) {
  return (
    <div style={{ width:218, background:C.navy, display:"flex", flexDirection:"column", position:"fixed", top:0, left:0, bottom:0, zIndex:100 }}>
      <div style={{ padding:"18px 16px 14px", borderBottom:`1px solid ${C.navyL}` }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, background:C.gold, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Package size={17} color={C.navy} strokeWidth={2.5}/>
          </div>
          <div>
            <div style={{ color:C.white, fontWeight:700, fontSize:13, lineHeight:1.2 }}>Lodha IT</div>
            <div style={{ color:C.gold, fontSize:9, fontWeight:700, letterSpacing:"0.12em" }}>PROCUREMENT PLATFORM</div>
          </div>
        </div>
      </div>
      <div style={{ flex:1, padding:"10px 8px", overflowY:"auto" }}>
        {NAV.map(({ id, label, Icon, badge }) => {
          const on = view===id;
          return (
            <button key={id} onClick={()=>onNav(id)} style={{ width:"100%", display:"flex", alignItems:"center", gap:9, padding:"8px 10px", borderRadius:7, border:"none", cursor:"pointer", marginBottom:2, background:on?"rgba(201,168,76,0.13)":"transparent", color:on?C.gold:"rgba(255,255,255,0.6)", textAlign:"left", position:"relative" }}>
              {on && <div style={{ position:"absolute", left:0, top:"18%", bottom:"18%", width:3, background:C.gold, borderRadius:"0 3px 3px 0" }}/>}
              <Icon size={16} strokeWidth={on?2.5:1.8}/>
              <span style={{ fontSize:13, fontWeight:on?600:400, flex:1 }}>{label}</span>
              {badge && <span style={{ background:C.red, color:C.white, fontSize:10, fontWeight:700, padding:"1px 6px", borderRadius:10 }}>{badge}</span>}
            </button>
          );
        })}
      </div>
      <div style={{ padding:"12px 14px", borderTop:`1px solid ${C.navyL}` }}>
        <div style={{ display:"flex", alignItems:"center", gap:9 }}>
          <div style={{ width:30, height:30, borderRadius:"50%", background:C.gold, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <span style={{ fontSize:11, fontWeight:700, color:C.navy }}>AH</span>
          </div>
          <div>
            <div style={{ color:C.white, fontSize:12, fontWeight:600 }}>Ankit Hotwani</div>
            <div style={{ color:"rgba(255,255,255,0.4)", fontSize:10 }}>Application Head</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── HEADER ────────────────────────────────────────────────────
const TITLES = { dashboard:"CIO Dashboard", newRequest:"Create Procurement Request", myRequests:"My Requests", approvals:"Approval Queue", budget:"Budget Tracker", reports:"Reports & Analytics", ai:"AI Assistant" };

function Header({ view, onNotif }) {
  return (
    <div style={{ height:54, background:C.white, borderBottom:`1px solid ${C.border}`, display:"flex", alignItems:"center", padding:"0 20px", justifyContent:"space-between", position:"sticky", top:0, zIndex:50 }}>
      <div>
        <div style={{ fontSize:15, fontWeight:700, color:C.textD }}>{TITLES[view]}</div>
        <div style={{ fontSize:11, color:C.textL }}>Lodha Group · FY 2024-25 · IT Procurement Platform</div>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <div style={{ display:"flex", alignItems:"center", gap:6, background:"#F8FAFC", border:`1px solid ${C.border}`, borderRadius:7, padding:"6px 12px" }}>
          <Search size={13} color={C.textL}/>
          <input placeholder="Search requests…" style={{ border:"none", outline:"none", background:"transparent", fontSize:12, color:C.textM, width:160 }}/>
        </div>
        <button onClick={onNotif} style={{ position:"relative", width:34, height:34, borderRadius:7, border:`1px solid ${C.border}`, background:C.white, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
          <Bell size={15} color={C.textM}/>
          <span style={{ position:"absolute", top:7, right:7, width:7, height:7, background:C.red, borderRadius:"50%", border:`2px solid ${C.white}` }}/>
        </button>
      </div>
    </div>
  );
}

// ── DASHBOARD ─────────────────────────────────────────────────
function Dashboard({ onNav }) {
  const tB = WBS.reduce((s,w)=>s+w.budget,0);
  const tC = WBS.reduce((s,w)=>s+w.consumed,0);
  const bP = pct(tC,tB);

  const kpis = [
    { label:"Open Requests",     value:"24",    sub:"+3 this week",       color:C.blue,               bg:C.blueB,  Icon:FileText    },
    { label:"Pending Approvals", value:"8",     sub:"3 near SLA breach",  color:C.amber,              bg:C.amberB, Icon:Clock       },
    { label:"SAP PR Pending",    value:"5",     sub:"2 overdue",          color:C.purple,             bg:C.purpB,  Icon:Activity    },
    { label:"Budget Utilized",   value:`${bP}%`,sub:`${fmt(tC)} of ${fmt(tB)}`, color:bP>80?C.red:C.green, bg:bP>80?C.redB:C.greenB, Icon:DollarSign },
  ];

  return (
    <div style={{ padding:20 }}>
      {/* KPIs */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:18 }}>
        {kpis.map(k=>(
          <div key={k.label} style={{ ...card(), padding:18 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div>
                <div style={{ fontSize:11, color:C.textL, fontWeight:500, marginBottom:5 }}>{k.label}</div>
                <div style={{ fontSize:26, fontWeight:800, color:k.color, lineHeight:1 }}>{k.value}</div>
                <div style={{ fontSize:11, color:C.textL, marginTop:3 }}>{k.sub}</div>
              </div>
              <div style={{ width:38, height:38, borderRadius:9, background:k.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <k.Icon size={18} color={k.color}/>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Row 1 Charts */}
      <div style={{ display:"grid", gridTemplateColumns:"3fr 2fr", gap:14, marginBottom:14 }}>
        <div style={{ ...card(), padding:18 }}>
          <div style={{ fontSize:13, fontWeight:700, color:C.textD, marginBottom:2 }}>Monthly Procurement Trend</div>
          <div style={{ fontSize:11, color:C.textL, marginBottom:14 }}>Requests vs approvals — last 6 months</div>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={TREND}>
              <defs>
                <linearGradient id="gN" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.navy} stopOpacity={0.12}/><stop offset="95%" stopColor={C.navy} stopOpacity={0}/></linearGradient>
                <linearGradient id="gG" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.gold} stopOpacity={0.2}/><stop offset="95%" stopColor={C.gold} stopOpacity={0}/></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9"/>
              <XAxis dataKey="month" tick={{ fontSize:10, fill:C.textL }}/>
              <YAxis tick={{ fontSize:10, fill:C.textL }}/>
              <Tooltip contentStyle={{ borderRadius:8, border:"none", boxShadow:"0 4px 12px rgba(0,0,0,0.1)", fontSize:11 }}/>
              <Legend wrapperStyle={{ fontSize:11 }}/>
              <Area type="monotone" dataKey="requests" name="Requests" stroke={C.navy} fill="url(#gN)" strokeWidth={2}/>
              <Area type="monotone" dataKey="approved"  name="Approved"  stroke={C.gold} fill="url(#gG)" strokeWidth={2}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div style={{ ...card(), padding:18 }}>
          <div style={{ fontSize:13, fontWeight:700, color:C.textD, marginBottom:2 }}>Request Status</div>
          <div style={{ fontSize:11, color:C.textL, marginBottom:8 }}>Current distribution</div>
          <ResponsiveContainer width="100%" height={155}>
            <PieChart>
              <Pie data={STATUS_PIE} cx="50%" cy="50%" innerRadius={42} outerRadius={66} dataKey="value" paddingAngle={2}>
                {STATUS_PIE.map((e,i)=><Cell key={i} fill={e.color}/>)}
              </Pie>
              <Tooltip formatter={v=>[`${v}%`]} contentStyle={{ borderRadius:8, fontSize:11, border:"none", boxShadow:"0 4px 12px rgba(0,0,0,0.1)" }}/>
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display:"flex", flexDirection:"column", gap:3 }}>
            {STATUS_PIE.map(s=>(
              <div key={s.name} style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div style={{ display:"flex", alignItems:"center", gap:6 }}><span style={{ width:8, height:8, borderRadius:"50%", background:s.color, display:"inline-block" }}/><span style={{ fontSize:11, color:C.textM }}>{s.name}</span></div>
                <span style={{ fontSize:11, fontWeight:600, color:C.textD }}>{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 Charts */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
        <div style={{ ...card(), padding:18 }}>
          <div style={{ fontSize:13, fontWeight:700, color:C.textD, marginBottom:2 }}>Budget Utilization — WBS</div>
          <div style={{ fontSize:11, color:C.textL, marginBottom:10 }}>Consumed vs available (₹ Lakhs)</div>
          <ResponsiveContainer width="100%" height={170}>
            <BarChart data={WBS.map(w=>({ name:w.code.replace("-00","-"), consumed:+(w.consumed/100000).toFixed(0), available:+((w.budget-w.consumed)/100000).toFixed(0) }))} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false}/>
              <XAxis type="number" tick={{ fontSize:10, fill:C.textL }} tickFormatter={v=>`₹${v}L`}/>
              <YAxis dataKey="name" type="category" tick={{ fontSize:10, fill:C.textL }} width={62}/>
              <Tooltip formatter={v=>[`₹${v}L`]} contentStyle={{ borderRadius:8, fontSize:11, border:"none", boxShadow:"0 4px 12px rgba(0,0,0,0.1)" }}/>
              <Bar dataKey="consumed"  name="Consumed"  fill={C.navy}   stackId="a"/>
              <Bar dataKey="available" name="Available" fill="#E2E8F0" stackId="a" radius={[0,4,4,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ ...card(), padding:18 }}>
          <div style={{ fontSize:13, fontWeight:700, color:C.textD, marginBottom:2 }}>SLA Compliance</div>
          <div style={{ fontSize:11, color:C.textL, marginBottom:12 }}>% within target per stage</div>
          <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
            {SLA_DATA.map(s=>(
              <div key={s.stage}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                  <span style={{ fontSize:11, color:C.textM }}>{s.stage}</span>
                  <span style={{ fontSize:11, fontWeight:600, color:s.pct<80?C.red:s.pct<90?C.amber:C.green }}>{s.pct}%</span>
                </div>
                <div style={{ height:5, background:"#F1F5F9", borderRadius:3, overflow:"hidden" }}>
                  <div style={{ width:`${s.pct}%`, height:"100%", background:s.pct<80?C.red:s.pct<90?"#F59E0B":C.green, borderRadius:3 }}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Requests */}
      <div style={{ ...card(), overflow:"hidden" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 16px", borderBottom:`1px solid ${C.border}` }}>
          <div>
            <div style={{ fontSize:13, fontWeight:700, color:C.textD }}>Recent Procurement Requests</div>
            <div style={{ fontSize:11, color:C.textL }}>Live procurement register — January 2024</div>
          </div>
          <button onClick={()=>onNav("myRequests")} style={{ display:"flex", alignItems:"center", gap:4, padding:"6px 12px", background:C.navy, color:C.white, border:"none", borderRadius:6, fontSize:11, fontWeight:600, cursor:"pointer" }}>
            View All <ChevronRight size={12}/>
          </button>
        </div>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead><tr>{["Request No","Date","Requestor","WBS","Category","Amount","Priority","Status","SLA"].map(h=><th key={h} style={TH_S}>{h}</th>)}</tr></thead>
            <tbody>
              {REQUESTS.slice(0,5).map((r,i)=>(
                <tr key={r.id}>
                  <td style={{ ...TD_FN(i), fontWeight:700, color:C.navy }}>{r.id}</td>
                  <td style={{ ...TD_FN(i), color:C.textM }}>{r.date}</td>
                  <td style={{ ...TD_FN(i), color:C.textM }}>{r.requestor}</td>
                  <td style={{ ...TD_FN(i), color:C.textL, fontFamily:"monospace", fontSize:11 }}>{r.wbs}</td>
                  <td style={{ ...TD_FN(i), color:C.textM }}>{r.category}</td>
                  <td style={{ ...TD_FN(i), fontWeight:700, color:C.textD }}>{fmt(r.amount)}</td>
                  <td style={TD_FN(i)}><Dot p={r.priority}/></td>
                  <td style={TD_FN(i)}><Badge status={r.status}/></td>
                  <td style={{ ...TD_FN(i), minWidth:85 }}><SLABar v={r.sla}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── NEW REQUEST ───────────────────────────────────────────────
const CATS  = ["Hardware","Software","Security","Network","Cloud Services","AMC/Support","Other"];
const SITES = ["Palava City","Thane HQ","Worli Office","BKC Tower","Lower Parel","Pune Office","Bengaluru Office"];
const VERTS = ["IT-Infra","IT-Apps","IT-Security","IT-Network","IT-Cloud"];

function NewRequest({ onNav }) {
  const [step,  setStep]  = useState(0);
  const [done,  setDone]  = useState(false);
  const [form,  setForm]  = useState({ requestor:"Ankit Hotwani", dept:"IT Applications", vertical:"IT-Apps", site:"", category:"", wbs:"", priority:"Medium", justification:"" });
  const [items, setItems] = useState([{ id:1, name:"", oem:"", spec:"", qty:1, rate:0, vendor:"", amc:false }]);

  const addItem    = ()         => setItems([...items, { id:Date.now(), name:"", oem:"", spec:"", qty:1, rate:0, vendor:"", amc:false }]);
  const removeItem = id         => setItems(items.filter(i=>i.id!==id));
  const updItem    = (id,f,v)   => setItems(items.map(i=>i.id===id?{...i,[f]:v}:i));
  const total      = items.reduce((s,i)=>s+i.qty*i.rate,0);
  const selWbs     = WBS.find(w=>w.code===form.wbs);
  const budgetOk   = selWbs ? total<=(selWbs.budget-selWbs.consumed) : true;
  const path       = total<=100000?"L1 only":total<=1000000?"L1 → L2":total<=5000000?"L1 → L2 → CIO":"L1 → L2 → CIO → Management";
  const STEPS      = ["Basic Info","Item Details","Budget Check","Review & Submit"];

  const inp = { width:"100%", padding:"8px 10px", border:`1px solid ${C.border}`, borderRadius:7, fontSize:12, color:C.textD, outline:"none", background:C.white, boxSizing:"border-box" };
  const lbl = { display:"block", fontSize:11, fontWeight:600, color:C.textM, marginBottom:3 };

  if (done) return (
    <div style={{ padding:24, display:"flex", alignItems:"center", justifyContent:"center", minHeight:400 }}>
      <div style={{ ...card(), padding:38, textAlign:"center", maxWidth:430 }}>
        <div style={{ width:58, height:58, borderRadius:"50%", background:C.greenB, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 14px" }}>
          <CheckCircle2 size={28} color={C.green}/>
        </div>
        <div style={{ fontSize:18, fontWeight:700, color:C.textD, marginBottom:6 }}>Request Submitted!</div>
        <div style={{ fontSize:12, color:C.textL, marginBottom:10 }}>Your procurement request has been created and routed for approval.</div>
        <div style={{ background:"#EEF2F7", borderRadius:8, padding:"9px 20px", marginBottom:8, display:"inline-block" }}>
          <span style={{ fontSize:12, color:C.textM }}>Request ID: </span>
          <span style={{ fontSize:13, fontWeight:700, color:C.navy }}>PR-2024-0048</span>
        </div>
        <div style={{ fontSize:11, color:C.textL, marginBottom:20 }}>Approval path: <strong style={{ color:C.navy }}>{path}</strong></div>
        <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
          <button onClick={()=>{setDone(false);setStep(0);}} style={{ padding:"8px 16px", background:"#EEF2F7", border:"none", borderRadius:7, fontSize:12, fontWeight:600, cursor:"pointer", color:C.textD }}>New Request</button>
          <button onClick={()=>onNav("myRequests")} style={{ padding:"8px 16px", background:C.navy, color:C.white, border:"none", borderRadius:7, fontSize:12, fontWeight:600, cursor:"pointer" }}>View My Requests</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ padding:20 }}>
      {/* Stepper */}
      <div style={{ ...card(), padding:16, marginBottom:18 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center" }}>
          {STEPS.map((s,i)=>(
            <div key={s} style={{ display:"flex", alignItems:"center" }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                <div style={{ width:30, height:30, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", background:i<step?C.green:i===step?C.navy:C.border, color:i<=step?C.white:C.textL, fontWeight:700, fontSize:12 }}>
                  {i<step?"✓":i+1}
                </div>
                <span style={{ fontSize:10, fontWeight:i===step?700:400, color:i===step?C.navy:C.textL, whiteSpace:"nowrap" }}>{s}</span>
              </div>
              {i<STEPS.length-1 && <div style={{ width:65, height:2, background:i<step?C.green:C.border, margin:"0 6px", marginBottom:14 }}/>}
            </div>
          ))}
        </div>
      </div>

      <div style={{ ...card(), padding:22 }}>
        {/* Step 0: Basic Info */}
        {step===0 && (
          <div>
            <div style={{ fontSize:14, fontWeight:700, color:C.textD, marginBottom:18 }}>Request Header Information</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14 }}>
              {[
                { lbl:"Requestor Name",  key:"requestor", type:"text"   },
                { lbl:"Department",      key:"dept",      type:"text"   },
                { lbl:"Vertical",        key:"vertical",  type:"select", opts:VERTS },
                { lbl:"Site Location",   key:"site",      type:"select", opts:SITES },
                { lbl:"Request Category",key:"category",  type:"select", opts:CATS  },
                { lbl:"WBS Code",        key:"wbs",       type:"select", opts:WBS.map(w=>({ v:w.code, l:`${w.code} – ${w.name}` })) },
                { lbl:"Priority",        key:"priority",  type:"select", opts:["Low","Medium","High","Critical"] },
              ].map(f=>(
                <div key={f.key}>
                  <label style={lbl}>{f.lbl}</label>
                  {f.type==="select"
                    ? <select value={form[f.key]} onChange={e=>setForm({...form,[f.key]:e.target.value})} style={{ ...inp, appearance:"none" }}>
                        <option value="">Select…</option>
                        {(f.opts||[]).map(o=>typeof o==="object"?<option key={o.v} value={o.v}>{o.l}</option>:<option key={o} value={o}>{o}</option>)}
                      </select>
                    : <input type="text" value={form[f.key]} onChange={e=>setForm({...form,[f.key]:e.target.value})} style={inp}/>
                  }
                </div>
              ))}
              <div style={{ gridColumn:"1/-1" }}>
                <label style={lbl}>Business Justification</label>
                <textarea value={form.justification} onChange={e=>setForm({...form,justification:e.target.value})} rows={3} style={{ ...inp, resize:"vertical" }} placeholder="Describe the business need and urgency…"/>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Items */}
        {step===1 && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
              <div style={{ fontSize:14, fontWeight:700, color:C.textD }}>Item Details</div>
              <button onClick={addItem} style={{ display:"flex", alignItems:"center", gap:5, padding:"6px 12px", background:C.navy, color:C.white, border:"none", borderRadius:6, fontSize:11, fontWeight:600, cursor:"pointer" }}>
                <Plus size={12}/> Add Item
              </button>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead><tr style={{ background:"#F8FAFC", borderBottom:`2px solid ${C.border}` }}>
                  {["Item Name","OEM","Specification","Qty","Rate (₹)","Total","Vendor","AMC",""].map(h=><th key={h} style={{ padding:"7px 8px", fontSize:10, color:C.textL, fontWeight:600, textAlign:"left", whiteSpace:"nowrap" }}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {items.map(it=>(
                    <tr key={it.id} style={{ borderBottom:`1px solid ${C.border}` }}>
                      <td style={{ padding:"5px 4px" }}><input value={it.name}   onChange={e=>updItem(it.id,"name",  e.target.value)} placeholder="Laptop…"  style={{ ...inp, padding:"5px 7px", fontSize:11, width:115 }}/></td>
                      <td style={{ padding:"5px 4px" }}><input value={it.oem}    onChange={e=>updItem(it.id,"oem",   e.target.value)} placeholder="Dell…"    style={{ ...inp, padding:"5px 7px", fontSize:11, width:75  }}/></td>
                      <td style={{ padding:"5px 4px" }}><input value={it.spec}   onChange={e=>updItem(it.id,"spec",  e.target.value)} placeholder="16GB…"    style={{ ...inp, padding:"5px 7px", fontSize:11, width:110 }}/></td>
                      <td style={{ padding:"5px 4px" }}><input type="number" value={it.qty}  onChange={e=>updItem(it.id,"qty",  +e.target.value||0)} style={{ ...inp, padding:"5px 7px", fontSize:11, width:52  }}/></td>
                      <td style={{ padding:"5px 4px" }}><input type="number" value={it.rate} onChange={e=>updItem(it.id,"rate", +e.target.value||0)} style={{ ...inp, padding:"5px 7px", fontSize:11, width:90  }}/></td>
                      <td style={{ padding:"5px 10px", fontSize:12, fontWeight:700, color:C.navy, whiteSpace:"nowrap" }}>{fmt(it.qty*it.rate)}</td>
                      <td style={{ padding:"5px 4px" }}><input value={it.vendor} onChange={e=>updItem(it.id,"vendor",e.target.value)} placeholder="Vendor…"  style={{ ...inp, padding:"5px 7px", fontSize:11, width:90  }}/></td>
                      <td style={{ padding:"5px 10px", textAlign:"center" }}><input type="checkbox" checked={it.amc} onChange={e=>updItem(it.id,"amc",e.target.checked)}/></td>
                      <td style={{ padding:"5px 4px" }}>{items.length>1&&<button onClick={()=>removeItem(it.id)} style={{ background:"none", border:"none", cursor:"pointer", color:C.red, padding:4 }}><Trash2 size={13}/></button>}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr style={{ background:"#F8FAFC" }}>
                    <td colSpan={5} style={{ padding:"9px 10px", fontSize:12, fontWeight:700, color:C.textM, textAlign:"right" }}>Total Amount:</td>
                    <td style={{ padding:"9px 10px", fontSize:14, fontWeight:800, color:C.navy }}>{fmt(total)}</td>
                    <td colSpan={3}/>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}

        {/* Step 2: Budget */}
        {step===2 && (
          <div>
            <div style={{ fontSize:14, fontWeight:700, color:C.textD, marginBottom:18 }}>Budget Validation</div>
            {selWbs ? (
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18 }}>
                <div>
                  <div style={{ background:budgetOk?C.greenB:C.redB, borderRadius:10, padding:18, marginBottom:14 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
                      {budgetOk?<CheckCircle2 size={20} color={C.green}/>:<AlertCircle size={20} color={C.red}/>}
                      <span style={{ fontWeight:700, fontSize:13, color:budgetOk?C.green:C.red }}>{budgetOk?"Budget Available":"Insufficient Budget"}</span>
                    </div>
                    {[["WBS Code",selWbs.code],["WBS Name",selWbs.name],["Approved Budget",fmt(selWbs.budget)],["Consumed",fmt(selWbs.consumed)],["Available",fmt(selWbs.budget-selWbs.consumed)],["Requested",fmt(total)],["Post Approval Balance",fmt(selWbs.budget-selWbs.consumed-total)]].map(([k,v])=>(
                      <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"5px 0", borderBottom:"1px solid rgba(0,0,0,0.06)" }}>
                        <span style={{ fontSize:11, color:C.textM }}>{k}</span>
                        <span style={{ fontSize:11, fontWeight:700, color:C.textD }}>{v}</span>
                      </div>
                    ))}
                  </div>
                  {!budgetOk && <div style={{ background:C.amberB, borderRadius:8, padding:12, border:`1px solid #FDE68A` }}><div style={{ display:"flex", gap:7 }}><AlertTriangle size={15} color={C.amber} style={{ flexShrink:0, marginTop:1 }}/><div><div style={{ fontSize:11, fontWeight:700, color:C.amber }}>Exception Approval Required</div><div style={{ fontSize:11, color:"#92400E", marginTop:2 }}>This request exceeds available budget and will be routed for CIO exception approval.</div></div></div></div>}
                </div>
                <div>
                  <div style={{ fontSize:12, fontWeight:600, color:C.textM, marginBottom:10 }}>Required Approval Route</div>
                  <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap", marginBottom:16 }}>
                    {path.split(" → ").map((a,i,arr)=>(
                      <div key={a} style={{ display:"flex", alignItems:"center", gap:6 }}>
                        <span style={{ background:C.navy, color:C.white, padding:"4px 10px", borderRadius:6, fontSize:11, fontWeight:600 }}>{a}</span>
                        {i<arr.length-1&&<ChevronRight size={12} color={C.textL}/>}
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize:11, color:C.textL, marginBottom:16 }}>Est. SLA: {path.split(" → ").length*2} working days</div>
                  <div style={{ fontSize:12, fontWeight:600, color:C.textM, marginBottom:6 }}>Budget utilization — {selWbs.code}</div>
                  <div style={{ height:8, background:C.border, borderRadius:4, overflow:"hidden", marginBottom:5 }}>
                    <div style={{ width:`${Math.min(pct(selWbs.consumed,selWbs.budget),100)}%`, height:"100%", background:pct(selWbs.consumed,selWbs.budget)>80?C.red:C.navy, borderRadius:4 }}/>
                  </div>
                  <div style={{ fontSize:11, color:C.textL }}>{pct(selWbs.consumed,selWbs.budget)}% of {fmt(selWbs.budget)} consumed</div>
                </div>
              </div>
            ) : (
              <div style={{ textAlign:"center", padding:40, color:C.textL }}>
                <AlertCircle size={28} style={{ marginBottom:8, opacity:0.4 }}/>
                <div style={{ fontSize:13 }}>Please select a WBS code in Step 1 to validate budget.</div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Review */}
        {step===3 && (
          <div>
            <div style={{ fontSize:14, fontWeight:700, color:C.textD, marginBottom:18 }}>Review & Submit</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
              <div>
                <div style={{ fontSize:11, fontWeight:600, color:C.textL, marginBottom:10, textTransform:"uppercase", letterSpacing:"0.05em" }}>Request Summary</div>
                {[["Requestor",form.requestor],["Department",form.dept],["Vertical",form.vertical],["Site",form.site||"—"],["Category",form.category||"—"],["WBS Code",form.wbs||"—"],["Priority",form.priority],["Total Items",items.length],["Total Amount",fmt(total)],["Approval Path",path]].map(([k,v])=>(
                  <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0", borderBottom:`1px solid ${C.border}` }}>
                    <span style={{ fontSize:12, color:C.textL }}>{k}</span>
                    <span style={{ fontSize:12, fontWeight:600, color:C.textD }}>{v}</span>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontSize:11, fontWeight:600, color:C.textL, marginBottom:10, textTransform:"uppercase", letterSpacing:"0.05em" }}>Items</div>
                {items.filter(i=>i.name).map(i=>(
                  <div key={i.id} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:`1px solid ${C.border}` }}>
                    <div><div style={{ fontSize:12, fontWeight:600, color:C.textD }}>{i.name}</div><div style={{ fontSize:11, color:C.textL }}>{i.oem} · Qty: {i.qty}</div></div>
                    <div style={{ fontSize:12, fontWeight:700, color:C.navy }}>{fmt(i.qty*i.rate)}</div>
                  </div>
                ))}
                <div style={{ display:"flex", justifyContent:"space-between", padding:"10px 0" }}>
                  <span style={{ fontSize:13, fontWeight:700, color:C.textD }}>Total</span>
                  <span style={{ fontSize:14, fontWeight:800, color:C.navy }}>{fmt(total)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Nav buttons */}
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:22, paddingTop:18, borderTop:`1px solid ${C.border}` }}>
          <button onClick={()=>setStep(Math.max(0,step-1))} disabled={step===0} style={{ padding:"8px 18px", border:`1px solid ${C.border}`, borderRadius:7, background:C.white, fontSize:12, fontWeight:600, color:C.textM, cursor:step===0?"not-allowed":"pointer", opacity:step===0?0.5:1 }}>← Back</button>
          {step<3
            ? <button onClick={()=>setStep(step+1)} style={{ padding:"8px 22px", background:C.navy, color:C.white, border:"none", borderRadius:7, fontSize:12, fontWeight:600, cursor:"pointer" }}>Next →</button>
            : <button onClick={()=>setDone(true)} style={{ padding:"8px 22px", background:C.green, color:C.white, border:"none", borderRadius:7, fontSize:12, fontWeight:700, cursor:"pointer" }}>✓ Submit Request</button>
          }
        </div>
      </div>
    </div>
  );
}

// ── MY REQUESTS ───────────────────────────────────────────────
function MyRequests() {
  const [filter, setFilter] = useState("All");
  const statuses = ["All","Pending L1","Pending L2","Pending CIO","SAP PR Pending","SAP PO Released","Approved","Rejected"];
  const rows = filter==="All"?REQUESTS:REQUESTS.filter(r=>r.status===filter);
  return (
    <div style={{ padding:20 }}>
      <div style={{ display:"flex", gap:6, marginBottom:16, flexWrap:"wrap" }}>
        {statuses.map(s=>(
          <button key={s} onClick={()=>setFilter(s)} style={{ padding:"5px 12px", borderRadius:20, border:`1px solid ${s===filter?C.navy:C.border}`, background:s===filter?C.navy:C.white, color:s===filter?C.white:C.textM, fontSize:11, fontWeight:600, cursor:"pointer" }}>{s}</button>
        ))}
      </div>
      <div style={{ ...card(), overflow:"hidden" }}>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead><tr>{["Request No","Date","Requestor","Site","WBS","Category","Amount","Items","Priority","Status","SLA"].map(h=><th key={h} style={TH_S}>{h}</th>)}</tr></thead>
            <tbody>
              {rows.map((r,i)=>(
                <tr key={r.id}>
                  <td style={{ ...TD_FN(i), fontWeight:700, color:C.navy }}>{r.id}</td>
                  <td style={{ ...TD_FN(i), color:C.textM }}>{r.date}</td>
                  <td style={{ ...TD_FN(i), color:C.textM }}>{r.requestor}</td>
                  <td style={{ ...TD_FN(i), color:C.textM, fontSize:11 }}>{r.site}</td>
                  <td style={{ ...TD_FN(i), color:C.textL, fontFamily:"monospace", fontSize:11 }}>{r.wbs}</td>
                  <td style={{ ...TD_FN(i), color:C.textM }}>{r.category}</td>
                  <td style={{ ...TD_FN(i), fontWeight:700, color:C.textD }}>{fmt(r.amount)}</td>
                  <td style={{ ...TD_FN(i), color:C.textM, textAlign:"center" }}>{r.items}</td>
                  <td style={TD_FN(i)}><Dot p={r.priority}/></td>
                  <td style={TD_FN(i)}><Badge status={r.status}/></td>
                  <td style={{ ...TD_FN(i), minWidth:85 }}><SLABar v={r.sla}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── APPROVALS ─────────────────────────────────────────────────
function Approvals() {
  const pending   = REQUESTS.filter(r=>["Pending L1","Pending L2","Pending CIO"].includes(r.status));
  const [acted,   setActed]   = useState({});
  const [expanded,setExpanded]= useState(null);
  const [cmt,     setCmt]     = useState("");
  const doAction  = (id,a)    => { setActed({...acted,[id]:a}); setExpanded(null); setCmt(""); };

  return (
    <div style={{ padding:20 }}>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:18 }}>
        {[
          { label:"Pending Review",  value:pending.length,                                          color:C.amber },
          { label:"Near SLA Breach", value:pending.filter(r=>r.sla>=70&&r.sla<100).length,         color:C.amber },
          { label:"SLA Breached",    value:pending.filter(r=>r.sla>=100).length,                   color:C.red   },
          { label:"Approved Today",  value:5,                                                       color:C.green },
        ].map(k=>(
          <div key={k.label} style={{ ...card(), padding:14, textAlign:"center" }}>
            <div style={{ fontSize:22, fontWeight:800, color:k.color }}>{k.value}</div>
            <div style={{ fontSize:11, color:C.textL, fontWeight:500 }}>{k.label}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
        {pending.map(r=>{
          const done = acted[r.id];
          return (
            <div key={r.id} style={{ ...card(), padding:18, opacity:done?0.65:1 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                <div>
                  <div style={{ fontSize:13, fontWeight:700, color:C.navy }}>{r.id}</div>
                  <div style={{ fontSize:11, color:C.textL }}>{r.date} · {r.requestor}</div>
                </div>
                {done
                  ? <span style={{ background:done==="Approved"?C.greenB:C.redB, color:done==="Approved"?C.green:C.red, padding:"3px 12px", borderRadius:20, fontSize:11, fontWeight:700 }}>{done}</span>
                  : <Badge status={r.status}/>
                }
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:12 }}>
                {[["Site",r.site],["Category",r.category],["WBS",r.wbs],["Items",r.items]].map(([k,v])=>(
                  <div key={k}><div style={{ fontSize:10, color:C.textL, fontWeight:500 }}>{k}</div><div style={{ fontSize:12, color:C.textD, fontWeight:600 }}>{v}</div></div>
                ))}
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12, padding:"10px 12px", background:"#F8FAFC", borderRadius:8 }}>
                <div><div style={{ fontSize:10, color:C.textL }}>Request Amount</div><div style={{ fontSize:17, fontWeight:800, color:C.navy }}>{fmt(r.amount)}</div></div>
                <Dot p={r.priority}/>
              </div>
              <div style={{ marginBottom:12 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                  <span style={{ fontSize:11, color:C.textL }}>SLA progress</span>
                  {r.sla>=70&&<span style={{ fontSize:10, color:r.sla>=100?C.red:C.amber, fontWeight:600 }}>⚠ {r.sla>=100?"Breached":"Near breach"}</span>}
                </div>
                <SLABar v={r.sla}/>
              </div>
              {expanded===r.id&&(
                <div style={{ marginBottom:10 }}>
                  <textarea value={cmt} onChange={e=>setCmt(e.target.value)} placeholder="Add approval comment…" rows={2} style={{ width:"100%", padding:"7px 9px", border:`1px solid ${C.border}`, borderRadius:7, fontSize:12, outline:"none", resize:"vertical", boxSizing:"border-box" }}/>
                </div>
              )}
              {!done&&(
                <div style={{ display:"flex", gap:7 }}>
                  <button onClick={()=>doAction(r.id,"Approved")} style={{ flex:1, padding:7, background:C.green, color:C.white, border:"none", borderRadius:6, fontSize:11, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:4 }}>
                    <ThumbsUp size={12}/> Approve
                  </button>
                  <button onClick={()=>doAction(r.id,"Rejected")} style={{ flex:1, padding:7, background:C.red, color:C.white, border:"none", borderRadius:6, fontSize:11, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:4 }}>
                    <ThumbsDown size={12}/> Reject
                  </button>
                  <button onClick={()=>setExpanded(expanded===r.id?null:r.id)} style={{ padding:"7px 10px", background:"#F1F5F9", color:C.textM, border:"none", borderRadius:6, fontSize:11, cursor:"pointer" }}>
                    <MessageSquare size={13}/>
                  </button>
                  <button style={{ padding:"7px 10px", background:C.amberB, color:C.amber, border:"none", borderRadius:6, fontSize:11, cursor:"pointer" }}>
                    <AlertTriangle size={13}/>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── BUDGET TRACKER ────────────────────────────────────────────
function BudgetTracker() {
  const tB = WBS.reduce((s,w)=>s+w.budget,0);
  const tC = WBS.reduce((s,w)=>s+w.consumed,0);
  const tP = pct(tC,tB);
  return (
    <div style={{ padding:20 }}>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:18 }}>
        {[
          { label:"Total AOP Budget",  value:fmt(tB),    color:C.navy                     },
          { label:"Consumed",          value:fmt(tC),    sub:`${tP}% utilized`, color:tP>80?C.red:C.amber },
          { label:"Available Balance", value:fmt(tB-tC), color:C.green                    },
        ].map(k=>(
          <div key={k.label} style={{ ...card(), padding:18 }}>
            <div style={{ fontSize:11, color:C.textL, marginBottom:4 }}>{k.label}</div>
            <div style={{ fontSize:24, fontWeight:800, color:k.color }}>{k.value}</div>
            {k.sub&&<div style={{ fontSize:11, color:C.textL, marginTop:2 }}>{k.sub}</div>}
          </div>
        ))}
      </div>
      <div style={{ ...card(), padding:18, marginBottom:16 }}>
        <div style={{ fontSize:13, fontWeight:700, color:C.textD, marginBottom:14 }}>WBS Budget — Approved vs Consumed</div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={WBS.map(w=>({ name:w.code.replace("-00","-"), budget:+(w.budget/100000).toFixed(0), consumed:+(w.consumed/100000).toFixed(0) }))}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9"/>
            <XAxis dataKey="name" tick={{ fontSize:10, fill:C.textL }}/>
            <YAxis tick={{ fontSize:10, fill:C.textL }} tickFormatter={v=>`₹${v}L`}/>
            <Tooltip formatter={v=>[`₹${v}L`]} contentStyle={{ borderRadius:8, fontSize:11, border:"none", boxShadow:"0 4px 12px rgba(0,0,0,0.1)" }}/>
            <Legend wrapperStyle={{ fontSize:11 }}/>
            <Bar dataKey="budget"   name="Approved" fill="#CBD5E1" radius={[4,4,0,0]}/>
            <Bar dataKey="consumed" name="Consumed" fill={C.navy}  radius={[4,4,0,0]}/>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div style={{ ...card(), overflow:"hidden" }}>
        <div style={{ padding:"13px 16px", borderBottom:`1px solid ${C.border}` }}>
          <div style={{ fontSize:13, fontWeight:700, color:C.textD }}>WBS Budget Register</div>
        </div>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse" }}>
            <thead><tr>{["WBS Code","Name","Approved Budget","Consumed","Available","% Used","Status"].map(h=><th key={h} style={TH_S}>{h}</th>)}</tr></thead>
            <tbody>
              {WBS.map((w,i)=>{
                const p=pct(w.consumed,w.budget), av=w.budget-w.consumed;
                const [sL,sB,sC]=p>=100?["Exhausted",C.redB,C.red]:p>=90?["Critical",C.redB,C.red]:p>=70?["Warning",C.amberB,C.amber]:["Healthy",C.greenB,C.green];
                return (
                  <tr key={w.code}>
                    <td style={{ ...TD_FN(i), fontWeight:700, color:C.navy, fontFamily:"monospace", fontSize:11 }}>{w.code}</td>
                    <td style={{ ...TD_FN(i), color:C.textM }}>{w.name}</td>
                    <td style={{ ...TD_FN(i), fontWeight:600, color:C.textD }}>{fmt(w.budget)}</td>
                    <td style={{ ...TD_FN(i), fontWeight:600, color:C.textD }}>{fmt(w.consumed)}</td>
                    <td style={{ ...TD_FN(i), fontWeight:700, color:av>0?C.green:C.red }}>{fmt(av)}</td>
                    <td style={{ ...TD_FN(i), minWidth:110 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                        <div style={{ flex:1, height:5, background:"#F1F5F9", borderRadius:3, overflow:"hidden" }}><div style={{ width:`${Math.min(p,100)}%`, height:"100%", background:sC, borderRadius:3 }}/></div>
                        <span style={{ fontSize:11, fontWeight:600, color:sC, minWidth:28 }}>{p}%</span>
                      </div>
                    </td>
                    <td style={TD_FN(i)}><span style={{ background:sB, color:sC, padding:"3px 10px", borderRadius:12, fontSize:10, fontWeight:700 }}>{sL}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── REPORTS ───────────────────────────────────────────────────
function Reports() {
  const [tab, setTab] = useState("register");
  const tabs = [{ id:"register",label:"Procurement Register"},{ id:"budget",label:"Budget vs Actual"},{ id:"sla",label:"SLA Compliance"},{ id:"vendor",label:"Vendor Analysis"}];
  return (
    <div style={{ padding:20 }}>
      <div style={{ display:"flex", gap:2, marginBottom:18, background:C.white, borderRadius:9, padding:4, boxShadow:"0 1px 4px rgba(15,34,68,0.08)", width:"fit-content" }}>
        {tabs.map(t=><button key={t.id} onClick={()=>setTab(t.id)} style={{ padding:"7px 16px", borderRadius:7, border:"none", background:tab===t.id?C.navy:"transparent", color:tab===t.id?C.white:C.textM, fontSize:12, fontWeight:tab===t.id?700:400, cursor:"pointer" }}>{t.label}</button>)}
      </div>

      {tab==="register"&&(
        <div style={{ ...card(), overflow:"hidden" }}>
          <div style={{ padding:"13px 16px", borderBottom:`1px solid ${C.border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ fontSize:13, fontWeight:700, color:C.textD }}>Procurement Register — January 2024</div>
            <button style={{ display:"flex", alignItems:"center", gap:5, padding:"6px 12px", border:`1px solid ${C.border}`, borderRadius:6, background:C.white, fontSize:11, fontWeight:600, color:C.textM, cursor:"pointer" }}><Download size={12}/> Export</button>
          </div>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead><tr>{["Request No","Date","Requestor","WBS","Items","Category","Total Value","Priority","Status"].map(h=><th key={h} style={TH_S}>{h}</th>)}</tr></thead>
              <tbody>
                {REQUESTS.map((r,i)=>(
                  <tr key={r.id}>
                    <td style={{ ...TD_FN(i), fontWeight:700, color:C.navy }}>{r.id}</td>
                    <td style={{ ...TD_FN(i), color:C.textM }}>{r.date}</td>
                    <td style={{ ...TD_FN(i), color:C.textM }}>{r.requestor}</td>
                    <td style={{ ...TD_FN(i), color:C.textL, fontFamily:"monospace", fontSize:11 }}>{r.wbs}</td>
                    <td style={{ ...TD_FN(i), color:C.textM, textAlign:"center" }}>{r.items}</td>
                    <td style={{ ...TD_FN(i), color:C.textM }}>{r.category}</td>
                    <td style={{ ...TD_FN(i), fontWeight:700, color:C.textD }}>{fmt(r.amount)}</td>
                    <td style={TD_FN(i)}><Dot p={r.priority}/></td>
                    <td style={TD_FN(i)}><Badge status={r.status}/></td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr style={{ background:"#F0F4F8", borderTop:`2px solid ${C.border}` }}>
                  <td colSpan={6} style={{ padding:"9px 12px", fontSize:12, fontWeight:700, color:C.textM }}>Total ({REQUESTS.length} requests)</td>
                  <td style={{ padding:"9px 12px", fontSize:13, fontWeight:800, color:C.navy }}>{fmt(REQUESTS.reduce((s,r)=>s+r.amount,0))}</td>
                  <td colSpan={2}/>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {tab==="budget"&&(
        <div>
          <div style={{ ...card(), padding:18, marginBottom:14 }}>
            <div style={{ fontSize:13, fontWeight:700, color:C.textD, marginBottom:14 }}>Budget vs Actual — All WBS</div>
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={WBS.map(w=>({ name:w.name.slice(0,14), budget:+(w.budget/100000).toFixed(0), actual:+(w.consumed/100000).toFixed(0), variance:+((w.budget-w.consumed)/100000).toFixed(0) }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9"/>
                <XAxis dataKey="name" tick={{ fontSize:9, fill:C.textL }}/>
                <YAxis tick={{ fontSize:10, fill:C.textL }} tickFormatter={v=>`₹${v}L`}/>
                <Tooltip formatter={v=>[`₹${v}L`]} contentStyle={{ borderRadius:8, fontSize:11, border:"none", boxShadow:"0 4px 12px rgba(0,0,0,0.1)" }}/>
                <Legend wrapperStyle={{ fontSize:11 }}/>
                <Bar dataKey="budget"   name="Budget"   fill="#CBD5E1" radius={[4,4,0,0]}/>
                <Bar dataKey="actual"   name="Actual"   fill={C.navy}  radius={[4,4,0,0]}/>
                <Bar dataKey="variance" name="Variance" fill={C.gold}  radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ ...card(), overflow:"hidden" }}>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead><tr>{["WBS Code","Name","Budget","Actual","Balance","Variance %"].map(h=><th key={h} style={TH_S}>{h}</th>)}</tr></thead>
              <tbody>
                {WBS.map((w,i)=>{
                  const v=w.budget-w.consumed, vp=((v/w.budget)*100).toFixed(1);
                  return (
                    <tr key={w.code}>
                      <td style={{ ...TD_FN(i), fontWeight:700, color:C.navy, fontFamily:"monospace", fontSize:11 }}>{w.code}</td>
                      <td style={{ ...TD_FN(i), color:C.textM }}>{w.name}</td>
                      <td style={{ ...TD_FN(i), fontWeight:600, color:C.textD }}>{fmt(w.budget)}</td>
                      <td style={{ ...TD_FN(i), fontWeight:600, color:C.textD }}>{fmt(w.consumed)}</td>
                      <td style={{ ...TD_FN(i), fontWeight:700, color:v>0?C.green:C.red }}>{fmt(v)}</td>
                      <td style={{ ...TD_FN(i), fontWeight:700, color:+vp<15?C.red:C.green }}>{vp}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab==="sla"&&(
        <div>
          <div style={{ ...card(), padding:18, marginBottom:14 }}>
            <div style={{ fontSize:13, fontWeight:700, color:C.textD, marginBottom:14 }}>SLA Compliance by Stage</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={SLA_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9"/>
                <XAxis dataKey="stage" tick={{ fontSize:9, fill:C.textL }}/>
                <YAxis domain={[0,100]} tick={{ fontSize:10, fill:C.textL }} tickFormatter={v=>`${v}%`}/>
                <Tooltip contentStyle={{ borderRadius:8, fontSize:11, border:"none", boxShadow:"0 4px 12px rgba(0,0,0,0.1)" }}/>
                <Bar dataKey="pct" name="Compliance %" radius={[4,4,0,0]}>
                  {SLA_DATA.map((s,i)=><Cell key={i} fill={s.pct<80?C.red:s.pct<90?"#F59E0B":C.green}/>)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ ...card(), overflow:"hidden" }}>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead><tr>{["Stage","SLA Target","Avg Actual","Compliance %","Status"].map(h=><th key={h} style={TH_S}>{h}</th>)}</tr></thead>
              <tbody>
                {SLA_DATA.map((s,i)=>(
                  <tr key={s.stage}>
                    <td style={{ ...TD_FN(i), fontWeight:600, color:C.textD }}>{s.stage}</td>
                    <td style={{ ...TD_FN(i), color:C.textM }}>{s.sla} day{s.sla>1?"s":""}</td>
                    <td style={{ ...TD_FN(i), fontWeight:600, color:s.actual>s.sla?C.red:C.green }}>{s.actual} days</td>
                    <td style={{ ...TD_FN(i), fontWeight:700, color:s.pct<80?C.red:s.pct<90?C.amber:C.green }}>{s.pct}%</td>
                    <td style={TD_FN(i)}><span style={{ background:s.pct<80?C.redB:s.pct<90?C.amberB:C.greenB, color:s.pct<80?C.red:s.pct<90?C.amber:C.green, padding:"3px 10px", borderRadius:12, fontSize:10, fontWeight:700 }}>{s.pct<80?"⚠ Action needed":s.pct<90?"Moderate":"✓ On track"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab==="vendor"&&(
        <div>
          <div style={{ ...card(), padding:18, marginBottom:14 }}>
            <div style={{ fontSize:13, fontWeight:700, color:C.textD, marginBottom:14 }}>Vendor Spend Analysis</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={VENDORS.map(v=>({ ...v, spend:+(v.spend/100000).toFixed(0) }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9"/>
                <XAxis dataKey="name" tick={{ fontSize:9, fill:C.textL }}/>
                <YAxis tick={{ fontSize:10, fill:C.textL }} tickFormatter={v=>`₹${v}L`}/>
                <Tooltip formatter={(v,n)=>n==="spend"?[`₹${v}L`,"Spend"]:[v,"Orders"]} contentStyle={{ borderRadius:8, fontSize:11, border:"none", boxShadow:"0 4px 12px rgba(0,0,0,0.1)" }}/>
                <Bar dataKey="spend" name="Spend (₹L)" fill={C.navy} radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ ...card(), overflow:"hidden" }}>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead><tr>{["Vendor","Orders","Total Spend","Avg Order Value","Share %"].map(h=><th key={h} style={TH_S}>{h}</th>)}</tr></thead>
              <tbody>
                {VENDORS.map((v,i)=>{
                  const total=VENDORS.reduce((s,vv)=>s+vv.spend,0);
                  return (
                    <tr key={v.name}>
                      <td style={{ ...TD_FN(i), fontWeight:700, color:C.textD }}>{v.name}</td>
                      <td style={{ ...TD_FN(i), color:C.textM, textAlign:"center" }}>{v.orders}</td>
                      <td style={{ ...TD_FN(i), fontWeight:700, color:C.navy }}>{fmt(v.spend)}</td>
                      <td style={{ ...TD_FN(i), color:C.textM }}>{fmt(v.spend/v.orders)}</td>
                      <td style={{ ...TD_FN(i), fontWeight:600, color:C.textM }}>{((v.spend/total)*100).toFixed(1)}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ── AI ASSISTANT ──────────────────────────────────────────────
function AIAssistant() {
  const [query,   setQuery]   = useState("");
  const [loading, setLoading] = useState(false);
  const [result,  setResult]  = useState(null);

  const DEMOS = {
    "Recommend specs for a developer laptop": {
      title:"Developer Laptop — Lodha Standard Build",
      items:[["Model","Dell Latitude 5450"],["Processor","Intel Core Ultra 7 165H"],["RAM","16GB DDR5 (upgradeable to 32GB)"],["Storage","512GB NVMe SSD"],["Display",'14" FHD+ Anti-glare'],["OS","Windows 11 Pro"],["Warranty","3 Years ProSupport"],["Est. Cost","₹1,10,000 per unit"]],
      note:"Based on Lodha IT Policy v3.2. Last procured at ₹98,500 from Dell India (Jan 2024). Alternate: HP EliteBook 840 G11 at ₹1,04,000.",
    },
  };

  const doSearch = () => {
    if (!query) return;
    setLoading(true); setResult(null);
    setTimeout(()=>{
      setResult(DEMOS[query]||{ title:"AI Analysis", text:"Based on procurement history:\n\n• WBS-002 (Software & Licenses) at 92.5% consumption — budget review recommended urgently\n• 2 potential duplicate requests detected: PR-2024-0043 overlaps with PR-2024-0038 (same scope, same WBS)\n• Cost opportunity: consolidate 3 Cisco network orders into a single PO — est. 8% volume discount\n• ZeroFAI alert: 14 devices approaching 3-year lifecycle — initiate replacement procurement before Q2" });
      setLoading(false);
    }, 1200);
  };

  const SUGGESTIONS = ["Recommend specs for a developer laptop","Check for duplicate requests","Which WBS codes are near budget limit?","Forecast next quarter hardware spend"];
  const FEATURES = [
    { icon:"🎯", title:"Spec Recommendation",  desc:"Lodha-standard specs based on IT policy and historical purchases." },
    { icon:"🔍", title:"Duplicate Detection",   desc:"Flags duplicate, excessive, or non-standard procurement requests." },
    { icon:"📈", title:"Budget Forecasting",    desc:"Predicts end-of-year consumption by WBS from historical spend." },
    { icon:"🔮", title:"ZeroFAI Integration",   desc:"Predictive device lifecycle: warranty expiry, EOL, replacements." },
    { icon:"💡", title:"Vendor Optimization",   desc:"Finds consolidation opportunities and alternate vendors for savings." },
    { icon:"⚠️", title:"Risk & Compliance",    desc:"Proactive alerts for budget thresholds, SLA risks, and anomalies." },
  ];

  return (
    <div style={{ padding:20 }}>
      <div style={{ ...card(), padding:18, marginBottom:18 }}>
        <div style={{ fontSize:14, fontWeight:700, color:C.textD, marginBottom:3 }}>AI Procurement Assistant</div>
        <div style={{ fontSize:11, color:C.textL, marginBottom:14 }}>Ask anything about procurement specs, budgets, vendors, or compliance. Powered by Claude AI.</div>
        <div style={{ display:"flex", gap:8 }}>
          <input value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doSearch()} placeholder="e.g. Recommend specs for a developer laptop…" style={{ flex:1, padding:"9px 12px", border:`1px solid ${C.border}`, borderRadius:7, fontSize:12, outline:"none" }}/>
          <button onClick={doSearch} disabled={!query} style={{ padding:"9px 18px", background:C.navy, color:C.white, border:"none", borderRadius:7, fontSize:12, fontWeight:700, cursor:query?"pointer":"not-allowed", opacity:query?1:0.6 }}>Ask AI</button>
        </div>
        <div style={{ display:"flex", gap:6, marginTop:8, flexWrap:"wrap" }}>
          {SUGGESTIONS.map(s=><button key={s} onClick={()=>setQuery(s)} style={{ padding:"4px 11px", border:`1px solid ${C.border}`, borderRadius:20, background:"#F8FAFC", color:C.textM, fontSize:11, cursor:"pointer" }}>{s}</button>)}
        </div>
      </div>

      {loading&&<div style={{ ...card(), padding:28, textAlign:"center", marginBottom:18 }}><div style={{ fontSize:13, color:C.textL }}>🤖 Analyzing procurement data and history…</div></div>}

      {result&&!loading&&(
        <div style={{ ...card(), padding:18, marginBottom:18, borderLeft:`4px solid ${C.gold}` }}>
          <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
            <div style={{ width:34, height:34, borderRadius:8, background:C.navy, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <Bot size={17} color={C.gold}/>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:700, color:C.textD, marginBottom:10 }}>{result.title}</div>
              {result.items ? (
                <div>
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:6, marginBottom:12 }}>
                    {result.items.map(([k,v])=>(
                      <div key={k} style={{ background:"#F8FAFC", borderRadius:6, padding:"7px 10px" }}>
                        <div style={{ fontSize:10, color:C.textL, fontWeight:500 }}>{k}</div>
                        <div style={{ fontSize:12, fontWeight:700, color:C.textD }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ background:C.amberB, borderRadius:7, padding:"9px 12px", fontSize:11, color:"#92400E" }}>💡 {result.note}</div>
                </div>
              ) : (
                <div style={{ fontSize:12, color:C.textM, lineHeight:1.7, whiteSpace:"pre-line" }}>{result.text}</div>
              )}
            </div>
          </div>
        </div>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
        {FEATURES.map(f=>(
          <div key={f.title} style={{ ...card(), padding:18 }}>
            <div style={{ fontSize:22, marginBottom:9 }}>{f.icon}</div>
            <div style={{ fontSize:12, fontWeight:700, color:C.textD, marginBottom:5 }}>{f.title}</div>
            <div style={{ fontSize:11, color:C.textL, lineHeight:1.5 }}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── NOTIFICATION PANEL ────────────────────────────────────────
function NotifPanel({ onClose }) {
  const items = [
    { msg:"PR-2024-0045 SLA breached at SAP PR stage",     time:"2 min ago",  color:C.red   },
    { msg:"WBS-002 budget at 92.5% — review recommended",  time:"15 min ago", color:C.amber },
    { msg:"PR-2024-0047 awaiting your L2 approval",        time:"1 hr ago",   color:C.blue  },
    { msg:"PR-2024-0043 escalated to CIO (72hr breach)",   time:"2 hr ago",   color:C.red   },
    { msg:"SAP PR created for PR-2024-0040",               time:"4 hr ago",   color:C.green },
    { msg:"Monthly CIO Pack generated — December 2023",    time:"1 day ago",  color:C.navy  },
  ];
  return (
    <div style={{ position:"fixed", right:0, top:0, bottom:0, width:295, background:C.white, boxShadow:"-4px 0 16px rgba(0,0,0,0.1)", zIndex:200, display:"flex", flexDirection:"column" }}>
      <div style={{ padding:"13px 18px", borderBottom:`1px solid ${C.border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ fontSize:13, fontWeight:700, color:C.textD }}>Notifications</div>
        <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", fontSize:16, color:C.textL }}>✕</button>
      </div>
      <div style={{ flex:1, overflowY:"auto", padding:10 }}>
        {items.map((n,i)=>(
          <div key={i} style={{ padding:"11px 13px", borderRadius:8, marginBottom:7, background:"#F8FAFC", borderLeft:`3px solid ${n.color}` }}>
            <div style={{ fontSize:12, color:C.textD, marginBottom:3 }}>{n.msg}</div>
            <div style={{ fontSize:10, color:C.textL }}>{n.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────
export default function App() {
  const [view,  setView]  = useState("dashboard");
  const [notif, setNotif] = useState(false);
  return (
    <div style={{ fontFamily:"system-ui, -apple-system, sans-serif", display:"flex", minHeight:"100vh", background:"#EEF2F7" }}>
      <Sidebar view={view} onNav={v=>{setView(v);setNotif(false);}}/>
      <div style={{ marginLeft:218, flex:1, display:"flex", flexDirection:"column", minHeight:"100vh" }}>
        <Header view={view} onNotif={()=>setNotif(!notif)}/>
        <div style={{ flex:1, overflowY:"auto" }}>
          {view==="dashboard"  && <Dashboard  onNav={setView}/>}
          {view==="newRequest" && <NewRequest  onNav={setView}/>}
          {view==="myRequests" && <MyRequests />}
          {view==="approvals"  && <Approvals  />}
          {view==="budget"     && <BudgetTracker/>}
          {view==="reports"    && <Reports    />}
          {view==="ai"         && <AIAssistant/>}
        </div>
      </div>
      {notif && <NotifPanel onClose={()=>setNotif(false)}/>}
    </div>
  );
}
