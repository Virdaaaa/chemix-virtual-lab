const { getDb } = require('../db/database');

function logExperiment({ labType, experimentKey, title, resultSummary }) {
  const db = getDb();

  if (!labType || !experimentKey || !title || !resultSummary) {
    const err = new Error('Data eksperimen belum lengkap.');
    err.status = 400;
    throw err;
  }

  const allowedTypes = ['mixing', 'litmus', 'changes'];
  if (!allowedTypes.includes(labType)) {
    const err = new Error('Jenis laboratorium tidak valid.');
    err.status = 400;
    throw err;
  }

  const info = db
    .prepare(
      `INSERT INTO experiment_logs (lab_type, experiment_key, title, result_summary)
       VALUES (?, ?, ?, ?)`
    )
    .run(
      String(labType),
      String(experimentKey).slice(0, 80),
      String(title).slice(0, 120),
      String(resultSummary).slice(0, 500)
    );

  return {
    id: Number(info.lastInsertRowid),
    labType,
    experimentKey,
    title,
    resultSummary,
    createdAt: new Date().toISOString(),
  };
}

function getExperimentHistory(limit = 15) {
  const db = getDb();
  const safeLimit = Math.min(Math.max(Number(limit) || 15, 1), 50);

  return db
    .prepare(
      `SELECT id, lab_type, experiment_key, title, result_summary, created_at
       FROM experiment_logs
       ORDER BY id DESC
       LIMIT ?`
    )
    .all(safeLimit)
    .map((row) => ({
      id: row.id,
      labType: row.lab_type,
      experimentKey: row.experiment_key,
      title: row.title,
      resultSummary: row.result_summary,
      createdAt: row.created_at,
    }));
}

module.exports = { logExperiment, getExperimentHistory };
