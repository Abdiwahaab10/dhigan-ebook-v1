// Load PDF.js only for visible, locally selected PDFs, one page at a time.
let pendingPreview=Promise.resolve(),pdfModule
const previewObserver=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue
  const el=entry.target
  previewObserver.unobserve(el)
  pendingPreview=pendingPreview.then(()=>previewPDF(el)).catch(()=>{})
 }
},{rootMargin:'250px'})
function observePreviews(root){
 root.querySelectorAll('[data-preview]').forEach(el=>previewObserver.observe(el))
}
async function previewPDF(el){
 if(!el.isConnected)return
 const i=Number(el.dataset.preview),book=books[i]
 if(!book?.file||book.previewFailed)return
 if(!book.c){
  let task
  try{
   pdfModule??=await import('./vendor/pdf.mjs')
   pdfModule.GlobalWorkerOptions.workerSrc=new URL('./vendor/pdf.worker.mjs',document.baseURI).href
   task=pdfModule.getDocument({url:book.u,isEvalSupported:false,disableAutoFetch:true,disableStream:true})
   task.onPassword=()=>task.destroy()
   const doc=await task.promise,page=await doc.getPage(1)
   const size=page.getViewport({scale:1})
   const viewport=page.getViewport({scale:560/Math.max(size.width,size.height)})
   const canvas=document.createElement('canvas')
   canvas.width=Math.ceil(viewport.width)
   canvas.height=Math.ceil(viewport.height)
   await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise
   book.c=canvas.toDataURL('image/jpeg',0.86)
   library.find(item=>item.i===i).c=book.c
  }catch{book.previewFailed=true;return}
  finally{await task?.destroy()}
 }
 document.querySelectorAll('[data-preview="'+i+'"]').forEach(node=>node.outerHTML=cover(book))
}
