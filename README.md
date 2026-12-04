# Cavalcante Radiologia · site institucional

Site de uma página da **Cavalcante Radiologia, clínica de radiologia em Cotia/SP**: raio-X digital com laudo médico, raio-X para saúde ocupacional, densitometria óssea e corporal, mamografia digital e escanometria.
Mesma base técnica da Crescer Pediatria Integrada e da Dra. Bianca Albuquerque: **Vite 5 + React 18 + TypeScript + Tailwind 3 + GSAP (ScrollTrigger, SplitText) + Lenis + Phosphor**, com o HTML pré-renderizado no build (SEO).

- Repositório: https://github.com/ViniciusExtremXD/cavalcante-radiologia (branch `main`)
- Prévia: https://viniciusextremxd.github.io/cavalcante-radiologia/ (branch `gh-pages`, fora dos buscadores)
- Site atual da clínica (de outro fornecedor): https://cavalcanteradiologia.com.br

## Comandos

```bash
npm install
npm run dev          # http://localhost:5183
npm run build        # dist/ com HTML pré-renderizado + JSON-LD
npm run preview      # serve o dist/ em http://localhost:5183
npm run deploy:gh    # build com VITE_BASE e VITE_SITE_URL da prévia e publica no GitHub Pages (branch gh-pages)
npm run qa           # com o preview rodando: capturas em qa/ (320/360/390/1440 px), rolagem horizontal, alvos de toque, console
```

## Estrutura

```
src/data/site.ts           todo o conteúdo: contato, horário, exames, densitometria, convênio, passos, dúvidas + trackLead/pushEvent + photo()
src/sections/*             Hero, Exams, Densitometry (os dois exames lado a lado), Coverage (convênio e empresas), Clinic, Steps, Faq, Contact, Footer
src/components/brand.tsx   logo oficial (arquivo SVG)
src/components/ui.tsx      Picture (foto com srcSet), SectionHead (título de seção) e as classes da régua
src/components/chrome.tsx  faixa de serviço (endereço, horário de hoje, telefone), cabeçalho e menu, barra de contato do celular (WhatsApp + ligar), aviso de cookies (Consent Mode v2)
src/components/cta.tsx     links de WhatsApp, telefone, mapa, e-mail e Instagram, todos com medição
src/lib/today.ts           dia e hora no fuso de Brasília, para o horário de hoje
public/images/             fotos da clínica em WebP (640, 1200 e 1600 px, com srcset)
public/logo-cavalcante*.svg, simbolo.svg   logo vetorizado (versão para fundo claro e para fundo escuro) e só o trifólio
```

## Identidade

- **Direção:** site institucional sóbrio, organizado como uma ficha: uma régua de 12 colunas (título em 4, conteúdo em 8), fios finos, tabelas e listas no lugar de cartões. Sem palavra em destaque nos títulos, sem rótulo em caixa-alta, sem pílulas, sombras, degradês ou fotos sobrepostas.
- **Cores, tiradas dos flyers e do folder da clínica:** azul do logo `#172161` e vermelho do trifólio `#DC1832` (só no logo e no marcador "hoje"). Fundo branco, faixas em cinza frio `#F3F5F8`, fios `#D7DCE6`. Derivados: `#111A4E` (bloco da densitometria e faixa de serviço) e `#0C133B` (rodapé).
- **Ritmo dos blocos:** branco (topo) → cinza (ficha: horário de hoje, endereço, telefone, convênio) → branco (exames, em tabela) → azul-escuro (densitometria, único bloco escuro do miolo) → cinza (convênio e empresas) → branco (a clínica) → cinza (como agendar) → branco (dúvidas) → cinza (endereço, horário e contato) → azul mais fundo (rodapé).
- **Fonte:** Fira Sans (humanista, algarismos claros para telefone e horário) em tudo, peso 500 nos títulos, em escala grande (topo até 5,6rem, seções até 3,2rem); Fira Sans Condensed só nos rótulos pequenos. Texto de 17 px no celular e 18 px no desktop. O logo é a única serifa da página.
- **Logo:** vetorizado a partir do arquivo embutido no folder (`Folder densitometria corporal.pdf`, 834×225 px com transparência). Nunca redesenhado: cabeçalho, rodapé, 404 e política usam o arquivo.
- **Fotos:** retângulos de canto discreto (4 px), sem moldura nem efeito. Na seção da clínica, as três ficam lado a lado na mesma altura.
- **Horário de hoje:** o site calcula no navegador (fuso de Brasília) o horário do dia e se está "em horário de atendimento". Não conhece feriados, por isso não diz "aberto".

### Pedidos da clínica (03/12 e 04/12, via Felipe)

- Feito: topo com uma linha por exame (Raio-X azul, Densitometria óssea e corporal vermelho, Mamografia digital rosa, Em Cotia azul), mamografia com a sala na varredura e os textos da clínica (imagem digital, atendimento acolhedor, quando e para quem é indicada), sala de raio-X nova (menos poluída) na varredura dos panorâmicos e na galeria, imagens dos exames direto do equipamento (nome, código, idade e data dos pacientes cortados), foto do atendimento trocada (recorte com menos da paciente, que não dá para substituir), painel do densitômetro trocado pelo mamógrafo na galeria, Instagram @cavalcanteradiologia no contato e no rodapé.
- Fora (Res. CFM 2.336/2023), até a clínica decidir: "único na cidade", "melhor equipamento da região", "moderníssimo", "maior acurácia". Preços dos cards do catálogo também não entraram.

