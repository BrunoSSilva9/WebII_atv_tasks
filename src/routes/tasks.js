import { create } from "../controllers/tasks/create.js";
import { findAll } from "../controllers/tasks/findAll.js";
import { update } from "../controllers/tasks/update.js";
import { remove } from "../controllers/tasks/remove.js";
import { complete } from "../controllers/tasks/complete.js";

export const tasks = [
  {
    method: "POST",
    path: "/tasks/create",
    controller: ({ req, res, database }) => create({ req, res, database }),
  },
  {
    method: "GET",
    path: "/tasks/findAll",
    controller: ({ req, res, database }) => findAll({ req, res, database }),
  },
  {
    method: "PUT",
    path: "/tasks/update/:id",
    controller: ({ req, res, database }) => update({ req, res, database }),
  },
  {
    method: "DELETE",
    path: "/tasks/delete/:id",
    controller: ({ req, res, database }) => remove({ req, res, database }),
  },
  {
    method: "PATCH",
    path: "/tasks/updatePatch/:id/complete",
    controller: ({ req, res, database }) => complete({ req, res, database }),
  },
];
