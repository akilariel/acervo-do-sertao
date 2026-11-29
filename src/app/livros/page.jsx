"use client";
import { useState } from "react";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { excluir, listar } from "@/lib/api";
import { useApp } from "@/store/useApp";
import LivroCard from "@/components/LivroCard";

export default function Livros() {
  const user = useApp((s) => s.user);
  const queryClient = useQueryClient();
  const [busca, setBusca] = useState("");

  const { data: livros = [], isLoading } = useQuery({
    queryKey: ["livros"],
    queryFn: () => listar("Livro"),
  });

  const apagar = useMutation({
    mutationFn: (id) => excluir("Livro", id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["livros"] }),
  });

  // Tira acentos e maiúsculas: "sertao" encontra "Sertões", "romance" encontra "Romance de 30"
  const normalizar = (texto = "") =>
    texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const livrosFiltrados = livros.filter((livro) =>
    normalizar(
      [livro.titulo, livro.autor, livro.categoria, livro.descricao].join(" ")
    ).includes(normalizar(busca.trim()))
  );

  return (
    <div>
      <h1>Livros</h1>
      <input
        className="busca"
        placeholder="Buscar por título, autor, categoria ou descrição..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />
      {user && (
        <Link href="/livros/novo" className="botao">
          Novo livro
        </Link>
      )}
      {isLoading && <p>Carregando...</p>}
      <div className="lista">
        {livrosFiltrados.map((livro) => (
          <div key={livro.id} className="item">
            <LivroCard livro={livro} />
            {user && (
              <div className="acoes">
                <Link href={`/livros/${livro.id}/editar`} className="botao">
                  Editar
                </Link>
                <button
                  className="perigo"
                  onClick={() => apagar.mutate(livro.id)}
                >
                  Excluir
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
      {!isLoading && livrosFiltrados.length === 0 && (
        <p>Nenhum livro encontrado.</p>
      )}
    </div>
  );
}
