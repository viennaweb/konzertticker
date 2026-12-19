// Konzertticker Wien – Logik. Die Daten (STAND, G, N, E) kommen aus js/daten.js.
{
document.getElementById("stand").textContent=STAND;
E.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
const SHORT={"Voodoo Jürgens":"Voodoo","Der Nino aus Wien":"Nino","Die Ärzte":"Ärzte","Bilderbuch":"Bilderbuch"};
const SONG={"Paula Carolina":"Trophäe","Grossstadtgeflüster":"Ich muss gar nichts","Die Ärzte":"Schrei nach Liebe","Bilderbuch":"Maschin","Beatsteaks":"Hand in Hand","Cordoba78":"Roulette Tisch","Voodoo Jürgens":"Heite grob ma Tote aus","Der Nino aus Wien":"Du Oasch","Uche Yara":"ZUU (zoo)"};
const spot=name=>{const k=name.split(" & ")[0].trim(),sg=SONG[k],q=encodeURIComponent(sg?k+" "+sg:k);
 return `<a class="spot" href="https://open.spotify.com/search/${q}" aria-label="${esc(k)} auf Spotify anhören"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l7 4-7 4z" fill="currentColor"/></svg>Anhören</a>${sg?`<span class="song">„${esc(sg)}“</span>`:""}`};
const ZN={guertel:"Gürtelbogen",arena:"Arena",club:"Club",other:""};
const GR=[["all","Alle"],["pop","Indie- & Elektropop"],["rock","Punk & Rock"],["wien","Austro-Indie & Wienerlied"]];
const SZ={k:"Kleines Lokal",m:"Mittleres Lokal",g:"Große Halle","?":"Lokal offen"};
const ST={ok:["Tickets erhältlich","t-ok"],chk:["Vorverkauf prüfen","t-size"],hot:["Hohe Nachfrage","t-hot"],out:["Großteils ausverkauft","t-out"],q:["Unbestätigt","t-q"]};
const WD=["So","Mo","Di","Mi","Do","Fr","Sa"],MO=["Jän","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
const pd=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const n=new Date(),today=new Date(n.getFullYear(),n.getMonth(),n.getDate());
const lim=new Date(today);lim.setDate(lim.getDate()+28);
const days=s=>Math.round((pd(s)-today)/864e5);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const up=G.slice().sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0).filter(x=>days(x.d)>=0);
let fl={lead:true,small:false,g:"all",zone:false};
try{const s=JSON.parse(localStorage.getItem("kt-wien")||"null");if(s)fl=Object.assign(fl,s)}catch(e){}

const ok=up.filter(x=>pd(x.d)>=lim);
const acts=new Set(up.map(x=>x.a.split(" & ")[0]));
const nx=up[0];
document.getElementById("figs").innerHTML=[
 [up.length,"Wien-Termine angekündigt"],
 [acts.size+" / 9","Acts mit Wien-Termin"],
 [ok.length,"mit mind. 4 Wochen Vorlauf"],
 [nx?days(nx.d):"–","Tage bis zum nächsten"]
].map(f=>`<div class="fg"><b>${f[0]}</b><span>${f[1]}</span></div>`).join("");

const list=document.getElementById("list"),dlist=document.getElementById("dlist"),gch=document.getElementById("gchips");
const card=x=>{
  const D=pd(x.d),dd=days(x.d),late=D<lim,[sl,sc]=ST[x.st];
  return `<article class="tk${late?" late":""}">
   <div class="d"><b>${D.getDate()}</b><span>${WD[D.getDay()]}, ${MO[D.getMonth()]}<br>${D.getFullYear()}</span></div>
   <div class="m"><h3>${esc(x.a)}</h3>${x.l?`<span class="like">Für Fans von ${esc(x.l)}</span>`:""}<p>${esc(x.t)}</p><p><strong>${esc(x.v)}</strong>${x.h?" · "+x.h+" Uhr":""}${x.p?" · "+esc(x.p):""}</p>
    <span class="tag ${sc}">${sl}</span><span class="tag t-size">${SZ[x.s]}</span>${ZN[x.z]?`<span class="tag t-zone">${ZN[x.z]}</span>`:""}${late?'<span class="tag t-size">unter 4 Wochen</span>':""}</div>
   <div class="r"><div class="cd">${dd}<small>Tage</small></div><div>${spot(x.a)}</div><a href="${esc(x.u)}">Quelle</a></div>
  </article>`};
const keep=x=>days(x.d)>=0&&(!fl.lead||pd(x.d)>=lim)&&(!fl.small||x.s==="k"||x.s==="m")&&(!fl.zone||x.z==="guertel"||x.z==="arena"||x.z==="club");
const none=`<div class="empty">Kein Termin passt zu diesen Filtern.</div>`;
function render(){
 document.getElementById("f-lead").setAttribute("aria-pressed",fl.lead);
 document.getElementById("f-small").setAttribute("aria-pressed",fl.small);
 document.getElementById("f-zone").setAttribute("aria-pressed",fl.zone);
 const r=up.filter(keep);
 list.innerHTML=r.length?r.map(card).join(""):none;
 gch.innerHTML=GR.map(g=>`<button class="chip" data-g="${g[0]}" aria-pressed="${fl.g===g[0]}">${g[1]}</button>`).join("");
 const e=E.filter(x=>keep(x)&&(fl.g==="all"||x.c===fl.g));
 dlist.innerHTML=e.length?e.map(card).join(""):none;
 try{localStorage.setItem("kt-wien",JSON.stringify(fl))}catch(e){}
}
gch.addEventListener("click",ev=>{const b=ev.target.closest("[data-g]");if(b){fl.g=b.dataset.g;render()}});
document.getElementById("f-lead").addEventListener("click",()=>{fl.lead=!fl.lead;render()});
document.getElementById("f-small").addEventListener("click",()=>{fl.small=!fl.small;render()});
document.getElementById("f-zone").addEventListener("click",()=>{fl.zone=!fl.zone;render()});
render();

document.getElementById("nogig").innerHTML=N.map(x=>`<div class="act"><h3>${esc(x.a)}</h3><p>${esc(x.n)}</p>${spot(x.a)}</div>`).join("");

/* timeline */
const tl=document.getElementById("tl");
const t0=new Date(today.getFullYear(),today.getMonth(),1),t1=new Date(today.getFullYear(),today.getMonth()+13,1);
const grp=[];for(const x of up){const l=grp[grp.length-1];if(x.g&&l&&l.g===x.g){l.e=x.d}else grp.push({g:x.g,a:x.a.split(" & ")[0],d:x.d,e:x.d,q:x.st==="q"})}
const draw=()=>{
 const W=tl.clientWidth,H=tl.clientHeight,L=8,R=8,ax=H-34,sm=W<520;
 const X=d=>L+(d-t0)/(t1-t0)*(W-L-R);
 let o=`<rect x="${X(today)}" y="0" width="${X(lim)-X(today)}" height="${ax}" fill="rgba(255,255,255,.14)"/>`;
 o+=`<line x1="${L}" x2="${W-R}" y1="${ax}" y2="${ax}" stroke="#fff" stroke-width="2"/>`;
 for(let i=0;i<=13;i++){const d=new Date(t0.getFullYear(),t0.getMonth()+i,1),x=X(d);o+=`<line x1="${x}" x2="${x}" y1="${ax}" y2="${ax+6}" stroke="#fff"/>`;
  if(i<13&&(!sm||i%2===1)){const lab=d.getMonth()===0?String(d.getFullYear()):MO[d.getMonth()];o+=`<text x="${x+(X(new Date(t0.getFullYear(),t0.getMonth()+i+1,1))-x)/2}" y="${ax+22}" fill="#ffe9eb" text-anchor="middle">${lab}</text>`}}
 o+=`<line x1="${X(today)}" x2="${X(today)}" y1="8" y2="${ax}" stroke="#fff" stroke-dasharray="3 3"/><text x="${X(today)+5}" y="20" fill="#fff">heute</text>`;
 const lanes=[],lh=40;
 for(const g of grp){
  const xs=X(pd(g.d)),xe=X(pd(g.e)),lab=sm?(SHORT[g.a]||g.a.split(" ")[0]):g.a,w=lab.length*7.6+18;
  let bx=Math.min(xs,W-R-w);let li=lanes.findIndex(e=>e<bx-6);if(li<0){li=lanes.length;lanes.push(0)}lanes[li]=bx+w;
  const y=ax-26-li*lh,col=g.q?"#f2b705":"#fff";
  o+=`<line x1="${xs}" x2="${xs}" y1="${y+28}" y2="${ax}" stroke="${col}" stroke-width="1.5"/>`;
  if(xe>xs+1)o+=`<rect x="${xs}" y="${ax-5}" width="${xe-xs}" height="5" fill="${col}"/>`;
  o+=`<circle cx="${xs}" cy="${ax}" r="5" fill="${col}"/>`;
  o+=`<path d="M${bx} ${y}h${w}v10a4 4 0 0 0 0 8v10h${-w}v-10a4 4 0 0 0 0-8z" fill="${col}"/>`;
  o+=`<text x="${bx+10}" y="${y+19}" fill="#161213" style="font-weight:700">${esc(lab)}</text>`;
 }
 tl.innerHTML=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}</svg>`;
};
const ro=new ResizeObserver(draw);ro.observe(tl);
}
