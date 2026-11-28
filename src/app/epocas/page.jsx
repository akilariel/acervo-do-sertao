import ListaDados from "@/components/ListaDados";

export default function Epocas() {
  return (
    <ListaDados
      classe="Epoca"
      titulo="Épocas"
      campos={["periodo", "descricao"]}
    />
  );
}
