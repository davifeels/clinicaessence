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
      {/* Emblema vetorial fiel à logo oficial ESSENCE (refinado e sem serrilhado) */}
      <div
        className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
          isDark
            ? "border border-[#63D5FF]/35 bg-[radial-gradient(circle_at_30%_25%,#0D3556,#061B2D)] shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
            : "border border-[#0A2942]/15 bg-[radial-gradient(circle_at_30%_25%,#0D3556,#061B2D)] shadow-[0_8px_22px_rgba(6,27,45,0.22)]"
        }`}
      >
        <svg
          width="34"
          height="34"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Dente branco sólido (deslocado levemente para baixo/direita como na logo oficial) */}
          <path
            d="M27.2 19.8C23.0 19.8 20.0 23.0 20.0 27.6C20.0 33.4 22.6 40.6 24.4 47.0C25.2 49.8 27.8 50.2 29.0 47.6L32.4 39.8C33.4 37.6 35.6 37.6 36.6 39.8L40.0 47.6C41.2 50.2 43.8 49.8 44.6 47.0C46.4 40.6 49.0 33.4 49.0 27.6C49.0 23.0 46.0 19.8 41.8 19.8C38.6 19.8 36.2 21.3 34.5 21.3C32.8 21.3 30.4 19.8 27.2 19.8Z"
            fill="#FFFFFF"
          />
          {/* Contorno azul luminoso (deslocado para cima/esquerda como na logo oficial) */}
          <path
            d="M22.8 14.5C18.2 14.5 15.0 18.0 15.0 23.0C15.0 29.2 17.8 36.8 19.8 43.4C20.6 46.2 23.4 46.6 24.6 43.8L28.2 35.6C29.3 33.2 31.7 33.2 32.8 35.6L36.4 43.8C37.6 46.6 40.4 46.2 41.2 43.4C43.2 36.8 46.0 29.2 46.0 23.0C46.0 18.0 42.8 14.5 38.2 14.5C34.8 14.5 32.4 16.1 30.5 16.1C28.6 16.1 26.2 14.5 22.8 14.5Z"
            stroke="#4CC3FF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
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
