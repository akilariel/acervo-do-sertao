"use client";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import Link from "next/link";
import { buscar, listar } from "@/lib/api";
import LivroCard from "@/components/LivroCard";

export default function DetalheAutor() {
  const { id } = useParams();

  const { data: autor, isLoading } = useQuery({
    queryKey: ["autor", id],
    queryFn: () => buscar("Autor", id),
  });

  const { data: livros = [] } = useQuery({
    queryKey: ["livros"],
    queryFn: () => listar("Livro"),
  });

  if (isLoading) return <p>Carregando...</p>;
  if (!autor) return <p>Autor não encontrado.</p>;

  const obras = livros.filter((l) => l.autor === autor.nome);

  return (
    <div>
      <Link href="/autores">← Voltar</Link>
      <h1>{autor.nome}</h1>
      <p><strong>Nacionalidade:</strong> {autor.nacionalidade}</p>
      <p><strong>Nascimento:</strong> {autor.nascimento}</p>
      <p className="descricao">{autor.bio}</p>

      <h2>Obras do autor</h2>
      {obras.length === 0 && <p>Nenhum livro encontrado.</p>}
      <div className="lista">
        {obras.map((livro) => (
          <LivroCard key={livro.id} livro={livro} />
        ))}
      </div>
    </div>
  );
}
