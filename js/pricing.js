function getRoute(id){return demo.routes.find(r=>String(r.id)===String(id))||demo.routes[0]}
function calculatePrice(route, weight,l,w,h){
 const vw=(Number(l)*Number(w)*Number(h))/Number(route.k);
 const cw=Math.max(Number(weight),vw);
 const wc=cw*route.wt, dc=route.distance*route.dt;
 return {vw,cw,wc,dc,total:wc+dc+route.fee};
}
function money(n){return "K "+Number(n).toLocaleString("en-ZM",{minimumFractionDigits:2,maximumFractionDigits:2})}
