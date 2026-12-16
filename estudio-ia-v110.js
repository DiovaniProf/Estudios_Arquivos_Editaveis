(()=>{
'use strict';
const $=id=>document.getElementById(id);
const groups=[
 ['Produção visual e criativa','01',[
 ['hq','HQ Studio','Histórias em quadrinhos','Transforme conteúdos em narrativas ilustradas, com roteiro, personagens e diálogos.','M3 4h18v15H3z M12 4v15 M6 8h3 M15 8h3 M6 12h3 M15 12h3'],
 ['infografico','Infographic Studio','Infográficos','Converta textos em sínteses visuais, comparações e linhas do tempo.','M4 20V4 M4 20h17 M8 16v-5 M13 16V7 M18 16V3'],
 ['mapa','Mind Map Studio','Mapas mentais','Organize conceitos, conexões, hierarquias e relações entre ideias.','M9 9h6v6H9z M12 9V4 M9 12H4 M15 12h5 M12 15v5 M10 2h4v3h-4z M2 10h3v4H2z M19 10h3v4h-3z M10 19h4v3h-4z']]],
 ['Planejamento pedagógico','02',[
 ['plano','Lesson Planner','Planos de aula','Estruture objetivos, habilidades, metodologias, recursos e avaliação.','M7 4H4v17h16V4h-3 M8 2h8v5H8z M8 11h8 M8 15h8 M8 18h5'],
 ['avaliacao','Assessment Studio','Avaliações','Elabore questões, rubricas, atividades diagnósticas e gabaritos comentados.','M3 5l2 2 4-4 M11 6h10 M3 12l2 2 4-4 M11 13h10 M3 19l2 2 4-4 M11 20h10'],
 ['metodologias','Active Learning','Metodologias ativas','Planeje experiências com POE, projetos, estações e estudos de caso.','M9 18h6 M10 22h4 M8 15a7 7 0 1 1 8 0l-1 3H9z']]],
 ['Transformação de conteúdos','03',[
 ['documento','Smart Document','Digitalização inteligente','Converta prints e páginas digitalizadas em texto organizado para DOCX ou PDF.','M8 3H3v5 M16 3h5v5 M3 16v5h5 M21 16v5h-5 M7 8h10 M7 12h10 M7 16h7'],
 ['texto','Text Transformer','Adaptação de textos','Produza resumos, sínteses, aprofundamentos e adaptações de linguagem.','M4 3h12l4 4v14H4z M16 3v5h4 M8 11h8 M8 15h8 M8 18h5'],
 ['slides','Slide Studio','Apresentações','Transforme textos em sequências de slides e roteiros de exposição.','M3 3h18v13H3z M12 16v5 M8 21h8 M7 12l3-4 3 3 4-5']]],
 ['Experiências de aprendizagem','04',[
 ['jogos','Game Creator','Jogos educacionais','Crie desafios, quizzes, bingos e atividades de associação.','M7 7h10c3 0 5 3 5 8 0 4-3 5-6 1H8c-3 4-6 3-6-1 0-5 2-8 5-8z M6 11v4 M4 13h4 M16 12h.1 M19 14h.1'],
 ['inclusao','Inclusive Learning','Educação inclusiva','Adapte materiais, estratégias e linguagem para diferentes necessidades.','M12 2a2 2 0 1 0 .01 4 M3 8l9 2 9-2 M12 10v5 M12 15l-5 7 M12 15l5 7'],
 ['portfolio','Portfolio Studio','Portfólio reflexivo','Organize evidências, relatos, feedbacks e reflexões sobre a aprendizagem.','M3 6h7l2 2h9v12H3z M7 12h10 M7 16h7']]]
];
const info={
  "hq": [
    "Transforme conhecimentos em histórias que despertam a imaginação.",
    [
      "Histórias em quadrinhos pedagógicas",
      "Narrativas históricas e científicas",
      "Diálogos filosóficos ilustrados",
      "Adaptações literárias e situações-problema",
      "Histórias fictícias contextualizadas"
    ],
    "Público-alvo, estilo artístico, personagens, cenários, quantidade de páginas e quadrinhos, linguagem e complexidade narrativa.",
    "Textos, PDFs, imagens, slides, temas ou ideias.",
    "Sensibilização, problematização, interpretação, introdução e revisão de conteúdos.",
    "Imagens de páginas ou quadrinhos, roteiro editável e PDF, conforme os recursos do Gem."
  ],
  "infografico": [
    "Transforme informações complexas em conhecimentos visualmente acessíveis.",
    [
      "Infográficos conceituais e explicativos",
      "Linhas do tempo",
      "Comparações entre teorias e conceitos",
      "Representações de dados estatísticos",
      "Etapas de processos científicos e sínteses visuais"
    ],
    "Orientação horizontal ou vertical, paleta de cores, estilo visual, densidade de informações, ícones e composição.",
    "Textos, tabelas, gráficos, PDFs, pesquisas e apresentações.",
    "Sistematização, comunicação visual, revisão e divulgação de conhecimentos.",
    "Imagem, PDF ou roteiro visual editável, conforme os recursos do Gem."
  ],
  "mapa": [
    "Conecte ideias, organize conhecimentos e descubra relações.",
    [
      "Mapas mentais e conceituais",
      "Fluxogramas",
      "Diagramas hierárquicos",
      "Redes de conceitos",
      "Diagramas de causa e consequência"
    ],
    "Ramificações, níveis de aprofundamento, organização espacial, cores, ícones e palavras-chave.",
    "Textos, livros, slides, anotações, imagens e conceitos.",
    "Organização do pensamento, estudo autônomo, planejamento de pesquisas e compreensão das relações conceituais.",
    "Imagem, PDF ou estrutura textual editável, conforme os recursos do Gem."
  ],
  "plano": [
    "Transforme conteúdos em experiências significativas de aprendizagem.",
    [
      "Planos de aula individuais",
      "Sequências didáticas",
      "Projetos interdisciplinares",
      "Planejamentos semanais",
      "Roteiros de intervenção e recuperação da aprendizagem"
    ],
    "Componente curricular, etapa de ensino, duração, objetivos, habilidades, recursos, metodologia e instrumentos avaliativos.",
    "Conteúdos curriculares, documentos orientadores, livros, slides e materiais pedagógicos.",
    "Planejamento docente, organização curricular e desenvolvimento de aulas contextualizadas.",
    "DOCX, PDF, Google Docs ou texto editável, conforme os recursos do Gem."
  ],
  "avaliacao": [
    "Elabore instrumentos que permitam compreender como os estudantes aprendem.",
    [
      "Questões objetivas e discursivas",
      "Avaliações diagnósticas, formativas e somativas",
      "Simulados no estilo ENEM",
      "Questões contextualizadas",
      "Rubricas, gabaritos comentados e critérios de correção"
    ],
    "Dificuldade, quantidade de questões, habilidades avaliadas, tipos de questão e pontuação.",
    "Textos, apostilas, planos de aula, apresentações e documentos curriculares.",
    "Acompanhamento da aprendizagem, identificação de dificuldades e planejamento de intervenções.",
    "DOCX, PDF, Google Docs ou texto editável; gabarito separado quando solicitado, conforme os recursos do Gem."
  ],
  "metodologias": [
    "Transforme a sala de aula em um espaço de investigação, colaboração e protagonismo.",
    [
      "Rotação por estações e sala de aula invertida",
      "Aprendizagem baseada em projetos e problemas",
      "Predizer, Observar e Explicar (POE)",
      "Estudos de caso e rodas de conversa",
      "Atividades de aprendizagem colaborativa"
    ],
    "Tempo de aula, quantidade de estudantes, organização dos grupos, recursos disponíveis e etapas da metodologia.",
    "Conteúdos curriculares, situações-problema, textos, vídeos, imagens e experiências pedagógicas.",
    "Protagonismo estudantil, pensamento crítico, investigação e resolução de problemas.",
    "Roteiro didático, DOCX, PDF ou Google Docs, conforme os recursos do Gem."
  ],
  "documento": [
    "Transforme documentos estáticos em materiais organizados e editáveis.",
    [
      "Transcrição de prints, fotografias e páginas de livros",
      "Reconstrução de tabelas",
      "Organização de documentos digitalizados",
      "Transcrição de questões avaliativas",
      "Recuperação de títulos, subtítulos e parágrafos",
      "Conversão de materiais em documentos editáveis"
    ],
    "Transcrição fiel, reconstrução organizada, correção ortográfica, formatação acadêmica ou adaptação pedagógica. Preservar o original e sinalizar trechos ilegíveis sem inventar conteúdo.",
    "JPG, PNG, prints, fotografias e PDFs digitalizados.",
    "Recuperação e reaproveitamento de materiais pedagógicos; organização de textos e atividades.",
    "DOCX, Google Docs, texto editável ou PDF com texto selecionável quando possível, conforme os recursos do Gem."
  ],
  "texto": [
    "Transforme a linguagem sem perder a essência do conhecimento.",
    [
      "Resumos e sínteses",
      "Textos didáticos e acadêmicos",
      "Adaptações de linguagem",
      "Aprofundamentos conceituais",
      "Glossários temáticos",
      "Textos argumentativos e comparações entre autores e teorias"
    ],
    "Extensão, complexidade linguística, público-alvo, estilo textual, fundamentação e organização das informações.",
    "Textos literários, artigos, livros, apostilas, slides e anotações.",
    "Adequação de materiais, compreensão leitora e ampliação do repertório conceitual.",
    "DOCX, PDF, Google Docs ou texto editável, conforme os recursos do Gem."
  ],
  "slides": [
    "Transforme conteúdos em apresentações visualmente envolventes.",
    [
      "Apresentações pedagógicas e acadêmicas",
      "Slides para formação de professores",
      "Roteiros de palestras",
      "Sequências de slides interativos",
      "Apresentações de projetos e materiais de exposição"
    ],
    "Quantidade de slides, proporção 16:9 ou 4:3, estilo visual, paleta, densidade textual e sugestões de imagens.",
    "PDFs, documentos, textos, pesquisas, imagens e apresentações anteriores.",
    "Exposição de conhecimentos, comunicação científica e socialização de experiências.",
    "Roteiro de slides, Google Slides, PPTX ou PDF, quando disponíveis no Gem."
  ],
  "jogos": [
    "Transforme conhecimentos em desafios, descobertas e experiências lúdicas.",
    [
      "Quizzes e bingos pedagógicos",
      "Jogos de associação e adivinhação",
      "Caças ao tesouro e desafios investigativos",
      "Escape rooms educacionais",
      "Roteiros de gamificação e perguntas e respostas"
    ],
    "Participantes, dificuldades, regras, pontuação, duração, recompensas e objetivos pedagógicos.",
    "Conteúdos curriculares, listas de conceitos, perguntas, textos e imagens.",
    "Aprendizagem lúdica, revisão e colaboração. Roteiros e planilhas podem ser preparados para Bingo Inteligente, Roda de Conversa e Jogo da Forca, respeitando seus modelos de importação.",
    "Roteiro, tabela, planilha ou código, conforme o Gem e o jogo de destino."
  ],
  "inclusao": [
    "Amplie as possibilidades de acesso, participação e aprendizagem.",
    [
      "Textos com linguagem simplificada",
      "Atividades adaptadas e materiais com apoio visual",
      "Avaliações diferenciadas",
      "Roteiros de aprendizagem gradual",
      "Propostas de acessibilidade pedagógica",
      "Atividades em diferentes níveis e estratégias de DUA"
    ],
    "Necessidades educacionais, objetivos, recursos de acessibilidade, linguagem e nível de autonomia. Evitar dados pessoais identificáveis dos estudantes.",
    "Atividades convencionais, avaliações, textos, apresentações e orientações pedagógicas.",
    "Redução de barreiras educacionais e diversificação do ensino, respeitando as características dos estudantes.",
    "DOCX, PDF, Google Docs ou materiais visuais, conforme os recursos do Gem."
  ],
  "portfolio": [
    "Transforme experiências em aprendizagens e registros em reflexão.",
    [
      "Portfólios docentes, discentes, acadêmicos e profissionais",
      "Relatos de práticas pedagógicas",
      "Registros de formação continuada",
      "Relatórios reflexivos e feedbacks formativos",
      "Registros de projetos de extensão",
      "Documentação de experiências de aprendizagem"
    ],
    "Modalidade, linguagem formal ou narrativa, primeira pessoa ou linguagem impessoal, extensão e fundamentação.",
    "Fotografias, slides, anotações, relatos, feedbacks e evidências de aprendizagem. Anonimize dados pessoais.",
    "Desenvolvimento profissional, acompanhamento das aprendizagens, autoavaliação e reflexão crítica: contextualizar, descrever, evidenciar, analisar, refletir e ressignificar. Não inventar experiências nem resultados.",
    "DOCX, PDF, Google Docs ou texto editável, conforme os recursos do Gem."
  ]
};
const gems=groups.flatMap(g=>g[2]); const key='bdi-gems-local-v110';
function valid(value){const v=String(value??'').trim();if(!v)return '';try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&(u.hostname==='gemini.google.com'||(u.hostname==='g.co'&&u.pathname.startsWith('/gemini/')))?u.href:null;}catch{return null;}}
const defaults=Object.fromEntries(gems.map(([id])=>[id,valid(window.BDI_GEM_LINKS?.[id])||'']));
let overrides={};try{const saved=JSON.parse(localStorage.getItem(key)||'{}');for(const [id] of gems)if(Object.hasOwn(saved||{},id)&&valid(saved[id])!==null)overrides[id]=valid(saved[id]);}catch{}
const current=()=>({...defaults,...overrides});
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function node(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;}
function render(){const links=current(),query=normalize($('iaSearch').value.trim()),catalog=$('iaCatalog');catalog.replaceChildren();let shown=0;
 $('iaCount').textContent=`${gems.filter(([id])=>links[id]).length} de ${gems.length} Gems conectados`;
 for(const [name,num,items] of groups){const visible=items.filter(g=>normalize(name+' '+g.slice(1,4).join(' ')).includes(query));if(!visible.length)continue;shown+=visible.length;const section=node('section','ia-category');section.dataset.group=num;const head=node('div','ia-category-heading');head.append(node('span','ia-category-num',num),node('h2','',name));section.append(head);const grid=node('div','ia-grid');
 for(const [id,en,pt,desc,path] of visible){const card=node('article','ia-card');card.dataset.gem=id;const top=node('div','ia-card-top');const icon=node('span','ia-card-icon');icon.innerHTML=`<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;top.append(icon,node('span','ia-gem-state',links[id]?'Gem configurado':'Link pendente'));card.append(top,node('h3','',pt),node('div','ia-english',en),node('p','ia-desc',desc));const actions=node('div','ia-card-actions');actions.append(gemAccess(id,links[id],false));const more=node('button','ia-more','VER +');more.type='button';more.setAttribute('aria-label','VER +: '+pt);more.setAttribute('aria-haspopup','dialog');more.addEventListener('click',()=>showInfo(id,more));actions.append(more);card.append(actions);grid.append(card);}section.append(grid);catalog.append(section);}
 $('iaEmpty').hidden=shown>0;
}

function gemAccess(id,link,inDialog){
 if(link){const a=node('a','ia-open',inDialog?'ACESSAR GEM ↗':'Abrir Gem ↗');a.href=link;a.target='_blank';a.rel='noopener noreferrer';return a;}
 const b=node('button','ia-open',inDialog?'ACESSAR GEM':'Aguardando link');b.type='button';b.disabled=true;b.title='Link ainda não cadastrado';return b;
}
const sectionIcons=[
 'M9 18h6 M10 22h4 M8 15a7 7 0 1 1 8 0l-1 3H9z',
 'M3 6h18 M3 12h18 M3 18h18 M8 3v6 M16 9v6 M10 15v6',
 'M4 3h12l4 4v14H4z M16 3v5h4 M12 17v-7 M9 13l3-3 3 3',
 'M2 9l10-5 10 5-10 5z M6 11v6l6 3 6-3v-6',
 'M4 3h12l4 4v14H4z M16 3v5h4 M8 15l3 3 5-6'
];
function makeIcon(path){const n=node('span','ia-info-icon');n.innerHTML=`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;return n;}
let infoTrigger=null;
function showInfo(id,trigger){
 const gem=gems.find(g=>g[0]===id), content=info[id], dialog=$('iaInfo');if(!gem||!content)return;
 const [,en,pt,,path]=gem;infoTrigger=trigger;
 dialog.dataset.gem=id;
 dialog.dataset.group=groups.find(g=>g[2].some(item=>item[0]===id))[1];
 $('iaInfoIcon').replaceChildren(makeIcon(path));$('iaInfoTitle').textContent=pt;$('iaInfoEnglish').textContent=en;$('iaInfoIntro').textContent=content[0];
 const area=$('iaInfoSections');area.replaceChildren();
 const labels=['O que você poderá produzir','Possibilidades de personalização','Materiais de entrada','Aplicação pedagógica','Formatos de entrega'];
 labels.forEach((label,i)=>{const detail=node('details','ia-info-section');const summary=node('summary');summary.append(makeIcon(sectionIcons[i]),node('span','ia-info-label',label),node('span','ia-info-chevron',''));detail.append(summary);const body=node('div','ia-info-body');const value=content[i+1];if(Array.isArray(value)){const ul=node('ul');value.forEach(t=>ul.append(node('li','',t)));body.append(ul);}else{body.append(node('p','',value));}detail.append(body);area.append(detail);});
 const link=current()[id];$('iaInfoAccess').replaceChildren(gemAccess(id,link,true));$('iaInfoStatus').textContent=link?'O Gem abrirá em outra aba.':'Link pendente — as informações já estão disponíveis.';
 dialog.showModal();dialog.scrollTop=0;$('iaInfoSections').scrollTop=0;$('iaInfoClose').focus({preventScroll:true});
}
$('iaInfoClose').addEventListener('click',()=>$('iaInfo').close());
$('iaInfoBack').addEventListener('click',()=>$('iaInfo').close());
$('iaInfo').addEventListener('close',()=>{if(infoTrigger?.isConnected)infoTrigger.focus({preventScroll:true});infoTrigger=null;});

function fields(){const area=$('iaLinkFields');area.replaceChildren();const links=current();for(const [id,en,pt] of gems){const label=node('label','ia-link-field');label.htmlFor='ia-link-'+id;label.append(node('span','',pt+' · '+en));const inp=node('input');inp.id=label.htmlFor;inp.type='url';inp.placeholder='https://gemini.google.com/gem/...';inp.value=links[id];inp.autocomplete='off';inp.addEventListener('input',()=>inp.setCustomValidity(''));label.append(inp);area.append(label);}}
function collect(){const links={};for(const [id] of gems){const input=$('ia-link-'+id),v=valid(input.value);if(v===null){input.setCustomValidity('Insira um link HTTPS válido do Gemini.');input.reportValidity();return null;}input.setCustomValidity('');links[id]=v;}return links;}
function status(message){$('iaStatus').textContent=message;}
$('iaManage').addEventListener('click',()=>{fields();status('');$('iaManager').showModal();});
$('iaClose').addEventListener('click',()=>$('iaManager').close());
$('iaSearch').addEventListener('input',render);
$('iaLinkForm').addEventListener('submit',e=>{e.preventDefault();const links=collect();if(!links)return;const next=Object.fromEntries(Object.entries(links).filter(([id,v])=>defaults[id]!==v));try{localStorage.setItem(key,JSON.stringify(next));overrides=next;render();status('Links salvos neste navegador.');}catch{status('Não foi possível gravar no navegador. Exporte os links para preservar a configuração.');}});
$('iaExport').addEventListener('click',()=>{const links=collect();if(!links)return;const blob=new Blob(['// Biblioteca Digital Imersiva — links públicos dos Gems.\nwindow.BDI_GEM_LINKS = '+JSON.stringify(links,null,2)+';\n'],{type:'text/javascript;charset=utf-8'});const url=URL.createObjectURL(blob);const a=node('a');a.href=url;a.download='gems-links.js';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status('Arquivo exportado. Substitua gems-links.js na raiz do GitHub para publicar os links.');});
$('iaReset').addEventListener('click',()=>{if(!confirm('Descartar os links locais e voltar à configuração publicada no site?'))return;try{localStorage.removeItem(key);overrides={};fields();render();status('Links do site restaurados.');}catch{status('Não foi possível limpar a configuração local.');}});
render();
})();
