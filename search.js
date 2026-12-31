const normalizeQuery = text => text.normalize('NFKD').toLowerCase()
 .replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const indexCache = new Map()
function rankBooks(list,query){
 const words = query.split(' ')
 return list.map(book=>{
  if(!indexCache.has(book.id)){
   const title=normalizeQuery(book.t)
   const keywords=normalizeQuery([title,book.altTitle,book.alias,book.cat,en[book.cat],book.f,decodeURIComponent(book.u.split('/').pop())].join(' '))
   indexCache.set(book.id,{title,keywords})
  }
  const {title,keywords}=indexCache.get(book.id)
  if(!words.every(w=>keywords.includes(w)))return null
  const score=(title===query?100:title.startsWith(query)?60:title.includes(query)?40:0)
   +words.reduce((n,w)=>n+((' '+title).includes(' '+w)?5:title.includes(w)?2:0),0)
  return {book,score}
 }).filter(Boolean).sort((a,b)=>b.score-a.score).map(x=>x.book)
}
let matches=[],selected=-1
function hideSearch(){
 $('resultsPanel').hidden=true
 $('q').setAttribute('aria-expanded','false')
 $('q').removeAttribute('aria-activedescendant')
 selected=-1
}
function updateSearch(list,term){
 matches=list.slice(0,5)
 hideSearch()
 $('clearSearch').hidden=!$('q').value
 $('shortcut').hidden=!!$('q').value
 $('clearSearch').setAttribute('aria-label',english?'Clear search':'Tirtir raadinta')
 $('suggestions').setAttribute('aria-label',tr('Natiijooyinka'))
 if(!term || document.activeElement!==$('q') || !matches.length)return
 $('summary').textContent=tr('Natiijooyinka')+' · '+list.length
 $('suggestions').innerHTML=matches.map((b,i)=>`<div id="match${i}" role="option" aria-selected="false" data-match="${i}">
 ${b.c?'<img src="'+b.c+'" alt="">':'<span class="miniCover">✦</span>'}
 <div><b>${esc(b.t)}</b><span>${tr(b.cat)} · ${meta(b)}</span></div>
 <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></div>`).join('')
 $('resultsPanel').hidden=false
 $('q').setAttribute('aria-expanded','true')
}
function connectSearch(){
 const q=$('q'),box=$('search'),panel=$('resultsPanel')
 function clear(){q.value='';q.focus();render()}
 function choose(i){hideSearch();show(matches[i].i)}
 $('clearSearch').onclick=clear
 box.addEventListener('click',e=>{if(e.target===box||e.target.closest('kbd'))q.focus()})
 $('suggestions').onclick=e=>{
  const row=e.target.closest('[data-match]')
  if(row)choose(+row.dataset.match)
 }
 q.onfocus=()=>{if(q.value)render(false)}
 document.addEventListener('pointerdown',e=>{if(!box.contains(e.target))hideSearch()})
 document.addEventListener('focusin',e=>{if(!box.contains(e.target))hideSearch()})
 document.addEventListener('keydown',e=>{
  if(e.key==='/' && !e.ctrlKey && !e.metaKey && !e.altKey && !$('detail').open && e.target!==q){
   e.preventDefault();q.focus();q.select()
  }
 })
 q.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Escape'){e.preventDefault();if(!panel.hidden)hideSearch();else if(q.value)clear();else q.blur();return}
  if(e.key==='Enter'){
   e.preventDefault()
   if(selected>=0)choose(selected)
   else {hideSearch();q.blur()}
   return
  }
  if(!['ArrowDown','ArrowUp'].includes(e.key)||!normalizeQuery(q.value)||!matches.length)return
  e.preventDefault()
  if(panel.hidden)render(false)
  selected=selected<0?(e.key==='ArrowDown'?0:matches.length-1):(selected+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length
  matches.forEach((_,i)=>$('match'+i).setAttribute('aria-selected',String(i===selected)))
  q.setAttribute('aria-activedescendant','match'+selected)
  $('match'+selected).scrollIntoView({block:'nearest'})
 }
}
