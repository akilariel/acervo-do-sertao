import Parse from "./parse";

export async function listar(classe) {
  const lista = await new Parse.Query(classe)
    .descending("createdAt")
    .limit(1000)
    .find();
  return lista.map((o) => ({ id: o.id, ...o.attributes }));
}

export async function buscar(classe, id) {
  const o = await new Parse.Query(classe).get(id);
  return { id: o.id, ...o.attributes };
}

export async function salvar(classe, dados) {
  const { id, ...campos } = dados;
  const o = new Parse.Object(classe);
  if (id) o.id = id;
  o.set(campos);
  await o.save();
}

export async function excluir(classe, id) {
  const o = new Parse.Object(classe);
  o.id = id;
  await o.destroy();
}
