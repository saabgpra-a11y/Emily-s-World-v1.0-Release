import React from 'react';
import { LeaderboardCategory, MOCK_LEADERBOARD_USERS } from '../constants.ts';

interface LeaderboardProps {
  category: LeaderboardCategory;
}

const getLeaderboardData = (category: LeaderboardCategory) => {
  // In a real app, this would fetch data from a backend.
  // Here, we just filter/sort mock data for demonstration.
  switch (category) {
    case LeaderboardCategory.TOP_CLAIMERS:
      return MOCK_LEADERBOARD_USERS.map(u => ({ ...u, value: u.value / 100 })).sort((a, b) => b.value - a.value);
    case LeaderboardCategory.TOP_REFERRERS:
      return MOCK_LEADERBOARD_USERS.map(u => ({ ...u, value: u.value / 1000 })).sort((a, b) => b.value - a.value);
    case LeaderboardCategory.RICHEST_USERS:
    default:
      return MOCK_LEADERBOARD_USERS.sort((a, b) => b.value - a.value);
  }
};

const Leaderboard: React.FC<LeaderboardProps> = ({ category }) => {
  const leaderboardData = getLeaderboardData(category);

  const formatValue = (value: number) => {
    switch (category) {
      case LeaderboardCategory.TOP_CLAIMERS: return `${value.toFixed(2)} Claims`;
      case LeaderboardCategory.TOP_REFERRERS: return `${value.toFixed(0)} Referrals`;
      case LeaderboardCategory.RICHEST_USERS: return `$${value.toLocaleString()}`;
      default: return value.toLocaleString();
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4 capitalize">
        {category.replace('_', ' ')}
      </h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rank
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                User
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Value
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {leaderboardData.map((user, index) => (
              <tr key={user.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {index + 1}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {user.username}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatValue(user.value)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;