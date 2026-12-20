const { getDb } = require('../db/database');

function getQuestions({ category, limit = 20 } = {}) {
  const db = getDb();
  const safeLimit = Math.min(Math.max(Number(limit) || 20, 1), 50);

  let questions;
  if (category && category !== 'semua') {
    questions = db
      .prepare(
        `SELECT id, category, difficulty, question_text
         FROM quiz_questions
         WHERE category = ?
         ORDER BY id ASC
         LIMIT ?`
      )
      .all(category, safeLimit);
  } else {
    questions = db
      .prepare(
        `SELECT id, category, difficulty, question_text
         FROM quiz_questions
         ORDER BY id ASC
         LIMIT ?`
      )
      .all(safeLimit);
  }

  const getOptionsStmt = db.prepare(
    `SELECT option_key, option_text
     FROM quiz_options
     WHERE question_id = ?
     ORDER BY option_key ASC`
  );

  return questions.map((q) => ({
    id: q.id,
    category: q.category,
    difficulty: q.difficulty,
    questionText: q.question_text,
    options: getOptionsStmt.all(q.id).map((opt) => ({
      key: opt.option_key,
      text: opt.option_text,
    })),
  }));
}

function checkAnswer(questionId, selectedKey) {
  const db = getDb();
  const idNum = Number(questionId);
  const key = String(selectedKey || '').toUpperCase().trim();

  const question = db
    .prepare(
      `SELECT id, question_text, correct_option_key, explanation
       FROM quiz_questions
       WHERE id = ?`
    )
    .get(idNum);

  if (!question) {
    return null;
  }

  const correct = question.correct_option_key === key;
  return {
    questionId: question.id,
    selectedKey: key,
    correctOptionKey: question.correct_option_key,
    correct,
    explanation: question.explanation,
  };
}

function submitQuiz({ playerName = 'Peneliti Muda', category = 'semua', answers = [] }) {
  const db = getDb();

  if (!Array.isArray(answers) || answers.length === 0) {
    const err = new Error('Daftar jawaban tidak boleh kosong.');
    err.status = 400;
    throw err;
  }

  const questionStmt = db.prepare(
    `SELECT id, question_text, category, correct_option_key, explanation
     FROM quiz_questions
     WHERE id = ?`
  );

  const optionStmt = db.prepare(
    `SELECT option_key, option_text
     FROM quiz_options
     WHERE question_id = ?`
  );

  const evaluated = [];
  let correctCount = 0;

  for (const item of answers) {
    const q = questionStmt.get(Number(item.questionId));
    if (!q) continue;

    const selectedKey = String(item.selectedKey || '').toUpperCase().trim();
    const isCorrect = q.correct_option_key === selectedKey;
    if (isCorrect) correctCount += 1;

    const opts = optionStmt.all(q.id);
    const optionMap = Object.fromEntries(opts.map((o) => [o.option_key, o.option_text]));

    evaluated.push({
      questionId: q.id,
      questionText: q.question_text,
      category: q.category,
      selectedKey,
      selectedText: optionMap[selectedKey] || '-',
      correctOptionKey: q.correct_option_key,
      correctOptionText: optionMap[q.correct_option_key] || '-',
      correct: isCorrect,
      explanation: q.explanation,
    });
  }

  if (evaluated.length === 0) {
    const err = new Error('Tidak ada soal valid yang dapat dinilai.');
    err.status = 400;
    throw err;
  }

  const totalQuestions = evaluated.length;
  const score = Math.round((correctCount / totalQuestions) * 100);
  const cleanName = String(playerName || 'Peneliti Muda').trim().slice(0, 60) || 'Peneliti Muda';

  const insertResult = db
    .prepare(
      `INSERT INTO quiz_results (player_name, category, total_questions, correct_answers, score, answers_json)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(cleanName, category, totalQuestions, correctCount, score, JSON.stringify(evaluated));

  return {
    id: Number(insertResult.lastInsertRowid),
    playerName: cleanName,
    category,
    totalQuestions,
    correctAnswers: correctCount,
    score,
    review: evaluated,
    createdAt: new Date().toISOString(),
  };
}

function getRecentResults(limit = 10) {
  const db = getDb();
  const safeLimit = Math.min(Math.max(Number(limit) || 10, 1), 50);

  return db
    .prepare(
      `SELECT id, player_name, category, total_questions, correct_answers, score, created_at
       FROM quiz_results
       ORDER BY id DESC
       LIMIT ?`
    )
    .all(safeLimit)
    .map((row) => ({
      id: row.id,
      playerName: row.player_name,
      category: row.category,
      totalQuestions: row.total_questions,
      correctAnswers: row.correct_answers,
      score: row.score,
      createdAt: row.created_at,
    }));
}

function clearAllResults() {
  const db = getDb();
  const info = db.prepare('DELETE FROM quiz_results').run();
  return {
    deletedCount: Number(info.changes || 0),
  };
}

module.exports = {
  getQuestions,
  checkAnswer,
  submitQuiz,
  getRecentResults,
  clearAllResults,
};
