import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Clínica Girassol | Cuidado e saúde em Luanda",
  description: "Conheça a Clínica Girassol. Informação, localização e contactos num só lugar.",
  openGraph: {
    title: "Clínica Girassol",
    description: "Cuidado e saúde em Luanda.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-AO">
      <body>
        <div className="topline"><div className="container topline-inner"><span>Atendimento 24 horas</span><a href="tel:+244226698000">+244 226 698 000</a></div></div>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
