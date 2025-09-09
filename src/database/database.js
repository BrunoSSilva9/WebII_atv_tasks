import fs from "node:fs/promises";

const DATABASE_PATH = new URL("db.json", import.meta.url);

export class Database {
  #database = {};

  constructor() {
    fs.readFile(DATABASE_PATH, "utf8")
      .then((data) => {
        this.#database = JSON.parse(data);
      })
      .catch(() => {
        this.#persist();
      });
  }

  #persist() {
    fs.writeFile(DATABASE_PATH, JSON.stringify(this.#database, null, 2));
  }

  insert(table, data) {
    if (Array.isArray(this.#database[table])) {
      this.#database[table].push(data);
    } else {
      this.#database[table] = [data];
    }
    this.#persist();
    return data;
  }

  selectAll(table, query) {
    const items = this.#database[table] ?? [];
    if (!query) return items;

    const q = String(query).toLowerCase();
    return items.filter((item) => {
      return (
        (item.title && item.title.toLowerCase().includes(q)) ||
        (item.description && item.description.toLowerCase().includes(q))
      );
    });
  }

  selectById(table, id) {
    const items = this.#database[table] ?? [];
    return items.find((item) => item.id === id);
  }

  update(table, id, newData) {
    const items = this.#database[table] ?? [];
    const index = items.findIndex((item) => item.id === id);

    if (index === -1) {
      return false;
    }

    items[index] = newData;
    this.#database[table] = items;
    this.#persist();
    return true;
  }

  delete(table, id) {
    const items = this.#database[table] ?? [];
    const index = items.findIndex((item) => item.id === id);

    if (index === -1) {
      return false;
    }

    items.splice(index, 1);
    this.#database[table] = items;
    this.#persist();
    return true;
  }
}
