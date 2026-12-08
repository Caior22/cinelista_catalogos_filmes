import { GENEROS, TIPOS } from "./generos";

// Lê os campos do formulário e valida no servidor.
// Retorna { dados, erros, valores }:
//  - dados: valores já convertidos, prontos para o banco
//  - erros: mensagem por campo (vazio = tudo certo)
//  - valores: o que a pessoa digitou, para devolver ao formulário
export function validarTitulo(formData) {
  const valores = {
    nome: String(formData.get("nome") ?? "").trim(),
    tipo: String(formData.get("tipo") ?? ""),
    genero: String(formData.get("genero") ?? ""),
    ano: String(formData.get("ano") ?? "").trim(),
    nota: String(formData.get("nota") ?? "").trim().replace(",", "."),
    assistido: formData.get("assistido") === "on",
  };

  const erros = {};
  const anoMaximo = new Date().getFullYear() + 5;

  if (!valores.nome) erros.nome = "Informe o nome do título.";
  else if (valores.nome.length > 150) erros.nome = "O nome pode ter no máximo 150 caracteres.";

  if (!(valores.tipo in TIPOS)) erros.tipo = "Escolha Filme ou Série.";

  if (!valores.genero) erros.genero = "Escolha um gênero.";
  else if (!GENEROS.includes(valores.genero)) erros.genero = "Gênero inválido.";

  const ano = Number(valores.ano);
  if (!valores.ano) erros.ano = "Informe o ano.";
  else if (!Number.isInteger(ano) || ano < 1888 || ano > anoMaximo)
    erros.ano = `O ano deve estar entre 1888 e ${anoMaximo}.`;

  let nota = null;
  if (valores.nota !== "") {
    nota = Number(valores.nota);
    if (Number.isNaN(nota) || nota < 0 || nota > 10) erros.nota = "A nota deve ser de 0 a 10.";
    else nota = Math.round(nota * 10) / 10; // 1 casa decimal
  }

  return {
    dados: {
      nome: valores.nome,
      tipo: valores.tipo,
      genero: valores.genero,
      ano,
      nota,
      assistido: valores.assistido,
    },
    erros,
    valores,
  };
}