## Movimento

Tudo em `src/lib/motion.ts` (GSAP + ScrollTrigger + SplitText, rolagem suave com Lenis). A marcação declara o movimento com atributos (`data-reveal`, `data-stagger`, `data-draw`, `data-scan`, `data-parallax`, `data-expand`, `data-step`, `data-magnetic`); a lista completa está no topo do arquivo.

- **Assinatura: varredura.** As fotos abrem de cima para baixo atrás de uma linha de luz, como o braço do densitômetro passando sobre a mesa, e assentam de um zoom leve. Depois deslizam dentro da moldura na rolagem (parallax), em velocidades diferentes.
- **Entrada do topo:** título linha a linha por baixo de uma máscara, foto com a varredura, texto, botões e a ficha em cascata.
- **Títulos de seção** entram linha a linha; listas e tabelas em cascata com os fios se desenhando da esquerda para a direita.
- **Densitometria (momento principal):** o bloco azul abre até as bordas da tela e a cena fica presa à rolagem: a sala aparece como radiografia (a própria foto em negativo, tingida de azul) e a linha do scanner desce revelando a foto, com a porcentagem da varredura ao lado.
- **A clínica:** no desktop, a seção fica presa e as fotos passam na horizontal com a rolagem, com barra de progresso; no celular, a galeria é arrastada com o dedo.
- **Fechamento:** o telefone em tamanho de cartaz no rodapé, entrando caractere a caractere; toque para ligar.
- **Como agendar:** linha do tempo; cada número acende ao chegar no meio da tela e a linha até o próximo se preenche com a rolagem.
- **Cabeçalho** some ao descer e volta ao subir; o link da seção atual fica marcado; barra fina de progresso no topo.
- **Microinterações:** texto dos botões rola no hover, botões principais acompanham o cursor de leve (só mouse), fundo que corre nas linhas da tabela de exames, mais/menos que gira nas dúvidas, menu do celular em cortina.
- **Reduzir movimento:** `RESPECT_REDUCED_MOTION = false` no script do `index.html` (mesma escolha da Crescer e da Dra. Bianca). Com `true`, quem pede menos movimento no sistema vê o site parado.
- **Segurança:** os estados iniciais ficam no CSS sob `html.motion`. Sem JavaScript, ou se o módulo não rodar em 4 s, a classe sai e tudo aparece. Os títulos voltam ao texto original depois de animados (quebra de linha correta ao girar a tela).

## Medição

- GTM **desligado**: `VITE_GTM_ID` vazio no `.env`. O snippet e o Consent Mode v2 (tudo negado até aceitar) já estão no `index.html`; com um ID preenchido o GTM carrega só fora de localhost/github.io (ou com `?track=1` / `?gtm_debug=x`).
- `trackLead(canal, lugar)` em `src/data/site.ts`: todo clique em WhatsApp, telefone, mapa ou e-mail gera `lead_click` com `lead_channel` (`whatsapp` | `phone` | `maps` | `email` | `instagram`), `lead_location` (`hero`, `nav`, `exames`, `densitometria`, `convenio`, `empresas`, `como_agendar`, `duvidas`, `contato`, `contato_lista`, `rodape`, `barra_mobile`, `botao_flutuante`, `menu_mobile`) e `lead_id`. **WhatsApp e telefone** geram `generate_lead` (a conversão); mapa e e-mail ficam como microconversões.
- **Nada de saúde na medição:** nenhum nome de exame em evento, a mensagem do WhatsApp é a mesma em todos os botões de agendar (só o botão de empresas e o de dúvidas mudam o texto, sem citar exame), trocar de aba na densitometria ou abrir uma dúvida não manda evento. Há também `section_view` (id da seção) e `consent_update`.
- A origem do anúncio (`utm_source`/`utm_campaign` ou `gclid`) fica só na sessão e vai no fim da mensagem do WhatsApp, para a recepção saber de onde veio o contato.
- Ao ligar o GTM: criar contêiner/GA4 próprios da Cavalcante, conversão do Ads só em `generate_lead`, e lembrar que o Meta bloqueia eventos de conversão de sites de saúde (como aconteceu na Crescer): no Meta, otimizar por mensagens no WhatsApp.

## SEO

- Título, descrição e Open Graph em português; `og-image.jpg` (1200×630) com o logo, a chamada e a foto do topo.
- JSON-LD `MedicalClinic` + `DiagnosticLab` (endereço, telefone, horário com os dois turnos, exames em `availableService`) + `FAQPage` + `WebSite`.
- `VITE_SITE_URL` (`.env` e `build:gh`) define canonical, `og:url`, `og:image` e o JSON-LD.

## Go-live (quando houver domínio)

