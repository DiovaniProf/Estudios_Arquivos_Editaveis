/* Biblioteca Digital Imersiva 1.0 — HTML + CSS + JavaScript + PDF.js
   Armazenamento: IndexedDB local. Não publica automaticamente arquivos na internet. */
'use strict';
const $ = id => document.getElementById(id);
const DB_NAME = 'biblioteca-digital-imersiva-v1';
const STORE = 'livros';
const MAX_FILE_MB = 80;
const COVER_FORMATS=[{id:'A4',label:'A4 — Acadêmico',ratio:'210 / 297',dimensions:'1680 × 2376',columns:4},{id:'2:3',label:'2:3 — Editorial',ratio:'2 / 3',dimensions:'1200 × 1800',columns:4},{id:'9:16',label:'9:16 — Mobile',ratio:'9 / 16',dimensions:'1080 × 1920',columns:4},{id:'16:9',label:'16:9 — Multimídia',ratio:'16 / 9',dimensions:'1920 × 1080',columns:3}];
const coverFormat=(ratio)=>COVER_FORMATS.find(f=>f.id===ratio)||COVER_FORMATS.find(f=>f.id==='9:16');
const getCoverRatio=()=>document.querySelector('input[name="coverRatio"]:checked')?.value||'A4';
const setCoverRatio=(ratio)=>{const input=document.querySelector(`input[name="coverRatio"][value="${coverFormat(ratio).id}"]`);if(input)input.checked=true};
const state = {books:[],editingId:null,pdfBlob:null,coverBlob:null,previewUrl:null,view:'biblioteca',readerId:null,pdf:null,pdfUrl:null,page:1,zoom:1,busy:false,loadToken:0,readerBook:null,landscapeBook:false};
let dbPromise, toastTimer;
function toast(message,error=false){const el=$('toast');el.textContent=message;el.classList.toggle('error',error);el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3700)}
function openDB(){if(!('indexedDB' in window))return Promise.reject(Error('Este navegador não oferece IndexedDB.'));return dbPromise ||= new Promise((resolve,reject)=>{const r=indexedDB.open(DB_NAME,2);r.onupgradeneeded=()=>{const db=r.result;if(!db.objectStoreNames.contains(STORE))db.createObjectStore(STORE,{keyPath:'id'});if(!db.objectStoreNames.contains('anotacoes'))db.createObjectStore('anotacoes',{keyPath:'id'})};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function dbRequest(mode,operation){const db=await openDB();return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,mode),store=tx.objectStore(STORE);let result;const req=operation(store);req.onsuccess=()=>{result=req.result};tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}
const allBooks=()=>dbRequest('readonly',s=>s.getAll());
const saveDB=book=>dbRequest('readwrite',s=>s.put(book));
const deleteDB=id=>dbRequest('readwrite',s=>s.delete(id));
const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>globalThis.crypto?.randomUUID?.() || 'livro-'+Date.now()+'-'+Math.random().toString(36).slice(2);
function switchView(view){state.view=view;document.querySelectorAll('.view').forEach(e=>e.classList.toggle('active',e.id==='view-'+view));document.querySelectorAll('[data-view]').forEach(e=>e.classList.toggle('active',e.dataset.view===view||(['criacao-ia','criacao-autoral'].includes(view)&&e.classList.contains('nav-btn')&&e.dataset.view==='gerador')));window.scrollTo({top:0,behavior:'smooth'})}
function resetForm(){state.editingId=null;state.pdfBlob=null;state.coverBlob=null;$('bookForm').reset();window.BDICoverStudio?.setForm(null);setCoverRatio('A4');$('pdfInput').value='';$('coverInput').value='';$('pdfFileLabel').textContent='Clique ou arraste seu documento';$('coverFileLabel').textContent='Clique ou arraste uma imagem';$('saveBook').textContent='✦ Publicar na biblioteca';updatePreview()}
function startNew(){resetForm();switchView('criacao-autoral')}
function validateFile(file,type){if(!file)return false;if(file.size>MAX_FILE_MB*1024*1024){toast(`O arquivo ultrapassa ${MAX_FILE_MB} MB.`,true);return false}const ext=file.name.toLowerCase();const valid=type==='pdf'?(file.type==='application/pdf'||ext.endsWith('.pdf')):(['image/png','image/jpeg','image/webp'].includes(file.type)||/\.(png|jpe?g|webp)$/.test(ext));if(!valid){toast(type==='pdf'?'Selecione um PDF válido.':'Selecione uma imagem JPG, PNG ou WebP.',true);return false}return true}
function handleFile(file,type){if(!validateFile(file,type))return;state[type==='pdf'?'pdfBlob':'coverBlob']=file;$(type==='pdf'?'pdfFileLabel':'coverFileLabel').textContent=`✓ ${file.name}`;updatePreview()}
function updatePreview(){
 const title=$('titleInput').value.trim()||'Título do livro';$('previewTitle').textContent=title;$('previewAuthor').textContent=$('authorInput').value.trim()||'Autor / responsável';$('previewCategory').textContent=($('categoryInput').value.trim()||'CATEGORIA').toUpperCase();
 const holder=$('previewCover'),format=coverFormat(getCoverRatio());holder.classList.toggle('landscape',format.id==='16:9');holder.dataset.format=format.id;holder.style.setProperty('--cover-ratio',format.ratio);$('previewFormatTip').textContent=`${format.label}: ${format.dimensions} px.`;
 if(state.previewUrl){URL.revokeObjectURL(state.previewUrl);state.previewUrl=null}holder.replaceChildren();
 const body=document.createElement('div');body.className='editorial-book-body';
 for(const name of ['back','page-top','page-right','page-bottom','spine','front-top','front-right','back-top','back-right']){const face=document.createElement('div');face.className='editorial-face editorial-'+name;face.setAttribute('aria-hidden','true');body.append(face)}
 const front=document.createElement('div');front.className='editorial-front';
 const classic=!state.coverBlob&&window.BDICoverStudio?.preview({title:$('titleInput').value.trim(),author:$('authorInput').value.trim(),coverRatio:format.id});holder.classList.toggle('bdi116-classic',!!classic);
 if(state.coverBlob){const img=document.createElement('img');state.previewUrl=URL.createObjectURL(state.coverBlob);img.src=state.previewUrl;img.alt='Prévia da capa';front.append(img)}else if(classic){front.innerHTML=classic}else{const box=document.createElement('div');box.className='cover-placeholder';box.innerHTML='<span>✦</span><b>SEU LIVRO</b><small>CAPA PERSONALIZADA</small>';front.append(box)}
 body.append(front);holder.append(body);window.BDICoverStudio?.sync();window.BDI132?.models();
}
async function submitForm(event){event.preventDefault();const title=$('titleInput').value.trim(),category=$('categoryInput').value.trim();const old=state.books.find(b=>b.id===state.editingId);const pdf=state.pdfBlob||old?.pdf;if(!title||!category){toast('Preencha título e categoria.',true);return}if(!pdf){toast('Selecione o arquivo PDF.',true);return}if(!old&&pdf.size===0){toast('O PDF está vazio.',true);return}const btn=$('saveBook');btn.disabled=true;btn.textContent='Salvando...';try{const book={...old,id:old?.id||uid(),title,author:$('authorInput').value.trim(),category,coverRatio:getCoverRatio(),description:$('descriptionInput').value.trim(),pdf,cover:state.coverBlob||null,coverStudio:window.BDICoverStudio?.read()||old?.coverStudio||null,download:$('downloadInput').checked,createdAt:old?.createdAt||Date.now(),updatedAt:Date.now(),pdfName:state.pdfBlob?.name||old?.pdfName||'livro.pdf'};await saveDB(book);await refreshBooks();resetForm();switchView('biblioteca');toast('Livro publicado na biblioteca com sucesso!')}catch(err){console.error(err);toast('Não foi possível salvar. Verifique o espaço de armazenamento deste navegador.',true)}finally{btn.disabled=false;if(state.editingId)btn.textContent='✦ Salvar alterações';else btn.textContent='✦ Publicar na biblioteca'}}
function editBook(id){const book=state.books.find(b=>b.id===id);if(!book)return;resetForm();state.editingId=id;$('titleInput').value=book.title;$('authorInput').value=book.author||'';$('categoryInput').value=[...$('categoryInput').options].some(o=>o.value===book.category)?book.category:'';setCoverRatio(book.coverRatio||'9:16');$('descriptionInput').value=book.description||'';$('downloadInput').checked=book.download!==false;state.coverBlob=book.cover||null;window.BDICoverStudio?.setForm(book.coverStudio);$('pdfFileLabel').textContent=`✓ Atual: ${book.pdfName||'livro.pdf'}`;$('coverFileLabel').textContent=book.cover?'✓ Capa atual (pode substituir)':'Clique ou arraste uma imagem';$('saveBook').textContent='✦ Salvar alterações';updatePreview();switchView('criacao-autoral')}
async function removeBook(id){const book=state.books.find(b=>b.id===id);if(!book||!confirm(`Excluir "${book.title}" da biblioteca deste navegador?`))return;try{await deleteDB(id);await refreshBooks();toast('Livro excluído.')}catch(err){console.error(err);toast('Não foi possível excluir o livro.',true)}}
async function refreshBooks(){state.books=(await allBooks()).filter(b=>!b.portfolioOnly);renderGallery()}
function renderGallery(){const search=$('searchInput').value.trim().toLocaleLowerCase('pt-BR');const category=$('categoryFilter').value;const categories=[...new Set(state.books.map(b=>b.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR'));$('categoryFilter').replaceChildren(new Option('Todas as categorias',''),...categories.map(c=>new Option(c,c)));$('categoryFilter').value=categories.includes(category)?category:'';const filtered=state.books.filter(b=>(!$('categoryFilter').value||b.category===$('categoryFilter').value)&&[b.title,b.author,b.description,b.category].some(s=>(s||'').toLocaleLowerCase('pt-BR').includes(search)));const formatFilter=$('formatFilter').value;const sort=$('sortFilter').value;filtered.sort((a,b)=>sort==='title'?a.title.localeCompare(b.title,'pt-BR'):sort==='oldest'?a.createdAt-b.createdAt:b.createdAt-a.createdAt);$('bookCount').textContent=state.books.length;const gallery=$('gallery');gallery.replaceChildren();const visible=filtered.filter(b=>!formatFilter||coverFormat(b.coverRatio).id===formatFilter);const groups=new Map();for(const format of COVER_FORMATS){const members=visible.filter(b=>coverFormat(b.coverRatio).id===format.id);if(!members.length)continue;const section=document.createElement('section');section.className='editorial-group';section.dataset.format=format.id;const heading=document.createElement('h3');heading.className='editorial-group-title';heading.textContent=format.label+' · '+members.length+(members.length===1?' livro':' livros');const grid=document.createElement('div');grid.className='editorial-grid';grid.style.setProperty('--columns',format.columns);section.append(heading,grid);gallery.append(section);groups.set(format.id,grid)}for(const book of visible){const format=coverFormat(book.coverRatio);const card=document.createElement('article');card.dataset.bookId=book.id;card.className='book-card'+(format.id==='16:9'?' landscape':'');card.dataset.format=format.id;const cover=document.createElement('button');cover.className='cover-btn';cover.title=`Abrir ${book.title}`;cover.setAttribute('aria-label',`Ler ${book.title}`);const coverFrame=document.createElement('div');coverFrame.className='book-cover'+(format.id==='16:9'?' landscape':'');coverFrame.style.setProperty('--cover-ratio',format.ratio);if(book.cover){const img=document.createElement('img');const url=URL.createObjectURL(book.cover);img.src=url;img.alt=`Capa: ${book.title}`;img.onload=()=>URL.revokeObjectURL(url);img.onerror=()=>URL.revokeObjectURL(url);coverFrame.append(img)}else{const classic=window.BDICoverStudio?.gallery(book);if(classic){coverFrame.classList.add('bdi116-classic');coverFrame.innerHTML=classic}else{const fallback=document.createElement('div');fallback.className='default-cover';fallback.innerHTML=`<span class="cover-glyph">✦</span><strong>${escapeHtml(book.title)}</strong><small>${escapeHtml(book.category)}</small>`;coverFrame.append(fallback)}}const sheen=document.createElement('div');sheen.className='cover-sheen';coverFrame.append(sheen);cover.append(coverFrame);cover.addEventListener('click',()=>openReader(book.id));card.append(cover);const meta=document.createElement('div');meta.innerHTML=`<span class="card-category">${escapeHtml(book.category)}</span><h3 class="card-title">${escapeHtml(book.title)}</h3><p class="card-author">${escapeHtml(book.author||'Acervo digital')}</p>`;card.append(meta);const actions=document.createElement('div');actions.className='card-actions';const read=document.createElement('button');read.className='btn btn-primary';read.textContent='◫ Ler livro';read.addEventListener('click',()=>openReader(book.id));actions.append(read);const menu=document.createElement('div');menu.className='card-menu';const menuBtn=document.createElement('button');menuBtn.className='small-icon';menuBtn.textContent='⋯';menuBtn.title='Opções do livro';menuBtn.setAttribute('aria-label',`Opções de ${book.title}`);const menuPanel=document.createElement('div');menuPanel.className='card-menu-panel';menuPanel.hidden=true;const edit=document.createElement('button');edit.textContent='✎ Editar livro';edit.addEventListener('click',()=>editBook(book.id));const del=document.createElement('button');del.textContent='× Excluir livro';del.className='danger';del.addEventListener('click',()=>removeBook(book.id));menuPanel.append(edit,del);menuBtn.addEventListener('click',()=>{document.querySelectorAll('.card-menu-panel').forEach(p=>{if(p!==menuPanel)p.hidden=true});menuPanel.hidden=!menuPanel.hidden});menu.append(menuBtn,menuPanel);actions.append(menu);card.append(actions);groups.get(format.id).append(card)}$('emptyState').hidden=visible.length>0;$('emptyText').textContent=state.books.length?'Não há livros que correspondam à sua pesquisa.':'Cadastre seu primeiro PDF e escolha uma capa para iniciar sua biblioteca.';$('emptyAdd').textContent=state.books.length?'＋ Cadastrar outro livro':'＋ Criar primeiro livro'}
function setupDrop(zone,input,type){const node=$(zone),fileInput=$(input);fileInput.addEventListener('change',()=>{if(fileInput.files[0])handleFile(fileInput.files[0],type)});for(const eventName of ['dragenter','dragover'])node.addEventListener(eventName,e=>{e.preventDefault();node.classList.add('dragover')});for(const eventName of ['dragleave','drop'])node.addEventListener(eventName,e=>{e.preventDefault();node.classList.remove('dragover')});node.addEventListener('drop',e=>{if(e.dataTransfer.files[0])handleFile(e.dataTransfer.files[0],type)})}
function singlePageMode(){return matchMedia('(max-width: 680px)').matches}
function pageStartFor(page){if(singlePageMode())return Math.max(1,page);if(state.landscapeBook)return 1+Math.floor((page-1)/2)*2;return page===1?1:2+Math.floor((page-2)/2)*2}
async function openReader(id){const book=state.books.find(b=>b.id===id);if(!book)return;if(!window.pdfjsLib){toast('Não foi possível carregar o PDF.js. Verifique sua conexão com a internet.',true);return}baseCloseReader();state.readerBook=book;state.readerId=id;state.page=1;state.zoom=1;state.zoomFit=null;state.loadToken++;$('readerTitle').textContent=book.title;$('readerAuthor').textContent=book.author||book.category;$('readerDownload').hidden=book.download===false;$('reader').hidden=false;document.body.style.overflow='hidden';$('loadingReader').hidden=false;try{pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';const raw=await book.pdf.arrayBuffer();if(state.readerId!==id)return;state.pdf=await pdfjsLib.getDocument({data:new Uint8Array(raw)}).promise;if(state.readerId!==id)return;const openedPdf=state.pdf;const firstViewport=(await openedPdf.getPage(1)).getViewport({scale:1});if(state.readerId!==id||state.pdf!==openedPdf)return;state.landscapeBook=firstViewport.width>firstViewport.height;$('totalPages').textContent=state.pdf.numPages;$('jumpPage').max=state.pdf.numPages;await renderSpread()}catch(err){console.error(err);toast('Não foi possível abrir este PDF. Verifique se o arquivo é válido e não possui senha.',true);closeReader()}finally{$('loadingReader').hidden=true}}
// Controle de concorrência: o PDF.js não deve receber renderizações desordenadas
// durante navegação, redimensionamento, tela cheia e troca de modos.
let pdfCanvasQueue=Promise.resolve();
function renderPdfCanvas(page,canvas,viewport,isCurrent=()=>true){
  const job=async()=>{
    if(!isCurrent())return false;
    const ctx=canvas.getContext('2d',{alpha:false});
    if(!ctx)throw Error('Não foi possível criar o contexto gráfico da página.');
    const task=page.render({canvasContext:ctx,viewport});
    try{await task.promise;return isCurrent()}
    catch(err){if(!isCurrent() || err?.name==='RenderingCancelledException')return false;throw err}
  };
  const result=pdfCanvasQueue.catch(()=>{}).then(job);
  pdfCanvasQueue=result.then(()=>{},()=>{});
  return result;
}
async function renderPage(pageNumber,container,token){
  if(token!==state.loadToken||!state.pdf)return;
  if(!pageNumber||pageNumber>state.pdf.numPages){
    container.replaceChildren();const blank=document.createElement('span');
    blank.className='blank-decoration';blank.textContent='✦';container.append(blank);return;
  }
  const pdf=state.pdf;
  const page=await pdf.getPage(pageNumber);
  if(token!==state.loadToken||pdf!==state.pdf)return;
  const initial=page.getViewport({scale:1});
  // A largura e altura vêm do recipiente real, respeitando os monitores e o zoom.
  const availableW=Math.max(container.clientWidth,1);
  const availableH=Math.max(container.clientHeight,1);
  const ratio=Math.min(availableW/initial.width,availableH/initial.height);
  let dpr=Math.min(window.devicePixelRatio||1,2);
  let scale=Math.min(ratio*dpr,3);
  // Limitar pixels para reduzir falhas em arquivos grandes e computadores escolares.
  const maxPixels=8_000_000;
  if(initial.width*initial.height*scale*scale>maxPixels)
    scale=Math.sqrt(maxPixels/(initial.width*initial.height));
  const viewport=page.getViewport({scale});
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.floor(viewport.width));
  canvas.height=Math.max(1,Math.floor(viewport.height));
  canvas.style.width=`${initial.width*ratio}px`;
  canvas.style.height=`${initial.height*ratio}px`;
  const ok=await renderPdfCanvas(page,canvas,viewport,()=>token===state.loadToken&&pdf===state.pdf);
  if(ok)container.replaceChildren(canvas);
}
// V6.1: fit the visible spread to the actual PDF page proportions.
function spreadFor(page,count,single,landscape){
  const start=single?page:landscape?1+Math.floor((page-1)/2)*2:page===1?1:2+Math.floor((page-2)/2)*2;
  const left=single?null:landscape?start:start===1?null:start;
  const right=single?start:landscape?start+1:start===1?1:start+1;
  return {start,left,right,last:right>count&&landscape&&!single};
}
function fitDimensions(w,h,ratios){const total=ratios.reduce((a,b)=>a+b,0);const height=Math.min(h,w/total);return {width:height*total,height};}
async function renderSpread(){
  if(!state.pdf)return;
  const pdf=state.pdf, token=++state.loadToken, single=singlePageMode();
  const spread=spreadFor(state.page,pdf.numPages,single,state.landscapeBook);
  const {start,left,right,last}=spread;
  const reader=$('reader'), book=$('book');
  reader.classList.toggle('single-page',single);
  reader.classList.toggle('adaptive-last',last);
  reader.classList.toggle('adaptive-landscape',state.landscapeBook);
  state.page=start;
  $('jumpPage').value=start;
  $('prevPage').disabled=$('prevPageSide').disabled=start<=1;
  $('nextPage').disabled=$('nextPageSide').disabled=right>=pdf.numPages;
  $('zoomValue').textContent=Math.round(state.zoom*100)+'%';
  book.style.setProperty('--scale','1');
  $('loadingReader').hidden=false;
  try{
    const getRatio=async n=>{if(!n||n>pdf.numPages)return null;const v=(await pdf.getPage(n)).getViewport({scale:1});return v.width/v.height;};
    const [lr,rr]=await Promise.all([getRatio(left),getRatio(right)]);
    if(token!==state.loadToken||pdf!==state.pdf)return;
    const l=lr||rr||.75,r=rr||lr||.75;
    const ratios=single?[r]:last?[l]:[l,r];
    const workspace=book.parentElement;
    const W=Math.max(1,workspace.clientWidth),H=Math.max(1,workspace.clientHeight),total=ratios.reduce((a,b)=>a+b,0);
    const base=fitDimensions(W,H,ratios);
    const height=(state.zoomFit==='width'?W/total:state.zoomFit==='height'?H:base.height)*state.zoom;
    const fit={width:height*total,height};
    book.style.setProperty('--fit-width',fit.width+'px');
    book.style.setProperty('--fit-height',fit.height+'px');
    book.style.setProperty('--left-ratio',String(l));
    book.style.setProperty('--right-ratio',String(r));
    reader.classList.toggle('adaptive-fit',true);
    await renderPage(left,$('leftContent'),token);
    if(token!==state.loadToken)return;
    await renderPage(right,$('rightContent'),token);
  }catch(err){console.error('Falha ao renderizar PDF:',err);toast('Erro ao renderizar página: '+(err?.message||String(err)).slice(0,180),true)}
  finally{if(token===state.loadToken)$('loadingReader').hidden=true}
}
async function navigate(delta){
  if(!state.pdf||state.busy)return;
  const pdf=state.pdf, single=singlePageMode();
  const target=single?state.page+delta:state.landscapeBook?state.page+2*delta:delta>0?(state.page===1?2:state.page+2):(state.page<=2?1:state.page-2);
  if(target<1||target>pdf.numPages)return;
  state.busy=true;const book=$('book');
  try{
    if(typeof reading==='undefined'||reading.mode==='flip'){
      book.classList.add(delta>0?'turn-next':'turn-prev');
      await new Promise(resolve=>setTimeout(resolve,430));
    }
    if(state.pdf!==pdf)return;
    state.page=target;book.classList.remove('turn-next','turn-prev');await renderSpread();
  }finally{book.classList.remove('turn-next','turn-prev');if(state.pdf===pdf)state.busy=false}
}
async function jumpTo(value){if(!state.pdf||state.busy)return;let num=Math.floor(Number(value));if(!Number.isFinite(num)||num<1)num=1;num=Math.min(num,state.pdf.numPages);state.page=num;await renderSpread()}
function closeReader(){state.loadToken++;state.readerId=null;state.readerBook=null;state.pdf=null;state.landscapeBook=false;state.busy=false;$('reader').classList.remove('adaptive-fit','adaptive-last','adaptive-landscape','adaptive-controls-hidden');$('reader').hidden=true;$('book').classList.remove('turn-next','turn-prev');document.body.style.overflow='';if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
function downloadBook(){const book=state.readerBook;if(!book||book.download===false)return;const url=URL.createObjectURL(book.pdf);const a=document.createElement('a');a.href=url;a.download=book.pdfName||`${book.title}.pdf`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function changeZoom(delta){if(!state.pdf)return;state.zoom=Math.max(.5,Math.min(3,Math.round((state.zoom+delta)*10)/10));renderSpread();}
function setupEvents(){document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>switchView(b.dataset.view)));['headerAdd','heroAdd','addFromGallery','emptyAdd'].forEach(id=>$(id).addEventListener('click',startNew));$('backToGallery').addEventListener('click',()=>switchView('biblioteca'));$('cancelEdit').addEventListener('click',()=>{resetForm();switchView('biblioteca')});['titleInput','authorInput'].forEach(id=>$(id).addEventListener('input',updatePreview));$('categoryInput').addEventListener('change',updatePreview);document.querySelectorAll('input[name="coverRatio"]').forEach(r=>r.addEventListener('change',updatePreview));setupDrop('pdfDrop','pdfInput','pdf');setupDrop('coverDrop','coverInput','cover');$('bookForm').addEventListener('submit',submitForm);['searchInput','categoryFilter','formatFilter','sortFilter'].forEach(id=>$(id).addEventListener(id==='searchInput'?'input':'change',renderGallery));document.addEventListener('click',e=>{if(!e.target.closest('.card-menu'))document.querySelectorAll('.card-menu-panel').forEach(p=>p.hidden=true)});['closeReader','readerCloseTop'].forEach(id=>$(id).addEventListener('click',()=>closeReader()));['prevPage','prevPageSide'].forEach(id=>$(id).addEventListener('click',()=>navigate(-1)));['nextPage','nextPageSide'].forEach(id=>$(id).addEventListener('click',()=>navigate(1)));$('jumpPage').addEventListener('change',e=>jumpTo(e.target.value));$('readerDownload').addEventListener('click',downloadBook);$('fullscreenBtn').addEventListener('click',()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else $('reader').requestFullscreen?.().catch(()=>toast('Tela cheia indisponível neste navegador.',true))});document.addEventListener('fullscreenchange',()=>{if(!$('reader').hidden&&state.pdf){requestAnimationFrame(()=>requestAnimationFrame(()=>renderSpread()))}});$('zoomIn').addEventListener('click',()=>changeZoom(.1));$('zoomOut').addEventListener('click',()=>changeZoom(-.1));document.addEventListener('keydown',e=>{if($('reader').hidden||document.querySelector('dialog[open]'))return;if(e.key==='Escape'){closeReader();return}if(['INPUT','TEXTAREA'].includes(document.activeElement?.tagName))return;if(e.key==='ArrowRight'){e.preventDefault();navigate(1)}else if(e.key==='ArrowLeft'){e.preventDefault();navigate(-1)}});let lastSingle=singlePageMode();let resizeRenderTimer=null;let previousBookSize='';const rerenderOnResize=()=>{if($('reader').hidden||!state.pdf)return;const rect=$('book').parentElement.getBoundingClientRect();const currentBookSize=`${Math.round(rect.width)}x${Math.round(rect.height)}`;if(currentBookSize===previousBookSize)return;previousBookSize=currentBookSize;clearTimeout(resizeRenderTimer);resizeRenderTimer=setTimeout(()=>{if(!$('reader').hidden&&state.pdf)renderSpread()},150)};if('ResizeObserver'in window){new ResizeObserver(rerenderOnResize).observe($('book').parentElement)};window.addEventListener('resize',()=>{const current=singlePageMode();if(current!==lastSingle){lastSingle=current;if(!$('reader').hidden&&state.pdf)renderSpread()}else{rerenderOnResize()}});let startX=null;$('book').addEventListener('touchstart',e=>{startX=e.touches[0]?.clientX??null},{passive:true});$('book').addEventListener('touchend',e=>{if(startX===null||reading.marking||state.zoom>1||state.zoomFit){startX=null;return;}const delta=e.changedTouches[0].clientX-startX;startX=null;if(Math.abs(delta)>60)navigate(delta<0?1:-1)},{passive:true})}
async function init(){setupEvents();updatePreview();try{await refreshBooks()}catch(err){console.error(err);toast('O armazenamento local está indisponível. Experimente outro navegador ou desative o modo privado.',true);renderGallery()}if(location.hash==='#gerador')switchView('gerador')}
init();
