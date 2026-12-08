"use client";

import { useActionState } from "react";
import Link from "next/link";
import { GENEROS, TIPOS } from "@/lib/generos";

// Formulário usado tanto para cadastrar quanto para editar.
// "acao" é a Server Action; "inicial" são os dados do título (na edição).
export default function FormTitulo({ acao, inicial = {}, textoBotao = "Salvar" }) {
  const [estado, formAction, pending] = useActionState(acao, null);

  // Se a validação falhar, o form volta com o que a pessoa digitou.
  const v = estado?.valores ?? {
    nome: inicial.nome ?? "",
    tipo: inicial.tipo ?? "filme",
    genero: inicial.genero ?? "",
    ano: inicial.ano ?? "",
    nota: inicial.nota ?? "",
    assistido: inicial.assistido ?? false,
  };
  const erros = estado?.erros ?? {};
  // A key força o React a recriar os campos com os valores devolvidos.
  const chave = JSON.stringify(v);

  return (
    <form action={formAction} className="formulario" noValidate key={chave}>
      <div className="campo">
        <label htmlFor="nome">Nome</label>
        <input
          id="nome"
          name="nome"
          type="text"
          maxLength={150}
          defaultValue={v.nome}
          placeholder="Ex.: Cidade de Deus"
          aria-invalid={!!erros.nome}
        />
        {erros.nome && <p className="erro">{erros.nome}</p>}
      </div>

      <fieldset className="campo">
        <legend>Tipo</legend>
        <div className="opcoes">
          {Object.entries(TIPOS).map(([valor, rotulo]) => (
            <label key={valor} className="opcao">
              <input type="radio" name="tipo" value={valor} defaultChecked={v.tipo === valor} />
              <span>{rotulo}</span>
            </label>
          ))}
        </div>
        {erros.tipo && <p className="erro">{erros.tipo}</p>}
      </fieldset>

      <div className="linha">
        <div className="campo">
          <label htmlFor="genero">Gênero</label>
          <select id="genero" name="genero" defaultValue={v.genero} aria-invalid={!!erros.genero}>
            <option value="">Selecione...</option>
            {GENEROS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          {erros.genero && <p className="erro">{erros.genero}</p>}
        </div>

        <div className="campo">
          <label htmlFor="ano">Ano</label>
          <input
            id="ano"
            name="ano"
            type="number"
            inputMode="numeric"
            defaultValue={v.ano}
            placeholder="2024"
            aria-invalid={!!erros.ano}
          />
          {erros.ano && <p className="erro">{erros.ano}</p>}
        </div>

        <div className="campo">
          <label htmlFor="nota">
            Nota <small>(0 a 10, opcional)</small>
          </label>
          <input
            id="nota"
            name="nota"
            type="number"
            step="0.1"
            min="0"
            max="10"
            defaultValue={v.nota === null ? "" : v.nota}
            placeholder="8,5"
            aria-invalid={!!erros.nota}
          />
          {erros.nota && <p className="erro">{erros.nota}</p>}
        </div>
      </div>

      <label className="caixa">
        <input type="checkbox" name="assistido" defaultChecked={v.assistido} />
        <span>Já assisti</span>
      </label>

      <div className="formulario__botoes">
        <Link href="/" className="botao botao--claro">
          Cancelar
        </Link>
        <button type="submit" className="botao" disabled={pending}>
          {pending ? "Salvando..." : textoBotao}
        </button>
      </div>
    </form>
  );
}
