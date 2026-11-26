import ListaDados from "@/components/ListaDados";
import { autores } from "@/data/autores";

export default function Autores() {
  return (
    <ListaDados
      titulo="Autores"
      itens={autores}
      campos={["nacionalidade", "nascimento", "bio"]}
    />
  );
}
