"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NovoLivro() {
  const router = useRouter();
  const [form, setForm] = useState({
    titulo: "",
    autor: "",
    categoria: "",
    link: "",
    capa: "",
    descricao: "",
  });

  function alterar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function enviar(e) {
    e.preventDefault();
    // TODO: salvar no back-end quando a integração estiver pronta
    router.push("/livros");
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
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}
