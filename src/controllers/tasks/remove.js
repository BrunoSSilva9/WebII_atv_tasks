export function remove({ req, res, database }) {
  const { id } = req.params || {};

  if (!id) {
    return res.writeHead(400).end(JSON.stringify({ error: "ID é obrigatório" }));
  }

  const existing = database.selectById("tasks", id);
  if (!existing) {
    return res.writeHead(404).end(JSON.stringify({ error: "Task não encontrada" }));
  }

  const result = database.delete("tasks", id);
  if (!result) {
    return res.writeHead(500).end(JSON.stringify({ error: "Erro ao remover task" }));
  }

  return res.writeHead(200).end(JSON.stringify({ message: "Task removida com sucesso" }));
}
