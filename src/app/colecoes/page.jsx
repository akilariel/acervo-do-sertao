"use client";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { listar } from "@/lib/api";
import { slugColecao } from "@/lib/colecoes";

export default function Colecoes() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["Colecao"],
    queryFn: () => listar("Colecao"),
  });

  if (isLoading) return <p>Carregando...</p>;

  return (
    <div>
      <h1>Coleções</h1>
      <div className="lista">
        {data.map((item) => (
          <Link
            key={item.id}
            href={"/colecoes/" + slugColecao(item.nome)}
            style={{ textDecoration: "none", color: "inherit", display: "block" }}
          >
            <div className="card" style={{ cursor: "pointer" }}>
              <h3>{item.nome}</h3>
              {item.descricao && <p>{item.descricao}</p>}
            </div>
          </Link>
        ))}
      </div>
      {data.length === 0 && <p>Nenhum registro encontrado.</p>}
    </div>
  );
}
