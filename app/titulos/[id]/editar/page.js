import Link from "next/link";
import { notFound } from "next/navigation";
import { getSql } from "@/lib/db";
import FormTitulo from "@/components/FormTitulo";
import { IconeVoltar } from "@/components/Icones";
import { editarTitulo } from "@/app/actions";

export const metadata = { title: "Editar título — CineLista" };

// Rota dinâmica: /titulos/:id/editar
export default async function EditarTitulo({ params }) {
  const { id } = await params;
  const idNumero = Number(id);
  if (!Number.isInteger(idNumero) || idNumero <= 0) notFound();

  const sql = getSql();
  const [titulo] = await sql`
    SELECT id, nome, tipo, genero, ano, nota, assistido
      FROM titulos
     WHERE id = ${idNumero}
  `;
  if (!titulo) notFound();

  // .bind() "prende" o id na Server Action
  const acao = editarTitulo.bind(null, titulo.id);

  return (
    <section className="painel">
      <Link href="/" className="voltar">
        <IconeVoltar /> Voltar para a lista
      </Link>
      <h1>Editar título</h1>
      <p className="painel__sub">{titulo.nome}</p>
      <FormTitulo acao={acao} inicial={titulo} textoBotao="Salvar alterações" />
    </section>
  );
}
