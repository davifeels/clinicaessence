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
      {/* Emblema circular/arredondado fiel à logo da ESSENCE */}
      <div
        className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${
          isDark
            ? "border border-[#63D5FF]/35 bg-[radial-gradient(circle_at_30%_25%,#0D3556,#061B2D)] shadow-[0_6px_22px_rgba(0,0,0,0.3)]"
            : "border border-[#0A2942]/15 bg-[radial-gradient(circle_at_30%_25%,#0D3556,#061B2D)] shadow-[0_8px_22px_rgba(6,27,45,0.2)]"
        }`}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Dente branco central */}
          <path
            d="M24.2 18C19.8 18 16.8 21.3 16.8 26.2C16.8 32.5 19.6 39.6 22.1 45.2C23.2 47.7 25.9 47.8 27.3 45.4L30.6 39.5C31.7 37.5 34.3 37.5 35.4 39.5L38.7 45.4C40.1 47.8 42.8 47.7 43.9 45.2C46.4 39.6 49.2 32.5 49.2 26.2C49.2 21.3 46.2 18 41.8 18C38.6 18 36 19.8 33 19.8C30 19.8 27.4 18 24.2 18Z"
            fill="#FFFFFF"
          />
          {/* Contorno azul luminoso deslocado envolvendo o dente (igual à logo original) */}
          <path
            d="M21.8 16.4C16.8 16.4 13.5 20.1 13.5 25.6C13.5 32.6 16.6 40.3 19.4 46.4C20.5 48.8 23.2 49.1 24.8 46.9L29.1 39.4C30.4 37.2 33.4 37.2 34.7 39.4L39.0 46.9C40.6 49.1 43.3 48.8 44.4 46.4C47.2 40.3 50.3 32.6 50.3 25.6C50.3 20.1 47.0 16.4 42.0 16.4C38.4 16.4 35.6 18.4 32.0 18.4C28.4 18.4 25.4 16.4 21.8 16.4Z"
            stroke="#4CC3FF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Tipografia ESSENCE com linha divisória igual à original */}
      <div className="flex flex-col">
        <span
          className={`text-[19px] font-medium tracking-[0.26em] leading-none ${
            isDark ? "text-white" : "text-[#061B2D]"
          }`}
        >
          ESSENCE
        </span>
        {showSubtitle && (
          <>
            <span
              aria-hidden="true"
              className={`my-1.5 h-[1px] w-full ${
                isDark ? "bg-white/45" : "bg-[#061B2D]/35"
              }`}
            />
            <span
              className={`text-[8.5px] font-semibold uppercase tracking-[0.14em] leading-none ${
                isDark ? "text-white/75" : "text-[#0A2942]/80"
              }`}
            >
              Clínica Odontológica e Estética
            </span>
          </>
        )}
      </div>
    </div>
  );
}
