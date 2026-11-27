require('dotenv').config();
const express = require('express');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname)); // serve index.html, style.css, script.js

// ── Health check ─────────────────────────────
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', db: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'error', db: err.message });
  }
});

// ── Counter klik ─────────────────────────────
app.get('/api/clicks', async (req, res) => {
  const [rows] = await pool.query('SELECT total FROM clicks WHERE id = 1');
  res.json({ total: rows[0]?.total ?? 0 });
});

app.post('/api/clicks', async (req, res) => {
  await pool.query('UPDATE clicks SET total = total + 1 WHERE id = 1');
  const [rows] = await pool.query('SELECT total FROM clicks WHERE id = 1');
  res.json({ total: rows[0].total });
});

// ── Buku tamu ────────────────────────────────
app.get('/api/messages', async (req, res) => {
  const [rows] = await pool.query(
    'SELECT * FROM messages ORDER BY created_at DESC LIMIT 50'
  );
  res.json(rows);
});

app.post('/api/messages', async (req, res) => {
  const { nama, pesan } = req.body || {};
  if (!nama?.trim() || !pesan?.trim()) {
    return res.status(400).json({ error: 'Nama & pesan wajib diisi' });
  }
  const [result] = await pool.query(
    'INSERT INTO messages (nama, pesan) VALUES (?, ?)',
    [nama.trim(), pesan.trim()]
  );
  const [rows] = await pool.query('SELECT * FROM messages WHERE id = ?', [result.insertId]);
  res.status(201).json(rows[0]);
});

app.listen(PORT, () => {
  console.log(`✅ Server jalan di http://localhost:${PORT}`);
});