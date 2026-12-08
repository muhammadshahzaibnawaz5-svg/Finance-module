const money = n => 'PKR ' + Number(n).toLocaleString('en-PK');
const safeText = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const state = { page: 'overview', city: 'All cities', query: '', tab: 'All', week: 'This week', period: '2026-12', role: 'officer' };
const nav = [
  ['overview','Overview'],['receivables','Receivables'],['payables','Supplier bills'],
  ['expenses','Expenses'],['job-costing','Job costing'],['commissions','Commissions'],
  ['cash','Cash view'],['budgets','Budgets']
];
const roleNames={officer:'Finance officer',head:'Finance head',director:'Director',other:'Other user · Sara Ahmed'};
const otherNav=[['my-deals','My deals'],['commissions','Commissions']];
const approvalLimit=1000000; // Illustrative preview limit; production value comes from Settings.
const invoices = [
  {id:'INV-2026-1184',name:'Al Noor Textiles',project:'Commercial rooftop · Lahore',city:'Lahore',due:'03 Dec 2026',days:5,total:2480000,paid:1200000,balance:1280000,owner:'Sara Ahmed',status:'Overdue',milestone:'Installation complete',taxLines:[{label:'Tax (illustrative)',amount:80000}]},
  {id:'INV-2026-1171',name:'Hassan Raza',project:'Residential 10 kW · Lahore',city:'Lahore',due:'14 Nov 2026',days:24,total:980000,paid:530000,balance:450000,owner:'Ali Raza',status:'Overdue',milestone:'Equipment delivered',taxLines:[{label:'Tax (illustrative)',amount:30000}]},
  {id:'INV-2026-1128',name:'Greenline Foods',project:'Industrial 80 kW · Karachi',city:'Karachi',due:'16 Sep 2026',days:83,total:1900000,paid:1200000,balance:700000,owner:'Hina Malik',status:'Overdue',milestone:'Final handover',taxLines:[{label:'Tax (illustrative)',amount:100000}]},
  {id:'INV-2026-1207',name:'Ayesha Khan',project:'Residential 8 kW · Lahore',city:'Lahore',due:'18 Dec 2026',days:-10,total:1520000,paid:850000,balance:670000,owner:'Sara Ahmed',status:'Due soon',milestone:'Installation scheduled',taxLines:[{label:'Tax (illustrative)',amount:20000}]},
  {id:'INV-2026-1211',name:'Crescent Paper Mills',project:'Commercial rooftop · Islamabad',city:'Islamabad',due:'29 Dec 2026',days:-21,total:2600000,paid:1600000,balance:1000000,owner:'Usman Tariq',status:'Open',milestone:'Equipment delivered',taxLines:[{label:'Tax (illustrative)',amount:100000}]}
];
const payments=[];
const approvalRequests=[
 {id:'APR-1001',kind:'Supplier payout',subject:'SunVolt Components',source:'BILL-0428',amount:890000,status:'Pending'},
 {id:'APR-1002',kind:'Credit note',subject:'Al Noor Textiles',source:'INV-2026-1184',amount:120000,status:'Pending'},
 {id:'APR-1003',kind:'Write-off',subject:'Hassan Raza',source:'INV-2026-1171',amount:45000,status:'Pending'},
 {id:'APR-1004',kind:'Supplier payout',subject:'High-value project supplier',source:'BILL-DEMO-HIGH',amount:1250000,status:'Pending'}
];
const bills = [
  {id:'BILL-0428',name:'SunVolt Components',city:'Lahore',po:'PO-0918',grn:'GRN-0807',due:'11 Dec 2026',days:3,amount:890000,match:'Matched',approval:'Pending approval',payout:'Unpaid'},
  {id:'BILL-0419',name:'Pak Cable Industries',city:'Karachi',po:'PO-0889',grn:'GRN-0782',due:'15 Dec 2026',days:7,amount:525000,match:'Variance',approval:'On hold',payout:'Unpaid'},
  {id:'BILL-0407',name:'PowerMount Systems',city:'Lahore',po:'PO-0872',grn:'GRN-0760',due:'22 Dec 2026',days:14,amount:645000,match:'Matched',approval:'Approved',payout:'Unpaid'},
  {id:'BILL-0398',name:'ElectroHub Supply',city:'Islamabad',po:'PO-0851',grn:'GRN-0741',due:'03 Jan 2027',days:26,amount:320000,match:'Matched',approval:'Pending approval',payout:'Unpaid'},
  {id:'BILL-0382',name:'SolarEdge Traders',city:'Karachi',po:'PO-0839',grn:'GRN-0730',due:'28 Jan 2027',days:51,amount:410000,match:'Matched',approval:'Approved',payout:'Unpaid'}
];
const expenses = [
  {id:'EXP-0281',name:'Adeel Khan',type:'Site materials',project:'JOB-1024 · Al Noor',city:'Lahore',date:'08 Dec 2026',amount:18600,approval:'Approved',manager:'Site manager · 08 Dec 2026',payout:'Pending finance',receipt:true,teamExpense:true,purchaseRequest:'PR-1042',purchaseSource:'INV-SUP-391',costSource:'Inventory material · JOB-1024',financeRecorded:false,payoutApproval:'Not requested'},
  {id:'EXP-0274',name:'Imran Shah',type:'Fuel',project:'JOB-1024 · Al Noor',city:'Lahore',date:'07 Dec 2026',amount:8500,approval:'Pending manager',payout:'Not paid',receipt:true},
  {id:'EXP-0270',name:'Mariam Qureshi',type:'Site expense',project:'JOB-0983 · Greenline',city:'Karachi',date:'05 Dec 2026',amount:16800,approval:'Approved',payout:'Awaiting payout',receipt:true},
  {id:'EXP-0268',name:'Bilal Khan',type:'Travel',project:'JOB-1051 · Crescent',city:'Islamabad',date:'03 Dec 2026',amount:12400,approval:'Approved',payout:'Paid',receipt:true},
  {id:'EXP-0261',name:'Imran Shah',type:'Fuel',project:'JOB-1024 · Al Noor',city:'Lahore',date:'29 Nov 2026',amount:6200,approval:'Rejected',payout:'Not paid',receipt:true}
];
const jobs = [
  {id:'JOB-1024',name:'Al Noor Textiles',city:'Lahore',type:'Commercial',revenue:6800000,material:3980000,labor:510000,travel:90000,commission:204000,warranty:120000},
  {id:'JOB-0983',name:'Greenline Foods',city:'Karachi',type:'Industrial',revenue:9200000,material:6030000,labor:860000,travel:145000,commission:276000,warranty:220000},
  {id:'JOB-1051',name:'Crescent Paper Mills',city:'Islamabad',type:'Commercial',revenue:5100000,material:3290000,labor:425000,travel:74000,commission:153000,warranty:110000},
  {id:'JOB-1018',name:'Hassan Raza',city:'Lahore',type:'Residential',revenue:1750000,material:1150000,labor:225000,travel:43000,commission:52500,warranty:70000}
];
const commissions = [
  {id:'COM-0188',name:'Sara Ahmed',role:'Sales',deal:'Al Noor Textiles',city:'Lahore',basis:'Paid milestone',amount:42000,payment:'Received',approval:'Pending',status:'Eligible'},
  {id:'COM-0182',name:'Ali Raza',role:'Sales',deal:'Hassan Raza',city:'Lahore',basis:'Won deal',amount:29400,payment:'Pending',approval:'Not requested',status:'Calculated'},
  {id:'COM-0177',name:'Hina Malik',role:'Sales',deal:'Greenline Foods',city:'Karachi',basis:'Paid milestone',amount:57000,payment:'Received',approval:'Approved',status:'Ready for payout'},
  {id:'COM-0162',name:'Usman Tariq',role:'Dealer',deal:'Crescent Paper Mills',city:'Islamabad',basis:'Paid milestone',amount:36000,payment:'Received',approval:'Approved',status:'Paid'}
];
const weeklyCash = [
  {week:'30 Nov – 6 Dec',city:'Lahore',in:1240000,out:680000,expected:780000,forecastOut:420000},
  {week:'7 – 13 Dec',city:'Lahore',in:980000,out:420000,expected:1280000,forecastOut:890000},
  {week:'7 – 13 Dec',city:'Karachi',in:760000,out:515000,expected:700000,forecastOut:525000},
  {week:'7 – 13 Dec',city:'Islamabad',in:460000,out:230000,expected:310000,forecastOut:320000},
  {week:'14 – 20 Dec',city:'Lahore',in:0,out:0,expected:1120000,forecastOut:645000},
  {week:'21 – 27 Dec',city:'Karachi',in:0,out:0,expected:460000,forecastOut:310000}
];
const budgets = [
  {name:'Operations',city:'Lahore',budget:900000,actual:738000},
  {name:'Field service',city:'Karachi',budget:500000,actual:514000},
  {name:'Sales travel',city:'Lahore',budget:180000,actual:112000},
  {name:'Installation',city:'Islamabad',budget:700000,actual:488000}
];
const prototypeDataKey='delta-finance-workflow-v1';
const teamExpenseSample=expenses[0];
try {
 const saved=JSON.parse(localStorage.getItem(prototypeDataKey)||'null');
 if(saved){
  for(const [key,rows] of [['invoices',invoices],['payments',payments],['bills',bills],['expenses',expenses],['approvalRequests',approvalRequests]]){
   if(Array.isArray(saved[key])) rows.splice(0,rows.length,...saved[key]);
  }
 }
} catch(error){ console.warn('Prototype data could not be restored.',error); }
function savePrototype(){localStorage.setItem(prototypeDataKey,JSON.stringify({invoices,payments,bills,expenses,approvalRequests}))}
// Existing browser saves predate the Team Expenses sample; add it once without resetting their records.
if(!expenses.some(x=>x.id===teamExpenseSample.id)){expenses.unshift(teamExpenseSample);savePrototype()}
const invoiceStatus=invoice=>invoice.balance<=0?'Paid':invoice.days>0?'Overdue':invoice.days>=-14?'Due soon':'Open';
const openInvoices=()=>invoices.filter(x=>x.balance>0);
const officer=()=>state.role==='officer';
const manager=()=>state.role==='head'||state.role==='director';
const visibleNav=()=>state.role==='other'?otherNav:manager()?[...nav,['approvals','Approvals']]:nav;
const roleCommissionRows=()=>state.role==='other'?commissions.filter(x=>x.name==='Sara Ahmed'&&(state.city==='All cities'||x.city===state.city)):cityRows(commissions);
const periodMonths = {'2026-12':'December 2026','2026-11':'November 2026','2026-10':'October 2026'};
const monthlyCollections = {
 '2026-12':{Lahore:1720000,Karachi:1120000,Islamabad:600000},
 '2026-11':{Lahore:1450000,Karachi:980000,Islamabad:430000},
 '2026-10':{Lahore:1310000,Karachi:870000,Islamabad:470000}
};
const collectionTargets = {
 '2026-12':{Lahore:2200000,Karachi:1500000,Islamabad:800000},
 '2026-11':{Lahore:2000000,Karachi:1400000,Islamabad:700000},
 '2026-10':{Lahore:1900000,Karachi:1300000,Islamabad:700000}
};
const sum = (rows,key) => rows.reduce((a,r)=>a+r[key],0);
const cityRows = rows => state.city==='All cities' ? rows : rows.filter(r=>r.city===state.city);
const queryRows = rows => rows.filter(r=>Object.values(r).join(' ').toLowerCase().includes(state.query.toLowerCase()));
const badge = value => `<span class="badge ${/Overdue|Variance|Rejected|On hold|Not paid|Below 20%|100%/.test(value)?'red':/Matched|Approved|Paid|Received/.test(value)?'green':/Pending|Due soon|Due in|Eligible|Ready|Awaiting|80%/.test(value)?'orange':'gray'}">${value}</span>`;
const header = (title,subtitle,actions='') => `<div class="page-header"><div><p class="eyebrow">Finance / ${title}</p><h1 class="page-title">${title}</h1></div><div class="header-actions">${actions}</div></div>`;
const cityFilter = () => `<select class="filter-select" id="cityFilter" aria-label="Filter city"><option>All cities</option>${['Lahore','Karachi','Islamabad'].map(c=>`<option ${state.city===c?'selected':''}>${c}</option>`).join('')}</select>`;
const periodFilter = () => `<select class="filter-select" id="periodFilter" aria-label="Collection month">${Object.entries(periodMonths).map(([value,label])=>`<option value="${value}" ${state.period===value?'selected':''}>${label}</option>`).join('')}</select>`;
const search = placeholder => `<input class="filter-input" id="searchInput" type="search" placeholder="${placeholder}" value="${state.query}" aria-label="Search records">`;
const table = (heads,rows) => {
 const labeled=rows.map(row=>{let column=0;return row.replace(/<td(\s|>)/g,(_,end)=>`<td data-label="${heads[column++]?.[0]||'Action'}"${end}`)});
 return `<div class="panel table-wrap"><table class="data-table"><thead><tr>${heads.map(h=>`<th class="${h[1]||''}">${h[0]}</th>`).join('')}</tr></thead><tbody>${rows.length?labeled.join(''):`<tr><td colspan="${heads.length}" class="empty">No records match these filters.</td></tr>`}</tbody></table></div>`;
};
const metric = (label,value,note,page,warn=false) => `<button class="metric ${warn?'warn':''}" data-page="${page}"><span class="metric-label">${label}</span><strong class="metric-value">${value}</strong><span class="metric-note ${warn?'negative':''}">${note}</span></button>`;
const cost = j => j.material+j.labor+j.travel+j.commission+j.warranty;
const margin = j => Math.round((j.revenue-cost(j))/j.revenue*100);
const action = (label,id,kind='detail') => `<button class="row-action" data-${kind}="${id}">${label}</button>`;

