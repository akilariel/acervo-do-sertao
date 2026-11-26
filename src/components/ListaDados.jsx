export default function ListaDados({ titulo, itens = [], campos = [] }) {
  return (
    <div>
      <h1>{titulo}</h1>
      <div className="lista">
        {itens.map((item) => (
          <div key={item.nome} className="card">
            <h3>{item.nome}</h3>
            {campos.map((campo) =>
              item[campo] ? <p key={campo}>{item[campo]}</p> : null
            )}
          </div>
        ))}
      </div>
      {itens.length === 0 && <p>Nenhum registro encontrado.</p>}
    </div>
  );
}
