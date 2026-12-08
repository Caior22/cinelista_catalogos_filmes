"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSql } from "@/lib/db";
import { validarTitulo } from "@/lib/validacao";

// Todas as consultas usam parâmetros (${...} no template do neon),
// então o valor nunca é colado direto no SQL -> sem SQL injection.

export async function criarTitulo(estadoAnterior, formData) {
  const { dados, erros, valores } = validarTitulo(formData);
  if (Object.keys(erros).length > 0) return { erros, valores };

  const sql = getSql();
  await sql`
    INSERT INTO titulos (nome, tipo, genero, ano, nota, assistido)
    VALUES (${dados.nome}, ${dados.tipo}, ${dados.genero}, ${dados.ano}, ${dados.nota}, ${dados.assistido})
  `;

  revalidatePath("/");
  redirect("/?aviso=criado");
}

// O id chega pelo .bind() feito na página de edição.
export async function editarTitulo(id, estadoAnterior, formData) {
  const { dados, erros, valores } = validarTitulo(formData);
  if (Object.keys(erros).length > 0) return { erros, valores };

  const sql = getSql();
  await sql`
    UPDATE titulos
       SET nome = ${dados.nome},
           tipo = ${dados.tipo},
           genero = ${dados.genero},
           ano = ${dados.ano},
           nota = ${dados.nota},
           assistido = ${dados.assistido}
     WHERE id = ${id}
  `;

  revalidatePath("/");
  redirect("/?aviso=editado");
}

export async function excluirTitulo(formData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;

  const sql = getSql();
  await sql`DELETE FROM titulos WHERE id = ${id}`;

  revalidatePath("/");
}

export async function alternarAssistido(formData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;

  const sql = getSql();
  await sql`UPDATE titulos SET assistido = NOT assistido WHERE id = ${id}`;

  revalidatePath("/");
}
