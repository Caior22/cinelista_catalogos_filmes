"use client";

import { useRef } from "react";
import { useFormStatus } from "react-dom";
import { excluirTitulo } from "@/app/actions";
import { IconeLixeira } from "./Icones";

function BotaoConfirmar() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="botao botao--perigo" disabled={pending}>
      {pending ? "Excluindo..." : "Sim, excluir"}
    </button>
  );
}

// Botão de excluir + janela de confirmação (<dialog> nativo do HTML).
export default function ConfirmarExclusao({ id, nome }) {
  const dialogRef = useRef(null);

  return (
    <>
      <button
        type="button"
        className="acao acao--perigo"
        onClick={() => dialogRef.current?.showModal()}
      >
        <IconeLixeira />
        Excluir
      </button>

      <dialog ref={dialogRef} className="dialogo">
        <h3>Excluir título?</h3>
        <p>
          <strong>{nome}</strong> será removido da sua lista. Essa ação não pode ser desfeita.
        </p>
        <form action={excluirTitulo} className="dialogo__botoes">
          <input type="hidden" name="id" value={id} />
          <button
            type="button"
            className="botao botao--claro"
            onClick={() => dialogRef.current?.close()}
          >
            Cancelar
          </button>
          <BotaoConfirmar />
        </form>
      </dialog>
    </>
  );
}
