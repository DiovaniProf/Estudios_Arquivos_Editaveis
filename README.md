# V10.8 — Baú de Ferramentas: persistência das configurações

Correção incremental para instalações V10.7. Substitua os seis arquivos do ZIP na raiz do repositório; mantenha os demais arquivos e imagens.

- O botão × e «Usar na página» recolhem o painel sem desligar a edição. «Expandir» ou o botão da caixa de ferramentas reabrem o painel. «Concluir edição» desativa a edição de propósito.
- Os atalhos de desenho não recolhem automaticamente o painel: é possível configurar ferramenta, forma, preenchimento, contorno, cor, espessura e opacidade antes de retornar à página. Uma ferramenta de desenho ativa por vez; seus atributos são combináveis.
- Preferências guardadas no localStorage (bdi-editor-preferences-v108), com validação na leitura. Se o navegador bloquear o armazenamento, continuam válidas durante a sessão.
- Cores de traço e contorno são sincronizadas para linhas, setas e caneta; contorno e interior são independentes em figuras com ambos habilitados. Os eventos input e change são aceitos.
- As alterações explícitas de estilo de um objeto selecionado são aplicadas ao retornar à página, mantendo a geometria e o histórico de desfazer/refazer; a seleção de texto conserva seu editor próprio. O preenchimento é exclusivo de formas fechadas.
- Teste isolado em Chromium, com scripts e HTML reais carregados em documento de teste, página de desenho simulada e armazenamento local simulado: desenho de linha, retângulo, alteração de cores de objeto existente, fechamento e reabertura do painel e gravação das preferências. A navegação por URL foi bloqueada no ambiente; a publicação no GitHub Pages, o armazenamento real após recarregar e a exportação de PDF não foram testados.

# V10.7 — Objetos editáveis e símbolos científicos

Atualização incremental sobre V10.6. Substitua os arquivos homônimos na raiz do GitHub, acrescente objetos-v107.css e mantenha os demais arquivos e imagens JPG 01–15.

- Horizon: texto preto e superfícies claras onde necessário; os cartões de ferramentas usam texto e ícone pretos durante o hover em todos os universos. A arte e as imagens não foram alteradas.
- Com marcações ativas, duplo clique sobre um objeto para selecioná-lo; clique direito para abrir ações conforme a forma. Rotação por graus; vértices disponíveis para polígonos, extremidades das linhas e setas, pontos amostrados dos traços livres. Círculos não possuem vértices. Contorno e preenchimento somente quando aplicáveis.
- Agrupar objetos: selecione a opção no menu contextual ou no painel. Arraste uma área que contenha os objetos inteiros na mesma página. Dois ou mais elementos são necessários. O agrupamento preserva os traços independentes, que passam a mover-se, girar e ser excluídos juntos. Duplo clique no grupo abre Desagrupar. O grupo é lógico, não funde os traços em um desenho rasterizado. Desfazer/refazer mantém o histórico da sessão. A exportação de diário JSON preserva a identificação dos grupos; PDFs exportados apresentam a aparência final e não são editáveis como grupos.
- Símbolos científicos: botão no painel e dentro do editor de texto. Categorias Matemática, Letras gregas, Física e Química. Combine caracteres Unicode, insira numa caixa de texto e edite normalmente. Não é um editor de equações estruturadas ou LaTeX. A renderização depende das fontes disponíveis no navegador.
- Validação: sintaxe JavaScript e testes automatizados das funções de geometria. Navegação local no Chromium bloqueada por política do ambiente; interação completa, exportação real e GitHub Pages ainda não validados.

---

# V10.6 — Portal e estética panorâmica

Atualização incremental sobre V10.5. Substitua na raiz index.html, themes.js e espaco-criativo-v105.css (nome preservado para compatibilidade). Mantenha todos os outros arquivos, inclusive 01.jpg a 15.jpg.

- Portal: 15 imagens completas 16:9, sem recorte ou zoom ao passar o mouse. Cartões com fundo uniforme; títulos em português em azul neon #00D9FF. Contorno temático somente na área textual durante hover ou foco de teclado. As cores do contorno foram escolhidas da identidade visual de cada sala.
- Estética: novo modo Fundo fixo — panorâmica (3,6:1), com recorte CSS do mesmo JPG, sem distorção, faixa central fixa e controle de transparência preservado. O modo anterior `panorama` continua representando imagem inteira para compatibilidade com preferências salvas.
- Espaço CriAtivo e catálogo de salas preservam a imagem integral. Nenhum JPG é modificado ou duplicado.
- Os demais componentes e dados locais permanecem inalterados.

# Biblioteca Digital Imersiva V10.5 — Espaço CriAtivo

Atualização incremental da V10.4. Substitua os arquivos de código deste pacote e adicione 01.jpg a 15.jpg à raiz do GitHub. Não apague os demais arquivos nem limpe os dados do navegador.

- Imagens extraídas diretamente dos 15 slides de Salas de leitura .pptx; convertidas em JPEG de alta qualidade, sem redimensionar, redesenhar ou recolorir.
- O portal de escolha mostra recortes panorâmicos 3,6:1 (aproximadamente dos quadros ao encosto); o arquivo original inteiro é usado para fundo fixo e sala. O navegador faz o recorte sem gerar duplicatas obrigatórias.
- Estética > Transparência do fundo: 0% = imagem totalmente visível; 100% = invisível. Passos de 1%; preferências locais antigas são mantidas. A sala não recebe essa transparência.
- Fundo fixo: imagem inteira (pode haver faixas em telas não 16:9), preencher tela (recorte de bordas) ou concentração (sem imagem). O leitor preserva o modo noturno/foco.
- Espaço CriAtivo: 15 salas, nove pontos interativos, tela cheia, seleção independente opcional. A sala acompanha o tema por padrão; preferências independentes já salvas permanecem e podem ser alteradas por Acompanhar o universo visual atual.
- Títulos oficiais em inglês restaurados. Paletas e mecanismos de edição da V10.4 preservados; posições dos quadros ajustadas por aproximação visual slide a slide.

Arquivos de código modificados: index.html, themes.js, espaco-leitura.js. Novo CSS: espaco-criativo-v105.css. README.md contém estas orientações.

Validação V10.5: sintaxe JS e teste isolado Chromium com scripts/CSS reais e 15 JPGs reais, armazenamento local simulado. Verificados seleção, opacidade 0/37/100%, modos de fundo, catálogo de 15 salas, seleção independente, retorno à sincronização e nove pontos. Navegação HTTP/file bloqueada neste ambiente; publicação GitHub, persistência real e leitura/exportação de PDF real não testadas.

