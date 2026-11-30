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
  title: "Mis XV Años — Valeria Contreras — 20 de Diciembre de 2026",
  description:
    "Te invito con gran alegría a celebrar mis XV años este sábado 20 de diciembre de 2026 en Ciudad de México.",
  keywords: [
    "XV años",
    "quinceañera",
    "mis quince",
    "Valeria Contreras",
    "invitacion digital",
    "2026",
    "#MisXVAñosValeria",
  ],
  authors: [{ name: "Valeria Contreras" }],
  creator: "Valeria Contreras",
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
    title: "Mis XV Años — Valeria Contreras",
    description:
      "Acompáñame a celebrar mis XV años en una noche mágica e inolvidable. Sábado 20 de diciembre de 2026.",
    siteName: "Invitación XV Años Valeria",
    locale: "es_ES",
    images: [
      {
        url: `${SITE_URL}/images/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Mis XV Años — Valeria Contreras",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mis XV Años — Valeria Contreras",
    description:
      "Te invito con gran cariño a celebrar mis XV años este 20 de diciembre de 2026.",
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
