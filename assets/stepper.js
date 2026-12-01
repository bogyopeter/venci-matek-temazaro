// Lépésenkénti, lapozható megoldás-motor. Stepper.start([{id,task,steps:[{add,en:[cím,szöveg],hu:[cím,szöveg],tbl,sign,ans}], ...grafikon opciók}])
// Grafikon (opcionális): xr,yr, ys (y-léptéknyújtás), yt (y osztás), f/g {fn,name,lab:[x,y,anchor]}, fp,gp pontok, xs metszéspontok [x,y,'l'|'b'], sol {pts}|{iv:[[a,b,aZárt,bZárt]]}
window.Stepper={start(P){
const app=document.getElementById('app');
app.innerHTML=`<div class="tabs" id="tabs"></div><p class="task" id="task"></p><div class="wrap" id="wrap">
<div class="card" id="gcard"><svg class="g" id="g"></svg><div class="legend"><span style="color:var(--blue)" id="lf"></span><span style="color:var(--org)" id="lg"></span><span style="color:var(--red)">megoldás / solution</span></div></div>
<div class="card"><div class="step" id="pos"></div><div class="lang"><div class="en"><span class="flag">ENGLISH</span><h3 id="ent"></h3><p id="en"></p></div><div class="hu"><span class="flag">MAGYAR</span><h3 id="hut"></h3><p id="hu"></p></div></div>
<div id="extra"></div><div class="pager"><button id="prev">← Előző</button><div class="dots" id="dots"></div><button class="pri" id="next">Következő →</button></div></div></div>`;
const $=id=>document.getElementById(id);
const tp=el=>{if(window.MathJax&&MathJax.typesetPromise)MathJax.typesetPromise([el]).catch(()=>{});else setTimeout(()=>tp(el),200)};
const fmt=v=>String(v).replace('-','−');
let p=0,s=0;
$('tabs').innerHTML=P.map((q,i)=>`<button data-i="${i}">${q.id})</button>`).join('');
function draw(){
 const q=P[p];if(!q.f){$('gcard').hidden=true;$('wrap').classList.add('solo');return}
 $('gcard').hidden=false;$('wrap').classList.remove('solo');
 const W=520,[x0,x1]=q.xr,[y0,y1]=q.yr,k=W/(x1-x0),ky=k*(q.ys||1),H=Math.round(ky*(y1-y0)),yt=q.yt||1;
 const X=x=>(x-x0)*k,Y=y=>(y1-y)*ky;
 const on=new Set(q.steps.slice(0,s+1).flatMap(t=>t.add||[]));
 let o=`<defs><clipPath id="c"><rect width="${W}" height="${H}"/></clipPath><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--red)"/></marker></defs><rect width="${W}" height="${H}" fill="var(--card)"/>`;
 for(let x=Math.ceil(x0);x<=x1;x++)o+=`<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="var(--grid)"/>`;
 for(let y=Math.ceil(y0/yt)*yt;y<=y1;y+=yt)o+=`<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="var(--grid)"/>`;
 o+=`<line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" stroke="var(--soft)" stroke-width="1.5"/>`;
 if(x0<0&&x1>0)o+=`<line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${H}" stroke="var(--soft)" stroke-width="1.5"/>`;
 const ax=x0<0&&x1>0?X(0):0;
 for(let x=Math.ceil(x0);x<=x1;x++)if(x&&x>x0&&x<x1)o+=`<text x="${X(x)}" y="${Y(0)+16}" text-anchor="middle" fill="var(--soft)" style="font-size:11px">${fmt(x)}</text>`;
 for(let y=Math.ceil(y0/yt)*yt;y<=y1;y+=yt)if(y&&y>y0&&y<y1)o+=`<text x="${ax?ax-6:4}" y="${Y(y)+4}" text-anchor="${ax?'end':'start'}" fill="var(--soft)" style="font-size:11px">${fmt(y)}</text>`;
 const curve=(fn,col)=>{let d='',pen=false;for(let i=0;i<=500;i++){const x=x0+(x1-x0)*i/500,y=fn(x);if(!isFinite(y)||y>y1+(y1-y0)||y<y0-(y1-y0)){pen=false;continue}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen=true}return `<path d="${d}" fill="none" stroke="${col}" stroke-width="3.2" clip-path="url(#c)"/>`};
 if(on.has('sol')&&q.sol&&q.sol.iv)for(const [a,b] of q.sol.iv){const xa=a==null?0:X(a),xb=b==null?W:X(b);o+=`<line x1="${xa+(a==null?4:0)}" y1="${Y(0)}" x2="${xb-(b==null?4:0)}" y2="${Y(0)}" stroke="var(--red)" stroke-width="6" stroke-linecap="round" ${a==null?'marker-start="url(#ar)"':''} ${b==null?'marker-end="url(#ar)"':''}/>`}
 if(on.has('f'))o+=curve(q.f.fn,'var(--blue)');
 if(on.has('g')&&q.g)o+=curve(q.g.fn,'var(--org)');
 if(on.has('fp')&&q.fp)o+=q.fp.map(([x,y])=>`<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="var(--blue)"/>`).join('');
 if(on.has('gp')&&q.gp)o+=q.gp.map(([x,y])=>`<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="var(--org)"/>`).join('');
 if(on.has('f'))o+=`<text x="${X(q.f.lab[0])}" y="${Y(q.f.lab[1])}" text-anchor="${q.f.lab[2]}" fill="var(--blue)">${q.f.name}</text>`;
 if(on.has('g')&&q.g)o+=`<text x="${X(q.g.lab[0])}" y="${Y(q.g.lab[1])}" text-anchor="${q.g.lab[2]}" fill="var(--org)">${q.g.name}</text>`;
 if(on.has('xs')&&q.xs)o+=q.xs.map(([x,y,side])=>`<line x1="${X(x)}" y1="${Y(y)}" x2="${X(x)}" y2="${Y(0)}" stroke="var(--ink)" stroke-dasharray="4 4"/><circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="none" stroke="var(--ink)" stroke-width="2.5"/><text x="${X(x)+(side=='l'?-10:10)}" y="${Y(y)+(side=='b'?22:-10)}" text-anchor="${side=='l'?'end':'start'}" fill="var(--ink)">(${fmt(x)}; ${fmt(y)})</text>`).join('');
 if(on.has('sol')&&q.sol&&!q.sol.none){const ends=q.sol.pts?q.sol.pts.map(x=>[x,1]):q.sol.iv.flatMap(([a,b,ac,bc])=>[[a,ac],[b,bc]]).filter(e=>e[0]!=null);
  o+=ends.map(([x,c])=>`<circle cx="${X(x)}" cy="${Y(0)}" r="6.5" fill="${c?'var(--red)':'var(--card)'}" stroke="var(--red)" stroke-width="3"/>`).join('')}
 const g=$('g');g.setAttribute('viewBox',`0 0 ${W} ${H}`);g.innerHTML=o;
 $('lf').textContent=q.f.name;$('lg').textContent=q.g?q.g.name:'';$('lg').hidden=!q.g;
}
const cell=c=>typeof c=='number'?fmt(c):c;
function show(){
 const q=P[p],t=q.steps[s];
 [...$('tabs').children].forEach((b,i)=>b.classList.toggle('on',i===p));
 $('task').innerHTML=q.task;
 $('pos').textContent=`${q.id}) · ${s+1}. lépés / ${q.steps.length} · Step ${s+1} of ${q.steps.length}`;
 $('ent').textContent=t.en[0];$('en').innerHTML=t.en[1];$('hut').textContent=t.hu[0];$('hu').innerHTML=t.hu[1];
 $('extra').innerHTML=(t.tbl?`<div class="scroll"><table class="t${t.sign?' sign':''}">${t.tbl.map(r=>`<tr>${r.map(c=>`<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</table></div>`:'')+(t.ans?`<div class="ans">Answer / Válasz: ${t.ans}</div>`:'');
 $('dots').innerHTML=q.steps.map((_,i)=>`<i class="${i<=s?'on':''}"></i>`).join('');
 $('prev').disabled=p===0&&s===0;
 $('next').textContent=s<q.steps.length-1?'Következő →':(p<P.length-1?`${P[p+1].id}) →`:'Kész ✓');
 $('next').disabled=s===q.steps.length-1&&p===P.length-1;
 draw();tp(app);
}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){p=+b.dataset.i;s=0;show()}});
const next=()=>{if(s<P[p].steps.length-1)s++;else if(p<P.length-1){p++;s=0}show()};
const prev=()=>{if(s>0)s--;else if(p>0){p--;s=P[p].steps.length-1}show()};
$('next').onclick=next;$('prev').onclick=prev;
document.addEventListener('keydown',e=>{if(e.target.closest('input,select,textarea'))return;if(e.key=='ArrowRight')next();else if(e.key=='ArrowLeft')prev()});
show();
}};
