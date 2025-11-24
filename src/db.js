import fs from 'fs';

const dbPath = './db.json';

export function initDB() {
  if (!fs.existsSync(dbPath)) {
    const initialData = { todos: [] };
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
    console.log(' Database initialized.');
  }
}

export function readDB() {
  try {
    const data = fs.readFileSync(dbPath, 'utf-8');
    if (!data) return { todos: [] };
    const parsed = JSON.parse(data);
    return parsed.todos ? parsed : { todos: [] };
  } catch {
    return { todos: [] };
  }
}

export function writeDB(db) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}