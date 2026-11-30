import { normalizar } from "./colecoes";

// A chave é o nome da época sem acento, minúsculo e com hífen: "Pré-Modernismo" -> "pre-modernismo"
const AUTORES = {
  "romantismo-sertanejo": ["Castro Alves", "José de Alencar", "Franklin Távora"],
  "pre-modernismo": ["Euclides da Cunha", "Augusto dos Anjos"],
  "romance-de-30": [
    "Graciliano Ramos",
    "Rachel de Queiroz",
    "José Lins do Rego",
    "José Américo de Almeida",
  ],
  "literatura-de-cordel": ["Leandro Gomes de Barros"],
};

export function autoresDaEpoca(slug) {
  return (AUTORES[slug] || []).map(normalizar);
}
