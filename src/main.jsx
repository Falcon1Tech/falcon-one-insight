import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import {
  Search, Menu, Bell, ChevronDown, ChevronRight, Home, Compass, Building2, Users, Send,
  BarChart3, Layers, PieChart, Settings, BrainCircuit, SlidersHorizontal, Star, Target,
  Handshake, Trophy, Coins, TrendingUp, CalendarDays, Clock3, Mail, Phone, NotebookPen,
  Check, Plus, X, Globe2, Sparkles, FileText, Laptop, Cloud, ShieldCheck, Network, Bot,
  MoreVertical, ArrowLeft, CheckCircle2, History, BriefcaseBusiness, Upload, Download,
  Filter, Trash2, Copy, Edit3, KanbanSquare, FileSpreadsheet, MapPin, UserPlus,
  Megaphone, ClipboardCheck, Activity, ArrowUpRight, RefreshCw
} from "lucide-react";
import eagle from "./assets/falcon-eagle.jpg";
import { loadStore } from "./data";
import "./styles.css";

const NAV = [
  {label:"Command Centre", icon:Home, subs:["Executive Overview","Today's Action Plan","Sales Performance","AI Opportunity Alerts","Recent Activity"]},
  {label:"Discover", icon:Compass, subs:["AI Prospect Discovery","Company Intelligence","Industry Intelligence","Market Discovery","Saved Prospects","Prospect Data Import"]},
  {label:"Relationships", icon:Users, subs:["Prospects & CRM","All Companies","Contacts & Decision-Makers","Referrals","Relationship History","Interaction Timeline"]},
  {label:"Engage", icon:Send, subs:["Outreach Studio","Email Campaigns","Follow-ups","Tasks & Activities","Communication History","Templates Library"]},
  {label:"Convert & Grow", icon:BarChart3, subs:["Sales Pipeline","Opportunities","Quotations Engine","Proposals","Deals & Negotiations","Won & Lost Business"]},
  {label:"Operations", icon:Layers, subs:["Team Workspace","Sales Activities","Work Allocation","Business Targets","Workflow Management"]},
  {label:"Intelligence", icon:PieChart, subs:["Sales Intelligence","Pipeline Analytics","Prospect Analytics","Campaign Analytics","Market Insights","AI Insights & Recommendations","Performance Reports"]},
  {label:"Administration", icon:Settings, subs:["User Management","Roles & Permissions","Company Profile","Service Catalogue","Industry Configuration","Country & Market Settings","Notification Settings","Application Preferences","Audit Logs","Document Centre"]}
];

const money = n => `ZAR ${Number(n || 0).toLocaleString("en-ZA")}`;
const companyName = (store,id) => store.companies.find(c=>c.id===id)?.name || "Unassigned";
const contactName = (store,id) => store.contacts.find(c=>c.id===id)?.name || "Unassigned";
const uid = prefix => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;

function App(){
  const [store,setStore]=useState(loadStore);
  const [active,setActive]=useState("AI Prospect Discovery");
  const [drawer,setDrawer]=useState(false);
  const [collapsed,setCollapsed]=useState(false);
  const [openParents,setOpenParents]=useState(["Discover","Convert & Grow"]);
  const [toast,setToast]=useState("");
  const [profile,setProfile]=useState(false);
  const [selectedCompany,setSelectedCompany]=useState("cmp-1");

  useEffect(()=>localStorage.setItem("falcon-one-store",JSON.stringify(store)),[store]);
  const notify=(text)=>{setToast(text);setTimeout(()=>setToast(""),2400)};
  const updateStore=(fn)=>setStore(prev=>fn(structuredClone(prev)));
  const selected=store.companies.find(c=>c.id===selectedCompany)||store.companies[0];
  const toggleParent=label=>setOpenParents(v=>v.includes(label)?v.filter(x=>x!==label):[...v,label]);
  const navigate=(label)=>{setActive(label);setDrawer(false)};

  const parent=useMemo(()=>NAV.find(n=>n.subs.includes(active))?.label||"Discover",[active]);

  return <div className="app-shell">
    <aside className={`sidebar ${collapsed?"collapsed":""} ${drawer?"drawer-open":""}`}>
      <div className="brand"><img src={eagle}/><div className="brand-name">FALCON <b>ONE</b><span>INSIGHT</span></div><p>Business Development &<br/>Growth Intelligence</p></div>
      <nav>{NAV.map(({label,icon:Icon,subs})=>{
        const isOpen=openParents.includes(label)||parent===label;
        return <div className="nav-group" key={label}>
          <button className={`nav-item ${parent===label?"parent-active":""}`} onClick={()=>toggleParent(label)}>
            <Icon size={20}/><span>{label}</span>{subs&&<ChevronRight className={`nav-chevron ${isOpen?"open":""}`} size={15}/>}
          </button>
          {isOpen&&subs&&<div className="submenu">{subs.map(s=><button key={s} className={`nav-item sub ${active===s?"selected-sub":""}`} onClick={()=>navigate(s)}>
            <span className="sub-dot"/><span>{s}</span>
          </button>)}</div>}
        </div>
      })}</nav>
      <div className="sidebar-foot"><div className="wave"/><strong>Falcon One Technologies</strong><span>IT | Cloud | Cybersecurity | AI</span></div>
    </aside>
    <main className="main-area">
      <header className="topbar">
        <button className="icon-btn mobile-menu" onClick={()=>setDrawer(true)}><Menu/></button>
        <button className="hamburger" onClick={()=>setCollapsed(v=>!v)}><Menu/></button>
        <div className="crumb"><b>{parent}</b><span>/</span>{active}</div>
        <div className="global-search"><Search size={18}/><input placeholder="Search companies, contacts, opportunities..."/></div>
        <button className="icon-btn notification" onClick={()=>notify("No new notifications")}><Bell/><i/></button>
        <button className="profile" onClick={()=>setProfile(v=>!v)}><b>FO</b><span>Falcon One</span><ChevronDown size={15}/></button>
        {profile&&<div className="profile-menu"><b>Falcon One Technologies</b><span>Demonstration workspace</span><button onClick={()=>notify("Workspace settings opened")}>Workspace settings</button><button onClick={()=>notify("Signed in as Demo Administrator")}>Account profile</button></div>}
      </header>
      <div className="content">
        <Workspace active={active} store={store} updateStore={updateStore} notify={notify} selectedCompany={selectedCompany} setSelectedCompany={setSelectedCompany} selected={selected}/>
      </div>
    </main>
    {drawer&&<button className="scrim" onClick={()=>setDrawer(false)} aria-label="Close navigation"/>}
    {toast&&<div className="toast">{toast}</div>}
  </div>
}

function Contacts({store,updateStore,notify}){
 const [modal,setModal]=useState(false);
 const [query,setQuery]=useState("");
 const contacts=store.contacts.filter(c=>`${c.name} ${c.title} ${c.email}`.toLowerCase().includes(query.toLowerCase()));
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{s.contacts.push({id:uid("con"),companyId:f.get("company"),name:f.get("name"),initials:f.get("name").split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase(),title:f.get("title"),email:f.get("email"),phone:f.get("phone"),authority:f.get("authority"),status:"Active"});return s});setModal(false);notify("Contact created");};
 return <><PageHero title="Contacts & Decision-Makers" subtitle="Contact directory, authority and company associations." icon={Users} label="Add Contact" action={<UserPlus size={16}/>} onAction={()=>setModal(true)}/><section className="panel data-panel"><div className="toolbar"><div className="toolbar-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search contacts"/></div></div><Table columns={["Contact","Title","Company","Email","Telephone","Authority"]} rows={contacts.map(c=>[<div className="company-cell"><b>{c.initials}</b><strong>{c.name}</strong></div>,c.title,companyName(store,c.companyId),c.email,c.phone,c.authority])}/></section>{modal&&<Modal title="Create contact" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={add}><label>Company<select name="company">{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Full name<input name="name" required/></label><label>Job title<input name="title" required/></label><label>Email<input name="email" type="email" required/></label><label>Telephone<input name="phone"/></label><label>Authority<select name="authority"><option>Primary</option><option>Technical</option><option>Financial</option><option>Procurement</option></select></label><button className="primary" type="submit">Create contact</button></form></Modal>}</>
}
function Referrals({store,updateStore,notify}){
 const [modal,setModal]=useState(false);
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{s.referrals.push({id:uid("ref"),referring:f.get("referring"),companyId:f.get("company"),contact:f.get("contact"),date:f.get("date"),status:"New"});return s});setModal(false);notify("Referral created");};
 return <><PageHero title="Referrals" subtitle="Track referring organisations and referred business." icon={Handshake} label="Add Referral" action={<Plus size={16}/>} onAction={()=>setModal(true)}/><section className="panel data-panel"><Table columns={["Referring organisation","Referred company","Referral contact","Date","Status"]} rows={store.referrals.map(r=>[r.referring,companyName(store,r.companyId),r.contact,r.date,r.status])}/></section>{modal&&<Modal title="Create referral" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={add}><label>Referring organisation<input name="referring" required/></label><label>Referred company<select name="company">{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Referral contact<input name="contact" required/></label><label>Referral date<input name="date" type="date" defaultValue="2026-12-17"/></label><button className="primary" type="submit">Create referral</button></form></Modal>}</>
}
function RelationshipHistory({store}){
 return <><PageHero title="Relationship History" subtitle="Complete relationship history across companies and contacts." icon={History}/><section className="panel timeline-panel">{store.activities.map((a,i)=><div className="timeline-row" key={a.id}><div className="timeline-dot"/><div><strong>{a.type}</strong><p>{a.detail}</p><span>{companyName(store,a.companyId)} · {a.user}</span></div><time>{a.date}</time></div>)}</section></>
}

function Outreach({store,updateStore,notify}){
 const [companyId,setCompanyId]=useState(store.companies[0].id);
 const [contactId,setContactId]=useState(store.contacts.find(c=>c.companyId===companyId)?.id||"");
 const [subject,setSubject]=useState("Technology Partnership Discussion");
 const [message,setMessage]=useState("Hello {{contact_name}},\n\nFalcon One Technologies would like to discuss how we can support {{company_name}} with managed IT, cloud and cybersecurity services.\n\nBest regards,\n{{sender_name}}");
 const saveDraft=()=>{updateStore(s=>{s.communications.push({id:uid("com"),companyId,contactId,type:"Draft",date:new Date().toISOString().slice(0,10),subject,outcome:"Draft saved",user:"Thando N.",campaign:"Direct outreach"});return s});notify("Outreach draft saved to communication history")};
 const contacts=store.contacts.filter(c=>c.companyId===companyId);
 return <><PageHero title="Outreach Studio" subtitle="Create and personalise company and contact communications." icon={Send}/><section className="outreach-layout"><aside className="panel compose-settings"><h2>Outreach context</h2><label>Company<select value={companyId} onChange={e=>{setCompanyId(e.target.value);setContactId(store.contacts.find(c=>c.companyId===e.target.value)?.id||"")}}>{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Contact<select value={contactId} onChange={e=>setContactId(e.target.value)}>{contacts.map(c=><option value={c.id} key={c.id}>{c.name} · {c.title}</option>)}</select></label><label>Campaign<select><option>Direct Business Client</option><option>Executive Outreach</option><option>Re-engagement</option></select></label><label>Tone<select><option>Professional & Consultative</option><option>Executive & Concise</option><option>Friendly</option></select></label><h3>Reusable variables</h3><div className="tag-row"><em>{"{{company_name}}"}</em><em>{"{{contact_name}}"}</em><em>{"{{sender_name}}"}</em></div></aside><div className="panel outreach-editor"><div className="panel-heading"><Mail/><div><h2>Email composition</h2><p>Email delivery is demonstration-only until a provider is connected.</p></div></div><label className="subject">Subject<input value={subject} onChange={e=>setSubject(e.target.value)}/></label><textarea className="message-editor" value={message} onChange={e=>setMessage(e.target.value)}/><div className="form-actions"><button className="secondary" onClick={()=>notify("Template added to the library")}><Copy size={15}/>Save as template</button><button className="primary" onClick={saveDraft}><Check size={15}/>Save draft</button></div></div></section></>
}
function Campaigns({store,updateStore,notify}){
 const [modal,setModal]=useState(false);
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{s.campaigns.push({id:uid("cam"),name:f.get("name"),audience:f.get("audience"),status:"Draft",sent:0,opened:0,replied:0,scheduled:f.get("scheduled")});return s});setModal(false);notify("Campaign created");};
 return <><PageHero title="Email Campaigns" subtitle="Campaign creation, audience selection and performance reporting." icon={Megaphone} label="Create Campaign" action={<Plus size={16}/>} onAction={()=>setModal(true)}/><section className="card-grid campaign-grid">{store.campaigns.map(c=><div className="campaign-card" key={c.id}><div className="campaign-head"><div><h3>{c.name}</h3><p>{c.audience}</p></div><span className={c.status==="Active"?"status-active":"status-draft"}>{c.status}</span></div><div className="campaign-metrics"><div><b>{c.sent}</b><span>Sent</span></div><div><b>{c.opened}</b><span>Opened</span></div><div><b>{c.replied}</b><span>Replies</span></div></div><div className="campaign-footer"><span>Scheduled {c.scheduled}</span><button onClick={()=>notify("Campaign preview opened")}>Preview</button></div></div>)}</section>{modal&&<Modal title="Create email campaign" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={add}><label>Campaign name<input name="name" required/></label><label>Target audience<select name="audience"><option>Manufacturing leaders</option><option>Healthcare leaders</option><option>All qualified prospects</option></select></label><label>Schedule date<input name="scheduled" type="date" defaultValue="2026-12-24"/></label><button className="primary" type="submit">Create campaign</button></form></Modal>}</>
}

