"use client";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { excluir, listar, salvar } from "@/lib/api";
import { useApp } from "@/store/useApp";
import { useRouter } from "next/navigation";
import { slugColecao } from "@/lib/colecoes";

export default function Categorias() {
  const user = useApp((s) => s.user);
  const router = useRouter();
  const queryClient = useQueryClient();
  const [nome, setNome] = useState("");

  const { data: categorias = [], isLoading } = useQuery({
    queryKey: ["categorias"],
    queryFn: () => listar("Categoria"),
  });

  const criar = useMutation({
    mutationFn: (dados) => salvar("Categoria", dados),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
      setNome("");
    },
  });

  const apagar = useMutation({
    mutationFn: (id) => excluir("Categoria", id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["categorias"] }),
  });

  function enviar(e) {
    e.preventDefault();
    if (!nome.trim()) return;
    criar.mutate({ nome });
  }

  return (
    <div>
      <h1>Categorias</h1>

      {user && (
        <form onSubmit={enviar} style={{ marginBottom: 28 }}>
          <input
            placeholder="Nome da categoria"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
          <button type="submit">Adicionar</button>
        </form>
      )}

      {isLoading && <p>Carregando...</p>}

      <div className="lista">
        {categorias.map((cat) => (
          <div
            key={cat.id}
            className="card"
            style={{ cursor: "pointer" }}
            onClick={() => router.push("/categorias/" + slugColecao(cat.nome))}
          >
            <h3>{cat.nome}</h3>
            {user && (
              <button className="perigo" onClick={(e) => {
                  e.stopPropagation();
                  apagar.mutate(cat.id);
                }}>
                Excluir
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
