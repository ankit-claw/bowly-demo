import Database from 'better-sqlite3';

const db = new Database('./data.db');
db.pragma('journal_mode = WAL');

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT,
    goal TEXT NOT NULL,
    calorieTarget INTEGER NOT NULL,
    proteinTarget INTEGER NOT NULL,
    carbsTarget INTEGER NOT NULL,
    fatTarget INTEGER NOT NULL,
    fiberTarget INTEGER NOT NULL,
    dietaryRestrictions TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  
  CREATE TABLE IF NOT EXISTS food_logs (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL,
    name TEXT NOT NULL,
    portion TEXT,
    calories INTEGER NOT NULL,
    protein REAL NOT NULL,
    carbs REAL NOT NULL,
    fat REAL NOT NULL,
    fiber REAL NOT NULL,
    photoUrl TEXT,
    mealType TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id)
  );
`);

export default db;
