import Providers from "./providers";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "Acervo do Sertão",
  description: "Literatura nordestina e livros de domínio público",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <footer className="rodape">
            Acervo do Sertão — literatura do Nordeste, livre para todos.
          </footer>
        </Providers>
      </body>
    </html>
  );
}
