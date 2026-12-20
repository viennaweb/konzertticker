// Konzertticker Wien – Logik. Die Daten (STAND, G, N, E) kommen aus js/daten.js.
{
document.getElementById("stand").textContent=STAND;

const SHORT={"Voodoo Jürgens":"Voodoo","Der Nino aus Wien":"Nino","Die Ärzte":"Ärzte"};
const SONG={"Paula Carolina":"Trophäe","Grossstadtgeflüster":"Ich muss gar nichts","Die Ärzte":"Schrei nach Liebe","Bilderbuch":"Maschin","Beatsteaks":"Hand in Hand","Cordoba78":"Roulette Tisch","Voodoo Jürgens":"Heite grob ma Tote aus","Der Nino aus Wien":"Du Oasch","Uche Yara":"ZUU (zoo)"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const spot=name=>{const k=name.split(" & ")[0].trim(),sg=SONG[k],q=encodeURIComponent(sg?k+" "+sg:k);
 return `<a class="spot" href="https://open.spotify.com/search/${q}" aria-label="${esc(k)} auf Spotify anhören"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l7 4-7 4z" fill="currentColor"/></svg>Anhören</a>${sg?`<span class="song">„${esc(sg)}“</span>`:""}`};

// Filterkategorien: [Wert, Beschriftung]
const CAT={
 c:[["all","Alle"],["pop","Indie- & Elektropop"],["rock","Punk & Rock"],["wien","Austro-Indie & Wienerlied"]],
 z:[["all","Alle"],["guertel","Gürtelbögen"],["arena","Arena"],["club","Clubs"],["other","Säle & Hallen"]],
 s:[["all","Alle"],["k","Klein"],["m","Mittel"],["g","Große Halle"]]
};
const CN={pop:"Indie- & Elektropop",rock:"Punk & Rock",wien:"Austro-Indie & Wienerlied"};
const COL={pop:"#ffffff",rock:"#f2b705",wien:"#ffb3bd"};
const ZN={guertel:"Gürtelbogen",arena:"Arena",club:"Club",other:""};
const SZ={k:"Kleines Lokal",m:"Mittleres Lokal",g:"Große Halle","?":"Lokal offen"};
const ST={ok:["Tickets erhältlich","t-ok"],chk:["Vorverkauf prüfen","t-size"],hot:["Hohe Nachfrage","t-hot"],out:["Großteils ausverkauft","t-out"],q:["Unbestätigt","t-q"]};
const WD=["So","Mo","Di","Mi","Do","Fr","Sa"],MO=["Jän","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
const MOL=["Jänner","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
const pd=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const n=new Date(),today=new Date(n.getFullYear(),n.getMonth(),n.getDate());
const lim=new Date(today);lim.setDate(lim.getDate()+28);
const days=s=>Math.round((pd(s)-today)/864e5);
const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss");

// Alle Termine in einer Liste, nach Datum sortiert
// Hidden Gem: weniger bekannter Act (aus E) in kleinem Lokal; mit hg:1 bzw. hg:0 in daten.js übersteuerbar
for(const x of G)x._gem=x.hg===1;
for(const x of E)x._gem=x.hg!==undefined?x.hg===1:x.s==="k";
const ALL=[...G,...E].filter(x=>days(x.d)>=0).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.a<b.a?-1:1);
for(const x of ALL)x._q=norm([x.a,x.t,x.v,x.l,CN[x.c],ZN[x.z],SZ[x.s],x._gem?"hidden gem gems":""].join(" "));

const DEF={q:"",c:"all",z:"all",s:"all",m:"all",lead:true,tix:false,gem:false};
let fl={...DEF};
try{const s=JSON.parse(localStorage.getItem("kt-wien2")||"null");if(s)fl=Object.assign(fl,s,{q:""})}catch(e){}

// Kennzahlen
const okN=ALL.filter(x=>pd(x.d)>=lim).length;
const acts=new Set(ALL.map(x=>x.a.split(" & ")[0]));
document.getElementById("figs").innerHTML=[
 [ALL.length,"Konzerte angekündigt"],
 [ALL.filter(x=>x._gem).length,"Hidden Gems"],
 [acts.size,"Acts"],
 [okN,"mit mind. 4 Wochen Vorlauf"],
 [ALL[0]?days(ALL[0].d):"–","Tage bis zum nächsten"]
].map(f=>`<div class="fg"><b>${f[0]}</b><span>${f[1]}</span></div>`).join("");

// Bedienelemente
const $=id=>document.getElementById(id);
const q=$("q"),mon=$("mon"),list=$("list");
document.querySelectorAll(".chips[data-k]").forEach(el=>{
 const k=el.dataset.k;
 el.innerHTML=CAT[k].map(([v,l])=>`<button class="chip" data-v="${v}">${l}</button>`).join("");
 el.addEventListener("click",ev=>{const b=ev.target.closest("[data-v]");if(b){fl[k]=b.dataset.v;render()}});
});
const months=[...new Set(ALL.map(x=>x.d.slice(0,7)))];
mon.innerHTML=`<option value="all">Alle Monate</option>`+months.map(m=>{const[y,mm]=m.split("-");return `<option value="${m}">${MOL[mm-1]} ${y}</option>`}).join("");
if(fl.m!=="all"&&!months.includes(fl.m))fl.m="all";
mon.addEventListener("change",()=>{fl.m=mon.value;render()});
q.addEventListener("input",()=>{fl.q=q.value;render()});
$("f-lead").addEventListener("click",()=>{fl.lead=!fl.lead;render()});
$("f-tix").addEventListener("click",()=>{fl.tix=!fl.tix;render()});
$("f-gem").addEventListener("click",()=>{fl.gem=!fl.gem;render()});
$("reset").addEventListener("click",()=>{fl={...DEF};q.value="";render()});

const hl=(s,w)=>{let o=esc(s);if(!w.length)return o;
 for(const t of w){const i=norm(s).indexOf(t);if(i>=0&&norm(s).length===s.length){o=esc(s.slice(0,i))+"<mark>"+esc(s.slice(i,i+t.length))+"</mark>"+esc(s.slice(i+t.length));break}}
 return o};

const card=(x,w)=>{
  const D=pd(x.d),dd=days(x.d),late=D<lim,[sl,sc]=ST[x.st]||ST.chk;
  return `<article class="tk${late?" late":""}${x._gem?" gem":""}">
   <div class="d"><b>${D.getDate()}</b><span>${WD[D.getDay()]}, ${MO[D.getMonth()]}<br>${D.getFullYear()}</span></div>
   <div class="m"><h3>${hl(x.a,w)}</h3>${x.l?`<span class="like">Für Fans von ${esc(x.l)}</span>`:""}<p>${esc(x.t)}</p><p><strong>${hl(x.v,w)}</strong>${x.h?" · "+x.h+" Uhr":""}${x.p?" · "+esc(x.p):""}</p>
    ${x._gem?`<span class="tag t-gem"><svg viewBox="0 0 12 10" aria-hidden="true"><path d="M3 0h6l3 3.2L6 10 0 3.2z" fill="currentColor"/></svg>Hidden Gem</span>`:""}<span class="tag ${sc}">${sl}</span>${CN[x.c]?`<span class="tag t-c">${CN[x.c]}</span>`:""}<span class="tag t-size">${SZ[x.s]||""}</span>${ZN[x.z]?`<span class="tag t-zone">${ZN[x.z]}</span>`:""}${late?'<span class="tag t-size">unter 4 Wochen</span>':""}</div>
   <div class="r"><div class="cd">${dd}<small>Tage</small></div><div>${spot(x.a)}</div><a href="${esc(x.u)}">Quelle</a></div>
  </article>`};

const nActive=()=>["c","z","s","m"].filter(k=>fl[k]!=="all").length+(fl.tix?1:0);
let shown=[];
function render(){
 const w=norm(fl.q).split(/\s+/).filter(Boolean);
 document.querySelectorAll(".chips[data-k]").forEach(el=>el.querySelectorAll("[data-v]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===fl[el.dataset.k])));
 $("f-lead").setAttribute("aria-pressed",fl.lead);$("f-tix").setAttribute("aria-pressed",fl.tix);$("f-gem").setAttribute("aria-pressed",fl.gem);
 mon.value=fl.m;
 const r=ALL.filter(x=>(!fl.lead||pd(x.d)>=lim)&&(!fl.tix||x.st==="ok")&&(!fl.gem||x._gem)&&(fl.c==="all"||x.c===fl.c)&&(fl.z==="all"||x.z===fl.z)&&(fl.s==="all"||x.s===fl.s)&&(fl.m==="all"||x.d.startsWith(fl.m))&&w.every(t=>x._q.includes(t)));
 const nn=w.length?N.filter(x=>w.every(t=>norm(x.a+" "+x.n).includes(t))):[];
 let h=r.map(x=>card(x,w)).join("");
 h+=nn.map(x=>`<div class="note"><h3>${esc(x.a)}</h3><p><strong>Noch kein Wien-Termin.</strong> ${esc(x.n)}</p>${spot(x.a)}</div>`).join("");
 if(!h){const hidden=w.length?ALL.filter(x=>w.every(t=>x._q.includes(t))).length:0;
  h=`<div class="empty">Nichts gefunden.${hidden?` ${hidden} passende${hidden>1?"":"s"} Konzert${hidden>1?"e":""} ist durch die Filter ausgeblendet.`:""}</div>`}
 list.innerHTML=h;
 $("rcount").textContent=(r.length===1?"1 Konzert":r.length+" Konzerte")+(fl.gem?" · nur Hidden Gems":"");
 const a=nActive();$("fcount").textContent=a?a:"";
 $("reset").hidden=!(a||w.length||!fl.lead||fl.gem);
 shown=r;draw();
 try{localStorage.setItem("kt-wien2",JSON.stringify({...fl,q:""}))}catch(e){}
}

document.getElementById("nogig").innerHTML=N.map(x=>`<div class="act"><h3>${esc(x.a)}</h3><p>${esc(x.n)}</p>${spot(x.a)}</div>`).join("");
document.getElementById("legend").innerHTML=`<span><i style="background:rgba(255,255,255,.18)"></i>weniger als 4 Wochen</span>`+Object.keys(CN).map(k=>`<span><i style="background:${COL[k]}"></i>${CN[k]}</span>`).join("");

/* Zeitleiste: ein Punkt je gefiltertem Konzert, Punkte am selben Ort stapeln sich */
const tl=$("tl");
const t0=new Date(today.getFullYear(),today.getMonth(),1),t1=new Date(today.getFullYear(),today.getMonth()+13,1);
function draw(){
 const W=tl.clientWidth,H=tl.clientHeight,L=8,R=8,ax=H-34,sm=W<520;if(!W)return;
 const X=d=>L+(d-t0)/(t1-t0)*(W-L-R);
 let o=`<rect x="${X(today)}" y="0" width="${X(lim)-X(today)}" height="${ax}" fill="rgba(255,255,255,.14)"/>`;
 o+=`<line x1="${L}" x2="${W-R}" y1="${ax}" y2="${ax}" stroke="#fff" stroke-width="2"/>`;
 for(let i=0;i<=13;i++){const d=new Date(t0.getFullYear(),t0.getMonth()+i,1),x=X(d);o+=`<line x1="${x}" x2="${x}" y1="${ax}" y2="${ax+6}" stroke="#fff"/>`;
  if(i<13&&(!sm||i%2===1)){const lab=d.getMonth()===0?String(d.getFullYear()):MO[d.getMonth()];o+=`<text x="${x+(X(new Date(t0.getFullYear(),t0.getMonth()+i+1,1))-x)/2}" y="${ax+22}" fill="#ffe9eb" text-anchor="middle">${lab}</text>`}}
 o+=`<line x1="${X(today)}" x2="${X(today)}" y1="8" y2="${ax}" stroke="#fff" stroke-dasharray="3 3"/><text x="${X(today)+5}" y="20" fill="#fff">heute</text>`;
 const r=sm?5:6,step=r*2+3,cols=[];
 for(const x of shown){const d=pd(x.d);if(d>=t1)continue;
  const cx=X(d);let k=0;while(cols.some(c=>Math.abs(c.x-cx)<step&&c.k===k))k++;cols.push({x:cx,k});
  const cy=ax-10-k*step;if(cy<28)continue;
  o+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${COL[x.c]||"#fff"}" stroke="#a10014" stroke-width="1.5"><title>${esc(x.a)}, ${d.getDate()}. ${MO[d.getMonth()]}</title></circle>`}
 tl.innerHTML=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}</svg>`;
}
new ResizeObserver(draw).observe(tl);
render();
}
