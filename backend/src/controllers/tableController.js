const pool = require('../config/database');

// Calculate head-to-head record between two players
const calculateHeadToHead = async (player1Id, player2Id) => {
  const result = await pool.query(
    `SELECT 
      home_player_id,
      away_player_id,
      home_score,
      away_score
    FROM fixtures
    WHERE is_completed = true
      AND ((home_player_id = $1 AND away_player_id = $2) 
        OR (home_player_id = $2 AND away_player_id = $1))`,
    [player1Id, player2Id]
  );

  let player1Points = 0;
  let player1GoalDiff = 0;

  result.rows.forEach(match => {
    if (match.home_player_id === player1Id) {
      const diff = match.home_score - match.away_score;
      player1GoalDiff += diff;
      if (diff > 0) player1Points += 3;
      else if (diff === 0) player1Points += 1;
    } else {
      const diff = match.away_score - match.home_score;
      player1GoalDiff += diff;
      if (diff > 0) player1Points += 3;
      else if (diff === 0) player1Points += 1;
    }
  });

  return { points: player1Points, goalDiff: player1GoalDiff };
};

// Get league table with sophisticated ranking
const getLeagueTable = async (req, res) => {
  try {
    // Get all players
    const playersResult = await pool.query('SELECT id, name FROM players ORDER BY id');
    const players = playersResult.rows;

    // Calculate stats for each player
    const tableData = await Promise.all(
      players.map(async (player) => {
        // Get all completed matches for this player
        const matchesResult = await pool.query(
          `SELECT 
            home_player_id,
            away_player_id,
            home_score,
            away_score
          FROM fixtures
          WHERE is_completed = true
            AND (home_player_id = $1 OR away_player_id = $1)`,
          [player.id]
        );

        let wins = 0;
        let draws = 0;
        let losses = 0;
        let goalsFor = 0;
        let goalsAgainst = 0;

        matchesResult.rows.forEach(match => {
          if (match.home_player_id === player.id) {
            goalsFor += match.home_score;
            goalsAgainst += match.away_score;
            if (match.home_score > match.away_score) wins++;
            else if (match.home_score === match.away_score) draws++;
            else losses++;
          } else {
            goalsFor += match.away_score;
            goalsAgainst += match.home_score;
            if (match.away_score > match.home_score) wins++;
            else if (match.away_score === match.home_score) draws++;
            else losses++;
          }
        });

        const played = wins + draws + losses;
        const points = wins * 3 + draws;
        const goalDifference = goalsFor - goalsAgainst;

        return {
          id: player.id,
          name: player.name,
          played,
          wins,
          draws,
          losses,
          goalsFor,
          goalsAgainst,
          goalDifference,
          points,
        };
      })
    );

    // Sort with sophisticated ranking logic
    // 1. Points (desc)
    // 2. Goal Difference (desc)
    // 3. Head-to-Head (if tied on points & GD)
    // 4. Goals For (desc)
    // 5. Goals Against (asc)
    
    const sortedTable = await sortTableWithHeadToHead(tableData);

    // Add position/rank
    sortedTable.forEach((team, index) => {
      team.position = index + 1;
    });

    res.json(sortedTable);
  } catch (error) {
    console.error('Error fetching league table:', error);
    res.status(500).json({ error: 'Failed to fetch league table' });
  }
};

// Advanced sorting with head-to-head tiebreaker
async function sortTableWithHeadToHead(teams) {
  // First, group teams by points and goal difference
  const grouped = {};
  
  teams.forEach(team => {
    const key = `${team.points}_${team.goalDifference}`;
    if (!grouped[key]) {
      grouped[key] = [];
    }
    grouped[key].push(team);
  });

  // Sort each group by head-to-head if there are 2+ teams
  const sortedGroups = await Promise.all(
    Object.entries(grouped).map(async ([key, group]) => {
      if (group.length === 1) {
        return group;
      } else if (group.length === 2) {
        // For 2 teams, calculate head-to-head
        const h2h = await calculateHeadToHead(group[0].id, group[1].id);
        
        if (h2h.points > 0) {
          // Player 1 won head-to-head
          return [group[0], group[1]];
        } else if (h2h.points === 0 && h2h.goalDiff === 0) {
          // Equal head-to-head, use goals for then goals against
          return group.sort((a, b) => {
            if (a.goalsFor !== b.goalsFor) return b.goalsFor - a.goalsFor;
            return a.goalsAgainst - b.goalsAgainst;
          });
        } else {
          // Player 2 won head-to-head
          return [group[1], group[0]];
        }
      } else {
        // For 3+ teams, it's more complex - use mini-league
        // For simplicity, fall back to goals for then goals against
        return group.sort((a, b) => {
          if (a.goalsFor !== b.goalsFor) return b.goalsFor - a.goalsFor;
          return a.goalsAgainst - b.goalsAgainst;
        });
      }
    })
  );

  // Sort groups by points and goal difference, then flatten
  const sortedKeys = Object.keys(grouped).sort((a, b) => {
    const [pointsA, gdA] = a.split('_').map(Number);
    const [pointsB, gdB] = b.split('_').map(Number);
    
    if (pointsA !== pointsB) return pointsB - pointsA;
    return gdB - gdA;
  });

  const result = [];
  sortedKeys.forEach(key => {
    const groupIndex = Object.keys(grouped).indexOf(key);
    result.push(...sortedGroups[groupIndex]);
  });

  return result;
}

module.exports = {
  getLeagueTable,
};
