import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { getPlayers, getFixtures, updateFixtureScore } from '../services/api';
import Filters from './Filters';
import FixtureCard from './FixtureCard';
import ScoreModal from './ScoreModal';

const Fixtures = () => {
  const [players, setPlayers] = useState([]);
  const [fixtures, setFixtures] = useState([]);
  const [filteredFixtures, setFilteredFixtures] = useState([]);
  const [selectedPlayer, setSelectedPlayer] = useState('');
  const [selectedOpponent, setSelectedOpponent] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedFixture, setSelectedFixture] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [fixtures, selectedPlayer, selectedOpponent, selectedStatus]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [playersData, fixturesData] = await Promise.all([
        getPlayers(),
        getFixtures(),
      ]);
      setPlayers(playersData);
      setFixtures(fixturesData);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load fixtures. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...fixtures];

    // Filter by player (home or away)
    if (selectedPlayer) {
      const playerId = parseInt(selectedPlayer);
      filtered = filtered.filter(
        (f) => f.home_player_id === playerId || f.away_player_id === playerId
      );
    }

    // Filter by opponent (only applies if player is selected)
    if (selectedPlayer && selectedOpponent) {
      const playerId = parseInt(selectedPlayer);
      const opponentId = parseInt(selectedOpponent);
      filtered = filtered.filter((f) => {
        return (
          (f.home_player_id === playerId && f.away_player_id === opponentId) ||
          (f.away_player_id === playerId && f.home_player_id === opponentId)
        );
      });
    }

    // Filter by status (independent of player filters)
    if (selectedStatus === 'completed') {
      filtered = filtered.filter((f) => f.is_completed);
    } else if (selectedStatus === 'pending') {
      filtered = filtered.filter((f) => !f.is_completed);
    }

    setFilteredFixtures(filtered);
  };

  const handlePlayerChange = (playerId) => {
    setSelectedPlayer(playerId);
    // Reset opponent filter when player changes
    if (!playerId) {
      setSelectedOpponent('');
    }
  };

  const handleSaveScore = async (fixtureId, homeScore, awayScore) => {
    try {
      const updatedFixture = await updateFixtureScore(fixtureId, homeScore, awayScore);
      
      // Update fixtures list
      setFixtures((prev) =>
        prev.map((f) => (f.id === fixtureId ? updatedFixture : f))
      );
      
      toast.success(`Score saved: ${updatedFixture.home_player_name} ${homeScore}-${awayScore} ${updatedFixture.away_player_name}`);
      setSelectedFixture(null);
    } catch (error) {
      console.error('Error saving score:', error);
      toast.error('Failed to save score. Please try again.');
      throw error;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-gray-600 text-lg">Loading fixtures...</div>
      </div>
    );
  }

  return (
    <div>
      <Filters
        players={players}
        selectedPlayer={selectedPlayer}
        selectedOpponent={selectedOpponent}
        selectedStatus={selectedStatus}
        onPlayerChange={handlePlayerChange}
        onOpponentChange={setSelectedOpponent}
        onStatusChange={setSelectedStatus}
      />

      {filteredFixtures.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No fixtures found with the selected filters.
        </div>
      ) : (
        <div>
          <div className="mb-3 text-sm text-gray-600">
            Showing {filteredFixtures.length} {filteredFixtures.length === 1 ? 'match' : 'matches'}
          </div>
          {filteredFixtures.map((fixture) => (
            <FixtureCard
              key={fixture.id}
              fixture={fixture}
              onClick={setSelectedFixture}
            />
          ))}
        </div>
      )}

      {selectedFixture && (
        <ScoreModal
          fixture={selectedFixture}
          onClose={() => setSelectedFixture(null)}
          onSave={handleSaveScore}
        />
      )}
    </div>
  );
};

export default Fixtures;
