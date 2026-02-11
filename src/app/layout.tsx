import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Upload de Imagem",
  description: "Aplicação simples para upload de imagens",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}
