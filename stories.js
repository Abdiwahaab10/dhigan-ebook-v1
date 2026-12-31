// Official Somali readers: https://www.storybookscanada.ca/stories/so/
window.stories=[
 [
  "0087",
  "Waxaan jeclahay in aan aqriyo!"
 ],
 [
  "0327",
  "Xayawaan tirin"
 ],
 [
  "0030",
  "Dareen"
 ],
 [
  "0302",
  "Dab"
 ],
 [
  "0156",
  "Yaxaaskii baahnaa"
 ],
 [
  "0002",
  "Fiiri xayawaanada"
 ],
 [
  "0003",
  "Dharka iskuulka"
 ],
 [
  "0120",
  "Timo"
 ],
 [
  "0271",
  "Labo"
 ],
 [
  "0231",
  "Buugi cimilida"
 ],
 [
  "0129",
  "Walal yar oo caajislow ah"
 ],
 [
  "0067",
  "Karin"
 ],
 [
  "0008",
  "Maxaad samaynaysaa?"
 ],
 [
  "0009",
  "Aaway yaanyuurtaydii?"
 ],
 [
  "0112",
  "Jirkeyga"
 ],
 [
  "0111",
  "Waa maxay sababta aysan jeerta ulahayn timo"
 ],
 [
  "0337",
  "Carruur xabkeed"
 ],
 [
  "0210",
  "Tingi iyo lo’dii"
 ],
 [
  "0296",
  "Tom muus iibiyaha"
 ],
 [
  "0027",
  "Go’aan"
 ],
 [
  "0342",
  "Ciqaab"
 ],
 [
  "0089",
  "Kalaay waxay la hadashaa dhirta"
 ],
 [
  "0234",
  "Andiswa xidig kubadda cagta"
 ],
 [
  "0001",
  "Nin aad u dheer"
 ],
 [
  "0095",
  "Zama waa mid aad u wanaagsan!"
 ],
 [
  "0004",
  "Ri, Eey iyo Sac"
 ],
 [
  "0201",
  "Ilmo dameer ah"
 ],
 [
  "0006",
  "Anansi iyo xikmad"
 ],
 [
  "0110",
  "Mir yar: Sheekadii Wangari Mathaay"
 ],
 [
  "0158",
  "Digaagad iyo Galayr"
 ],
 [
  "0324",
  "Maalintii aan ka tagay guriga een magalada aaday"
 ],
 [
  "0141",
  "Digaag iyo hangaraarac"
 ],
 [
  "0066",
  "Nozibele iyo saddexdii timo"
 ],
 [
  "0315",
  "Heestii Sakima"
 ],
 [
  "0291",
  "Waxa ay Vusi walaashiis tiri"
 ],
 [
  "0072",
  "Aargoosigii shimbir-malabka"
 ],
 [
  "0294",
  "Mooskii ayeeyo"
 ],
 [
  "0243",
  "Fasaxyadii lala joogay ayeeyo"
 ],
 [
  "0052",
  "Simbegwire"
 ],
 [
  "0262",
  "Magozwe"
 ]
]

function storyCover(title,i){
 const colors=['#174c48','#873b2d','#223d67','#703557','#365835','#734220']
 const lines=['']
 for(const word of title.split(' ')){
  if(lines.at(-1).length+word.length>15 && lines.at(-1))lines.push('')
  lines[lines.length-1]=(lines.at(-1)+' '+word).trim()
 }
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="300" height="440" viewBox="0 0 300 440">'+
 '<rect width="300" height="440" fill="'+colors[i%6]+'"/><circle cx="'+(90+i%5*30)+'" cy="302" r="68" fill="#ffcb72"/>'+
 '<path fill="#ffffff44" d="M0 340 Q120 220 300 350V440H0Z"/><path fill="#0005" d="M0 330 Q150 410 300 275V440H0Z"/>'+
 '<g text-anchor="middle" fill="#fff5d9"><text x="150" y="45" font-family="sans-serif" font-size="15" letter-spacing="4">SHEEKO</text>'+
 lines.map((s,j)=>'<text x="150" y="'+(151+(j-(lines.length-1)/2)*35)+'" font-family="serif" font-weight="bold" font-size="'+Math.min(31,425/s.length)+'">'+s.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</text>').join('')+
 '<text x="150" y="411" font-family="sans-serif" font-size="15">Storybooks Canada</text></g></svg>'
 return 'data:image/svg+xml,'+encodeURIComponent(svg)
}
const books=window.dhiganBooks?.length?window.dhiganBooks:window.stories.map(([code,t],i)=>({
 id:'story-'+code,t,u:'https://www.storybookscanada.ca/stories/so/'+code+'/',f:'Web',p:0,c:storyCover(t,i),som:true
}))
