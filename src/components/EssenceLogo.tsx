import Image from "next/image";
import { assetUrl } from "@/config/clinic";

interface EssenceLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
}

export function EssenceLogo({
  variant = "light",
  showSubtitle = true,
}: EssenceLogoProps) {
  const isDark = variant === "dark";

  return (
    <div className="group inline-flex items-center gap-3.5">
      {/* Logo oficial enviada da Clínica ESSENCE */}
      <div
        className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
          isDark
            ? "border border-[#63D5FF]/40 shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
            : "border border-[#0A2942]/15 shadow-[0_8px_22px_rgba(6,27,45,0.2)]"
        }`}
      >
        <Image
          src={assetUrl("/images/essence-logo-oficial.png")}
          alt="Logo oficial Essence Clínica Odontológica e Estética"
          fill
          className="object-cover"
        />
      </div>

      {/* Tipografia serifada refinada + linha azul luminosa */}
      <div className="flex flex-col">
        <span
          style={{ fontFamily: "var(--font-essence-serif), Georgia, serif" }}
          className={`text-[21px] font-medium tracking-[0.22em] leading-none ${
            isDark ? "text-[#63D5FF]" : "text-[#061B2D]"
          }`}
        >
          ESSENCE
        </span>
        <span
          aria-hidden="true"
          className={`my-1.5 h-[1.5px] w-full rounded-full ${
            isDark
              ? "bg-gradient-to-r from-[#63D5FF] via-[#63D5FF]/70 to-transparent"
              : "bg-gradient-to-r from-[#0A2942] via-[#4CC3FF] to-transparent"
          }`}
        />
        {showSubtitle && (
          <span
            className={`text-[8.5px] font-semibold uppercase tracking-[0.14em] leading-none ${
              isDark ? "text-white/75" : "text-[#0A2942]/75"
            }`}
          >
            Clínica Odontológica e Estética
          </span>
        )}
      </div>
    </div>
  );
}
