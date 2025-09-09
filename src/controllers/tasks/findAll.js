export function findAll({ req, res, database }) {
  const [_, qs] = req.url.split("?");
  const params = new URLSearchParams(qs);
  const q = params.get("q");

  const tasks = database.selectAll("tasks", q);
  return res.writeHead(200).end(JSON.stringify(tasks));
}
