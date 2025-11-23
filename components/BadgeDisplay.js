import React from 'react';
// Removed Achievement type import as it's not valid JavaScript.

const BadgeDisplay = ({ badge }) => {
  return React.createElement(
    'div',
    { className: 'flex items-center space-x-3 p-4 bg-white rounded-lg shadow' },
    React.createElement(
      'div',
      { className: 'flex-shrink-0' },
      React.createElement(
        'svg',
        { className: badge.iconClass, fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
        React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: '2', d: badge.iconPath })
      )
    ),
    React.createElement(
      'div',
      null,
      React.createElement(
        'h4',
        { className: 'text-lg font-semibold text-gray-900' },
        badge.name
      ),
      React.createElement(
        'p',
        { className: 'text-sm text-gray-600' },
        badge.description
      )
    )
  );
};

export default BadgeDisplay;