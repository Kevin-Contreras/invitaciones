import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { SITE_URL } from "@/lib/constants";
import "@/app/globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Boda de Arga & Nimas — 20 de Diciembre de 2026",
  description:
    "Con gran alegría en nuestros corazones, te invitamos a celebrar y presenciar la unión matrimonial de Arga Pradipta & Nimas Dyah Ayu Lestari el sábado 20 de diciembre de 2026.",
  keywords: [
    "boda",
    "matrimonio",
    "wedding",
    "Arga Pradipta",
    "Nimas Dyah Ayu Lestari",
    "invitacion digital",
    "2026",
    "#BodaArgaYNimas",
  ],
  authors: [{ name: "Arga & Nimas" }],
  creator: "Arga & Nimas",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/icon.png",
  },
  robots: {
    index: true,
    follow: false,
    googleBot: {
      index: true,
      follow: false,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Boda de Arga & Nimas — 20 de Diciembre de 2026",
    description:
      "Te invitamos a celebrar y compartir este día tan especial con nosotros. Sábado 20 de diciembre de 2026.",
    siteName: "Invitación de Boda Arga & Nimas",
    locale: "es_ES",
    images: [
      {
        url: `${SITE_URL}/images/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Boda de Arga Pradipta & Nimas Dyah Ayu Lestari",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Boda de Arga & Nimas — 20 de Diciembre de 2026",
    description:
      "Te invitamos a celebrar con nosotros nuestro matrimonio. Sábado 20 de diciembre de 2026.",
    images: [`${SITE_URL}/images/og-image.png`],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF8E7" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0A08" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
