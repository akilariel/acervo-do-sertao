"use client";
import { useQuery } from "@tanstack/react-query";
import { listar } from "@/lib/api";

export default function ListaDados({ classe, titulo, campos = [] }) {
  const { data = [], isLoading } = useQuery({
    queryKey: [classe],
    queryFn: () => listar(classe),
  });

  if (isLoading) return <p>Carregando...</p>;

  return (
    <div>
      <h1>{titulo}</h1>
      <div className="lista">
        {data.map((item) => (
          <div key={item.id} className="card">
            <h3>{item.nome}</h3>
            {campos.map((campo) =>
              item[campo] ? <p key={campo}>{item[campo]}</p> : null
            )}
          </div>
        ))}
      </div>
      {data.length === 0 && <p>Nenhum registro encontrado.</p>}
    </div>
  );
}
