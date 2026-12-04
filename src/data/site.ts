/*
 * Conteúdo do site. Fontes (material enviado pelo gestor de tráfego em 03/12/2026 e site atual da clínica):
 *  - "Flyer de Serviços de Radiologia em Cotia.png": exames, horário, endereço com CEP, telefone.
 *  - "Divulgação convenio Cotia saude caixa.png": convênio Saúde Caixa e os exames cobertos; "Fixo e WhatsApp".
 *  - "Folder densitometria corporal.pdf": textos de densitometria corporal e óssea, e-mail, outros exames.
 *  - cavalcanteradiologia.com.br (site atual): escanometria, "10 minutos, sem preparo especial", WhatsApp.
 * O que ainda precisa de confirmação está no README ("A confirmar com a clínica").
 */

import { originTag } from "../lib/attribution";

export const CLINIC = {
  name: "Cavalcante Radiologia",
  city: "Cotia/SP",
  /* Mesmo número para ligação e WhatsApp ("Fixo e WhatsApp", flyer do convênio). */
  phoneDisplay: "(11) 4614-5732",
  phoneTel: "tel:+551146145732",
  whatsappNumber: "551146145732",
  email: "cavalcanteradiologia@gmail.com",
  /*
   * A confirmar: o site atual aponta para "cavalcante_radiologia" e o vídeo enviado mostra "@cavalcanteradiologia".
   * Enquanto estiver vazio, nenhum link de Instagram aparece no site.
   */
  instagramHandle: "cavalcanteradiologia",
  /* Exigência do CFM (Res. 2.336/2023) para clínicas: nome, CRM e RQE do diretor técnico. Vazio = não aparece. */
  technicalDirector: "",
  insurance: "Saúde Caixa",
  address: {
    street: "Rua Benedito Lemos Leite, 84",
    district: "Jd. Monte Serrat, Centro",
    city: "Cotia/SP",
    cep: "06717-160",
    oneLine: "Rua Benedito Lemos Leite, 84, Jd. Monte Serrat, Centro, Cotia/SP, 06717-160",
  },
  hours: [
    { days: "Segunda a sexta", time: "08h às 12h e 14h às 16h" },
    { days: "Sábado", time: "08h às 11h" },
  ],
  openingHours: [
    { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "12:00" },
    { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "14:00", closes: "16:00" },
    { dayOfWeek: ["Saturday"], opens: "08:00", closes: "11:00" },
  ],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Benedito+Lemos+Leite%2C+84+-+Cotia+-+SP%2C+06717-160",
  mapsEmbed: "https://www.google.com/maps?q=Rua+Benedito+Lemos+Leite,+84+-+Cotia+-+SP,+06717-160&hl=pt-BR&z=16&output=embed",
};

/* Horário por dia da semana (0 = domingo), para destacar "hoje" no site. */
export const WEEK: { label: string; slots: string[] }[] = [
  { label: "domingo", slots: [] },
  { label: "segunda", slots: ["08h às 12h", "14h às 16h"] },
  { label: "terça", slots: ["08h às 12h", "14h às 16h"] },
  { label: "quarta", slots: ["08h às 12h", "14h às 16h"] },
  { label: "quinta", slots: ["08h às 12h", "14h às 16h"] },
  { label: "sexta", slots: ["08h às 12h", "14h às 16h"] },
  { label: "sábado", slots: ["08h às 11h"] },
];

/* Faixas de atendimento em minutos desde a meia-noite, por dia da semana (0 = domingo). */
const WEEKDAY: [number, number][] = [
  [480, 720],
  [840, 960],
];
export const SCHEDULE: [number, number][][] = [[], WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, [[480, 660]]];

