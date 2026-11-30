"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { listar } from "@/lib/api";
import { normalizar, slugColecao, tituloColecao } from "@/lib/colecoes";
import { autoresDaEpoca } from "@/lib/epocas";
import LivroCard from "@/components/LivroCard";

export default function Detalhe() {
  const { slug } = useParams();

  const { data: livros = [], isLoading } = useQuery({
    queryKey: ["livros"],
    queryFn: () => listar("Livro"),
  });

  const { data: itens = [] } = useQuery({
    queryKey: ["Epoca"],
    queryFn: () => listar("Epoca"),
  });

  const item = itens.find((i) => slugColecao(i.nome) === slug);
  const autores = autoresDaEpoca(slug);
  const livrosFiltrados = livros.filter((livro) =>
    autores.includes(normalizar(livro.autor))
  );

  return (
    <div>
      <Link href="/epocas">← Voltar para Épocas</Link>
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
