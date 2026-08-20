const content=document.getElementById("content"), title=document.getElementById("pageTitle");
let current="dashboard", revenueChart, routeChart;
const pages={dashboard:"Dashboard",parcels:"Parcels",customers:"Customers",routes:"Routes & Tariffs",transactions:"Transactions",reports:"Reports",devices:"ESP32 Devices",users:"Users & Staff",settings:"Settings"};
document.querySelectorAll(".nav[data-page]").forEach(n=>n.addEventListener("click",()=>{current=n.dataset.page;document.querySelectorAll(".nav").forEach(x=>x.classList.remove("active"));n.classList.add("active");render();document.querySelector(".sidebar").classList.remove("open")}));
function toggleSide(){document.querySelector(".sidebar").classList.toggle("open")}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function openModal(html){document.getElementById("modalBody").innerHTML=html;document.getElementById("modal").classList.remove("hidden")}
function closeModal(){document.getElementById("modal").classList.add("hidden")}
document.getElementById("modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
function layout(html){title.textContent=pages[current];content.innerHTML=html}
function render(){({dashboard:dashboard,parcels:parcels,customers:customers,routes:routes,transactions:transactions,reports:reports,devices:devices,users:users,settings:settings}[current]||dashboard)()}
function dashboard(){
 layout(`<div class="welcome"><div><h1>Good afternoon, Jonas 👋</h1><p>Here’s what is happening across your ZamCargo operations today.</p></div><button class="btn primary" onclick="newParcel()">＋ New Parcel</button></div>
 <div class="cards">
 ${stat("Total Parcels","1,246","↑ 12.8% vs last month","▣")}
 ${stat("Today's Revenue","K 7,850","↑ 8.4% vs yesterday","K")}
 ${stat("Today's Parcels","48","↑ 6.2% vs yesterday","↗")}
 ${stat("Connected Devices","96%","3 of 3 registered devices","◉")}
 </div>
 <div class="grid2"><div class="panel"><div class="panel-head"><h3>Revenue Overview</h3><span>Last 7 days</span></div><div class="chartbox"><canvas id="revenueChart"></canvas></div></div>
 <div class="panel"><div class="panel-head"><h3>Top Destinations</h3><span>This month</span></div><div class="chartbox"><canvas id="routeChart"></canvas></div></div></div>
 <div class="panel" style="margin-top:18px"><div class="panel-head"><h3>Recent Transactions</h3><button class="btn secondary" onclick="go('transactions')">View all</button></div>${parcelTable(demo.parcels.slice(0,5))}</div>`);
 setTimeout(drawCharts,20);
}
function stat(a,b,c,ic){return `<div class="stat"><div class="stat-top"><label>${a}</label><div class="stat-icon">${ic}</div></div><h2>${b}</h2><span class="trend">${c}</span></div>`}
function parcelTable(arr){
 return `<div class="table-wrap"><table class="table"><thead><tr><th>REFERENCE</th><th>CUSTOMER</th><th>DESTINATION</th><th>WEIGHT</th><th>AMOUNT</th><th>PAYMENT</th><th>STATUS</th></tr></thead><tbody>${arr.map(p=>`<tr><td><b>${p.id}</b></td><td>${p.customer}<br><small style="color:#8b98a7">${p.phone}</small></td><td>${p.to.replace(" Bus Terminal","")}</td><td>${p.weight} kg</td><td><b>${money(p.total)}</b></td><td>${p.payment}</td><td><span class="badge green">${p.status}</span></td></tr>`).join("")}</tbody></table></div>`
}
function drawCharts(){
 if(revenueChart)revenueChart.destroy();if(routeChart)routeChart.destroy();
 const c=document.getElementById("revenueChart");if(c)revenueChart=new Chart(c,{type:"line",data:{labels:["14 Aug","15 Aug","16 Aug","17 Aug","18 Aug","19 Aug","20 Aug"],datasets:[{data:[5820,6340,7110,6590,8020,7250,7850],borderWidth:2,tension:.35,fill:true}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{grid:{color:"#eef2f5"},ticks:{font:{size:9}}},x:{grid:{display:false},ticks:{font:{size:9}}}}}});
 const r=document.getElementById("routeChart");if(r)routeChart=new Chart(r,{type:"doughnut",data:{labels:["Ndola","Kitwe","Livingstone","Chipata"],datasets:[{data:[42,27,18,13],borderWidth:0}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom",labels:{font:{size:9},boxWidth:10}}}}});
}
function go(p){current=p;document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.page===p));render()}
function parcels(){
 layout(`<div class="welcome"><div><h1 class="section-title">Parcel Management</h1><p>Track and manage every parcel processed through ZamCargo.</p></div><button class="btn primary" onclick="newParcel()">＋ New Parcel</button></div>
 <div class="toolbar"><input class="search" id="parcelSearch" oninput="filterParcels()" placeholder="Search reference, customer or destination…"><div class="filters"><button class="btn secondary" onclick="showToast('Filter options ready')">Filter ▾</button><button class="btn secondary" onclick="showToast('Export prepared for demo')">Export ↓</button></div></div>
 <div class="panel" id="parcelPanel">${parcelTable(demo.parcels)}</div>`);
}
function filterParcels(){const q=document.getElementById("parcelSearch").value.toLowerCase();const a=demo.parcels.filter(p=>[p.id,p.customer,p.to].join(" ").toLowerCase().includes(q));document.getElementById("parcelPanel").innerHTML=parcelTable(a)}
function newParcel(){
 const opts=demo.routes.map(r=>`<option value="${r.id}">${r.from} → ${r.to}</option>`).join("");
 openModal(`<div class="modal-head"><h2>Create New Parcel</h2><button class="close" onclick="closeModal()">×</button></div>
 <div class="form-grid">
 <div class="field"><label>CUSTOMER NAME</label><input id="pcustomer" placeholder="e.g. John Banda"></div>
 <div class="field"><label>PHONE NUMBER</label><input id="pphone" placeholder="0977 000 000"></div>
 <div class="field full"><label>ROUTE</label><select id="proute" onchange="updateCalc()">${opts}</select></div>
 <div class="field"><label>WEIGHT (KG)</label><input id="pweight" type="number" step=".1" value="10" oninput="updateCalc()"></div>
 <div class="field"><label>MEASUREMENT</label><div style="display:flex;gap:5px"><input id="pl" type="number" value="50" oninput="updateCalc()" placeholder="L"><input id="pw" type="number" value="40" oninput="updateCalc()" placeholder="W"><input id="ph" type="number" value="30" oninput="updateCalc()" placeholder="H"></div></div>
 <div class="field full"><label>PAYMENT METHOD</label><select id="ppayment"><option>Mobile Money</option><option>Cash</option><option>Bank Transfer</option></select></div>
 <div class="calc-box full" id="calcBox"></div></div>
 <div class="actions"><button class="btn secondary" onclick="closeModal()">Cancel</button><button class="btn primary" onclick="saveParcel()">Save & Generate Receipt</button></div>`);
 updateCalc();
}
function updateCalc(){const r=getRoute(document.getElementById("proute").value);const x=calculatePrice(r,document.getElementById("pweight").value,document.getElementById("pl").value,document.getElementById("pw").value,document.getElementById("ph").value);document.getElementById("calcBox").innerHTML=`<div class="calc-row"><span>Actual Weight</span><b>${Number(document.getElementById("pweight").value).toFixed(2)} kg</b></div><div class="calc-row"><span>Volumetric Weight</span><b>${x.vw.toFixed(2)} kg</b></div><div class="calc-row"><span>Chargeable Weight</span><b>${x.cw.toFixed(2)} kg</b></div><div class="calc-row"><span>Weight Charge</span><b>${money(x.wc)}</b></div><div class="calc-row"><span>Distance Charge (${r.distance} km)</span><b>${money(x.dc)}</b></div><div class="calc-row"><span>Handling Fee</span><b>${money(r.fee)}</b></div><div class="calc-row total"><span>TOTAL</span><b>${money(x.total)}</b></div>`}
function saveParcel(){
 const r=getRoute(document.getElementById("proute").value), customer=document.getElementById("pcustomer").value.trim()||"Walk-in Customer", phone=document.getElementById("pphone").value.trim()||"—";
 const weight=+document.getElementById("pweight").value,l=+document.getElementById("pl").value,w=+document.getElementById("pw").value,h=+document.getElementById("ph").value,x=calculatePrice(r,weight,l,w,h);
 const id="ZC-"+new Date().toISOString().slice(0,10).replaceAll("-","")+"-"+Math.floor(1000+Math.random()*8999);
 const p={id,customer,phone,from:r.from,to:r.to,weight,l,w,h,total:Math.round(x.total*100)/100,payment:document.getElementById("ppayment").value,status:"Paid",date:new Date().toLocaleString("en-GB",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})};
 demo.parcels.unshift(p);saveDemo();closeModal();receipt(p,r,x);showToast("Parcel saved successfully")}
function receipt(p,r,x){
 openModal(`<div class="modal-head"><h2>Digital Receipt</h2><button class="close" onclick="closeModal()">×</button></div><div class="receipt"><h2>ZAM CARGO</h2><div style="text-align:center;font-size:10px;color:#777">Smart Measurement • Transparent Pricing</div><hr><div class="rline"><span>Reference</span><b>${p.id}</b></div><div class="rline"><span>Customer</span><b>${p.customer}</b></div><div class="rline"><span>Route</span><b>${r.from.replace(" Intercity","")} → ${r.to.replace(" Bus Terminal","")}</b></div><div class="rline"><span>Actual Weight</span><b>${p.weight} kg</b></div><div class="rline"><span>Dimensions</span><b>${p.l} × ${p.w} × ${p.h} cm</b></div><div class="rline"><span>Chargeable Weight</span><b>${x.cw.toFixed(2)} kg</b></div><div class="rline"><span>Payment</span><b>${p.payment}</b></div><div class="rline rtotal"><span>TOTAL</span><b>${money(p.total)}</b></div><p style="text-align:center;font-size:9px;color:#777;margin-bottom:0">Thank you for using ZamCargo</p></div><div class="actions"><button class="btn secondary" onclick="window.print()">Print</button><button class="btn primary" onclick="closeModal()">Done</button></div>`);
}
function customers(){
 layout(`<div class="welcome"><div><h1 class="section-title">Customers</h1><p>Customer activity and transaction history.</p></div><button class="btn primary" onclick="showToast('Customer form available in full version')">＋ Add Customer</button></div><div class="panel">${customerTable(demo.customers)}</div>`)
}
function customerTable(a){return `<div class="table-wrap"><table class="table"><thead><tr><th>CUSTOMER</th><th>PHONE</th><th>PARCELS</th><th>TOTAL SPEND</th><th>ACTION</th></tr></thead><tbody>${a.map(c=>`<tr><td><b>${c.name}</b></td><td>${c.phone}</td><td>${c.parcels}</td><td><b>${money(c.spent)}</b></td><td><button class="btn secondary" onclick="showToast('Customer profile: ${c.name}')">View</button></td></tr>`).join("")}</tbody></table></div>`}
function routes(){
 layout(`<div class="welcome"><div><h1 class="section-title">Routes & Tariffs</h1><p>Configure distances and automated pricing rules.</p></div><button class="btn primary" onclick="showToast('Route editor opened in full version')">＋ Add Route</button></div><div class="route-cards">${demo.routes.map(r=>`<div class="route"><b>${r.from.replace(" Intercity","")}</b><span style="margin:0 7px;color:#9aa7b4">→</span><b>${r.to.replace(" Bus Terminal","")}</b><small>${r.distance} km • Volumetric factor K=${r.k}</small><strong>${money(r.wt)} / kg</strong><div style="font-size:10px;color:#8492a2;margin-top:6px">Distance: ${money(r.dt)} / km • Handling: ${money(r.fee)}</div></div>`).join("")}</div>`)
}
function transactions(){
 layout(`<div class="welcome"><div><h1 class="section-title">Transactions</h1><p>Financial and parcel transaction history.</p></div><button class="btn secondary" onclick="showToast('CSV export simulated')">Export CSV ↓</button></div><div class="cards">${stat("Gross Revenue","K 85,420","↑ 14.2% this month","K")}${stat("Mobile Money","K 51,210","60% of revenue","M")}${stat("Cash","K 34,210","40% of revenue","C")}${stat("Paid Transactions","1,218","97.8% success","✓")}</div><div class="panel" style="margin-top:18px">${parcelTable(demo.parcels)}</div>`)
}
function reports(){
 layout(`<div class="welcome"><div><h1 class="section-title">Reports & Analytics</h1><p>Understand revenue, parcel volume and route performance.</p></div><button class="btn primary" onclick="showToast('Report exported as PDF in demo')">Export Report ↓</button></div><div class="report-grid"><div class="panel"><div class="panel-head"><h3>Revenue by Route</h3></div><div class="chartbox"><canvas id="routeReport"></canvas></div></div><div class="panel"><div class="panel-head"><h3>Business Summary</h3></div><div class="mini-list">${[["Total parcels","1,246"],["Average parcel value","K68.50"],["Average weight","9.8 kg"],["Top route","Lusaka → Ndola"],["Peak operating day","Friday"]].map(x=>`<div class="mini"><div><b>${x[0]}</b><small style="display:block">${x[0]==="Top route"?"Highest transaction volume":""}</small></div><strong>${x[1]}</strong></div>`).join("")}</div></div></div>`);
 setTimeout(()=>{new Chart(document.getElementById("routeReport"),{type:"bar",data:{labels:["Ndola","Kitwe","Livingstone","Chipata"],datasets:[{label:"Revenue (K)",data:[32400,21900,17800,13320],borderRadius:6}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{grid:{color:"#eef2f5"}},x:{grid:{display:false}}}}})},20)
}
function devices(){
 layout(`<div class="welcome"><div><h1 class="section-title">ESP32 Scale Devices</h1><p>Monitor connected weighing platforms and synchronization.</p></div><button class="btn primary" onclick="showToast('Device discovery started')">＋ Pair Device</button></div><div class="device-grid">${demo.devices.map(d=>`<div class="device"><div class="device-top"><div><b>${d.name}</b><div class="serial">${d.location}</div></div><span class="badge ${d.status==="Online"?"green":"red"}">${d.status}</span></div><div class="weight">${d.weight}</div><div style="font-size:10px;color:#8794a3;margin-bottom:8px">Latest scale reading</div><div class="progress"><i style="width:${d.battery}%"></i></div><div style="display:flex;justify-content:space-between;margin-top:7px;font-size:9px;color:#8794a3"><span>Battery ${d.battery}%</span><span>${d.last}</span></div></div>`).join("")}</div>`)
}
function users(){
 layout(`<div class="welcome"><div><h1 class="section-title">Users & Staff</h1><p>Manage system access and staff roles.</p></div><button class="btn primary" onclick="showToast('Invite staff dialog opened')">＋ Invite User</button></div><div class="panel"><div class="table-wrap"><table class="table"><thead><tr><th>USER</th><th>ROLE</th><th>EMAIL</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>${demo.users.map(u=>`<tr><td><b>${u.name}</b></td><td>${u.role}</td><td>${u.email}</td><td><span class="badge green">${u.status}</span></td><td><button class="btn secondary" onclick="showToast('Editing ${u.name}')">Edit</button></td></tr>`).join("")}</tbody></table></div></div>`)
}
function settings(){
 layout(`<div class="welcome"><div><h1 class="section-title">System Settings</h1><p>Configure the ZamCargo business environment.</p></div><button class="btn primary" onclick="showToast('Settings saved')">Save Changes</button></div><div class="panel"><div class="form-grid"><div class="field"><label>BUSINESS NAME</label><input value="ZamCargo"></div><div class="field"><label>CURRENCY</label><select><option>Zambian Kwacha (K)</option></select></div><div class="field"><label>DEFAULT ORIGIN</label><input value="Lusaka Intercity"></div><div class="field"><label>VOLUMETRIC FACTOR (K)</label><input value="5000"></div><div class="field"><label>SYNC MODE</label><select><option>Offline-first</option><option>Online-first</option></select></div><div class="field"><label>RECEIPT FORMAT</label><select><option>Digital + Printable</option></select></div></div></div>`)
}
render();