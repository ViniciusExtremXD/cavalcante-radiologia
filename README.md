# Cavalcante Radiologia · site institucional

Site de uma página da **Cavalcante Radiologia, clínica de radiologia em Cotia/SP**: raio-X digital com laudo médico, raio-X para saúde ocupacional, densitometria óssea e corporal, mamografia digital e escanometria.
Mesma base da Crescer Pediatria Integrada e da Dra. Bianca Albuquerque: **Vite 5 + React 18 + TypeScript + Tailwind 3 + framer-motion + Lenis + Phosphor**, com o HTML pré-renderizado no build (SEO).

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
src/sections/*             Hero, Exams, Densitometry (abas corporal/óssea), Coverage (convênio e empresas), Clinic, Steps, Faq, Contact, Footer
src/components/brand.tsx   logo oficial (arquivo SVG) e o trifólio geométrico dos usos decorativos
src/components/motion.tsx  SplitWords, ScrollLitText, Reveal, ParallaxImage (com srcSet), ClipReveal, VelocityMarquee, Magnetic, Kicker, CurveTop
src/components/chrome.tsx  abertura (logo entrando em foco), menu, barra de progresso, barra de contato do celular (WhatsApp + ligar), aviso de cookies (Consent Mode v2)
src/components/cta.tsx     links de WhatsApp, telefone, mapa, e-mail e Instagram, todos com medição
src/lib/today.ts           dia da semana no horário de Brasília, para destacar o horário de "hoje"
src/lib/motion-pref.ts     chave do "reduzir movimento" (hoje false: movimento completo para todos, como na Crescer e na Dra. Bianca)
public/images/             fotos da clínica em WebP (640, 1200 e 1600 px, com srcset)
public/logo-cavalcante*.svg, simbolo.svg   logo vetorizado (versão para fundo claro e para fundo escuro) e só o trifólio
```

## Identidade

- **Cores, tiradas dos flyers e do folder da clínica:** azul do logo `#172161` · vermelho do trifólio `#DC1832` · rosa da mamografia e do convênio `#FDD1E7` · fundo branco frio `#F5F7FB` (luz de negatoscópio, não creme). Derivados: `#111A4E` (bloco da densitometria) e `#0C133B` (rodapé).
- **Ritmo dos blocos:** branco frio (topo) → branco (exames) → azul-escuro (densitometria, a "sala escura") → branco frio (convênio e empresas) → branco (a clínica) → azul-acinzentado claro (como agendar) → branco frio (dúvidas) → azul do logo (endereço e horários) → azul mais fundo (rodapé). Transições em curva (`CurveTop`), menos entre o topo e os exames, que emendam pela faixa.
- **Contraste (WCAG):** fundo claro: texto `#151A30` 16:1, texto secundário `#48506E` 7,5:1, azul do logo 14:1, vermelho só em título e ícone (4,6:1). Blocos azuis: branco 15:1 ou mais, `#B9C4E6` 9:1 ou mais. Rosa `#FDD1E7`: texto azul 11:1.
- **Fontes:** Bodoni Moda (didone, como o "Cavalcante" do logo) nos títulos, com tamanho óptico fixo e baixo para as hastes finas não sumirem; Open Sauce One (a fonte do folder impresso da clínica) no texto, 17 px no celular e 18 px no desktop. Telefone, horário e endereço ficam sempre na sem serifa: o "1" da Bodoni parece um "I".
- **Logo:** vetorizado a partir do arquivo embutido no folder (`Folder densitometria corporal.pdf`, 834×225 px com transparência). Nunca redesenhado: cabeçalho, abertura, menu, rodapé, 404 e política usam o arquivo. O trifólio geométrico (`Trefoil`) é só para separador da faixa, marca-d'água e favicon.
- **Fotos como filmes de raio-X:** cantos arredondados e o chanfro de orientação na borda (classes `.film` e `.film-left`). No topo, a foto fica sobre um painel branco aceso e "revela" de preto e branco para cor.

## Movimento

`RESPECT_REDUCED_MOTION = false` em `src/lib/motion-pref.ts`: todo mundo vê o movimento completo (abertura com o logo, títulos palavra por palavra, fotos abrindo de baixo para cima, parallax leve, faixa que acelera com a rolagem, rolagem suave). Com `true`, quem tem "reduzir movimento" no sistema vê só fades e recortes.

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
