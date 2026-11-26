import ListaDados from "@/components/ListaDados";
import { epocas } from "@/data/epocas";

export default function Epocas() {
  return (
    <ListaDados
      titulo="Épocas"
      itens={epocas}
      campos={["periodo", "descricao"]}
    />
  );
}
