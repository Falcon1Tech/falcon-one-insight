const seed = {
  companies: [
    { id:"cmp-1", initials:"DM", name:"Delta Manufacturing (Pty) Ltd", industry:"Manufacturing", country:"South Africa", location:"Johannesburg, SA", website:"www.deltamanufacturing.co.za", size:"251-500", status:"Active", relationship:"Direct Client", value:1200000, notes:"Mid-sized manufacturing group with growing infrastructure and compliance requirements.", challenges:["Reliability","Cybersecurity","Cloud collaboration"], services:["Managed IT","Microsoft 365","Cybersecurity"] },
    { id:"cmp-2", initials:"NH", name:"Nyati Holdings", industry:"Conglomerate", country:"Zimbabwe", location:"Harare, ZW", website:"www.nyatiholdings.com", size:"501-1000", status:"Active", relationship:"Prospect", value:860000, notes:"Diversified group evaluating shared infrastructure and centralised support.", challenges:["Fragmented IT","Identity management","Security"], services:["Infrastructure","Microsoft 365","Managed IT"] },
    { id:"cmp-3", initials:"CH", name:"Capital Health Group", industry:"Healthcare", country:"South Africa", location:"Pretoria, SA", website:"www.capitalhealth.co.za", size:"101-250", status:"Qualified", relationship:"Prospect", value:740000, notes:"Healthcare provider prioritising endpoint security and secure collaboration.", challenges:["Compliance","Endpoint security","Reliability"], services:["Cybersecurity","Managed IT","Cloud"] },
    { id:"cmp-4", initials:"FD", name:"Foodserv Distribution", industry:"Wholesale & Distribution", country:"South Africa", location:"Durban, SA", website:"www.foodserv.co.za", size:"51-100", status:"Engaged", relationship:"Prospect", value:520000, notes:"Regional distributor seeking stronger connectivity and branch automation.", challenges:["Branch connectivity","Automation","Endpoint management"], services:["Networking","Managed IT","Automation"] },
    { id:"cmp-5", initials:"GT", name:"GlobalTech MSP", industry:"IT Services", country:"United Kingdom", location:"London, UK", website:"www.globaltech-msp.co.uk", size:"51-100", status:"New", relationship:"Partner", value:430000, notes:"Potential channel partner for managed service delivery.", challenges:["Partner enablement","Service delivery","Joint sales"], services:["MSP Partnership","Security","Cloud"] }
  ],
  contacts: [
    { id:"con-1", companyId:"cmp-1", name:"Tendai Mokoena", initials:"TM", title:"Chief Operations Officer", email:"tendai@deltamanufacturing.co.za", phone:"+27 11 555 0182", authority:"Primary", status:"Active" },
    { id:"con-2", companyId:"cmp-1", name:"Sarah Mnangagwa", initials:"SM", title:"IT Manager", email:"sarah@deltamanufacturing.co.za", phone:"+27 11 555 0188", authority:"Technical", status:"Active" },
    { id:"con-3", companyId:"cmp-2", name:"Tariro Ncube", initials:"TN", title:"Group Operations Director", email:"tariro@nyatiholdings.com", phone:"+263 24 555 0101", authority:"Primary", status:"Active" },
    { id:"con-4", companyId:"cmp-3", name:"Lerato Maseko", initials:"LM", title:"Chief Information Officer", email:"lerato@capitalhealth.co.za", phone:"+27 12 555 0144", authority:"Primary", status:"Active" }
  ],
  prospects: [
    { id:"pro-1", companyId:"cmp-1", fit:96, status:"Qualified", priority:"High", source:"AI Discovery", assigned:"Thando N.", nextAction:"Discovery meeting", nextDate:"2026-12-18" },
    { id:"pro-2", companyId:"cmp-2", fit:92, status:"New", priority:"High", source:"Market Discovery", assigned:"Liam H.", nextAction:"Initial outreach", nextDate:"2026-12-19" },
    { id:"pro-3", companyId:"cmp-3", fit:89, status:"Qualified", priority:"High", source:"Referral", assigned:"Thando N.", nextAction:"Security assessment", nextDate:"2026-12-20" },
    { id:"pro-4", companyId:"cmp-4", fit:86, status:"Engaged", priority:"Medium", source:"Campaign", assigned:"Mia P.", nextAction:"Send proposal", nextDate:"2026-12-21" },
    { id:"pro-5", companyId:"cmp-5", fit:84, status:"New", priority:"Medium", source:"Partner", assigned:"Liam H.", nextAction:"Partner call", nextDate:"2026-12-22" }
  ],
  opportunities: [
    { id:"opp-1", companyId:"cmp-1", name:"Managed IT Transformation", stage:"Proposal", value:1200000, probability:75, closeDate:"2027-01-30", owner:"Thando N.", services:"Managed IT, M365, Cybersecurity", nextAction:"Present solution" },
    { id:"opp-2", companyId:"cmp-2", name:"Infrastructure Refresh", stage:"Discovery", value:860000, probability:68, closeDate:"2027-02-15", owner:"Liam H.", services:"Infrastructure, M365", nextAction:"Technical discovery" },
    { id:"opp-3", companyId:"cmp-3", name:"Healthcare Security Programme", stage:"Qualified", value:740000, probability:62, closeDate:"2027-02-28", owner:"Thando N.", services:"Cybersecurity, Managed IT", nextAction:"Risk workshop" },
    { id:"opp-4", companyId:"cmp-4", name:"Network Modernisation", stage:"Engaged", value:520000, probability:55, closeDate:"2027-03-10", owner:"Mia P.", services:"Networking, Automation", nextAction:"Site survey" }
  ],
  tasks: [
    { id:"task-1", title:"Follow up with Tendai Mokoena", companyId:"cmp-1", contactId:"con-1", due:"2026-12-17", priority:"High", assigned:"Thando N.", category:"Follow-up", done:false },
    { id:"task-2", title:"Schedule technical discovery", companyId:"cmp-2", contactId:"con-3", due:"2026-12-18", priority:"High", assigned:"Liam H.", category:"Meeting", done:false },
    { id:"task-3", title:"Send security assessment summary", companyId:"cmp-3", contactId:"con-4", due:"2026-12-19", priority:"Medium", assigned:"Thando N.", category:"Outreach", done:true }
  ],
  followups: [
    { id:"fol-1", companyId:"cmp-1", contactId:"con-1", title:"Call regarding proposal timeline", due:"2026-12-17", priority:"High", assigned:"Thando N.", status:"Overdue" },
    { id:"fol-2", companyId:"cmp-2", contactId:"con-3", title:"Confirm infrastructure discovery", due:"2026-12-18", priority:"High", assigned:"Liam H.", status:"Scheduled" },
    { id:"fol-3", companyId:"cmp-4", contactId:null, title:"Branch connectivity follow-up", due:"2026-12-20", priority:"Medium", assigned:"Mia P.", status:"Scheduled" }
  ],
  notes: [
    { id:"note-1", companyId:"cmp-1", text:"Customer confirmed budget range and technical stakeholders.", date:"2026-12-15", user:"Thando N." },
    { id:"note-2", companyId:"cmp-3", text:"Cyber insurance questionnaire identified endpoint gaps.", date:"2026-12-14", user:"Thando N." }
  ],
  communications: [
    { id:"com-1", companyId:"cmp-1", contactId:"con-1", type:"Email", date:"2026-12-15", subject:"Technology partnership discussion", outcome:"Positive reply", user:"Thando N.", campaign:"Executive outreach" },
    { id:"com-2", companyId:"cmp-3", contactId:"con-4", type:"Meeting", date:"2026-12-14", subject:"Cybersecurity requirements review", outcome:"Discovery scheduled", user:"Thando N.", campaign:"Healthcare security" }
  ],
  campaigns: [
    { id:"cam-1", name:"Manufacturing Growth Q1", audience:"Manufacturers", status:"Active", sent:248, opened:172, replied:31, scheduled:"2026-12-18" },
    { id:"cam-2", name:"Healthcare Security 2027", audience:"Healthcare leaders", status:"Draft", sent:0, opened:0, replied:0, scheduled:"2026-01-08" }
  ],
  templates: [
    { id:"tpl-1", name:"Executive Introduction", type:"Email", subject:"Technology partnership discussion", body:"Hello {{contact_name}}, I wanted to connect regarding {{company_name}} and your {{service_name}} requirements." },
    { id:"tpl-2", name:"Discovery Meeting Request", type:"Meeting request", subject:"Discovery session request", body:"Hi {{contact_name}}, could we schedule a 30-minute discovery session for {{company_name}}?" },
    { id:"tpl-3", name:"Quotation Cover Email", type:"Quotation", subject:"Falcon One quotation {{quotation_number}}", body:"Dear {{contact_name}}, please find attached our quotation for {{company_name}}." }
  ],
  products: [
    { id:"prd-1", name:"Managed IT Support", category:"Services", unitPrice:85000, description:"Proactive managed IT support and service desk." },
    { id:"prd-2", name:"Microsoft 365 Modernisation", category:"Services", unitPrice:65000, description:"Tenant optimisation, security and collaboration rollout." },
    { id:"prd-3", name:"Cybersecurity Assessment", category:"Security", unitPrice:48000, description:"Security posture review and remediation roadmap." },
    { id:"prd-4", name:"Cloud Infrastructure Design", category:"Infrastructure", unitPrice:120000, description:"Architecture, migration and implementation design." }
  ],
  quotations: [
    { id:"quo-1", number:"F1-Q-2026-001", companyId:"cmp-1", contactId:"con-1", status:"Submitted", date:"2026-12-10", validUntil:"2027-01-10", subtotal:198000, vat:29700, total:227700, vatRate:15, terms:"30-day payment term", items:[{description:"Managed IT Support",quantity:1,unitPrice:85000,discount:0},{description:"Microsoft 365 Modernisation",quantity:1,unitPrice:65000,discount:0},{description:"Cybersecurity Assessment",quantity:1,unitPrice:48000,discount:0}] },
    { id:"quo-2", number:"F1-Q-2026-002", companyId:"cmp-3", contactId:"con-4", status:"Draft", date:"2026-12-16", validUntil:"2027-01-16", subtotal:48000, vat:7200, total:55200, vatRate:15, terms:"50% deposit, 50% on completion", items:[{description:"Cybersecurity Assessment",quantity:1,unitPrice:48000,discount:0}] }
  ],
  proposals: [
    { id:"prop-1", name:"Delta Manufacturing Transformation Proposal", companyId:"cmp-1", status:"In review", value:1200000, date:"2026-12-12", services:"Managed IT, M365, Cybersecurity" },
    { id:"prop-2", name:"Nyati Infrastructure Modernisation", companyId:"cmp-2", status:"Draft", value:860000, date:"2026-12-15", services:"Infrastructure, M365" }
  ],
  deals: [
    { id:"deal-1", companyId:"cmp-1", name:"Managed IT Transformation", status:"Active negotiation", value:1200000, closeDate:"2027-01-30", owner:"Thando N.", nextStep:"Contract commercial review", outcome:"" },
    { id:"deal-2", companyId:"cmp-4", name:"Network Modernisation", status:"Proposal", value:520000, closeDate:"2027-03-10", owner:"Mia P.", nextStep:"Submit final proposal", outcome:"" }
  ],
  alertStates: {},
  activities: [
    { id:"act-1", companyId:"cmp-1", type:"Prospect created", date:"2026-12-16 09:20", user:"Thando N.", detail:"Delta Manufacturing qualified" },
    { id:"act-2", companyId:"cmp-3", type:"Meeting", date:"2026-12-15 14:10", user:"Thando N.", detail:"Cybersecurity requirements review" },
    { id:"act-3", companyId:"cmp-1", type:"Quotation created", date:"2026-12-10 11:35", user:"Thando N.", detail:"F1-Q-2026-001 submitted" }
  ],
  documents: [],
  referrals: [
    { id:"ref-1", referring:"Mzansi Advisory", companyId:"cmp-3", contact:"Referrer: Sipho Dlamini", date:"2026-12-08", status:"Follow-up" }
  ],
  users: [
    { id:"usr-1", name:"Thando N.", role:"Sales Director", team:"Enterprise", workload:8, status:"Active" },
    { id:"usr-2", name:"Mia P.", role:"Account Executive", team:"SME", workload:6, status:"Active" },
    { id:"usr-3", name:"Liam H.", role:"Sales Executive", team:"Enterprise", workload:5, status:"Active" }
  ],
  industries: [
    { name:"Manufacturing", prospects:428, challenges:"Legacy infrastructure, OT/IT convergence, downtime", trend:"Automation and secure connected operations", services:"Managed IT, OT Security, Automation" },
    { name:"Healthcare", prospects:316, challenges:"Compliance, patient data security, availability", trend:"Cloud-first clinical collaboration", services:"Cybersecurity, M365, Managed IT" },
    { name:"Financial Services", prospects:287, challenges:"Fraud, regulation, resilience", trend:"Zero trust and cloud modernisation", services:"Identity, Security, Compliance" },
    { name:"Wholesale & Distribution", prospects:254, challenges:"Branch connectivity, inventory integration", trend:"Connected supply chains", services:"Networking, Automation, Infrastructure" }
  ],
  saved: ["pro-1","pro-2","pro-3"],
  settings: { currency:"ZAR", vatRate:15, companyName:"Falcon One Technologies", demonstration:true }
};

export function loadStore() {
  try {
    const saved = localStorage.getItem("falcon-one-store");
    return saved ? { ...seed, ...JSON.parse(saved) } : seed;
  } catch { return seed; }
}
