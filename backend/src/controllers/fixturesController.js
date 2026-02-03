const pool = require('../config/database');

// Get all fixtures with optional filters
const getAllFixtures = async (req, res) => {
  try {
    const { playerId, status } = req.query;
    
    let query = `
      SELECT 
        f.*,
        hp.name as home_player_name,
        ap.name as away_player_name
      FROM fixtures f
      JOIN players hp ON f.home_player_id = hp.id
      JOIN players ap ON f.away_player_id = ap.id
      WHERE 1=1
    `;
    
    const params = [];
    let paramCount = 1;

    // Filter by player
    if (playerId) {
      query += ` AND (f.home_player_id = $${paramCount} OR f.away_player_id = $${paramCount})`;
      params.push(parseInt(playerId));
      paramCount++;
    }

    // Filter by status
    if (status === 'completed') {
      query += ' AND f.is_completed = true';
    } else if (status === 'pending') {
      query += ' AND f.is_completed = false';
    }

    query += ' ORDER BY f.id';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching fixtures:', error);
    res.status(500).json({ error: 'Failed to fetch fixtures' });
  }
};

// Update fixture score
const updateFixtureScore = async (req, res) => {
  const { id } = req.params;
  const { home_score, away_score } = req.body;

  // Validate scores
  if (home_score === undefined || away_score === undefined) {
    return res.status(400).json({ error: 'Both home and away scores are required' });
  }

  if (home_score < 0 || away_score < 0) {
    return res.status(400).json({ error: 'Scores cannot be negative' });
  }

  try {
    const result = await pool.query(
      `UPDATE fixtures 
       SET home_score = $1, 
           away_score = $2, 
           is_completed = true, 
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $3 
       RETURNING *`,
      [home_score, away_score, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Fixture not found' });
    }

    // Fetch the updated fixture with player names
    const fixtureResult = await pool.query(
      `SELECT 
        f.*,
        hp.name as home_player_name,
        ap.name as away_player_name
      FROM fixtures f
      JOIN players hp ON f.home_player_id = hp.id
      JOIN players ap ON f.away_player_id = ap.id
      WHERE f.id = $1`,
      [id]
    );

    res.json(fixtureResult.rows[0]);
  } catch (error) {
    console.error('Error updating fixture:', error);
    res.status(500).json({ error: 'Failed to update fixture' });
  }
};

// Generate all fixtures (home and away) for all players
const generateFixtures = async (req, res) => {
  try {
    // Get all players
    const playersResult = await pool.query('SELECT id FROM players ORDER BY id');
    const players = playersResult.rows;

    if (players.length < 2) {
      return res.status(400).json({ error: 'Need at least 2 players to generate fixtures' });
    }

    // Check if fixtures already exist
    const existingFixtures = await pool.query('SELECT COUNT(*) FROM fixtures');
    if (parseInt(existingFixtures.rows[0].count) > 0) {
      return res.status(409).json({ error: 'Fixtures already exist' });
    }

    // Generate all combinations (home and away)
    const fixtures = [];
    for (let i = 0; i < players.length; i++) {
      for (let j = 0; j < players.length; j++) {
        if (i !== j) {
          fixtures.push({
            home_player_id: players[i].id,
            away_player_id: players[j].id,
          });
        }
      }
    }

    // Insert all fixtures
    const insertPromises = fixtures.map(fixture =>
      pool.query(
        'INSERT INTO fixtures (home_player_id, away_player_id) VALUES ($1, $2)',
        [fixture.home_player_id, fixture.away_player_id]
      )
    );

    await Promise.all(insertPromises);

    res.status(201).json({ 
      message: 'Fixtures generated successfully', 
      count: fixtures.length 
    });
  } catch (error) {
    console.error('Error generating fixtures:', error);
    res.status(500).json({ error: 'Failed to generate fixtures' });
  }
};

module.exports = {
  getAllFixtures,
  updateFixtureScore,
  generateFixtures,
};
