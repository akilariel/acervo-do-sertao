"use client";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import Link from "next/link";
import { buscar } from "@/lib/api";
import Capa from "@/components/Capa";

export default function DetalheLivro() {
  const { id } = useParams();

  const { data: livro, isLoading } = useQuery({
    queryKey: ["livro", id],
    queryFn: () => buscar("Livro", id),
  });

  if (isLoading) return <p>Carregando...</p>;
  if (!livro) return <p>Livro não encontrado.</p>;

  return (
    <div>
      <Link href="/livros">← Voltar</Link>
      <article style={{ marginTop: 24, display: "flex", gap: 28, flexWrap: "wrap" }}>
        <div style={{ width: 200 }}>
          <Capa livro={livro} />
        </div>
        <div style={{ flex: 1, minWidth: 260 }}>
          <h1>{livro.titulo}</h1>
          <p><strong>Autor:</strong> {livro.autor}</p>
          <p><strong>Categoria:</strong> {livro.categoria}</p>
          {livro.descricao && <p>{livro.descricao}</p>}
          {livro.link && (
            <a href={livro.link} target="_blank" rel="noreferrer" className="botao">
              Ler online
            </a>
          )}
        </div>
      </article>
    </div>
  );
}
