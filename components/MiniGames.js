import React from 'react';
import Button from './Button.js'; // Button component is already imported

const MiniGames = () => {
  return React.createElement(
    'div',
    { className: 'container mx-auto p-4 sm:p-6 lg:p-8 text-center' },
    React.createElement(
      'h2',
      { className: 'text-3xl font-bold text-gray-800 mb-6' },
      'Mini-Games'
    ),
    React.createElement(
      'div',
      { className: 'bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto' },
      React.createElement(
        'svg',
        { className: 'mx-auto h-24 w-24 text-indigo-400 mb-4', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
        React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: '2', d: 'M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z' }),
        React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: '2', d: 'M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z' })
      ),
      React.createElement(
        'p',
        { className: 'text-xl font-semibold text-gray-700 mb-4' },
        'Fun & Rewarding Mini-Games Coming Soon!'
      ),
      React.createElement(
        'p',
        { className: 'text-gray-600 mb-6' },
        'Get ready to play exciting games and earn extra rewards. Check back later for updates!'
      ),
      React.createElement(
        Button,
        { variant: 'primary', onClick: () => alert('Feature coming soon!') },
        'Learn More'
      )
    )
  );
};

export default MiniGames;