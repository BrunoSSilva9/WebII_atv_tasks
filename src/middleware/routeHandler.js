import { routes } from "../routes/index.js";
import { Database } from "../database/database.js";

const database = new Database();

function matchRoute(routePath, urlPath) {
  const routeParts = routePath.split("/").filter(Boolean);
  const urlParts = urlPath.split("/").filter(Boolean);
  if (routeParts.length !== urlParts.length) return null;

  const params = {};
  for (let i = 0; i < routeParts.length; i++) {
    const rp = routeParts[i];
    const up = urlParts[i];
    if (rp.startsWith(":")) {
      params[rp.slice(1)] = up;
    } else if (rp !== up) {
      return null;
    }
  }
  return params;
}

export function routeHandler(req, res) {
  const [url] = req.url.split("?");
  for (const route of routes) {
    if (route.method !== req.method) continue;
    const params = matchRoute(route.path, url);
    if (params === null) continue;

    req.params = params;
    return route.controller({ req, res, database });
  }

  return res
    .writeHead(404)
    .end(JSON.stringify({ error: "Rota não encontrada" }));
}
