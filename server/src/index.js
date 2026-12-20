require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { getDb } = require('./db/database');
const { seedDatabase } = require('./db/seed');
const quizRoutes = require('./routes/quizRoutes');
const experimentRoutes = require('./routes/experimentRoutes');

const app = express();
const PORT = Number(process.env.PORT) || 3001;

// Dukung satu atau beberapa origin dipisah koma di CORS_ORIGIN & rapikan trailing slash
const normalizeOrigin = (url) => String(url || '').trim().replace(/\/+$/, '');
const envOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map(normalizeOrigin)
  .filter(Boolean);
const vercelOrigins = [process.env.VERCEL_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL]
  .filter(Boolean)
  .map((host) => `https://${normalizeOrigin(host).replace(/^https?:\/\//, '')}`);
const allowedOrigins = Array.from(
  new Set([
    ...envOrigins,
    ...vercelOrigins,
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:5174',
  ])
);

// Inisialisasi SQLite & auto-seed bila tabel masih kosong
getDb();
const seedStatus = seedDatabase({ force: false });

app.use(
  cors((req, callback) => {
    const origin = req.get('origin');
    if (!origin) {
      return callback(null, { origin: true, credentials: false });
    }

    const normalized = normalizeOrigin(origin);
    let isSameOrigin = false;
    try {
      const originHost = new URL(normalized).host;
      const requestHost = req.get('x-forwarded-host') || req.get('host');
      isSameOrigin = Boolean(requestHost && originHost === requestHost.split(',')[0].trim());
    } catch {
      isSameOrigin = false;
    }

    if (isSameOrigin || allowedOrigins.includes(normalized)) {
      return callback(null, { origin: true, credentials: false });
    }

    const err = new Error(`Origin tidak diizinkan oleh CORS: ${origin}`);
    err.status = 403;
    return callback(err);
  })
);
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    service: 'CHEMIX Virtual Chemistry Laboratory API',
    database: 'sqlite',
    seededQuestions: seedStatus.total,
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/quiz', quizRoutes);
app.use('/api/experiments', experimentRoutes);

// 404 untuk endpoint API yang tidak ditemukan
app.use('/api/*', (_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint API tidak ditemukan.',
  });
});

// Error handler terpusat
app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  console.error('[CHEMIX API ERROR]', err.message);
  res.status(status).json({
    success: false,
    message: status < 500 ? err.message : 'Terjadi kesalahan internal pada server.',
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`CHEMIX Backend berjalan di http://localhost:${PORT}`);
    console.log(
      seedStatus.seeded
        ? `SQLite terhubung & di-seed dengan ${seedStatus.total} soal kuis.`
        : `SQLite terhubung (${seedStatus.total} soal kuis tersedia).`
    );
  });
}

module.exports = app;
