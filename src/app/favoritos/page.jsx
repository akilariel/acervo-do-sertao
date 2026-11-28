"use client";
import { useQuery } from "@tanstack/react-query";
import { listar } from "@/lib/api";
import { useApp } from "@/store/useApp";
import LivroCard from "@/components/LivroCard";

export default function Favoritos() {
  const favoritos = useApp((s) => s.favoritos);

  const { data: livros = [], isLoading } = useQuery({
    queryKey: ["livros"],
    queryFn: () => listar("Livro"),
  });

  const lista = livros.filter((l) => favoritos.includes(l.id));

  return (
    <div>
      <h1>Favoritos</h1>
      {isLoading && <p>Carregando...</p>}
      {lista.length === 0 && !isLoading && (
        <p>Você ainda não favoritou nenhum livro.</p>
      )}
      <div className="lista">
        {lista.map((livro) => (
          <LivroCard key={livro.id} livro={livro} />
        ))}
      </div>
    </div>
  );
}