---
# V10.4 — Premium High Contrast | Oxford Imperial

Pacote cumulativo sobre V10.2 e compatível com V10.3. Substitua index.html, themes.js, themes.css e infinite-worlds.css. Dez paletas revistas; cinco originais. Oxford Imperial: #151515 preto carvão, #503522 madeira nobre, #D8B675 dourado luminoso, #F4EFE5 marfim. Tons funcionais de contraste derivados da paleta. Imagens existentes não são recoloridas. Nenhuma alteração de dados, geometria ou recursos de leitura.

# V10.2 — Formatos editoriais e Espaço Leitura independente

Atualização cumulativa para GitHub Pages, preservando V10.0 e V10.1. Extraia os 12 arquivos na raiz do repositório. Nenhuma imagem foi incluída; mantenha os 15 fundos e as 9 salas já instalados. Não exclua arquivos restantes nem limpe IndexedDB/localStorage.

## Cadastro e galeria

| Formato | Finalidade | Capa recomendada | Colunas em computadores |
|---|---|---|---|
| A4 — Acadêmico | Apostilas, pesquisas e materiais didáticos | 1680 × 2376 px | 4 |
| 2:3 — Editorial | Livros e publicações tradicionais | 1200 × 1800 px | 4 |
| 16:9 — Multimídia | Apresentações e materiais multimídia | 1920 × 1080 px | 3 |
| 9:16 — Mobile | Leitura em dispositivos móveis | 1080 × 1920 px | 4 |

O filtro, o cadastro e os títulos das seções utilizam os mesmos nomes. O valor salvo de cada formato não mudou: os antigos livros em 9:16 continuam disponíveis, agora identificados como Mobile. A escolha de capa não redimensiona as páginas do PDF. A prévia 3D da V10.1 permanece disponível.

## Refúgios do Saber

- Na primeira abertura do Espaço Leitura, salva-se a sala do universo visual ativo, por meio de uma chave local independente (`bdi-v102-reading-room`). Trocar o universo depois não troca a sala. Se a sala correspondente ainda não existir, é possível escolher uma das nove disponíveis.
- O botão Alterar ambiente de leitura, disponível no acervo, na janela da sala, nas configurações de estética e no ponto interativo da janela, abre o catálogo. Selecione uma miniatura e pressione Selecionar sala. Restaurar sala do universo visual atual associa novamente a sala ao universo ativo naquele momento, sem vincular mudanças futuras.
- Tela cheia: o cenário aparece sozinho, com proporção 16:9, sem recorte; podem existir faixas pretas em telas de outras proporções. A API de tela cheia é usada quando disponível e há alternativa de janela imersiva ocupando a área do navegador. Os nove objetos continuam interativos. Os sinais + ficam ocultos inicialmente; H alterna os sinais. Mova o mouse ou toque na tela para revelar os controles temporários. Esc retorna à janela da sala; também há botão Sair da tela cheia. A escolha da sala não modifica o tema da biblioteca nem os dados dos livros.

## Arquivos e validação

Alterados nesta etapa: index.html, app.js, editorial-v101.css, espaco-leitura.js, espaco-leitura.css e README.md. Incluídos cumulativamente sem nova alteração: adaptive.js, adaptive.css, reader-v4.js, annotations-v7.js, annotations-v7.css, estacao-v76.js.

Validação: sintaxe JavaScript, referências HTML e ZIP; teste isolado em Chromium com HTML/CSS/JS e imagens de sala reais carregados diretamente, armazenamento local simulado e dependências externas omitidas. Testados: seleção inicial, escolha independente, mudança de universo, restauração, tela cheia nativa, proporção 16:9, H, Esc e seleção Mobile na prévia. A navegação HTTP local foi bloqueada pelo ambiente; a persistência real após recarregar, publicação GitHub Pages e leitura/exportação de PDF real não foram testadas nesta etapa. Não houve alterações nos mecanismos de PDF ou anotações.

---

# V10.0 — Edição avançada e navegação inteligente

Atualização incremental da V7.8. Extraia somente estes nove arquivos para a raiz do repositório, substitua os homônimos e faça o commit. Não exclua os demais arquivos ou as 24 imagens existentes. Não limpe o armazenamento do navegador. A versão anterior precisa estar instalada.

## Uso
- No leitor, use +/− para ampliar ou reduzir (50–300% em relação ao ajuste escolhido). Largura e Altura ajustam a página ao eixo desejado; 100% restaura o ajuste integral. Quando necessário, as barras horizontal e vertical aparecem automaticamente; Shift + roda do mouse rola horizontalmente e Ctrl + roda altera o zoom na área de leitura. Também funciona em tela cheia com OCULTAR BOTÕES; VER BOTÕES recupera os controles. Nas miniaturas, abra uma página para aplicar zoom.
- Na central de 24 ferramentas, selecione Caixa de texto, clique e arraste na página e solte para abrir o editor. Escolha o conteúdo, formatação e aplique. Teclado virtual funciona como na V7.6.
- Em edição, clique sobre uma caixa com Selecionar (ou Caixa de texto) para abrir “Qual ação você deseja realizar?”. Edite, mova (escolha Mover e arraste), redimensione pelas oito alças, duplique, gire pela alça superior, traga para frente, envie para trás, bloqueie/desbloqueie ou exclua. As operações são registradas no histórico de desfazer/refazer. As alças não são exportadas.
- Formatação: cinco fontes, tamanho relativo à página, estilos negrito/itálico/sublinhado/tachado; alinhamento à esquerda, centro, direita, justificado; espaçamento entre linhas (1–3); margem interna (0–2 vezes o tamanho da fonte); lista por parágrafo com marcadores ou números; alinhamento vertical superior, central ou inferior; cor de texto, fundo e borda independentes; opacidade do fundo, espessura de contorno e altura automática. A formatação é por caixa, não por trecho selecionado. A altura automática respeita o limite da página: se o conteúdo exceder o espaço, o texto continua disponível no editor. O PDF anotado usa uma representação gráfica das caixas; elas continuam editáveis nos registros da biblioteca.
- Os recursos anteriores, formatos de importação, fundos de página, precisão geométrica e destinos Galeria/Portfólio permanecem. O Google Drive continua dependente de configuração OAuth; as limitações de conversão de Office permanecem.

## Arquivos alterados
- index.html: versão 10.0 e invalidação de cache dos módulos.
- app.js: dimensões reais do livro no zoom e gestos de navegação.
- adaptive.js: controles de ajuste e rolagem.
- adaptive.css: área de rolagem nos dois eixos e layout em tela cheia.
- reader-v4.js: zoom no modo contínuo e restauração do ajuste padrão.
- annotations-v7.js: caixa por arraste, menu contextual, alças, bloqueio e histórico.
- annotations-v7.css: aparência do menu e alças.
- estacao-v76.js: propriedades avançadas de texto, editor, renderização e exportação, glossário.
- README.md: documentação.