function Followups({store,updateStore,notify}){
 const [modal,setModal]=useState(false);
 const complete=id=>updateStore(s=>{s.followups=s.followups.map(f=>f.id===id?{...f,status:"Completed"}:f);return s});
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{s.followups.push({id:uid("fol"),companyId:f.get("company"),contactId:f.get("contact"),title:f.get("title"),due:f.get("due"),priority:f.get("priority"),assigned:f.get("assigned"),status:"Scheduled"});return s});setModal(false);notify("Follow-up scheduled");};
 return <><PageHero title="Follow-ups" subtitle="Scheduled, overdue and completed follow-up actions." icon={Clock3} label="Create Follow-up" action={<Plus size={16}/>} onAction={()=>setModal(true)}/><KPIs items={[{icon:Clock3,value:store.followups.length,label:"Scheduled",color:"blue"},{icon:Clock3,value:store.followups.filter(f=>f.status==="Overdue").length,label:"Overdue",color:"red"},{icon:Check,value:store.followups.filter(f=>f.status==="Completed").length,label:"Completed",color:"gold"}]}/><section className="panel data-panel"><Table columns={["Follow-up","Company","Contact","Due","Priority","Assigned","Status","Action"]} rows={store.followups.map(f=>[f.title,companyName(store,f.companyId),contactName(store,f.contactId),f.due,f.priority,f.assigned,<span className={`status-pill ${f.status==="Overdue"?"danger":""}`}>{f.status}</span>,<button className="table-action" onClick={()=>complete(f.id)}>Complete</button>])}/></section>{modal&&<Modal title="Create follow-up" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={add}><label>Follow-up<input name="title" required/></label><label>Company<select name="company">{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Contact<select name="contact"><option value="">Unassigned</option>{store.contacts.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Due date<input name="due" type="date" defaultValue="2026-12-24"/></label><label>Priority<select name="priority"><option>High</option><option>Medium</option><option>Low</option></select></label><label>Assigned<select name="assigned"><option>Thando N.</option><option>Mia P.</option><option>Liam H.</option></select></label><button className="primary" type="submit">Schedule follow-up</button></form></Modal>}</>
}

function Tasks({store,updateStore,notify}){
 const [modal,setModal]=useState(false);
 const [view,setView]=useState("List");
 const toggle=id=>updateStore(s=>{s.tasks=s.tasks.map(t=>t.id===id?{...t,done:!t.done}:t);return s});
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{s.tasks.push({id:uid("task"),title:f.get("title"),companyId:f.get("company"),contactId:f.get("contact"),due:f.get("due"),priority:f.get("priority"),assigned:f.get("assigned"),category:f.get("category"),done:false});return s});setModal(false);notify("Task created");};
 return <><PageHero title="Tasks & Activities" subtitle="Create, assign and complete commercial tasks." icon={CalendarDays} label="Add Task" action={<Plus size={16}/>} onAction={()=>setModal(true)}/><div className="view-switch"><button className={view==="List"?"active":""} onClick={()=>setView("List")}>List view</button><button className={view==="Calendar"?"active":""} onClick={()=>setView("Calendar")}>Calendar view</button></div>{view==="List"?<section className="panel data-panel"><Table columns={["Task","Company","Contact","Due","Priority","Assigned","Category","Status"]} rows={store.tasks.map(t=>[t.title,companyName(store,t.companyId),contactName(store,t.contactId),t.due,t.priority,t.assigned,t.category,<button className={`table-action ${t.done?"done":""}`} onClick={()=>toggle(t.id)}>{t.done?"Completed":"Complete"}</button>])}/></section>:<section className="calendar-panel panel"><div className="calendar-header">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d=><b key={d}>{d}</b>)}</div><div className="calendar-grid">{Array.from({length:35},(_,i)=><div key={i}><span>{i<31?i+1:""}</span>{store.tasks.filter(t=>Number(t.due?.slice(-2))===i+1).map(t=><em key={t.id}>{t.title}</em>)}</div>)}</div></section>}{modal&&<Modal title="Create task" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={add}><label>Task name<input name="title" required/></label><label>Company<select name="company"><option value="">Unassigned</option>{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Contact<select name="contact"><option value="">Unassigned</option>{store.contacts.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Due date<input name="due" type="date" defaultValue="2026-12-24"/></label><label>Priority<select name="priority"><option>High</option><option>Medium</option><option>Low</option></select></label><label>Assigned<select name="assigned"><option>Thando N.</option><option>Mia P.</option><option>Liam H.</option></select></label><label>Category<select name="category"><option>Follow-up</option><option>Meeting</option><option>Outreach</option><option>Proposal</option></select></label><button className="primary" type="submit">Create task</button></form></Modal>}</>
}
function CommunicationHistory({store}){
 const [query,setQuery]=useState("");
 const rows=store.communications.filter(c=>`${c.subject} ${c.type} ${companyName(store,c.companyId)}`.toLowerCase().includes(query.toLowerCase()));
 return <><PageHero title="Communication History" subtitle="Searchable communication and outreach register." icon={History}/><section className="panel data-panel"><div className="toolbar"><div className="toolbar-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search communication"/></div></div><Table columns={["Type","Company","Contact","Date","Subject","Assigned","Outcome","Campaign"]} rows={rows.map(c=>[c.type,companyName(store,c.companyId),contactName(store,c.contactId),c.date,c.subject,c.user,c.outcome,c.campaign])}/></section></>
}
function Templates({store,updateStore,notify}){
 const [modal,setModal]=useState(false);
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{s.templates.push({id:uid("tpl"),name:f.get("name"),type:f.get("type"),subject:f.get("subject"),body:f.get("body")});return s});setModal(false);notify("Template saved");};
 return <><PageHero title="Templates Library" subtitle="Reusable introductions, emails and commercial communication templates." icon={FileText} label="Create Template" action={<Plus size={16}/>} onAction={()=>setModal(true)}/><section className="template-grid">{store.templates.map(t=><div className="template-card" key={t.id}><div className="template-icon"><FileText/></div><div><span>{t.type}</span><h3>{t.name}</h3><p>{t.subject}</p></div><div className="template-actions"><button onClick={()=>notify(`${t.name} preview opened`)}>Preview</button><button onClick={()=>notify(`${t.name} duplicated`)}><Copy size={14}/></button><button onClick={()=>updateStore(s=>{s.templates=s.templates.filter(x=>x.id!==t.id);return s})}><Trash2 size={14}/></button></div></div>)}</section>{modal&&<Modal title="Create template" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={add}><label>Template name<input name="name" required/></label><label>Type<select name="type"><option>Email</option><option>Follow-up</option><option>Meeting request</option><option>Proposal introduction</option><option>Quotation</option><option>Custom</option></select></label><label>Subject<input name="subject"/></label><label>Message<textarea name="body" defaultValue="Hello {{contact_name}},"/></label><button className="primary" type="submit">Save template</button></form></Modal>}</>
}

function Pipeline({store,updateStore,notify}){
 const stages=["New Lead","Qualified","Engaged","Discovery","Proposal","Negotiation","Won","Lost"];
 const move=(oppId,stage)=>updateStore(s=>{s.opportunities=s.opportunities.map(o=>o.id===oppId?{...o,stage}:o);return s});
 return <><PageHero title="Sales Pipeline" subtitle="Visual opportunity stages, values and closing dates." icon={KanbanSquare} label="Add Opportunity" action={<Plus size={16}/>} onAction={()=>notify("Use Opportunities workspace to create a new record")}/><section className="pipeline-board">{stages.map(stage=><div className="pipeline-column" key={stage} onDragOver={e=>e.prevent()} onDrop={e=>{move(e.dataTransfer.getData("opp"),stage);notify(`Opportunity moved to ${stage}`)}}><div className="pipeline-head"><b>{stage}</b><span>{store.opportunities.filter(o=>o.stage===stage).length}</span></div>{store.opportunities.filter(o=>o.stage===stage||((stage==="Qualified"&&o.stage==="Qualified"))).map(o=><div className="opportunity-card" key={o.id} draggable onDragStart={e=>e.dataTransfer.setData("opp",o.id)}><strong>{o.name}</strong><p>{companyName(store,o.companyId)}</p><div><b>{money(o.value)}</b><em>{o.probability}%</em></div><small>{o.closeDate} · {o.owner}</small></div>)}</div>)}</section></>
}
function Opportunities({store,updateStore,notify}){
 const [modal,setModal]=useState(false);
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{s.opportunities.push({id:uid("opp"),companyId:f.get("company"),name:f.get("name"),stage:f.get("stage"),value:Number(f.get("value")),probability:Number(f.get("probability")),closeDate:f.get("close"),owner:f.get("owner"),services:f.get("services"),nextAction:f.get("next")});return s});setModal(false);notify("Opportunity created");};
 return <><PageHero title="Opportunities" subtitle="Create and manage qualified commercial opportunities." icon={Target} label="Create Opportunity" action={<Plus size={16}/>} onAction={()=>setModal(true)}/><section className="panel data-panel"><Table columns={["Opportunity","Company","Stage","Value","Probability","Close date","Owner","Next action"]} rows={store.opportunities.map(o=>[o.name,companyName(store,o.companyId),o.stage,money(o.value),`${o.probability}%`,o.closeDate,o.owner,o.nextAction])}/></section>{modal&&<Modal title="Create opportunity" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={add}><label>Opportunity name<input name="name" required/></label><label>Company<select name="company">{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Stage<select name="stage"><option>New Lead</option><option>Qualified</option><option>Engaged</option><option>Discovery</option><option>Proposal</option><option>Negotiation</option></select></label><label>Estimated value<input name="value" type="number" required/></label><label>Probability<input name="probability" type="number" min="0" max="100" defaultValue="50"/></label><label>Expected close<input name="close" type="date" defaultValue="2027-03-31"/></label><label>Owner<select name="owner"><option>Thando N.</option><option>Mia P.</option><option>Liam H.</option></select></label><label>Services required<input name="services"/></label><label>Next action<input name="next"/></label><button className="primary" type="submit">Create opportunity</button></form></Modal>}</>
}

