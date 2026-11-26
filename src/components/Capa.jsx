"use client";
import { useState } from "react";

// Se a capa não carregar, mostra uma capa colorida com o título
export default function Capa({ livro }) {
  const [erro, setErro] = useState(false);

  if (livro.capa && !erro) {
    return (
      <img
        src={livro.capa}
        alt={`Capa de ${livro.titulo}`}
        className="capa"
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setErro(true)}
      />
    );
  }

  const cor = `hsl(${(livro.titulo?.length * 47) % 360}, 35%, 32%)`;

  return (
    <div className="capa capa-texto" style={{ background: cor }}>
      <strong>{livro.titulo}</strong>
      <span>{livro.autor}</span>
    </div>
  );
}
