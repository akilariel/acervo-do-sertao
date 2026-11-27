import Link from "next/link";

export default function Navbar() {
  return (
    <header className="topo">
      <Link href="/">Acervo do Sertão</Link>
      <Link href="/livros">Livros</Link>
      <Link href="/autores">Autores</Link>
      <Link href="/epocas">Épocas</Link>
      <Link href="/colecoes">Coleções</Link>
    </header>
  );
}