function Quotations({store,updateStore,notify}){
 const [modal,setModal]=useState(false);
 const [tab,setTab]=useState("Quotations");
 const [items,setItems]=useState([{description:"Managed IT Support",quantity:1,unitPrice:85000,discount:0}]);
 const subtotal=items.reduce((s,i)=>s+i.quantity*i.unitPrice*(1-i.discount/100),0);
 const vat=subtotal*(store.settings.vatRate/100);
 const total=subtotal+vat;
 const create=e=>{
  e.preventDefault();const f=new FormData(e.currentTarget);
  updateStore(s=>{s.quotations.push({id:uid("quo"),number:`F1-Q-${new Date().getFullYear()}-${String(s.quotations.length+1).padStart(3,"0")}`,companyId:f.get("company"),contactId:f.get("contact"),status:"Draft",date:new Date().toISOString().slice(0,10),validUntil:f.get("valid"),subtotal,vat,total,vatRate:s.settings.vatRate,terms:f.get("terms"),items});return s});
  setModal(false);notify("Quotation draft created");
 };
 const lifecycle=(id,status)=>updateStore(s=>{s.quotations=s.quotations.map(q=>q.id===id?{...q,status}:q);return s});
 const pdf=q=>{
  const doc=new jsPDF();const c=store.companies.find(x=>x.id===q.companyId);
  doc.setFillColor(7,26,64);doc.rect(0,0,210,32,"F");doc.setTextColor(255,255,255);doc.setFontSize(18);doc.text("FALCON ONE",15,17);doc.setFontSize(10);doc.text("BUSINESS GROWTH & TECHNOLOGY",15,24);
  doc.setTextColor(20,34,56);doc.setFontSize(16);doc.text("QUOTATION",150,48);doc.setFontSize(10);doc.text(q.number,150,55);
  doc.text(`Customer: ${c?.name||""}`,15,48);doc.text(`Date: ${q.date}`,15,55);doc.text(`Valid until: ${q.validUntil}`,15,62);
  let y=82;doc.setFillColor(235,239,246);doc.rect(15,y-6,180,9,"F");doc.text("Description",17,y);doc.text("Qty",105,y);doc.text("Unit price",125,y);doc.text("Total",175,y);y+=10;
  q.items.forEach(i=>{doc.text(i.description,17,y);doc.text(String(i.quantity),105,y);doc.text(money(i.unitPrice),125,y);doc.text(money(i.quantity*i.unitPrice*(1-(i.discount||0)/100)),175,y);y+=8});
  y+=8;doc.text(`Subtotal: ${money(q.subtotal)}`,145,y);y+=7;doc.text(`VAT (${q.vatRate}%): ${money(q.vat)}`,145,y);y+=7;doc.setFontSize(12);doc.text(`TOTAL: ${money(q.total)}`,145,y);
  y+=18;doc.setFontSize(9);doc.text(`Payment terms: ${q.terms||"As agreed"}`,15,y);doc.text("Authorised signature: ____________________",15,y+18);
  doc.save(`${q.number}.pdf`);notify("Professional PDF quotation downloaded");
 };
 const duplicate=q=>updateStore(s=>{s.quotations.push({...q,id:uid("quo"),number:`F1-Q-${new Date().getFullYear()}-${String(s.quotations.length+1).padStart(3,"0")}`,status:"Draft"});return s});
 const statuses=[["Total",store.quotations.length],["Draft",store.quotations.filter(q=>q.status==="Draft").length],["Submitted",store.quotations.filter(q=>q.status==="Submitted").length],["Accepted",store.quotations.filter(q=>q.status==="Accepted").length],["Rejected",store.quotations.filter(q=>q.status==="Rejected").length],["Expired",store.quotations.filter(q=>q.status==="Expired").length],["Value",money(store.quotations.reduce((s,q)=>s+q.total,0))]];
 return <><PageHero title="Quotations Engine" subtitle="Create, price, download and manage commercial quotations." icon={FileText} label="Create Quotation" action={<Plus size={16}/>} onAction={()=>setModal(true)}/><div className="view-switch"><button className={tab==="Quotations"?"active":""} onClick={()=>setTab("Quotations")}>Quotations</button><button className={tab==="Templates"?"active":""} onClick={()=>setTab("Templates")}>Quotation Templates</button></div>{tab==="Quotations"?<>
 <KPIs items={statuses.map((x,i)=>({icon:i===6?Coins:FileText,value:x[1],label:x[0],color:i===3?"gold":i===4?"red":"blue"}))}/>
 <section className="panel data-panel"><Table columns={["Quotation","Customer","Date","Valid until","Status","Value","Actions"]} rows={store.quotations.map(q=>[q.number,companyName(store,q.companyId),q.date,q.validUntil,<span className={`status-pill ${q.status==="Accepted"?"accepted":q.status==="Rejected"?"danger":""}`}>{q.status}</span>,money(q.total),<div className="row-actions"><button title="Preview" onClick={()=>notify(`${q.number} preview opened`)}><FileText size={14}/></button><button title="Download PDF" onClick={()=>pdf(q)}><Download size={14}/></button><button title="Duplicate" onClick={()=>{duplicate(q);notify("Quotation duplicated")}}><Copy size={14}/></button><button title="Submit" onClick={()=>lifecycle(q.id,"Submitted")}><Send size={14}/></button></div>])}/></section></>:<QuotationTemplates store={store} updateStore={updateStore} notify={notify}/>}
 {modal&&<Modal title="Create quotation" onClose={()=>setModal(false)}><form className="quotation-form" onSubmit={create}><div className="form-grid"><label>Company<select name="company">{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Contact<select name="contact">{store.contacts.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Valid until<input name="valid" type="date" defaultValue="2027-01-31"/></label><label>Payment terms<input name="terms" defaultValue="30 days from invoice date"/></label></div><h3>Line items</h3><div className="line-items">{items.map((i,index)=><div className="line-item" key={index}><select value={i.description} onChange={e=>{const p=store.products.find(p=>p.name===e.target.value);setItems(v=>v.map((x,j)=>j===index?{...x,description:p.name,unitPrice:p.unitPrice}:x))}}>{store.products.map(p=><option key={p.id}>{p.name}</option>)}</select><input type="number" min="1" value={i.quantity} onChange={e=>setItems(v=>v.map((x,j)=>j===index?{...x,quantity:Number(e.target.value)}:x))} aria-label="Quantity"/><input type="number" min="0" value={i.unitPrice} onChange={e=>setItems(v=>v.map((x,j)=>j===index?{...x,unitPrice:Number(e.target.value)}:x))} aria-label="Unit price"/><input type="number" min="0" max="100" value={i.discount} onChange={e=>setItems(v=>v.map((x,j)=>j===index?{...x,discount:Number(e.target.value)}:x))} aria-label="Discount"/><button type="button" onClick={()=>setItems(v=>v.filter((_,j)=>j!==index))}><Trash2 size={14}/></button></div>)}</div><button type="button" className="secondary" onClick={()=>setItems(v=>[...v,{description:"Custom line item",quantity:1,unitPrice:0,discount:0}])}><Plus size={14}/>Add line item</button><div className="quotation-totals"><span>Subtotal <b>{money(subtotal)}</b></span><span>VAT ({store.settings.vatRate}%) <b>{money(vat)}</b></span><strong>Final total <b>{money(total)}</b></strong></div><div className="form-actions"><button type="button" className="secondary" onClick={()=>setModal(false)}>Cancel</button><button type="submit" className="primary">Save draft</button></div></form></Modal>}</>
function ProspectImport({store,updateStore,notify}){
 const [step,setStep]=useState(1);
 const [rows,setRows]=useState([]);
 const [fileName,setFileName]=useState("");
 const [errors,setErrors]=useState([]);
 const parseFile=async file=>{
  if(!file)return;
  if(file.size>10*1024*1024){setErrors(["File exceeds the 10 MB limit."]);return;}
  if(!/\.(csv|xlsx)$/i.test(file.name)){setErrors(["Unsupported file type. Upload CSV or XLSX only."]);return;}
  setFileName(file.name);setErrors([]);
  try{
   const data=await file.arrayBuffer();
   let parsed=[];
   if(file.name.toLowerCase().endsWith(".csv")){
    const text=new TextDecoder().decode(data); parsed=XLSX.read(text,{type:"string"}).Sheets && XLSX.utils.sheet_to_json(XLSX.read(text,{type:"string"}).Sheets[XLSX.read(text,{type:"string"}).SheetNames[0]],{defval:""});
   }else{
    const wb=XLSX.read(data,{type:"array"}); parsed=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:""});
   }
   parsed=parsed.map((r,i)=>({company:r.company_name||r.Company||r.name||r.Name||"",contact:r.contact_name||r.Contact||r["Contact Name"]||"",email:r.email||r.Email||"",industry:r.industry||r.Industry||"",country:r.country||r.Country||"",value:Number(r.value||r.Value||0),row:i+2}));
   setRows(parsed);setStep(2);
  }catch(e){setErrors(["The file could not be read. Check that it is a valid CSV or XLSX file."]);}
 };
 const duplicates=rows.filter(r=>store.companies.some(c=>c.name.toLower().trim()===r.company.toLower().trim()));
 const invalid=rows.filter(r=>!r.company||!r.contact||(!r.email&&r.email!==0));
 const importRows=()=>{
  const valid=rows.filter(r=>r.company&&!duplicates.some(d=>d.row===r.row));
  updateStore(s=>{
   valid.forEach(r=>{
    const cid=uid("cmp");const initials=r.company.split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase();
    s.companies.push({id:cid,initials,name:r.company,industry:r.industry||"Unclassified",country:r.country||"Unknown",location:r.country||"Unknown",website:"",size:"Unknown",status:"New",relationship:"Imported Prospect",value:r.value,notes:"Imported prospect record.",challenges:["Needs assessment"],services:["Managed IT"]});
    s.contacts.push({id:uid("con"),companyId:cid,name:r.contact,initials:r.contact.split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase(),title:"Decision-maker",email:r.email,phone:"",authority:"Unknown",status:"Active"});
   });return s;
  });
  setStep(4);notify(`${valid.length} prospects imported; ${invalid.length+duplicates.length} records require review`);
 };
 return <><PageHero title="Prospect Data Import" subtitle="Upload, validate and map CSV or Excel prospect records." icon={Upload}/><div className="import-progress">{["Upload","Map columns","Preview","Complete"].map((s,i)=><div className={step>=i+1?"active":""} key={s}><b>{i+1}</b><span>{s}</span></div>)}</div>
 {step===1&&<section className="import-upload panel"><Upload size={38}/><h2>Upload prospect file</h2><p>CSV or Microsoft Excel XLSX · Maximum 10 MB</p><label className="upload-button">Choose file<input type="file" accept=".csv,.xlsx" onChange={e=>parseFile(e.target.files[0])}/></label>{errors.map(e=><div className="import-error" key={e}>{e}</div>)}</section>}
 {step===2&&<section className="panel import-panel"><div className="panel-heading"><FileSpreadsheet/><div><h2>Column mapping</h2><p>{fileName} · {rows.length} records detected</p></div></div><div className="mapping-grid"><div><b>Company name</b><select defaultValue="company_name"><option>company_name</option></select></div><div><b>Contact name</b><select defaultValue="contact_name"><option>contact_name</option></select></div><div><b>Email</b><select defaultValue="email"><option>email</option></select></div><div><b>Industry</b><select defaultValue="industry"><option>industry</option></select></div></div><button className="primary" onClick={()=>setStep(3)}>Preview records</button></section>}
 {step===3&&<section className="panel import-panel"><div className="import-summary"><b>{rows.length} records</b><b className="warning">{duplicates.length} duplicates</b><b className="danger">{invalid.length} invalid</b></div><Table columns={["Row","Company","Contact","Email","Industry","Validation"]} rows={rows.slice(0,50).map(r=>[r.row,r.company||"Missing",r.contact||"Missing",r.email||"Missing",r.industry||"Unclassified",duplicates.some(d=>d.row===r.row)?"Duplicate":invalid.some(v=>v.row===r.row)?"Invalid":"Ready"])}/><div className="form-actions"><button className="secondary" onClick={()=>setStep(1)}>Back</button><button className="primary" onClick={importRows} disabled={!rows.length}>Confirm import</button></div></section>}
 {step===4&&<section className="import-success panel"><CheckCircle2/><h2>Import complete</h2><p>Valid records were imported into central company and contact records. Duplicate and invalid rows were retained for review and were not silently discarded.</p><button className="primary" onClick={()=>{setStep(1);setRows([]);setFileName("")}}>Import another file</button></section>}</>
}

function CRM({store,updateStore,notify}){
 const [modal,setModal]=useState(false);
 const addProspect=e=>{
  e.preventDefault();const f=new FormData(e.currentTarget);const companyId=f.get("company");
  updateStore(s=>{s.prospects.push({id:uid("pro"),companyId,status:f.get("status"),priority:f.get("priority"),source:f.get("source"),assigned:f.get("assigned"),fit:Number(f.get("fit")),nextAction:"Initial review",nextDate:"2026-12-24"});return s});
  setModal(false);notify("Prospect record created");
 };
 return <><PageHero title="Prospects & CRM" subtitle="Qualification, status and conversion of sales prospects." icon={Users} label="Add Prospect" action={<UserPlus size={16}/>} onAction={()=>setModal(true)}/><KPIs items={[{icon:Users,value:store.prospects.length,label:"Prospects",color:"blue"},{icon:Target,value:store.prospects.filter(p=>p.status==="Qualified").length,label:"Qualified",color:"red"},{icon:Handshake,value:store.prospects.filter(p=>p.status==="Engaged").length,label:"Engaged",color:"gold"}]}/>
 <section className="panel data-panel"><div className="toolbar"><div className="toolbar-search"><Search size={15}/><input placeholder="Search prospects"/></div><button><Filter size={15}/>Filters</button></div><Table columns={["Company","Fit","Status","Priority","Source","Assigned","Next action"]} rows={store.prospects.map(p=>[companyName(store,p.companyId),`${p.fit}%`,<span className="status-pill">{p.status}</span>,p.priority,p.source,p.assigned,p.nextAction])}/></section>
 {modal&&<Modal title="Create prospect" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={addProspect}><label>Company<select name="company">{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Fit score<input name="fit" type="number" min="0" max="100" defaultValue="80"/></label><label>Status<select name="status"><option>New</option><option>Qualified</option><option>Engaged</option></select></label><label>Priority<select name="priority"><option>High</option><option>Medium</option><option>Low</option></select></label><label>Lead source<select name="source"><option>AI Discovery</option><option>Referral</option><option>Campaign</option></select></label><label>Assigned representative<select name="assigned"><option>Thando N.</option><option>Mia P.</option><option>Liam H.</option></select></label><button className="primary" type="submit">Create prospect</button></form></Modal>}</>
}
function Companies({store,updateStore,notify}){
 const [query,setQuery]=useState("");
 const [modal,setModal]=useState(false);
 const rows=store.companies.filter(c=>`${c.name} ${c.industry} ${c.location}`.toLowerCase().includes(query.toLowerCase()));
 const addCompany=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{s.companies.push({id:uid("cmp"),initials:f.get("name").split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase(),name:f.get("name"),industry:f.get("industry"),country:f.get("country"),location:f.get("location"),website:f.get("website"),size:f.get("size"),status:"New",relationship:"Prospect",value:Number(f.get("value")),notes:f.get("notes"),challenges:["Needs assessment"],services:["Managed IT"]});return s});setModal(false);notify("Company created");};
 return <><PageHero title="All Companies" subtitle="Searchable company directory and relationship records." icon={Building2} label="Add Company" action={<Plus size={16}/>} onAction={()=>setModal(true)}/><section className="panel data-panel"><div className="toolbar"><div className="toolbar-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search companies"/></div><button><Filter size={15}/>Filters</button></div><Table columns={["Company","Industry","Location","Contacts","Relationship","Value","Representative"]} rows={rows.map(c=>[<div className="company-cell"><b>{c.initials}</b><strong>{c.name}</strong></div>,c.industry,c.location,store.contacts.filter(x=>x.companyId===c.id).length,c.relationship,money(c.value),store.prospects.find(p=>p.companyId===c.id)?.assigned||"Unassigned"])}/></section>{modal&&<Modal title="Create company" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={addCompany}><label>Company name<input name="name" required/></label><label>Industry<input name="industry" required/></label><label>Country<input name="country" required/></label><label>Location<input name="location" required/></label><label>Website<input name="website"/></label><label>Company size<select name="size"><option>51-100</option><option>101-250</option><option>251-500</option><option>501-1000</option></select></label><label>Opportunity value<input name="value" type="number" defaultValue="0"/></label><label>Notes<textarea name="notes"/></label><button className="primary" type="submit">Create company</button></form></Modal>}</>
}


