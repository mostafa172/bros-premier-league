// Simple script to add a player via command line
// Usage: node scripts/add-player.js "Player Name"

require('dotenv').config();
const pool = require('../src/config/database');

const playerName = process.argv[2];

if (!playerName) {
  console.error('❌ Error: Please provide a player name');
  console.log('Usage: node scripts/add-player.js "Player Name"');
  process.exit(1);
}

async function addPlayer() {
  try {
    const result = await pool.query(
      'INSERT INTO players (name) VALUES ($1) RETURNING *',
      [playerName]
    );
    
    console.log('✅ Player added successfully!');
    console.log('ID:', result.rows[0].id);
    console.log('Name:', result.rows[0].name);
    console.log('\n💡 Tip: Run generate-fixtures.js to create matches for this player');
    
    process.exit(0);
  } catch (error) {
    if (error.code === '23505') {
      console.error('❌ Error: Player already exists');
    } else {
      console.error('❌ Error adding player:', error.message);
    }
    process.exit(1);
  }
}

addPlayer();