const invoiceTaxBreakdown = invoice => {
 const taxTotal=sum(invoice.taxLines,'amount');
 return `<section class="invoice-tax" aria-label="Invoice tax lines"><h3>Invoice tax lines</h3><div class="tax-row"><span>Subtotal before tax</span><strong>${money(invoice.total-taxTotal)}</strong></div>${invoice.taxLines.map(line=>`<div class="tax-row"><span>${line.label}</span><strong>${money(line.amount)}</strong></div>`).join('')}<div class="tax-row total"><span>Invoice total</span><strong>${money(invoice.total)}</strong></div></section>`;
};

const notificationStorageKey='delta-finance-read-notifications';
const readNotifications=new Set(JSON.parse(localStorage.getItem(notificationStorageKey)||'[]'));
function notifications(allCities=false){
 const inScope=rows=>allCities?rows:cityRows(rows);
 const overdue=inScope(invoices).filter(x=>x.balance>0&&x.days>0).map(x=>({key:`invoice:${x.id}`,kind:'overdue',title:`${x.name} · invoice overdue`,detail:`${x.id} · ${x.days} days overdue · ${x.owner} + Finance`,badge:'Overdue',id:x.id}));
 const upcoming=inScope(invoices).filter(x=>x.balance>0&&x.days<=0&&x.days>=-7).map(x=>({key:`invoice-due:${x.id}`,kind:'due',title:`${x.name} · invoice due soon`,detail:`${x.id} · Due ${x.due}`,badge:'Due soon',id:x.id}));
 const dueBills=inScope(bills).filter(x=>x.days>0&&x.days<=7&&x.payout!=='Paid').map(x=>({key:`bill:${x.id}`,kind:'due',title:`${x.name} · supplier bill due soon`,detail:`${x.id} · Due ${x.due}`,badge:`Due in ${x.days} days`,id:x.id}));
 const lowMargins=inScope(jobs).filter(x=>margin(x)<20).map(x=>({key:`margin:${x.id}`,kind:'overdue',title:`${x.name} · margin below threshold`,detail:`${x.id} · ${margin(x)}% margin, below 20%`,badge:'Below 20%',id:x.id}));
 const budgetAlerts=inScope(budgets).filter(x=>x.actual/x.budget>=.8).map(x=>({key:`budget:${x.city}:${x.name}`,kind:x.actual>=x.budget?'overdue':'due',title:`${x.name} · budget threshold`,detail:`${x.city} · ${Math.round(x.actual/x.budget*100)}% of monthly budget used`,badge:x.actual>=x.budget?'100%':'80%',page:'budgets'}));
 return [...overdue,...upcoming,...dueBills,...lowMargins,...budgetAlerts];
}
function markNotificationsRead(keys){keys.forEach(key=>readNotifications.add(key));localStorage.setItem(notificationStorageKey,JSON.stringify([...readNotifications]));renderNotifications()}
function renderNotifications(){
 const items=notifications();
 const unread=items.filter(item=>!readNotifications.has(item.key)).length;
 const count=document.getElementById('notificationCount');
 count.textContent=unread;
 count.hidden=unread===0;
 document.getElementById('notificationButton').setAttribute('aria-label',`Notifications, ${unread} unread`);
 document.getElementById('notificationSummary').textContent=unread?`${unread} unread · ${items.length} total`:`All caught up · ${items.length} total`;
 document.getElementById('notificationReadAll').disabled=unread===0;
 document.getElementById('notificationList').innerHTML=items.map(item=>`<button class="notification-item ${readNotifications.has(item.key)?'is-read':''}" type="button" data-notification-key="${item.key}" ${item.id?`data-notification-detail="${item.id}"`:`data-notification-page="${item.page}"`}><span class="notification-marker ${item.kind}"></span><span class="notification-copy"><strong>${item.title}</strong><small>${item.detail}</small></span>${badge(item.badge)}</button>`).join('') || '<p class="notification-empty">No alerts for this city.</p>';
}
function closeNotifications(){document.getElementById('notificationPanel').hidden=true;document.getElementById('notificationButton').setAttribute('aria-expanded','false')}
function toggleNotifications(){const panel=document.getElementById('notificationPanel');panel.hidden=!panel.hidden;document.getElementById('notificationButton').setAttribute('aria-expanded',String(!panel.hidden))}

