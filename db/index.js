import * as SQLite from "expo-sqlite";

let db;

export const initDb = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync("todolist.db");
  }
};

export const initTasksTable = async () => {
  await initDb();
  await db.execAsync(`
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            localId TEXT,
            value TEXT
        )
        `);
};

export const getTasks = async () => {
  await initDb();
  const result = await db.getAllAsync("SELECT * FROM tasks;");
  return result;
};

export const addTask = async (localId, value) => {
  await initDb();
  await db.runAsync("INSERT INTO tasks (localId, value) VALUES (?, ?);", [
    localId,
    value,
  ]);
};

export const deleteTask = async (localId) => {
  await initDb();
  await db.runAsync("DELETE FROM tasks WHERE localId = ?;", [localId]);
};
