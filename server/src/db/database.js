const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const configuredPath =
  process.env.DB_PATH ||
  (process.env.VERCEL ? path.join(os.tmpdir(), 'chemix.sqlite') : './data/chemix.sqlite');
const dbPath = path.isAbsolute(configuredPath)
  ? configuredPath
  : path.resolve(__dirname, '..', '..', configuredPath);

let dbInstance = null;

function getDb() {
  if (dbInstance) {
    return dbInstance;
  }

  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  dbInstance = new DatabaseSync(dbPath);
  dbInstance.exec('PRAGMA foreign_keys = ON;');
  dbInstance.exec('PRAGMA journal_mode = WAL;');

  const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  dbInstance.exec(schemaSql);

  return dbInstance;
}

function getDbPath() {
  return dbPath;
}

module.exports = { getDb, getDbPath };
