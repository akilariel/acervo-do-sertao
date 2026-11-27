import ListaDados from "@/components/ListaDados";
import { colecoes } from "@/data/colecoes";

export default function Colecoes() {
  return (
    <ListaDados
      titulo="Coleções"
      itens={colecoes}
      campos={["descricao"]}
    />
  );
}
