// Script to generate all fixtures (home and away)
// Usage: node scripts/generate-fixtures.js

require('dotenv').config();
const pool = require('../src/config/database');

async function generateFixtures() {
  try {
    // Get all players
    const playersResult = await pool.query('SELECT id, name FROM players ORDER BY id');
    const players = playersResult.rows;

    if (players.length < 2) {
      console.error('❌ Error: Need at least 2 players to generate fixtures');
      console.log('Current players:', players.length);
      process.exit(1);
    }

    console.log(`📋 Found ${players.length} players:`);
    players.forEach(p => console.log(`  - ${p.name}`));

    // Check if fixtures already exist
    const existingFixtures = await pool.query('SELECT COUNT(*) FROM fixtures');
    const count = parseInt(existingFixtures.rows[0].count);
    
    if (count > 0) {
      console.log(`\n⚠️  Warning: ${count} fixtures already exist`);
      console.log('This script will NOT delete existing fixtures');
      console.log('To regenerate, manually delete fixtures first:');
      console.log('  DELETE FROM fixtures;');
      process.exit(1);
    }

    // Generate all combinations (home and away)
    const fixtures = [];
    for (let i = 0; i < players.length; i++) {
      for (let j = 0; j < players.length; j++) {
        if (i !== j) {
          fixtures.push({
            home: players[i],
            away: players[j],
          });
        }
      }
    }

    console.log(`\n🔄 Generating ${fixtures.length} fixtures...`);

    // Insert all fixtures
    for (const fixture of fixtures) {
      await pool.query(
        'INSERT INTO fixtures (home_player_id, away_player_id) VALUES ($1, $2)',
        [fixture.home.id, fixture.away.id]
      );
    }

    console.log('✅ Fixtures generated successfully!');
    console.log(`\n📊 Total fixtures: ${fixtures.length}`);
    console.log(`   (${players.length} players × ${players.length - 1} opponents × 2 legs)`);
    console.log('\n🎮 Ready to play! Start adding scores via the app.');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error generating fixtures:', error.message);
    process.exit(1);
  }
}

generateFixtures();
