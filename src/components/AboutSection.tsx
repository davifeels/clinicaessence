"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { assetUrl } from "@/config/clinic";

const PILLARS = [
  "Acolhimento atencioso desde o primeiro contato",
  "Planejamento clínico com foco em conforto e clareza",
  "Integração entre odontologia moderna e estética facial",
];

export function AboutSection() {
  return (
    <section id="sobre" className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Fotografia da Clínica */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-[#061B2D]/10 bg-[#F4F7FA] p-2 shadow-[0_24px_60px_rgba(6,27,45,0.08)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem]">
              <Image
                src={assetUrl("/images/about-clinic.jpg")}
                alt="Recepção e ambiente interno sofisticado da Clínica ESSENCE"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Texto Institucional */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <span className="inline-flex items-center rounded-full bg-[#061B2D]/6 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0A2942]">
            A Clínica
          </span>

          <h2 className="font-display mt-4 text-3xl font-bold leading-tight text-[#061B2D] sm:text-4xl">
            Muito além de cuidar de sorrisos.
          </h2>

          <p className="mt-5 text-lg font-medium leading-relaxed text-[#0A2942]">
            Uma experiência de cuidado que une atenção, tecnologia e compromisso
            com o bem-estar de cada paciente.
          </p>

          <p className="mt-4 text-base leading-relaxed text-[#061B2D]/70">
            Localizada no Jardim Roriz, em Planaltina-DF, a{" "}
            <strong className="font-semibold text-[#061B2D]">ESSENCE</strong>{" "}
            foi idealizada para oferecer um atendimento tranquilo, transparente e
            alinhado às evoluções da odontologia e da estética contemporânea.
          </p>

          <ul className="mt-7 space-y-3.5">
            {PILLARS.map((pillar) => (
              <li
                key={pillar}
                className="flex items-center gap-3 text-sm font-medium text-[#061B2D]/85 sm:text-base"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#63D5FF]/25 text-[#061B2D]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span>{pillar}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
