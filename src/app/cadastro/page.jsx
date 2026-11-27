"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Parse from "@/lib/parse";

export default function Cadastro() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  async function cadastrar(e) {
    e.preventDefault();
    try {
      const user = new Parse.User();
      user.set("username", email);
      user.set("email", email);
      user.set("password", senha);
      await user.signUp();
      router.push("/login");
    } catch {
      setErro("Não foi possível criar a conta. Tente outro e-mail.");
    }
  }

  return (
    <form onSubmit={cadastrar}>
      <h1>Criar conta</h1>
      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        required
      />
      {erro && <p className="erro">{erro}</p>}
      <button>Cadastrar</button>
      <Link href="/login">Já tenho conta</Link>
    </form>
  );
}
