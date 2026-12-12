"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const PLACEHOLDER_SLOTS = [
  {
    id: "slot-1",
    label: "Espaço reservado 01",
    hint: "Depoimento real de paciente após atendimento odontológico.",
  },
  {
    id: "slot-2",
    label: "Espaço reservado 02",
    hint: "Depoimento real de paciente sobre experiência e acolhimento.",
  },
  {
    id: "slot-3",
    label: "Espaço reservado 03",
    hint: "Depoimento real de paciente após procedimento estético.",
  },
];

export function PatientsSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full bg-[#061B2D]/6 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0A2942]">
            Experiência dos Pacientes
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold text-[#061B2D] sm:text-4xl">
            Espaço dedicado às histórias reais da clínica
          </h2>
          <p className="mt-4 text-base text-[#061B2D]/70">
            Valorizamos a transparência: os blocos abaixo estão preparados para
            receber exclusivamente avaliações e relatos autênticos autorizados
            pelos pacientes da ESSENCE.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PLACEHOLDER_SLOTS.map((slot, idx) => (
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-dashed border-[#061B2D]/20 bg-[#F4F7FA]/75 p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#0A2942] shadow-sm">
                    <Quote className="h-4 w-4" />
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#0A2942]/75 shadow-sm">
                    {slot.label}
                  </span>
                </div>

                <p className="mt-6 text-sm italic leading-relaxed text-[#061B2D]/65">
                  &ldquo;{slot.hint}&rdquo;
                </p>
              </div>

              <div className="mt-8 border-t border-[#061B2D]/10 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0A2942]/70">
                  Depoimento verificado (a inserir)
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
