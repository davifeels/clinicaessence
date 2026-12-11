"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/clinic";

export function BookingCta() {
  return (
    <section className="relative overflow-hidden bg-[#061B2D] py-20 text-white sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[640px] -translate-x-1/2 rounded-full bg-[#63D5FF]/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center rounded-full border border-[#63D5FF]/30 bg-[#63D5FF]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#63D5FF]">
            Agendamento Direto
          </span>

          <h2 className="font-display mt-5 text-3xl font-bold text-white sm:text-5xl">
            Está na hora de cuidar do seu sorriso?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base text-white/75 sm:text-lg">
            Conheça nossas especialidades e agende sua avaliação.
          </p>

          <div className="mt-9">
            <a
              href={buildWhatsAppUrl(
                "Olá! Gostaria de conhecer as especialidades e agendar minha avaliação na Clínica ESSENCE."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#63D5FF] px-8 py-4 text-sm font-extrabold tracking-[0.06em] text-[#061B2D] shadow-[0_0_35px_rgba(99,213,255,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              <MessageCircle className="h-5 w-5" />
              AGENDAR PELO WHATSAPP
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
