"use client";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { listar } from "@/lib/api";

export default function Autores() {
  const { data: autores = [], isLoading } = useQuery({
    queryKey: ["Autor"],
    queryFn: () => listar("Autor"),
  });

  if (isLoading) return <p>Carregando...</p>;

  return (
    <div>
      <h1>Autores</h1>
      <div className="lista">
        {autores.map((autor) => (
          <div key={autor.id} className="card">
            <h3>{autor.nome}</h3>
            <p>{autor.nacionalidade}</p>
            <p>{autor.nascimento}</p>
            <p>{autor.bio}</p>
            <Link href={`/autores/${autor.id}`}>Ver obras</Link>
          </div>
        ))}
      </div>
      {autores.length === 0 && <p>Nenhum registro encontrado.</p>}
    </div>
  );
}
