const experimentService = require('../services/experimentService');

function createLog(req, res, next) {
  try {
    const saved = experimentService.logExperiment(req.body || {});
    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    next(err);
  }
}

function listHistory(req, res, next) {
  try {
    const history = experimentService.getExperimentHistory(req.query.limit);
    res.json({ success: true, data: history });
  } catch (err) {
    next(err);
  }
}

module.exports = { createLog, listHistory };
