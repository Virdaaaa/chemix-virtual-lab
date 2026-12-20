const express = require('express');
const experimentController = require('../controllers/experimentController');

const router = express.Router();

router.post('/log', experimentController.createLog);
router.get('/history', experimentController.listHistory);

module.exports = router;