## Testes efetuados
Sintaxe JavaScript, integridade do pacote, inicialização da interface com os scripts do projeto em Chromium (PDF simulado), tela cheia real a 1100 × 760, rolagem nos dois eixos inclusive com controles ocultos; arraste para criar texto, edição, estilos, oito alças, redimensionamento, rotação, duplicação, movimentação, exclusão, desfazer/refazer e bloqueio. A chamada de exportação foi testada com canvas real e backend PDF simulado. Não foram validados neste ambiente PDFs reais, fidelidade da exportação, armazenamento após reabertura em GitHub Pages nem integração OAuth. Recomenda-se testar em uma cópia de um material antes de utilizar em produções definitivas.

---

## Documentação histórica (versões anteriores)

# Atualização V7.8 — Página personalizável e leitura em tela cheia

Pacote incremental **sem imagens**, destinado à raiz do repositório com a V7.7 já instalada. Substitua os seis arquivos homônimos. Não remova os demais arquivos nem limpe o IndexedDB. A V7.6 e V7.7 são preservadas; se o site estiver em V7.5 ou V7.6, aplique primeiro o ZIP da V7.7.

## Alterações V7.8

- **Nova página:** selecione branca, quadriculada, pontilhada ou pautada. Escolha de 1 a 100 quadrinhos por eixo, 1 a 100 pontos por eixo ou 1 a 100 linhas. A prévia utiliza a mesma geometria do PDF. As células podem ser retangulares quando as quantidades e a proporção da folha não coincidirem. Formatos A4 vertical, A4 horizontal e 16:9 continuam disponíveis para criação.
- **Editar a página atual:** selecione o terceiro destino, indique qual página se houver duas visíveis, configure o fundo e aplique. A dimensão original da página é mantida; textos, figuras, desenhos e notas da biblioteca são copiados para a sessão. Os documentos da galeria são preservados; salve o trabalho em Estação · Destinos. Se já estiver em uma sessão, a página é reconfigurada nela.
- Folhas criadas na V7.8 guardam sua configuração e podem trocar o padrão sem acumular fundos. Para folhas da V7.7, há reconhecimento conservador por comparação dos comandos PDF. Se não for possível reconhecer com segurança, a folha é tratada como documento importado. Em PDFs importados, a nova malha é sobreposta de forma semitransparente, nunca apaga o conteúdo original; escolher Branca remove apenas a sobreposição adicionada pela V7.8. O arquivo original permanece disponível. A representação PDF editada pode alterar links internos ou outros recursos interativos nativos; a versão original não é sobrescrita.
- **Tela cheia:** botão superior esquerdo OCULTAR BOTÕES / VER BOTÕES. Oculta cabeçalho, rodapé, setas e central de ferramentas; o botão permanece visível durante a leitura, sem reaparecimento automático dos demais controles. O estado é reiniciado ao sair da tela cheia. As teclas direcionais continuam disponíveis.
- A malha auxiliar de precisão não muda: não é exportada. O padrão permanente da folha integra o PDF de trabalho e sua exportação.

## Arquivos atualizados

| Arquivo | Alteração |
|---|---|
| index.html | Versão visível V7.8 e atualização das referências de cache. |
| estacao-v76.js | Quantidades, prévia, geração e edição de página, metadados, salvamento pela estação existente. |
| estacao-v76.css | Layout dos campos de quantidade e prévias. |
| adaptive.js | Controle manual em tela cheia; substitui a ocultação automática. |
| adaptive.css | Posicionamento do botão, ocultação dos controles e aproveitamento da tela. |
| README.md | Instruções, limitações e histórico. |

## Verificação e limites

Sintaxe JavaScript e integridade do ZIP verificadas. Testes isolados em Chromium: contagens da prévia, alteração de folha, preservação de marcas/notas e original, troca e remoção de sobreposição com biblioteca PDF simulada; alternância real do modo tela cheia, movimento do mouse e saída. As bibliotecas externas não estavam acessíveis para testar PDFs reais, identificação das folhas V7.7, persistência IndexedDB integral ou publicação. Valide esses fluxos no GitHub Pages. Nenhuma imagem foi alterada.

---

# Atualização V7.7 — Estação de Produção Multimídia e Geometria Interativa

**Pacote incremental, sem imagens.** Extraia os arquivos na raiz do repositório GitHub Pages que já contém a V7.5 ou a V7.6. O ZIP é cumulativo em relação à V7.5: inclui também os quatro arquivos da V7.6 necessários para a escrita e a estação. Substitua os homônimos; não apague imagens, salas, scripts ou estilos que não estão neste ZIP. As bases IndexedDB e chaves de personalização permanecem as mesmas.

## Novidades
- Central em tela inteira, com o título solicitado também no seletor das seis identidades; 24 ferramentas e glossário atualizado.
- Selecione a figura para mover, redimensionar e girar pela alça superior (Shift ajusta a 15°). Em triângulos, arraste os vértices individualmente; os outros dois permanecem fixos. Alterar vértices de um triângulo girado redefine sua caixa delimitadora sem alterar os outros pontos na página. As medidas usam coordenadas relativas à página. Mantenha proporções durante redimensionamento; ao desenhar retângulos/elipses, cria quadrados/círculos.
- Cor interna e do contorno independentes, transparência interna, opacidade do contorno, espessura e rotação. Ajuste os controles e clique Aplicar à seleção para atualizar uma figura existente. Duplicar e ordenar objetos também disponíveis. Dados antigos continuam usando a cor original para contorno e interior.
- Precisão geométrica: malha auxiliar normal, quadriculada e pontilhada, espaçamento, opacidade, encaixe à malha, réguas e guias de alinhamento. As réguas usam unidades proporcionais à largura da página (1000 unidades), não centímetros físicos. Guias mostram alinhamento próximo ao centro ou às caixas de outros objetos enquanto se arrasta. Auxiliares visuais não integram o PDF exportado.
- Nova página: branca, quadriculada, pontilhada ou pautada, em A4 vertical/horizontal ou 16:9. Cria uma representação PDF real que pode ser editada na estação, ou acrescentada a uma cópia do material aberto. O fundo escolhido integra o PDF. A sessão segue os destinos da V7.6: galeria, portfólio, deletar, baixar original.
- Todas as funcionalidades da V7.6 permanecem: importação, cópia independente, texto editável, teclado virtual, formatação, galeria e portfólio. Office continua com representação para estudo, não edição nativa. Google Drive exige configuração OAuth já descrita abaixo.

