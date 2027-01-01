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
function group(x){return ['AWP','SSG 08','G3SG1','SCAR-20'].includes(x.w)?'Sniper':x.c}
function art(x){return `<div class=art style="--rgb:${color(x.j)}"><img alt="${x.n}" src="${x.local?x.j+'.webp':x.u}" onerror="this.onerror=null;this.src='${x.u.replace('community.akamai.steamstatic.com','community.fastly.steamstatic.com')}'"></div>`}
function render(reset=true){
 if(reset)limit=24
 const q=query.value.trim().toLowerCase().split(/\s+/),w=$('#wear').value,[lo,hi,min,max]=filters
 let result=[]
 for(const x of data){
 if(page===2&&!fav.has(x.n)||cat&&group(x)!==types[cat]||!q.every(t=>x.n.toLowerCase().includes(t)))continue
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
 grid.innerHTML=result.slice(0,limit).map(({x,p,k,a,b})=>`<article tabindex=0 data-k="${k}" data-j="${x.j}" style="--rgb:${color(x.j)}">${art(x)}<span class=tag title="${wears[k]}">${codes[k]}</span><button class="heart ${fav.has(x.n)?'on':''}" aria-label="Favorit – ${x.n}" aria-pressed="${fav.has(x.n)}">${icon('heart')}</button><div class=info><div class=weapon>${x.n.startsWith('★')?'★ ':''}${x.w}</div><h2>${x.n.split(' | ')[1]||x.n}</h2><div class=price><b>${money(p)}<small>${quotes(x,k)[0].name}</small></b><div class=float title="Float-Bereich · ${wears[k]}">${num(a)} – ${num(b)}<div style="--pos:${a*100}%"></div></div></div></div></article>`).join('')||`<p style="grid-column:1/-1;text-align:center">${page===2&&!fav.size?'Mit dem Herz am Skin speicherst du deine Favoriten.':'Keine Treffer. Ändere die Suche oder die Filter.'}</p>`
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
 const panels=offers.map(({name,j,p})=>{
 const best=!sell&&n>1&&p===offers[0].p
 return `<a class="offer ${best?'winner':''}" target="_blank" rel="noopener noreferrer" href="${sell?selling[j]:urls[j]}"><strong>${name}</strong>${best?'<span>Bestpreis</span>':''}<b>${sell?(j===0&&bid?money(bid)+' Gebot':'Zum Verkauf'):(p?money(p):'Preis prüfen')}</b></a>`
 }).join('')
 dialog(x.n,art(x)+`<div class=wears>${codes.map((code,k)=>`<button title="${wears[k]}" aria-pressed="${k===i}" ${Math.max(x.a,limits[k])>=Math.min(x.b,limits[k+1])?'disabled':''}>${code}</button>`).join('')}</div>
 <div class="row condition"><strong>${wears[i]}</strong><small>Float ${num(min)} – ${num(max)}</small></div>
 <div class=modes><button aria-pressed="${!sell}">Kaufen</button><button aria-pressed="${sell}">Verkaufen</button></div>
 ${panels}<p class=explain>${sell?'CSFloat zeigt das höchste erfasste Kaufgebot vor Gebühren. Für andere Anbieter liegen keine vergleichbaren Gebote vor. Wähle den Skin im Inventar des Anbieters.':'Verglichen werden die erfassten Angebote für '+codes[i]+' vor möglichen Gebühren. „Preis prüfen“ öffnet den Anbieter ohne Preisvergleich.'} ${stamp()}.</p>
 <a class=primary target=_blank rel=noopener href="${db}">${icon('db')} CSFloat-Datenbank · ${codes[i]}</a>`)
 all('.wears button').forEach((b,k)=>b.onclick=()=>{details(x,k,sell);all('.wears button')[k].focus({preventScroll:true})})
 all('.modes button').forEach((b,k)=>b.onclick=()=>details(x,i,!!k))
}
modal.onclose=()=>active=null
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
tabs('.cats',i=>{cat=i;render()});tabs('.views',i=>grid.classList.toggle('list',!!i))
tabs('nav',i=>{page=i;$('h1').textContent=['CS2 Skin-Markt','Float-Datenbank','Favoriten'][i];query.value='';filters=['','','',''];$('#wear').value='';$('#order').selectedIndex=i===1?4:0;$('.cats button').click();$('#dbinfo')?.remove();if(i===1){$('.title').insertAdjacentHTML('afterend','<p id=dbinfo class="row muted" style="flex-wrap:wrap;margin-top:-8px">Wähle einen Skin für seine Float-Spanne und die Suche nach Exemplaren bei CSFloat. <a style="color:var(--lime)" href="https://csfloat.com/db" target=_blank rel=noopener>CSFloat DB öffnen</a></p>')}})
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
Promise.all(['catalog.json','quotes.json'].map(f=>fetch(f).then(r=>r.json()))).then(([d,r])=>{data=d.map((x,j)=>({...x,j}));applyQuotes(r);render();$('#status').textContent=stamp();refresh()})
