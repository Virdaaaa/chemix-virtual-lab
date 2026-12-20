const express = require('express');
const quizController = require('../controllers/quizController');

const router = express.Router();

router.get('/questions', quizController.listQuestions);
router.post('/check-answer', quizController.validateAnswer);
router.post('/submit', quizController.submit);
router.get('/results', quizController.listResults);
router.delete('/results', quizController.clearResults);

module.exports = router;
