import React from 'react';
import { LeaderboardCategory, MOCK_LEADERBOARD_USERS } from '../constants.js';

const getLeaderboardData = (category) => {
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

const Leaderboard = ({ category }) => {
  const leaderboardData = getLeaderboardData(category);

  const formatValue = (value) => {
    switch (category) {
      case LeaderboardCategory.TOP_CLAIMERS: return `${value.toFixed(2)} Claims`;
      case LeaderboardCategory.TOP_REFERRERS: return `${value.toFixed(0)} Referrals`;
      case LeaderboardCategory.RICHEST_USERS: return `$${value.toLocaleString()}`;
      default: return value.toLocaleString();
    }
  };

  return React.createElement(
    'div',
    { className: 'bg-white p-6 rounded-lg shadow-md mb-6' },
    React.createElement(
      'h3',
      { className: 'text-xl font-semibold text-gray-800 mb-4 capitalize' },
      category.replace('_', ' ')
    ),
    React.createElement(
      'div',
      { className: 'overflow-x-auto' },
      React.createElement(
        'table',
        { className: 'min-w-full divide-y divide-gray-200' },
        React.createElement(
          'thead',
          { className: 'bg-gray-50' },
          React.createElement(
            'tr',
            null,
            React.createElement(
              'th',
              { scope: 'col', className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
              'Rank'
            ),
            React.createElement(
              'th',
              { scope: 'col', className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
              'User'
            ),
            React.createElement(
              'th',
              { scope: 'col', className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
              'Value'
            )
          )
        ),
        React.createElement(
          'tbody',
          { className: 'bg-white divide-y divide-gray-200' },
          leaderboardData.map((user, index) => (
            React.createElement(
              'tr',
              { key: user.id },
              React.createElement(
                'td',
                { className: 'px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900' },
                index + 1
              ),
              React.createElement(
                'td',
                { className: 'px-6 py-4 whitespace-nowrap text-sm text-gray-500' },
                user.username
              ),
              React.createElement(
                'td',
                { className: 'px-6 py-4 whitespace-nowrap text-sm text-gray-500' },
                formatValue(user.value)
              )
            )
          ))
        )
      )
    )
  );
};

export default Leaderboard;