import Capa from "./Capa";

export default function LivroCard({ livro }) {
  return (
    <div className="card">
      <Capa livro={livro} />
      <h3>{livro.titulo}</h3>
      <p>{livro.autor}</p>
      <p>{livro.categoria}</p>
    </div>
  );
}
