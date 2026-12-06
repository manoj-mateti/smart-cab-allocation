const express = require('express');
const cors = require('cors');
const config = require('./config');

const app = express();

app.use(cors({ origin: config.clientOrigin }));
app.use(express.json());

app.use('/health', require('./routes/health'));

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

module.exports = app;
