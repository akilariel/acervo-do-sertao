"use client";
import { useState } from "react";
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
      <div className="lista">
        {livrosFiltrados.map((livro) => (
          <LivroCard key={livro.id} livro={livro} />
        ))}
      </div>
      {livrosFiltrados.length === 0 && <p>Nenhum livro encontrado.</p>}
    </div>
  );
}
