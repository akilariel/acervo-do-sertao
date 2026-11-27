"use client";
import { useState } from "react";
import Link from "next/link";
import { livros } from "@/data/livros";
import LivroCard from "@/components/LivroCard";

export default function Livros() {
  const [busca, setBusca] = useState("");

  const livrosFiltrados = livros.filter((livro) =>
    `${livro.titulo} ${livro.autor}`.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div>
      <h1>Livros</h1>
      <input
        className="busca"
        placeholder="Buscar por título ou autor..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />
      <Link href="/livros/novo" className="botao">
        Novo livro
      </Link>
      <div className="lista">
        {livrosFiltrados.map((livro) => (
          <div key={livro.id} className="item">
            <LivroCard livro={livro} />
            <div className="acoes">
              <Link href={`/livros/${livro.id}/editar`} className="botao">
                Editar
              </Link>
            </div>
          </div>
        ))}
      </div>
      {livrosFiltrados.length === 0 && <p>Nenhum livro encontrado.</p>}
    </div>
  );
}
