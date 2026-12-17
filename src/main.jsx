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
const routeFor = label => {
 const routes={
  "Executive Overview":"/command-centre/executive-overview",
  "Today's Action Plan":"/command-centre/todays-action-plan",
  "Sales Performance":"/command-centre/sales-performance",
  "AI Opportunity Alerts":"/command-centre/ai-opportunity-alerts",
  "Recent Activity":"/command-centre/recent-activity"
 };
 return routes[label] || "/" ;
};
const labelFromPath = () => {
 const paths={
  "/command-centre/executive-overview":"Executive Overview",
  "/command-centre/todays-action-plan":"Today's Action Plan",
  "/command-centre/sales-performance":"Sales Performance",
  "/command-centre/ai-opportunity-alerts":"AI Opportunity Alerts",
  "/command-centre/recent-activity":"Recent Activity"
 };
 return paths[window.location.pathname] || "AI Prospect Discovery";
};
const recordActivity=(store,{type,detail,companyId,contactId,opportunityId,taskId,quotationId,user="Falcon One Demo User"})=>{
 if(!store.activities) store.activities=[];
 store.activities.unshift({id:uid("act"),type,detail,date:new Date().toISOString().slice(0,16).replace("T"," "),user,companyId,contactId,opportunityId,taskId,quotationId});
 store.activities=store.activities.slice(0,200);
};

