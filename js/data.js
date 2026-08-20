const demo = {
 routes:[
  {id:1,from:"Lusaka Intercity",to:"Ndola Bus Terminal",distance:320,wt:10,dt:.20,fee:10,k:5000},
  {id:2,from:"Lusaka Intercity",to:"Kitwe Bus Terminal",distance:350,wt:11,dt:.20,fee:10,k:5000},
  {id:3,from:"Lusaka Intercity",to:"Livingstone Bus Terminal",distance:470,wt:12,dt:.22,fee:12,k:5000},
  {id:4,from:"Lusaka Intercity",to:"Chipata Bus Terminal",distance:570,wt:13,dt:.23,fee:12,k:5000}
 ],
 parcels:[
  {id:"ZC-20260820-1042",customer:"John Banda",phone:"0977 123 456",from:"Lusaka Intercity",to:"Ndola Bus Terminal",weight:12.5,l:50,w:40,h:30,total:199,payment:"Mobile Money",status:"Paid",date:"20 Aug 2026, 10:42"},
  {id:"ZC-20260820-1035",customer:"Mary Phiri",phone:"0966 231 890",from:"Lusaka Intercity",to:"Kitwe Bus Terminal",weight:8.2,l:42,w:35,h:28,total:156,payment:"Cash",status:"Paid",date:"20 Aug 2026, 10:35"},
  {id:"ZC-20260820-1018",customer:"Peter Zulu",phone:"0955 872 104",from:"Lusaka Intercity",to:"Livingstone Bus Terminal",weight:15,l:60,w:45,h:35,total:280,payment:"Mobile Money",status:"Paid",date:"20 Aug 2026, 10:18"},
  {id:"ZC-20260819-0941",customer:"Grace Mwansa",phone:"0978 443 210",from:"Lusaka Intercity",to:"Chipata Bus Terminal",weight:5.5,l:35,w:30,h:25,total:167,payment:"Cash",status:"Paid",date:"19 Aug 2026, 09:41"}
 ],
 customers:[
  {name:"John Banda",phone:"0977 123 456",parcels:12,spent:2140},
  {name:"Mary Phiri",phone:"0966 231 890",parcels:8,spent:1290},
  {name:"Peter Zulu",phone:"0955 872 104",parcels:7,spent:1710},
  {name:"Grace Mwansa",phone:"0978 443 210",parcels:5,spent:840}
 ],
 devices:[
  {name:"ZC-SCALE-001",location:"Lusaka Intercity",status:"Online",weight:"12.50 kg",battery:92,last:"Just now"},
  {name:"ZC-SCALE-002",location:"Ndola Terminal",status:"Online",weight:"8.20 kg",battery:76,last:"2 min ago"},
  {name:"ZC-SCALE-003",location:"Kitwe Terminal",status:"Offline",weight:"—",battery:41,last:"38 min ago"}
 ],
 users:[
  {name:"Jonas Pandwe",role:"Administrator",email:"jonas@zamcargo.demo",status:"Active"},
  {name:"John Banda",role:"Operator",email:"john@zamcargo.demo",status:"Active"},
  {name:"Mary Phiri",role:"Operator",email:"mary@zamcargo.demo",status:"Active"},
  {name:"Peter Zulu",role:"Manager",email:"peter@zamcargo.demo",status:"Active"}
 ]
};
let stored=localStorage.getItem("zamcargo_demo");
if(stored){try{Object.assign(demo,JSON.parse(stored))}catch(e){}}
function saveDemo(){localStorage.setItem("zamcargo_demo",JSON.stringify(demo))}
