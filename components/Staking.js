import React from 'react';
import Button from './Button.js';

const Staking = () => {
  return React.createElement(
    'div',
    { className: 'container mx-auto p-4 sm:p-6 lg:p-8 text-center' },
    React.createElement(
      'h2',
      { className: 'text-3xl font-bold text-gray-800 mb-6' },
      'Staking'
    ),
    React.createElement(
      'div',
      { className: 'bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto' },
      React.createElement(
        'svg',
        { className: 'mx-auto h-24 w-24 text-green-500 mb-4', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
        React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: '2', d: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V9m0 3v2m0 3.5V18m0-11.5H9.5m3.5 0H14M12 12h-1m1 0h1m-7.5 3h10M12 9v6M10 20l4-4m-4 0l4 4' })
      ),
      React.createElement(
        'p',
        { className: 'text-xl font-semibold text-gray-700 mb-4' },
        'Stake Your Balance for Higher Rewards!'
      ),
      React.createElement(
        'p',
        { className: 'text-gray-600 mb-6' },
        'The staking feature is currently under development. Soon, you\'ll be able to lock a portion of your wallet balance to earn even greater daily percentages.'
      ),
      React.createElement(
        Button,
        { variant: 'success', onClick: () => alert('Staking feature coming soon!') },
        'Learn More About Staking'
      )
    )
  );
};

export default Staking;