"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { salvar } from "@/lib/api";

export default function NovoLivro() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    titulo: "",
    autor: "",
    categoria: "",
    link: "",
    capa: "",
    descricao: "",
  });
  const [erro, setErro] = useState("");

  const criar = useMutation({
    mutationFn: (dados) => salvar("Livro", dados),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["livros"] });
      router.push("/livros");
    },
    onError: () => setErro("Não foi possível salvar o livro."),
  });

  function alterar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function enviar(e) {
    e.preventDefault();
    criar.mutate(form);
  }

  return (
    <div>
      <h1>Novo livro</h1>
      <form onSubmit={enviar}>
        <input name="titulo" placeholder="Título" value={form.titulo} onChange={alterar} required />
        <input name="autor" placeholder="Autor" value={form.autor} onChange={alterar} required />
        <input name="categoria" placeholder="Categoria" value={form.categoria} onChange={alterar} />
        <input name="link" placeholder="Link para leitura" value={form.link} onChange={alterar} />
        <input name="capa" placeholder="URL da capa" value={form.capa} onChange={alterar} />
        <textarea name="descricao" placeholder="Descrição" value={form.descricao} onChange={alterar} rows={4} />
        {erro && <p className="erro">{erro}</p>}
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}
