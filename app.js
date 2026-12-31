const $=x=>document.getElementById(x),esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const read=k=>{try{return JSON.parse(localStorage.getItem('dhigan-'+k)||'[]')}catch{return []}}
const write=(k,v)=>{try{localStorage.setItem('dhigan-'+k,JSON.stringify(v))}catch{}}
let saved=read('saved'),recent=read('recent'),mode=0,filter='Dhammaan',limit=24,slide=0
const picks=books.map((b,i)=>i).filter(i=>books[i].c).slice(0,3),order=[73,21,41,44,65,39,47,5,19,92,91,17,93,11,74,84,88,89]
const cats=['Dhammaan','Suugaan','Horumarinta nafta','Diin','Ganacsi','Waxbarasho','EPUB','DOCX','Hubin']
const category=t=>/salaa|islaam|islam|qura|saka[dt]|nabi|caqiid|soonk|tafsi|tafsee|qabr|allaah|xadiis|diin|qadri|selaf|qiyaam|jann|akhira|aakhira|qudu|muslim|duco|jimcah|layla|kariim|soonka/i.test(t)?3:/maalgel|hodan|lacag|money|ganac|forex|crypto|suuq|rich dad|mashruuc|iibi|business|dhaqaal/i.test(t)?4:/nafta|maskax|habits|maanka|wahsi|awood|waaberi|riyad|caado|guush|routine|plan|challenge|day|power|guul|farsamo|horumar|walbahaar|isbed|xasuust|5am|talooyin/i.test(t)?2:/barash|cilmi|aqoon|qaamuus|network|computer|qalin|research|afka|luuqad|xarf|dugsi|carabi|akhris|qoraal|adobe|text|style|taariikh|sooyaal|naxw|arday|writing|study|graphic|font|photoshop|dastuur/i.test(t)?5:1
const library=books.map((b,i)=>({...b,i,cat:cats[category(b.t)]})).sort((a,b)=>Number(!!b.featured)-Number(!!a.featured)||(a.status?1000:order.includes(a.i)?order.indexOf(a.i):100)-(b.status?1000:order.includes(b.i)?order.indexOf(b.i):100))
function cover(b){
 if(b.landscape)return '<span class="cover landscape"><img src="'+b.c+'" alt=""></span>'
 if(b.artist)return '<span class="cover illustrated tone'+(b.i%5)+'"><img loading="lazy" alt="" src="'+b.c+'"><span>'+esc(b.t)+'</span></span>'
 const preview=b.file&&!b.c?' data-preview="'+b.i+'"':''
 return '<span class="cover tone'+(b.i%5)+'"'+preview+'>'+(b.c?'<img loading="lazy" alt="" src="'+b.c+'">':'<b>✦<br><br>'+esc(b.t)+'</b>')+'</span>'
}
function credit(b){
 if(b.altTitle)return '<p>'+esc(b.altTitle)+' · Soomaali / English</p>'
 if(!b.artist)return ''
 return '<p class="credit">'+(english?'Illustration by ':'Sawirka waxaa sameeyey ')+esc(b.artist)+' · <a href="'+b.license+'" target="_blank" rel="noreferrer">'+b.cc+'</a></p>'
}
function meta(b){if(b.f==='Web')return 'Storybooks Canada · SO / EN';return b.f+(b.p?' · '+b.p+(english?(b.p===1?' page':' pages'):' bog'):'')+(b.status?' · '+tr(b.status):'')}
function feature(){
 if(!picks.length){
  $('feature').innerHTML='<small>DHIGAN</small><h1>'+tr('Maktabaddaada')+'</h1><p>'+(books.length?books.length+' '+tr('Buugaagta'):(english?'Add your books to the library folder and run python3 build.py to get started.':'Buugaagta geli galka library, ka dibna orodsi python3 build.py.'))+'</p>'
  return
 }
 const b=books[picks[slide]]
 $('feature').innerHTML='<small>✦ &nbsp; '+tr('BUUGGA XULASHADA')+'</small><h1>'+esc(b.t.split(' (')[0])+'</h1><p>'+tr(cats[category(b.t)])+' &nbsp; · &nbsp; '+meta(b)+'</p><button class="cta" data-open="'+picks[slide]+'">'+tr('Eeg buugga')+' &nbsp; →</button>'
 $('art').innerHTML=(picks.length===3?[picks[(slide+1)%3],picks[slide],picks[(slide+2)%3]]:picks).map(i=>'<button data-open="'+i+'" aria-label="'+esc(books[i].t).replaceAll('"','&quot;')+'">'+cover(books[i])+'</button>').join('')
 $('dots').innerHTML=picks.map((_,i)=>'<button aria-label="'+tr('Xulashada')+' '+(i+1)+'" data-slide="'+i+'" class="'+(slide===i?'on':'')+'"></button>').join('')
}
function render(reset=true){
 if(reset)limit=24
 const term=normalizeQuery($('q').value)
 $('hero').hidden=!!(term||mode||filter!==cats[0])
 const about=mode===3
 $('catalog').hidden=about
 $('aboutPage').hidden=!about
 document.querySelectorAll('#tabs > *').forEach((tab,i)=>{
  tab.classList.toggle('on',i===mode)
  if(i===mode)tab.setAttribute('aria-current','page')
  else tab.removeAttribute('aria-current')
 })
 if(about){
  hideSearch()
  $('clearSearch').hidden=true
  $('shortcut').hidden=false
  drawAbout()
  return
 }
 document.title='Dhigan · '+tr(['Maktabaddaada','Kaydkayga','Dhowaan'][mode])
 $('importBooks').hidden=!!mode
 $('localTitle').textContent=english?'Add your own books':'Ku dar buugaagtaada'
 $('privacy').textContent=english?'Files stay on this device. Select them again after refreshing.':'Faylashaadu qalabkan ayay ku ekaanayaan. Mar kale dooro markaad bogga cusboonaysiiso.'
 $('folderBtn').textContent=english?'Choose folder':'Dooro gal'
 $('filesBtn').textContent=english?'Choose files':'Dooro faylal'
 $('filters').innerHTML=cats.map((c,i)=>i&&!library.some(b=>b.cat===c||b.f===c||(c==='Hubin'&&b.status))?'':'<button data-filter="'+i+'" class="'+(c===filter?'on':'')+'">'+tr(c)+'</button>').join('')
 let list=library.filter(b=>(!mode||(mode===1?saved:recent).includes(b.id))&&(filter===cats[0]||filter===b.cat||filter===b.f||(filter==='Hubin'&&b.status)))
 if(term) list=rankBooks(list,term)
 if($('sort').value==='az')list.sort((a,b)=>a.t.localeCompare(b.t))
 else if($('sort').value==='pages')list.sort((a,b)=>b.p-a.p)
 else if(mode===2)list.sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id))
 $('title').innerHTML=(term?tr('Natiijooyinka'):tr(['Buugaagta','Kaydkayga','Dhowaan la furay'][mode]))+' <span>('+list.length+')</span>'
 previewObserver.disconnect()
 $('grid').innerHTML=list.slice(0,limit).map(b=>'<article><button class="book" data-open="'+b.i+'">'+cover(b)+'<strong>'+esc(b.t)+'</strong><span class="meta">'+meta(b)+'</span></button><button aria-label="'+(saved.includes(b.id)?tr('Ka saar kaydka'):tr('Kaydi'))+'" data-save="'+b.i+'" class="save '+(saved.includes(b.id)?'saved':'')+'"><svg viewBox="0 0 24 24"><path d="M5 4Q5 2 7 2H17Q19 2 19 4V21L12 16L5 21Z"/></svg></button></article>').join('')||'<p style="grid-column:1/-1">'+(term||filter!==cats[0]?tr('Wax buug ah lama helin.'):mode===1?tr('Riix astaanta kaydinta ee buugga aad jeceshahay.'):tr('Buugaagta aad furto ayaa halkan ka muuqan doona.'))+'</p>'
 $('more').hidden=list.length<=limit
 observePreviews($('grid'))
 updateSearch(list,term)
}
function show(i){
 const b=books[i],d=$('detail')
 d.innerHTML='<button class="close" aria-label="'+tr('Xir')+'">×</button><div class="info">'+cover(b)+'<div><h2 id="bookTitle">'+esc(b.t)+'</h2><p>'+meta(b)+(b.f==='Web'?'':' · '+b.s+' MB')+'</p>'+(b.f!=='PDF'&&b.f!=='Web'?'<p>'+tr('Ku fur barnaamijka akhriya')+' '+b.f+'.</p>':'')+credit(b)+'<div class="actions">'+(b.status==='Fayl madhan'?'':'<a class="cta" data-read="'+i+'" href="'+b.u+'" '+(b.f==='Web'?'target="_blank" rel="noreferrer">'+(english?'Read story':'Akhri sheekada')+' ↗':b.f==='PDF'?'target="_blank" rel="noopener">'+tr('Fur PDF')+' ↗':'download="'+esc(b.t).replaceAll('"','&quot;')+'.'+b.f.toLowerCase()+'">'+tr('Soo dejiso')+'')+'</a>')+'<button data-save="'+i+'">'+(saved.includes(b.id)?tr('Ka saar kaydka'):tr('Kaydi'))+'</button></div></div></div>'
 if(!d.open)d.showModal()
 observePreviews(d)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('button,a');if(!a)return
 const x=a.dataset
 if(a.classList.contains('close'))$('detail').close()
 if('mode'in x)navigate(+x.mode)
 if('filter'in x){filter=cats[x.filter];render()}
 if('slide'in x){slide=+x.slide;feature()}
 if('open'in x)show(+x.open)
 if('save'in x){const id=books[x.save].id;saved=saved.includes(id)?saved.filter(k=>k!==id):[id,...saved];write('saved',saved);render(false);if($('detail').open)show(+x.save)}
 if('read'in x){const id=books[x.read].id;recent=[id,...recent.filter(k=>k!==id)];write('recent',recent);render(false)}
})
$('more').onclick=()=>{limit+=24;render(false)}
$('sort').onchange=()=>render()
$('q').oninput=()=>{
 if(mode===3 && $('q').value.trim())navigate(0,true)
 else render()
}
document.body.classList.toggle('dark',read('dark')===true)
$('theme').onclick=()=>write('dark',document.body.classList.toggle('dark'))
$('language').onclick=()=>{
 english=!english
 try{localStorage.setItem('dhigan-language',english?'en':'so')}catch{}
 translateUI()
}

