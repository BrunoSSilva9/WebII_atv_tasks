export function remove({ req, res, database }) {
  const { id } = req.params;

  if (!id) {
    return res
      .writeHead(400)
      .end(JSON.stringify({ error: "ID é obrigatório" }));
  }

  const result = database.delete("tasks", id);

  if (!result) {
    return res
      .writeHead(404)
      .end(JSON.stringify({ error: "Task não encontrada" }));
  }

  return res
    .writeHead(200)
    .end(JSON.stringify({ message: "Task removids com sucesso" }));
}
