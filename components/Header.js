import React, { useState } from 'react';
// Removed User type import as it's not valid JavaScript.
import Button from './Button.js';

const Header = ({ currentUser, onLogout, onNavigate, activeRoute }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', route: 'dashboard' },
    { name: 'Deposit', route: 'deposit' },
    { name: 'Withdraw', route: 'withdraw' },
    { name: 'Profile', route: 'profile' },
    { name: 'Referrals', route: 'referrals' },
    { name: 'Leaderboard', route: 'leaderboard' },
    { name: 'Mini-Games', route: 'mini-games' },
    { name: 'Staking', route: 'staking' },
    { name: 'VIP', route: 'vip' },
  ];

  return React.createElement(
    'nav',
    { className: 'bg-white shadow-md' },
    React.createElement(
      'div',
      { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
      React.createElement(
        'div',
        { className: 'flex justify-between h-16' },
        React.createElement(
          'div',
          { className: 'flex' },
          React.createElement(
            'div',
            { className: 'flex-shrink-0 flex items-center' },
            React.createElement(
              'a',
              { href: '#', onClick: () => onNavigate('dashboard'), className: 'text-2xl font-bold text-indigo-600' },
              'Emily World'
            )
          )
        ),
        React.createElement(
          'div',
          { className: 'hidden sm:ml-6 sm:flex sm:items-center' },
          React.createElement(
            'div',
            { className: 'flex space-x-4 mr-6' },
            navItems.map((item) => (
              React.createElement(
                'a',
                {
                  key: item.route,
                  href: '#',
                  onClick: () => onNavigate(item.route),
                  className: `px-3 py-2 rounded-md text-sm font-medium ${
                    activeRoute === item.route
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`,
                  'aria-current': activeRoute === item.route ? 'page' : undefined
                },
                item.name
              )
            ))
          ),
          React.createElement(
            'div',
            { className: 'flex items-center space-x-4' },
            React.createElement(
              'div',
              { className: 'text-gray-700 text-sm font-medium' },
              'Hello, ',
              React.createElement(
                'span',
                { className: 'font-semibold' },
                currentUser.username
              )
            ),
            React.createElement(
              'div',
              { className: 'text-gray-700 text-sm font-medium' },
              'Balance: ',
              React.createElement(
                'span',
                { className: 'font-semibold' },
                '$',
                currentUser.walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
              )
            ),
            React.createElement(
              Button,
              { onClick: onLogout, variant: 'secondary', size: 'sm' },
              'Logout'
            )
          )
        ),
        React.createElement(
          'div',
          { className: '-mr-2 flex items-center sm:hidden' },
          React.createElement(
            'button',
            {
              onClick: () => setIsMobileMenuOpen(!isMobileMenuOpen),
              type: 'button',
              className: 'inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500',
              'aria-controls': 'mobile-menu',
              'aria-expanded': isMobileMenuOpen ? 'true' : 'false'
            },
            React.createElement(
              'span',
              { className: 'sr-only' },
              'Open main menu'
            ),
            isMobileMenuOpen ? (
              React.createElement(
                'svg',
                {
                  className: 'block h-6 w-6',
                  xmlns: 'http://www.w3.org/2000/svg',
                  fill: 'none',
                  viewBox: '0 0 24 24',
                  stroke: 'currentColor',
                  'aria-hidden': 'true'
                },
                React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: '2', d: 'M6 18L18 6M6 6l12 12' })
              )
            ) : (
              React.createElement(
                'svg',
                {
                  className: 'block h-6 w-6',
                  xmlns: 'http://www.w3.org/2000/svg',
                  fill: 'none',
                  viewBox: '0 0 24 24',
                  stroke: 'currentColor',
                  'aria-hidden': 'true'
                },
                React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: '2', d: 'M4 6h16M4 12h16M4 18h16' })
              )
            )
          )
        )
      )
    ),
    isMobileMenuOpen && (
      React.createElement(
        'div',
        { className: 'sm:hidden', id: 'mobile-menu' },
        React.createElement(
          'div',
          { className: 'px-2 pt-2 pb-3 space-y-1' },
          navItems.map((item) => (
            React.createElement(
              'a',
              {
                key: item.route,
                href: '#',
                onClick: () => {
                  onNavigate(item.route);
                  setIsMobileMenuOpen(false);
                },
                className: `block px-3 py-2 rounded-md text-base font-medium ${
                  activeRoute === item.route
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`,
                'aria-current': activeRoute === item.route ? 'page' : undefined
              },
              item.name
            )
          ))
        ),
        React.createElement(
          'div',
          { className: 'pt-4 pb-3 border-t border-gray-200' },
          React.createElement(
            'div',
            { className: 'flex items-center px-5' },
            React.createElement(
              'div',
              { className: 'flex-shrink-0' },
              React.createElement(
                'svg',
                { className: 'h-8 w-8 rounded-full text-gray-400', fill: 'currentColor', viewBox: '0 0 24 24' },
                React.createElement('path', { d: 'M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z' })
              )
            ),
            React.createElement(
              'div',
              { className: 'ml-3' },
              React.createElement(
                'div',
                { className: 'text-base font-medium text-gray-800' },
                currentUser.username
              ),
              React.createElement(
                'div',
                { className: 'text-sm font-medium text-gray-500' },
                'Balance: $',
                currentUser.walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
              )
            )
          ),
          React.createElement(
            'div',
            { className: 'mt-3 px-2 space-y-1' },
            React.createElement(
              Button,
              { onClick: onLogout, variant: 'secondary', className: 'w-full text-left', size: 'sm' },
              'Logout'
            )
          )
        )
      )
    )
  );
};

export default Header;