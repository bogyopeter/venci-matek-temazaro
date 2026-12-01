// Közös kvízmotor. Használat: Quiz.start({topics:{K:'név'}, questions:[{t,ty:'mc'|'tf',q,opts,ok,e,link}]})
// Quiz.parse(raw): a szöveges formátum (@T mc / ? / + / - / ! T|F / = / > href|szöveg) feldolgozása.
window.Quiz={
parse(raw){return raw.trim().split(/\n\s*\n/).map(b=>{const L=b.trim().split('\n');const [t,ty]=L[0].slice(1).split(' ');const o={t,ty,q:'',opts:[],ok:0,e:''};
 for(const l of L.slice(1)){const k=l[0],v=l.slice(2);if(k=='?')o.q=v;else if(k=='+')o.opts.unshift(v);else if(k=='-')o.opts.push(v);else if(k=='!')o.tf=v.trim()=='T';else if(k=='=')o.e=v;else if(k=='>'){const [h,x]=v.split('|');o.link={href:h.trim(),text:(x||'').trim()}}}
 if(ty=='tf'){o.opts=['True – Igaz','False – Hamis'];o.ok=o.tf?0:1}return o})},
start(cfg){
const app=document.getElementById('app');const TOPICS=cfg.topics,Q=cfg.questions;
const L=cfg.lang=='en'?{what:'What do you want to practise?',count:'Number of questions',all:'All selected',start:'Start',avail:n=>`${n} questions in the selected topics.`,good:'Correct',who:'Who is practising?',hist:'History',none:'No results yet.',saved:'Saved to the log ✓',notsaved:'Saved on this device only (the log could not be reached).',cols:['Date','Score','Time'],retryTag:' (wrong ones again)',next:'Next →',res:'Result',retry:'Only the wrong ones again',again:'New round',ok:'Correct!',bad:'Not quite. The right answer: ',more:'More',fin:'Result',wrong:'You got these wrong',right:'Right answer: ',v:[p=>`${p}% – excellent!`,p=>`${p}% – good, go over the wrong ones once more.`,p=>`${p}% – keep practising, start with your weakest topics.`,p=>`${p}% – review the ${cfg.back||'formula sheet'}, then try again.`]}
:{what:'Mit gyakorolsz?',count:'Kérdések száma',all:'Az összes kiválasztott',start:'Indulás',avail:n=>`${n} kérdés van a kiválasztott témákban.`,good:'Jó válasz',who:'Ki gyakorol?',hist:'Előzmények',none:'Még nincs eredmény.',saved:'Elmentve a naplóba ✓',notsaved:'Csak ezen az eszközön mentve (a napló nem volt elérhető).',cols:['Dátum','Eredmény','Idő'],retryTag:' (hibásak újra)',next:'Következő →',res:'Eredmény',retry:'Csak a hibásak újra',again:'Új kör',ok:'Helyes!',bad:'Nem ez a jó. Helyes válasz: ',more:'Részletek',fin:'Eredmény',wrong:'Ezeket rontottad el',right:'Helyes: ',v:[p=>`${p}% – ez nagyon megy!`,p=>`${p}% – jó, a hibásakat nézd át még egyszer.`,p=>`${p}% – van még mit gyakorolni, kezdd a gyenge témákkal.`,p=>`${p}% – nézd át újra a ${cfg.back||'képletlapot'}, aztán próbáld újra.`]};
app.innerHTML=`<section class="card" id="setup"><h2>${L.what}</h2><div class="chips" id="topics"></div>
<div class="row"><label for="count">${L.count}</label><select id="count"><option value="10">10</option><option value="20">20</option><option value="0">${L.all}</option></select><button class="pri" id="start">${L.start}</button></div>
<p class="soft" id="avail" style="margin:10px 0 0;font-size:14px"></p><div class="row" style="margin-top:14px"><label for="who">${L.who}</label><input id="who" type="text" style="font:inherit;font-size:16px;min-height:44px;border-radius:10px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);padding:6px 12px;width:180px"></div><div id="hist" style="margin-top:18px"></div></section>
<section class="card" id="quiz" hidden><div class="row" style="justify-content:space-between"><span id="pos" class="soft"></span><span id="pts" class="soft"></span></div>
<div class="bar"><i id="prog"></i></div><span class="tag" id="qtag"></span><p class="q" id="qtext"></p><div class="opts" id="opts"></div><div id="expl"></div>
<div class="next"><button class="pri" id="next" hidden>${L.next}</button></div></section>
<section class="card" id="result" hidden><h2>${L.res}</h2><div class="score" id="score"></div><p class="soft" id="verdict"></p><p class="soft" id="savemsg" style="font-size:14px"></p><div id="bytopic"></div>
<div class="row" style="margin-top:18px"><button class="pri" id="retry">${L.retry}</button><button id="again">${L.again}</button></div><div class="wrong" id="wronglist"></div></section>`;
const $=id=>document.getElementById(id);
const tp=el=>{if(window.MathJax&&MathJax.typesetPromise)MathJax.typesetPromise([el]).catch(()=>{});else setTimeout(()=>tp(el),200)};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
$('topics').innerHTML=Object.entries(TOPICS).map(([k,v])=>`<label class="chip"><input type="checkbox" value="${k}" checked> ${v} <span class="soft">(${Q.filter(q=>q.t==k).length})</span></label>`).join('');
const sel=()=>[...document.querySelectorAll('#topics input:checked')].map(i=>i.value);
const upd=()=>{const n=Q.filter(q=>sel().includes(q.t)).length;$('avail').textContent=L.avail(n);$('start').disabled=!n};
$('topics').addEventListener('change',upd);upd();
let run=[],i=0,log=[],t0=0,isRetry=false;
const LG=window.LOG||{},QID=cfg.id||document.title,LSK='vmt-hist';
const ls={get(){try{return JSON.parse(localStorage.getItem(LSK)||'[]')}catch(e){return[]}},set(v){try{localStorage.setItem(LSK,JSON.stringify(v.slice(-300)))}catch(e){}}};
try{$('who').value=localStorage.getItem('vmt-name')||'Venci'}catch(e){$('who').value='Venci'}
$('who').addEventListener('change',()=>{try{localStorage.setItem('vmt-name',$('who').value.trim())}catch(e){};loadHist()});
const strip=h=>String(h).replace(/<br\s*\/?>/g,' ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const fmtD=iso=>{const d=new Date(iso);return isNaN(d)?'':d.toLocaleString(cfg.lang=='en'?'en-GB':'hu-HU',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})};
function drawHist(rows){$('hist').innerHTML=`<h2 style="font-size:18px">${L.hist}</h2>`+(rows.length?`<div class="scroll"><table class="t hist" style="margin-top:0">${'<tr>'+L.cols.map(c=>`<td>${c}</td>`).join('')+'</tr>'}${rows.slice(0,15).map(r=>`<tr><td>${fmtD(r.ts)}</td><td>${r.ok}/${r.n} (${r.n?Math.round(r.ok/r.n*100):0}%)</td><td>${r.min!=null?r.min+' min':''}</td></tr>`).join('')}</table></div>`:`<p class="soft">${L.none}</p>`)}
function localRows(){const nm=$('who').value.trim().toLowerCase();return ls.get().filter(x=>x.quiz.startsWith(QID)&&String(x.name).toLowerCase()==nm).reverse()}
function loadHist(){drawHist(localRows());if(!LG.url)return;const nm=$('who').value.trim();
 fetch(`${LG.url}?key=${encodeURIComponent(LG.key)}&quiz=${encodeURIComponent(QID)}&name=${encodeURIComponent(nm)}&limit=30`).then(r=>r.json()).then(d=>{if(d&&d.ok&&Array.isArray(d.rows))drawHist(d.rows)}).catch(()=>{})}
loadHist();
function save(){const by={};for(const x of log){(by[x.q.t]??={n:0,ok:0}).n++;if(x.r)by[x.q.t].ok++}
 const rec={key:LG.key,ts:new Date().toISOString(),name:$('who').value.trim()||'?',quiz:QID+(isRetry?L.retryTag:''),n:log.length,ok:log.filter(x=>x.r).length,sec:Math.round((Date.now()-t0)/1000),
  topics:Object.entries(by).map(([t,v])=>`${TOPICS[t]}: ${v.ok}/${v.n}`).join('; '),wrong:log.filter(x=>!x.r).map(x=>`[${TOPICS[x.q.t]}] ${strip(x.q.q)} → ${strip(x.q.opts[x.q.ok])}`).join(' | ')};
 const h=ls.get();h.push({ts:rec.ts,name:rec.name,quiz:rec.quiz,n:rec.n,ok:rec.ok,min:Math.round(rec.sec/6)/10});ls.set(h);
 if(!LG.url){$('savemsg').textContent=L.notsaved;return}
 fetch(LG.url,{method:'POST',mode:'no-cors',body:JSON.stringify(rec)}).then(()=>{$('savemsg').textContent=L.saved}).catch(()=>{$('savemsg').textContent=L.notsaved})}
const begin=(list,retry)=>{run=list;i=0;log=[];t0=Date.now();isRetry=!!retry;$('setup').hidden=true;$('result').hidden=true;$('quiz').hidden=false;show()};
$('start').onclick=()=>{const c=+$('count').value;let l=shuf(Q.filter(q=>sel().includes(q.t)));if(c)l=l.slice(0,c);begin(cfg.prepare?l.map(cfg.prepare):l)};
function show(){const q=run[i];$('pos').textContent=`${i+1}. / ${run.length}`;$('pts').textContent=`${L.good}: ${log.filter(x=>x.r).length}`;$('prog').style.width=(i/run.length*100)+'%';
 $('qtag').textContent=TOPICS[q.t];$('qtext').innerHTML=q.q;
 const order=q.ty=='tf'?[0,1]:shuf(q.opts.map((_,k)=>k));
 $('opts').innerHTML=order.map((k,n)=>`<button class="opt" data-k="${k}"><span class="k">${q.ty=='tf'?(k?'H':'I'):'ABCDEF'[n]}</span><span>${q.opts[k]}</span></button>`).join('');
 $('expl').innerHTML='';$('next').hidden=true;tp($('quiz'))}
function pick(btn){const q=run[i];if(!$('next').hidden)return;const k=+btn.dataset.k,r=k===q.ok;log.push({q,r});
 for(const b of $('opts').children){b.disabled=true;if(+b.dataset.k===q.ok)b.classList.add('ok')}if(!r)btn.classList.add('bad');
 $('expl').innerHTML=`<div class="exq ${r?'good':'bad'}"><b>${r?L.ok:L.bad+q.opts[q.ok]}</b>${q.e}${q.link?`<br><a href="${q.link.href}">${q.link.text||L.more} →</a>`:''}</div>`;tp($('expl'));
 $('pts').textContent=`${L.good}: ${log.filter(x=>x.r).length}`;$('next').hidden=false;$('next').textContent=i+1<run.length?L.next:L.fin;$('next').focus()}
$('opts').addEventListener('click',e=>{const b=e.target.closest('.opt');if(b)pick(b)});
$('next').onclick=()=>{i++;if(i<run.length)show();else finish()};
document.addEventListener('keydown',e=>{if($('quiz').hidden)return;const m={a:0,b:1,c:2,d:3,'1':0,'2':1,'3':2,'4':3,i:0,h:1}[e.key.toLowerCase()];if(m!=null&&$('next').hidden){const b=$('opts').children[m];if(b)pick(b)}else if(e.key=='Enter'&&!$('next').hidden){e.preventDefault();$('next').click()}});
function finish(){$('quiz').hidden=true;$('result').hidden=false;$('savemsg').textContent='';save();const ok=log.filter(x=>x.r).length,p=Math.round(ok/log.length*100);
 $('score').textContent=`${ok} / ${log.length}`;
 $('verdict').textContent=L.v[p>=90?0:p>=70?1:p>=50?2:3](p);
 const by={};for(const x of log){(by[x.q.t]??={n:0,ok:0}).n++;if(x.r)by[x.q.t].ok++}
 $('bytopic').innerHTML=Object.entries(by).map(([t,v])=>`<div class="trow"><span>${TOPICS[t]}</span><div class="bar"><i style="width:${v.ok/v.n*100}%;background:${v.ok/v.n<.6?'var(--red)':'var(--blue)'}"></i></div><span>${v.ok}/${v.n}</span></div>`).join('');
 const w=log.filter(x=>!x.r);$('retry').disabled=!w.length;
 $('wronglist').innerHTML=w.length?`<h2 style="margin-top:18px">${L.wrong}</h2>`+w.map(x=>`<div>${x.q.q}<br><span class="soft">${L.right}${x.q.opts[x.q.ok]}</span></div>`).join(''):'';tp($('result'));$('result').scrollIntoView({block:'start'})}
$('retry').onclick=()=>begin(shuf(log.filter(x=>!x.r).map(x=>x.q)),true);
$('again').onclick=()=>{$('result').hidden=true;$('setup').hidden=false;loadHist()};
}};
