import Link from "next/link";
import { alternarAssistido } from "@/app/actions";
import { CORES_GENERO, TIPOS } from "@/lib/generos";
import ConfirmarExclusao from "./ConfirmarExclusao";
import { IconeCheck, IconeLapis, IconeOlho } from "./Icones";

// Cada título aparece como um "ingresso de cinema".
export default function IngressoTitulo({ titulo }) {
  const nota = titulo.nota === null ? null : Number(titulo.nota);
  const cor = CORES_GENERO[titulo.genero] ?? "#5b6770";
  // Iniciais do nome para o "pôster" (ex.: Cidade de Deus -> CD)
  const iniciais = titulo.nome
    .split(/\s+/)
    .filter((p) => p.length > 2 || /^[A-ZÀ-Ú0-9]/.test(p))
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");

  return (
    <li
      className={`ingresso ${titulo.assistido ? "ingresso--visto" : ""}`}
      style={{ "--cor-genero": cor }}
    >
      <div className="ingresso__poster" aria-hidden="true">
        <span>{iniciais || "?"}</span>
      </div>

      <div className="ingresso__canhoto">
        <span className="ingresso__rotulo">Ano</span>
        <span className="ingresso__ano">{titulo.ano}</span>
        <span className={`selo selo--${titulo.tipo}`}>{TIPOS[titulo.tipo]}</span>
      </div>

      <div className="ingresso__corpo">
        <span className="ingresso__numero">Nº {String(titulo.id).padStart(4, "0")}</span>
        <h2 className="ingresso__nome">{titulo.nome}</h2>
        <p className="ingresso__info">
          <span className="genero">{titulo.genero}</span>
          <span className="ponto">•</span>
          {titulo.assistido ? "Já assisti" : "Quero assistir"}
        </p>

        <div className="ingresso__acoes">
          <form action={alternarAssistido}>
            <input type="hidden" name="id" value={titulo.id} />
            <button
              type="submit"
              className={`acao ${titulo.assistido ? "acao--ativa" : ""}`}
              title={titulo.assistido ? "Desmarcar como assistido" : "Marcar como assistido"}
            >
              {titulo.assistido ? <IconeCheck /> : <IconeOlho />}
              {titulo.assistido ? "Assistido" : "Marcar assistido"}
            </button>
          </form>

          <Link href={`/titulos/${titulo.id}/editar`} className="acao">
            <IconeLapis />
            Editar
          </Link>

          <ConfirmarExclusao id={titulo.id} nome={titulo.nome} />
        </div>
      </div>

      <div className="ingresso__nota" title="Nota de 0 a 10">
        {nota === null ? (
          <span className="carimbo carimbo--vazio">sem nota</span>
        ) : (
          <span className="carimbo">
            <strong>{nota.toFixed(1).replace(".", ",")}</strong>
            <small>/10</small>
          </span>
        )}
      </div>
    </li>
  );
}
