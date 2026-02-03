const Filters = ({ 
  players, 
  selectedPlayer, 
  selectedOpponent,
  selectedStatus, 
  onPlayerChange, 
  onOpponentChange,
  onStatusChange 
}) => {
  return (
    <div className="mb-4 space-y-3">
      {/* Player Filter */}
      <div>
        <label htmlFor="player-filter" className="block text-sm font-medium text-gray-700 mb-1">
          Filter by Player (Home or Away)
        </label>
        <select
          id="player-filter"
          value={selectedPlayer}
          onChange={(e) => onPlayerChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">All Players</option>
          {players.map((player) => (
            <option key={player.id} value={player.id}>
              {player.name}
            </option>
          ))}
        </select>
      </div>

      {/* Opponent Filter - Only shown when a player is selected */}
      {selectedPlayer && (
        <div>
          <label htmlFor="opponent-filter" className="block text-sm font-medium text-gray-700 mb-1">
            Filter by Opponent
          </label>
          <select
            id="opponent-filter"
            value={selectedOpponent}
            onChange={(e) => onOpponentChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Opponents</option>
            {players
              .filter((p) => p.id.toString() !== selectedPlayer)
              .map((player) => (
                <option key={player.id} value={player.id}>
                  {player.name}
                </option>
              ))}
          </select>
        </div>
      )}

      {/* Status Filter */}
      <div>
        <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">
          Filter by Match Status
        </label>
        <select
          id="status-filter"
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">All Matches</option>
          <option value="pending">To Be Played</option>
          <option value="completed">Finished</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