Os objetos geométricos mantêm suas propriedades ao salvar/recuperar o registro e na exportação do PDF anotado. O PDF exportado é uma representação das marcações, não um arquivo Office nativo. Teste a importação e exportação em GitHub Pages antes de utilizar materiais importantes.

---

# Biblioteca Digital Imersiva — V7.5 | Universos do Conhecimento

**Infinite Worlds — Muitos universos. Infinitas formas de aprender.**

## V7.5 — Espaço Leitura / Refúgios do Saber

Esta atualização usa como base o pacote completo anterior, identificado como V8 Infinite Worlds. O número público desta entrega é V7.5, por solicitação do autor. Não é uma reversão técnica de recursos.

### Como usar
- Extraia todos os arquivos do ZIP para a **raiz** do mesmo repositório GitHub Pages. Substitua os arquivos homônimos e mantenha todos os JPGs. Não altere a URL do site se desejar conservar os registros locais.
- No portal inicial, o botão **Como usar o ESPAÇO LEITURA** apresenta as nove funções e o patrimônio visual: 15 universos originais, 15 salas previstas (9 disponíveis + 6 em preparação) e 90 combinações (15 temas × 6 nomes).
- Selecione um universo; no acervo, clique em **Espaço Leitura** no cabeçalho ou em **Entrar na sala**. Os objetos possuem regiões clicáveis e atalhos equivalentes abaixo da imagem. O botão **Ocultar atalhos** remove os indicadores sobre a arte, mantendo os botões inferiores acessíveis.
- Estante: Acervo; quadro esquerdo: Estúdio; quadro central: Diário; quadro direito: Portfólio; sofá central: iniciar/retomar leitura; mesa: selecionar um livro e abrir edição; janela: estética; poltrona esquerda: favoritos; poltrona direita: histórico. Favoritos são marcados pela estrela da lista; histórico é registrado quando o PDF é aberto com sucesso. Os dados ficam no navegador, não em um servidor.
- Central de edição: 16 cartões funcionais em quatro colunas, ligados aos controles originais. A paleta de quatro cores de cada universo foi extraída da figura do segundo anexo. As quatro cores aparecem na central e no catálogo de detalhes. As cores antigas e a cor personalizada continuam disponíveis. A nova pergunta de identidade é “Qual nome deseja atribuir à sua caixa de ferramentas para editar e marcar textos e imagens em seus materiais?”.

### Imagens e disponibilidade
| Tema | Arquivo da sala | Situação |
|---|---|---|
| 01 | sala_01_knowledge.jpg | Disponível |
| 02 | sala_02_blue.jpg | Disponível |
| 03 | sala_03_oxford.jpg | Disponível — última imagem enviada; edição dos quadros pendente |
| 04 | sala_04_quantum.jpg | Disponível |
| 05 | sala_05_wonder.jpg | Disponível |
| 06 | sala_06_horizon.jpg | Disponível |
| 07 | sala_07_art.jpg | Disponível — versão com os quadros substituídos |
| 08 | sala_08_sport.jpg | Disponível — artes marciais e atletismo na mesa |
| 09 | sala_09_academic.jpg | Disponível — versão anterior à edição solicitada dos dois quadros |
| 10–15 | ainda não incluídos | Em preparação |

Os 15 fundos originais continuam inalterados. Para acrescentar novas salas, adicione os JPGs 16:9 à raiz e associe os respectivos nomes na lista de salas em `themes.js` (atualmente configurada para os temas 01–09). As posições dos nove pontos são percentuais, definidas em `espaco-leitura.js`; podem ser refinadas para cada sala se necessário.

### Validação da V7.5
- Sintaxe de todos os scripts verificada com Node.js; IDs HTML únicos; referências locais presentes; 24 JPGs de 1920 × 1080.
- Teste isolado da interface no Chromium em memória: 15 cartões do portal, 9 funções, catálogo de salas com 6 pendências, navegação ao Estúdio, sala indisponível, 16 atalhos, seleção de triângulo/caneta e cor da paleta; sem erros JavaScript no teste.
- O ambiente bloqueou a navegação ao servidor local. O teste isolado não verifica integração real com CDN, IndexedDB ou PDFs. Valide no site publicado com um PDF de teste e exportação/backup antes de usar com alunos.

## Instalação / atualização no GitHub Pages

1. Faça uma cópia de segurança do repositório e exporte os diários existentes antes de atualizar. O acervo local continua no mesmo domínio e navegador; não limpe os dados do site.
2. Extraia o ZIP e copie todos os arquivos diretamente para a raiz do repositório (não para uma subpasta). Substitua os arquivos homônimos. As seis imagens originais mantêm os nomes anteriores. Os nove novos JPGs usam prefixos 07–15.
3. Aguarde a publicação do GitHub Pages e recarregue a página com Ctrl+F5. Se necessário, confira o console do navegador.
4. O portal apresenta 15 imagens (14 anteriores + Green Future), em três colunas no desktop, duas no tablet e uma em telas pequenas. A preferência estética continua armazenada localmente.

## V7.0 e V7.1 incorporadas

- Preservação dos seis modos de leitura, flipbook adaptativo, páginas 16:9, zoom, foco, tela cheia, acervo, Diário, Estúdio e Portfólio.
- Destaques em retângulos, quadrados, círculos e ovais; contorno, preenchimento, cores, transparência, espessura, seleção, mover/redimensionar, borracha, desfazer/refazer e limpar página.
- Caneta livre: arraste para desenhar. Pressione Shift durante o traçado e mantenha até soltar o mouse para obter um segmento reto do ponto inicial ao final. Linha reta, seta, seta dupla, marca-texto livre, triângulo e hexágono também estão disponíveis. Shift nas formas conserva a proporção regular da caixa delimitadora.
- Personalização da central no menu Estética ou no próprio painel de edição. Seis títulos e ícones, menu suspenso, seis cartões selecionáveis e imagem panorâmica do universo vigente. A escolha altera a identidade, não o motor de edição. A interface dinâmica evita 90 arquivos de imagem. As artes de seleção anteriormente apresentadas são referências de layout; os botões desta versão são HTML/SVG/CSS reais, não uma imagem estática clicável.
- Traços são armazenados em coordenadas relativas junto aos destaques antigos; exportação JSON inclui os pontos. As rotinas de exportação PDF e DOCX foram estendidas para desenhar os novos tipos. Não há alteração no PDF original.
- As preferências de nome e estética são salvas no navegador. Não há sincronização automática entre dispositivos.

