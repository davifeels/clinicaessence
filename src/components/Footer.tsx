import { CLINIC_CONFIG, SPECIALTIES, buildWhatsAppUrl } from "@/config/clinic";
import { EssenceLogo } from "@/components/EssenceLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#061B2D] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <EssenceLogo variant="dark" />
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              {CLINIC_CONFIG.fullName} — cuidado personalizado, tecnologia e
              excelência em cada detalhe.
            </p>
          </div>

          {/* Navegação */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#63D5FF]">
              Navegação
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#inicio" className="transition hover:text-white">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="transition hover:text-white">
                  A Clínica
                </a>
              </li>
              <li>
                <a href="#especialidades" className="transition hover:text-white">
                  Especialidades
                </a>
              </li>
              <li>
                <a href="#diferenciais" className="transition hover:text-white">
                  Diferenciais
                </a>
              </li>
              <li>
                <a href="#contato" className="transition hover:text-white">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Especialidades */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#63D5FF]">
              Especialidades
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {SPECIALTIES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#especialidades"
                    className="transition hover:text-white"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato e Localização */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#63D5FF]">
              Contato &amp; Localização
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                {CLINIC_CONFIG.location.neighborhood},{" "}
                {CLINIC_CONFIG.location.city}-{CLINIC_CONFIG.location.state}
              </li>
              <li>
                <a
                  href={CLINIC_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  Instagram: {CLINIC_CONFIG.contact.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    "Olá! Gostaria de informações sobre atendimento na Clínica ESSENCE."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  Atendimento via WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {CLINIC_CONFIG.fullName}. Todos os direitos
            reservados.
          </p>
          <p className="text-white/50">{CLINIC_CONFIG.conceptCredit}</p>
        </div>
      </div>
    </footer>
  );
}
