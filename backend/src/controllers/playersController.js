const pool = require('../config/database');

// Get all players
const getAllPlayers = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM players ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching players:', error);
    res.status(500).json({ error: 'Failed to fetch players' });
  }
};

// Add a new player
const addPlayer = async (req, res) => {
  const { name } = req.body;

  if (!name || name.trim() === '') {
    return res.status(400).json({ error: 'Player name is required' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO players (name) VALUES ($1) RETURNING *',
      [name.trim()]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === '23505') { // Unique violation
      return res.status(409).json({ error: 'Player already exists' });
    }
    console.error('Error adding player:', error);
    res.status(500).json({ error: 'Failed to add player' });
  }
};

module.exports = {
  getAllPlayers,
  addPlayer,
};