function PageHero({title,subtitle,icon:Icon=BrainCircuit,action,label="Create",onAction,ai=false}){
 return <section className="module-hero"><div className="hero-mark">/</div><div className="hero-copy"><h1>{title}</h1><p>{subtitle}</p></div>{ai&&<div className="ai-chip"><BrainCircuit size={36}/><span>DEMO</span></div>}{onAction&&<button className="hero-action" onClick={onAction}>{action||<Plus size={16}/>} {label}</button>}</section>
}
function KPIs({items}){return <div className="kpis module-kpis">{items.map((x,i)=><div className="kpi" key={i}><x.icon className={x.color||"blue"} /><div><strong>{x.value}</strong><span>{x.label}</span></div>{x.change&&<small>{x.change}</small>}</div>)}</div>}
function Modal({title,children,onClose}){
 return <div className="modal-backdrop" onClick={onClose}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={onClose}><X/></button><h2>{title}</h2>{children}</div></div>
}
function Table({columns,rows,actions}){
 return <div className="table-wrap"><table><thead><tr>{columns.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table>{!rows.length&&<div className="empty">No records found.</div>}</div>
}

function Workspace({active,store,updateStore,notify,selectedCompany,setSelectedCompany,selected}){
 switch(active){
  case "AI Prospect Discovery": return <Discovery {...{store,updateStore,notify,selectedCompany,setSelectedCompany,selected}} />;
  case "Executive Overview": return <Executive store={store}/>;
  case "Today's Action Plan": return <Today store={store} updateStore={updateStore} notify={notify}/>;
  case "Sales Performance": return <SalesPerformance store={store}/>;
  case "AI Opportunity Alerts": return <OpportunityAlerts store={store} notify={notify}/>;
  case "Recent Activity": return <ActivityView store={store}/>;
  case "Company Intelligence": return <CompanyIntelligence store={store} selected={selected} setSelectedCompany={setSelectedCompany}/>;
  case "Industry Intelligence": return <Industry store={store}/>;
  case "Market Discovery": return <Market store={store}/>;
  case "Saved Prospects": return <Saved store={store} setSelectedCompany={setSelectedCompany} notify={notify}/>;
  case "Prospect Data Import": return <ProspectImport store={store} updateStore={updateStore} notify={notify}/>;
  case "Prospects & CRM": return <CRM store={store} updateStore={updateStore} notify={notify}/>;
  case "All Companies": return <Companies store={store} updateStore={updateStore} notify={notify}/>;
  case "Contacts & Decision-Makers": return <Contacts store={store} updateStore={updateStore} notify={notify}/>;
  case "Referrals": return <Referrals store={store} updateStore={updateStore} notify={notify}/>;
  case "Relationship History": return <RelationshipHistory store={store}/>;
  case "Interaction Timeline": return <ActivityView store={store} timeline />;
  case "Outreach Studio": return <Outreach store={store} updateStore={updateStore} notify={notify}/>;
  case "Email Campaigns": return <Campaigns store={store} updateStore={updateStore} notify={notify}/>;
  case "Follow-ups": return <Followups store={store} updateStore={updateStore} notify={notify}/>;
  case "Tasks & Activities": return <Tasks store={store} updateStore={updateStore} notify={notify}/>;
  case "Communication History": return <CommunicationHistory store={store}/>;
  case "Templates Library": return <Templates store={store} updateStore={updateStore} notify={notify}/>;
  case "Sales Pipeline": return <Pipeline store={store} updateStore={updateStore} notify={notify}/>;
  case "Opportunities": return <Opportunities store={store} updateStore={updateStore} notify={notify}/>;
  case "Quotations Engine": return <Quotations store={store} updateStore={updateStore} notify={notify}/>;
  case "Proposals": return <Proposals store={store} updateStore={updateStore} notify={notify}/>;
  case "Deals & Negotiations": return <Deals store={store} updateStore={updateStore} notify={notify}/>;
  case "Won & Lost Business": return <WonLost store={store}/>;
  case "Team Workspace": return <Team store={store}/>;
  case "Sales Activities": return <SalesActivities store={store}/>;
  case "Work Allocation": return <WorkAllocation store={store} updateStore={updateStore} notify={notify}/>;
  case "Business Targets": return <Targets store={store}/>;
  case "Workflow Management": return <Workflows notify={notify}/>;
  case "Performance Reports": return <Reports store={store} notify={notify}/>;
  case "Document Centre": return <Documents store={store} updateStore={updateStore} notify={notify}/>;
  default: return <AnalyticsWorkspace title={active} store={store} notify={notify}/>;
 }
}

function Discovery({store,updateStore,notify,selectedCompany,setSelectedCompany,selected}){
 const [query,setQuery]=useState("");
 const [industry,setIndustry]=useState("All");
 const [status,setStatus]=useState("All");
 const prospects=store.prospects.filter(p=>{
  const c=store.companies.find(x=>x.id===p.companyId);
  return (!query||`${c.name} ${c.industry} ${c.location}`.toLowerCase().includes(query.toLowerCase()))&&(industry==="All"||c.industry===industry)&&(status==="All"||p.status===status);
 });
 const company=selected||store.companies[0];
 const cprospects=store.contacts.filter(c=>c.companyId===company.id);
 return <>
  <PageHero title="AI Prospect Discovery" subtitle="Find, research and qualify high-potential businesses aligned to Falcon One’s services." ai/>
  <KPIs items={[
   {icon:Users,value:store.companies.length*483,label:"Total Prospects",change:"+6.8%",color:"blue"},
   {icon:Target,value:store.prospects.filter(p=>p.status==="Qualified").length*108,label:"Qualified",change:"+12%",color:"red"},
   {icon:Handshake,value:156,label:"Active Engagements",change:"+19%",color:"blue"},
   {icon:TrendingUp,value:"ZAR 14.7M",label:"Pipeline Value",change:"+18%",color:"red"}
  ]}/>
  <section className="workspace discovery-layout">
   <div className="panel discovery">
    <div className="panel-heading"><BrainCircuit className="red-icon"/><div><h2>Discovery Results</h2><p>Demonstration AI scoring; provider not connected.</p></div></div>
    <div className="prospect-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Company, industry or location..."/><button onClick={()=>notify("Advanced filters are available below")}><SlidersHorizontal size={17}/></button></div>
    <div className="filters">
     <select value={industry} onChange={e=>setIndustry(e.target.value)}><option>All</option>{[...new Set(store.companies.map(c=>c.industry))].map(x=><option key={x}>{x}</option>)}</select>
     <select value={status} onChange={e=>setStatus(e.target.value)}><option>All</option><option>Qualified</option><option>New</option><option>Engaged</option></select>
     <select><option>Company size</option><option>51-100</option><option>251-500</option></select>
     <select><option>Country</option><option>South Africa</option><option>Zimbabwe</option></select>
    </div>
    <div className="segmented">{["All","High Priority","New"].map(f=><button key={f} className={(f==="All"?"active":"")} onClick={()=>{setStatus(f==="All"?"All":f==="New"?"New":"Qualified")}}>{f}</button>)}</div>
    <div className="prospect-list">{prospects.map(p=>{
     const c=store.companies.find(x=>x.id===p.companyId);
     return <button key={p.id} className={`prospect ${company.id===c.id?"chosen":""}`} onClick={()=>setSelectedCompany(c.id)}>
      <div className="avatar">{c.initials}</div><div className="prospect-info"><strong>{c.name}</strong><span>{c.industry} · {c.location}</span><div className="tags">{c.services.slice(0,3).map(t=><em key={t}>{t}</em>)}</div></div><b className="score">{p.fit}</b><Star size={16} onClick={e=>{e.stopPropagation();notify("Prospect saved to favourites")}}/>
     </button>
    })}</div>
   </div>
   <div className="panel company">
    <div className="company-head"><div className="avatar large">{company.initials}</div><div className="company-title"><h2>{company.name}</h2><p>{company.industry} | {company.location}</p><div className="status-tags"><em>{company.relationship}</em><em>{company.status}</em></div></div><div className="fit-score"><strong>{store.prospects.find(p=>p.companyId===company.id)?.fit||84}</strong><span>Fit Score</span></div></div>
    <div className="tabs"><button className="active">Overview</button><button>Contacts ({cprospects.length})</button><button>IT Environment</button><button>Opportunity</button><button>Notes</button></div>
    <div className="summary-grid"><div className="summary-card"><h3>Company Summary</h3><p>{company.notes}</p></div><div className="summary-card value-card"><h3>Opportunity Value</h3><strong><TrendingUp size={17}/>{money(company.value)}</strong></div><div className="summary-card probability"><h3>Probability</h3><div className="donut" style={{"--pct":"68%"}}><b>68%</b></div></div></div>
    <div className="needs-grid"><div><h3>Key Needs</h3>{company.challenges.map(n=><p className="need" key={n}><Check size={15}/>{n}</p>)}</div><div><h3>Recommended Services</h3>{company.services.map(n=><div className="service" key={n}><Sparkles size={14}/>{n}</div>)}</div></div>
    <div className="decision-makers"><div className="section-title"><h3>Decision-Makers</h3></div>{cprospects.map(p=><div className="person" key={p.id}><div className="avatar small">{p.initials}</div><div className="person-name"><b>{p.name}</b><span>{p.title}</span></div><button onClick={()=>notify(`Email prepared for ${p.name}`)}><Mail size={15}/></button><em>{p.authority}</em></div>)}</div>
import React, { useMemo, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, Menu, Bell, ChevronDown, ChevronRight, Home, Compass, Building2, Users, Send, BarChart3, Layers, PieChart, Settings, BrainCircuit, SlidersHorizontal, Star, Target, Handshake, Trophy, Coins, TrendingUp, CalendarDays, Clock3, Mail, Phone, NotebookPen, Check, Plus, X, Filter, Globe2, Sparkles, FileText, Laptop, Cloud, ShieldCheck, Network, Bot, MoreVertical, ArrowLeft, CheckCircle2, Circle, MessageSquare, History, BriefcaseBusiness } from 'lucide-react';
import eagle from './assets/falcon-eagle.jpg';
import './styles.css';

const seedProspects = [
 {id:1, initials:'DM', name:'Delta Manufacturing (Pty) Ltd', sector:'Manufacturing', place:'Johannesburg, SA', score:96, tags:['Managed IT','M365','Cybersecurity'], priority:true, status:'Qualified', summary:'Mid-sized manufacturing company with multiple sites. Opportunity for managed IT, cybersecurity and Microsoft 365 optimisation.', value:'ZAR 1.2M', probability:75, people:[['TM','Tendai Mokoena','Chief Operations Officer (COO)','Primary Contact'],['SM','Sarah Mnangagwa','IT Manager','Technical'],['PK','Peter Kwaramba','Head of Finance','Budget / Approval'],['RN','Rudo Ndlovu','Procurement Manager','Procurement']], needs:['Modernise IT infrastructure and improve reliability','Microsoft 365 optimisation (Exchange, SharePoint, Teams)','Strengthen cybersecurity and endpoint protection','Explore process automation for operations']},
 {id:2, initials:'NH', name:'Nyati Holdings', sector:'Conglomerate', place:'Harare, ZW', score:92, tags:['Infrastructure','M365'], priority:true, status:'New', summary:'Diversified Zimbabwean group with opportunities across infrastructure, cloud services and Microsoft 365.', value:'ZAR 860K', probability:68, people:[['TN','Tariro Ncube','Group Operations Director','Primary Contact'],['PM','Peter Moyo','IT Lead','Technical']] ,needs:['Infrastructure refresh across business units','Cloud collaboration and identity management','Centralised support and security']},
 {id:3, initials:'CH', name:'Capital Health Group', sector:'Healthcare', place:'Pretoria, SA', score:89, tags:['Cybersecurity','Managed IT'], priority:true, status:'New', summary:'Growing healthcare provider seeking secure, reliable technology services across its practices.', value:'ZAR 740K', probability:62, people:[['LM','Lerato Maseko','Chief Information Officer','Primary Contact'],['JM','James Molefe','Finance Director','Budget / Approval']], needs:['Endpoint security and compliance','Reliable managed IT support','Secure cloud collaboration']},
 {id:4, initials:'FD', name:'Foodserv Distribution', sector:'Wholesale & Distribution', place:'Durban, SA', score:86, tags:['Managed IT','Automation'], priority:false, status:'Engaged', summary:'Regional distribution business with operational automation and managed support potential.', value:'ZAR 520K', probability:55, people:[['SN','Sizwe Nkosi','Operations Manager','Primary Contact']], needs:['Improve branch connectivity','Automate repetitive workflows','Strengthen endpoint management']},
 {id:5, initials:'GT', name:'GlobalTech MSP', sector:'IT Services', place:'London, UK', score:84, tags:['MSP Partner'], priority:false, status:'New', summary:'Potential channel partner for managed services and cross-border technology delivery.', value:'ZAR 430K', probability:48, people:[['AW','Alex Wright','Managing Director','Primary Contact']], needs:['Explore MSP partnership','Service delivery alignment','Joint go-to-market opportunities']}
];
const initialTasks=[{id:1,text:'Follow up with Tendai Mokoena (COO)',date:'Due Today',done:false},{id:2,text:'Schedule discovery meeting (IT & Operations)',date:'18 Dec 2026',done:false},{id:3,text:'Send solution overview and service proposal',date:'20 Dec 2026',done:false},{id:4,text:'Confirm decision timeline and next steps',date:'23 Dec 2026',done:false}];
const nav=[
 ['Command Centre',Home,['Executive Overview',"Today's Action Plan",'Sales Performance','AI Opportunity Alerts','Recent Activity']],
 ['Discover',Compass,['AI Prospect Discovery','Company Intelligence','Industry Intelligence','Market Discovery','Saved Prospects']],
 ['Relationships',Users,['Prospects & CRM','All Companies','Contacts & Decision-Makers','Referrals','Relationship History','Interaction Timeline']],
 ['Engage',Send,['Outreach Studio','Email Campaigns','Follow-ups','Tasks & Activities','Communication History','Templates Library']],
 ['Convert & Grow',BarChart3,['Sales Pipeline','Opportunities','Quotations Engine','Proposals','Deals & Negotiations','Won & Lost Business']],
 ['Operations',Layers,['Team Workspace','Sales Activities','Work Allocation','Business Targets','Workflow Management']],
 ['Intelligence',PieChart,['Sales Intelligence','Pipeline Analytics','Prospect Analytics','Campaign Analytics','Market Insights','AI Insights & Recommendations','Performance Reports']],
 ['Administration',Settings,['User Management','Roles & Permissions','Company Profile','Service Catalogue','Industry Configuration','Country & Market Settings','Notification Settings','Application Preferences','Audit Logs']]
];
const STORE='falcon-insight-demo-v2';
const slug=s=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
const pathFor=(g,i)=>'/'+slug(g)+'/'+slug(i);
const readDemo=()=>{try{return JSON.parse(localStorage.getItem(STORE)||'null')}catch{return null}};
function App(){
 const persisted=readDemo();
 const [prospects,setProspects]=useState(persisted?.prospects||seedProspects),[selected,setSelected]=useState(persisted?.selected||1),[query,setQuery]=useState(''),[filter,setFilter]=useState('All'),[activeTab,setActiveTab]=useState('Overview'),[engageTab,setEngageTab]=useState('Outreach'),[tasks,setTasks]=useState(persisted?.tasks||initialTasks),[expanded,setExpanded]=useState('Discover'),[route,setRoute]=useState(location.pathname),[notes,setNotes]=useState(persisted?.notes||{}),[itData,setItData]=useState(persisted?.itData||{}),[outreachLog,setOutreachLog]=useState(persisted?.outreachLog||[]),[menu,setMenu]=useState(false),[drawer,setDrawer]=useState(false),[collapsed,setCollapsed]=useState(false),[modal,setModal]=useState(''),[toast,setToast]=useState(''),[subject,setSubject]=useState('Technology Partnership Discussion – Delta Manufacturing'),[message,setMessage]=useState('Hi Tendai,\n\nFollowing our recent research on Delta Manufacturing, we believe Falcon One Technologies can support your business with a more reliable, secure and efficient technology environment, including managed IT services, Microsoft 365 optimisation and cybersecurity.\n\nWould you be available for a short discussion next week to explore how we can add value to your operations?'),[campaign,setCampaign]=useState('Direct Business Client'),[tone,setTone]=useState('Professional & Consultative'),[saved,setSaved]=useState(false);
 const company=prospects.find(p=>p.id===selected)||prospects[0];
 const primary=company.people[0];
 const page=nav.flatMap(([group,Icon,items])=>items.map(item=>({group,item,path:pathFor(group,item)}))).find(x=>x.path===route)||{group:'Discover',item:'AI Prospect Discovery'};
 useEffect(()=>{localStorage.setItem(STORE,JSON.stringify({prospects,selected,tasks,notes,itData,outreachLog}))},[prospects,selected,tasks,notes,itData,outreachLog]);
 useEffect(()=>{const pop=()=>setRoute(location.pathname);window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop)},[]);
 useEffect(()=>{setSubject('Technology Partnership Discussion – '+company.name);setMessage('Hi '+(primary?.[1]?.split(' ')[0]||'there')+',\\n\\nFollowing our recent research on '+company.name+', we believe Falcon One Technologies can support your business with '+company.tags.join(', ')+'.\\n\\nWould you be available for a short discussion to explore how we can add value to your operations?')},[selected]);
 const go=path=>{history.pushState({},'',path);setRoute(path);setDrawer(false);window.scrollTo(0,0)};
 const filtered=useMemo(()=>prospects.filter(p=>(p.name+' '+p.sector+' '+p.place+' '+p.tags.join(' ')).toLowerCase().includes(query.toLowerCase())&&(filter==='All'||(filter==='High Priority'&&p.priority)||(filter==='New'&&p.status==='New'))),[prospects,query,filter]);
 const notify=(s)=>{setToast(s);setTimeout(()=>setToast(''),2300)};
 const addTask=()=>{const text=window.prompt('Enter the follow-up task');if(text?.trim()){setTasks([...tasks,{id:Date.now(),text:text.trim(),date:'Set date',done:false}]);setModal('');notify('Task added to your follow-up list');}};
 const toggleTask=id=>setTasks(tasks.map(t=>t.id===id?{...t,done:!t.done}:t));
 const changeNav=name=>{setExpanded(expanded===name?'':name);setDrawer(false)};
 return <div className="app-shell">
  <aside className={`sidebar ${collapsed?'collapsed':''} ${drawer?'drawer-open':''}`}>
   <div className="brand"><img src={eagle}/><div className="brand-name">FALCON <b>ONE</b><span>INSIGHT</span></div><p>Business Development &<br/>Growth Intelligence</p></div>
   <nav>{nav.map(([name,Icon,items])=><React.Fragment key={name}><button className={`nav-item ${page.group===name?'selected':''}`} onClick={()=>changeNav(name)}><Icon size={21}/><span>{name}</span><ChevronRight className="nav-chevron" size={16}/></button>{expanded===name&&<div className="nav-submenu">{items.map(item=><button key={item} className={`nav-item sub ${page.item===item?'selected-sub':''}`} onClick={()=>go(pathFor(name,item))}><span>{item}</span></button>)}</div>}</React.Fragment>)}</nav>
   <div className="sidebar-foot"><div className="wave"/><strong>Falcon One Technologies</strong><span>IT | Cloud | Cybersecurity | AI</span></div>
  </aside>
  <main className="main-area">
   <header className="topbar"><button className="icon-btn mobile-menu" onClick={()=>setDrawer(!drawer)}><Menu/></button><button className="hamburger" onClick={()=>setCollapsed(!collapsed)}><Menu/></button><div className="crumb"><b>{page.group}</b><span>/</span> {page.item}</div><div className="global-search"><Search size={19}/><input placeholder="Search companies, contacts, opportunities..." onChange={e=>setQuery(e.target.value)}/></div><button className="icon-btn notification" onClick={()=>notify('You are all caught up')}><Bell/><i/></button><button className="profile" onClick={()=>setMenu(!menu)}><b>FO</b><span>Falcon One</span><ChevronDown size={15}/></button>{menu&&<div className="profile-menu"><b>Falcon One Technologies</b><span>Demo workspace</span><button onClick={()=>notify('Workspace settings are demo-only')}>Workspace settings</button><button onClick={()=>notify('Signed in as Demo Administrator')}>Account profile</button></div>}</header>
   <div className="content">
    {route!== '/' && route!=='/discover/ai-prospect-discovery'?<section className="module-page"><div className="module-hero"><div><span>{page.group}</span><h1>{page.item}</h1><p>Manage {page.item.toLowerCase()} in the demonstration workspace.</p></div><b className="demo-pill">DEMONSTRATION DATA</b></div><div className="module-toolbar"><div className="module-search"><Search size={17}/><input placeholder="Search records..." value={query} onChange={e=>setQuery(e.target.value)}/></div><button className="send-button" onClick={()=>{if(page.item.toLowerCase().includes('task')||page.item.toLowerCase().includes('follow'))addTask();else notify('Use the discovery workspace to select a company record')}}><Plus size={15}/> New Record</button></div>{page.item.toLowerCase().includes('task')||page.item.toLowerCase().includes('follow')?<div className="module-table">{tasks.map(t=><label className="task-line" key={t.id}><input type="checkbox" checked={t.done} onChange={()=>toggleTask(t.id)}/><span className={t.done?'done':''}>{t.text}</span><small>{t.date}</small></label>)}</div>:page.item.toLowerCase().includes('pipeline')||page.item.toLowerCase().includes('opportunit')?<div className="kanban">{['New','Qualified','Engaged','Proposal','Won','Lost'].map(st=><div className="kanban-col" key={st}><h3>{st}</h3>{prospects.filter(p=>p.status===st).map(p=><div className="kanban-card" key={p.id}><b>{p.name}</b><span>{p.value}</span></div>)}</div>)}</div>:<div className="module-table">{prospects.filter(p=>(p.name+' '+p.sector+' '+p.place).toLowerCase().includes(query.toLowerCase())).map(p=><div className="module-record" key={p.id}><div className="avatar">{p.initials}</div><div><b>{p.name}</b><span>{p.sector} · {p.place}</span></div><button className="secondary" onClick={()=>{setSelected(p.id);go('/discover/ai-prospect-discovery')}}>Open Company</button></div>)}</div>}</section>:<>
    <section className="hero"><div className="hero-mark">/</div><div className="hero-copy"><h1>AI Prospect Discovery</h1><p>Find, research and qualify high-potential businesses aligned to Falcon One’s services.</p></div><div className="ai-chip"><BrainCircuit size={42}/><span>AI</span></div><div className="regions">{[['🇿🇼','Zimbabwe'],['🇿🇦','South Africa'],['🌐','SADC'],['🌍','International']].map(([flag,label])=><button key={label} onClick={()=>notify(`${label} market selected`)}><span>{flag}</span>{label}</button>)}</div></section>
    <section className="kpis">{[[Users,'2,418','Total Prospects','+6.8%','blue'],[Target,'325','Qualified Opportunities','+12%','red'],[Handshake,'156','Active Engagements','+19%','blue'],[Trophy,'47','Proposals in Progress','+34%','gold'],[Coins,'38','Won / Closed','+27%','gold'],[TrendingUp,'ZAR 14.7M','Pipeline Value','+18%','red']].map(([Icon,val,label,change,color])=><button className="kpi" key={label} onClick={()=>go(pathFor('Convert & Grow','Sales Pipeline'))}><Icon className={color}/><div><strong>{val}</strong><span>{label}</span></div><small>{change}</small></button>)}</section>
    <section className="workspace">
     <div className="panel discovery"><div className="panel-heading"><BrainCircuit className="red-icon"/><div><h2>AI Prospect Discovery</h2><p>Discover and prioritise businesses based on your ideal client profile.</p></div></div>
      <div className="prospect-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search company, industry or keyword..."/><button onClick={()=>notify('Advanced prospect filters opened')}><SlidersHorizontal size={18}/></button></div>
      <div className="filters"><select aria-label="Industry" onChange={()=>notify('Industry filter applied')}><option>Industry</option><option>Manufacturing</option><option>Healthcare</option><option>IT Services</option></select><select aria-label="Size" onChange={()=>notify('Company size filter applied')}><option>Size</option><option>SME</option><option>Mid-market</option><option>Enterprise</option></select><select aria-label="Service Need" onChange={()=>notify('Service need filter applied')}><option>Service Need</option><option>Managed IT</option><option>Cybersecurity</option><option>Microsoft 365</option></select><select aria-label="Location" onChange={()=>notify('Location filter applied')}><option>Location</option><option>South Africa</option><option>Zimbabwe</option><option>International</option></select></div>
      <div className="segmented">{['All','High Priority','New'].map((f,i)=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f} ({i===0?'2,418':i===1?'132':'237'})</button>)}</div>
      <div className="prospect-list">{filtered.map(p=><button key={p.id} className={`prospect ${selected===p.id?'chosen':''}`} onClick={()=>{setSelected(p.id);setActiveTab('Overview')}}><div className="avatar">{p.initials}</div><div className="prospect-info"><strong>{p.name}</strong><span>{p.sector} · {p.place}</span><div className="tags">{p.tags.map(t=><em key={t}>{t}</em>)}</div></div><b className="score">{p.score}</b><Star size={17} className="star" onClick={e=>{e.stopPropagation();notify('Prospect added to saved list')}}/></button>)}{filtered.length===0&&<div className="empty">No demo prospects match this search.</div>}</div>
      <div className="list-footer">Showing 1 – {filtered.length} of 2,418 <span><button onClick={()=>notify('Previous page')}>‹</button><button onClick={()=>notify('Next page')}>›</button></span></div>
     </div>
     <div className="panel company"><div className="company-head"><div className="avatar large">{company.initials}</div><div className="company-title"><h2>{company.name}</h2><p>{company.sector} &nbsp;|&nbsp; {company.place}</p><div className="status-tags"><em>◆ Direct Client</em><em>● {company.status}</em><em className="priority">♥ {company.priority?'High Priority':'Standard'}</em></div></div><div className="fit-score"><strong>{company.score}</strong><span>Fit Score</span></div><button className="plain-icon" onClick={()=>notify('More company actions')}><MoreVertical/></button></div>
      <div className="tabs">{[['Overview',CalendarDays],['Contacts',Users],['IT Environment',Laptop],['Opportunity',Trophy],['Notes',NotebookPen]].map(([t,I])=><button key={t} className={activeTab===t?'active':''} onClick={()=>setActiveTab(t)}><I size={16}/>{t}{t==='Contacts'?` (${company.people.length})`:''}</button>)}</div>
      {activeTab==='Overview'?<><div className="summary-grid"><div className="summary-card"><h3>Company Summary</h3><p>{company.summary}</p></div><div className="summary-card value-card"><h3>Opportunity Value</h3><strong><TrendingUp size={18}/>{company.value}</strong></div><div className="summary-card probability"><h3>Probability</h3><div className="donut" style={{'--pct':company.probability+'%'}}><b>{company.probability}%</b></div></div></div><div className="needs-grid"><div><h3>Key Needs & Opportunities</h3>{company.needs.map(n=><p className="need" key={n}><Check size={16}/>{n}</p>)}</div><div><h3>Recommended Services</h3>{[[Laptop,'Managed IT Services'],[Cloud,'Microsoft 365 & Cloud'],[ShieldCheck,'Cybersecurity'],[Network,'Infrastructure & Networking'],[Bot,'AI & Business Automation']].map(([I,n])=><div className="service" key={n}><I size={16}/>{n}</div>)}</div></div></>:activeTab==='Contacts'?<div className="tab-content"><h3>Key Decision-Makers ({company.people.length})</h3>{company.people.map((p,i)=><Person p={p} key={i}/>)}</div>:<div className="tab-content placeholder-tab"><h3>{activeTab}</h3><p>{activeTab==='IT Environment'?'Technology environment notes and infrastructure observations for this demo prospect.':activeTab==='Opportunity'?'Opportunity value, probability and commercial next steps are shown here in the prototype.':'Add and review internal account notes for this company.'}</p><button className="secondary" onClick={()=>setModal(activeTab)}>+ Add {activeTab==='Notes'?'Note':activeTab==='Opportunity'?'Opportunity detail':'IT detail'}</button></div>}
      <div className="decision-makers"><div className="section-title"><h3>Key Decision-Makers ({company.people.length})</h3><button onClick={()=>setActiveTab('Contacts')}>View All <ArrowLeft size={14}/></button></div>{company.people.slice(0,4).map((p,i)=><Person p={p} key={i}/>)}</div>
     </div>
     <div className="right-stack"><div className="panel outreach"><div className="panel-heading"><Send className="red-icon"/><div><h2>Engage – Outreach Studio</h2><p>Plan and execute targeted engagement for this prospect.</p></div></div><div className="tabs outreach-tabs">{[['Outreach',Send],['Follow-ups',Clock3],['Tasks',CalendarDays],['History',History]].map(([t,I])=><button key={t} className={engageTab===t?'active':''} onClick={()=>setEngageTab(t)}><I size={15}/>{t}</button>)}</div>
       {engageTab==='Outreach'?<><div className="compose"><h3>Outreach to: {company.name}</h3><div className="field-row"><label>Campaign<select value={campaign} onChange={e=>setCampaign(e.target.value)}><option>Direct Business Client</option><option>Strategic Partnership</option><option>Re-engagement</option></select></label><label>Tone<select value={tone} onChange={e=>setTone(e.target.value)}><option>Professional & Consultative</option><option>Friendly & Conversational</option><option>Executive & Concise</option></select></label></div><label className="subject">Subject<input value={subject} onChange={e=>setSubject(e.target.value)}/></label><textarea value={message} onChange={e=>setMessage(e.target.value)}/></div><div className="outreach-actions"><button className="ai-button" onClick={()=>notify('Demonstration only: AI provider is not connected')}><Sparkles size={15}/> Personalise with AI</button><button className="secondary" onClick={()=>{setSaved(true);setOutreachLog([{companyId:selected,subject,message,status:'Draft saved',date:new Date().toISOString()},...outreachLog]);notify('Outreach draft saved')}}><FileText size={15}/> {saved?'Saved':'Save Template'}</button><button className="send-button" onClick={()=>{setOutreachLog([{companyId:selected,subject,message,status:'Demo prepared — not sent',date:new Date().toISOString()},...outreachLog]);notify('Demo only: message recorded; no email was sent');setEngageTab('History')}}><Send size={15}/> Send Outreach</button></div></>:engageTab==='Follow-ups'?<div className="tab-content"><h3>Follow-up schedule</h3>{tasks.filter(t=>!t.done).map(t=><p className="follow-row" key={t.id}><Clock3 size={16}/>{t.text}<small>{t.date}</small></p>)}</div>:engageTab==='Tasks'?<div className="tab-content"><h3>Task management</h3>{tasks.map(t=><label className="task-line" key={t.id}><input type="checkbox" checked={t.done} onChange={()=>toggleTask(t.id)}/><span className={t.done?'done':''}>{t.text}</span></label>)}</div>:<div className="tab-content"><h3>Engagement history</h3><p className="history-item"><CheckCircle2/> Demo prospect selected for review</p><p className="history-item"><Mail/> Draft outreach prepared</p></div>}
      </div>
      <div className="panel actions"><div className="actions-head"><div><CalendarDays className="red-icon"/><h2>Follow-up & Next Actions</h2></div><button onClick={addTask}><Plus size={15}/> Add Task</button></div><div className="task-list">{tasks.map(t=><label className="task-line" key={t.id}><input type="checkbox" checked={t.done} onChange={()=>toggleTask(t.id)}/><span className={t.done?'done':''}>{t.text}</span><small className={t.date==='Due Today'?'due':''}>{t.date}</small></label>)}</div></div></div>
    </section><footer className="demo-note">DEMO WORKSPACE · Shared sample records are stored in this browser · No live prospect research, AI processing or email delivery is connected.</footer></>}
   </div>
   <div className="right-stack">
    <div className="panel outreach"><div className="panel-heading"><Send className="red-icon"/><div><h2>Outreach Studio</h2><p>Personalised demonstration draft</p></div></div><div className="compose"><h3>Outreach to {company.name}</h3><label className="subject">Subject<input defaultValue={`Technology partnership discussion – ${company.name}`}/></label><textarea defaultValue={`Hi ${cprospects[0]?.name||"there"},\n\nFollowing our research, Falcon One Technologies can support ${company.name} with managed IT, cloud and cybersecurity services.\n\nWould you be available for a brief discovery conversation next week?`}/></div><div className="outreach-actions"><button className="ai-button" onClick={()=>notify("AI personalisation is demonstration-only")}><Sparkles size={14}/>Personalise</button><button className="send-button" onClick={()=>notify("Draft saved; email delivery not connected")}><Send size={14}/>Save Draft</button></div></div>
    <div className="panel actions"><div className="actions-head"><div><CalendarDays/><h2>Follow-up & Next Actions</h2></div><button onClick={()=>notify("Use Tasks & Activities to create an action")}><Plus size={14}/>Add Task</button></div>{store.tasks.slice(0,4).map(t=><label className="task-line" key={t.id}><input type="checkbox" defaultChecked={t.done}/><span>{t.title}</span><small>{t.due}</small></label>)}</div>
   </div>
  </section>
 </>
}