function overview(){
 const inv=cityRows(invoices), due=inv.filter(x=>x.balance>0&&x.days>0), bl=cityRows(bills), j=cityRows(jobs);
 const top=[...due].sort((a,b)=>b.balance-a.balance).slice(0,3);
 const periodCollections=monthlyCollections[state.period], periodTargets=collectionTargets[state.period];
 const recorded=payments.filter(p=>p.date.startsWith(state.period)).filter(p=>state.city==='All cities'||invoices.find(x=>x.id===p.invoiceId)?.city===state.city);
 const collection=(state.city==='All cities'?Object.values(periodCollections).reduce((a,b)=>a+b,0):periodCollections[state.city])+sum(recorded,'amount');
 const target=state.city==='All cities'?Object.values(periodTargets).reduce((a,b)=>a+b,0):periodTargets[state.city];
 const commissionRows=cityRows(commissions);
 const commissionDue=sum(commissionRows.filter(x=>['Eligible','Ready for payout'].includes(x.status)),'amount');
 const commissionPaid=sum(commissionRows.filter(x=>x.status==='Paid'),'amount');
 return header('Overview','Money coming in, upcoming payouts and project profitability.',`${periodFilter()}${cityFilter()}`)+
 `<div class="metrics">${metric('Total receivable',money(sum(inv,'balance')),'Across open invoices','receivables')}${metric('Overdue amount',money(sum(due,'balance')),`${due.length} overdue alerts`,'receivables',true)}${metric('Payables due this week',money(sum(bl.filter(x=>x.days<=7),'amount')),`${bl.filter(x=>x.days>0&&x.days<=7&&x.payout!=='Paid').length} before-due alerts`,'payables')}${metric('Collection · '+periodMonths[state.period],money(collection),`Target: ${money(target)} · ${Math.round(collection/target*100)}%`,'receivables')}</div>`+
 `<div class="overview-grid"><div class="stack"><section class="panel"><div class="panel-head compact"><h2>Collection follow-up</h2><button class="text-link" data-page="receivables">View all receivables</button></div><div class="mini-list">${top.map(x=>`<div class="mini-row"><div><strong>${x.name}</strong></div><div class="right"><span class="amount">${money(x.balance)}</span><small>${action('View invoice',x.id)}</small></div></div>`).join('')}</div></section><section class="panel"><div class="panel-head compact"><h2>Project margin</h2><button class="text-link" data-page="job-costing">View job costing</button></div><div class="mini-list">${j.slice(0,3).map(x=>`<div class="mini-row"><div><strong>${x.name}</strong></div><div class="right"><strong>${margin(x)}% margin</strong><small>${action('Breakdown',x.id)}</small></div></div>`).join('')}</div></section></div><div class="stack"><section class="panel"><div class="panel-head compact"><h2>Payment approvals</h2><button class="text-link" data-page="payables">View bills</button></div><div class="mini-list">${bl.slice(0,3).map(x=>`<div class="mini-row"><div><strong>${x.name}</strong></div><div class="right"><span class="amount">${money(x.amount)}</span><small>${action('Review bill',x.id)}</small></div></div>`).join('')}</div></section><section class="panel panel-pad"><div class="panel-head compact" style="padding:0 0 15px"><h2>Commission snapshot</h2><button class="text-link" data-page="commissions">View all</button></div><div class="mini-row"><div><strong>Eligible / due</strong></div><div class="right"><strong>${money(commissionDue)}</strong><small><button class="row-action" data-snapshot="due">View details</button></small></div></div><div class="mini-row"><div><strong>Paid</strong></div><div class="right"><strong>${money(commissionPaid)}</strong><small><button class="row-action" data-snapshot="paid">View details</button></small></div></div></section></div></div>`+
 `<div class="section-row"><h2>Cash at a glance</h2><button class="text-link" data-page="cash">Open cash view</button></div>${cashChart()}`;
}
function cashChart(){const rows=cityRows(weeklyCash).filter(x=>x.in||x.out).slice(0,4),max=Math.max(...rows.flatMap(x=>[x.in,x.out]),1);return `<section class="panel panel-pad"><div class="cash-bars">${rows.map(x=>`<div class="cash-group"><div class="cash-pair"><div class="cash-bar" title="Cash in ${money(x.in)}" style="height:${Math.max(4,x.in/max*130)}px"></div><div class="cash-bar out" title="Cash out ${money(x.out)}" style="height:${Math.max(4,x.out/max*130)}px"></div></div><small>${x.city}<br>${x.week}</small></div>`).join('')}</div><div class="legend"><span><i></i>Actual cash in</span><span class="out"><i></i>Actual cash out</span></div></section>`}
function ageingBuckets(){
 const overdue=cityRows(invoices).filter(x=>x.balance>0&&x.days>0);
 const total=sum(overdue,'balance');
 const groups=[['0–30 days',1,30],['31–60 days',31,60],['61–90 days',61,90],['Over 90 days',91,Infinity]];
 const buckets=groups.map(([label,min,max],index)=>{const records=overdue.filter(x=>x.days>=min&&x.days<=max);const balance=sum(records,'balance');return {label,balance,count:records.length,share:total?balance/total*100:0,index}});
 return `<section class="panel age-panel" aria-label="Receivables ageing"><div class="age-distribution" role="img" aria-label="Overdue balance by age range: ${buckets.map(x=>`${x.label} ${Math.round(x.share)}%`).join(', ')}">${buckets.filter(x=>x.balance).map(x=>`<span class="age-segment age-tone-${x.index}" style="width:${x.share}%" aria-hidden="true"></span>`).join('')}</div><div class="age-breakdown">${buckets.map(x=>`<div class="age-detail ${x.balance?'':'is-empty'}"><div class="age-detail-head"><span class="age-dot age-tone-${x.index}"></span><span>${x.label}</span><span class="age-share">${Math.round(x.share)}%</span></div><strong>${money(x.balance)}</strong><small>${x.count} ${x.count===1?'invoice':'invoices'}</small></div>`).join('')}</div></section>`;
}
function receivables(){
 let scoped=cityRows(invoices), rows=queryRows(scoped);
 if(state.tab==='All')rows=rows.filter(x=>x.balance>0);
 if(state.tab==='Overdue')rows=rows.filter(x=>x.balance>0&&x.days>0);
 if(state.tab==='Upcoming')rows=rows.filter(x=>x.balance>0&&x.days<=0);
 if(state.tab==='Paid')rows=rows.filter(x=>x.balance===0);
 const overdue=scoped.filter(x=>x.balance>0&&x.days>0);
 const pending=scoped.filter(x=>x.balance>0);
 const recordable=pending.filter(x=>!payments.some(p=>p.invoiceId===x.id));
 return header('Receivables','',officer()?`<button class="btn primary" data-form="payment" ${recordable.length?'':'disabled'}>+ Record payment</button>`:'')+`<div class="metrics">${metric('Open balance',money(sum(pending,'balance')),'After allocated payments','receivables')}${metric('Overdue',money(sum(overdue,'balance')),'Requires collection action','receivables',true)}${metric('Due in 30 days',money(sum(pending.filter(x=>x.days<=0),'balance')),'Upcoming invoice balances','receivables')}${metric('Customer credit',money(62000),'Unapplied · tracked separately','receivables')}</div><div class="section-row"><h2>Ageing overview</h2></div>${ageingBuckets()}<div class="section-row"><h2>Customer invoices</h2>${officer()?`<button class="text-link" id="newMilestone" ${invoices.some(x=>x.id==='INV-2026-1220')?'disabled':''}>${invoices.some(x=>x.id==='INV-2026-1220')?'Demo milestone received':'Simulate invoice from Quotation/Payments'}</button>`:''}</div><div class="tabs">${['All','Overdue','Upcoming','Paid'].map(x=>`<button class="tab ${state.tab===x?'active':''}" data-tab="${x}">${x}</button>`).join('')}</div><div class="toolbar">${search('Search customer or invoice')}${cityFilter()}<span class="spacer"></span><span class="inline-muted">${rows.length} invoices</span></div>`+table([['Customer'],['Due date'],['Owner'],['Status'],['Balance','num'],['Actions']],rows.map(x=>`<tr><td><span class="primary-cell">${x.name}</span></td><td>${x.due}</td><td>${x.owner}</td><td>${badge(invoiceStatus(x))}</td><td class="num amount">${money(x.balance)}</td><td class="invoice-actions">${action('View',x.id)}${officer()&&x.balance>0?(payments.some(p=>p.invoiceId===x.id)?'<span class="inline-muted">Nothing to record</span>':`<button class="row-action" data-form="payment" data-invoice="${x.id}">Record payment</button>`):''}</td></tr>`));
}
function payables(){let rows=queryRows(cityRows(bills));if(state.tab==='7 days')rows=rows.filter(x=>x.days<=7);if(state.tab==='30 days')rows=rows.filter(x=>x.days<=30);if(state.tab==='60 days')rows=rows.filter(x=>x.days<=60);return header('Supplier bills','Review purchase matches, approve payouts and monitor what is due.',officer()?`<button class="btn primary" data-form="bill">+ Add supplier bill</button>`:``)+`<div class="metrics">${metric('Due in 7 days',money(sum(cityRows(bills).filter(x=>x.days<=7),'amount')),'Unpaid bills','payables')}${metric('Due in 30 days',money(sum(cityRows(bills).filter(x=>x.days<=30),'amount')),'Includes next 7 days','payables')}${metric('Due in 60 days',money(sum(cityRows(bills).filter(x=>x.days<=60),'amount')),'Includes next 30 days','payables')}${metric('Match exceptions',String(cityRows(bills).filter(x=>x.match==='Variance').length),'Requires variance review','payables',true)}</div><div class="section-row"><h2>Bills and approvals</h2></div><div class="tabs">${['All','7 days','30 days','60 days'].map(x=>`<button class="tab ${state.tab===x?'active':''}" data-tab="${x}">${x}</button>`).join('')}</div><div class="toolbar">${search('Search supplier or bill')}${cityFilter()}<span class="spacer"></span><span class="inline-muted">${rows.length} bills</span></div>`+table([['Supplier'],['Due date'],['PO'],['Match'],['Approval'],['Payable','num'],['']],rows.map(x=>`<tr><td><span class="primary-cell">${x.name}</span></td><td>${x.due}</td><td>${x.po}</td><td>${badge(x.match)}</td><td>${badge(x.approval)}</td><td class="num amount">${money(x.amount)}</td><td>${action('Review',x.id)}</td></tr>`));}
function jobCosting(){let rows=queryRows(cityRows(jobs));const lowMarginCount=cityRows(jobs).filter(j=>margin(j)<20).length;return header('Job costing','Revenue, five linked cost categories, profit and margin by project.')+`<div class="metrics">${metric('Project revenue',money(sum(cityRows(jobs),'revenue')),'Recognized basis · sample','job-costing')}${metric('Total cost',money(cityRows(jobs).reduce((a,j)=>a+cost(j),0)),'Material, labor, travel, commission, warranty','job-costing')}${metric('Project profit',money(cityRows(jobs).reduce((a,j)=>a+j.revenue-cost(j),0)),'Revenue less linked costs','job-costing')}${metric('Projects below 20% margin',String(lowMarginCount),lowMarginCount+' project'+(lowMarginCount===1?'':'s')+' below threshold','job-costing',true)}</div><div class="section-row"><h2>Profit by project</h2></div><div class="toolbar">${search('Search project or customer')}${cityFilter()}</div>`+table([['Project / customer'],['City'],['Revenue','num'],['Total cost','num'],['Profit','num'],['Margin','num'],['']],rows.map(x=>`<tr><td><span class="primary-cell">${x.name}</span></td><td>${x.city}</td><td class="num">${money(x.revenue)}</td><td class="num">${money(cost(x))}</td><td class="num amount">${money(x.revenue-cost(x))}</td><td class="num">${badge(margin(x)+'%')}</td><td>${action('Breakdown',x.id)}</td></tr>`));}
function commissionView(){let rows=queryRows(roleCommissionRows());return header('Commissions','Calculated earnings, payment eligibility, approval and disbursement.',`<button class="btn" id="rulesButton">View rule stages</button>`)+`<div class="metrics">${metric('Calculated',money(sum(roleCommissionRows().filter(x=>x.status==='Calculated'),'amount')),'Customer payment pending','commissions')}${metric('Eligible / due',money(sum(roleCommissionRows().filter(x=>['Eligible','Ready for payout'].includes(x.status)),'amount')),'Unpaid earnings','commissions')}${metric('Ready for payout',money(sum(roleCommissionRows().filter(x=>x.status==='Ready for payout'),'amount')),'Approval recorded','commissions')}${metric('Paid',money(sum(roleCommissionRows().filter(x=>x.status==='Paid'),'amount')),'Disbursement recorded','commissions')}</div><div class="section-row"><h2>Commission entries</h2></div><div class="toolbar">${search('Search person or deal')}${cityFilter()}</div>`+table([['Person'],['Deal'],['Basis'],['Customer payment'],['Approval'],['Status'],['Amount','num'],['']],rows.map(x=>`<tr><td><span class="primary-cell">${x.name}</span></td><td>${x.deal}</td><td>${x.basis}</td><td>${badge(x.payment)}</td><td>${badge(x.approval)}</td><td>${badge(x.status)}</td><td class="num amount">${money(x.amount)}</td><td>${action('View',x.id)}</td></tr>`));}
function cashView(){let rows=queryRows(cityRows(weeklyCash));return header('Cash view','Actual receipts and payouts alongside expected cash by week and city.',`${cityFilter()}`)+`${cashChart()}<div class="section-row"><h2>Weekly movements</h2></div><div class="toolbar">${search('Search week or city')}</div>`+table([['Week'],['City'],['Actual cash in','num'],['Actual cash out','num'],['Net actual','num'],['Expected receipts','num'],['Forecast outflow','num'],['']],rows.map(x=>`<tr><td><span class="primary-cell">${x.week}</span></td><td>${x.city}</td><td class="num">${money(x.in)}</td><td class="num">${money(x.out)}</td><td class="num amount">${money(x.in-x.out)}</td><td class="num">${money(x.expected)}</td><td class="num">${money(x.forecastOut)}</td><td>${action('Sources','CASH-'+weeklyCash.indexOf(x))}</td></tr>`));}
function budgetView(){let rows=queryRows(cityRows(budgets));return header('Budgets','Optional monthly spending limits by department and city.',`${cityFilter()}`)+`<section class="panel panel-pad"><h2 class="section-heading">Department budgets</h2>${rows.map(x=>{let pct=Math.round(x.actual/x.budget*100);return `<div class="budget-row"><div class="budget-top"><strong>${x.name} <span class="inline-muted">· ${x.city}</span></strong>${badge(pct>=100?'100%':pct>=80?'80%':'On track')}</div><div class="bar-track"><div class="bar-fill" style="width:${Math.min(pct,100)}%;background:${pct>=100?'var(--red)':'var(--orange)'}"></div></div><div class="progress-line"><span>${money(x.actual)} spent</span><span>${pct}% of ${money(x.budget)}</span></div></div>`}).join('')}</section>`;}
const views={overview,receivables,payables,expenses:expensesWithTeam,'job-costing':jobCosting,commissions:commissionView,cash:cashView,budgets:budgetView};
function expensesWithTeam(){
 let rows=queryRows(cityRows(expenses));
 if(state.tab==='Team Expenses')rows=rows.filter(x=>x.teamExpense);
 const scoped=cityRows(expenses);
 return header('Expenses','',officer()?`<button class="btn primary" data-form="expense">+ Submit expense</button>`:'')+
 `<div class="metrics">${metric('Awaiting manager',String(scoped.filter(x=>x.approval==='Pending manager').length),'Receipt-backed claims','expenses')}${metric('Approved, unpaid',money(sum(scoped.filter(x=>x.payout==='Awaiting payout'||x.payout==='Pending finance'||x.payout==='Awaiting approval'||x.payout==='Pending repayment'),'amount')),'Payout remains separate','expenses')}${metric('Paid this period',money(sum(scoped.filter(x=>x.payout==='Paid'),'amount')),'Recorded disbursement','expenses')}${metric('Rejected claims',String(scoped.filter(x=>x.approval==='Rejected').length),'Review with claimant','expenses',true)}</div>`+
 `<div class="section-row"><h2>Expense claims</h2></div><div class="tabs">${['All','Team Expenses'].map(x=>`<button class="tab ${state.tab===x?'active':''}" data-tab="${x}">${x}</button>`).join('')}</div><div class="toolbar">${search('Search claimant, project or purchase request')}${cityFilter()}<span class="spacer"></span><span class="inline-muted">${rows.length} claims</span></div>`+
 table([['Claimant'],['Type'],['Project'],['Manager decision'],['Repayment'],['Amount','num'],['']],rows.map(x=>`<tr><td><span class="primary-cell">${x.name}</span></td><td>${x.teamExpense?'<span class="badge orange">Team Expense</span>':x.type}</td><td>${x.project}</td><td>${badge(x.approval)}</td><td>${badge(x.payout)}</td><td class="num amount">${money(x.amount)}</td><td>${action('View',x.id)}</td></tr>`));
}
function myDeals(){
 const rows=invoices.filter(x=>x.owner==='Sara Ahmed');
 return header('My deals','')+`<section class="panel"><div class="panel-head compact"><h2>Payment status of my deals</h2></div><div class="mini-list">${rows.map(x=>`<div class="mini-row"><div><strong>${x.name}</strong><small>${x.project} · ${x.milestone}</small></div>${badge(invoiceStatus(x))}</div>`).join('')}</div></section>`;
}
function approvalsView(){
 const rows=queryRows(approvalRequests);
 return header('Approvals','')+`<div class="info-strip">Illustrative preview limit: Finance head up to ${money(approvalLimit)}; Director handles requests above this amount. Production limits come from Settings.</div><div class="toolbar">${search('Search approval request')}</div>`+table([['Request'],['Type'],['Subject'],['Source'],['Amount','num'],['Status'],['Decision']],rows.map(x=>`<tr><td class="primary-cell">${x.id}</td><td>${x.kind}</td><td>${x.subject}</td><td>${x.source}</td><td class="num">${money(x.amount)}</td><td>${badge(x.status)}</td><td>${x.status==='Pending'?`<button class="btn small primary" data-approve="${x.id}" ${state.role==='head'&&x.amount>approvalLimit?'disabled title="Director approval required"':''}>Approve</button>`:'—'}</td></tr>`));
}
views['my-deals']=myDeals;views.approvals=approvalsView;
function render(){
 const items=visibleNav();
 if(!items.some(([id])=>id===state.page))state.page=state.role==='other'?'my-deals':'overview';
 document.getElementById('navigation').innerHTML='<button class="nav-link active" data-page="'+(state.role==='other'?'my-deals':'overview')+'" aria-current="page">Finance</button>';
 document.getElementById('breadcrumbPage').textContent=items.find(x=>x[0]===state.page)?.[1]||'Overview';
 document.getElementById('profileName').textContent=roleNames[state.role];
 document.getElementById('profileAvatar').textContent=state.role==='officer'?'FO':state.role==='head'?'FH':state.role==='director'?'DR':'SA';
 document.getElementById('profileTrigger').setAttribute('aria-label',`Switch preview role. Current: ${roleNames[state.role]}`);
 document.querySelectorAll('#profileMenu [data-role]').forEach(button=>{button.classList.toggle('active',button.dataset.role===state.role);button.setAttribute('aria-pressed',button.dataset.role===state.role?'true':'false')});
 document.getElementById('workspaceLabel').textContent=state.role==='other'?'My deals · Sara Ahmed':`Finance workspace · ${roleNames[state.role]}`;
 document.querySelector('.notification-wrap').hidden=state.role==='other';
 document.getElementById('app').innerHTML=`<nav class="finance-tabs" aria-label="Finance sections">${items.map(([id,name])=>`<button class="finance-tab ${state.page===id?'active':''}" data-page="${id}" ${state.page===id?'aria-current="page"':''}>${name}</button>`).join('')}</nav>${views[state.page]()}`;
 if(state.role!=='other')renderNotifications();
 closeSidebar();
 const tabBar=document.querySelector('.finance-tabs'),activeTab=tabBar.querySelector('.active');
 tabBar.scrollLeft=activeTab.offsetLeft-tabBar.offsetLeft-12;
}
function openSidebar(){document.getElementById('sidebar').classList.add('open');document.getElementById('sidebarScrim').hidden=false;document.getElementById('menuToggle').setAttribute('aria-expanded','true');document.body.classList.add('nav-open')}
function closeSidebar(){document.getElementById('sidebar').classList.remove('open');document.getElementById('sidebarScrim').hidden=true;document.getElementById('menuToggle').setAttribute('aria-expanded','false');document.body.classList.remove('nav-open');closeRoleMenu()}
function navigate(page){closeNotifications();state.page=page;state.query='';state.tab='All';render();window.scrollTo({top:0,behavior:'smooth'})}
function closeRoleMenu(){document.getElementById('profileMenu').hidden=true;document.getElementById('profileTrigger').setAttribute('aria-expanded','false')}
function switchRole(role){if(!roleNames[role])return;state.role=role;state.page=role==='other'?'my-deals':'overview';state.city='All cities';state.query='';state.tab='All';closeRoleMenu();closeNotifications();closeModal();render()}
function showToast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>el.classList.remove('show'),3500)}
function modal(title,subtitle,body){document.getElementById('modalTitle').textContent=title;document.getElementById('modalSubtitle').textContent=subtitle;document.getElementById('modalBody').innerHTML=body;document.getElementById('modalBackdrop').hidden=false;document.body.style.overflow='hidden';document.getElementById('modalClose').focus()}
function closeModal(){document.getElementById('modalBackdrop').hidden=true;document.body.style.overflow=''}
function snapshotDetail(type){
 const due=type==='due';
 const rows=cityRows(commissions).filter(x=>due?['Eligible','Ready for payout'].includes(x.status):x.status==='Paid');
 const title=due?'Eligible / due commissions':'Paid commissions';
 const explanation=due?'Customer payment has been received. These commissions still need payout or approval.':'These commissions have a recorded disbursement.';
 modal(title,`${rows.length} commission ${rows.length===1?'entry':'entries'} · ${money(sum(rows,'amount'))}`,`<div class="modal-content"><p class="helper">${explanation}</p><div class="mini-list">${rows.map(x=>`<div class="mini-row"><div><strong>${x.name}</strong><small>${x.role} · ${x.deal} · ${x.status}</small></div>${action('View',x.id)}</div>`).join('')||'<p class="helper">No commission entries in this city.</p>'}</div></div><div class="modal-actions"><button class="btn" data-close>Close</button></div>`);
}
function detail(id){
 closeNotifications();
 const invoice=invoices.find(x=>x.id===id);
 if(invoice&&state.role!=='other'){
  const history=payments.filter(x=>x.invoiceId===id);
  const opening=invoice.paid-sum(history,'amount');
  modal(invoice.name,`${invoice.id} · ${invoice.project}`,`<div class="modal-content"><div class="detail-grid">${[['Invoice balance',money(invoice.balance)],['Invoice total',money(invoice.total)],['Allocated payments',money(invoice.paid)],['Due date',invoice.due],['Due status',invoiceStatus(invoice)],['Milestone',invoice.milestone],['Collection owner',invoice.owner]].map(a=>`<div class="detail-item"><small>${a[0]}</small><strong>${a[1]}</strong></div>`).join('')}</div>${invoiceTaxBreakdown(invoice)}<div class="divider"></div><h3>Record history</h3><ul class="timeline"><li><strong>Issued invoice</strong><small>From Quotation/Payments · ${invoice.id}</small></li>${opening>0?`<li><strong>Opening sample allocation</strong><small>${money(opening)}</small></li>`:''}${history.map(p=>`<li><strong>${money(p.amount)} received</strong><small>${p.date} · ${p.method} · ${p.reference}</small></li>`).join('')}<li><strong>${invoice.balance===0?'Paid in full':'Balance open'}</strong><small>${money(invoice.balance)} remains due</small></li></ul></div><div class="modal-actions"><button class="btn" data-close>Close</button>${officer()&&invoice.balance>0?(history.length?'<span class="inline-muted">Nothing to record for this invoice</span>':`<button class="btn primary" data-form="payment" data-invoice="${invoice.id}">Record payment</button>`):''}</div>`);return;
 }
 if(state.role==='other'){
  const own=commissions.find(x=>x.id===id&&x.name==='Sara Ahmed');if(!own)return;
  modal(own.name,own.deal,`<div class="modal-content"><div class="detail-grid">${[['Calculated earning',money(own.amount)],['Role',own.role],['Customer payment',own.payment],['Approval',own.approval],['Status',own.status]].map(a=>`<div class="detail-item"><small>${a[0]}</small><strong>${a[1]}</strong></div>`).join('')}</div></div><div class="modal-actions"><button class="btn" data-close>Close</button></div>`);return;
 }
 const team=expenses.find(x=>x.id===id&&x.teamExpense);
 if(team){
  const fields=[['Claimant',team.name],['Expense type',team.type],['Project',team.project],['Purchase request',team.purchaseRequest],['Purchase evidence',team.purchaseSource],['Amount paid personally',money(team.amount)],['Receipt photo',team.receipt?'Attached in source claim':'Missing'],['Manager decision',team.approval],['Manager approval',team.manager],['Finance record',team.financeRecorded?'Recorded':'Not recorded'],['Payout approval',team.payoutApproval],['Repayment',team.payout]];
  modal('Team Expense · '+team.name,`${team.id} · ${team.project}`,`<div class="modal-content"><div class="detail-grid">${fields.map(([label,value])=>`<div class="detail-item"><small>${label}</small><strong>${value}</strong></div>`).join('')}</div><div class="callout">Project cost source: ${team.costSource}. Repaying the team member settles the claim; it does not add this purchase to project cost again.</div>${team.payout==='Paid'?`<div class="divider"></div><div class="detail-item"><small>Repayment record</small><strong>${team.paidDate} · ${team.paidMethod} · ${team.paidReference}</strong></div>`:''}</div><div class="modal-actions"><button class="btn" data-close>Close</button>${officer()&&team.approval==='Approved'&&!team.financeRecorded?`<button class="btn primary" data-team-record="${team.id}">Record in Finance</button>`:''}${officer()&&team.financeRecorded&&team.payoutApproval==='Approved'&&team.payout!=='Paid'?`<button class="btn primary" data-team-pay="${team.id}">Record repayment</button>`:''}</div>`);return;
 }
 let x=bills.find(r=>r.id===id);if(x){modal(x.name,`${x.id} · Due ${x.due}`,`<div class="modal-content"><div class="detail-grid">${[['Bill amount',money(x.amount)],['City',x.city],['Purchase order',x.po],['Goods receipt',x.grn],['Three-way match',x.match],['Approval',x.approval],['Payout',x.payout]].map(a=>`<div class="detail-item"><small>${a[0]}</small><strong>${a[1]}</strong></div>`).join('')}</div></div><div class="modal-actions"><button class="btn" data-close>Close</button></div>`);return}
 x=expenses.find(r=>r.id===id);if(x){modal(x.name,`${x.id} · ${x.type}`,`<div class="modal-content"><div class="detail-grid">${[['Amount',money(x.amount)],['Date',x.date],['City',x.city],['Job / ticket',x.project],['Receipt photo',x.receipt?'Attached':'Missing'],['Manager decision',x.approval],['Payout',x.payout]].map(a=>`<div class="detail-item"><small>${a[0]}</small><strong>${a[1]}</strong></div>`).join('')}</div></div><div class="modal-actions"><button class="btn" data-close>Close</button></div>`);return}
 x=jobs.find(r=>r.id===id);if(x){modal(x.name,`${x.id} · ${x.city}`,`<div class="modal-content"><div class="detail-grid">${[['Revenue',money(x.revenue)],['Total cost',money(cost(x))],['Profit / margin',`${money(x.revenue-cost(x))} · ${margin(x)}%`]].map(a=>`<div class="detail-item"><small>${a[0]}</small><strong>${a[1]}</strong></div>`).join('')}</div></div><div class="modal-actions"><button class="btn" data-close>Close</button></div>`);return}
 x=commissions.find(r=>r.id===id);if(x){modal(x.name,x.deal,`<div class="modal-content"><div class="detail-grid">${[['Calculated earning',money(x.amount)],['Role',x.role],['Rule basis',x.basis],['Customer payment',x.payment],['Payout approval',x.approval],['Current state',x.status]].map(a=>`<div class="detail-item"><small>${a[0]}</small><strong>${a[1]}</strong></div>`).join('')}</div></div><div class="modal-actions"><button class="btn" data-close>Close</button></div>`);return}
 if(id.startsWith('CASH-')){x=weeklyCash[Number(id.slice(5))];modal(`${x.city} · ${x.week}`,'Weekly cash source summary',`<div class="modal-content"><div class="detail-grid">${[['Actual cash in',money(x.in)],['Actual cash out',money(x.out)],['Expected receipts',money(x.expected)],['Forecast outflow',money(x.forecastOut)]].map(a=>`<div class="detail-item"><small>${a[0]}</small><strong>${a[1]}</strong></div>`).join('')}</div></div><div class="modal-actions"><button class="btn" data-close>Close</button></div>`)}
}
function form(type,invoiceId){
 if(!officer())return;
 const available=openInvoices().filter(x=>!payments.some(p=>p.invoiceId===x.id));
 if(type==='payment'&&!available.length){showToast('Nothing to record. All invoices are paid.');return}
 const title=type==='payment'?'Record customer payment':type==='bill'?'Add supplier bill':'Submit expense claim';
 const intro=type==='payment'?'Allocate the received amount to one invoice. The remaining balance updates immediately.':type==='bill'?'Link the purchase order and inspected goods receipt before approval.':'Attach a receipt photo and link the claim to a job or ticket.';
 const fields=type==='payment'?`<div class="field wide"><label for="fInvoice">Invoice</label><select id="fInvoice" required>${available.map(x=>`<option value="${x.id}" ${x.id===invoiceId?'selected':''}>${x.id} · ${x.name} · ${money(x.balance)} due</option>`).join('')}</select><small id="paymentRemaining" class="helper"></small></div><div class="field"><label for="fAmount">Amount (PKR)</label><input id="fAmount" type="number" min="1" step="1" required></div><div class="field"><label for="fDate">Payment date</label><input id="fDate" type="date" required></div><div class="field"><label for="fMethod">Method</label><select id="fMethod"><option>Bank transfer</option><option>Cash</option><option>Cheque</option></select></div><div class="field"><label for="fRef">Reference</label><input id="fRef" required placeholder="Transaction reference"></div><div class="field wide"><label for="fProof">Payment proof</label><input id="fProof" type="file" accept="image/*,.pdf" required></div>`:type==='bill'?`<div class="field"><label for="fSupplier">Supplier</label><input id="fSupplier" required></div><div class="field"><label for="fBill">Supplier bill number</label><input id="fBill" required></div><div class="field"><label for="fPO">Purchase order</label><input id="fPO" required></div><div class="field"><label for="fGRN">Goods receipt</label><input id="fGRN" required></div><div class="field"><label for="fAmount">Amount (PKR)</label><input id="fAmount" type="number" min="1" required></div><div class="field"><label for="fDate">Due date</label><input id="fDate" type="date" required></div>`:`<div class="field"><label for="fClaimant">Claimant</label><input id="fClaimant" required></div><div class="field"><label for="fType">Expense type</label><select id="fType"><option>Fuel</option><option>Travel</option><option>Site expense</option></select></div><div class="field"><label for="fAmount">Amount (PKR)</label><input id="fAmount" type="number" min="1" required></div><div class="field"><label for="fDate">Expense date</label><input id="fDate" type="date" required></div><div class="field wide"><label for="fJob">Job or ticket</label><input id="fJob"></div><div class="field wide"><label for="fReceipt">Receipt photo</label><input id="fReceipt" type="file" accept="image/*" required></div>`;
 modal(title,intro,`<form id="prototypeForm" data-type="${type}"><div class="modal-content"><div class="form-grid">${fields}</div><p class="helper">Saved in this browser for prototype review. Uploaded proof files are not stored.</p></div><div class="modal-actions"><button type="button" class="btn" data-close>Cancel</button><button type="submit" class="btn primary">${type==='expense'?'Submit claim':type==='bill'?'Add bill':'Record payment'}</button></div></form>`);
 if(type==='payment')updatePaymentRemaining();
}
function updatePaymentRemaining(){
 const selected=invoices.find(x=>x.id===document.getElementById('fInvoice')?.value);
 const amount=document.getElementById('fAmount'),remaining=document.getElementById('paymentRemaining');
 if(!selected||!amount||!remaining)return;
 amount.max=selected.balance;amount.value='';remaining.textContent=`Remaining to record: ${money(selected.balance)} of ${money(selected.total)} invoice total.`;
}
function receiveDemoInvoice(){
 if(!officer()||invoices.some(x=>x.id==='INV-2026-1220'))return;
 invoices.unshift({id:'INV-2026-1220',name:'Al Noor Textiles',project:'Commercial rooftop · Lahore',city:'Lahore',due:'22 Dec 2026',days:-14,total:600000,paid:0,balance:600000,owner:'Sara Ahmed',status:'Due soon',milestone:'Testing complete',taxLines:[{label:'Tax (illustrative)',amount:20000}]});
 savePrototype();render();showToast('New milestone invoice received from Quotation/Payments.');
}
function recordTeamExpense(id){
 const claim=expenses.find(x=>x.id===id&&x.teamExpense);
 if(!officer()||!claim||claim.approval!=='Approved'||claim.financeRecorded||!claim.receipt||!claim.project)return;
 claim.financeRecorded=true;claim.payout='Awaiting approval';claim.payoutApproval='Pending';
 approvalRequests.push({id:`APR-TEAM-${claim.id}`,kind:'Team expense payout',subject:claim.name,source:claim.id,amount:claim.amount,status:'Pending'});
 savePrototype();closeModal();render();showToast('Team Expense recorded. Payout approval requested.');
}
function repaymentForm(id){
 const claim=expenses.find(x=>x.id===id&&x.teamExpense);
 if(!officer()||!claim||claim.payoutApproval!=='Approved'||claim.payout==='Paid')return;
 modal('Record repayment',`${claim.name} · ${money(claim.amount)}`,`<form id="repaymentForm" data-claim="${claim.id}"><div class="modal-content"><div class="form-grid"><div class="field"><label for="repayDate">Payment date</label><input id="repayDate" type="date" required></div><div class="field"><label for="repayMethod">Method</label><select id="repayMethod"><option>Bank transfer</option><option>Cash</option><option>Cheque</option></select></div><div class="field wide"><label for="repayRef">Payment reference</label><input id="repayRef" required></div><div class="field wide"><label for="repayProof">Payment proof</label><input id="repayProof" type="file" accept="image/*,.pdf" required></div></div><p class="helper">The proof filename is shown for this prototype; file contents are not stored.</p></div><div class="modal-actions"><button type="button" class="btn" data-close>Cancel</button><button type="submit" class="btn primary">Record repayment</button></div></form>`);
}
function recordPayment(formElement){
 const invoice=invoices.find(x=>x.id===formElement.querySelector('#fInvoice').value);
 const amount=Number(formElement.querySelector('#fAmount').value);
 const method=formElement.querySelector('#fMethod').value,reference=formElement.querySelector('#fRef').value.trim();
 if(!invoice||invoice.balance<=0){showToast('Nothing remains to record for this invoice.');return false}
 if(payments.some(p=>p.invoiceId===invoice.id)){showToast('Nothing to record for this invoice. Wait for a new invoice.');return false}
 if(!Number.isInteger(amount)||amount<=0||amount>invoice.balance){showToast(`Enter an amount from PKR 1 to ${money(invoice.balance)}.`);return false}
 if(payments.some(x=>x.method===method&&x.reference.toLowerCase()===safeText(reference).toLowerCase())){showToast('This payment reference has already been recorded.');return false}
 payments.push({id:`PAY-${String(payments.length+1).padStart(4,'0')}`,invoiceId:invoice.id,amount,date:formElement.querySelector('#fDate').value,method,reference:safeText(reference)});
 invoice.paid+=amount;invoice.balance=invoice.total-invoice.paid;invoice.status=invoiceStatus(invoice);
 savePrototype();return true;
}
document.addEventListener('click',e=>{
 if(e.target.closest('#profileTrigger')){const menu=document.getElementById('profileMenu');menu.hidden=!menu.hidden;document.getElementById('profileTrigger').setAttribute('aria-expanded',String(!menu.hidden));if(!menu.hidden){closeNotifications();menu.querySelector('.active')?.focus()}return}
 const roleOption=e.target.closest('#profileMenu [data-role]');if(roleOption){switchRole(roleOption.dataset.role);return}
 if(!e.target.closest('.profile-switcher'))closeRoleMenu();
 if(e.target.closest('#notificationButton')){toggleNotifications();return}
 if(e.target.closest('#notificationClose')){closeNotifications();return}
 if(e.target.closest('#notificationReadAll')){markNotificationsRead(notifications(true).map(item=>item.key));return}
 const notification=e.target.closest('[data-notification-detail],[data-notification-page]');
 if(notification){markNotificationsRead([notification.dataset.notificationKey]);if(notification.dataset.notificationDetail)detail(notification.dataset.notificationDetail);else navigate(notification.dataset.notificationPage);return}
 if(!e.target.closest('#notificationPanel'))closeNotifications();
 const el=e.target.closest('[data-page],[data-tab],[data-detail],[data-snapshot],[data-form],[data-close],[data-approve],[data-team-record],[data-team-pay],#modalClose,#menuToggle,#rulesButton,#newMilestone');if(!el)return;
 if(el.dataset.page){if(visibleNav().some(([id])=>id===el.dataset.page))navigate(el.dataset.page);return}
 if(el.dataset.tab){state.tab=el.dataset.tab;render();return}
 if(el.dataset.detail){detail(el.dataset.detail);return}
 if(el.dataset.snapshot){snapshotDetail(el.dataset.snapshot);return}
 if(el.dataset.form){form(el.dataset.form,el.dataset.invoice);return}
 if(el.dataset.close!==undefined||el.id==='modalClose'){closeModal();return}
 if(el.id==='menuToggle'){document.getElementById('sidebar').classList.contains('open')?closeSidebar():openSidebar();return}
 if(el.id==='newMilestone'){receiveDemoInvoice();return}
 if(el.dataset.teamRecord){recordTeamExpense(el.dataset.teamRecord);return}
 if(el.dataset.teamPay){repaymentForm(el.dataset.teamPay);return}
 if(el.dataset.approve){const request=approvalRequests.find(x=>x.id===el.dataset.approve);if(!manager()||!request||request.status!=='Pending'||state.role==='head'&&request.amount>approvalLimit)return;request.status='Approved';request.approvedBy=roleNames[state.role];if(request.kind==='Supplier payout'){const bill=bills.find(x=>x.id===request.source);if(bill)bill.approval='Approved'}if(request.kind==='Team expense payout'){const claim=expenses.find(x=>x.id===request.source);if(claim){claim.payoutApproval='Approved';claim.payout='Pending repayment'}}savePrototype();render();showToast(`${request.kind} approved. Payment remains a separate step.`);return}
 if(el.id==='rulesButton'){modal('Commission rule stages','Illustrative workflow',`<div class="modal-content"><ul class="timeline"><li><strong>Calculated</strong><small>Based on a Won deal or paid milestone</small></li><li><strong>Eligible</strong><small>Related customer payment received</small></li><li><strong>Approved</strong><small>Authorized payout decision recorded</small></li><li><strong>Paid</strong><small>Disbursement recorded separately</small></li></ul></div><div class="modal-actions"><button class="btn" data-close>Close</button></div>`)}
});
document.addEventListener('change',e=>{if(e.target.id==='cityFilter'){state.city=e.target.value;render()}if(e.target.id==='periodFilter'){state.period=e.target.value;render()}if(e.target.id==='fInvoice')updatePaymentRemaining()});
document.addEventListener('input',e=>{if(e.target.id==='searchInput'){const cursor=e.target.selectionStart;state.query=e.target.value;render();const input=document.getElementById('searchInput');input.focus();input.setSelectionRange(cursor,cursor)}});
document.addEventListener('submit',e=>{
 if(e.target.id==='repaymentForm'){
  e.preventDefault();const claim=expenses.find(x=>x.id===e.target.dataset.claim&&x.teamExpense);
  if(!officer()||!claim||claim.payoutApproval!=='Approved'||claim.payout==='Paid')return;
  const reference=e.target.querySelector('#repayRef').value.trim();
  if(expenses.some(x=>x.paidReference?.toLowerCase()===reference.toLowerCase())){showToast('This repayment reference already exists.');return}
  claim.payout='Paid';claim.paidDate=e.target.querySelector('#repayDate').value;claim.paidMethod=e.target.querySelector('#repayMethod').value;claim.paidReference=safeText(reference);claim.paidProof=safeText(e.target.querySelector('#repayProof').files[0]?.name||'');
  savePrototype();closeModal();render();showToast('Team member repayment recorded.');return;
 }
 if(e.target.id!=='prototypeForm')return;e.preventDefault();if(!officer())return;
 const formElement=e.target,type=formElement.dataset.type;
 if(type==='payment'){
  if(!recordPayment(formElement))return;
  closeModal();render();showToast('Payment allocated. Invoice balance updated.');return;
 }
 if(type==='bill'){
  const id=formElement.querySelector('#fBill').value.trim();
  if(bills.some(x=>x.id===id)){showToast('This supplier bill number already exists.');return}
  bills.unshift({id:safeText(id),name:safeText(formElement.querySelector('#fSupplier').value.trim()),city:'Lahore',po:safeText(formElement.querySelector('#fPO').value.trim()),grn:safeText(formElement.querySelector('#fGRN').value.trim()),due:formElement.querySelector('#fDate').value,days:30,amount:Number(formElement.querySelector('#fAmount').value),match:'Pending review',approval:'Pending approval',payout:'Unpaid'});
 }else{
  expenses.unshift({id:`EXP-DEMO-${expenses.length+1}`,name:safeText(formElement.querySelector('#fClaimant').value.trim()),type:formElement.querySelector('#fType').value,project:safeText(formElement.querySelector('#fJob').value.trim()),city:'Lahore',date:formElement.querySelector('#fDate').value,amount:Number(formElement.querySelector('#fAmount').value),approval:'Pending manager',payout:'Not paid',receipt:true});
 }
 savePrototype();closeModal();render();showToast(type==='bill'?'Supplier bill recorded for review.':'Expense claim recorded for manager review.');
});
document.getElementById('sidebarScrim').addEventListener('click',closeSidebar);
document.getElementById('modalBackdrop').addEventListener('click',e=>{if(e.target.id==='modalBackdrop')closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){const wasOpen=!document.getElementById('profileMenu').hidden;closeRoleMenu();closeNotifications();closeModal();closeSidebar();if(wasOpen)document.getElementById('profileTrigger').focus()}});
render();
