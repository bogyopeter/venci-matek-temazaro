// Lapozós kártyamotor témaválasztóval. Cards.start({topics:[{k,name,desc}], items:[{id,t,...}], render:item=>html, title:item=>str, search:item=>str, noun:'szó'})
window.Cards={start(c){
const app=document.getElementById('app');
app.innerHTML=`<section id="choose"><div class="row"><input type="search" id="q" placeholder="Keresés az összes témában (angolul vagy magyarul)" style="flex:1;min-width:240px" aria-label="Keresés"></div>
<div id="hits"></div><div class="topics" id="tl"></div></section>
<section id="view" hidden><div class="crumb"><button id="back">← Témák</button><span class="soft" id="where"></span></div>
<div class="card kcard" id="kc"></div><div class="pager"><button id="prev">← Előző</button><span class="soft" id="cnt"></span><button class="pri" id="next">Következő →</button></div></section>`;
const $=id=>document.getElementById(id);
const tp=el=>{if(window.MathJax&&MathJax.typesetPromise)MathJax.typesetPromise([el]).catch(()=>{});else setTimeout(()=>tp(el),200)};
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const byT=k=>c.items.filter(x=>x.t==k);
$('tl').innerHTML=c.topics.map(t=>`<button data-k="${t.k}"><b>${t.name}</b><span>${byT(t.k).length} ${c.noun} · ${t.desc||''}</span></button>`).join('');
let list=[],i=0,topic=null;
const open=(k,id)=>{topic=c.topics.find(t=>t.k==k);list=byT(k);i=Math.max(0,list.findIndex(x=>x.id==id));$('choose').hidden=true;$('view').hidden=false;show();window.scrollTo({top:0})};
function show(){const it=list[i];$('where').textContent=topic.name;$('kc').innerHTML=c.render(it);$('cnt').textContent=`${i+1} / ${list.length}`;
 $('prev').disabled=i===0;$('next').disabled=i===list.length-1;tp($('kc'))}
$('tl').addEventListener('click',e=>{const b=e.target.closest('button');if(b)open(b.dataset.k)});
$('back').onclick=()=>{$('view').hidden=true;$('choose').hidden=false};
$('prev').onclick=()=>{if(i>0){i--;show()}};$('next').onclick=()=>{if(i<list.length-1){i++;show()}};
$('kc').addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(a){e.preventDefault();const it=c.items.find(x=>x.id==a.dataset.go);if(it)open(it.t,it.id)}});
document.addEventListener('keydown',e=>{if($('view').hidden||e.target.closest('input'))return;if(e.key=='ArrowRight')$('next').click();else if(e.key=='ArrowLeft')$('prev').click()});
$('q').addEventListener('input',()=>{const v=$('q').value.trim().toLowerCase();if(v.length<2){$('hits').innerHTML='';return}
 const h=c.items.filter(x=>c.search(x).toLowerCase().includes(v)).slice(0,12);
 $('hits').innerHTML=h.length?`<div class="topics">${h.map(x=>`<button data-go="${x.id}"><b>${esc(c.title(x))}</b><span>${esc(c.topics.find(t=>t.k==x.t).name)}</span></button>`).join('')}</div>`:'<p class="soft">Nincs találat.</p>'});
$('hits').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){const it=c.items.find(x=>x.id==b.dataset.go);open(it.t,it.id)}});
if(location.hash.length>1){const it=c.items.find(x=>x.id==location.hash.slice(1));if(it)open(it.t,it.id)}
}};
