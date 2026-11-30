"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { listar } from "@/lib/api";
import { normalizar, slugColecao, tituloColecao } from "@/lib/colecoes";

import LivroCard from "@/components/LivroCard";

export default function Detalhe() {
  const { slug } = useParams();

  const { data: livros = [], isLoading } = useQuery({
    queryKey: ["livros"],
    queryFn: () => listar("Livro"),
  });

  const { data: itens = [] } = useQuery({
    queryKey: ["Categoria"],
    queryFn: () => listar("Categoria"),
  });

  const item = itens.find((i) => slugColecao(i.nome) === slug);
  const livrosFiltrados = livros.filter(
    (livro) => slugColecao(livro.categoria || "") === slug
  );

  return (
    <div>
      <Link href="/categorias">← Voltar para Categorias</Link>
      <h1>{item ? item.nome : tituloColecao(slug)}</h1>
      {item && item.periodo && <p>{item.periodo}</p>}
      {item && item.descricao && <p className="descricao">{item.descricao}</p>}
      {isLoading && <p>Carregando...</p>}
      <div className="lista">
        {livrosFiltrados.map((livro) => (
          <LivroCard key={livro.id} livro={livro} />
        ))}
      </div>
      {!isLoading && livrosFiltrados.length === 0 && (
        <p>Em breve: ainda não há obras aqui.</p>
      )}
    </div>
  );
}
