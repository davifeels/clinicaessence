import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cinzel } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-essence-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "ESSENCE — Clínica Odontológica e Estética | Jardim Roriz, Planaltina-DF",
  description:
    "ESSENCE Clínica Odontológica e Estética no Jardim Roriz, Planaltina-DF. Implantes dentários, lentes e facetas, ortodontia, clareamento dental, harmonização facial e estética.",
  keywords: [
    "Clínica odontológica em Planaltina DF",
    "Dentista Jardim Roriz Planaltina DF",
    "Clínica estética Planaltina DF",
    "Implantes dentários Planaltina",
    "Lentes e facetas Planaltina DF",
    "Harmonização facial Planaltina",
    "ESSENCE Clínica Odontológica e Estética",
  ],
  openGraph: {
    title: "ESSENCE — Clínica Odontológica e Estética | Planaltina-DF",
    description:
      "Odontologia e estética com cuidado personalizado, tecnologia e excelência em cada detalhe no Jardim Roriz, Planaltina-DF.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${plusJakarta.variable} ${cinzel.variable}`}>
      <body>{children}</body>
    </html>
  );
}
