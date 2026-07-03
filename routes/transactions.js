const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.promise().query('SELECT * FROM transactions ORDER BY date DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const [rows] = await pool.promise().query('SELECT * FROM transactions WHERE id = ?', [id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  const { description, amount, date, category, type } = req.body;
  try {
    const [result] = await pool.promise().query(
      'INSERT INTO transactions (description, amount, date, category, type) VALUES (?, ?, ?, ?, ?)',
      [description, amount, date, category, type]
    );
    const [rows] = await pool.promise().query('SELECT * FROM transactions WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  const id = req.params.id;
  const { description, amount, date, category, type } = req.body;
  try {
    const [result] = await pool.promise().query(
      'UPDATE transactions SET description = ?, amount = ?, date = ?, category = ?, type = ? WHERE id = ?',
      [description, amount, date, category, type, id]
    );
    if (!result.affectedRows) return res.status(404).json({ error: 'Not found' });
    const [rows] = await pool.promise().query('SELECT * FROM transactions WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const [result] = await pool.promise().query('DELETE FROM transactions WHERE id = ?', [id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
