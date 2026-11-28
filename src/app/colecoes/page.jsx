import ListaDados from "@/components/ListaDados";

export default function Colecoes() {
  return (
    <ListaDados
      classe="Colecao"
      titulo="Coleções"
      campos={["descricao"]}
    />
  );
}
