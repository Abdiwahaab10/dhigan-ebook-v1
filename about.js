const features = [
 ['M21 21l-5-5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 'Raadi adigoo xusuusta hal eray','Geli eray ka mid ah cinwaanka. Waxaad isla markiiba arki doontaa daboolka buugga iyo qaybta uu ku jiro. Riix / si aad raadinta ugu booddo.',
 'Start with a single word','Type part of a title to see matching covers and categories. Press / in the library to jump straight to search.'],
 ['M5 3h14v18l-7-5-7 5Z',
 'Samee liiskaaga akhriska','Taabo calaamadda ku taal geeska daboolka. Buugga waxaad mar kasta ka heli kartaa qaybta Kaydkayga.',
 'Build your reading list','Select the bookmark on a cover to keep that book in Saved. Your next read will be easy to find.'],
 ['M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l4 2',
 'Dib ugu noqo buuggii aad furtay','Haddii aad illowdo cinwaanka, fur Dhowaan. Buuggii kuugu dambeeyey ayaa liiska ugu horreeya.',
 'Find your way back','Forgot the title? Open Recent to see the books you opened, starting with the most recent one.'],
 ['M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1ZM12 6v15',
 'Fur faylashaada','Buugaagtu waxay ku jiraan kombiyuutarkaaga. PDF-ka waxaad ka furi kartaa browser-ka, EPUB iyo DOCX-na barnaamij ku habboon.',
 'Open local files','Your books stay on your computer. Open PDFs in your browser and use a compatible app for EPUB and DOCX files.'],
 ['M2 5h12M8 2v3M12 5Q10 14 2 17M5 8q2 5 7 7M12 22l5-13 5 13M14 18h6',
 'Dooro luqadda kuu fudud','Hal taabasho ku kala beddel Soomaali iyo English. Cinwaannada iyo qoraalka buug kastaa waxay ku sii jiraan afkii lagu qoray.',
 'Switch languages','Choose Somali or English for the interface. Book titles and contents stay in their original language.'],
 ['M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
 'Hagaaji iftiinka bogga','Taabo astaanta dayaxa si aad muuqaalka maktabadda ugu kala beddesho mid ifaya iyo mid madow.',
 'Choose a lighter or darker look','Use the moon button to switch the library between light and dark themes.']
]
let countRun=0
function animateCounts(){
 const run=++countRun
 const counters=[...$('numbers').querySelectorAll('b')]
 counters.forEach(el=>el.textContent='0')
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){counters.forEach(el=>el.textContent=el.dataset.target);return}
 counters.forEach(el=>{
  const target=Number(el.dataset.target),start=performance.now(),duration=1550
  el.textContent='0'
  function frame(now){
   if(run!==countRun)return
   const progress=Math.max(0,Math.min(1,(now-start)/duration))
   const eased=1-Math.pow(1-progress,3)
   el.textContent=Math.round(target*eased).toLocaleString(english?'en-US':'so-SO')
   if(progress<1)requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
 })
}
function drawAbout(){
 const pick=(so,en)=>english?en:so
 document.title=pick('Ku saabsan Dhigan','About Dhigan')
 $('eyebrow').textContent=pick('✦  KU SAABSAN DHIGAN','✦  ABOUT DHIGAN')
 $('headline').textContent=pick('Buugaagtaada, hal meel.','Your books, all in one place.')
 $('lead').textContent=pick('Dhigan waa maktabaddaada gaarka ah. Ka dhex raadi buugaagtaada, dooro kuwa aad rabto inaad akhrido, kuna noqo kuwii aad hore u furtay.','Dhigan is your personal library. Search your collection, save your next read and return to books you’ve opened before.')
 $('explore').textContent=pick('Fur maktabadda →','Explore the library →')
 $('numbers').innerHTML=['',...(books.some(b=>b.f==='Web')?['Web']:[]),'PDF','EPUB','DOCX'].map(f=>'<div><b data-target="'+books.filter(b=>!f||b.f===f).length+'">0</b>'+(f||pick('Wadarta buugaagta','Total books'))+'</div>').join('')
 $('strengths').textContent=pick('Maxaad ku qaban kartaa Dhigan?','What can you do with Dhigan?')
 $('benefits').innerHTML=features.map(([path,so,desc,en,body])=>`<article><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg><h3>${pick(so,en)}</h3><p>${pick(desc,body)}</p></article>`).join('')
 $('note').textContent=pick('Liiskaaga iyo taariikhda akhrisku waxay ku kaydsan yihiin browser-kan. Haddii aad tirtirto xogtiisa, liisaskaas way lumi karaan, balse faylashaadu way kuu hadhayaan.','Your saved list and reading history live in this browser. Clearing browser data can remove those lists, but your book files stay on your computer.')

 const stats=$('numbers')
 if(window.IntersectionObserver){
  counterObserver?.disconnect()
  counterObserver=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    counterObserver.disconnect()
    animateCounts()
   }
  },{threshold:0.15})
  counterObserver.observe(stats)
 }else animateCounts()
}
let counterObserver
