// Script to list all players
// Usage: node scripts/list-players.js

require('dotenv').config();
const pool = require('../src/config/database');

async function listPlayers() {
  try {
    const result = await pool.query('SELECT * FROM players ORDER BY name');
    
    if (result.rows.length === 0) {
      console.log('📋 No players found');
      console.log('\n💡 Add players using:');
      console.log('   node scripts/add-player.js "Player Name"');
    } else {
      console.log(`📋 Players (${result.rows.length}):\n`);
      result.rows.forEach((player, index) => {
        console.log(`${index + 1}. ${player.name} (ID: ${player.id})`);
      });
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error listing players:', error.message);
    process.exit(1);
  }
}

listPlayers();
