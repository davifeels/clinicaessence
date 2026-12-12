"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/clinic";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(
        "Olá! Gostaria de agendar uma avaliação na Essence Clínica Odontológica e Estética."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Essence no WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#061B2D] px-5 py-3.5 text-xs font-bold tracking-wide text-white shadow-[0_12px_30px_rgba(6,27,45,0.32)] ring-1 ring-[#63D5FF]/40 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0A2942] hover:ring-[#63D5FF]"
    >
      <MessageCircle className="h-4 w-4 text-[#63D5FF]" />
      <span className="hidden sm:inline">Agendar no WhatsApp</span>
    </a>
  );
}