function Executive({store}){
 const pipeline=store.opportunities.reduce((s,o)=>s+o.value,0);
 return <><PageHero title="Executive Overview" subtitle="Executive-level business intelligence and commercial performance." icon={TrendingUp}/>
 <KPIs items={[
  {icon:Users,value:store.companies.length*483,label:"Total Prospects",change:"+6.8%",color:"blue"},
  {icon:Target,value:store.prospects.filter(p=>p.status==="Qualified").length*108,label:"Qualified Opportunities",change:"+12%",color:"red"},
  {icon:Handshake,value:156,label:"Active Engagements",change:"+19%",color:"blue"},
  {icon:FileText,value:47,label:"Proposals in Progress",change:"+34%",color:"gold"},
  {icon:Trophy,value:38,label:"Won / Closed",change:"+27%",color:"gold"},
  {icon:Coins,value:money(pipeline),label:"Pipeline Value",change:"+18%",color:"red"}
 ]}/>
 <section className="dashboard-grid"><div className="panel chart-panel wide"><div className="panel-heading"><TrendingUp className="red-icon"/><div><h2>Revenue Performance</h2><p>Monthly target versus actual revenue</p></div></div><div className="bar-chart">{[42,58,51,72,64,86,78,92,88,96,104,118].map((v,i)=><div className="bar-col" key={i}><span style={{height:`${v/1.2}%`}}/><small>{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}</small></div>)}</div></div>
 <div className="panel"><div className="panel-heading"><Target className="red-icon"/><div><h2>Conversion Funnel</h2><p>Current quarter</p></div></div><div className="funnel"><div><span>2,418 Prospects</span><b>100%</b></div><div><span>325 Qualified</span><b>13%</b></div><div><span>156 Engaged</span><b>48%</b></div><div><span>47 Proposals</span><b>30%</b></div><div><span>38 Won</span><b>81%</b></div></div></div></section>
 <section className="dashboard-grid bottom"><div className="panel"><div className="panel-heading"><History/><div><h2>Recent Business Activity</h2></div></div>{store.activities.map(a=><div className="activity-row" key={a.id}><Activity size={16}/><div><strong>{a.detail}</strong><span>{companyName(store,a.companyId)} · {a.user}</span></div><small>{a.date}</small></div>)}</div>
 <div className="panel"><div className="panel-heading"><CalendarDays/><div><h2>Upcoming Priorities</h2></div></div>{store.followups.map(f=><div className="activity-row" key={f.id}><Clock3 size={16}/><div><strong>{f.title}</strong><span>{companyName(store,f.companyId)}</span></div><small>{f.due}</small></div>)}</div></section>
 </>;
}
function Today({store,updateStore,notify}){
 const toggle=id=>updateStore(s=>{s.tasks=s.tasks.map(t=>t.id===id?{...t,done:!t.done}:t);return s});
 return <><PageHero title="Today's Action Plan" subtitle="Your scheduled work, overdue follow-ups and priority engagements." icon={CalendarDays}/><KPIs items={[{icon:Clock3,value:store.followups.length,label:"Scheduled Today",color:"blue"},{icon:Clock3,value:1,label:"Overdue",color:"red"},{icon:Handshake,value:4,label:"Prospect Engagements",color:"blue"},{icon:Check,value:store.tasks.filter(t=>t.done).length,label:"Completed",color:"gold"}]}/>
 <section className="dashboard-grid"><div className="panel action-list"><div className="panel-heading"><ClipboardCheck className="red-icon"/><div><h2>Daily Priorities</h2></div></div>{store.tasks.map(t=><label className="task-line large" key={t.id}><input type="checkbox" checked={t.done} onChange={()=>toggle(t.id)}/><div><strong>{t.title}</strong><span>{companyName(store,t.companyId)} · {t.assigned}</span></div><em className={t.priority==="High"?"priority":""}>{t.priority}</em></label>)}</div>
 <div className="panel"><div className="panel-heading"><Clock3 className="red-icon"/><div><h2>Overdue & Upcoming</h2></div></div>{store.followups.map(f=><div className="activity-row" key={f.id}><Clock3 size={16}/><div><strong>{f.title}</strong><span>{f.assigned}</span></div><small className={f.status==="Overdue"?"overdue":""}>{f.due}</small></div>)}</div></section></>
}
function SalesPerformance({store}){
 return <><PageHero title="Sales Performance" subtitle="Individual, monthly and quarterly commercial performance." icon={BarChart3}/>
 <KPIs items={store.users.map(u=>({icon:Target,value:money(650000+(u.workload*135000)),label:u.name,color:"blue",change:"+8%"}))}/>
 <section className="dashboard-grid"><div className="panel chart-panel wide"><div className="panel-heading"><TrendingUp/><div><h2>Revenue vs Target</h2></div></div><div className="comparison-bars">{store.users.map(u=><div className="comparison" key={u.id}><b>{u.name}</b><span><i style={{width:`${65+u.workload*3}%`}}/></span><strong>{money(650000+u.workload*135000)}</strong></div>)}</div></div><div className="panel"><div className="panel-heading"><Trophy/><div><h2>Closed Performance</h2></div></div>{store.users.map(u=><div className="metric-line" key={u.id}><span>{u.name}</span><strong>{u.workload-2} deals</strong></div>)}</div></section></>
}
function OpportunityAlerts({store,notify}){
 const alerts=[
  ["High-value opportunity","Delta Manufacturing managed IT transformation","ZAR 1.2M","Proposal","red"],
  ["Stagnant opportunity","Nyati Holdings infrastructure refresh","ZAR 860K","18 days inactive","gold"],
  ["Follow-up recommendation","Capital Health security assessment","ZAR 740K","Due today","blue"],
  ["Expiring opportunity","Network Modernisation","ZAR 520K","Close date 90 days","red"],
  ["Cross-selling opportunity","Delta Manufacturing","ZAR 480K","Cybersecurity expansion","blue"]
 ];
 return <><PageHero title="AI Opportunity Alerts" subtitle="Demonstration recommendations based on available records. No AI provider is connected." ai icon={Bot}/><div className="alert-banner"><Sparkles/><b>Demonstration functionality</b><span>Recommendations are illustrative and may change when an AI provider is connected.</span></div>
 <section className="card-grid alert-grid">{alerts.map((a,i)=><button className="alert-card" key={a[0]} onClick={()=>notify(`${a[0]} opened`)}><div className={`alert-icon ${a[4]}`}><Bot/></div><div><strong>{a[0]}</strong><h3>{a[1]}</h3><p>{a[2]} · {a[3]}</p></div><ArrowUpRight/></button>)}</section></>
}
function ActivityView({store,timeline=false}){
 const rows=timeline?store.activities:[...store.activities,...store.communications.map(c=>({...c,type:c.type,detail:c.subject,date:c.date}))];
 return <><PageHero title={timeline?"Interaction Timeline":"Recent Activity"} subtitle={timeline?"Chronological company and contact interactions.":"Recently created records and business activity."} icon={History}/><section className="panel timeline-panel">{rows.map((r,i)=><div className="timeline-row" key={r.id||i}><div className="timeline-dot"/><div><strong>{r.type||r.detail}</strong><p>{r.detail||r.subject}</p><span>{r.user||r.assigned||"Falcon One"} · {companyName(store,r.companyId)}</span></div><time>{r.date}</time></div>)}</section></>
}

