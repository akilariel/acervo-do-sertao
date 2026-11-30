"use client";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { listar } from "@/lib/api";
import { slugColecao } from "@/lib/colecoes";

const CAMPOS = ["periodo","descricao"];

export default function Pagina() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["Epoca"],
    queryFn: () => listar("Epoca"),
  });

  if (isLoading) return <p>Carregando...</p>;

  return (
    <div>
      <h1>Épocas</h1>
      <div className="lista">
        {data.map((item) => (
          <Link
            key={item.id}
            href={"/epocas/" + slugColecao(item.nome)}
            style={{ textDecoration: "none", color: "inherit", display: "block" }}
          >
            <div className="card" style={{ cursor: "pointer" }}>
              <h3>{item.nome}</h3>
              {CAMPOS.map((campo) =>
                item[campo] ? <p key={campo}>{item[campo]}</p> : null
              )}
            </div>
          </Link>
        ))}
      </div>
      {data.length === 0 && <p>Nenhum registro encontrado.</p>}
    </div>
  );
}
