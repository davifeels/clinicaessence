import type { Metadata } from "next";
import Link from "next/link";
import {
  MessageCircle,
  Globe,
  MapPin,
  Sparkles,
  Instagram,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { EssenceLogo } from "@/components/EssenceLogo";
import { CLINIC_CONFIG, SPECIALTIES, buildWhatsAppUrl } from "@/config/clinic";

export const metadata: Metadata = {
  title: "Links Oficiais | ESSENCE — Clínica Odontológica e Estética",
  description:
    "Agende sua avaliação pelo WhatsApp, acesse o site oficial e veja como chegar à Clínica ESSENCE no Jardim Roriz, Planaltina-DF.",
};

export default function ClinicLinksPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Olá! Vim pelo Instagram da Clínica ESSENCE e gostaria de agendar uma avaliação."
  );

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-[#061B2D] px-4 py-10 text-white sm:px-6">
      {/* Glows sutis de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#63D5FF]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#0A2942]/70 blur-[110px]"
      />

      <div className="relative z-10 w-full max-w-md">
        {/* Cabeçalho da Clínica */}
        <div className="flex flex-col items-center text-center">
          <EssenceLogo variant="dark" />

          <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-medium text-white/80 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#63D5FF]" />
            <span>
              {CLINIC_CONFIG.location.neighborhood} &bull;{" "}
              {CLINIC_CONFIG.location.city}-{CLINIC_CONFIG.location.state}
            </span>
          </div>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
            Transformando sorrisos com excelência. Todas as especialidades
            odontológicas e estéticas em um só lugar.
          </p>
        </div>

        {/* Lista de Links Oficiais (sem anúncios) */}
        <div className="mt-8 space-y-3.5">
          {/* CTA Principal — WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center justify-between rounded-2xl bg-[#63D5FF] px-5 py-4 text-[#061B2D] shadow-[0_12px_32px_rgba(99,213,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#061B2D] text-[#63D5FF]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-sm font-extrabold tracking-tight">
                  Agendar Avaliação no WhatsApp
                </p>
                <p className="text-xs font-medium text-[#061B2D]/75">
                  Atendimento rápido &bull; {CLINIC_CONFIG.contact.whatsappDisplay}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Site Oficial */}
          <Link
            href="/"
            className="group flex w-full items-center justify-between rounded-2xl border border-white/12 bg-[#0A2942]/70 px-5 py-4 text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#63D5FF]/50 hover:bg-[#0A2942]"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/8 text-[#63D5FF]">
                <Globe className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold">Site Oficial da ESSENCE</p>
                <p className="text-xs text-white/65">
                  Conheça a clínica e nossa estrutura
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#63D5FF]" />
          </Link>

          {/* Especialidades */}
          <Link
            href="/#especialidades"
            className="group flex w-full items-center justify-between rounded-2xl border border-white/12 bg-[#0A2942]/70 px-5 py-4 text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#63D5FF]/50 hover:bg-[#0A2942]"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/8 text-[#63D5FF]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold">Nossas Especialidades</p>
                <p className="text-xs text-white/65">
                  Implantes, lentes, alinhadores e estética
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#63D5FF]" />
          </Link>

          {/* Como Chegar */}
          <a
            href={CLINIC_CONFIG.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center justify-between rounded-2xl border border-white/12 bg-[#0A2942]/70 px-5 py-4 text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#63D5FF]/50 hover:bg-[#0A2942]"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/8 text-[#63D5FF]">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold">Como Chegar (Google Maps)</p>
                <p className="text-xs text-white/65">
                  Jardim Roriz &bull; Quadra 4, Conj. 4K, Planaltina-DF
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#63D5FF]" />
          </a>

          {/* Instagram */}
          <a
            href={CLINIC_CONFIG.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center justify-between rounded-2xl border border-white/12 bg-[#0A2942]/70 px-5 py-4 text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#63D5FF]/50 hover:bg-[#0A2942]"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/8 text-[#63D5FF]">
                <Instagram className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold">Instagram Oficial</p>
                <p className="text-xs text-white/65">
                  {CLINIC_CONFIG.contact.instagramHandle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#63D5FF]" />
          </a>
        </div>

        {/* Chips de Especialidades */}
        <div className="mt-7 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#63D5FF]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Tratamentos em destaque</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {SPECIALTIES.map((spec) => (
              <span
                key={spec.id}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/80"
              >
                {spec.title}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Rodapé discreto */}
      <footer className="relative z-10 mt-10 text-center text-[11px] text-white/50">
        <p>{CLINIC_CONFIG.fullName}</p>
        <p className="mt-1 text-white/40">{CLINIC_CONFIG.conceptCredit}</p>
      </footer>
    </main>
  );
}