function CompanyIntelligence({store,selected,setSelectedCompany}){
 const [tab,setTab]=useState("Overview");
 const contacts=store.contacts.filter(c=>c.companyId===selected.id);
 return <><PageHero title="Company Intelligence" subtitle="Comprehensive company research, contacts and opportunity context." icon={Building2}/>
 <div className="profile-toolbar"><label><Search size={15}/><select value={selected.id} onChange={e=>setSelectedCompany(e.target.value)}>{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><button onClick={()=>window.print()}><Download size={15}/>Export Profile</button></div>
 <section className="company-profile"><aside className="profile-summary panel"><div className="avatar profile-avatar">{selected.initials}</div><h2>{selected.name}</h2><p>{selected.industry}</p><div className="status-tags"><em>{selected.relationship}</em><em>{selected.status}</em></div><dl><dt>Location</dt><dd>{selected.location}</dd><dt>Website</dt><dd>{selected.website}</dd><dt>Company size</dt><dd>{selected.size}</dd><dt>Opportunity value</dt><dd>{money(selected.value)}</dd></dl></aside>
 <div className="profile-detail panel"><div className="tabs profile-tabs">{["Overview","Contacts","IT Environment","Challenges","Notes"].map(t=><button key={t} className={tab===t?"active":""} onClick={()=>setTab(t)}>{t}</button>)}</div>
 {tab==="Contacts"?<div className="detail-grid">{contacts.map(c=><div className="contact-card" key={c.id}><div className="avatar">{c.initials}</div><div><strong>{c.name}</strong><span>{c.title}</span><p><Mail size={14}/>{c.email}</p><p><Phone size={14}/>{c.phone}</p></div><em>{c.authority}</em></div>)}</div>:tab==="IT Environment"?<div className="detail-copy"><h3>Technology environment</h3><div className="info-cards"><div><Laptop/><b>Microsoft 365</b><p>Collaboration and identity environment under review.</p></div><div><ShieldCheck/><b>Cybersecurity</b><p>{selected.challenges.join(", ")}.</p></div><div><Network/><b>Infrastructure</b><p>Managed infrastructure and connectivity assessment required.</p></div></div></div>:tab==="Challenges"?<div className="detail-copy"><h3>Business challenges</h3>{selected.challenges.map(c=><p className="need" key={c}><Check size={15}/>{c}</p>)}</div>:tab==="Notes"?<div className="detail-copy"><h3>Internal notes</h3>{store.notes.filter(n=>n.companyId===selected.id).map(n=><div className="note-card" key={n.id}><p>{n.text}</p><small>{n.user} · {n.date}</small></div>)}</div>:<div className="detail-copy"><h3>Business overview</h3><p>{selected.notes}</p><div className="info-cards"><div><BriefcaseBusiness/><b>Industry</b><p>{selected.industry}</p></div><div><Globe2/><b>Market</b><p>{selected.country}</p></div><div><Users/><b>Size</b><p>{selected.size} employees</p></div></div><h3>Recommended services</h3><div className="tag-row">{selected.services.map(s=><em key={s}>{s}</em>)}</div></div>}
 </div></section></>
}
function Industry({store}){
 const [selected,setSelected]=useState(store.industries[0]);
 return <><PageHero title="Industry Intelligence" subtitle="Industry profiles, trends and technology opportunity areas." icon={Network}/><section className="industry-layout"><aside className="panel industry-list"><h2>Industry Directory</h2>{store.industries.map(i=><button className={selected.name===i.name?"active":""} key={i.name} onClick={()=>setSelected(i)}><strong>{i.name}</strong><span>{i.prospects} prospects</span></button>)}</aside><div className="panel industry-detail"><div className="industry-head"><div><h2>{selected.name}</h2><p>{selected.prospects} identified prospects</p></div><em>Demonstration profile</em></div><div className="industry-cards"><div><TrendingUp/><h3>Industry trends</h3><p>{selected.trend}</p></div><div><ShieldCheck/><h3>Cybersecurity considerations</h3><p>Regulatory, identity, endpoint and operational resilience requirements.</p></div><div><ClipboardCheck/><h3>Common challenges</h3><p>{selected.challenges}</p></div><div><Sparkles/><h3>Recommended services</h3><p>{selected.services}</p></div></div></div></section></>
}
function Market({store,notify}){
 const countries=["South Africa","Zimbabwe","Botswana","Namibia","Zambia","United Kingdom"];
 const [country,setCountry]=useState("South Africa");
 return <><PageHero title="Market Discovery" subtitle="Regional opportunity discovery and geographic prospect distribution." icon={Globe2}/><div className="market-toolbar"><label>Country<select value={country} onChange={e=>setCountry(e.target.value)}>{countries.map(c=><option key={c}>{c}</option>)}</select></label><button onClick={()=>notify(`${country} market selected`)}><Search size={15}/>Discover market</button></div><KPIs items={[{icon:Building2,value:store.companies.filter(c=>c.country===country).length*84,label:"Target Companies",color:"blue"},{icon:Target,value:"ZAR 38.4M",label:"Market Opportunity",color:"red"},{icon:Users,value:18,label:"Priority Segments",color:"gold"},{icon:MapPin,value:countries.length,label:"Covered Markets",color:"blue"}]}/>
 <section className="dashboard-grid"><div className="panel"><div className="panel-heading"><Globe2/><div><h2>Regional opportunity segments</h2></div></div>{["Manufacturing","Healthcare","Financial Services","Wholesale & Distribution"].map((x,i)=><div className="segment-row" key={x}><span>{x}</span><b>{[94,78,68,61][i]} prospects</b><em>{["ZAR 12.8M","ZAR 9.4M","ZAR 8.1M","ZAR 6.2M"][i]}</em></div>)}</div><div className="panel"><div className="panel-heading"><MapPin/><div><h2>Geographic Distribution</h2></div></div><div className="market-map"><div className="map-region">Johannesburg <b>428</b></div><div className="map-region">Pretoria <b>316</b></div><div className="map-region">Durban <b>254</b></div><div className="map-region">Cape Town <b>221</b></div></div></div></section></>
}

function Saved({store,setSelectedCompany,notify}){
 const [query,setQuery]=useState("");
 const saved=store.prospects.filter(p=>store.saved.includes(p.id)&&(!query||companyName(store,p.companyId).toLowerCase().includes(query.toLowerCase())));
 return <><PageHero title="Saved Prospects" subtitle="Favourites, custom lists and saved searches." icon={Star}/><div className="toolbar"><div className="toolbar-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search saved prospects"/></div><button onClick={()=>notify("Search and list filters applied")}><Filter size={15}/>Filter</button></div><section className="card-grid saved-grid">{saved.map(p=>{const c=store.companies.find(x=>x.id===p.companyId);return <div className="saved-card" key={p.id}><div className="avatar">{c.initials}</div><button className="star-button" onClick={()=>notify("Favourite status updated")}><Star fill="#e6a51b" color="#e6a51b"/></button><h3>{c.name}</h3><p>{c.industry} · {c.location}</p><div className="tag-row">{c.services.slice(0,2).map(s=><em key={s}>{s}</em>)}</div><div className="card-footer"><b>{p.fit} fit</b><button onClick={()=>setSelectedCompany(c.id)}>Open profile</button></div></div>})}</section></>
}

function QuotationTemplates({store,updateStore,notify}){
 const inputRef=React.useRef(null);
 const upload=e=>{
  const file=e.target.files[0];if(!file)return;
  if(!/\.(docx|pdf)$/i.test(file.name)){notify("Upload DOCX or PDF files only");return;}
  if(file.size>10*1024*1024){notify("Template exceeds 10 MB");return;}
  updateStore(s=>{s.documents.push({id:uid("doc"),name:file.name,category:file.name.endsWith(".pdf")?"Quotation PDF reference":"Quotation DOCX template",date:new Date().toISOString().slice(0,10),companyId:"",size:file.size,type:file.type});return s});
  notify(`${file.name} uploaded as a quotation template`);
 };
 return <section className="panel data-panel"><div className="toolbar"><b>Quotation Templates</b><label className="upload-button">Upload template<input ref={inputRef} type="file" accept=".docx,.pdf" onChange={upload}/></label></div><Table columns={["Template","Type","Version","Default","Actions"]} rows={[
  ["Falcon One Standard Quotation","Built-in","v1.0","Default",<div className="row-actions"><button onClick={()=>notify("Template preview opened")}><FileText size={14}/></button><button onClick={()=>notify("Default template selected")}><Check size={14}/></button></div>],
  ...store.documents.filter(d=>d.category?.startsWith("Quotation")).map(d=>[d.name,d.category,d.date,d.id===store.documents.find(x=>x.category?.startsWith("Quotation"))?.id?"Default":"",<div className="row-actions"><button onClick={()=>notify("Reference template opened")}><FileText size={14}/></button></div>])
 ]}/><div className="template-note"><ShieldCheck/><p><b>Template handling:</b> DOCX layouts may be preserved where supported. PDF uploads are reference documents and cannot be edited as Word templates.</p></div></section>
}

function Proposals({store,updateStore,notify}){
 const [modal,setModal]=useState(false);
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{s.proposals.push({id:uid("prop"),name:f.get("name"),companyId:f.get("company"),status:"Draft",value:Number(f.get("value")),date:new Date().toISOString().slice(0,10),services:f.get("services")});return s});setModal(false);notify("Proposal created");};
 const pdf=p=>{const doc=new jsPDF();doc.setFillColor(7,26,64);doc.rect(0,0,210,32,"F");doc.setTextColor(255,255,255);doc.setFontSize(18);doc.text("FALCON ONE",15,18);doc.setTextColor(20,34,56);doc.setFontSize(20);doc.text("Proposal",15,48);doc.setFontSize(11);doc.text(p.name,15,58);doc.text(`Customer: ${companyName(store,p.companyId)}`,15,68);doc.text(`Services: ${p.services}`,15,78);doc.text(`Value: ${money(p.value)}`,15,88);doc.save(`${p.name}.pdf`);notify("Proposal PDF downloaded")};
 return <><PageHero title="Proposals" subtitle="Proposal creation, service selection and document tracking." icon={BriefcaseBusiness} label="Create Proposal" action={<Plus size={16}/>} onAction={()=>setModal(true)}/><section className="panel data-panel"><Table columns={["Proposal","Company","Status","Value","Date","Services","Actions"]} rows={store.proposals.map(p=>[p.name,companyName(store,p.companyId),p.status,money(p.value),p.date,p.services,<div className="row-actions"><button onClick={()=>notify("Proposal preview opened")}><FileText size={14}/></button><button onClick={()=>pdf(p)}><Download size={14}/></button></div>])}/></section>{modal&&<Modal title="Create proposal" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={add}><label>Proposal name<input name="name" required/></label><label>Company<select name="company">{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Services<input name="services" defaultValue="Managed IT, Microsoft 365, Cybersecurity"/></label><label>Proposal value<input name="value" type="number"/></label><button className="primary" type="submit">Create proposal</button></form></Modal>}</>
}
function Deals({store,updateStore,notify}){
 const [modal,setModal]=useState(false);
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{s.deals.push({id:uid("deal"),companyId:f.get("company"),name:f.get("name"),status:"Active negotiation",value:Number(f.get("value")),closeDate:f.get("close"),owner:f.get("owner"),nextStep:f.get("next"),outcome:""});return s});setModal(false);notify("Deal created");};
 return <><PageHero title="Deals & Negotiations" subtitle="Manage active negotiations, deal value and next steps." icon={Handshake} label="Create Deal" action={<Plus size={16}/>} onAction={()=>setModal(true)}/><section className="deal-grid">{store.deals.map(d=><div className="deal-card" key={d.id}><span>{d.status}</span><h3>{d.name}</h3><p>{companyName(store,d.companyId)}</p><div className="deal-metrics"><div><small>Value</small><b>{money(d.value)}</b></div><div><small>Close</small><b>{d.closeDate}</b></div></div><div className="deal-next"><b>Next step</b><p>{d.nextStep}</p></div><footer>{d.owner}<button onClick={()=>notify("Negotiation note workspace opened")}>Add note</button></footer></div>)}</section>{modal&&<Modal title="Create deal" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={add}><label>Deal name<input name="name" required/></label><label>Company<select name="company">{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Deal value<input name="value" type="number"/></label><label>Expected close<input name="close" type="date" defaultValue="2027-03-31"/></label><label>Owner<select name="owner"><option>Thando N.</option><option>Mia P.</option><option>Liam H.</option></select></label><label>Next step<input name="next"/></label><button className="primary" type="submit">Create deal</button></form></Modal>}</>
}
function WonLost({store}){
 return <><PageHero title="Won & Lost Business" subtitle="Closed business reporting and loss analysis." icon={Trophy}/><section className="wonlost-grid"><div className="panel win-panel"><div className="panel-heading"><Trophy/><div><h2>Won business</h2><p>38 deals closed · ZAR 8.2M</p></div></div>{store.deals.slice(0,2).map(d=><div className="activity-row" key={d.id}><CheckCircle2/><div><strong>{d.name}</strong><span>{companyName(store,d.companyId)}</span></div><b>{money(d.value)}</b></div>)}</div><div className="panel loss-panel"><div className="panel-heading"><X/><div><h2>Lost business</h2><p>Loss reasons and corrective insight</p></div></div>{[["Budget timing","12 deals"],["Incumbent retained","9 deals"],["Commercial mismatch","7 deals"],["No decision","5 deals"]].map(x=><div className="metric-line" key={x[0]}><span>{x[0]}</span><strong>{x[1]}</strong></div>)}</div></section></>
}

