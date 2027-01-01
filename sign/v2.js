/* Haritt Developers agreement format v2: screen preview and signed PDF. Same file in workspace/public/hdc and sign/. */
(function(){
const NUM=/^(\d+)\.\s+(.*)$/,STD="Standard terms",READ="Please read before you sign";
const TAG="We turn business challenges into digital possibilities.";
const ADDR="Behind Shiva Talkies, Sahyog Nagar, Bharatpur, Rajasthan 321001";
const FOOT="developers.haritt.com · developers@haritt.com · +91 89520 42717";
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const is=D=>!!(D&&D.vars&&D.vars.fmt==="v2");
const aidOf=(S,v)=>S&&S.id?"HD-"+S.id.slice(0,8).toUpperCase():(v.project_no||"Draft");

function model(D,v,S){
  const P=(S&&S.parties)||{},other=D.roles.find(r=>r.id!=="haritt")||{id:"client",label:"Client"};
  const g=k=>String(v[other.id+"_"+k]||"").trim(),name=g("name")||"Client name",co=g("company"),handler=(D.meta&&D.meta.handler&&D.meta.handler.name)||"";
  const client=other.id==="client",kind=client?"Service Agreement":"Agreement";
  const who=name+(co?", "+co:""),signer=String(v.haritt_name||"").trim();
  const intro=String(v.intro||"").trim()||"This agreement is between **Haritt Developers**, a venture of Haritt Group, and **"+who+"**"+(client?" (the Client), for the work below.":".")+(v.parent?" It adds to **"+v.parent+"**.":"");
  const meta=[["Date",v.date],["Project",v.project_name||(D.meta&&D.meta.projectName)],["Project manager",handler],["Number",aidOf(S,v)]].filter(x=>x[1]);
  const parties=[{k:"Service provider · “Haritt”",name:"Haritt Developers",lines:["A venture of Haritt Group, a business that is not yet registered.",ADDR,"developers@haritt.com",signer?"Acting through "+signer:""].filter(Boolean)},
    {k:client?"Client · “Client”":other.label,name,lines:[co,g("addr"),g("email"),g("phone")].filter(Boolean)}];
  const pct=s=>{const m=String(s||"").match(/\d+%/);return m?m[0]:""},t=[];
  if(v.fee){t.push([v.parent?"Extra fee":"Total fee","₹"+v.fee]);if(pct(v.advance)){t.push(["Advance",pct(v.advance)]);const rest=pct(v.payment_terms);if(rest)t.push(["Before live",rest])}}
  else if(v.monthly){t.push(["Monthly fee","₹"+v.monthly],["Paid","In advance"]);if(v.notice)t.push(["Notice to end",v.notice+" days"])}
  const live=String(v.timeline||"").match(/^live by (.+)$/i);if(live)t.push(["Tentative go live",live[1]]);
  const start=D.items.findIndex(it=>it.k==="h"&&NUM.test(it.t));
  return{preparedFor:who,title:D.title,intro,meta,parties,tiles:t,items:D.items.slice(start<0?0:start),aid:aidOf(S,v),kind}
}

/* ---------- screen ---------- */
const CSS=`.paper.v2{padding:0!important;border:0!important;color:#2c2a27;font:11.5px/1.62 HDInter,Inter,"Noto Sans Devanagari",sans-serif;background:#fff;overflow:hidden;text-align:left}
.v2 b{font-weight:600;color:#15130F}.v2 .hd{height:138px;display:flex;align-items:center;gap:18px;padding:0 58px;color:#fff;background:linear-gradient(115deg,#B93312,#E8461F 52%,#FF7440);position:relative;overflow:hidden}
.v2 .hd img{width:46px;height:62px;object-fit:contain;filter:brightness(0) invert(1)}.v2 .hd .deco{position:absolute;right:-46px;top:-26px;width:230px;height:230px;opacity:.12}
.v2 .nm{position:relative}.v2 .nm strong{display:block;font:700 18px HDMont,sans-serif;letter-spacing:.26em;white-space:nowrap}.v2 .nm span{display:block;font:11.5px HDBrico,sans-serif;margin-top:5px}.v2 .nm em{display:block;font:9.5px HDMono,monospace;font-style:normal;letter-spacing:.08em;margin-top:5px;opacity:.85}
.v2 .rt{margin-left:auto;text-align:right;position:relative}.v2 .rt strong{display:block;font:700 20px HDBrico,sans-serif}.v2 .rt em{font:10px HDMono,monospace;font-style:normal;letter-spacing:.2em}
.v2 .bd{padding:30px 58px 34px}.v2 .k{font:9px HDMono,monospace;letter-spacing:.16em;text-transform:uppercase;color:#6E6A63}.v2 .k em{font-style:normal;color:#E8461F}
.v2 h1{font:700 36px/1.1 HDBrico,sans-serif;letter-spacing:-.025em;color:#15130F;margin:8px 0 10px}.v2 .intro{font-size:12.6px;color:#55514b;margin:0 0 18px;max-width:600px}
.v2 .meta,.v2 .tiles{display:flex;border:1px solid #E6E3DC;border-radius:10px;overflow:hidden}.v2 .meta>div,.v2 .tiles>div{flex:1;padding:11px 15px;border-left:1px solid #EDEAE4;min-width:0}.v2 .meta>div:first-child,.v2 .tiles>div:first-child{border:0}.v2 .meta b{display:block;font-size:12px}
.v2 .parties{display:flex;gap:28px;margin:18px 0 14px}.v2 .parties>div{flex:1;border-top:1.5px solid #15130F;padding-top:11px;min-width:0}.v2 .parties h3{font:700 16px HDBrico,sans-serif;color:#15130F;margin:4px 0}.v2 .parties p{font-size:10.4px;color:#55514b;margin:0;overflow-wrap:anywhere}
.v2 .tiles{border-color:#F6D5C7;background:#FFF8F5}.v2 .tiles>div{border-color:#F6D5C7}.v2 .tiles .k{color:#A8705C}.v2 .tiles strong{display:block;font:700 19px HDInter,sans-serif;color:#15130F;margin-top:2px}.v2 .tiles>div:first-child{background:#E04A1E}.v2 .tiles>div:first-child .k,.v2 .tiles>div:first-child strong{color:#fff}
.v2 .sec{display:flex;margin:18px 0 5px}.v2 .sec i{width:46px;flex:none;font:10.5px HDMono,monospace;font-style:normal;color:#E8461F}.v2 .sec span{font:700 11.5px HDMont,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#15130F}
.v2 .cl{display:flex;padding:2px 0}.v2 .cl i{width:46px;flex:none;font:9.5px HDMono,monospace;font-style:normal;color:#a19b92;padding-top:2px}.v2 .cl div{flex:1}.v2 p.pp{margin:4px 0}
.v2 .std{border-top:1.5px solid #15130F;margin-top:26px;padding-top:12px;font:700 19px HDBrico,sans-serif;color:#15130F}
.v2 .read{background:#FDF0EA;border-radius:10px;padding:16px 20px;margin-top:22px}.v2 .read strong{display:block;font:700 15px HDBrico,sans-serif;color:#C93A15;margin-bottom:4px}
.v2 .v{background:none;border:0;padding:0}.paper.v2{container-type:inline-size}
@container (max-width:560px){.v2 .hd{height:auto;flex-wrap:wrap;gap:12px;padding:18px 16px}.v2 .hd img{width:30px;height:40px}.v2 .nm strong{font-size:14px;letter-spacing:.16em}.v2 .nm span{font-size:10.5px}.v2 .rt{width:100%;margin:0;text-align:left}.v2 .rt strong{font-size:16px}
.v2 .bd{padding:20px 16px 24px}.v2 h1{font-size:27px}.v2 .meta,.v2 .tiles{flex-wrap:wrap}.v2 .meta>div,.v2 .tiles>div{flex:1 1 40%;border-top:1px solid #EDEAE4}.v2 .parties{flex-direction:column;gap:14px}.v2 .sec i,.v2 .cl i{width:30px}}`;
let faces="";
function fonts(base){if(faces===base)return;faces=base;const s=document.createElement("style");
  s.textContent=[["HDInter","inter-400",400],["HDInter","inter-600",600],["HDInter","inter-600",700],["HDBrico","brico-700",400],["HDBrico","brico-700",700],["HDMont","mont-700",700],["HDMono","mono-500",400]]
    .map(f=>`@font-face{font-family:${f[0]};font-weight:${f[2]};font-display:swap;src:url(${base}${f[1]}.ttf)}`).join("");document.head.appendChild(s)}
function html(D,v,S,o){
  fonts(o.base);const m=model(D,v,S),h=o.html,b=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
  let x=`<div class="paper v2${o.full?" full":""}"><style>${CSS}</style><div class="hd"><img class="deco" src="${o.base}flame.png" alt=""><img src="${o.base}flame.png" alt=""><div class="nm"><strong>HARITT DEVELOPERS</strong><span>${TAG}</span><em>developers.haritt.com</em></div><div class="rt"><strong>${m.kind}</strong><em>${esc(m.aid)}</em></div></div><div class="bd">`;
  x+=`<div class="k"><em>Prepared for</em> ${esc(m.preparedFor)}</div><h1>${esc(m.title)}</h1><p class="intro">${b(m.intro)}</p><div class="meta">${m.meta.map(a=>`<div><span class="k">${a[0]}</span><b>${esc(a[1])}</b></div>`).join("")}</div>`;
  x+=`<div class="parties">${m.parties.map(p=>`<div><span class="k">${p.k}</span><h3>${esc(p.name)}</h3><p>${p.lines.map(esc).join("<br>")}</p></div>`).join("")}</div>`;
  if(m.tiles.length)x+=`<div class="tiles">${m.tiles.map(a=>`<div><span class="k">${a[0]}</span><strong>${esc(a[1])}</strong></div>`).join("")}</div>`;
  for(let i=0;i<m.items.length;i++){const it=m.items[i],n=it.k==="h"&&it.t.match(NUM);
    if(n)x+=`<div class="sec"><i>${n[1].padStart(2,"0")}</i><span>${h(n[2],v)}</span></div>`;
    else if(it.k==="h"&&it.t===STD)x+=`<div class="std">${STD}</div>`;
    else if(it.k==="h"&&it.t===READ&&m.items[i+1])x+=`<div class="read"><strong>${READ}</strong>${h(m.items[++i].t,v)}</div>`;
    else if(it.k==="cl")x+=`<div class="cl"><i>${esc(it.n)}</i><div>${h(it.t,v)}</div></div>`;
    else x+=`<p class="pp">${h(it.t,v)}</p>`}
  return x+"</div></div>"}

/* ---------- signed PDF (mm, A4) ---------- */
const W=210,H=297,L=16,CW=W-32,BOT=H-22;
const ORG=[232,70,31],DEEP=[201,58,21],INK=[21,19,15],BODY=[44,42,39],MUT=[110,106,99],LINE=[230,227,220];
const b64=async u=>{const r=await fetch(u);if(!r.ok)throw new Error("font");const a=new Uint8Array(await r.arrayBuffer());let s="";for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode.apply(null,a.subarray(i,i+8192));return btoa(s)};
async function addFonts(doc,base){for(const [fam,style,file] of [["inter","normal","inter-400"],["inter","bold","inter-600"],["brico","bold","brico-700"],["mont","bold","mont-700"],["mono","normal","mono-500"]]){doc.addFileToVFS(file+".ttf",await b64(base+file+".ttf"));doc.addFont(file+".ttf",fam,style)}}
const whiteFlame=base=>new Promise(res=>{const i=new Image();i.crossOrigin="anonymous";i.onload=()=>{const c=document.createElement("canvas");c.width=i.width;c.height=i.height;const x=c.getContext("2d");x.drawImage(i,0,0);x.globalCompositeOperation="source-in";x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);res({url:c.toDataURL("image/png"),r:i.width/i.height})};i.onerror=()=>res(null);i.src=base+"flame.png"});

async function pdf(doc,o){
  const{DOC:D,v,S,fill,base}=o,m=model(D,v,S);await addFonts(doc,base);const flame=await whiteFlame(base);
  let y=0;
  const font=(f,s,c,st)=>{doc.setFont(f,st||(f==="inter"||f==="mono"?"normal":"bold"));doc.setFontSize(s);doc.setTextColor(...c)};
  const txt=(s,x,yy,op)=>doc.text(String(s),x,yy,op);
  const cap=(s,x,yy,c)=>{font("mono",6.4,c||MUT);doc.setCharSpace(.28);txt(String(s).toUpperCase(),x,yy);doc.setCharSpace(0)};
  const np=()=>{doc.addPage();y=18};
  const need=h=>{if(y+h>BOT)np()};
  /* wrapped text with **bold**; dry run returns the height */
  function rich(s,x,w,size,lh,color,dry){
    const words=[];String(s).split("**").forEach((p,i)=>p.split(/(\s+)/).forEach(t=>{if(t)words.push([t,i%2])}));
    let cx=x,n=1;for(const[t,bold]of words){font("inter",size,bold?INK:color,bold?"bold":"normal");const tw=doc.getTextWidth(t);
      if(/^\s+$/.test(t)){if(cx>x)cx+=tw;continue}
      if(cx+tw>x+w&&cx>x){cx=x;n++;if(!dry){y+=lh;if(y>BOT)np()}}
      if(!dry){font("inter",size,bold?INK:color,bold?"bold":"normal");txt(t,cx,y)}cx+=tw}
    if(!dry)y+=lh;return n*lh}
  /* header, first page only */
  const HH=36;for(let i=0;i<120;i++){const k=i/119,a=k<.52?[185,51,18]:ORG,b=k<.52?ORG:[255,116,64],t=k<.52?k/.52:(k-.52)/.48;doc.setFillColor(...a.map((c,j)=>Math.round(c+(b[j]-c)*t)));doc.rect(i*W/120,0,W/120+.4,HH,"F")}
  if(flame){if(doc.GState){doc.saveGraphicsState();doc.setGState(new doc.GState({opacity:.12}));doc.addImage(flame.url,"PNG",W-40,-6,48*flame.r,48);doc.restoreGraphicsState()}doc.addImage(flame.url,"PNG",L,10,16*flame.r,16)}
  font("mont",13,[255,255,255]);doc.setCharSpace(1.1);txt("HARITT DEVELOPERS",L+16,16);doc.setCharSpace(0);
  font("brico",8.6,[255,255,255]);txt(TAG,L+16,21.5);font("mono",6.8,[255,232,224]);txt("developers.haritt.com",L+16,26.2);
  font("brico",15,[255,255,255]);txt(m.kind,W-L,17.5,{align:"right"});font("mono",7,[255,232,224]);txt(m.aid,W-L,23.5,{align:"right"});
  y=46;
  cap("Prepared for",L,y,ORG);const pw=doc.getTextWidth("PREPARED FOR")+12*.28;cap(m.preparedFor,L+pw+2,y);y+=11;
  font("brico",27,INK);for(const ln of doc.splitTextToSize(m.title,CW)){txt(ln,L,y);y+=10.5}y-=2;
  rich(m.intro,L,160,9.6,5,[85,81,75]);y+=2;
  const strip=(cells,h,paint)=>{const w=CW/cells.length;doc.setDrawColor(...LINE);paint(w);cells.forEach((c,i)=>c(L+i*w,w));y+=h};
  strip(m.meta.map(a=>(x,w)=>{cap(a[0],x+3.5,y+5.5);font("inter",8.8,INK,"bold");txt(doc.splitTextToSize(String(a[1]),w-6)[0],x+3.5,y+11.5)}),15,w=>{doc.setLineWidth(.25);doc.roundedRect(L,y,CW,15,2.5,2.5);for(let i=1;i<m.meta.length;i++)doc.line(L+i*w,y,L+i*w,y+15)});
  y+=6;const pwid=(CW-7)/2;let low=y;
  m.parties.forEach((p,i)=>{const x=L+i*(pwid+7);let yy=y;doc.setDrawColor(...INK);doc.setLineWidth(.45);doc.line(x,yy,x+pwid,yy);cap(p.k,x,yy+5);font("brico",12,INK);txt(doc.splitTextToSize(p.name,pwid)[0],x,yy+11.5);yy+=16.5;font("inter",7.8,[85,81,75]);p.lines.forEach(l=>doc.splitTextToSize(l,pwid).forEach(s=>{txt(s,x,yy);yy+=4}));low=Math.max(low,yy)});y=low+1.5;
  if(m.tiles.length){strip(m.tiles.map((a,i)=>(x,w)=>{cap(a[0],x+3.5,y+6,i?[168,112,92]:[255,255,255]);font("inter",13.5,i?INK:[255,255,255],"bold");txt(doc.splitTextToSize(String(a[1]),w-6)[0],x+3.5,y+14)}),18,w=>{doc.setFillColor(255,248,245);doc.setDrawColor(246,213,199);doc.setLineWidth(.25);doc.roundedRect(L,y,CW,18,2.5,2.5,"FD");doc.setFillColor(224,74,30);doc.roundedRect(L,y,w,18,2.5,2.5,"F");doc.rect(L+w-3,y,3,18,"F");for(let i=2;i<m.tiles.length;i++)doc.line(L+i*w,y,L+i*w,y+18)});y+=3}
  const heading=(num,name)=>{need(16);y+=4;font("mono",7.6,ORG);txt(num.padStart(2,"0"),L,y);font("mont",8.2,INK);doc.setCharSpace(.45);txt(name.toUpperCase(),L+12,y);doc.setCharSpace(0);y+=5.6};
  for(let i=0;i<m.items.length;i++){const it=m.items[i],t=fill(it.t,v,"pdf"),n=it.k==="h"&&t.match(NUM);
    if(n)heading(n[1],n[2]);
    else if(it.k==="h"&&t===STD){need(30);y+=5;doc.setDrawColor(...INK);doc.setLineWidth(.45);doc.line(L,y,W-L,y);y+=8;font("brico",14,INK);txt(STD,L,y);y+=3}
    else if(it.k==="h"&&t===READ&&m.items[i+1]){const body=fill(m.items[++i].t,v,"pdf"),h=rich(body,L+6,CW-12,8.6,4.5,BODY,true)+15;need(h+4);y+=3;doc.setFillColor(253,240,234);doc.roundedRect(L,y,CW,h,2.5,2.5,"F");font("brico",11,DEEP);txt(READ,L+6,y+7);const end=y+h;y+=13;rich(body,L+6,CW-12,8.6,4.5,BODY);y=end+2}
    else if(it.k==="cl"){need(rich(t,L+12,CW-12,8.5,4.3,BODY,true));font("mono",6.8,[161,155,146]);txt(it.n,L,y);rich(t,L+12,CW-12,8.5,4.3,BODY);y+=.7}
    else if(it.k==="h"){need(14);y+=3;font("brico",11,INK);txt(t,L,y);y+=5.5}
    else{rich(t,L,CW,8.5,4.3,BODY);y+=1}}
  /* signatures */
  const ids=o.ids,sw=(CW-7)/2;need(52);y+=7;let col=0;
  for(const k of ids){const p=S.parties[k];if(!col)need(46);const x=L+col*(sw+7);
    cap(k==="haritt"?"For Haritt Developers":o.rl(k),x,y);const im=o.sigImgs[k];if(im){let w=Math.min(18*im.width/im.height,sw-10),hh=w*im.height/im.width;doc.addImage(p.sig,"PNG",x,y+21-hh,w,hh)}
    doc.setDrawColor(...INK);doc.setLineWidth(.3);doc.line(x,y+22,x+sw,y+22);font("brico",10.5,INK);txt(p.name,x,y+27.5);font("inter",7.4,MUT);txt(doc.splitTextToSize(p.email+(o.ph(p)?" · "+o.ph(p):""),sw)[0],x,y+32);txt("Signed on "+o.fmtTime(p.signedAt),x,y+36);
    col=1-col;if(!col)y+=43}
  if(col)y+=43;
  return m.aid}

function footer(doc,i,n,aid){doc.setDrawColor(...LINE);doc.setLineWidth(.25);doc.line(L,H-15,W-L,H-15);
  doc.setFont("mont","bold");doc.setFontSize(6.4);doc.setTextColor(...INK);doc.setCharSpace(.4);doc.text("HARITT DEVELOPERS",L,H-10);doc.setCharSpace(0);
  doc.setFont("inter","normal");doc.setFontSize(6.6);doc.setTextColor(...MUT);doc.text(FOOT,L+36,H-10);doc.text("Agreement "+aid+" · Signed electronically · Verify at developers.haritt.com/verify",L,H-6);
  doc.setFont("mono","normal");doc.setTextColor(...INK);doc.text(i+" / "+n,W-L,H-10,{align:"right"})}

window.HDV2={is,html,pdf,footer};
})();
