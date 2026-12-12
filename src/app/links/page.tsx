import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MessageCircle,
  Globe,
  MapPin,
  Instagram,
  ArrowUpRight,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import {
  CLINIC_CONFIG,
  SPECIALTIES,
  assetUrl,
  buildWhatsAppUrl,
} from "@/config/clinic";

export const metadata: Metadata = {
  title: "Links Oficiais | Essence Clínica Odontológica e Estética",
  description:
    "Agende sua avaliação pelo WhatsApp, conheça nossas especialidades, acesse o site oficial e veja como chegar à Essence no Jardim Roriz, Planaltina-DF.",
};

export default function ClinicLinksPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Olá! Vim pelo Instagram da Essence Clínica Odontológica e Estética e gostaria de agendar uma avaliação."
  );

  return (
    <main className="relative min-h-screen bg-[#061B2D] text-white selection:bg-[#63D5FF] selection:text-[#061B2D]">
      {/* Fundo atmosférico sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[460px] w-[680px] -translate-x-1/2 rounded-full bg-[#63D5FF]/10 blur-[140px]" />
        <div className="absolute bottom-0 left-0 h-[360px] w-[420px] rounded-full bg-[#0A2942]/80 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-lg flex-col px-4 pt-5 pb-10 sm:px-6 sm:pt-8">
        {/* Card Editorial de Cabeçalho com Fotografia Real da Clínica */}
        <section className="overflow-hidden rounded-[2rem] border border-white/12 bg-[#0A2942]/60 shadow-[0_24px_60px_rgba(0,0,0,0.4)] backdrop-blur-xl">
          <div className="relative h-44 w-full overflow-hidden sm:h-48">
            <Image
              src={assetUrl("/images/about-clinic.jpg")}
              alt="Ambiente interno da Essence Clínica Odontológica e Estética"
              fill
              priority
              className="object-cover object-center brightness-90"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#061B2D] via-[#061B2D]/45 to-transparent"
            />

            {/* Badge de localização discreto sobre a foto */}
            <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#061B2D]/70 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
              <MapPin className="h-3 w-3 text-[#63D5FF]" />
              <span>Jardim Roriz &bull; Planaltina-DF</span>
            </div>
          </div>

          {/* Logo oficial sobreposta à transição */}
          <div className="relative -mt-10 px-6 pb-6 text-center">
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

            <p className="mx-auto mt-3.5 max-w-sm text-sm leading-relaxed text-white/75">
              Transforme seu sorriso e aparência facial. Todas as especialidades
              odontológicas e estética facial em um só lugar.
            </p>
          </div>
        </section>

        {/* CTA Principal — WhatsApp com micro-preview humanizado */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-4 flex items-center justify-between gap-4 rounded-[1.5rem] bg-white p-3.5 pr-5 text-[#061B2D] shadow-[0_18px_40px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F4F7FA]"
        >
          <div className="flex items-center gap-3.5">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-[#061B2D]">
              <Image
                src={assetUrl("/images/spec-lentes.jpg")}
                alt="Agendar avaliação na Essence"
                fill
                className="object-cover"
              />
              <span className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#25D366] text-white shadow">
                <MessageCircle className="h-3 w-3" />
              </span>
            </div>

            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#061B2D]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0A2942]">
                Atendimento Direto
              </span>
              <p className="mt-1 text-base font-extrabold tracking-tight text-[#061B2D]">
                Agendar Avaliação no WhatsApp
              </p>
              <p className="text-xs font-medium text-[#061B2D]/65">
                {CLINIC_CONFIG.contact.whatsappDisplay} &bull; Resposta rápida
              </p>
            </div>
          </div>

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#061B2D] text-[#63D5FF] transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </a>

        {/* Bento Grid 2 Colunas — Site Oficial + Instagram */}
        <div className="mt-3.5 grid grid-cols-2 gap-3.5">
          <Link
            href="/"
            className="group flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#63D5FF]/40 hover:bg-white/[0.08]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#63D5FF]/15 text-[#63D5FF]">
                <Globe className="h-4 w-4" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/45 transition group-hover:text-[#63D5FF]" />
            </div>

            <div className="mt-5">
              <p className="text-sm font-bold text-white">Site Oficial</p>
              <p className="mt-0.5 text-xs text-white/60">
                Conheça a clínica e estrutura
              </p>
            </div>
          </Link>

          <a
            href={CLINIC_CONFIG.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#63D5FF]/40 hover:bg-white/[0.08]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white">
                <Instagram className="h-4 w-4" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-white/45 transition group-hover:text-[#63D5FF]" />
            </div>

            <div className="mt-5">
              <p className="text-sm font-bold text-white">Instagram</p>
              <p className="mt-0.5 truncate text-xs text-white/60">
                {CLINIC_CONFIG.contact.instagramHandle}
              </p>
            </div>
          </a>
        </div>

        {/* Card de Localização Real */}
        <a
          href={CLINIC_CONFIG.location.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-3.5 flex items-center justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#63D5FF]/40 hover:bg-white/[0.08]"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0A2942] text-[#63D5FF] ring-1 ring-white/10">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">
                Como Chegar no Jardim Roriz
              </p>
              <p className="mt-0.5 text-xs text-white/65">
                Setor Res. Norte A, Q. 4, Conj. 4K, Lote 2 &bull; Planaltina-DF
              </p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-white/45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#63D5FF]" />
        </a>

        {/* Vitrine Interativa de Procedimentos com Fotos Reais */}
        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-[#63D5FF]" />
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-white/80">
                Especialidades
              </h2>
            </div>
            <Link
              href="/#especialidades"
              className="text-xs font-semibold text-[#63D5FF] transition hover:text-white"
            >
              Ver todas &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {SPECIALTIES.map((spec) => (
              <a
                key={spec.id}
                href={buildWhatsAppUrl(
                  `Olá! Gostaria de saber mais sobre ${spec.title} na Essence Clínica Odontológica e Estética.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A2942]/50 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#63D5FF]/50"
              >
                <div className="relative h-24 w-full overflow-hidden">
                  <Image
                    src={assetUrl(spec.image)}
                    alt={spec.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#061B2D] via-[#061B2D]/40 to-transparent"
                  />
                </div>
                <div className="p-3">
                  <p className="text-xs font-bold leading-snug text-white">
                    {spec.title}
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-[#63D5FF]/90">
                    Consultar no WhatsApp &rarr;
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Rodapé discreto */}
        <footer className="mt-auto pt-8 text-center text-[11px] text-white/45">
          <p>{CLINIC_CONFIG.fullName}</p>
          <p className="mt-1 text-white/35">{CLINIC_CONFIG.conceptCredit}</p>
        </footer>
      </div>
    </main>
  );
}
