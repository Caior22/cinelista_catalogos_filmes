import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <section className="mensagem">
      <span className="mensagem__codigo">404</span>
      <h1>Essa sessão não existe</h1>
      <p>O título ou a página que você procurou não foi encontrado.</p>
      <Link href="/" className="botao">
        Voltar para a lista
      </Link>
    </section>
  );
}
