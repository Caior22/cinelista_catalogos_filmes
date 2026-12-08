import Link from "next/link";
import { getSql } from "@/lib/db";
import IngressoTitulo from "@/components/IngressoTitulo";
import { IconeBusca } from "@/components/Icones";

const FILTROS = [
  { valor: "", rotulo: "Todos" },
  { valor: "filme", rotulo: "Filmes" },
  { valor: "serie", rotulo: "Séries" },
];

const AVISOS = {
  criado: "Título adicionado à lista!",
  editado: "Alterações salvas!",
};

// Monta o link do filtro mantendo a busca atual na URL.
function linkFiltro(tipo, busca) {
  const params = new URLSearchParams();
  if (tipo) params.set("tipo", tipo);
  if (busca) params.set("busca", busca);
  const qs = params.toString();
  return qs ? `/?${qs}` : "/";
}

// Server Component: busca os dados direto no banco.
export default async function Home({ searchParams }) {
  const { tipo = "", busca = "", aviso = "" } = await searchParams;

  const tipoFiltro = tipo === "filme" || tipo === "serie" ? tipo : null;
  const termo = busca.trim() ? `%${busca.trim()}%` : null;

  const sql = getSql();

  const [titulos, [stats]] = await Promise.all([
    sql`
      SELECT id, nome, tipo, genero, ano, nota, assistido
        FROM titulos
       WHERE (${tipoFiltro}::text IS NULL OR tipo = ${tipoFiltro})
         AND (${termo}::text IS NULL OR nome ILIKE ${termo})
       ORDER BY criado_em DESC, id DESC
    `,
    sql`
      SELECT COUNT(*)::int                                  AS total,
             COUNT(*) FILTER (WHERE tipo = 'filme')::int    AS filmes,
             COUNT(*) FILTER (WHERE tipo = 'serie')::int    AS series,
             COUNT(*) FILTER (WHERE assistido)::int         AS assistidos,
             ROUND(AVG(nota), 1)                            AS media
        FROM titulos
    `,
  ]);

  const media = stats.media === null ? "–" : String(stats.media).replace(".", ",");
  const tipoAtual = tipoFiltro ?? "";
  const pct = stats.total ? Math.round((stats.assistidos / stats.total) * 100) : 0;
  const contagens = { "": stats.total, filme: stats.filmes, serie: stats.series };

  return (
    <>
      <section className="capa">
        <div className="capa__texto">
          <p className="capa__sobretitulo">Sua sessão particular</p>
          <h1>
            O que você já viu <span>e o que ainda vai ver.</span>
          </h1>
          <p className="capa__descricao">
            Guarde seus filmes e séries, dê notas e acompanhe o que falta assistir.
          </p>
        </div>

        <div className="progresso" aria-label={`${pct}% da lista assistida`}>
          <div className="progresso__topo">
            <span>Progresso da lista</span>
            <strong>{pct}%</strong>
          </div>
          <div className="progresso__barra">
            <span style={{ width: `${pct}%` }} />
          </div>
          <p>
            {stats.assistidos} de {stats.total} {stats.total === 1 ? "título assistido" : "títulos assistidos"}
          </p>
        </div>
      </section>

      {AVISOS[aviso] && <p className="aviso">{AVISOS[aviso]}</p>}

      <dl className="placar">
        <div>
          <dt>Títulos</dt>
          <dd>{stats.total}</dd>
        </div>
        <div>
          <dt>Filmes</dt>
          <dd>{stats.filmes}</dd>
        </div>
        <div>
          <dt>Séries</dt>
          <dd>{stats.series}</dd>
        </div>
        <div>
          <dt>Assistidos</dt>
          <dd>{stats.assistidos}</dd>
        </div>
        <div className="placar__destaque">
          <dt>Nota média</dt>
          <dd>
            {media}
            <small> ★</small>
          </dd>
        </div>
      </dl>

      <div className="ferramentas">
        <nav className="abas" aria-label="Filtrar por tipo">
          {FILTROS.map((f) => (
            <Link
              key={f.rotulo}
              href={linkFiltro(f.valor, busca)}
              className={`aba ${tipoAtual === f.valor ? "aba--ativa" : ""}`}
              aria-current={tipoAtual === f.valor ? "page" : undefined}
            >
              {f.rotulo}
              <span className="aba__qtd">{contagens[f.valor]}</span>
            </Link>
          ))}
        </nav>

        {/* Formulário GET: a busca vai para a URL (?busca=...) */}
        <form className="busca" action="/" method="get" role="search">
          {tipoAtual && <input type="hidden" name="tipo" value={tipoAtual} />}
          <IconeBusca />
          <input
            type="search"
            name="busca"
            defaultValue={busca}
            placeholder="Buscar pelo nome..."
            aria-label="Buscar pelo nome"
          />
          <button type="submit" className="botao botao--pequeno">
            Buscar
          </button>
        </form>
      </div>

      {titulos.length === 0 ? (
        <div className="vazio">
          {busca || tipoFiltro ? (
            <>
              <p>Nenhum título encontrado com esse filtro.</p>
              <Link href="/" className="botao botao--claro">
                Limpar filtros
              </Link>
            </>
          ) : (
            <>
              <p>Sua lista ainda está vazia.</p>
              <Link href="/titulos/novo" className="botao">
                Adicionar o primeiro título
              </Link>
            </>
          )}
        </div>
      ) : (
        <>
          <p className="contagem">
            {titulos.length} {titulos.length === 1 ? "título" : "títulos"}
            {busca && <> para “{busca}”</>}
          </p>
          <ul className="lista">
            {titulos.map((t) => (
              <IngressoTitulo key={t.id} titulo={t} />
            ))}
          </ul>
        </>
      )}
    </>
  );
}