## Verificação histórica do pacote-base

Verificados: sintaxe de todos os JS (Node), referências locais, IDs HTML únicos, 15 imagens JPG 1920×1080 e 77 verificações de geometria e adaptadores de renderização com mocks de PDF e canvas. A navegação do Chromium no ambiente de teste foi bloqueada por política do ambiente. Ainda não houve teste ponta a ponta com PDF real, importação/exportação e IndexedDB no site publicado. As bibliotecas PDF.js, PDF-lib e DOCX continuam carregadas via CDN e dependem de conexão.

### Checklist no site publicado

- Abrir os 15 universos; conferir as três colunas no desktop.
- Cadastrar PDF comum e PDF de slides; alternar uma/duas páginas e tela cheia.
- Abrir a central; escolher um título; confirmar persistência ao recarregar.
- Desenhar livremente, com Shift, em linha horizontal/vertical/diagonal; testar formas, transparência, desfazer/refazer, seleção e borracha.
- Fechar/reabrir o livro; exportar JSON, PDF anotado e DOCX; conferir o posicionamento das marcas e importar backup de teste.

## Histórico das versões anteriores

# V6.1 — Flipbook adaptativo

- Páginas dimensionadas pelo formato original de cada página do PDF. Slides 16:9 em dupla começam nas páginas 1–2, depois 3–4; livros verticais mantêm a abertura tradicional.
- Botão Uma/Duas páginas alterna Livro realista e Apresentação imersiva. Em celulares estreitos, uma página é automática.
- Tela cheia usa a maior área proporcional, com controles temporariamente ocultos (mova o mouse/toque ou use o teclado para mostrá-los). Ao abrir notas ou destaques, os controles ficam disponíveis.
- Duas páginas 16:9 formam uma proporção 32:9: em um monitor 16:9 sobram faixas acima e abaixo, sem moldura de papel artificial. Uma página 16:9 ocupa a tela inteira quando a tela também é 16:9.
- Importação continua sendo de PDF: exporte o PPTX como PDF preservando as dimensões originais dos slides.
- Os seis temas, imagens JPG e banco IndexedDB existentes são mantidos.

# Biblioteca Digital Imersiva — V6.0 Multiverse Edition

## Publicação no GitHub Pages
1. Extraia o ZIP. Todos os arquivos estão na raiz, sem subpastas.
2. Envie todos os arquivos para a raiz do repositório GitHub (substitua os antigos).
3. Em Settings > Pages, mantenha a publicação da branch e da pasta raiz já configuradas.
4. Abra o endereço publicado e atualize com Ctrl+F5. Não limpe os dados do site.

## Portal e seis universos
O portal inicial possui seis cartões em duas colunas e três linhas, com imagens JPG 1920 × 1080 (16:9). Em cada cartão, clique para entrar. A última identidade escolhida fica realçada no próximo acesso.
- 01 Knowledge Universe — jovem moderno.
- 02 Blue Infinity — adulto moderno.
- 03 Oxford Imperial — adulto clássico.
- 04 Quantum Quest — jovem futurístico gamificado.
- 05 Wonder World — infantojuvenil.
- 06 Horizon — neutro, para todos os públicos; biblioteca clara e contemporânea.

As imagens originais escolhidas foram enquadradas em 16:9 por corte central quando necessário, sem distorção. O botão Estética permite trocar o universo, voltar ao portal, escolher modo panorâmico/imersivo/concentração e ajustar intensidade/desfoque. A preferência estética é local. As fontes remotas têm alternativas de sistema.

## Cinco ambientes integrados
- Acervo: galeria, filtros, busca, capas, retomada de leitura.
- Leitor: seleção de livros, seis modos originais de leitura, modo Foco, destaques, notas e exportação.
- Diário: registros associados aos livros e páginas, busca, filtro por categoria, contagem e backup JSON. As novas categorias são opcionais e os registros antigos aparecem como Registro livre. As quatro cores existentes de destaque têm sugestões de finalidade pedagógica.
- Estúdio: cadastro e edição dos PDFs e capas, mantendo as funcionalidades originais.
- Portfólio: indicadores locais e geração de portfólio por livro, com exportação PDF/DOCX ou cópia PDF na biblioteca, pelo gerador original.

## Compatibilidade e limites
O projeto usa HTML, CSS e JavaScript (não Java). O nome do banco IndexedDB, a versão 2 e os stores livros/anotacoes foram mantidos. Para conservar o acervo anterior, publique no MESMO endereço/origem e navegador. Não há contas de usuários, compartilhamento de livros ou sincronização remota. Faça backup dos diários antes de atualizar; o backup JSON não inclui PDFs nem capas. Os arquivos JPG estão locais, mas o leitor e as exportações dependem das bibliotecas PDF.js, pdf-lib e docx carregadas de CDN, como na versão anterior.

A estética gamificada não implementa ranking ou sistema de pontos. As contagens são registros locais reais, não exemplos. O portfólio continua sendo gerado por livro, não como compilação multivolume.

Validação: sintaxe JavaScript, estrutura HTML, arquivos locais e dimensões de imagens conferidos. O navegador de teste bloqueou a abertura da página por política do ambiente, portanto ainda é necessário validar a renderização, o folhear, as anotações e as exportações no GitHub Pages.

---

## Histórico preservado da V5.3 e versões anteriores

# Biblioteca Digital Imersiva — V5.3 (correção definitiva do erro replaceWith)

Corrige a causa demonstrada no erro `Failed to execute 'replaceWith' on 'Element': The new child element contains the parent`. O canvas da página agora é retirado do DOM antes de ser anexado à moldura de destaques. A alteração mantém a anotação e os seis modos de leitura.

Para atualizar o GitHub, substitua os seis arquivos pelo conteúdo deste pacote. Não limpe dados do site: os livros e anotações continuam armazenados no IndexedDB do mesmo endereço. Atualize o navegador forçadamente após publicar.

# Biblioteca Digital Imersiva — V5.2 (correção de renderização)

Esta versão corrige condições de concorrência na renderização de páginas com PDF.js,
serializa tarefas gráficas, limita imagens excessivamente grandes e mostra detalhes
úteis quando houver erro. Preserva os livros e diários salvos no mesmo navegador.

**Instalação:** substitua todos os arquivos do site pelos deste pacote e faça
uma atualização forçada (Ctrl+F5) no navegador. Mantenha os cinco arquivos JS/HTML/CSS
na mesma pasta. Não limpe os dados do site, pois a biblioteca local usa IndexedDB.

