import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const ScoreModal = ({ fixture, onClose, onSave }) => {
  const [homeScore, setHomeScore] = useState('');
  const [awayScore, setAwayScore] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (fixture) {
      setHomeScore(fixture.home_score !== null ? fixture.home_score.toString() : '');
      setAwayScore(fixture.away_score !== null ? fixture.away_score.toString() : '');
    }
  }, [fixture]);

  if (!fixture) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const home = parseInt(homeScore);
    const away = parseInt(awayScore);

    if (isNaN(home) || isNaN(away) || home < 0 || away < 0) {
      toast.error('Please enter valid scores (0 or greater)');
      return;
    }

    setLoading(true);
    try {
      await onSave(fixture.id, home, away);
      onClose();
    } catch (error) {
      toast.error('Failed to save score. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          {fixture.is_completed ? 'Edit Score' : 'Add Score'}
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Home Player */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {fixture.home_player_name} (Home)
            </label>
            <input
              type="number"
              min="0"
              value={homeScore}
              onChange={(e) => setHomeScore(e.target.value)}
              className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0"
              required
            />
          </div>

          {/* Away Player */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {fixture.away_player_name} (Away)
            </label>
            <input
              type="number"
              min="0"
              value={awayScore}
              onChange={(e) => setAwayScore(e.target.value)}
              className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 px-4 py-3 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Score'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScoreModal;
