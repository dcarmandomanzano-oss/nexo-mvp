import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEXO — Conexiones, talentos y oportunidades",
  description:
    "Las conexiones correctas pueden cambiarlo todo. Plataforma social de conexiones, talentos y oportunidades económicas.",
  manifest: "/nexo-mvp/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "NEXO",
  },
  icons: {
    icon: [
      { url: "/nexo-mvp/icon.svg", type: "image/svg+xml" },
      { url: "/nexo-mvp/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/nexo-mvp/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0D12",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${jakarta.variable} ${mono.variable} dark`}>
      <body className="font-sans bg-nexo-bg text-nexo-text min-h-screen selection:bg-nexo-accent/30 selection:text-nexo-text">
        {children}
      </body>
    </html>
  );
}
