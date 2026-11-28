"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { buscar, salvar } from "@/lib/api";

export default function EditarLivro() {
  const { id } = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [form, setForm] = useState(null);
  const [erro, setErro] = useState("");

  const { data: livro } = useQuery({
    queryKey: ["livro", id],
    queryFn: () => buscar("Livro", id),
  });

  useEffect(() => {
    if (livro) setForm(livro);
  }, [livro]);

  const atualizar = useMutation({
    mutationFn: (dados) => salvar("Livro", dados),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["livros"] });
      queryClient.invalidateQueries({ queryKey: ["livro", id] });
      router.push(`/livros/${id}`);
    },
    onError: () => setErro("Não foi possível atualizar."),
  });

  function alterar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function enviar(e) {
    e.preventDefault();
    atualizar.mutate(form);
  }

  if (!form) return <p>Carregando...</p>;

  return (
    <div>
      <h1>Editar livro</h1>
      <form onSubmit={enviar}>
        <input name="titulo" placeholder="Título" value={form.titulo || ""} onChange={alterar} required />
        <input name="autor" placeholder="Autor" value={form.autor || ""} onChange={alterar} required />
        <input name="categoria" placeholder="Categoria" value={form.categoria || ""} onChange={alterar} />
        <input name="link" placeholder="Link para leitura" value={form.link || ""} onChange={alterar} />
        <input name="capa" placeholder="URL da capa" value={form.capa || ""} onChange={alterar} />
        <textarea name="descricao" placeholder="Descrição" value={form.descricao || ""} onChange={alterar} rows={4} />
        {erro && <p className="erro">{erro}</p>}
        <button type="submit">Salvar alterações</button>
      </form>
    </div>
  );
}
