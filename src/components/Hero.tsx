"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles, ShieldCheck, Instagram, MessageCircle } from "lucide-react";
import { CLINIC_CONFIG, assetUrl, buildWhatsAppUrl } from "@/config/clinic";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FA] via-white to-white pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Luz ambiente sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[#63D5FF]/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[380px] w-[380px] rounded-full bg-[#0A2942]/6 blur-[110px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Texto Hero */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#061B2D]/10 bg-white px-4 py-1.5 text-xs font-semibold text-[#0A2942] shadow-sm">
            <MapPin className="h-3.5 w-3.5 text-[#0A2942]" />
            <span>Jardim Roriz &bull; Planaltina-DF</span>
          </div>

          <h1 className="font-display mt-6 text-4xl font-bold leading-[1.08] text-[#061B2D] sm:text-5xl lg:text-[3.5rem]">
            Seu sorriso merece uma experiência{" "}
            <span className="relative inline-block text-[#0A2942]">
              extraordinária.
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 -z-10 h-3 w-full rounded-full bg-[#63D5FF]/35"
              />
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#061B2D]/72 sm:text-lg">
            Transforme seu sorriso e aparência facial. Todas as especialidades
            odontológicas e estética facial em um só lugar, com tecnologia e
            cuidado personalizado.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={buildWhatsAppUrl(
                "Olá! Vi o site da Essence Clínica Odontológica e Estética e gostaria de agendar minha avaliação."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#061B2D] px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(6,27,45,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0A2942]"
            >
              <MessageCircle className="h-4 w-4 text-[#63D5FF]" />
              Agende sua avaliação
              <ArrowRight className="h-4 w-4 text-[#63D5FF] transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#especialidades"
              className="inline-flex items-center justify-center rounded-full border border-[#061B2D]/15 bg-white px-6 py-4 text-sm font-semibold text-[#061B2D] transition-all duration-300 hover:border-[#061B2D]/35 hover:bg-[#F4F7FA]"
            >
              Conheça nossas especialidades
            </a>

            <a
              href={CLINIC_CONFIG.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram oficial da Clínica Essence"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#061B2D]/12 bg-white px-5 py-4 text-sm font-semibold text-[#0A2942] transition-all duration-300 hover:border-[#63D5FF] hover:bg-[#F4F7FA]"
            >
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
          </div>

          {/* Indicadores visuais sutis */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#061B2D]/8 pt-7 sm:max-w-md">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#061B2D]/5 text-[#0A2942]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#061B2D]">
                  Odontologia &amp; Estética
                </p>
                <p className="text-xs text-[#061B2D]/60">
                  Cuidado integrado em um só lugar
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#63D5FF]/20 text-[#061B2D]">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#061B2D]">
                  Atendimento Humanizado
                </p>
                <p className="text-xs text-[#061B2D]/60">
                  Planejamento individualizado
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Fotografia Premium da Clínica */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-[#061B2D]/10 bg-[#061B2D] p-2 shadow-[0_30px_70px_rgba(6,27,45,0.16)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem]">
              <Image
                src={assetUrl("/images/hero-clinic.jpg")}
                alt="Consultório odontológico moderno da Clínica ESSENCE com iluminação sofisticada"
                fill
                priority
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#061B2D]/55 via-transparent to-transparent"
              />
            </div>

            {/* Badge discreto sobre a imagem */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#061B2D]/80 px-5 py-3.5 text-white backdrop-blur-md">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#63D5FF]">
                  ESSENCE &bull; Planaltina-DF
                </p>
                <p className="mt-0.5 text-sm font-medium text-white/90">
                  Estrutura moderna pensada para conforto e precisão
                </p>
              </div>
              <span className="hidden h-2.5 w-2.5 shrink-0 rounded-full bg-[#63D5FF] shadow-[0_0_12px_#63D5FF] sm:inline-block" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
