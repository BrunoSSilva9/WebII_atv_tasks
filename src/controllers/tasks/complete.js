export function complete({ req, res, database }) {
  const { id } = req.params || {};

  if (!id) {
    return res
      .writeHead(400)
      .end(JSON.stringify({ error: "ID é obrigatório" }));
  }

  const task = database.selectById("tasks", id);
  if (!task) {
    return res
      .writeHead(404)
      .end(JSON.stringify({ error: "Task não encontrada" }));
  }

  const isComplete = Boolean(task.completed_at);
  const updated = {
    ...task,
    completed_at: isComplete ? null : new Date(),
    updated_at: new Date(),
  };

  database.update("tasks", id, updated);
  return res.writeHead(200).end(JSON.stringify(updated));
}
