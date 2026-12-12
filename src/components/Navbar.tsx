"use client";

import { useEffect, useState } from "react";
import { Menu, X, CalendarCheck, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { EssenceLogo } from "@/components/EssenceLogo";
import { CLINIC_CONFIG, buildWhatsAppUrl } from "@/config/clinic";

const NAV_ITEMS = [
  { label: "Início", href: "#inicio" },
  { label: "A Clínica", href: "#sobre" },
  { label: "Especialidades", href: "#especialidades" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-[#061B2D]/8 shadow-[0_8px_30px_rgba(6,27,45,0.06)] py-3"
          : "bg-white/60 backdrop-blur-md py-4"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Logo ESSENCE */}
        <a
          href="#inicio"
          className="focus:outline-none"
          aria-label="ESSENCE Clínica Odontológica e Estética"
        >
          <EssenceLogo variant="light" />
        </a>

        {/* Menu Desktop */}
        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Menu principal"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#061B2D]/75 transition-colors hover:text-[#061B2D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Botão Agendar + Instagram + Toggle Mobile */}
        <div className="flex items-center gap-2.5">
          <a
            href={CLINIC_CONFIG.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram oficial @clinica_essenceroriz"
            className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#061B2D]/12 bg-white text-[#061B2D] transition hover:border-[#63D5FF] hover:bg-[#F4F7FA]"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <a
            href={buildWhatsAppUrl(
              "Olá! Gostaria de agendar uma avaliação na Essence Clínica Odontológica e Estética."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#061B2D] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white shadow-[0_10px_25px_rgba(6,27,45,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0A2942]"
          >
            <CalendarCheck className="h-4 w-4 text-[#63D5FF]" />
            AGENDAR AVALIAÇÃO
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#061B2D]/10 bg-white text-[#061B2D] transition hover:bg-[#F4F7FA] lg:hidden"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#061B2D]/8 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-[#061B2D]/85 transition hover:bg-[#F4F7FA] hover:text-[#061B2D]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contato"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#061B2D] px-5 py-3 text-xs font-bold tracking-[0.08em] text-white"
              >
                <CalendarCheck className="h-4 w-4 text-[#63D5FF]" />
                AGENDAR AVALIAÇÃO
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
