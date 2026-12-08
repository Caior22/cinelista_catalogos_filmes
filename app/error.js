"use client";

// Tela de erro inesperado (ex.: banco fora do ar ou .env.local sem DATABASE_URL).
export default function Erro({ error, reset }) {
  return (
    <section className="mensagem">
      <span className="mensagem__codigo">Ops!</span>
      <h1>Algo deu errado</h1>
      <p>Não foi possível carregar os dados. Verifique a conexão com o banco e tente de novo.</p>
      {process.env.NODE_ENV === "development" && error?.message && (
        <pre className="mensagem__detalhe">{error.message}</pre>
      )}
      <button type="button" className="botao" onClick={() => reset()}>
        Tentar novamente
      </button>
    </section>
  );
}
