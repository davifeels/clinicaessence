"use client";

import { motion } from "framer-motion";
import {
  UserCheck,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";
import { DIFFERENTIALS, type Differential } from "@/config/clinic";

function DifferentialIcon({ name }: { name: Differential["iconName"] }) {
  const cls = "h-5 w-5 text-[#63D5FF]";
  switch (name) {
    case "user-check":
      return <UserCheck className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "shield-check":
      return <ShieldCheck className={cls} />;
    case "heart-handshake":
      return <HeartHandshake className={cls} />;
  }
}

export function Differentials() {
  return (
    <section id="diferenciais" className="bg-[#061B2D] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center rounded-full border border-[#63D5FF]/30 bg-[#63D5FF]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#63D5FF]">
            Diferenciais
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Um padrão de cuidado pensado nos mínimos detalhes
          </h2>
          <p className="mt-4 text-base text-white/70">
            Cada escolha na ESSENCE busca unir precisão técnica, acolhimento e
            comodidade para quem confia o próprio sorriso à clínica.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIALS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group rounded-3xl border border-white/10 bg-[#0A2942]/65 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#63D5FF]/45 hover:bg-[#0A2942]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#63D5FF]/25 bg-[#061B2D] shadow-inner transition-transform duration-300 group-hover:scale-105">
                <DifferentialIcon name={item.iconName} />
              </div>

              <h3 className="mt-6 text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
