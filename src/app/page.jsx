import Link from "next/link";

export default function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Acervo do Sertão</h1>
        <p>
          Livros do sertão, da caatinga e da memória nordestina.
          Obras de domínio público para ler sem pagar nada.
        </p>
        <Link href="/livros" className="botao">
          Ver o acervo
        </Link>
      </section>

      <h2>Em breve</h2>
      <p>Os livros em destaque vão aparecer aqui.</p>
    </div>
  );
}