const routes=['home','saved','recent','about']
function routeMode(){return Math.max(0,routes.indexOf(location.hash.slice(1)))}
function displayMode(next,keepQuery=false){
 if($('detail').open)$('detail').close()
 mode=next
 filter=cats[0]
 if(!keepQuery)$('q').value=''
 $('sort').value='default'
 render()
 window.scrollTo(0,0)
}
function navigate(next,keepQuery=false){
 if(routeMode()!==next)location.hash=routes[next]
 displayMode(next,keepQuery)
}
window.addEventListener('hashchange',()=>{
 if(mode!==routeMode())displayMode(routeMode())
})
mode=routeMode()
translateUI()

for(const key of ['folder','files']){
 const input=$(key)
 $(key+'Btn').onclick=()=>input.click()
 input.onchange=()=>{
  const ids=new Set(books.map(b=>b.id)), added=[]
  for(const file of input.files){
   if(!file.size||!/[.](pdf|epub|docx)$/i.test(file.name)||/\/Backups\//i.test(file.webkitRelativePath))continue
   const id='local-'+file.name+'-'+file.size+'-'+file.lastModified
   if(ids.has(id))continue
   ids.add(id)
   const f=file.name.split('.').pop().toUpperCase()
   const t=file.name.replace(/\.[^.]+$/,'').replace(/@somali(library|books)\s*[-_]?/ig,'').replaceAll('_',' ').trim()||file.name
   const blob=file.slice(0,file.size,f==='PDF'?'application/pdf':'application/octet-stream')
   const b={id,t,f,i:books.length,file:f==='PDF',u:URL.createObjectURL(blob),s:(file.size/1048576).toFixed(1),c:'',p:0}
   added.push({...b,i:books.length,cat:cats[category(t)]})
   books.push(b)
  }
  input.value=''
  library.unshift(...added)
  displayMode(0)
  $('privacy').textContent=added.length?(english?'Books added on this device: ':'Buugaagta lagu daray qalabkan: ')+added.length:
   (english?'No new PDF, EPUB or DOCX files found.':'Lama helin faylal cusub oo PDF, EPUB ama DOCX ah.')
  $('importBooks').scrollIntoView({block:'center'})
 }
}
