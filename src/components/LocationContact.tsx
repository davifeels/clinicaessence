"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Instagram,
  MessageCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { CLINIC_CONFIG, SPECIALTIES, buildWhatsAppUrl } from "@/config/clinic";

interface FormErrors {
  name?: string;
  phone?: string;
}

export function LocationContact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [specialty, setSpecialty] = useState(SPECIALTIES[0].title);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Informe seu nome completo.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = "Informe um WhatsApp válido com DDD.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const message = [
      `Olá! Gostaria de solicitar uma avaliação na ${CLINIC_CONFIG.fullName}.`,
      `Nome: ${name.trim()}`,
      `WhatsApp: ${phone.trim()}`,
      `Especialidade de interesse: ${specialty}`,
      notes.trim() ? `Observação: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contato" className="bg-[#F4F7FA] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center rounded-full bg-[#061B2D]/6 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0A2942]">
            Localização e Contato
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold text-[#061B2D] sm:text-4xl">
            {CLINIC_CONFIG.fullName}
          </h2>
          <p className="mt-3 text-base text-[#061B2D]/70">
            Atendimento no coração do Jardim Roriz, Planaltina-DF. Escolha o
            canal de sua preferência ou envie sua solicitação abaixo.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Informações + Mapa */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-6 lg:col-span-6"
          >
            <div className="rounded-3xl border border-[#061B2D]/8 bg-white p-7 shadow-sm">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#061B2D]/6 text-[#0A2942]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0A2942]/70">
                      Localização
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#061B2D]">
                      {CLINIC_CONFIG.location.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#061B2D]/6 text-[#0A2942]">
                    <Instagram className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0A2942]/70">
                      Instagram Oficial
                    </p>
                    <a
                      href={CLINIC_CONFIG.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-sm font-semibold text-[#061B2D] underline decoration-[#63D5FF] underline-offset-4 hover:text-[#0A2942]"
                    >
                      {CLINIC_CONFIG.contact.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#061B2D]/6 text-[#0A2942]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0A2942]/70">
                      Horários
                    </p>
                    <p className="mt-0.5 text-sm text-[#061B2D]/75">
                      {CLINIC_CONFIG.contact.hoursNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    "Olá! Gostaria de falar com a Clínica ESSENCE."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#061B2D] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#0A2942]"
                >
                  <MessageCircle className="h-4 w-4 text-[#63D5FF]" />
                  WhatsApp {CLINIC_CONFIG.contact.whatsappDisplay}
                </a>
                <a
                  href={CLINIC_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#061B2D]/15 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#061B2D] transition hover:bg-[#F4F7FA]"
                >
                  <Instagram className="h-4 w-4 text-[#0A2942]" />
                  Instagram
                </a>
              </div>
            </div>

            {/* Mapa configurável */}
            <div className="overflow-hidden rounded-3xl border border-[#061B2D]/8 bg-white shadow-sm">
              <iframe
                title="Localização da Clínica ESSENCE no Jardim Roriz, Planaltina-DF"
                src={CLINIC_CONFIG.location.mapsEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Formulário validado */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-3xl border border-[#061B2D]/8 bg-white p-7 shadow-[0_18px_50px_rgba(6,27,45,0.06)] sm:p-9 lg:col-span-6"
          >
            <h3 className="text-2xl font-bold text-[#061B2D]">
              Solicitar agendamento
            </h3>
            <p className="mt-1.5 text-sm text-[#061B2D]/65">
              Preencha seus dados para iniciar o atendimento com a mensagem já
              organizada no WhatsApp.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold uppercase tracking-wider text-[#061B2D]/80"
                >
                  Nome completo
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder="Seu nome"
                  className="mt-1.5 w-full rounded-2xl border border-[#061B2D]/15 bg-[#F4F7FA]/60 px-4 py-3 text-sm text-[#061B2D] outline-none transition focus:border-[#0A2942] focus:bg-white"
                  required
                />
                {errors.name && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-bold uppercase tracking-wider text-[#061B2D]/80"
                >
                  WhatsApp
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone)
                      setErrors((p) => ({ ...p, phone: undefined }));
                  }}
                  placeholder="(61) 99999-9999"
                  className="mt-1.5 w-full rounded-2xl border border-[#061B2D]/15 bg-[#F4F7FA]/60 px-4 py-3 text-sm text-[#061B2D] outline-none transition focus:border-[#0A2942] focus:bg-white"
                  required
                />
                {errors.phone && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-specialty"
                  className="block text-xs font-bold uppercase tracking-wider text-[#061B2D]/80"
                >
                  Especialidade de interesse
                </label>
                <select
                  id="contact-specialty"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[#061B2D]/15 bg-[#F4F7FA]/60 px-4 py-3 text-sm text-[#061B2D] outline-none transition focus:border-[#0A2942] focus:bg-white"
                >
                  {SPECIALTIES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-notes"
                  className="block text-xs font-bold uppercase tracking-wider text-[#061B2D]/80"
                >
                  Mensagem (opcional)
                </label>
                <textarea
                  id="contact-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Conte rapidamente o que você procura ou o melhor período para atendimento."
                  className="mt-1.5 w-full resize-none rounded-2xl border border-[#061B2D]/15 bg-[#F4F7FA]/60 px-4 py-3 text-sm text-[#061B2D] outline-none transition focus:border-[#0A2942] focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#061B2D] px-6 py-4 text-sm font-bold text-white shadow-[0_12px_28px_rgba(6,27,45,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0A2942]"
            >
              <MessageCircle className="h-4 w-4 text-[#63D5FF]" />
              Enviar e continuar no WhatsApp
            </button>

            {submittedUrl && (
              <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#63D5FF]/15 px-4 py-3 text-xs font-medium text-[#061B2D]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0A2942]" />
                <span>
                  Solicitação pronta! Caso o WhatsApp não tenha aberto,{" "}
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline"
                  >
                    clique aqui
                  </a>
                  .
                </span>
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
