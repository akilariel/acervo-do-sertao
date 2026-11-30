// Quais autores pertencem a cada coleção.
// A chave é o nome do card sem acento, minúsculo e com hífen: "Acervo Baiano" -> "acervo-baiano"
const AUTORES = {
  "acervo-baiano": ["Castro Alves", "Euclides da Cunha"],
  "acervo-cearense": ["José de Alencar", "Rachel de Queiroz"],
  "acervo-pernambucano": ["Franklin Távora"],
  "acervo-sergipano": [],
  "acervo-maranhense": [],
  "acervo-paraibano": [
    "Augusto dos Anjos",
    "José Américo de Almeida",
    "José Lins do Rego",
    "Leandro Gomes de Barros",
  ],
  "acervo-alagoano": ["Graciliano Ramos"],
};

export function normalizar(texto = "") {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function slugColecao(nome = "") {
  return normalizar(nome)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function autoresDaColecao(slug) {
  return (AUTORES[slug] || []).map(normalizar);
}

export function tituloColecao(slug = "") {
  return slug
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}
