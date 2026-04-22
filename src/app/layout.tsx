import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chamba.io - Conecta talento con oportunidades",
  description: "Plataforma inteligente para conectar profesionales con las mejores oportunidades laborales",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
