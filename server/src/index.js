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
const envOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map(normalizeOrigin)
  .filter(Boolean);
const allowedOrigins = Array.from(
  new Set([...envOrigins, 'http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:5174'])
);

// Inisialisasi SQLite & auto-seed bila tabel masih kosong
getDb();
const seedStatus = seedDatabase({ force: false });

app.use(
  cors({
    origin(origin, callback) {
      // Izinkan request tanpa origin (curl, health check, server-to-server) atau yang terdaftar
      if (!origin || allowedOrigins.includes(normalizeOrigin(origin))) {
        return callback(null, true);
      }
      return callback(new Error(`Origin tidak diizinkan oleh CORS: ${origin}`));
    },
    credentials: false,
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
