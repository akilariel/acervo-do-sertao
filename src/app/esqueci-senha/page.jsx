"use client";
import { useState } from "react";
import Link from "next/link";
import Parse from "@/lib/parse";

export default function EsqueciSenha() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [erro, setErro] = useState("");

  async function enviar(e) {
    e.preventDefault();
    setErro("");
    setMsg("");
    try {
      await Parse.User.requestPasswordReset(email);
      setMsg("Enviamos um e-mail com instruções para redefinir sua senha.");
    } catch {
      setErro("Não foi possível enviar o e-mail. Verifique o endereço.");
    }
  }

  return (
    <form onSubmit={enviar}>
      <h1>Esqueci minha senha</h1>
      <input
        type="email"
        placeholder="Seu e-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      {msg && <p>{msg}</p>}
      {erro && <p className="erro">{erro}</p>}
      <button>Enviar</button>
      <Link href="/login">Voltar ao login</Link>
    </form>
  );
}