**Atenção:** não foi possível executar teste completo da interface em navegador
neste ambiente. Se o erro persistir, registre a mensagem detalhada e o modo de leitura
para identificar problemas específicos do PDF ou do navegador.

# Biblioteca Digital Imersiva — versão 4.0

## Instalação
Coloque `index.html`, `styles.css`, `app.js` e `reader-v4.js` na mesma pasta. Abra `index.html` em um navegador atual ou publique os arquivos em GitHub Pages. O leitor requer conexão com a internet para carregar **PDF.js** (3.11.174) e **pdf-lib** (1.17.1) de CDN.

## Funcionalidades
- Galeria, categorias, busca, capas 9:16 e 16:9 e cadastro de arquivos PDF.
- Ao abrir um livro, escolha entre seis modos: **Livro realista**, **Leitor interativo**, **Apresentação**, **Leitura contínua**, **Noturno** e **Visão panorâmica**.
- O botão **▤ Notas** abre o diário de leitura com anotações associadas às páginas. Salve cada anotação e navegue até sua página pelo botão **Ir**.
- O botão **✎ Destacar** abre a paleta de quatro cores. Com o botão ativo, arraste sobre uma área da página para criar o destaque. A marcação é por coordenadas e funciona em PDFs escaneados ou com texto. Um duplo clique sobre uma marcação, com a ferramenta ativa, permite excluí-la.
- **⇩ PDF anotado** exporta uma cópia com retângulos de destaque incorporados visualmente às páginas e com as anotações textuais em páginas adicionais ao final do PDF. O arquivo original não é modificado.
- O último número de página, os destaques e as anotações ficam salvos no navegador (IndexedDB) pelo ID do livro.

## Importante
- **Não é um backend multiusuário.** Os dados ficam neste navegador/dispositivo. Para compartilhar o acervo e sincronizar anotações por estudante, será necessário backend, autenticação e regras de acesso (por exemplo, Supabase).
- Não há OCR ou pesquisa textual garantida em PDFs feitos apenas de imagens. As marcações não são seleção de palavras, mas retângulos desenhados sobre a página. A exportação achata esses retângulos no conteúdo visual do PDF; o leitor que receber o arquivo não poderá editá-los como anotações nativas.
- O **modo noturno** ajusta a interface e o brilho do conteúdo exibido, sem alterar permanentemente o PDF.
- A exportação adiciona notas ao fim do documento; não escreve texto livre por cima de cada página, para preservar o conteúdo e evitar sobreposição.
- Alguns PDFs protegidos por senha, com restrições ou rotações especiais podem não permitir a exportação ou exigir aprimoramentos adicionais.
- Evite usar informações sensíveis no armazenamento local de computadores compartilhados. O botão de baixar PDF original respeita a opção de download; o botão de exportar a versão anotada está disponível ao leitor nesta versão.
- Para cargas grandes, o modo contínuo pode ficar mais lento porque renderiza as páginas sequencialmente.

## Atualização da versão anterior
Substitua `index.html`, `styles.css` e `app.js` e acrescente `reader-v4.js`. A versão do banco IndexedDB é atualizada sem excluir o cadastro de livros já existente no mesmo endereço de origem.


## Versão 5.0 — transferência manual dos Diários de Leitura

Na barra de ferramentas do leitor, abra **Notas**. No final do painel estão os botões **Exportar Diário**, **Importar Diário** e **Backup Geral**.

- **Exportar Diário:** baixa um `.json` com os registros do livro aberto.
- **Importar Diário:** seleciona JSON de um único livro ou de um backup geral; escolha **Mesclar** ou **Substituir** e confirme a operação.
- **Backup Geral:** baixa todos os diários salvos neste navegador, sem incluir os PDFs ou capas.

**Identificação entre dispositivos:** para importar um diário individual, o livro aberto deve possuir o mesmo ID. Se o livro tiver outro ID no dispositivo de destino, o importador pode associá-lo automaticamente somente quando houver uma correspondência única de título, autor, nome e tamanho do PDF. Caso contrário, mantenha os mesmos IDs ou importe no dispositivo original. PDFs e capas não são incluídos no backup.

**Cuidados:** mantenha um arquivo de backup antes de substituir registros. Importar é uma transferência **manual**, não uma sincronização automática entre dispositivos. Os arquivos JSON contêm suas reflexões e devem ser guardados com privacidade.

Compatibilidade: backups JSON gerados por esta V5.0. Os diários da V4.0 continuam guardados no IndexedDB local.


## V5.1 — Gerar minha cópia

A barra do leitor ganhou **Gerar minha cópia**. Escolha Livro Anotado ou Portfólio e Baixar PDF, Baixar DOCX ou Criar cópia na biblioteca. O arquivo PDF original fica inalterado; as cópias na galeria são PDFs locais separados.

DOCX gerado via biblioteca docx (CDN): requer conexão à internet no primeiro acesso. Livro DOCX preserva as páginas como imagens (não como texto editável); notas e reflexões são editáveis. PDF de portfólio lista notas e referências por página para as marcações; não extrai texto de PDFs-imagem. A composição de DOCX grande pode consumir bastante memória. As cópias salvas na biblioteca usam o IndexedDB deste navegador e não são publicadas para outros usuários.

## V7.0 — Central de destaques geométricos

Atualização incremental sobre V6.1 Flipbook Adaptativo, com a estética Wonder World Alive já aplicada. Para atualizar um repositório existente, copie os arquivos do pacote V7 para a raiz e substitua os existentes de mesmo nome. Não apague as imagens JPG, `themes.css`, `themes.js`, `styles.css`, `adaptive.css` ou `adaptive.js`. Se ainda estiver com os temas originais da V6.1, aplique também o pacote Wonder World Alive anterior.

- Abra um PDF e clique em **Destacar**. Escolha Desenhar, Selecionar/editar ou Borracha. Desenhe arrastando na página. Shift mantém o círculo/quadrado perfeito; sem Shift, use qualquer proporção.
- Selecione a forma, cor (paleta ou seletor), contorno, preenchimento ou ambos. Transparência de 0% (opaco) a 100% (invisível); a espessura do contorno vai de 1 a 10 px no momento da criação, com escala proporcional à página.
- Para editar, selecione a marca, arraste para mover e use a alça inferior direita para redimensionar. Ajuste os controles e clique em Aplicar à seleção. Para excluir, use Borracha ou Excluir seleção. Limpar página solicita confirmação e considera a última página visível tocada, ou a página atual.
- Desfazer/refazer (Ctrl+Z/Ctrl+Y ou Ctrl+Shift+Z) conserva até 50 operações na sessão do livro. As marcações são salvas localmente; o histórico de operações não é salvo entre sessões.
- Use o puxador ⠿ para mover o painel e Recolher para liberar área útil. O painel é filho do leitor para permanecer acessível no modo tela cheia.
- As marcações mantêm coordenadas relativas à página. Destaques legados sem propriedades geométricas são tratados como retângulos preenchidos de transparência 62%, padrão compatível com a exportação anterior. Os arquivos JSON passam a incluir forma, estilo, transparência e espessura. O esquema V7 aceita backups antigos; versões anteriores não interpretam todas as propriedades V7.
- PDF anotado e cópia em PDF aplicam geometria vetorial. Livro anotado DOCX incorpora as formas na imagem da página. Portfólios mantêm referências textuais. O PDF original permanece intacto.