function hourLabel(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}h${m ? String(m).padStart(2, "0") : ""}`;
}

/*
 * Situação do atendimento agora. O texto fala em "horário de atendimento" (e não "aberto"),
 * porque o site não sabe de feriados.
 */
export function clinicStatus(now: { day: number; minutes: number }): { open: boolean; text: string } {
  const today = SCHEDULE[now.day];
  const current = today.find(([a, b]) => now.minutes >= a && now.minutes < b);
  if (current) return { open: true, text: `Em horário de atendimento, até ${hourLabel(current[1])}` };
  const later = today.find(([a]) => a > now.minutes);
  if (later) return { open: false, text: `Fora do horário agora. Volta às ${hourLabel(later[0])}` };
  for (let i = 1; i <= 7; i++) {
    const day = (now.day + i) % 7;
    if (!SCHEDULE[day].length) continue;
    const when = i === 1 ? "amanhã" : WEEK[day].label;
    return { open: false, text: `Fora do horário agora. Volta ${when}, às ${hourLabel(SCHEDULE[day][0][0])}` };
  }
  return { open: false, text: "Fora do horário de atendimento" };
}

/* Em texto corrido, o telefone não quebra no meio ("(11) 4614-" / "5732"). O JSON-LD usa o texto original. */
const PHONE_NOWRAP = "(11)\u00A04614\u2060-\u20605732";
export function noBreakPhone(text: string): string {
  return text.split(CLINIC.phoneDisplay).join(PHONE_NOWRAP);
}

export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  return `${base.endsWith("/") ? base : `${base}/`}${path.replace(/^\//, "")}`;
}

/* ───────────────────────── Fotos (todas da clínica; ver README, "De onde veio o conteúdo") ───────────────────────── */

const PHOTOS = {
  "tecnica-radiografia": { widths: [640, 1200, 1600], ratio: 1.25 },
  "sala-densitometria": { widths: [640, 1200], ratio: 1.25 },
  densitometro: { widths: [640, 1200], ratio: 1.25 },
  /* Fotos enviadas pela clínica em 04/12/2026 */
  "sala-rx": { widths: [640, 1034], ratio: 1.5474 },
  "sala-mamografia": { widths: [640, 1200], ratio: 1.3333 },
  mamografo: { widths: [640, 1200], ratio: 1.3333 },
  atendimento: { widths: [640, 949], ratio: 1.2508 },
} as const;

export type Photo = keyof typeof PHOTOS;

export function photo(name: Photo) {
  const { widths, ratio } = PHOTOS[name];
  // Arquivo padrão: o de 1200 px, ou o maior que existir (algumas fotos da clínica vieram com menos).
  const base = (widths as readonly number[]).includes(1200) ? 1200 : widths[widths.length - 1];
  return {
    src: assetUrl(`images/${name}-${base}.webp`),
    srcSet: widths.map((w) => `${assetUrl(`images/${name}-${w}.webp`)} ${w}w`).join(", "),
    width: base,
    height: Math.round(base * ratio),
  };
}

/* ───────────────────────── WhatsApp ───────────────────────── */

/* Uma mensagem só para os botões de agendar: o texto do WhatsApp nunca leva o nome de um exame (dado de saúde). */
export const DEFAULT_WA_MESSAGE = "Olá! Vim pelo site da Cavalcante Radiologia e gostaria de agendar um exame.";
export const QUESTION_WA_MESSAGE = "Olá! Vim pelo site da Cavalcante Radiologia e tenho uma dúvida.";
export const BUSINESS_WA_MESSAGE = "Olá! Vim pelo site da Cavalcante Radiologia e gostaria de falar sobre exames ocupacionais para a minha empresa.";

export function buildWhatsAppUrl(message: string = DEFAULT_WA_MESSAGE): string {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(withOrigin(message))}`;
}

/* Leva a origem do anúncio (utm_source / utm_campaign ou gclid) para a conversa, para quem atende saber de onde veio o contato. */
function withOrigin(message: string): string {
  const tag = originTag();
  return tag ? `${message}\n\n${tag}` : message;
}

/* ───────────────────────── Medição (ver README, "Medição") ───────────────────────── */

export type LeadChannel = "whatsapp" | "phone" | "maps" | "email" | "instagram";

export function pushEvent(event: string, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

const lastLead: Partial<Record<LeadChannel, number>> = {};

function newLeadId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Clique em WhatsApp, telefone, mapa ou e-mail.
 * - Sempre sai `lead_click` com o canal e o lugar do site onde a pessoa clicou. Nada além disso:
 *   nenhum dado de saúde, nenhum nome de exame, nenhum dado do visitante.
 * - `generate_lead` (a conversão) só sai no WhatsApp e no telefone, que são os canais de agendamento.
 *   Mapa e e-mail ficam como microconversões, para não inflar as conversões dos anúncios.
 * - `lead_id` é único por clique (vai como "ID da transação" no Google Ads, que descarta repetidos).
 * - Toque duplo (mesmo canal em menos de 2 s) conta uma vez só.
 */
export function trackLead(channel: LeadChannel, location: string) {
  const now = Date.now();
  if (now - (lastLead[channel] ?? 0) < 2000) return;
  lastLead[channel] = now;
  const lead_id = newLeadId();
  pushEvent("lead_click", { lead_channel: channel, lead_location: location, lead_id });
  if (channel === "whatsapp" || channel === "phone") pushEvent("generate_lead", { method: channel, link_location: location, lead_id });
}

/* ───────────────────────── Navegação ───────────────────────── */

export const NAV_LINKS = [
  { href: "#exames", label: "Exames" },
  { href: "#densitometria", label: "Densitometria" },
  { href: "#mamografia", label: "Mamografia" },
  { href: "#panoramicos", label: "Panorâmicos" },
  { href: "#convenio", label: "Convênio" },
  { href: "#clinica", label: "A clínica" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

/* ───────────────────────── Exames (nomes e textos do flyer, do folder e do site atual) ───────────────────────── */

export type Exam = {
  id: string;
  name: string;
  short: string;
  text: string[];
  points?: string[];
  /* Coberto pelo convênio Saúde Caixa (flyer "Divulgação convênio") */
  insured?: boolean;
  more?: { href: string; label: string };
  /* Cor do nome (pedido da clínica: raio-X azul, densitometria vermelho, mamografia rosa). */
  tone?: "navy" | "red" | "pink";
};

export const EXAMS: Exam[] = [
  {
    id: "raio-x",
    name: "Raio-X digital",
    short: "com laudo médico",
    tone: "navy",
    text: ["Raio-X digital com laudo médico, para todas as especialidades médicas. Atendimento adulto e infantil."],
    insured: true,
  },
  {
    id: "densitometria-ossea",
    name: "Densitometria óssea",
    tone: "red",
    short: "saúde dos ossos",
    text: ["Exame para avaliar a saúde dos seus ossos e ajudar no diagnóstico precoce de condições como a osteoporose."],
    insured: true,
    more: { href: "#densitometria", label: "Quando é indicada" },
  },
  {
    id: "densitometria-corporal",
    name: "Densitometria corporal",
    tone: "red",
    short: "composição corporal",
    text: ["Exame de alta precisão que avalia a sua composição corporal em detalhes: gordura, massa magra e muscular e densidade óssea."],
    insured: true,
    more: { href: "#densitometria", label: "Como funciona e para quem é" },
  },
  {
    id: "mamografia",
    name: "Mamografia digital",
    short: "novo na clínica",
    tone: "pink",
    text: ["Serviço novo na Cavalcante, com equipamento digital. Na hora de agendar, a equipe passa as orientações para o dia do exame."],
    insured: true,
    more: { href: "#mamografia", label: "Como é o exame" },
  },
  {
    id: "ocupacional",
    name: "Raio-X para saúde ocupacional",
    short: "inclusive laudo OIT",
    text: ["Raio-X para exames de saúde ocupacional, inclusive com laudo OIT."],
    more: { href: "#convenio", label: "Atendimento para empresas" },
  },
  {
    id: "escanometria",
    name: "Escanometria, RX panorâmico para coluna (escoliose) e panorâmico de membros inferiores",
    short: "coluna e membros inferiores",
    text: ["Exames que mostram a coluna ou as pernas inteiras em uma única imagem."],
    more: { href: "#panoramicos", label: "Para que serve cada um" },
  },
];

/* ───────────────────────── Mamografia (mensagem da clínica, 03/12/2026) ─────────────────────────
 * Textos enviados pela clínica em 04/12/2026. Fora, à luz da Res. CFM 2.336/2023: "único na cidade" e
 * "melhor equipamento da região" (exclusividade e superlativo), "moderníssimo" e "maior acurácia". Ver README.
 */
export const MAMMOGRAPHY = {
  lead: "A mamografia é um serviço novo na Cavalcante, feito em equipamento digital, com hora marcada, aqui no Centro de Cotia.",
  points: [
    { title: "Imagem digital", text: "Equipamento com imagens em alta definição. Exame padrão ouro para prevenção e diagnóstico do câncer de mama." },
    { title: "Atendimento acolhedor", text: "A equipe explica cada etapa antes de começar o exame, com todo cuidado para torná-lo o mais tranquilo possível." },
    { title: "Rápido e com hora marcada", text: "Você chega no horário combinado e recebe as orientações para o dia do exame já no agendamento." },
    { title: `Convênio ${CLINIC.insurance}`, text: "A mamografia digital está entre os exames cobertos pelo convênio." },
  ],
  when: "Na prevenção e no diagnóstico do câncer de mama.",
  forWhom: [
    "Mulheres e homens com caso de câncer na família ou com alguma alteração perceptível nas mamas, em qualquer idade (sob indicação médica).",
    "Mulheres acima dos 45 anos, de forma preventiva, mesmo sem sintomas.",
  ],
};

/* ───────────────────────── Panorâmicos e escanometria ───────────────────────── */
/* Imagens enviadas pela clínica em 04/12/2026, direto do equipamento; nome, código, idade e data dos pacientes removidos. */
export const PANORAMICS = [
  {
    name: "Escanometria (escanograma)",
    text: "Mede a diferença de comprimento entre as pernas (membros inferiores), com uma régua milimetrada na própria imagem.",
    images: [{ file: "exame-escanometria.webp", width: 690, height: 1480, alt: "Exemplo de escanometria: radiografia dos membros inferiores, do quadril aos pés, com régua milimetrada ao centro" }],
  },
  {
    name: "RX panorâmico de coluna (escoliose)",
    text: "Mostra a coluna vertebral inteira para avaliar a estrutura óssea. É um exame importante no diagnóstico da escoliose e de outras alterações da coluna.",
    images: [
      { file: "exame-panoramico-coluna.webp", width: 576, height: 1488, alt: "Exemplo de raio-X panorâmico da coluna vertebral inteira, de frente" },
      { file: "exame-panoramico-coluna-perfil.webp", width: 668, height: 1480, alt: "Exemplo de raio-X panorâmico da coluna vertebral inteira, de perfil" },
    ],
  },
  {
    name: "Panorâmico de membros inferiores",
    text: "Mostra as pernas inteiras, do quadril aos pés, em uma única imagem, para avaliar o alinhamento.",
    images: [{ file: "exame-panoramico-mmii.webp", width: 576, height: 1600, alt: "Exemplo de raio-X panorâmico dos membros inferiores, do quadril aos pés" }],
  },
];

/* ───────────────────────── Densitometria (folder "Densitometria Corporal", set/2025) ───────────────────────── */

export const DENSITOMETRY = {
  corporal: {
    label: "Corporal",
    title: "Você sabe do que seu corpo é feito?",
    lead: "A densitometria corporal é um exame de alta precisão que avalia a sua composição corporal em detalhes. Seja para emagrecimento, ganho de massa ou performance esportiva, conhecer esses dados faz toda a diferença.",
    measuresTitle: "O que o exame mede",
    measures: ["Porcentagem de gordura corporal", "Massa magra e muscular", "Densidade óssea"],
    listTitle: "Benefícios do exame",
    list: [
      "Avaliação detalhada de massa óssea, gordura e músculo",
      "Acompanhamento da evolução física com precisão",
      "Auxílio para personalizar treinos e dietas",
      "Tecnologia segura, rápida e não invasiva",
    ],
    audienceTitle: "Indicada para",
    audience: [
      "Atletas e esportistas que querem melhorar a performance",
      "Quem deseja emagrecer com saúde",
      "Quem busca ganho de massa muscular",
      "Profissionais da saúde que precisam de dados precisos para seus pacientes",
    ],
    /* Site atual da clínica: "10 minutos, sem preparo especial" (a confirmar, ver README). */
    note: "O exame leva cerca de 10 minutos e não exige preparo especial.",
  },
  ossea: {
    label: "Óssea",
    title: "Um retrato da saúde dos seus ossos",
    lead: "A densitometria óssea é um exame fundamental para avaliar a saúde dos seus ossos e diagnosticar precocemente condições como a osteoporose.",
    listTitle: "Indicações",
    list: [
      "Avaliação da densidade mineral óssea",
      "Diagnóstico e monitoramento da osteoporose",
      "Prevenção de fraturas em idosos e atletas",
      "Acompanhamento da resposta ao tratamento de doenças ósseas",
    ],
    note: "Na hora de agendar, a equipe passa as orientações para o dia do exame.",
  },
};

/* "Aplicações práticas" (folder): quem usa o resultado da densitometria corporal */
export const APPLICATIONS = [
  { who: "Nutricionistas e médicos", what: "Ajuste de planos alimentares e de suplementação com base em dados precisos." },
  { who: "Personal trainers e fisioterapeutas", what: "Desenvolvimento de treinos personalizados e reabilitação eficiente." },
  { who: "Atletas e praticantes de exercícios", what: "Monitoramento da composição corporal e melhora do desempenho." },
];

/* ───────────────────────── Convênio (flyer "Divulgação convênio Saúde Caixa") ───────────────────────── */

export const INSURED_EXAMS = ["Raio-X", "Mamografia", "Densitometria óssea e corporal"];

/* ───────────────────────── Como agendar (é uma sequência de verdade) ───────────────────────── */

export const STEPS = [
  { title: "Chame no WhatsApp ou ligue", text: `O número é o mesmo: ${CLINIC.phoneDisplay}. Diga qual exame você precisa fazer.` },
  { title: "Combine o dia e o horário", text: "Os exames são feitos com hora marcada, por isso é necessário agendar com antecedência." },
  { title: "Venha até a clínica", text: `Estamos na ${CLINIC.address.street}, no Centro de Cotia.` },
];

/* ───────────────────────── Dúvidas (só o que sai do material da clínica; sem preço, sem promessa) ───────────────────────── */

export const FAQ = [
  {
    q: "Preciso agendar para fazer o exame?",
    a: `Sim. Os exames são feitos com hora marcada e é necessário agendar com antecedência. O agendamento é pelo WhatsApp ou por telefone, no mesmo número: ${CLINIC.phoneDisplay}.`,
  },
  {
    q: "Quais exames a Cavalcante Radiologia faz?",
    a: "Raio-X digital com laudo médico para todas as especialidades, raio-X para saúde ocupacional (inclusive com laudo OIT), densitometria óssea e corporal, mamografia digital, escanometria e raio-X panorâmico de coluna e de membros inferiores.",
  },
  {
    q: "Vocês atendem convênio?",
    a: "Atendemos o convênio Saúde Caixa para raio-X, mamografia e densitometria óssea e corporal. Para outras formas de atendimento e valores, fale com a nossa equipe pelo WhatsApp.",
  },
  {
    q: "A clínica atende crianças?",
    a: "Sim. O atendimento é adulto e infantil.",
  },
  {
    q: "Qual a diferença entre a densitometria óssea e a corporal?",
    a: "A densitometria óssea avalia a saúde dos ossos e ajuda no diagnóstico precoce de condições como a osteoporose. A densitometria corporal avalia a composição do corpo inteiro: porcentagem de gordura, massa magra e muscular e densidade óssea.",
  },
  {
    q: "A densitometria corporal precisa de preparo?",
    a: "O exame leva cerca de 10 minutos e não exige preparo especial. Na hora de agendar, a equipe confirma as orientações para o seu caso.",
  },
  {
    q: "Vocês fazem raio-X para exames ocupacionais de empresas?",
    a: "Sim. Fazemos raio-X para saúde ocupacional, inclusive com laudo OIT. Empresas podem combinar o atendimento dos colaboradores direto com a nossa equipe, pelo WhatsApp ou por telefone.",
  },
  {
    q: "Onde fica a clínica e qual é o horário?",
    a: `Ficamos na ${CLINIC.address.oneLine}. O atendimento é de segunda a sexta, das 08h às 12h e das 14h às 16h, e aos sábados, das 08h às 11h.`,
  },
];
