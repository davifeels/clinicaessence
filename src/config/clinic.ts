export interface Specialty {
  id: string;
  title: string;
  shortDesc: string;
  details: string;
  highlights: string[];
  image: string;
  alt: string;
}

export interface Differential {
  id: string;
  title: string;
  description: string;
  iconName: "user-check" | "sparkles" | "shield-check" | "heart-handshake";
}

/**
 * Configurações centralizadas da Clínica ESSENCE.
 * Substitua os campos marcados como "provisório / configurável" pelos dados oficiais quando confirmados.
 */
export const CLINIC_CONFIG = {
  brandName: "ESSENCE",
  fullName: "ESSENCE — Clínica Odontológica e Estética",
  tagline: "Odontologia e Estética em Planaltina-DF",
  location: {
    neighborhood: "Jardim Roriz",
    city: "Planaltina",
    state: "DF",
    fullAddress:
      "Setor Residencial Norte A, Quadra 4, Conjunto 4K, Lote 2, Loja 01/02 — Jardim Roriz, Planaltina-DF",
    // URL configurável para Google Maps / rota oficial
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Setor+Residencial+Norte+A+Quadra+4+Conjunto+4K+Jardim+Roriz+Planaltina+DF",
    // Embed configurável do Google Maps (Jardim Roriz, Planaltina-DF)
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Jardim+Roriz,+Quadra+4,+Planaltina+-+DF&output=embed",
  },
  contact: {
    // WhatsApp oficial obtido do Linktree (@clinica_essenceroriz)
    whatsappNumber: "5561982190229",
    whatsappDisplay: "(61) 98219-0229",
    instagramHandle: "@clinica_essenceroriz",
    instagramUrl: "https://www.instagram.com/clinica_essenceroriz/",
    linktreeUrl: "https://linktr.ee/clinica_essenceroriz",
    hoursNote: "Horários de atendimento: a confirmar com a clínica",
  },
  conceptCredit: "Conceito digital desenvolvido pela SYNKORA.",
} as const;

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetUrl(path: string): string {
  return `${BASE_PATH}${path}`;
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = CLINIC_CONFIG.contact.whatsappNumber.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

export const SPECIALTIES: Specialty[] = [
  {
    id: "implantes",
    title: "Implantes Dentários",
    shortDesc:
      "Reabilitação oral com planejamento preciso para devolver segurança ao mastigar e sorrir.",
    details:
      "Os implantes dentários oferecem uma base estável e duradoura para substituir dentes ausentes, preservando a estética e a função mastigatória com conforto.",
    highlights: [
      "Planejamento individualizado",
      "Foco em naturalidade e estabilidade",
      "Acompanhamento em cada fase",
    ],
    image: "/images/spec-implantes.jpg",
    alt: "Modelo de implante dentário em ambiente clínico moderno",
  },
  {
    id: "lentes-facetas",
    title: "Lentes e Facetas",
    shortDesc:
      "Harmonia, proporção e luminosidade planejadas sob medida para o seu sorriso.",
    details:
      "As lentes e facetas dentárias corrigem formato, cor e pequenos desalinhamentos com acabamento delicado e resultado natural.",
    highlights: [
      "Design alinhado aos traços do rosto",
      "Acabamento estético refinado",
      "Avaliação prévia detalhada",
    ],
    image: "/images/spec-lentes.jpg",
    alt: "Sorriso natural e harmônico com lentes dentais",
  },
  {
    id: "ortodontia",
    title: "Ortodontia e Alinhadores",
    shortDesc:
      "Alinhamento dental discreto e confortável com acompanhamento contínuo.",
    details:
      "Opções modernas de ortodontia, incluindo alinhadores transparentes, pensadas para unir eficiência clínica, discrição e praticidade na rotina.",
    highlights: [
      "Alternativas discretas e confortáveis",
      "Planejamento digital de evolução",
      "Acompanhamento periódico próximo",
    ],
    image: "/images/spec-alinhadores.jpg",
    alt: "Alinhador ortodôntico transparente em superfície minimalista",
  },
  {
    id: "clareamento",
    title: "Clareamento Dental",
    shortDesc:
      "Mais brilho e uniformidade para o sorriso com protocolos seguros e supervisionados.",
    details:
      "Protocolos clínicos pensados para realçar a tonalidade natural dos dentes com conforto e controle profissional da sensibilidade.",
    highlights: [
      "Protocolo seguro e supervisionado",
      "Realce natural da luminosidade",
      "Orientações personalizadas pós-sessão",
    ],
    image: "/images/spec-clareamento.jpg",
    alt: "Consultório preparado para clareamento dental moderno",
  },
  {
    id: "harmonizacao",
    title: "Harmonização Facial",
    shortDesc:
      "Equilíbrio, contorno e valorização da sua beleza natural sem exageros.",
    details:
      "Procedimentos estéticos faciais planejados para realçar proporções e suavizar marcas do tempo, respeitando a identidade de cada paciente.",
    highlights: [
      "Visão estética natural e equilibrada",
      "Avaliação facial completa",
      "Integração com a estética do sorriso",
    ],
    image: "/images/spec-harmonizacao.jpg",
    alt: "Perfil facial harmônico em iluminação suave de estúdio",
  },
  {
    id: "botox",
    title: "Botox e Estética Facial",
    shortDesc:
      "Prevenção e suavização de linhas de expressão com precisão e leveza.",
    details:
      "Aplicações estéticas e funcionais conduzidas com critério técnico para proporcionar aparência descansada, natural e harmônica.",
    highlights: [
      "Preservação da expressividade natural",
      "Protocolos preventivos e corretivos",
      "Ambiente seguro e acolhedor",
    ],
    image: "/images/spec-botox.jpg",
    alt: "Instrumentos minimalistas de estética facial em mármore branco",
  },
];

export const DIFFERENTIALS: Differential[] = [
  {
    id: "personalizado",
    title: "Atendimento personalizado",
    description:
      "Cada paciente é ouvido com atenção para que o plano de cuidado respeite seus objetivos, ritmo e necessidades reais.",
    iconName: "user-check",
  },
  {
    id: "integrado",
    title: "Odontologia e estética em um só lugar",
    description:
      "Integração entre saúde bucal, estética do sorriso e harmonização facial para resultados mais completos e coerentes.",
    iconName: "sparkles",
  },
  {
    id: "cuidado",
    title: "Cuidado em cada etapa",
    description:
      "Da primeira avaliação ao acompanhamento posterior, transparência, rigor técnico e acolhimento caminham juntos.",
    iconName: "shield-check",
  },
  {
    id: "experiencia",
    title: "Experiência pensada para o paciente",
    description:
      "Ambiente sofisticado, agendamento ágil e comunicação clara para tornar cada visita tranquila e memorável.",
    iconName: "heart-handshake",
  },
];