Validação: sintaxe JS, estrutura do pacote, lógica de geometria e teste de interface Chromium com scripts locais e uma página simulada. A política do ambiente bloqueou a navegação HTTP local; PDF.js, PDF-lib, DOCX e persistência real em IndexedDB não puderam ser testados ponta a ponta. O teste de salvamento da interface empregou um substituto em memória. Conferir no GitHub Pages com um PDF real antes de uso em aula.

# V7.6 — Escrita Interativa e Estação Multimídia

## Atualizar no GitHub Pages
Extraia o ZIP completo e copie todos os arquivos diretamente para a raiz do repositório, substituindo os homônimos. Mantenha a mesma URL do GitHub Pages para conservar a IndexedDB existente. Faça backup antes; não limpe os dados do site. Os 15 fundos originais, as nove salas disponíveis e as funções V7.5 foram mantidos. Novos arquivos: `estacao-v76.js`, `estacao-v76.css`. O banco permanece na versão 2; não é exigida migração destrutiva.

## Estação multimídia
- Use **Importar material** na barra do leitor, ou na galeria, mesmo sem livros cadastrados.
- Escolha Meu computador (inclui pasta sincronizada do Drive) ou Google Drive. Selecione PDF, DOCX, XLS, XLSX, PPTX, JPG/JPEG ou PNG, com até 80 MB.
- **Trabalhar com o material importado:** abre sessão temporária; somente salvar explicitamente cria um registro na galeria ou no portfólio.
- **Guardar uma cópia original na galeria:** arquiva o arquivo de origem sem anotações, e abre versão de trabalho independente.
- **Acrescentar páginas:** quando existe um material aberto, pode juntar a representação do arquivo importado ao final de uma cópia do material atual. As marcações e notas anteriores são copiadas. As fontes ficam disponíveis no painel Destinos.
- **Estação · Destinos**: Salvar na galeria, Salvar no portfólio, Deletar sessão de trabalho, Baixar arquivo original. Salvamentos sucessivos no mesmo destino atualizam a cópia daquele destino na sessão; destinos distintos têm IDs e registros independentes. Deletar a sessão não remove arquivos já arquivados. Para excluir um arquivo arquivado, use o menu da galeria ou a lista de materiais salvos no portfólio.
- Na galeria, menu ⋯ > Abrir na estação / Baixar arquivo original. No portfólio, seção Materiais salvos no portfólio > Abrir na estação. O arquivo original permanece intacto; as anotações são dados separados e editáveis, e o PDF anotado é uma exportação derivada. Uma sessão temporária não é recuperável após fechar/atualizar a página sem salvar; use Destinos antes de sair.
- Os documentos originais, PDFs de estudo e registros são guardados localmente por IndexedDB. Não há publicação automática dos documentos ou sincronização entre computadores.

## Compatibilidade e limites de renderização
PDF: layout original (documentos sem senha). JPG/PNG: página proporcional à imagem. DOCX: versão de estudo paginada com o texto dos parágrafos; tabelas têm conteúdo textual sequencial, imagens e layout avançado não são reproduzidos. XLS/XLSX: versão de estudo por aba com valores exibidos, blocos de linhas e colunas; não é editor de fórmulas, gráficos ou células e textos longos podem ser cortados na célula da prévia. PPTX: versão de estudo com proporção dos slides, textos, imagens incorporadas e cores básicas; temas, layouts herdados, elementos agrupados, gráficos, animações e transições não são reproduzidos integralmente. Limite de 300 páginas para conversões Office; divida materiais extensos. Para fidelidade visual, exporte Office para PDF antes de importar. Os originais são preservados para download; o editor não grava no Word, Excel, PowerPoint ou Drive nativamente. Dependências de conversão são carregadas sob demanda da internet (JSZip 3.10.1, SheetJS 0.20.3); PDF.js, PDF-lib e DOCX permanecem como na versão anterior.

## Google Drive — importação direta opcional
Sem configuração, utilize Drive para computador ou baixe o material do Drive e use Meu computador. Para acesso direto à nuvem, habilite Google Drive API em um projeto Google Cloud, configure a tela de consentimento OAuth, crie um cliente OAuth do tipo aplicativo Web, adicione a origem JavaScript autorizada `https://SEU-USUARIO.github.io` (sem caminho do repositório) e, em modo de teste, cadastre usuários autorizados. Na janela Importar material > Configurar Google Drive, informe o Client ID (não informe segredo), salve e clique Google Drive. A permissão `drive.readonly` permite listar e importar arquivos acessíveis; pode exigir aprovação/verificação do Google para distribuição pública. O token é usado em memória, não é persistido. Google Docs, Sheets e Slides nativos são exportados para PDF pela API; esse PDF passa a ser a fonte recebida, não o documento nativo na nuvem. A API impõe limites de exportação, acesso e download. Não há upload de volta para a nuvem nem gravação no arquivo original. Documentação oficial: https://developers.google.com/workspace/drive/api/guides/manage-downloads e https://developers.google.com/workspace/drive/api/guides/search-files.

## Central de edição
Ao abrir a caixa de ferramentas, o painel ocupa toda a área da tela. São 20 atalhos em 4 colunas × 5 linhas. Glossário explica cada função. Escolha a ferramenta para retornar à página, ou use **Usar na página**; **Expandir** reabre o painel. Caixa de texto: clique na página e digite pelo teclado físico ou virtual. Formate fonte, tamanho relativo à página, cor, negrito, itálico, sublinhado, alinhamento, fundo, opacidade e borda. Selecionar / Mover texto permite arrastar e redimensionar. Duplo clique ou Aplicar à seleção permite reeditar. O conteúdo é armazenado como objeto de texto com coordenadas normalizadas; a visualização e as exportações PDF/DOCX usam representação gráfica para preservar os caracteres e o estilo. Desfazer/refazer, borracha e limpar página também operam sobre textos. O backup JSON do diário mantém os objetos de texto.

