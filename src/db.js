import Dexie from "dexie";

export const db = new Dexie("CalculoCaixaDB");

db.version(1).stores({
  registros: "++id, data, tipo, valor, descricao",
});
