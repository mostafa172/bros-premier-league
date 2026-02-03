const FixtureCard = ({ fixture, onClick }) => {
  return (
    <div
      onClick={() => onClick(fixture)}
      className="bg-white border border-gray-200 rounded-lg p-4 mb-3 cursor-pointer hover:shadow-md transition-shadow active:bg-gray-50"
    >
      <div className="flex items-center justify-between">
        {/* Home Player */}
        <div className="flex-1 text-right pr-4">
          <p className="font-semibold text-gray-800 text-lg">
            {fixture.home_player_name}
          </p>
          <p className="text-xs text-gray-500">HOME</p>
        </div>

        {/* Score or VS */}
        <div className="flex items-center justify-center min-w-[80px]">
          {fixture.is_completed ? (
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-gray-800">
                {fixture.home_score}
              </span>
              <span className="text-gray-400">-</span>
              <span className="text-2xl font-bold text-gray-800">
                {fixture.away_score}
              </span>
            </div>
          ) : (
            <span className="text-gray-400 font-semibold">vs</span>
          )}
        </div>

        {/* Away Player */}
        <div className="flex-1 text-left pl-4">
          <p className="font-semibold text-gray-800 text-lg">
            {fixture.away_player_name}
          </p>
          <p className="text-xs text-gray-500">AWAY</p>
        </div>
      </div>

      {/* Status Badge */}
      <div className="mt-3 flex justify-center">
        {fixture.is_completed ? (
          <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
            Finished
          </span>
        ) : (
          <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">
            To Be Played
          </span>
        )}
      </div>
    </div>
  );
};

export default FixtureCard;
