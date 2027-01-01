const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],paths={
market:'M3 10h18l-2-6H5l-2 6q2 5 6 0 3 5 6 0 4 5 6 0M5 13v8h14v-8M10 21v-6h4v6',
heart:'M12 21 3 12C-2 5 7 0 12 7 17 0 26 5 21 12Z',
db:'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',
search:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0m-2 5 6 6',
refresh:'M21 10a9 9 0 0 0-16-4l-2 3m0-6v6h6M3 14a9 9 0 0 0 16 4l2-3m0 6v-6h-6',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
list:'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',
filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 0-4 0 2 2 0 1 0 4 0M17 17a2 2 0 1 0-4 0 2 2 0 1 0 4 0',close:'M5 5l14 14M5 19 19 5'}
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
all('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.icon)))
const cats=['Alle','Gewehre','Pistolen','Messer','Handschuhe','Scharfschützen','MPs','Schwere Waffen','Ausrüstung'],types=['','Rifles','Pistols','Knives','Gloves','Sniper','SMGs','Heavy','Equipment'],pics=[null,0,3,14,5,2,17,33,31],wears=['Fabrikneu','Minimale Gebrauchsspuren','Einsatzerprobt','Abgenutzt','Kampfspuren'],codes=['FN','MW','FT','WW','BS'],limits=[0,.07,.15,.38,.45,1]
$('.cats').innerHTML=cats.map((c,j)=>`<button class="${j?'':'on'}">${j?`<img alt="" src="${pics[j]}.webp">`:icon('grid')}${c}</button>`).join('')
wears.forEach((w,i)=>$('#wear').add(new Option(codes[i]+" · "+w,i)))
let data=[],page=0,cat=0,limit=24,fav=new Set(JSON.parse(localStorage.scopeFav||'[]')),filters=['','','',''],rate=.94473,date='2027-01-01T14:29:03Z',fx='2026-12-31'
const grid=$('#grid'),modal=$('dialog'),query=$('input'),usd=()=>$('#currency').selectedIndex,price=p=>p*(usd()?1:rate),money=p=>price(p).toLocaleString('de-DE',{style:'currency',currency:usd()?'USD':'EUR'}),num=f=>f.toFixed(2),color=j=>['221 87 238','102 132 255','255 143 64','38 214 162','144 142 235','233 92 173','255 147 54','186 99 255'][j%8]


const styles=document.createElement('style')
styles.textContent="body{background:#0c0f15}main,.bar{max-width:1600px;width:94%}.bar{height:68px}.title{margin:25px 0 22px}h1{font-size:30px}.workspace{display:grid;grid-template-columns:218px minmax(0,1fr);gap:24px}.sidebar{background:#141820;border:1px solid #262c37;border-radius:14px;padding:16px;height:fit-content}.sidebar h3,.minor{font-size:12px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#a8afbf;margin:4px 0 14px}.sidebar .cats{display:grid;gap:3px;padding-bottom:15px}.sidebar .cats button{background:transparent;border:0;justify-content:start;padding:0 8px;gap:12px;height:39px}.cats button:first-child svg{width:31px}.sidebar .cats button.on,.quick .chosen{background:#bafa5518;color:var(--lime)}.sidebar .cats .on img{filter:brightness(0) saturate(100%) invert(91%) sepia(45%) saturate(901%) hue-rotate(26deg)}.sidebar button:hover{background:#252b37;color:white}.sidefilters{border-top:1px solid var(--edge);padding-top:16px;display:grid;gap:10px}.sidefilters select{width:100%;height:41px;font-size:14px;padding-left:10px}.quick{display:grid;grid-template-columns:1fr 1fr;gap:6px}.quick button{background:#20252f;font-size:13px;padding:9px 0}.quick button.chosen{color:var(--lime);outline:1px solid var(--lime)}#clear{margin:6px 0;font-size:13px;height:32px}.tools{gap:9px;margin-bottom:16px}.tools select{max-width:180px}#wear{max-width:146px}.tools .field{min-width:150px}#grid{gap:16px;grid-template-columns:repeat(4,minmax(0,1fr))}.art{height:clamp(145px,12vw,207px)}.art img{height:100%;top:6%;width:93%}.tag{top:12px;left:12px}.heart{right:10px;top:9px}.weapon{display:flex;align-items:center;gap:0}.grade{font-size:12px;color:var(--grade);margin-left:auto}.weapon:before{background:var(--grade)}.info{padding:9px 15px 14px}.info h2{margin:5px 0 13px;font-size:20px}.price{padding-top:12px}.price b{font-size:20px}.price b small{margin-top:4px}.float div{width:90px}.float{font-size:12px}.float div:after{display:none}.float div,.scale{background:linear-gradient(90deg,#57d69e 7%,#a8df77 7% 15%,#efcb51 15% 38%,#ff9255 38% 45%,#ed646e 45%);position:relative}.scale{margin:19px 0 9px;height:7px;border-radius:4px}.band{position:absolute;height:calc(100% + 6px);top:-3px;left:var(--from);width:max(3px,var(--span));border:1.5px solid #fff;border-radius:3px;box-shadow:0 0 0 1px #12151e}.float .band{height:10px}.list .grade{display:none}.list .info{min-width:0}.list h2{flex:1}.list .weapon{white-space:nowrap}.list .price{min-width:200px}.list .art{flex-shrink:0}.list .art img{top:0}.list .info h2{margin:0}.list .price{padding-top:0}.list .info{padding-top:0;padding-bottom:0}.list article{min-height:104px}dialog:has(.inspect){width:min(950px,96vw);padding:24px;background:#141820}dialog::backdrop{backdrop-filter:blur(5px)}dialog:has(.inspect)>.row{font-size:23px;letter-spacing:-.5px;margin-bottom:18px}.inspect{display:grid;grid-template-columns:1fr 1fr;gap:24px}.inspect section{min-width:0}.inspect .art{height:235px;border:1px solid #ffffff0d}.inspect .art img{height:100%;top:0}.inspect .modes{margin-top:0}.inspect .wears{gap:5px}.inspect .wears button{height:59px;flex-direction:column;gap:6px;font-weight:bold;min-width:0;padding:0}.wears em{font:12px Arial}.inspect .offer{height:54px;gap:10px}.marketIcon{width:29px;height:29px;flex-shrink:0;display:grid;place-items:center;border-radius:8px;font-weight:800;font-size:12px;background:var(--m);color:white}.offer .difference{color:#aeb6c7;font-size:12px;margin-left:auto}.offer .difference+b{margin-left:0}.facts{display:flex;gap:12px;justify-content:space-between;align-items:center;color:#acb4c5;font-size:13px;margin:15px 0}.inspect .condition{margin:19px 0 0}.inspect .primary{margin-top:18px}.inspect .explain{font-size:13px}.related{display:flex;align-items:stretch;gap:10px}.related button{flex:1;min-width:0;flex-direction:column;background:#1c222d;gap:0;border:1px solid #303845;padding:3px 7px 10px}.related button:hover{border-color:#99d953}.related img{height:70px;max-width:100%;object-fit:contain}.related strong{max-width:100%;overflow:hidden;text-overflow:ellipsis;font-size:13px;color:white}.related span{font-size:12px;margin-top:5px;color:var(--lime)}.inspect+.minor{margin-top:20px}.inspect .share{color:#d7e0ef}.inspect .share:hover{color:var(--lime)}body:has(dialog[open]){overflow:hidden}.tools .field:focus-within{border-color:var(--lime)}@media(max-width:1340px){#grid{grid-template-columns:repeat(3,minmax(0,1fr))}.workspace{gap:16px;grid-template-columns:202px minmax(0,1fr)}.sidebar{padding:12px}.tools{flex-wrap:wrap}.tools select{max-width:150px}}@media(max-width:1100px){.workspace{display:block}.sidebar{background:none;border:none;padding:0}.sidebar h3,.quick{display:none}.sidebar .cats{display:flex;gap:6px}.sidebar .cats button{background:#171b23;padding:0 12px}.sidefilters{grid-template-columns:1fr 1fr auto;border:0;padding:0 0 10px;align-items:center}.sidefilters select{min-width:0}.bar{height:auto;min-height:68px}.tools .field{min-width:210px}}@media(max-width:820px){#grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:11px}.inspect{display:block}.inspect .art{height:160px}.inspect .modes{margin-top:18px}.inspect .offer{height:47px}.related{display:grid;grid-template-columns:repeat(2,1fr)}.list .price{min-width:0}.list .info h2{margin:6px 0}.tools .field{flex-basis:100%}.title{margin:18px 0}.list .info{padding:12px 35px 12px 0}.list .weapon{display:block}}@media(max-width:580px){.grade{display:none}.art{height:122px}.info{padding:7px 10px 12px}.info h2,.price b{font-size:17px}.tag{top:6px;left:6px}.heart{top:3px;right:4px}.sidefilters{gap:6px;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto}.sidefilters select{font-size:13px;padding-right:21px;background-position:right 4px center}#clear{font-size:12px}.tools{gap:6px}.tools select{max-width:128px}.inspect .wears em{font-size:11px}.inspect .offer{padding:8px 2px;gap:5px}.inspect .offer b{font-size:13px}dialog:has(.inspect){padding:14px}dialog:has(.inspect)>.row{font-size:18px}.inspect .facts{gap:5px;font-size:12px}.inspect .offer strong{font-size:13px}.inspect .marketIcon{width:23px;height:23px}.price .float{width:100%}.float div{width:100%}.title h1{font-size:26px}.art img{top:10%}.list .price .float{max-width:120px}}"
styles.textContent+='@media(max-width:700px){.workspace .tools #order,.workspace .tools #wear{width:auto;min-width:0;max-width:100%;flex:1 1 92px}.workspace .tools .field{min-width:0;flex:1 0 100%}.workspace .tools .views{flex:none}.inspect .wears{gap:3px}.wears em{letter-spacing:-.35px}}@media(max-width:400px){.inspect .wears em{font-size:10px}.inspect .offer .difference{font-size:11px}.workspace .tools #order{order:2;flex-basis:55%}.workspace .tools .views{order:3}.workspace .tools #wear{flex-basis:55%}.workspace .tools #filter{min-width:90px}}'
document.head.append(styles)
const tiers={'Consumer Grade':['Consumer','#c4ceda'],'Industrial Grade':['Industrial','#83b5ed'],'Mil-Spec Grade':['Mil-Spec','#8a9eff'],'Restricted':['Restricted','#ba91ff'],'Classified':['Classified','#ef80fa'],'Covert':['Covert','#ff8187'],'Extraordinary':['Extraordinary','#ffd06e'],'Contraband':['Contraband','#ffb155']}
const normalize=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g,'')
const catBar=$('.cats')
catBar.insertAdjacentHTML('beforebegin','<div class="workspace"><aside class="sidebar"><h3>Kategorien</h3><div class="sidefilters"><select id="model" aria-label="Waffenmodell"><option value="">Alle Modelle</option></select><select id="rarity" aria-label="Seltenheit"><option value="">Seltenheit</option></select><div class="quick"></div><button id="clear">Zurücksetzen</button></div></aside><div class="results"></div></div>')
$('.sidefilters').before(catBar)
$('.results').append($('.tools'),grid,$('#more'))
const model=$('#model'),rarity=$('#rarity')
for(const tier of Object.keys(tiers))rarity.add(new Option(tier,tier))
function models(){
 model.length=1
 const names=new Set(data.filter(x=>!cat||group(x)===types[cat]).map(x=>x.w))
 for(const w of [...names].sort())model.add(new Option(w,w))
}
model.onchange=rarity.onchange=()=>render()
function budgets(){
 $('.quick').innerHTML=[10,25,50,100].map(v=>'<button class="'+(+filters[1]===v?'chosen':'')+'" data-max="'+v+'">Bis '+v+(usd()?' $':' €')+'</button>').join('')
}
$('.quick').onclick=e=>{const v=e.target.dataset.max;if(v){filters[0]='';filters[1]=filters[1]===v?'':v;render()}}
$('#clear').onclick=()=>all('nav button')[page].click()
query.placeholder='Skin oder Waffe suchen …'
const track=(lo,hi)=>'<span class="band" style="--from:'+lo*100+'%;--span:'+(hi-lo)*100+'%"></span>'
const possible=(x,k)=>Math.max(x.a,limits[k])<Math.min(x.b,limits[k+1])
function readLink(){
 const [key,wear]=location.hash.slice(1).split('/')
 if(!key)return
 const x=data.find(v=>v.key===key),i=codes.indexOf(wear)
 if(x&&i>=0&&possible(x,i))details(x,i)
}
window.addEventListener('hashchange',()=>{if(!location.hash&&active)modal.close();else readLink()})
function group(x){return ['AWP','SSG 08','G3SG1','SCAR-20'].includes(x.w)?'Sniper':x.c}
function art(x){return `<div class=art style="--rgb:${color(x.j)}"><img alt="${x.n}" src="${x.local?x.j+'.webp':x.u}" onerror="this.onerror=null;this.src='${x.u.replace('community.akamai.steamstatic.com','community.fastly.steamstatic.com')}'"></div>`}
function render(reset=true){
 if(reset)limit=24
 budgets()
 const q=query.value.trim().split(/\s+/).map(normalize),w=$('#wear').value,[lo,hi,min,max]=filters
 let result=[]
 for(const x of data){
 if(page===2&&!fav.has(x.n)||cat&&group(x)!==types[cat]||model.value&&x.w!==model.value||rarity.value&&x.r!==rarity.value||!q.every(t=>x.key.includes(t)))continue
 let best
 x.p.forEach((p,k)=>{
 const a=Math.max(x.a,limits[k]),b=Math.min(x.b,limits[k+1])
 if(!p||w!==''&&k!=w||price(p)<+lo||hi&&price(p)>+hi||b<+min||max&&a>+max||a>=b)return
 if(!best||p<best.p)best={x,p,k,a,b}
 })
 if(best)result.push(best)
 }
 const sort=$('#order').selectedIndex
 if(sort)result.sort((u,v)=>[null,u.p-v.p,v.p-u.p,u.x.n.localeCompare(v.x.n),u.a-v.a][sort])
 $('.count').textContent=result.length.toLocaleString('de-DE')
 $('#filter').innerHTML=icon('filter')+'Filter'+(filters.some(Boolean)?' •':'')
 grid.innerHTML=result.slice(0,limit).map(({x,p,k,a,b})=>`<article tabindex=0 data-k="${k}" data-j="${x.j}" style="--rgb:${color(x.j)};--grade:${tiers[x.r][1]}">${art(x)}<span class=tag title="${wears[k]}">${codes[k]}</span><button class="heart ${fav.has(x.n)?'on':''}" aria-label="Favorit – ${x.n}" aria-pressed="${fav.has(x.n)}">${icon('heart')}</button><div class=info><div class=weapon>${x.n.startsWith('★')?'★ ':''}${x.w}<span class=grade>${tiers[x.r][0]}</span></div><h2>${x.n.split(' | ')[1]||x.n}</h2><div class=price><b>${money(p)}<small>${quotes(x,k)[0].name}</small></b><div class=float title="Float-Bereich · ${wears[k]}">${num(a)} – ${num(b)}<div>${track(a,b)}</div></div></div></div></article>`).join('')||`<p style="grid-column:1/-1;text-align:center">${page===2&&!fav.size?'Mit dem Herz am Skin speicherst du deine Favoriten.':'Keine Treffer. Ändere die Suche oder die Filter.'}</p>`
 $('#more').hidden=result.length<=limit
 $('footer').textContent='Niedrigster verfügbarer Angebotspreis je Skin im Preisstand · CSFloat, LIS-SKINS und Skinport über CS2 Trader · '+(usd()?'USD':'EUR umgerechnet zum Kurs vom '+fx)+' · Katalog von ByMykel · Bilder von Valve'
}
function dialog(title,body){
 modal.innerHTML=`<div class=row><strong>${title}</strong><button aria-label=Schließen>${icon('close')}</button></div>${body}`
 modal.querySelector('button').onclick=()=>modal.close();if(!modal.open)modal.showModal()
}
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left||e.target===modal&&e.clientX>modal.getBoundingClientRect().right)modal.close()}
const markets=['CSFloat','LIS-SKINS','Skinport','BUFF Market','SkinSwap']
const english=['Factory New','Minimal Wear','Field-Tested','Well-Worn','Battle-Scarred']
function quotes(x,i){
 return markets.map((name,j)=>({name,j,p:j<3?x.offers[i][j]:null})).sort((a,b)=>(a.p||Infinity)-(b.p||Infinity))
}
function applyQuotes(r){
 data.forEach((x,j)=>{x.offers=r.rows[j];x.p=codes.map((_,i)=>quotes(x,i)[0].p)})
 date=r.date;if(r.rate){rate=r.rate;fx=r.fx}
}
function links(x,i){
 const min=Math.max(limits[i],x.a),max=Math.min(limits[i+1],x.b),full=x.n+' ('+english[i]+')',enc=encodeURIComponent(full).replaceAll('(','%28').replaceAll(')','%29')
 const slug=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f'’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
 const suffix=slug(english[i]),base=slug(x.n),paint=x.n.includes('Doppler')?{}:{paintIndex:x.i}
 const db='https://csfloat.com/db?'+new URLSearchParams({name:x.n,defIndex:x.d,...paint,min,max})
 const urls=['https://csfloat.com/search?'+new URLSearchParams({category:1,sort_by:'lowest_price',market_hash_name:full,min_float:min,max_float:max}),
 'https://lis-skins.com/market/csgo/'+(x.n.startsWith('★')?'%E2%98%85-':'')+base+'-'+suffix+'/',
 'https://skinport.com/market?search='+enc+'&sort=price&order=asc',
 'https://buff.market/market/goods/cs2/'+enc,
 'https://skinswap.com/skins/'+base+'/'+suffix]
 return {min,max,db,urls}
}
let active=null
function details(x,i,sell=false){
 active={x,i,sell}
 const {min,max,db,urls}=links(x,i),offers=quotes(x,i),bid=x.offers[i][3],n=offers.filter(v=>v.p).length
 const selling=['https://csfloat.com/sell','https://lis-skins.com/','https://skinport.com/sell-cs2-skins',urls[3]+'?tab=Sell','https://skinswap.com/sell']
 const same=data.filter(y=>y!==x&&y.w===x.w&&y.p[i]).sort((a,b)=>Math.abs(a.p[i]-(x.p[i]||0))-Math.abs(b.p[i]-(x.p[i]||0))).slice(0,4)
 const cheapest=offers[0].p
 const panels=(sell?[...offers].sort((a,b)=>a.j-b.j):offers).map(({name,j,p})=>{
 const best=!sell&&n>1&&p===cheapest
 const delta=!sell&&p>cheapest?'<span class="difference">+'+money(p-cheapest)+'</span>':''
 const mark='<i class="marketIcon" style="--m:'+['#4d61be','#a04178','#196c88','#325b9f','#8050c0'][j]+'">'+['CF','LS','SP','B','SS'][j]+'</i>'
 return `<a class="offer ${best?'winner':''}" target="_blank" rel="noopener noreferrer" href="${sell?selling[j]:urls[j]}">${mark}<strong>${name}</strong>${best?'<span>Bestpreis</span>':delta}<b>${sell?(j===0&&bid?money(bid)+' Gebot':'Zum Verkauf'):(p?money(p):'Preis prüfen')}</b></a>`
 }).join('')
 const states=codes.map((code,k)=>'<button title="'+wears[k]+'" aria-pressed="'+(k===i)+'" '+(possible(x,k)?'':'disabled')+'>'+code+'<em>'+(x.p[k]?money(x.p[k]):'–')+'</em></button>').join('')
 const more=same.map(y=>'<button><img src="'+(y.local?y.j+'.webp':y.u)+'" alt=""><strong>'+(y.n.split(' | ')[1]||y.n)+'</strong><span>'+money(y.p[i])+'</span></button>').join('')
 const note=sell?'CSFloat zeigt das höchste erfasste Kaufgebot vor Gebühren. Wähle beim Anbieter deinen Skin aus dem Inventar.':'Angebotspreise für '+codes[i]+' vor Gebühren. Anbieter ohne Preisangabe fließen nicht in den Vergleich ein.'
 history.replaceState(null,'','#'+x.key+'/'+codes[i])
 dialog(x.n,`<div class="inspect"><section>${art(x)}
 <div class="facts"><strong style="color:${tiers[x.r][1]}">${x.r}</strong><span>${x.n.includes('Doppler')?'Alle Phasen':'Paint #'+x.i}</span><button class="share">Link kopieren</button></div>
 <div class="wears">${states}</div>
 <div class="row condition"><strong>${wears[i]}</strong><small>Float ${num(min)} – ${num(max)}</small></div>
 <div class="scale">${track(min,max)}</div>
 <a class=primary target=_blank rel=noopener href="${db}">${icon('db')} CSFloat-Datenbank · ${codes[i]}</a></section>
 <section><div class=modes><button aria-pressed="${!sell}">Kaufen</button><button aria-pressed="${sell}">Verkaufen</button></div>
 ${panels}<p class=explain>${note} ${stamp()}.</p></section></div>
 ${same.length?'<h3 class="minor">Ähnliche Preise · '+x.w+' · '+codes[i]+'</h3><div class="related">'+more+'</div>':''}`)
 $('.share').onclick=async e=>{const btn=e.currentTarget;try{await navigator.clipboard.writeText(location.href);btn.textContent='Kopiert'}catch{prompt('Link zum Skin',location.href)}}
 all('.related button').forEach((b,k)=>b.onclick=()=>{details(same[k],i,sell);modal.scrollTop=0})
 all('.wears button').forEach((b,k)=>b.onclick=()=>{details(x,k,sell);all('.wears button')[k].focus({preventScroll:true})})
 all('.modes button').forEach((b,k)=>b.onclick=()=>details(x,i,!!k))
}
modal.onclose=()=>{if(active)history.replaceState(null,'',location.pathname+location.search);active=null}
grid.onclick=e=>{
 const a=e.target.closest('article');if(!a)return
 const x=data[a.dataset.j],h=e.target.closest('button')
 if(!h)return details(x,+a.dataset.k)
 fav.has(x.n)?fav.delete(x.n):fav.add(x.n);localStorage.scopeFav=JSON.stringify([...fav]);if(page===2)render(false);else{h.classList.toggle('on');h.setAttribute('aria-pressed',fav.has(x.n))}
}
grid.onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('article'))e.target.click()}
$('#filter').onclick=()=>{
 dialog('Preis und Float',`<form><div class=row>${['Preis von','Preis bis','Float von','Float bis'].map((s,i)=>`${i===2?'</div><div class=row>':''}<label>${s}<input type=number min=0 step=any ${i>1?'max=1':''} value="${filters[i]}" placeholder="${i%2?i===3?'1':'∞':'0'}"></label>`).join('')}</div><small>Zeigt Zustände, deren Float-Spanne sich mit deiner Auswahl überschneidet.</small><div class=row><button type=reset>Zurücksetzen</button><button class=primary>Anwenden</button></div></form>`)
 $('form').onreset=()=>{filters=['','','',''];modal.close();render()}
 $('form').onsubmit=e=>{e.preventDefault();const f=all('form input').map(i=>i.value);if(f[1]&&+f[0]>+f[1]||f[3]&&+f[2]>+f[3])return $('form small').textContent='Der Mindestwert muss kleiner oder gleich dem Höchstwert sein.';filters=f;modal.close();render()}
}
function tabs(s,fn){const els=all(s+' button');els.forEach((el,i)=>el.onclick=()=>{els.forEach(b=>b.classList.toggle('on',el===b));fn(i)})}
tabs('.cats',i=>{cat=i;models();render()});tabs('.views',i=>grid.classList.toggle('list',!!i))
tabs('nav',i=>{page=i;rarity.value='';$('h1').textContent=['CS2 Skin-Markt','Float-Datenbank','Favoriten'][i];query.value='';filters=['','','',''];$('#wear').value='';$('#order').selectedIndex=i===1?4:0;$('.cats button').click();$('#dbinfo')?.remove();if(i===1){$('.title').insertAdjacentHTML('afterend','<p id=dbinfo class="row muted" style="flex-wrap:wrap;margin-top:-8px">Wähle einen Skin für seine Float-Spanne und die Suche nach Exemplaren bei CSFloat. <a style="color:var(--lime)" href="https://csfloat.com/db" target=_blank rel=noopener>CSFloat DB öffnen</a></p>')}})
query.oninput=()=>render();$('#wear').onchange=$('#order').onchange=()=>render();$('#currency').onchange=()=>{filters[0]=filters[1]='';render(false)}
$('#more').onclick=()=>{limit+=24;render(false)}
function stamp(){return 'Stand: '+new Date(date).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'})}
async function refresh(){
 $('#refresh').disabled=true
 try{
 let res=await fetch(location.hostname.endsWith('.github.io')?'quotes.json':'prices',{cache:'no-store',signal:AbortSignal.timeout(12000)}),r=await res.json()
 if(!r.rows||r.rows.length!==data.length||!r.date||Date.parse(r.date)<Date.parse(date))throw Error()
 applyQuotes(r);render(false);if(active&&modal.open)details(active.x,active.i,active.sell);$('#status').textContent=stamp()
 }catch{$('#status').textContent=stamp()+' · Gespeichert'}
 $('#refresh').disabled=false
}
$('#refresh').onclick=refresh
Promise.all(['catalog.json','quotes.json'].map(f=>fetch(f,{cache:'no-cache'}).then(r=>r.json()))).then(([d,r])=>{
 const seen=new Set(),duplicates=new Set()
 for(const item of d){const id=normalize(item.n);if(seen.has(id))duplicates.add(id);seen.add(id)}
 data=d.map((x,j)=>{const id=normalize(x.n);return {...x,j,key:duplicates.has(id)?id+'-'+x.i:id}})
 models();applyQuotes(r);render();readLink();$('#status').textContent=stamp()}).catch(()=>{$('#status').textContent='Laden fehlgeschlagen';$('#more').hidden=true;$('#refresh').onclick=()=>location.reload()})
