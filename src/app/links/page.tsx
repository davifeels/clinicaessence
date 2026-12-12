import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MessageCircle,
  Globe,
  MapPin,
  Instagram,
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { CLINIC_CONFIG, assetUrl, buildWhatsAppUrl } from "@/config/clinic";

export const metadata: Metadata = {
  title: "Links Oficiais | Essence Clínica Odontológica e Estética",
  description:
    "Agende sua avaliação pelo WhatsApp, acesse o site oficial e veja como chegar à Essence no Jardim Roriz, Planaltina-DF.",
};

export default function ClinicLinksPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Olá! Vim pelo Instagram da Essence Clínica Odontológica e Estética e gostaria de agendar uma avaliação."
  );

  return (
    <main className="relative flex min-h-screen flex-col justify-between bg-[#061B2D] text-white selection:bg-[#63D5FF] selection:text-[#061B2D]">
      {/* Fundo atmosférico sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/3 h-[500px] w-[720px] -translate-x-1/2 rounded-full bg-[#63D5FF]/12 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[520px] rounded-full bg-[#0A2942]/80 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        {/* Mobile: vertical | Desktop (lg+): Bento horizontal em 12 colunas */}
        <div className="grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Coluna Esquerda — Identidade & Fotografia da Clínica */}
          <section className="flex flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-[#0A2942]/60 shadow-[0_24px_60px_rgba(0,0,0,0.4)] backdrop-blur-xl lg:col-span-5">
            <div className="relative h-44 w-full overflow-hidden sm:h-52 lg:h-60">
              <Image
                src={assetUrl("/images/about-clinic.jpg")}
                alt="Ambiente interno da Essence Clínica Odontológica e Estética"
                fill
                priority
                className="object-cover object-center brightness-90"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#061B2D] via-[#061B2D]/40 to-transparent"
              />

              <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#061B2D]/70 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
                <MapPin className="h-3 w-3 text-[#63D5FF]" />
                <span>Jardim Roriz &bull; Planaltina-DF</span>
              </div>
            </div>

            <div className="relative -mt-10 flex flex-1 flex-col justify-between px-6 pb-7 text-center lg:px-7">
              <div>
                <div className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#63D5FF]/45 bg-[#061B2D] shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
                  <Image
                    src={assetUrl("/images/essence-logo-oficial.png")}
                    alt="Logo oficial Essence Clínica Odontológica e Estética"
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                  />
                </div>

                <h1
                  style={{
                    fontFamily: "var(--font-essence-serif), Georgia, serif",
                  }}
                  className="mt-4 text-2xl font-medium tracking-[0.22em] text-white"
                >
                  ESSENCE
                </h1>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#63D5FF]">
                  Clínica Odontológica e Estética
                </p>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-white/75">
                  Transforme seu sorriso e aparência facial. Todas as
                  especialidades odontológicas e estética facial em um só lugar.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs text-white/75">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#63D5FF]" />
                <span>Atendimento personalizado com hora marcada</span>
              </div>
            </div>
          </section>

          {/* Coluna Direita — Ações e Redirecionamentos */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            {/* CTA Principal — WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-[1.75rem] bg-white p-4 pr-6 text-[#061B2D] shadow-[0_18px_40px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F4F7FA] sm:p-5"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-[#061B2D]">
                  <Image
                    src={assetUrl("/images/doutor-essence.jpg")}
                    alt="Atendimento direto com a equipe da Essence"
                    fill
                    className="object-cover object-top"
                  />
                  <span className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#25D366] text-white shadow">
                    <MessageCircle className="h-3 w-3" />
                  </span>
                </div>

                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#061B2D]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0A2942]">
                    Atendimento Direto
                  </span>
                  <p className="mt-1 text-base font-extrabold tracking-tight text-[#061B2D] sm:text-lg">
                    Agendar Avaliação no WhatsApp
                  </p>
                  <p className="text-xs font-medium text-[#061B2D]/65 sm:text-sm">
                    {CLINIC_CONFIG.contact.whatsappDisplay} &bull; Resposta rápida
                  </p>
                </div>
              </div>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#061B2D] text-[#63D5FF] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </a>

            {/* Bento Grid 2 Colunas — Site Oficial + Instagram com imagens reais */}
            <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
              <Link
                href="/"
                className="group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0A2942] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#63D5FF]/50"
              >
                <Image
                  src={assetUrl("/images/hero-clinic.jpg")}
                  alt="Consultório odontológico moderno da Clínica ESSENCE"
                  fill
                  className="object-cover opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-95"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#061B2D] via-[#061B2D]/45 to-transparent"
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#63D5FF]/20 text-[#63D5FF] backdrop-blur-md">
                    <Globe className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-white/75 transition group-hover:text-[#63D5FF]" />
                </div>

                <div className="relative z-10 mt-8">
                  <p className="text-base font-bold text-white">Site Oficial</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/80">
                    Conheça nossa estrutura, diferenciais e especialidades.
                  </p>
                </div>
              </Link>

              <a
                href={CLINIC_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0A2942] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#63D5FF]/50"
              >
                <Image
                  src={assetUrl("/images/spec-harmonizacao.jpg")}
                  alt="Estética facial e sorriso na Clínica ESSENCE"
                  fill
                  className="object-cover opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-95"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#061B2D] via-[#061B2D]/45 to-transparent"
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-md">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-white/75 transition group-hover:text-[#63D5FF]" />
                </div>

                <div className="relative z-10 mt-8">
                  <p className="text-base font-bold text-white">Instagram</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/80">
                    {CLINIC_CONFIG.contact.instagramHandle} &bull; Resultados e
                    novidades.
                  </p>
                </div>
              </a>
            </div>

            {/* Card de Localização Real com miniatura do consultório */}
            <a
              href={CLINIC_CONFIG.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-[1.75rem] border border-white/12 bg-white/[0.06] p-4 pr-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#63D5FF]/45 hover:bg-white/[0.09]"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0A2942]">
                  <Image
                    src={assetUrl("/images/fachada-essence.jpg")}
                    alt="Fachada da Essence Clínica Odontológica e Estética no Jardim Roriz"
                    fill
                    className="object-cover opacity-85"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-[#061B2D]/45 text-[#63D5FF]">
                    <MapPin className="h-5 w-5" />
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold text-white sm:text-base">
                    Como Chegar no Jardim Roriz
                  </p>
                  <p className="mt-0.5 text-xs text-white/70">
                    Setor Res. Norte A, Q. 4, Conj. 4K, Lote 2 &bull;
                    Planaltina-DF
                  </p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-white/55 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#63D5FF]" />
            </a>
          </div>
        </div>
      </div>

      {/* Rodapé discreto */}
      <footer className="relative z-10 pb-6 text-center text-[11px] text-white/45">
        <p>{CLINIC_CONFIG.fullName}</p>
        <p className="mt-1 text-white/35">{CLINIC_CONFIG.conceptCredit}</p>
      </footer>
    </main>
  );
}
