const quizService = require('../services/quizService');

function listQuestions(req, res, next) {
  try {
    const { category, limit } = req.query;
    const questions = quizService.getQuestions({ category, limit });
    res.json({ success: true, data: questions });
  } catch (err) {
    next(err);
  }
}

function validateAnswer(req, res, next) {
  try {
    const { questionId, selectedKey } = req.body || {};
    if (!questionId || !selectedKey) {
      return res.status(400).json({
        success: false,
        message: 'questionId dan selectedKey wajib dikirim.',
      });
    }

    const result = quizService.checkAnswer(questionId, selectedKey);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Soal tidak ditemukan.',
      });
    }

    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

function submit(req, res, next) {
  try {
    const result = quizService.submitQuiz(req.body || {});
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

function listResults(req, res, next) {
  try {
    const results = quizService.getRecentResults(req.query.limit);
    res.json({ success: true, data: results });
  } catch (err) {
    next(err);
  }
}

function clearResults(req, res, next) {
  try {
    const confirmed =
      req.query.confirm === 'true' || Boolean(req.body && req.body.confirm === true);

    if (!confirmed) {
      return res.status(400).json({
        success: false,
        message: 'Konfirmasi penghapusan diperlukan (confirm=true).',
      });
    }

    const summary = quizService.clearAllResults();
    res.json({ success: true, data: summary });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listQuestions,
  validateAnswer,
  submit,
  listResults,
  clearResults,
};