## Validação da entrega
Sintaxe de todos os JavaScript e integridade ZIP verificadas. Teste isolado Chromium com HTML/CSS/JS reais (sem carregar dependências externas): 20 atalhos, 20 entradas do glossário, painel 1440 × 900, abertura e fechamento do glossário, inserção de texto com teclado virtual, desfazer/refazer e seletor de importação. A política do navegador de teste bloqueou navegação a arquivos locais; importação e exportação de PDFs reais, conversões Office, persistência real de blobs e autorização Drive precisam ser validadas no GitHub Pages. Não foram fornecidas credenciais OAuth. Não há garantia de fidelidade de conversões Office.

## V10.1 — Identidade Editorial 3D e galeria por formato

Atualização cumulativa: inclui os nove arquivos da V10.0 (zoom com rolagem nos dois eixos, caixas de texto e formatação avançada) e o novo `editorial-v101.css`. Pode ser aplicada sobre V7.8 ou V10.0, sem reenviar imagens. Extraia o ZIP diretamente na raiz do repositório, substitua os arquivos existentes, inclua o novo CSS e faça commit. Não limpe o IndexedDB.

- A4 (210:297): quatro por linha; padrão para novos cadastros; imagem recomendada 1680 × 2376 px.
- 2:3: quatro por linha; 1200 × 1800 px.
- 16:9: três por linha; 1920 × 1080 px.
- 9:16: seção legada, quatro por linha, sem conversão dos registros anteriores.
- Em telas estreitas, a quantidade de colunas diminui para manter a legibilidade.
- Menu Todos os formatos, com filtro individual; busca, categoria e ordenação continuam funcionando dentro dos grupos.
- Na edição, prévia de capa dura por transformações CSS 3D, com lombada, contracapa, bordas e bloco de páginas. Imagem aplicada à face frontal por encaixe integral (sem corte). A4 e 2:3 têm largura nominal de 280 px; 16:9, 420 px; dimensões responsivas. Galeria mantém a visão frontal.
- O formato da capa é um metadado; não redimensiona o PDF. Livros antigos mantêm o formato registrado e podem ser reclassificados em Editar livro sem substituir o documento.
- Validação desta atualização: sintaxe JavaScript e estrutura do pacote. O ambiente bloqueou navegação do navegador de teste; aparência final, gravação de dados e integração no GitHub Pages precisam de verificação no site.


## V10.9 — Menu contextual horizontal

Pergunta em uma linha; comandos na faixa imediatamente abaixo, com rolagem horizontal em telas estreitas. Fundo branco e textos pretos em todos os universos. As ações de cor abrem uma caixa organizada com paleta, HEX, amostras e confirmação conjunta. Cancelar não altera o objeto. Mantidas as funções e preferências da V10.8. Substituir index.html, annotations-v7.js e objetos-v107.css.

## V11.0 — Estúdio de Criação IA

Atualização incremental sobre V10.9. Adicione/substitua os seis arquivos do pacote na raiz do repositório. Não altere os JPGs nem os demais arquivos. Na aba Estúdio, o botão **Estúdio de Criação IA** abre uma nova área independente dentro da mesma aplicação, preservando o gerador de livros e a navegação principal.

O catálogo tem 12 cartões em quatro categorias, pesquisa e contador de links configurados. Os links começam vazios: nenhum Gem foi criado nesta atualização. No botão **Gerenciar links dos Gems**, cole os endereços compartilháveis HTTPS do Gemini (gemini.google.com ou g.co/gemini/…). Salve neste navegador para uso local, ou clique em **Exportar para GitHub** e substitua o arquivo `gems-links.js` na raiz do repositório para disponibilizar a configuração padrão a todos os visitantes. As configurações locais diferentes do padrão prevalecem no dispositivo; use **Usar links do site** para restaurar os padrões publicados. Os Gems precisam ter as permissões de compartilhamento adequadas na conta Google. A configuração é pública e não deve conter segredos ou chaves de API. Não há autenticação administrativa no gerenciador local; somente quem tiver acesso de escrita ao repositório poderá publicar os links para todos.

O Gem abre em nova aba. Os materiais são enviados ao Gemini e importados de volta à biblioteca manualmente, conforme os formatos aceitos. Os prompts mestres e a criação dos Gems ficam para a etapa seguinte. Não há API de Gemini nesta versão.

Validação: sintaxe JavaScript e testes de interface em Chromium isolado com armazenamento simulado, sem serviços externos. A navegação direta para a aplicação completa foi bloqueada no ambiente de testes; publicação GitHub Pages, persistência real entre sessões, acesso a Gems reais e fluxos de leitura/exportação não foram validados nesta atualização.

## V11.1 — VER + no Estúdio de Criação IA

Atualização incremental sobre a V11.0. Substitua `index.html`, `estudio-ia-v110.js`, `estudio-ia-v110.css` e, opcionalmente, este README na raiz do GitHub. Não substitua `gems-links.js`: os links publicados e as preferências locais existentes permanecem com a mesma chave de armazenamento.

Cada um dos 12 cartões tem o botão VER +, independentemente de possuir link cadastrado. Abre uma janela informativa com título bilíngue, frase introdutória e cinco menus expansíveis (inicialmente recolhidos): produções, personalização, materiais, aplicação pedagógica e formatos. Cada seção pode ser aberta ou fechada separadamente. VOLTAR, × e Esc fecham a janela; o foco retorna ao cartão. O botão ACESSAR GEM usa a configuração existente e só é habilitado quando houver link válido. A janela acompanha as cores do universo, com texto preto em Horizon, e possui rolagem para conteúdo extenso.

Os textos descrevem as capacidades planejadas dos Gems; esta atualização não cria os assistentes no Gemini nem implementa geração ou exportação de conteúdo pela biblioteca. Formatos dependem do Gem e da disponibilidade no Gemini.


## V11.2 — Dois estúdios, entrada simplificada

A aba Estúdio apresenta exclusivamente dois cartões: 01 Estúdio de Criação IA e 02 Estúdio de (Re) Criação Autoral. O formulário original (informações, arquivos, capa, prévia e publicação) foi movido integralmente para a segunda opção. Os atalhos de novo livro e edição continuam abrindo diretamente o formulário. O hotspot Estúdio do Espaço CriAtivo abre a seleção dos dois ambientes. Ambos os estúdios têm retorno à seleção. O tema ativo controla as cores, inclusive o contraste Horizon.

Substituir index.html, app.js, espaco-leitura.js e README.md; adicionar estudio-autoral-v112.css. Não substituir gems-links.js, estudio-ia-v110.js ou imagens. Base: V11.1.
