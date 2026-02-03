import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { getLeagueTable } from '../services/api';

const Table = () => {
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTable();
  }, []);

  const loadTable = async () => {
    try {
      setLoading(true);
      const data = await getLeagueTable();
      setTableData(data);
    } catch (error) {
      console.error('Error loading table:', error);
      toast.error('Failed to load league table. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-gray-600 text-lg">Loading table...</div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto -mx-4 px-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">League Table</h2>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-2 sm:px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider sticky left-0 bg-gray-50 z-10">
                  Pos
                </th>
                <th className="px-2 sm:px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider sticky left-8 sm:left-10 bg-gray-50 z-10">
                  Player
                </th>
                <th className="px-1 sm:px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  P
                </th>
                <th className="px-1 sm:px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  W
                </th>
                <th className="px-1 sm:px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  D
                </th>
                <th className="px-1 sm:px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  L
                </th>
                <th className="px-1 sm:px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  GF
                </th>
                <th className="px-1 sm:px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  GA
                </th>
                <th className="px-1 sm:px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  GD
                </th>
                <th className="px-2 sm:px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pts
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {tableData.map((team, index) => (
                <tr
                  key={team.id}
                  className={index < 3 ? 'bg-blue-50' : ''}
                >
                  <td className="px-2 sm:px-3 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-semibold text-gray-900 sticky left-0 bg-inherit">
                    {team.position}
                  </td>
                  <td className="px-2 sm:px-3 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium text-gray-900 sticky left-8 sm:left-10 bg-inherit">
                    {team.name}
                  </td>
                  <td className="px-1 sm:px-2 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-700 text-center">
                    {team.played}
                  </td>
                  <td className="px-1 sm:px-2 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-700 text-center">
                    {team.wins}
                  </td>
                  <td className="px-1 sm:px-2 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-700 text-center">
                    {team.draws}
                  </td>
                  <td className="px-1 sm:px-2 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-700 text-center">
                    {team.losses}
                  </td>
                  <td className="px-1 sm:px-2 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-700 text-center">
                    {team.goalsFor}
                  </td>
                  <td className="px-1 sm:px-2 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-700 text-center">
                    {team.goalsAgainst}
                  </td>
                  <td className="px-1 sm:px-2 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-medium text-gray-900 text-center">
                    {team.goalDifference > 0 ? '+' : ''}{team.goalDifference}
                  </td>
                  <td className="px-2 sm:px-3 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm font-bold text-gray-900 text-center">
                    {team.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 text-xs text-gray-600">
        <p className="font-semibold mb-1">Legend:</p>
        <p>P = Played, W = Won, D = Draw, L = Lost</p>
        <p>GF = Goals For, GA = Goals Against, GD = Goal Difference, Pts = Points</p>
      </div>
    </div>
  );
};

export default Table;
