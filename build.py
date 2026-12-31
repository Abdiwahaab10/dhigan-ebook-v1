from pathlib import Path
import re,subprocess as sp,json,hashlib,urllib.parse,concurrent.futures as cf,zipfile,os
from PIL import Image
from io import BytesIO
os.chdir(Path(__file__).parent)
Path('library').mkdir(exist_ok=True)
Path('covers').mkdir(exist_ok=True)
def process(p):
 with p.open('rb') as f:id=hashlib.file_digest(f,'sha256').hexdigest()[:16]
 t=re.sub(r'(?i)@somali(library|books)\s*[-_]?|\((HDD|\d)\)|-?kaydbooks|[- ]?garanuug.com','',p.stem).replace('_',' ').strip(' -.')
 if t.isupper() or t.islower():t=t.title()
 ext=p.suffix[1:].upper();c=Path('covers/'+id+'.jpg');pages=0
 try:
  if ext=='PDF':
   info=sp.check_output(['pdfinfo',p],stderr=sp.DEVNULL,timeout=12).decode(errors='ignore')
   pages=int(re.search('Pages:\\s+(\\d+)',info)[1])
   if not c.exists():sp.run(['pdftoppm','-f','1','-l','1','-singlefile','-scale-to','550','-jpeg',p,str(c.with_suffix(''))],timeout=25,stderr=sp.DEVNULL)
  if ext=='EPUB':
   with zipfile.ZipFile(p) as z:
    a=next(n for n in z.namelist() if re.search('cover.*[.](jpg|jpeg|png)$',n,re.I))
    im=Image.open(BytesIO(z.read(a))).convert('RGB');im.thumbnail((420,550));im.save(c)
 except Exception:pass
 return dict(id=id,t=t or p.stem,u=urllib.parse.quote(str(p)),f=ext,p=pages,c=str(c) if c.exists() else '',s=round(p.stat().st_size/1048576,1),som='1 Somali Books' in str(p))
with cf.ThreadPoolExecutor(4) as pool:books=list(pool.map(process,sorted(p for p in Path('library').rglob('*') if p.is_file() and not p.is_symlink() and p.suffix.lower() in ['.pdf','.epub','.docx'])))
Path('books.js').write_text('window.dhiganBooks='+json.dumps(list({b['id']:b for b in books}.values()),ensure_ascii=False))
print(len(books),len(set(b['id'] for b in books)))
