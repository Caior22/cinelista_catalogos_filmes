import Link from "next/link";
import FormTitulo from "@/components/FormTitulo";
import { IconeVoltar } from "@/components/Icones";
import { criarTitulo } from "@/app/actions";

export const metadata = { title: "Novo título — CineLista" };

export default function NovoTitulo() {
  return (
    <section className="painel">
      <Link href="/" className="voltar">
        <IconeVoltar /> Voltar para a lista
      </Link>
      <h1>Novo título</h1>
      <p className="painel__sub">Adicione um filme ou série ao seu catálogo.</p>
      <FormTitulo acao={criarTitulo} textoBotao="Adicionar" />
    </section>
  );
}