1. `.env`: `VITE_SITE_URL=https://<dominio>/` (com barra no final).
2. `index.html`: trocar `<meta name="robots" content="noindex" />` por `<meta name="robots" content="index, follow, max-image-preview:large" />`.
3. `public/robots.txt`: trocar `Disallow: /` por `Allow: /` e acrescentar `Sitemap: https://<dominio>/sitemap.xml`; criar `public/sitemap.xml` com a URL do domínio.
4. Se for hospedagem com Apache, o `public/.htaccess` já força HTTPS, tira o `www`, comprime e define cache.
5. Ligar a medição (seção acima), se for o caso.
6. Preencher `technicalDirector` em `src/data/site.ts` (ver "A confirmar").

## De onde veio o conteúdo

Material enviado pelo gestor de tráfego (Felipe Fernandes, Alvo Marketing) por WhatsApp em 03/12/2026, mais o site atual da clínica.

- **Flyer de Serviços de Radiologia em Cotia.png:** lista de exames, "Adulto e Infantil · Cotia e Região", horário, "É necessário agendar com antecedência", endereço com CEP, telefone.
- **Divulgação convenio Cotia saude caixa.png:** convênio Saúde Caixa para raio-X, mamografia e densitometria óssea e corporal; "Fixo e WhatsApp"; "Cuidar da sua saúde é a nossa prioridade!".
- **Folder densitometria corporal.pdf (3 páginas, set/2025):** todos os textos de densitometria corporal e óssea, e-mail, outros exames (escanometria, raio-X panorâmico), o logo e três fotos em alta.
- **4 fotos:** sala de densitometria, equipamento de densitometria, sala de raio-X e a profissional com a radiografia.
- **2 vídeos (anúncios):** de um deles saiu a frase "Na Cavalcante seu exame é feito com conforto e segurança" e, do outro, o quadro com a placa da fachada. Os vídeos em si não entraram: têm legenda e chamada de anúncio queimadas na imagem.
- **Áudio do Felipe (10 s):** "Não tem grupo dessa vez, só fazer por aí mesmo, eu te mandei as imagens. Quando estiver pronto, você me encaminha aqui."
- **cavalcanteradiologia.com.br:** escanometria ("diferença de tamanho dos membros inferiores"), densitometria "10 minutos, sem preparo especial", número do WhatsApp.

## Regras seguidas

- **CFM (Res. 2.336/2023):** sem preço, sem antes/depois, sem "melhor/único", sem promessa de resultado. Por isso ficaram de fora "uma das melhores clínicas da cidade" (vídeo), "única clínica radiológica da região" (site atual) e "garantir um diagnóstico seguro" (folder). Dúvidas só com respostas tiradas do material.
- **Privacidade (LGPD):** a radiografia da foto do topo mostrava nome, data de nascimento e registro de um paciente; as duas etiquetas foram apagadas da imagem (ficou só "Cavalcante Radiologia" e a data do exame). A foto do folder com o rosto de uma paciente ficou de fora; nas fotos usadas, pacientes aparecem de costas ou sem o rosto.
- **Imagens de terceiros:** a foto de academia do folder (banco de imagens do Canva) e a figura "composição corporal 2019–2020" (origem incerta, e é um antes/depois) ficaram de fora. Do convênio vai só o nome, em texto: o logo é marca de terceiro.

## A confirmar com a clínica

- [ ] **Responsável técnico:** nome, CRM-SP e RQE do diretor técnico médico. É exigência do CFM para o site de uma clínica; hoje o rodapé não mostra (campo `technicalDirector` vazio).
- [ ] **Instagram:** o site atual aponta para `cavalcante_radiologia`; o vídeo enviado mostra `@cavalcanteradiologia`. Enquanto `instagramHandle` estiver vazio, o site não mostra Instagram.
- [ ] **Bairro:** "Jd. Monte Serrat - Centro" (flyer de serviços, usado no site), "Jardim Monte Serrat" (flyer do convênio) ou "Vila Monte Serrat" (folder e site atual).
- [ ] **Densitometria "10 minutos, sem preparo especial":** veio do site atual. Está na aba Corporal e nas dúvidas.
- [ ] **Mamografia:** o material só traz o nome do exame. Vale a clínica mandar um texto (indicação, preparo) para a seção de exames.
- [ ] **Convênios:** só Saúde Caixa? O site diz "para outras formas de atendimento e valores, fale com a nossa equipe".
- [ ] **Autorização de imagem** das profissionais que aparecem nas fotos (uma de rosto, de jaleco; uma de costas) e da paciente de costas.
- [ ] **E-mail:** o site mostra `cavalcanteradiologia@gmail.com` (do folder). Confirmar se é para aparecer.
- [ ] **Logo:** se existir o arquivo original (vetor), trocar o vetorizado.
- [ ] **Domínio:** o site atual está em `cavalcanteradiologia.com.br`, feito por outro fornecedor. Definir se este site entra no mesmo domínio e quem tem acesso ao DNS e à hospedagem.
- [ ] Contêiner do GTM / GA4 / Ads, se houver campanha.
- [ ] Razão social e CNPJ para a política de privacidade, e revisão jurídica do texto.
