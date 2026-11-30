"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { listar } from "@/lib/api";
import { autoresDaColecao, normalizar, tituloColecao } from "@/lib/colecoes";
import LivroCard from "@/components/LivroCard";

export default function ColecaoLivros() {
  const { slug } = useParams();

  const { data: livros = [], isLoading } = useQuery({
    queryKey: ["livros"],
    queryFn: () => listar("Livro"),
  });

  const autores = autoresDaColecao(slug);
  const livrosDaColecao = livros.filter((livro) =>
    autores.includes(normalizar(livro.autor))
  );

  return (
    <div>
      <Link href="/colecoes">← Voltar para Coleções</Link>
      <h1>{tituloColecao(slug)}</h1>
      {isLoading && <p>Carregando...</p>}
      <div className="lista">
        {livrosDaColecao.map((livro) => (
          <LivroCard key={livro.id} livro={livro} />
        ))}
      </div>
      {!isLoading && livrosDaColecao.length === 0 && (
        <p>Em breve: ainda não há obras nesta coleção.</p>
      )}
    </div>
  );
}
