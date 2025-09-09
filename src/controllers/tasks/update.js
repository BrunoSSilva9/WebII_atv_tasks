export function update({ req, res, database }) {
  const { id } = req.params || {};
  const { title, description } = req.body || {};

  if (!id) {
    return res
      .writeHead(400)
      .end(JSON.stringify({ error: "ID é obrigatório" }));
  }

  const existing = database.selectById("tasks", id);
  if (!existing) {
    return res
      .writeHead(404)
      .end(JSON.stringify({ error: "Task não encontrada" }));
  }

  const updated = {
    ...existing,
    title: title ?? existing.title,
    description: description ?? existing.description,
    updated_at: new Date(),
  };

  database.update("tasks", id, updated);
  return res.writeHead(200).end(JSON.stringify(updated));
}