function Team({store}){
 return <><PageHero title="Team Workspace" subtitle="Team members, responsibilities and workload." icon={Users}/><section className="team-grid">{store.users.map(u=><div className="team-card" key={u.id}><div className="avatar profile-avatar">{u.name.split(" ").map(x=>x[0]).join("")}</div><h3>{u.name}</h3><p>{u.role}</p><span>{u.team}</span><div className="workload"><b>{u.workload} active tasks</b><i><em style={{width:`${u.workload*10}%`}}/></i></div></div>)}</section></>
}
function SalesActivities({store}){
 return <><PageHero title="Sales Activities" subtitle="Calls, meetings and completed outreach activity." icon={Phone}/><KPIs items={[{icon:Phone,value:64,label:"Calls this month",color:"blue"},{icon:Users,value:28,label:"Meetings",color:"gold"},{icon:Send,value:248,label:"Outreach sent",color:"red"},{icon:Check,value:82,label:"Completed",color:"gold"}]}/><section className="panel data-panel"><Table columns={["Activity","Company","Date","Owner","Outcome"]} rows={store.activities.map(a=>[a.type,companyName(store,a.companyId),a.date,a.user,a.detail])}/></section></>
}
function WorkAllocation({store,updateStore,notify}){
 const allocate=(taskId,user)=>updateStore(s=>{s.tasks=s.tasks.map(t=>t.id===taskId?{...t,assigned:user}:t);return s});
 return <><PageHero title="Work Allocation" subtitle="Assign prospects, companies and tasks across the team." icon={ClipboardCheck}/><section className="allocation-grid">{store.users.map(u=><div className="panel allocation-column" key={u.id}><div className="allocation-head"><div className="avatar small">{u.name.split(" ").map(x=>x[0]).join("")}</div><div><h3>{u.name}</h3><p>{u.role}</p></div><b>{store.tasks.filter(t=>t.assigned===u.name).length}</b></div>{store.tasks.filter(t=>t.assigned===u.name).map(t=><div className="allocation-task" key={t.id}><strong>{t.title}</strong><span>{companyName(store,t.companyId)}</span><select value={t.assigned} onChange={e=>allocate(t.id,e.target.value)}>{store.users.map(x=><option key={x.id}>{x.name}</option>)}</select></div>)}</div>)}</section></>
}
function Targets({store}){
 return <><PageHero title="Business Targets" subtitle="Revenue, prospecting, outreach and conversion targets." icon={Target}/><section className="target-grid">{[
 ["Revenue","ZAR 14.7M","ZAR 16M",92],
 ["Prospecting","2,418","2,600",93],
 ["Outreach","248","300",83],
 ["Conversion","38%","45%",84]
 ].map(t=><div className="target-card" key={t[0]}><h3>{t[0]}</h3><div><strong>{t[1]}</strong><span>of {t[2]}</span></div><div className="target-progress"><i style={{width:`${t[3]}%`}}/></div><b>{t[3]}%</b></div>)}</section></>
}
function Workflows({notify}){
 const [modal,setModal]=useState(false);
 const workflows=[["New Prospect Follow-up","Prospect created","Create task + assign owner","Demonstration only"],["Quotation Submitted","Status changed","Notify account team","Demonstration only"],["Inactive Opportunity","No activity 14 days","Create review task","Demonstration only"]];
 return <><PageHero title="Workflow Management" subtitle="Configurable demonstration workflows and execution history." icon={RefreshCw} label="Create Workflow" action={<Plus size={16}/>} onAction={()=>setModal(true)}/><div className="alert-banner"><RefreshCw/><b>Demonstration workflows</b><span>Rules are configurable records only; no production automation is running.</span></div><section className="panel data-panel"><Table columns={["Workflow","Trigger","Configured action","Mode","Status"]} rows={workflows.map(w=>[w[0],w[1],w[2],w[3],<span className="status-pill">Configured</span>])}/></section>{modal&&<Modal title="Create demonstration workflow" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={e=>{e.prevent();setModal(false);notify("Demonstration workflow created")}}><label>Workflow name<input required/></label><label>Trigger<select><option>Prospect created</option><option>Opportunity stage changed</option><option>Quotation status changed</option><option>Task overdue</option></select></label><label>Action<select><option>Create task</option><option>Assign representative</option><option>Send demonstration notification</option></select></label><button className="primary" type="submit">Create workflow</button></form></Modal>}</>
}

