import React from 'react';
import Button from './Button.js';

const VIPMembership = () => {
  return React.createElement(
    'div',
    { className: 'container mx-auto p-4 sm:p-6 lg:p-8 text-center' },
    React.createElement(
      'h2',
      { className: 'text-3xl font-bold text-gray-800 mb-6' },
      'VIP Membership'
    ),
    React.createElement(
      'div',
      { className: 'bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto' },
      React.createElement(
        'svg',
        { className: 'mx-auto h-24 w-24 text-yellow-600 mb-4', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
        React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: '2', d: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.001 2.001M16 16l2.001 2.001M21 12h-4M7 12H3m14 0a5 5 0 01-10 0 5 5 0 0110 0z' })
      ),
      React.createElement(
        'p',
        { className: 'text-xl font-semibold text-gray-700 mb-4' },
        'Unlock Exclusive Benefits with VIP Membership!'
      ),
      React.createElement(
        'p',
        { className: 'text-gray-600 mb-6' },
        'Become a VIP member to gain access to special daily rewards, unique achievement badges, higher staking percentages, and more exclusive features. Stay tuned for VIP membership enrollment!'
      ),
      React.createElement(
        Button,
        { variant: 'primary', onClick: () => alert('VIP Membership coming soon!') },
        'Explore VIP Benefits'
      )
    )
  );
};

export default VIPMembership;