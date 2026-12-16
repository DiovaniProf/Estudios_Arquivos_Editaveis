/* V6.1 — quick page layout and unobstructed fullscreen reading. */
(()=>{
 const reader=$('reader'), layout=$('pageLayoutBtn');
 function sync(){const single=singlePageMode();layout.textContent=single?'▯ Uma página':'▥ Duas páginas';layout.setAttribute('aria-pressed',String(single));layout.title=single?'Alternar para duas páginas':'Alternar para uma página';}
 layout.addEventListener('click',()=>{if(!state.pdf)return;reading.mode=singlePageMode()?'flip':'presentation';state.zoom=1;state.zoomFit=null;renderSpread();sync();});
 const originalUpdate=updateToolbar;updateToolbar=function(){originalUpdate();sync();};
 // V7.8 — controle manual persistente durante a leitura em tela cheia.
 const toggle=document.createElement('button');toggle.id='v78FullscreenControls';toggle.type='button';toggle.className='reader-tool';toggle.hidden=true;reader.prepend(toggle);
 let hidden=false;
 function syncFullscreen(){const active=document.fullscreenElement===reader&&!reader.hidden;if(!active)hidden=false;toggle.hidden=!active;reader.classList.toggle('v78-hide-controls',active&&hidden);reader.classList.remove('adaptive-controls-hidden');toggle.textContent=hidden?'VER BOTÕES':'OCULTAR BOTÕES';toggle.setAttribute('aria-expanded',String(!hidden));toggle.setAttribute('aria-label',toggle.textContent);}
 toggle.addEventListener('click',()=>{hidden=!hidden;syncFullscreen();requestAnimationFrame(()=>{if(state.pdf&&!reader.hidden)renderSpread()})});
 document.addEventListener('fullscreenchange',()=>{state.zoom=1;state.zoomFit=null;hidden=false;syncFullscreen();requestAnimationFrame(()=>{if(state.pdf&&!reader.hidden)renderSpread()})});
 new MutationObserver(syncFullscreen).observe(reader,{attributes:true,attributeFilter:['hidden']});
 const base=renderSpread;renderSpread=async function(){await base();sync();syncFullscreen();};
 const zoomBox=$('zoomValue').parentElement;
 for(const [name,mode] of [['Largura','width'],['Altura','height'],['100%',null]]){const b=document.createElement('button');b.type='button';b.className='reader-tool v100-fit';b.textContent=name;b.title=mode?'Ajustar à '+name.toLowerCase():'Voltar ao ajuste integral';b.onclick=()=>{if(!state.pdf)return;state.zoom=1;state.zoomFit=mode;renderSpread()};zoomBox.append(b)}
 const workspace=$('book').parentElement;workspace.tabIndex=0;workspace.setAttribute('aria-label','Área de leitura com rolagem horizontal e vertical');
 workspace.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();changeZoom(e.deltaY<0?.1:-.1)}},{passive:false});
 // Shift + mouse wheel permits horizontal scrolling with ordinary mouse wheels.
 workspace.addEventListener('wheel',e=>{if(e.shiftKey&&!e.ctrlKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&workspace.scrollWidth>workspace.clientWidth){e.preventDefault();workspace.scrollLeft+=e.deltaY}},{passive:false});
 syncFullscreen();
})();
