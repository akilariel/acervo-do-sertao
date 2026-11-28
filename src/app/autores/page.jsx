import ListaDados from "@/components/ListaDados";

export default function Autores() {
  return (
    <ListaDados
      classe="Autor"
      titulo="Autores"
      campos={["nacionalidade", "nascimento", "bio"]}
    />
  );
}
