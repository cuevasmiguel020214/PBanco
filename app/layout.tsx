/**
 * app/layout.tsx
 * Layout raíz de la aplicación Next.js.
 * - Carga las fuentes Inter (UI) y JetBrains Mono (números de tarjeta)
 * - Importa los estilos globales (globals.css)
 * - Define metadata SEO (título y descripción)
 * - Envuelve toda la app con <html> y <body> con tema oscuro
 */
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Fuente principal para la interfaz — moderna y legible
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",   // Variable CSS accesible globalmente
  display: "swap",            // Evita FOIT (Flash of Invisible Text)
});

// Fuente monoespaciada para números de tarjeta de crédito
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains", // Variable CSS accesible globalmente
  display: "swap",
});

// Metadata SEO de la aplicación
export const metadata: Metadata = {
  title: "Simulador de Crédito - Banco X",
  description: "Proyecto Octavo Semestre - Ingeniería en Sistemas",
};

// Layout raíz — envuelve todas las páginas de la app
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Se inyectan las variables CSS de las fuentes y se configura idioma español
    <html lang="es" className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      {/* Fondo oscuro premium con selección azul */}
      <body className="min-h-full bg-[var(--bg-deep)] text-white selection:bg-blue-500/30">
        {/* El children es tu página page.tsx */}
        {children}
      </body>
    </html>
  );
}