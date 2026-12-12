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
  fullName: "Essence Clínica Odontológica e Estética",
  tagline: "Transforme seu sorriso e aparência facial em Planaltina-DF",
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
    id: "lentes-facetas",
    title: "Lentes de Contato Dentais",
    shortDesc:
      "Sorriso perfeito com lentes ultrafinas e naturais, planejadas sob medida para o seu rosto.",
    details:
      "As lentes de contato dentais corrigem formato, cor e proporções do sorriso com lâminas ultrafinas e acabamento natural.",
    highlights: [
      "Lentes ultrafinas de alta naturalidade",
      "Design alinhado aos traços faciais",
      "Avaliação estética personalizada",
    ],
    image: "/images/spec-lentes.jpg",
    alt: "Sorriso natural e harmônico com lentes de contato dentais",
  },
  {
    id: "botox",
    title: "Botox (Estético e Bruxismo)",
    shortDesc:
      "Rejuvenesça, suavize linhas de expressão ou trate o bruxismo com segurança.",
    details:
      "Aplicações precisas tanto para suavizar linhas de expressão mantendo a naturalidade quanto para o alívio terapêutico do bruxismo e tensão muscular.",
    highlights: [
      "Suavização natural de linhas de expressão",
      "Tratamento eficaz para bruxismo",
      "Protocolo seguro e individualizado",
    ],
    image: "/images/spec-botox.jpg",
    alt: "Protocolo de botox e estética facial em ambiente clínico",
  },
  {
    id: "harmonizacao",
    title: "Estética e Harmonização Facial",
    shortDesc:
      "Realce sua beleza, equilibrando traços faciais para mais confiança no dia a dia.",
    details:
      "Estética odontológica facial pensada para valorizar contornos e proporções com leveza, integrando a beleza do sorriso à harmonia do rosto.",
    highlights: [
      "Equilíbrio dos traços faciais sem exageros",
      "Integração entre sorriso e estética facial",
      "Planejamento personalizado para sua confiança",
    ],
    image: "/images/spec-harmonizacao.jpg",
    alt: "Perfil facial harmônico com estética facial natural",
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
