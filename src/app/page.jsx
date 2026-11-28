"use client";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { listar } from "@/lib/api";
import LivroCard from "@/components/LivroCard";

export default function Home() {
  const { data: livros = [] } = useQuery({
    queryKey: ["livros"],
    queryFn: () => listar("Livro"),
  });

  const destaques = livros.slice(0, 6);

  return (
    <div>
      <section className="hero">
        <h1>Acervo do Sertão</h1>
        <p>
          Livros do sertão, da caatinga e da memória nordestina.
          Obras de domínio público para ler sem pagar nada.
        </p>
        <Link href="/livros" className="botao">
          Ver o acervo
        </Link>
      </section>

      <h2>Em destaque</h2>
      <div className="lista">
        {destaques.map((livro) => (
          <LivroCard key={livro.id} livro={livro} />
        ))}
      </div>
    </div>
  );
}