function App(){
  const [store,setStore]=useState(loadStore);
  const [active,setActive]=useState(labelFromPath);
  const [drawer,setDrawer]=useState(false);
  const [collapsed,setCollapsed]=useState(false);
  const [openParents,setOpenParents]=useState(["Command Centre"]);
  const [toast,setToast]=useState("");
  const [profile,setProfile]=useState(false);
  const [selectedCompany,setSelectedCompany]=useState("cmp-1");

  useEffect(()=>localStorage.setItem("falcon-one-store",JSON.stringify(store)),[store]);
  useEffect(()=>{
    const onPop=()=>{const label=labelFromPath();setActive(label);const parent=NAV.find(n=>n.subs.includes(label));if(parent)setOpenParents(v=>v.includes(parent.label)?v:[...v,parent.label]);};
    window.addEventListener("popstate",onPop);
    return ()=>window.removeEventListener("popstate",onPop);
  },[]);
  const notify=(text)=>{setToast(text);setTimeout(()=>setToast(""),2400)};
  const updateStore=(fn)=>setStore(prev=>fn(structuredClone(prev)));
  const selected=store.companies.find(c=>c.id===selectedCompany)||store.companies[0];
  const toggleParent=label=>setOpenParents(v=>v.includes(label)?v.filter(x=>x!==label):[...v,label]);
  const navigate=(label)=>{
    setActive(label);setDrawer(false);
    const route=routeFor(label);
    if(route!=="/"){window.history.pushState({}, "", route)}
    window.scrollTo(0,0);
  };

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
        <Workspace active={active} store={store} updateStore={updateStore} notify={notify} selectedCompany={selectedCompany} setSelectedCompany={setSelectedCompany} selected={selected} navigate={navigate}/>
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
 const saveDraft=()=>{updateStore(s=>{s.communications.push({id:uid("com"),companyId,contactId,type:"Draft",date:new Date().toISOString().slice(0,10),subject,outcome:"Draft saved",user:"Thando N.",campaign:"Direct outreach"});recordActivity(s,{type:"Outreach draft",detail:`Outreach draft saved: ${subject}`,companyId,contactId,user:"Thando N."});return s});notify("Outreach draft saved to communication history")};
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
 const complete=id=>updateStore(s=>{const follow=s.followups.find(f=>f.id===id);s.followups=s.followups.map(f=>f.id===id?{...f,status:"Completed"}:f);if(follow)recordActivity(s,{type:"Follow-up completed",detail:`Follow-up completed: ${follow.title}`,companyId:follow.companyId,contactId:follow.contactId,user:follow.assigned});return s});
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{const follow={id:uid("fol"),companyId:f.get("company"),contactId:f.get("contact"),title:f.get("title"),due:f.get("due"),priority:f.get("priority"),assigned:f.get("assigned"),status:"Scheduled"};s.followups.push(follow);recordActivity(s,{type:"Follow-up scheduled",detail:`Follow-up scheduled: ${follow.title}`,companyId:follow.companyId,contactId:follow.contactId,user:follow.assigned});return s});setModal(false);notify("Follow-up scheduled");};
 return <><PageHero title="Follow-ups" subtitle="Scheduled, overdue and completed follow-up actions." icon={Clock3} label="Create Follow-up" action={<Plus size={16}/>} onAction={()=>setModal(true)}/><KPIs items={[{icon:Clock3,value:store.followups.length,label:"Scheduled",color:"blue"},{icon:Clock3,value:store.followups.filter(f=>f.status==="Overdue").length,label:"Overdue",color:"red"},{icon:Check,value:store.followups.filter(f=>f.status==="Completed").length,label:"Completed",color:"gold"}]}/><section className="panel data-panel"><Table columns={["Follow-up","Company","Contact","Due","Priority","Assigned","Status","Action"]} rows={store.followups.map(f=>[f.title,companyName(store,f.companyId),contactName(store,f.contactId),f.due,f.priority,f.assigned,<span className={`status-pill ${f.status==="Overdue"?"danger":""}`}>{f.status}</span>,<button className="table-action" onClick={()=>complete(f.id)}>Complete</button>])}/></section>{modal&&<Modal title="Create follow-up" onClose={()=>setModal(false)}><form className="modal-form" onSubmit={add}><label>Follow-up<input name="title" required/></label><label>Company<select name="company">{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Contact<select name="contact"><option value="">Unassigned</option>{store.contacts.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Due date<input name="due" type="date" defaultValue="2026-12-24"/></label><label>Priority<select name="priority"><option>High</option><option>Medium</option><option>Low</option></select></label><label>Assigned<select name="assigned"><option>Thando N.</option><option>Mia P.</option><option>Liam H.</option></select></label><button className="primary" type="submit">Schedule follow-up</button></form></Modal>}</>
}

function Tasks({store,updateStore,notify}){
 const [modal,setModal]=useState(false);
 const [view,setView]=useState("List");
 const toggle=id=>updateStore(s=>{const task=s.tasks.find(t=>t.id===id);s.tasks=s.tasks.map(t=>t.id===id?{...t,done:!t.done}:t);if(task)recordActivity(s,{type:task.done?"Task reopened":"Task completed",detail:`${task.done?"Task reopened":"Task completed"}: ${task.title}`,companyId:task.companyId,contactId:task.contactId,taskId:task.id,user:task.assigned});return s});
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{const task={id:uid("task"),title:f.get("title"),companyId:f.get("company"),contactId:f.get("contact"),due:f.get("due"),priority:f.get("priority"),assigned:f.get("assigned"),category:f.get("category"),done:false};s.tasks.push(task);recordActivity(s,{type:"Task created",detail:`Task created: ${task.title}`,companyId:task.companyId,contactId:task.contactId,taskId:task.id,user:task.assigned});return s});setModal(false);notify("Task created");};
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
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{const opp={id:uid("opp"),companyId:f.get("company"),name:f.get("name"),stage:f.get("stage"),value:Number(f.get("value")),probability:Number(f.get("probability")),closeDate:f.get("close"),owner:f.get("owner"),services:f.get("services"),nextAction:f.get("next")};s.opportunities.push(opp);recordActivity(s,{type:"Opportunity created",detail:`Opportunity created: ${opp.name}`,companyId:opp.companyId,opportunityId:opp.id,user:opp.owner});return s});setModal(false);notify("Opportunity created");};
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
  updateStore(s=>{const quotation={id:uid("quo"),number:`F1-Q-${new Date().getFullYear()}-${String(s.quotations.length+1).padStart(3,"0")}`,companyId:f.get("company"),contactId:f.get("contact"),status:"Draft",date:new Date().toISOString().slice(0,10),validUntil:f.get("valid"),subtotal,vat,total,vatRate:s.settings.vatRate,terms:f.get("terms"),items};s.quotations.push(quotation);recordActivity(s,{type:"Quotation created",detail:`Quotation created: ${quotation.number}`,companyId:quotation.companyId,contactId:quotation.contactId,quotationId:quotation.id,user:"Falcon One Demo User"});return s});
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
 {modal&&<Modal title="Create quotation" onClose={()=>setModal(false)}><form className="quotation-form" onSubmit={create}><div className="form-grid"><label>Company<select name="company">{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Contact<select name="contact">{store.contacts.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Valid until<input name="valid" type="date" defaultValue="2027-01-31"/></label><label>Payment terms<input name="terms" defaultValue="30 days from invoice date"/></label></div><h3>Line items</h3><div className="line-items">{items.map((i,index)=><div className="line-item" key={index}><select value={i.description} onChange={e=>{const p=store.products.find(p=>p.name===e.target.value);setItems(v=>v.map((x,j)=>j===index?{...x,description:p.name,unitPrice:p.unitPrice}:x))}}>{store.products.map(p=><option key={p.id}>{p.name}</option>)}</select><input type="number" min="1" value={i.quantity} onChange={e=>setItems(v=>v.map((x,j)=>j===index?{...x,quantity:Number(e.target.value)}:x))} aria-label="Quantity"/><input type="number" min="0" value={i.unitPrice} onChange={e=>setItems(v=>v.map((x,j)=>j===index?{...x,unitPrice:Number(e.target.value)}:x))} aria-label="Unit price"/><input type="number" min="0" max="100" value={i.discount} onChange={e=>setItems(v=>v.map((x,j)=>j===index?{...x,discount:Number(e.target.value)}:x))} aria-label="Discount"/><button type="button" onClick={()=>setItems(v=>v.filter((_,j)=>j!==index))}><Trash2 size={14}/></button></div>)}</div><button type="button" className="secondary" onClick={()=>setItems(v=>[...v,{description:"Custom line item",quantity:1,unitPrice:0,discount:0}])}><Plus size={14}/>Add line item</button><div className="quotation-totals"><span>Subtotal <b>{money(subtotal)}</b></span><span>VAT ({store.settings.vatRate}%) <b>{money(vat)}</b></span><strong>Final total <b>{money(total)}</b></strong></div><div className="form-actions"><button type="button" className="secondary" onClick={()=>setModal(false)}>Cancel</button><button type="submit" className="primary">Save draft</button></div></form></Modal>}
</>
}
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
  updateStore(s=>{const prospect={id:uid("pro"),companyId,status:f.get("status"),priority:f.get("priority"),source:f.get("source"),assigned:f.get("assigned"),fit:Number(f.get("fit")),nextAction:"Initial review",nextDate:"2026-12-24"};s.prospects.push(prospect);recordActivity(s,{type:"Prospect discovered",detail:`Prospect added: ${companyName(s,companyId)}`,companyId,user:prospect.assigned});return s});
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
 const addCompany=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{const company={id:uid("cmp"),initials:f.get("name").split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase(),name:f.get("name"),industry:f.get("industry"),country:f.get("country"),location:f.get("location"),website:f.get("website"),size:f.get("size"),status:"New",relationship:"Prospect",value:Number(f.get("value")),notes:f.get("notes"),challenges:["Needs assessment"],services:["Managed IT"]};s.companies.push(company);recordActivity(s,{type:"Company added",detail:`Company added: ${company.name}`,companyId:company.id,user:"Falcon One Demo User"});return s});setModal(false);notify("Company created");};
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

