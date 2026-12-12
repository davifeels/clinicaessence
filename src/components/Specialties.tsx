"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import {
  SPECIALTIES,
  type Specialty,
  assetUrl,
  buildWhatsAppUrl,
} from "@/config/clinic";

export function Specialties() {
  const [selected, setSelected] = useState<Specialty | null>(null);

  return (
    <section id="especialidades" className="bg-[#F4F7FA] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full bg-[#061B2D]/6 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0A2942]">
            Especialidades
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold text-[#061B2D] sm:text-4xl">
            Excelência em odontologia e estética facial
          </h2>
          <p className="mt-4 text-base text-[#061B2D]/70">
            Tratamentos planejados com critério clínico e olhar estético para
            valorizar saúde, função e naturalidade.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SPECIALTIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#061B2D]/8 bg-white shadow-[0_8px_30px_rgba(6,27,45,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#63D5FF]/50 hover:shadow-[0_22px_45px_rgba(6,27,45,0.1)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#061B2D]/5">
                <Image
                  src={assetUrl(item.image)}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#061B2D]/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-xl font-bold text-[#061B2D]">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#061B2D]/70">
                  {item.shortDesc}
                </p>

                <div className="mt-6 pt-4 border-t border-[#061B2D]/6">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2942] transition-colors group-hover:text-[#061B2D]"
                  >
                    Saiba mais
                    <ArrowUpRight className="h-4 w-4 text-[#0A2942] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Modal de detalhes da especialidade */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061B2D]/65 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-specialty-title"
            >
              <div className="relative h-52 w-full">
                <Image
                  src={assetUrl(selected.image)}
                  alt={selected.alt}
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#061B2D]/80 text-white backdrop-blur-md transition hover:bg-[#061B2D]"
                  aria-label="Fechar detalhes"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-7">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0A2942]/70">
                  Especialidade ESSENCE
                </span>
                <h3
                  id="modal-specialty-title"
                  className="mt-1 text-2xl font-bold text-[#061B2D]"
                >
                  {selected.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#061B2D]/75">
                  {selected.details}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {selected.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#061B2D]/85"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0A2942]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppUrl(
                      `Olá! Gostaria de saber mais e agendar uma avaliação para ${selected.title} na Clínica ESSENCE.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#061B2D] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0A2942]"
                  >
                    Agendar pelo WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center justify-center rounded-full border border-[#061B2D]/15 px-5 py-3.5 text-sm font-semibold text-[#061B2D] transition hover:bg-[#F4F7FA]"
                  >
                    Fechar
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
