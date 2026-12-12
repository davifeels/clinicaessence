"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Navigation,
  Phone,
  MessageSquareText,
  Sparkles,
} from "lucide-react";
import { CLINIC_CONFIG, assetUrl, buildWhatsAppUrl } from "@/config/clinic";

export function GooglePresenceSection() {
  return (
    <section className="bg-[#F4F7FA] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Explicação estratégica */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#061B2D]/8 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0A2942]">
              <Sparkles className="h-3.5 w-3.5 text-[#0A2942]" />
              Presença Local no Google
            </span>

            <h2 className="font-display mt-4 text-3xl font-bold leading-tight text-[#061B2D] sm:text-4xl">
              Visibilidade estratégica para quem procura em Planaltina-DF.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#061B2D]/75">
              Mais pessoas encontrando a ESSENCE quando procuram por serviços
              odontológicos e estéticos em Planaltina.
            </p>

            <div className="mt-6 rounded-2xl border border-[#0A2942]/12 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0A2942]">
                Simulação Conceitual
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#061B2D]/70">
                O painel ao lado ilustra conceitualmente como um Perfil de
                Empresa estruturado pode exibir a ESSENCE nas buscas locais,
                facilitando rota, contato e apresentação visual da clínica.
                Avaliações reais serão exibidas somente após integração oficial.
              </p>
            </div>
          </motion.div>

          {/* Simulação visual de busca do Google */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-[2rem] border border-[#061B2D]/10 bg-white shadow-[0_28px_70px_rgba(6,27,45,0.1)]">
              {/* Barra superior estilo navegador + busca */}
              <div className="border-b border-[#061B2D]/8 bg-[#F8FAFC] px-5 py-4 sm:px-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#061B2D]/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#061B2D]/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#061B2D]/15" />
                  </div>
                  <span className="rounded-full bg-[#63D5FF]/20 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#061B2D]">
                    Simulação Conceitual
                  </span>
                </div>

                {/* Campo de pesquisa */}
                <div className="mt-4 flex items-center gap-3 rounded-full border border-[#061B2D]/12 bg-white px-4 py-2.5 shadow-sm">
                  <Search className="h-4 w-4 shrink-0 text-[#0A2942]/60" />
                  <span className="text-sm font-medium text-[#061B2D]">
                    Clínica odontológica em Planaltina DF
                  </span>
                </div>
              </div>

              {/* Cartão demonstrativo do Perfil da Empresa */}
              <div className="p-5 sm:p-7">
                <div className="grid gap-6 sm:grid-cols-12">
                  {/* Informações da empresa */}
                  <div className="sm:col-span-7">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#061B2D] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#63D5FF]">
                        Perfil Local
                      </span>
                      <span className="text-xs text-[#061B2D]/55">
                        Visualização ilustrativa
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-bold text-[#061B2D]">
                      {CLINIC_CONFIG.brandName}
                    </h3>
                    <p className="text-sm font-medium text-[#0A2942]/80">
                      Clínica odontológica &bull; Estética Facial
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#061B2D]">
                      <span>4,8</span>
                      <span className="text-amber-500" aria-hidden="true">
                        &#9733;&#9733;&#9733;&#9733;&#9733;
                      </span>
                      <span className="text-[#061B2D]/60">
                        (23 avaliações no Google)
                      </span>
                    </div>

                    <div className="mt-4 flex items-start gap-2 text-sm text-[#061B2D]/75">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0A2942]" />
                      <span>
                        {CLINIC_CONFIG.location.neighborhood},{" "}
                        {CLINIC_CONFIG.location.city}-
                        {CLINIC_CONFIG.location.state}
                      </span>
                    </div>

                    {/* Botões de ação */}
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <a
                        href={CLINIC_CONFIG.location.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#061B2D] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0A2942]"
                      >
                        <Navigation className="h-3.5 w-3.5 text-[#63D5FF]" />
                        Rota
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          "Olá! Encontrei a Clínica ESSENCE e gostaria de agendar uma avaliação."
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#061B2D]/15 bg-[#F4F7FA] px-4 py-2 text-xs font-semibold text-[#061B2D] transition hover:border-[#061B2D]/30"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#0A2942]" />
                        Contato
                      </a>
                    </div>

                    {/* Espaço reservado para avaliações reais */}
                    <div className="mt-5 rounded-2xl border border-dashed border-[#061B2D]/20 bg-[#F4F7FA]/80 p-3.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#0A2942]">
                        <MessageSquareText className="h-4 w-4" />
                        <span>Espaço reservado para avaliações reais</span>
                      </div>
                      <p className="mt-1 text-xs text-[#061B2D]/60">
                        Área destinada à exibição das avaliações autênticas de
                        pacientes após a ativação oficial do perfil.
                      </p>
                    </div>
                  </div>

                  {/* Fotografias da clínica no cartão */}
                  <div className="grid grid-cols-2 gap-2.5 sm:col-span-5 sm:grid-cols-1">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                      <Image
                        src={assetUrl("/images/fachada-essence.jpg")}
                        alt="Fachada oficial da Essence Clínica Odontológica e Estética no Jardim Roriz"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                      <Image
                        src={assetUrl("/images/about-clinic.jpg")}
                        alt="Recepção da Clínica ESSENCE"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
