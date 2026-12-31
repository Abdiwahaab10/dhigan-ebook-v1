let english = false
try { english = localStorage.getItem('dhigan-language') === 'en' } catch {}
const en = {
 'Hoyga':'Home','Kaydkayga':'Saved','Dhowaan':'Recent','Maktabaddaada':'Your library',
 'Buugaagta':'Books','Dhowaan la furay':'Recently opened','Natiijooyinka':'Results',
 'Xulashada':'Featured','Magaca A–Z':'Title A–Z','Bogagga ugu badan':'Most pages',
 'Raadi buug…':'Search books…','Beddel iftiinka':'Toggle dark mode','Kala hormari':'Sort books',
 'BUUGGA XULASHADA':'FEATURED BOOK','Eeg buugga':'View book','Muuji kuwo kale ↓':'Show more ↓',
 'Dhammaan':'All','Suugaan':'Literature','Horumarinta nafta':'Self-development','Diin':'Religion',
 'Ganacsi':'Business','Waxbarasho':'Education','Hubin':'Needs review',
 'Maktabaddaada gaarka ah':'Your personal library','Kaydi':'Save','Ka saar kaydka':'Remove from saved',
 'Xir':'Close','Fur PDF':'Open PDF','Soo dejiso':'Download','Ku fur barnaamijka akhriya':'Open with a reader for',
 'Fayl madhan':'Empty file','PDF aan la xaqiijin':'Unverified PDF','Fure ayuu u baahan yahay':'Password required',
 'Wax buug ah lama helin.':'No books found.',
 'Riix astaanta kaydinta ee buugga aad jeceshahay.':'Select the bookmark on a book to save it here.',
 'Buugaagta aad furto ayaa halkan ka muuqan doona.':'Books you open will appear here.'
}
const tr = key => english ? en[key] || key : key
function translateUI(){
 $('aboutLink').textContent=english?'About':'Ku saabsan'
 document.documentElement.lang=english?'en':'so'
 document.title='Dhigan · '+tr('Maktabaddaada')
 const lang=$('language')
 lang.lang=english?'so':'en'
 lang.querySelector('span').textContent=english?'Soomaali':'English'
 lang.setAttribute('aria-label',english?'U beddel Soomaali':'Switch to English')
 document.querySelectorAll('[data-mode]').forEach((button,i)=>button.textContent=tr(['Hoyga','Kaydkayga','Dhowaan'][i]))
 ;['Xulashada','Magaca A–Z','Bogagga ugu badan'].forEach((key,i)=>$('sort').options[i].textContent=tr(key))
 $('q').placeholder=tr('Raadi buug…')
 $('q').setAttribute('aria-label',$('q').placeholder)
 $('theme').setAttribute('aria-label',tr('Beddel iftiinka'))
 $('sort').setAttribute('aria-label',tr('Kala hormari'))
 $('more').textContent=tr('Muuji kuwo kale ↓')
 document.querySelector('footer').textContent='Dhigan   ✦   '+tr('Maktabaddaada gaarka ah')
 feature()
 render(false)
}
