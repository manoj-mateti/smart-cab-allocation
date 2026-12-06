const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

// Liveness: the process is up.
router.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

// Readiness: the process can serve traffic (database connected).
router.get('/ready', (req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({ status: dbReady ? 'ready' : 'not ready' });
});

module.exports = router;