function Workspace({active,store,updateStore,notify,selectedCompany,setSelectedCompany,selected,navigate}){
 switch(active){
  case "AI Prospect Discovery": return <Discovery {...{store,updateStore,notify,selectedCompany,setSelectedCompany,selected}} />;
  case "Executive Overview": return <Executive store={store} navigate={navigate} setSelectedCompany={setSelectedCompany}/>;
  case "Today's Action Plan": return <Today store={store} updateStore={updateStore} notify={notify}/>;
  case "Sales Performance": return <SalesPerformance store={store}/>;
  case "AI Opportunity Alerts": return <OpportunityAlerts store={store} updateStore={updateStore} notify={notify} navigate={navigate} setSelectedCompany={setSelectedCompany}/>;
  case "Recent Activity": return <ActivityView store={store} navigate={navigate} setSelectedCompany={setSelectedCompany}/>;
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
    <div className="panel actions"><div className="actions-head"><div><CalendarDays/><h2>Follow-up & Next Actions</h2></div><button onClick={()=>notify("Use Tasks & Activities to create an action")}><Plus size={14}/>Add Task</button></div>{store.tasks.slice(0,4).map(t=><label className="task-line" key={t.id}><input type="checkbox" defaultChecked={t.done}/><span>{t.title}</span><small>{t.due}</small></label>)}</div>
   </div>
  </section>
 </>
}

function Executive({store,navigate,setSelectedCompany}){
 const pipeline=store.opportunities.reduce((s,o)=>s+Number(o.value||0),0);
 const qualified=store.opportunities.filter(o=>["Qualified","Discovery","Engaged"].includes(o.stage)).length;
 const active=store.opportunities.filter(o=>["Engaged","Discovery","Proposal","Negotiation"].includes(o.stage)).length;
 const proposals=store.proposals.length;
 const won=store.deals.filter(d=>String(d.status).toLower()=="won"||d.outcome==="Won").length;
 const stageCounts=["Qualified","Discovery","Engaged","Proposal","Negotiation"].map(stage=>({stage,count:store.opportunities.filter(o=>o.stage===stage||((stage==="Discovery"&&o.stage==="Discovery"))).length}));
 const maxStage=Math.max(...stageCounts.map(s=>s.count),1);
 const upcoming=[...store.tasks.filter(t=>!t.done),...store.followups.filter(f=>f.status!=="Completed")].sort((a,b)=>String(a.due||"").localeCompare(String(b.due||""))).slice(0,6);
 const top=[...store.opportunities].sort((a,b)=>Number(b.value||0)-Number(a.value||0)).slice(0,5);
 const totalProspects=store.companies.filter(c=>c.relationship==="Prospect"||c.status==="New"||c.status==="Qualified").length;
 const totalProspectsDisplay=totalProspects;
 const conversion=store.opportunities.length?Math.round((won/store.opportunities.length)*100):0;
 return <>
  <PageHero title="Executive Overview" subtitle="Demonstration management dashboard derived from shared workspace records." icon={TrendingUp}/>
  <div className="demo-label">DEMONSTRATION DATA — no live financial or AI integration</div>
  <KPIs items={[
   {icon:Users,value:totalProspectsDisplay,label:"Total Prospects",color:"blue"},
   {icon:Target,value:qualified,label:"Qualified Opportunities",color:"red"},
   {icon:Handshake,value:active,label:"Active Engagements",color:"blue"},
   {icon:FileText,value:proposals,label:"Proposals in Progress",color:"gold"},
   {icon:Trophy,value:won,label:"Won / Closed Deals",color:"gold"},
   {icon:Coins,value:money(pipeline),label:"Pipeline Value",color:"red"}
  ]}/>
  <section className="executive-grid">
   <div className="panel executive-panel"><div className="panel-heading"><KanbanSquare className="red-icon"/><div><h2>Sales Pipeline Overview</h2><p>Opportunity count by active stage</p></div></div>{store.opportunities.length?<div className="stage-bars">{["Qualified","Discovery","Engaged","Proposal","Negotiation"].map(stage=>{const count=store.opportunities.filter(o=>o.stage===stage).length;return <div className="stage-row" key={stage}><span>{stage}</span><div><i style={{width:`${count/maxStage*100}%`}}/></div><b>{count}</b></div>})}</div>:<div className="empty">No opportunities in the shared workspace.</div>}</div>
   <div className="panel executive-panel"><div className="panel-heading"><TrendingUp/><div><h2>Revenue Performance</h2><p>Accepted quotation value by record date</p></div></div>{store.quotations.filter(q=>q.status==="Accepted").length?<MonthlyRevenueChart store={store}/>:<div className="empty">No accepted quotation revenue records.</div>}</div>
   <div className="panel executive-panel"><div className="panel-heading"><Coins/><div><h2>Monthly Sales Trends</h2><p>Quotation records by month</p></div></div><MonthlyRecordChart store={store}/></div>
   <div className="panel executive-panel"><div className="panel-heading"><Activity/><div><h2>Recent Prospect Activity</h2></div></div>{store.activities.length?<div className="compact-list">{store.activities.slice(0,5).map(a=><div className="activity-row" key={a.id}><Activity size={16}/><div><strong>{a.detail}</strong><span>{companyName(store,a.companyId)}</span></div><small>{a.date}</small></div>)}</div>:<div className="empty">No application activity has been recorded.</div>}</div>
   <div className="panel executive-panel"><div className="panel-heading"><CalendarDays/><div><h2>Upcoming Activities</h2></div></div>{upcoming.length?<div className="compact-list">{upcoming.map((x,i)=><div className="activity-row" key={x.id||i}><Clock3 size={16}/><div><strong>{x.title}</strong><span>{companyName(store,x.companyId)}</span></div><small>{x.due}</small></div>)}</div>:<div className="empty">No upcoming tasks or follow-ups.</div>}</div>
   <div className="panel executive-panel"><div className="panel-heading"><Trophy/><div><h2>Top Opportunities</h2></div></div>{top.length?<div className="compact-list">{top.map(o=><div className="activity-row" key={o.id}><Target size={16}/><div><strong>{o.name}</strong><span>{companyName(store,o.companyId)} · {o.stage}</span></div><small>{money(o.value)}</small></div>)}</div>:<div className="empty">No opportunities recorded.</div>}</div>
   <div className="panel executive-panel"><div className="panel-heading"><BarChart3/><div><h2>Sales Conversion Summary</h2></div></div><div className="conversion-summary"><div><b>{store.prospects.length}</b><span>Prospects</span></div><div><b>{qualified}</b><span>Qualified</span></div><div><b>{store.opportunities.length}</b><span>Opportunities</span></div><div><b>{conversion}%</b><span>Won share</span></div></div></div>
   <div className="panel executive-panel ai-highlights"><div className="panel-heading"><Bot className="red-icon"/><div><h2>Rule-Based Opportunity Highlights</h2><p>Demonstration logic only</p></div></div>{store.opportunities.slice(0,4).map(o=><div className="highlight-row" key={o.id}><Sparkles/><div><strong>{o.name}</strong><span>{companyName(store,o.companyId)} · {o.nextAction}</span></div><b>{o.priority||o.stage}</b></div>)}</div>
  </section>
  <section className="quick-actions"><h2>Quick actions</h2><div>
   <button onClick={()=>navigate("AI Prospect Discovery")}><Compass/>Discover Prospects</button>
   <button onClick={()=>navigate("All Companies")}><Building2/>Add Company</button>
   <button onClick={()=>navigate("Opportunities")}><Target/>Create Opportunity</button>
   <button onClick={()=>navigate("Quotations Engine")}><FileText/>Create Quotation</button>
   <button onClick={()=>navigate("Follow-ups")}><CalendarDays/>Schedule Follow-up</button>
   <button onClick={()=>navigate("Sales Pipeline")}><KanbanSquare/>Open Sales Pipeline</button>
  </div></section>
 </>;
}
function MonthlyRevenueChart({store}){
 const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 const values=months.map((_,i)=>store.quotations.filter(q=>q.status==="Accepted"&&Number(q.date?.slice(5,7))===i+1).reduce((sum,q)=>sum+Number(q.total||0),0));
 const max=Math.max(...values,1);
 return <div className="mini-bar-chart">{values.map((v,i)=><div key={i}><i style={{height:`${v/max*100}%`}}/><span>{months[i]}</span></div>)}</div>;
}
function MonthlyRecordChart({store}){
 const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 const values=months.map((_,i)=>store.quotations.filter(q=>Number(q.date?.slice(5,7))===i+1).length);
 const max=Math.max(...values,1);
 return <div className="mini-bar-chart">{values.map((v,i)=><div key={i}><i style={{height:`${v/max*100}%`}}/><span>{months[i]}</span></div>)}</div>;
}
function Today({store,updateStore,notify}){
 const [filter,setFilter]=useState("All");
 const [modal,setModal]=useState(false);
 const [editing,setEditing]=useState(null);
 const today=new Date().toISOString().slice(0,10);
 const openEdit=t=>{setEditing(t);setModal(true)};
 const save=e=>{
  e.preventDefault();const f=new FormData(e.currentTarget);
  const record={title:f.get("title"),companyId:f.get("company")||"",contactId:f.get("contact")||"",due:f.get("due"),priority:f.get("priority"),assigned:f.get("assigned"),category:f.get("category")};
  updateStore(s=>{
   if(editing){s.tasks=s.tasks.map(t=>t.id===editing.id?{...t,...record}:t);recordActivity(s,{type:"Task updated",detail:`Task updated: ${record.title}`,companyId:record.companyId,contactId:record.contactId,taskId:editing.id,user:record.assigned});}
   else {const task={id:uid("task"),...record,done:false};s.tasks.push(task);recordActivity(s,{type:"Task created",detail:`Task created: ${record.title}`,companyId:record.companyId,contactId:record.contactId,taskId:task.id,user:record.assigned});}
   return s;
  });
  setModal(false);setEditing(null);notify(editing?"Task updated":"Task created");
 };
 const toggle=t=>updateStore(s=>{
  s.tasks=s.tasks.map(x=>x.id===t.id?{...x,done:!x.done}:x);
  recordActivity(s,{type:t.done?"Task reopened":"Task completed",detail:`${t.done?"Task reopened":"Task completed"}: ${t.title}`,companyId:t.companyId,contactId:t.contactId,taskId:t.id,user:t.assigned});
  return s;
 });
 const remove=t=>updateStore(s=>{
  s.tasks=s.tasks.filter(x=>x.id!==t.id);
  recordActivity(s,{type:"Task deleted",detail:`Task deleted: ${t.title}`,companyId:t.companyId,contactId:t.contactId,user:t.assigned});
  return s;
 });
 const rows=store.tasks.filter(t=>{
  if(filter==="Today") return t.due===today&&!t.done;
  if(filter==="Overdue") return t.due&&t.due<today&&!t.done;
  if(filter==="Upcoming") return t.due&&t.due>today&&!t.done;
  if(filter==="Completed") return t.done;
  return true;
 });
 const dueToday=store.tasks.filter(t=>t.due===today&&!t.done).length;
 const overdue=store.tasks.filter(t=>t.due&&t.due<today&&!t.done).length;
 const completedToday=store.tasks.filter(t=>t.done&&t.due===today).length;
 return <>
  <PageHero title="Today's Action Plan" subtitle="Daily productivity workspace for shared tasks and follow-ups." icon={CalendarDays} label="Create Task" action={<Plus size={16}/>} onAction={()=>{setEditing(null);setModal(true)}}/>
  <div className="demo-label">DEMONSTRATION DATA — changes persist in this browser</div>
  <KPIs items={[
   {icon:Clock3,value:dueToday,label:"Due Today",color:"blue"},
   {icon:Clock3,value:overdue,label:"Overdue",color:"red"},
   {icon:CalendarDays,value:store.followups.filter(f=>f.status!=="Completed").length,label:"Upcoming Meetings",color:"gold"},
   {icon:Check,value:completedToday,label:"Completed Today",color:"gold"}
  ]}/>
  <section className="workspace-toolbar"><div className="filter-tabs">{["All","Today","Overdue","Upcoming","Completed"].map(f=><button key={f} className={filter===f?"active":""} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="daily-target"><b>{completedToday} / {dueToday+completedToday}</b><span>Daily task target: due today</span></div></section>
  <section className="dashboard-grid today-grid">
   <div className="panel action-list"><div className="panel-heading"><ClipboardCheck className="red-icon"/><div><h2>Task Workspace</h2><p>{rows.length} matching task(s)</p></div></div>{rows.length?rows.map(t=><div className="task-workspace-row" key={t.id}><label><input type="checkbox" checked={t.done} onChange={()=>toggle(t)}/><span className={t.done?"done":""}><strong>{t.title}</strong><small>{companyName(store,t.companyId)} · {contactName(store,t.contactId)}</small></span></label><div><em className={`priority-${t.priority?.toLowerCase()}`}>{t.priority}</em><small>{t.due||"No date"}</small><button onClick={()=>openEdit(t)} title="Edit task"><Edit3 size={14}/></button><button onClick={()=>remove(t)} title="Delete task"><Trash2 size={14}/></button></div></div>):<div className="empty">No tasks match this filter.</div>}</div>
   <div className="panel"><div className="panel-heading"><Clock3 className="red-icon"/><div><h2>Priority Follow-ups</h2></div></div>{store.followups.filter(f=>f.status!=="Completed").sort((a,b)=>String(a.due).localeCompare(String(b.due))).map(f=><div className="activity-row" key={f.id}><Clock3 size={16}/><div><strong>{f.title}</strong><span>{companyName(store,f.companyId)} · {f.assigned}</span></div><small className={f.status==="Overdue"?"overdue":""}>{f.due}</small></div>)}{!store.followups.length&&<div className="empty">No follow-ups scheduled.</div>}</div>
  </section>
  {modal&&<Modal title={editing?"Edit task":"Create task"} onClose={()=>{setModal(false);setEditing(null)}}><form className="modal-form" onSubmit={save}><label>Task name<input name="title" required defaultValue={editing?.title||""}/></label><label>Company<select name="company" defaultValue={editing?.companyId||""}><option value="">Unassigned</option>{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Contact<select name="contact" defaultValue={editing?.contactId||""}><option value="">Unassigned</option>{store.contacts.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label>Due date<input name="due" type="date" required defaultValue={editing?.due||today}/></label><label>Priority<select name="priority" defaultValue={editing?.priority||"Medium"}><option>High</option><option>Medium</option><option>Low</option></select></label><label>Assigned<select name="assigned" defaultValue={editing?.assigned||"Thando N."}>{store.users.map(u=><option key={u.id}>{u.name}</option>)}</select></label><label>Category<select name="category" defaultValue={editing?.category||"Follow-up"}><option>Follow-up</option><option>Meeting</option><option>Outreach</option><option>Proposal</option></select></label><button className="primary" type="submit">{editing?"Save changes":"Create task"}</button></form></Modal>}
 </>;
}

function SalesPerformance({store}){
 const [period,setPeriod]=useState("This month");
 const [customStart,setCustomStart]=useState("");
 const [customEnd,setCustomEnd]=useState("");
 const [representative,setRepresentative]=useState("All representatives");
 const now=new Date();
 const today=now.toISOString().slice(0,10);
 const inPeriod=(date)=>{
  if(!date) return false;
  const d=new Date(`${date.slice(0,10)}T00:00:00`);
  if(period==="Today") return date.slice(0,10)===today;
  if(period==="This week"){const start=new Date(now);start.setDate(now.getDate()-now.getDay()+1);return d>=start&&d<=now;}
  if(period==="This month") return d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth();
  if(period==="This quarter"){const start=now.getMonth()-now.getMonth()%3;return d.getFullYear()===now.getFullYear()&&d.getMonth()>=start&&d.getMonth()<=start+2;}
  if(period==="This year") return d.getFullYear()===now.getFullYear();
  if(period==="Custom"&&customStart&&customEnd) return date.slice(0,10)>=customStart&&date.slice(0,10)<=customEnd;
  return true;
 };
 const accepted=store.quotations.filter(q=>q.status==="Accepted"&&inPeriod(q.date)&&(!representative||representative==="All representatives"||store.prospects.find(p=>p.companyId===q.companyId)?.assigned===representative));
 const totalRevenue=accepted.reduce((sum,q)=>sum+Number(q.total||0),0);
 const won=store.deals.filter(d=>(d.status?.toLowerCase()==="won"||d.outcome==="Won")&&(!representative||representative==="All representatives"||d.owner===representative));
 const lost=store.deals.filter(d=>(d.status?.toLowerCase()==="lost"||d.outcome==="Lost")&&(!representative||representative==="All representatives"||d.owner===representative));
 const repOpps=store.opportunities.filter(o=>representative==="All representatives"||o.owner===representative);
 const pipeline=repOpps.reduce((sum,o)=>sum+Number(o.value||0),0);
 const wonValue=won.reduce((sum,d)=>sum+Number(d.value||0),0);
 const conversion=repOpps.length?Math.round((won.length/repOpps.length)*100):0;
 const averageDeal=repOpps.length?Math.round(pipeline/repOpps.length):0;
 const stages=["Qualified","Discovery","Engaged","Proposal","Negotiation","Won","Lost"];
 const stageMax=Math.max(...stages.map(s=>repOpps.filter(o=>o.stage===s).length),1);
 const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
 const monthly=months.map((_,i)=>accepted.filter(q=>Number(q.date?.slice(5,7))===i+1).reduce((sum,q)=>sum+Number(q.total||0),0));
 const monthlyMax=Math.max(...monthly,1);
 const activityMonths=months.map((_,i)=>store.activities.filter(a=>Number(a.date?.slice(5,7))===i+1).length);
 const activityMax=Math.max(...activityMonths,1);
 const actual=wonValue;
 return <>
  <PageHero title="Sales Performance" subtitle="Demonstration sales analytics derived from shared quotations, opportunities and deals." icon={BarChart3}/>
  <div className="demo-label">DEMONSTRATION DATA — no live financial performance</div>
  <div className="analytics-controls"><label>Period<select value={period} onChange={e=>setPeriod(e.target.value)}>{["Today","This week","This month","This quarter","This year","Custom"].map(p=><option key={p}>{p}</option>)}</select></label>{period==="Custom"&&<><label>Start<input type="date" value={customStart} onChange={e=>setCustomStart(e.target.value)}/></label><label>End<input type="date" value={customEnd} onChange={e=>setCustomEnd(e.target.value)}/></label></>}<label>Sales representative<select value={representative} onChange={e=>setRepresentative(e.target.value)}><option>All representatives</option>{store.users.map(u=><option key={u.id}>{u.name}</option>)}</select></label></div>
  <KPIs items={[
   {icon:Coins,value:money(totalRevenue),label:"Total Revenue",color:"red"},
   {icon:TrendingUp,value:money(totalRevenue),label:"Monthly Revenue",color:"blue"},
   {icon:Layers,value:money(pipeline),label:"Pipeline Value",color:"gold"},
   {icon:Trophy,value:won.length,label:"Won Opportunities",color:"gold"},
   {icon:X,value:lost.length,label:"Lost Opportunities",color:"red"},
   {icon:Target,value:`${conversion}%`,label:"Conversion Rate",color:"blue"},
   {icon:Coins,value:money(averageDeal),label:"Average Deal Value",color:"gold"},
   {icon:Clock3,value:"Not recorded",label:"Average Sales Cycle",color:"blue"}
  ]}/>
  <section className="executive-grid sales-grid">
   <div className="panel executive-panel wide-chart"><div className="panel-heading"><TrendingUp/><div><h2>Monthly Revenue</h2><p>Accepted quotations only</p></div></div><div className="mini-bar-chart tall">{monthly.map((v,i)=><div key={i}><i style={{height:`${v/monthlyMax*100}%`}}/><span>{months[i]}</span></div>)}</div></div>
   <div className="panel executive-panel"><div className="panel-heading"><Layers/><div><h2>Pipeline Stage Distribution</h2></div></div><div className="stage-bars">{stages.map(stage=>{const count=repOpps.filter(o=>o.stage===stage).length;return <div className="stage-row" key={stage}><span>{stage}</span><div><i style={{width:`${count/stageMax*100}%`}}/></div><b>{count}</b></div>})}</div></div>
   <div className="panel executive-panel"><div className="panel-heading"><Target/><div><h2>Opportunity Conversion</h2></div></div><div className="conversion-summary"><div><b>{repOpps.length}</b><span>Opportunities</span></div><div><b>{won.length}</b><span>Won</span></div><div><b>{lost.length}</b><span>Lost</span></div><div><b>{conversion}%</b><span>Conversion</span></div></div></div>
   <div className="panel executive-panel"><div className="panel-heading"><Activity/><div><h2>Sales Activity Trends</h2><p>Recorded application activities</p></div></div><div className="mini-bar-chart">{activityMonths.map((v,i)=><div key={i}><i style={{height:`${v/activityMax*100}%`}}/><span>{months[i]}</span></div>)}</div></div>
   <div className="panel executive-panel wide-chart"><div className="panel-heading"><Trophy/><div><h2>Sales Target vs Actual</h2><p>No sales target is configured in the shared workspace</p></div></div><div className="target-vs"><div><span>Actual won value</span><b>{money(actual)}</b></div><div><span>Configured target</span><b>Not configured</b></div></div></div>
  </section>
 </>;
}
function OpportunityAlerts({store,updateStore,notify,navigate,setSelectedCompany}){
 const [filter,setFilter]=useState("All");
 const state=store.alertStates||{};
 const today=new Date().toISOString().slice(0,10);
 const alerts=[];
 store.prospects.forEach(p=>{if(p.status==="New"&&p.fit>=84){alerts.push({id:`high-fit-${p.id}`,category:"New high-fit prospects",title:"New high-fit prospect identified",companyId:p.companyId,opportunityId:null,value:store.companies.find(c=>c.id===p.companyId)?.value||0,reason:`Fit score ${p.fit}% and status ${p.status}.`,priority:p.priority==="High"?"High":"Medium",date:today,next:"Review the profile and initiate introduction outreach."})}});
 store.tasks.filter(t=>!t.done&&(t.due<=today)).forEach(t=>{alerts.push({id:`task-${t.id}`,category:"Opportunities requiring follow-up",title:"Scheduled action requires follow-up",companyId:t.companyId,taskId:t.id,value:store.companies.find(c=>c.id===t.companyId)?.value||0,reason:t.due<today?"This task is overdue.":"This task is due today.",priority:t.priority||"Medium",date:today,next:"Open the task and complete or reschedule it."})});
 store.opportunities.forEach(o=>{
  if(["Qualified","Discovery","Engaged"].includes(o.stage)) alerts.push({id:`stagnant-${o.id}`,category:"Stagnant opportunities",title:"Opportunity may need a stage update",companyId:o.companyId,opportunityId:o.id,value:o.value,reason:`It remains in ${o.stage} with no stage-specific activity record.`,priority:o.value>=800000?"High":"Medium",date:today,next:"Review the opportunity and schedule a meaningful next step."});
  if(o.value>=800000) alerts.push({id:`value-${o.id}`,category:"High-value potential deals",title:"High-value opportunity detected",companyId:o.companyId,opportunityId:o.id,value:o.value,reason:"Opportunity value is ZAR 800,000 or higher.",priority:"High",date:today,next:"Confirm decision-makers and commercial next action."});
  if(o.closeDate&&o.closeDate>=today){const days=Math.ceil((new Date(o.closeDate)-new Date(today))/86400000);if(days<=90)alerts.push({id:`closing-${o.id}`,category:"Opportunities approaching expected closing",title:"Opportunity close date is approaching",companyId:o.companyId,opportunityId:o.id,value:o.value,reason:`Expected close date is ${o.closeDate} (${days} days away).`,priority:days<=30?"High":"Medium",date:today,next:"Confirm close plan and remove blocking actions."})}
 });
 store.proposals.filter(p=>p.status==="In review"||p.status==="Draft").forEach(p=>alerts.push({id:`proposal-${p.id}`,category:"Proposal follow-up reminders",title:"Proposal requires follow-up",companyId:p.companyId,value:p.value,reason:`Proposal status is ${p.status}.`,priority:"High",date:p.date,next:"Schedule a proposal review follow-up."}));
 store.communications.filter(c=>c.outcome?.toLower?.().includes("reply")||c.outcome?.toLower?.().includes("scheduled")).forEach(c=>alerts.push({id:`engagement-${c.id}`,category:"Prospects showing increased engagement",title:"Contact activity indicates engagement",companyId:c.companyId,contactId:c.contactId,value:store.companies.find(x=>x.id===c.companyId)?.value||0,reason:`Recorded outcome: ${c.outcome}.`,priority:"Medium",date:c.date,next:"Create a follow-up while the engagement is active."}));
 const visible=alerts.filter(a=>!state[a.id]?.dismissed&&(filter==="All"||a.category===filter));
 const dismiss=id=>updateStore(s=>{s.alertStates={...(s.alertStates||{}),[id]:{...(s.alertStates?.[id]||{}),dismissed:true}};return s});
 const reviewed=id=>updateStore(s=>{s.alertStates={...(s.alertStates||{}),[id]:{...(s.alertStates?.[id]||{}),reviewed:true}};return s});
 const createFollow=a=>updateStore(s=>{
  s.followups.push({id:uid("fol"),companyId:a.companyId,contactId:a.contactId||null,title:a.next,due:today,priority:a.priority,assigned:"Thando N.",status:"Scheduled"});
  recordActivity(s,{type:"Follow-up scheduled",detail:`Follow-up scheduled: ${a.title}`,companyId:a.companyId,contactId:a.contactId,user:"Thando N."});
  s.alertStates={...(s.alertStates||{}),[a.id]:{...(s.alertStates?.[a.id]||{}),reviewed:true}};
  return s;
 });
 const categories=["All","New high-fit prospects","Opportunities requiring follow-up","Stagnant opportunities","High-value potential deals","Proposal follow-up reminders","Prospects showing increased engagement","Opportunities approaching expected closing"];
 return <>
  <PageHero title="AI Opportunity Alerts" subtitle="Transparent rule-based opportunity monitoring; no live AI service is connected." ai icon={Bot}/>
  <div className="alert-banner"><Sparkles/><div><b>Demonstration rule engine</b><span>Alerts are generated from current shared records. Dismissed and reviewed states persist in browser storage.</span></div></div>
  <div className="filter-tabs alert-filter">{categories.map(c=><button key={c} className={filter===c?"active":""} onClick={()=>setFilter(c)}>{c==="All"?"All alerts":c}</button>)}</div>
  <section className="alert-grid">{visible.length?visible.map(a=><article className="alert-card-record" key={a.id}><div className={`alert-icon ${a.priority==="High"?"red":a.priority==="Medium"?"gold":"blue"}`}><Bot/></div><div className="alert-card-copy"><div className="alert-meta"><span>{a.category}</span><em className={`priority-${a.priority.toLowerCase()}`}>{a.priority}</em>{state[a.id]?.reviewed&&<em className="reviewed">Reviewed</em>}</div><h3>{a.title}</h3><p className="alert-company">{companyName(store,a.companyId)}</p>{a.value>0&&<p className="alert-value">{money(a.value)}</p>}<p><b>Reason:</b> {a.reason}</p><p><b>Next action:</b> {a.next}</p><small>Generated {a.date}</small></div><div className="alert-actions"><button onClick={()=>navigate("All Companies")}><Building2/>Open Company</button>{a.opportunityId&&<button onClick={()=>navigate("Opportunities")}><Target/>View Opportunity</button>}<button onClick={()=>createFollow(a)}><CalendarDays/>Create Follow-up</button><button onClick={()=>reviewed(a.id)}><Check/>Mark Reviewed</button><button className="dismiss" onClick={()=>dismiss(a.id)}><X/>Dismiss Alert</button></div></article>):<div className="panel empty-state-wide"><Bot/><h3>No alerts match this view</h3><p>Current records do not trigger this rule, or all matching alerts were dismissed.</p></div>}</section>
 </>;
}
function ActivityView({store,timeline=false,navigate,setSelectedCompany}){
 const [search,setSearch]=useState("");
 const [type,setType]=useState("All");
 const [date,setDate]=useState("");
 const [company,setCompany]=useState("All");
 const [user,setUser]=useState("All");
 const communications=(store.communications||[]).map(c=>({...c,type:c.type==="Draft"?"Outreach draft":c.type,detail:c.subject,contactId:c.contactId}));
 const rows=[...(store.activities||[]),...communications.filter(c=>!store.activities?.some(a=>a.detail===c.subject))];
 const types=[...new Set(rows.map(r=>r.type).filter(Boolean))];
 const filtered=[...rows].filter(r=>{
  const hay=`${r.type||""} ${r.detail||r.subject||""} ${companyName(store,r.companyId)} ${r.user||""}`.toLowerCase();
 return hay.includes(search.toLowerCase())&&(type==="All"||r.type===type)&&(!date||String(r.date).startsWith(date))&&(company==="All"||r.companyId===company)&&(user==="All"||r.user===user);
 }).sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));
 return <>
  <PageHero title={timeline?"Interaction Timeline":"Recent Activity"} subtitle="Chronological application activity derived from actual shared records." icon={History}/>
  <div className="demo-label">DEMONSTRATION DATA — seeded history is retained for context</div>
  <section className="activity-workspace">
   <div className="activity-filters"><label><span>Search</span><div className="toolbar-search"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search activities"/></div></label><label><span>Activity type</span><select value={type} onChange={e=>setType(e.target.value)}><option>All</option>{types.map(t=><option key={t}>{t}</option>)}</select></label><label><span>Date</span><input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><label><span>Company</span><select value={company} onChange={e=>setCompany(e.target.value)}><option value="All">All companies</option>{store.companies.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label><span>User</span><select value={user} onChange={e=>setUser(e.target.value)}><option value="All">All users</option>{[...new Set([...store.users.map(u=>u.name),...rows.map(r=>r.user).filter(Boolean)])].map(u=><option key={u}>{u}</option>)}</select></label></div>
   <div className="panel timeline-panel">{filtered.length?filtered.map(r=><div className="timeline-row" key={r.id||`${r.type}-${r.date}-${r.detail}`}><div className="timeline-dot"/><div><strong>{r.type||r.detail}</strong><p>{r.detail||r.subject}</p><span>{r.user||r.assigned||"Falcon One"} · {companyName(store,r.companyId)}</span>{r.contactId&&<button onClick={()=>navigate("Contacts & Decision-Makers")}>View contact</button>}{r.taskId&&<button onClick={()=>navigate("Today's Action Plan")}>Open task</button>}{r.opportunityId&&<button onClick={()=>navigate("Opportunities")}>Open opportunity</button>}{r.quotationId&&<button onClick={()=>navigate("Quotations Engine")}>Open quotation</button>}<button onClick={()=>navigate("All Companies")}>Open company</button></div><time>{r.date}</time></div>):<div className="empty">No activities match the selected filters.</div>}</div>
  </section>
 </>;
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
 const add=e=>{e.preventDefault();const f=new FormData(e.currentTarget);updateStore(s=>{const proposal={id:uid("prop"),name:f.get("name"),companyId:f.get("company"),status:"Draft",value:Number(f.get("value")),date:new Date().toISOString().slice(0,10),services:f.get("services")};s.proposals.push(proposal);recordActivity(s,{type:"Proposal created",detail:`Proposal created: ${proposal.name}`,companyId:proposal.companyId,user:"Falcon One Demo User"});return s});setModal(false);notify("Proposal created");};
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