function Reports({store,notify}){
 const exportCsv=()=>{const text=["Metric,Value","Pipeline,"+store.opportunities.reduce((s,o)=>s+o.value,0),"Prospects,"+store.prospects.length,"Quotations,"+store.quotations.length].join("\n");const blob=new Blob([text],{type:"text/csv"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="falcon-one-performance-report.csv";a.click();notify("CSV report downloaded")};
 const exportPdf=()=>{const doc=new jsPDF();doc.setFillColor(7,26,64);doc.rect(0,0,210,30,"F");doc.setTextColor(255,255,255);doc.text("FALCON ONE - PERFORMANCE REPORT",15,20);doc.setTextColor(20,34,56);doc.text(`Pipeline: ZAR ${store.opportunities.reduce((s,o)=>s+o.value,0).toLocaleString("en-ZA")}`,15,50);doc.text(`Prospects: ${store.prospects.length}`,15,62);doc.text(`Quotations: ${store.quotations.length}`,15,74);doc.save("falcon-one-performance-report.pdf");notify("PDF report downloaded")};
 return <><PageHero title="Performance Reports" subtitle="Filter and download dated commercial performance reports." icon={FileText}/><div className="report-toolbar"><label>Date from<input type="date" defaultValue="2026-10-01"/></label><label>Date to<input type="date" defaultValue="2026-12-31"/></label><select><option>All sales representatives</option>{store.users.map(u=><option key={u.id}>{u.name}</option>)}</select><button onClick={exportCsv}><FileSpreadsheet size={15}/>Export CSV</button><button className="primary" onClick={exportPdf}><Download size={15}/>Export PDF</button></div><section className="dashboard-grid"><div className="panel chart-panel wide"><div className="panel-heading"><BarChart3/><div><h2>Commercial performance</h2></div></div><div className="bar-chart">{[62,68,74,71,79,84,88,92,96,108,114,122].map((v,i)=><div className="bar-col" key={i}><span style={{height:`${v/1.3}%`}}/><small>{i+1}</small></div>)}</div></div><div className="panel"><div className="panel-heading"><Target/><div><h2>Report summary</h2></div></div><div className="metric-line"><span>Prospects</span><strong>{store.prospects.length}</strong></div><div className="metric-line"><span>Opportunities</span><strong>{store.opportunities.length}</strong></div><div className="metric-line"><span>Quotations</span><strong>{store.quotations.length}</strong></div></div></section></>
}
function Documents({store,updateStore,notify}){
 const upload=e=>{const file=e.target.files[0];if(!file)return;const valid=["application/pdf","application/vnd.openxmlformats-officedocument.wordprocessingml.document","application/vnd.ms-excel","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet","text/csv","image/png","image/jpeg"];if(!valid.includes(file.type)&&!/\.(csv|xlsx|docx|pdf|png|jpg|jpeg)$/i.test(file.name)){notify("Unsupported document type");return;}if(file.size>10*1024*1024){notify("Maximum document size is 10 MB");return;}updateStore(s=>{s.documents.push({id:uid("doc"),name:file.name,category:"Supporting attachment",date:new Date().toISOString().slice(0,10),companyId:"",size:file.size,type:file.type});return s});notify(`${file.name} added to Document Centre`)};
 return <><PageHero title="Document Centre" subtitle="Upload and manage quotations, proposals, imports and company documents." icon={FileText} label="Upload Document" action={<Upload size={16}/>} onAction={()=>document.querySelector("#document-upload")?.click()}/><input id="document-upload" className="hidden-file" type="file" accept=".csv,.xlsx,.docx,.pdf,.png,.jpg,.jpeg" onChange={upload}/><section className="panel data-panel"><Table columns={["File name","Category","Upload date","Associated company","Size","Actions"]} rows={store.documents.map(d=>[d.name,d.category,d.date,companyName(store,d.companyId)||"Unassigned",`${Math.max(1,Math.round(d.size/1024))} KB`,<div className="row-actions"><button onClick={()=>notify("Preview opened")}><FileText size={14}/></button><button onClick={()=>updateStore(s=>{s.documents=s.documents.filter(x=>x.id!==d.id);return s})}><Trash2 size={14}/></button></div>])}/>{!store.documents.length&&<div className="document-empty"><Upload/><h3>No uploaded documents</h3><p>Upload quotation templates, prospect lists or supporting documents.</p></div>}</section></>
}

function AnalyticsWorkspace({title,store,notify}){
 const adminTitles=["User Management","Roles & Permissions","Company Profile","Service Catalogue","Industry Configuration","Country & Market Settings","Notification Settings","Application Preferences","Audit Logs"];
 const isAdmin=adminTitles.includes(title);
 const [modal,setModal]=useState(false);
 if(isAdmin){
  if(title==="User Management") return <><PageHero title={title} subtitle="Simulated demonstration users and roles. Production authentication is not connected." icon={Users} label="Add User" action={<UserPlus size={16}/>} onAction={()=>setModal(true)}/><section className="panel data-panel"><Table columns={["User","Role","Team","Workload","Status"]} rows={store.users.map(u=>[u.name,u.role,u.team,u.workload,<span className="status-pill">{u.status}</span>])}/></section>{modal&&<Modal title="Add demonstration user" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={e=>{e.prevent();setModal(false);notify("Demonstration user workflow opened")}}><label>Name<input required/></label><label>Email<input type="email" required/></label><label>Role<select><option>Sales Executive</option><option>Account Executive</option><option>Sales Director</option><option>Administrator</option></select></label><button className="primary">Add user</button></form></Modal>}</>
  if(title==="Roles & Permissions") return <><PageHero title={title} subtitle="Demonstration role and permission configuration." icon={ShieldCheck}/><section className="panel data-panel"><Table columns={["Role","Prospects","Pipeline","Quotations","Administration"]} rows={[["Administrator","Full","Full","Full","Full"],["Sales Director","Full","Full","Full","Read"],["Account Executive","Team","Assigned","Create","None"],["Viewer","Read","Read","Read","None"]]}/></section></>;
  if(title==="Company Profile") return <><PageHero title={title} subtitle="Organisation identity and commercial defaults." icon={Building2}/><section className="panel settings-panel"><form className="modal-form"><label>Organisation name<input defaultValue="Falcon One Technologies"/></label><label>Legal entity<input defaultValue="Falcon One Technologies (Pty) Ltd"/></label><label>Default currency<select><option>ZAR</option><option>USD</option><option>GBP</option></select></label><label>VAT rate<input type="number" defaultValue="15"/></label><button type="button" className="primary" onClick={()=>notify("Organisation settings saved in demonstration store")}>Save settings</button></form></section></>;
  if(title==="Service Catalogue") return <><PageHero title={title} subtitle="Products and managed services available for quotations." icon={Laptop} label="Add Service" action={<Plus size={16}/>} onAction={()=>notify("Service catalogue editor opened")}/><section className="panel data-panel"><Table columns={["Service","Category","Unit price","Description"]} rows={store.products.map(p=>[p.name,p.category,money(p.unitPrice),p.description])}/></section></>;
  if(title==="Audit Logs") return <><PageHero title={title} subtitle="Demonstration activity and configuration audit trail." icon={History}/><section className="panel timeline-panel">{store.activities.map(a=><div className="timeline-row" key={a.id}><div className="timeline-dot"/><div><strong>{a.type}</strong><p>{a.detail}</p><span>{a.user} · {companyName(store,a.companyId)}</span></div><time>{a.date}</time></div>)}</section></>;
  return <><PageHero title={title} subtitle={`${title} configuration workspace.`} icon={Settings}/><section className="settings-grid">{["Enabled","Email notifications","Browser alerts","Demonstration data","Daily summaries"].map((x,i)=><label className="setting-card" key={x}><div><h3>{x}</h3><p>Demonstration configuration option</p></div><input type="checkbox" defaultChecked={i<2}/></label>)}</section></>;
 }
 const details={
  "Sales Intelligence":["Customer insights","Commercial performance","Sales trends","Customer concentration"],
  "Pipeline Analytics":["Pipeline value","Conversion rates","Deal ageing","Forecast scenarios"],
  "Prospect Analytics":["Lead sources","Industry distribution","Qualification rates","Fit score bands"],
  "Campaign Analytics":["Sent","Opened","Replied","Unsubscribed"],
  "Market Insights":["Geographic opportunities","Industry demand","Segment sizing","Regional trends"],
  "AI Insights & Recommendations":["Demonstration priorities","High-value accounts","Stagnant opportunities","Recommended next actions"]
 };
 const cards=details[title]||["Trend analysis","Performance variance","Priority segments","Recommended actions"];
 return <><PageHero title={title} subtitle={title.includes("AI")?"Demonstration recommendations based on available records; no AI provider is connected.":"Analytical workspace using central demonstration records."} icon={PieChart} ai={title.includes("AI")}/><KPIs items={[{icon:TrendingUp,value:"ZAR 14.7M",label:"Revenue / Pipeline",color:"red"},{icon:Target,value:"38%",label:"Conversion",color:"blue"},{icon:Users,value:2418,label:"Active prospects",color:"gold"},{icon:Activity,value:"4.6 mo",label:"Average cycle",color:"blue"}]}/><section className="dashboard-grid"><div className="panel chart-panel wide"><div className="panel-heading"><TrendingUp/><div><h2>{title}</h2></div></div><div className="bar-chart">{[48,56,52,63,69,74,71,82,86,94,102,112].map((v,i)=><div className="bar-col" key={i}><span style={{height:`${v/1.2}%`}}/><small>{i+1}</small></div>)}</div></div><div className="panel"><div className="panel-heading"><Sparkles/><div><h2>Key insights</h2></div></div>{cards.map(c=><div className="metric-line" key={c}><span>{c}</span><strong>View</strong></div>)}</div></section></>
}

createRoot(document.getElementById("root")).render(<App/>);
