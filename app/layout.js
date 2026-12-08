import Link from "next/link";
import { IconeClaquete, IconeMais } from "@/components/Icones";
import "./globals.css";

export const metadata = {
  title: "CineLista — catálogo de filmes e séries",
  description: "Mini catálogo de filmes e séries feito com Next.js e NeonDB.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="topo">
          <div className="container topo__conteudo">
            <Link href="/" className="marca">
              <span className="marca__icone">
                <IconeClaquete width={22} height={22} />
              </span>
              <span>
                Cine<em>Lista</em>
              </span>
            </Link>
            <Link href="/titulos/novo" className="botao">
              <IconeMais />
              Novo título
            </Link>
          </div>
        </header>

        <main className="container principal">{children}</main>

        <footer className="rodape">
          <div className="container">CineLista · Prova prática de Web III · Next.js + NeonDB</div>
        </footer>
      </body>
    </html>
  );
}
