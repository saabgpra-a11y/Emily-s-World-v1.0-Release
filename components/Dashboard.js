import React from 'react';
// Removed User type import as it's not valid JavaScript.
import Button from './Button.js';
import { DAILY_CLAIM_COOLDOWN_MS, DAILY_REWARD_PERCENTAGE, MAX_DAILY_REWARD_CAP } from '../constants.js';
import { hasCooldownPassed } from '../utils/dateTime.js';

const Dashboard = ({ currentUser, onClaimDailyReward, isClaiming }) => {
  const canClaimDailyReward = hasCooldownPassed(currentUser.lastDailyClaim, DAILY_CLAIM_COOLDOWN_MS);
  const nextClaimTime = currentUser.lastDailyClaim ? new Date(currentUser.lastDailyClaim + DAILY_CLAIM_COOLDOWN_MS).toLocaleTimeString() : 'now';

  const estimatedDailyReward = Math.min(currentUser.walletBalance * DAILY_REWARD_PERCENTAGE, MAX_DAILY_REWARD_CAP);

  return React.createElement(
    'div',
    { className: 'container mx-auto p-4 sm:p-6 lg:p-8' },
    React.createElement(
      'h2',
      { className: 'text-3xl font-bold text-gray-800 mb-6' },
      'Dashboard'
    ),
    React.createElement(
      'div',
      { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8' },
      React.createElement(
        'div',
        { className: 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded-lg shadow-xl transform hover:scale-105 transition duration-300' },
        React.createElement(
          'div',
          { className: 'flex items-center justify-between' },
          React.createElement(
            'div',
            null,
            React.createElement(
              'p',
              { className: 'text-sm font-medium opacity-80' },
              'Wallet Balance'
            ),
            React.createElement(
              'p',
              { className: 'text-4xl font-bold mt-1' },
              '$',
              currentUser.walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
            )
          ),
          React.createElement(
            'svg',
            { className: 'h-16 w-16 opacity-30', fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor' },
            React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: '2', d: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z' })
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'bg-white p-6 rounded-lg shadow-md flex flex-col justify-between transform hover:scale-105 transition duration-300' },
        React.createElement(
          'div',
          null,
          React.createElement(
            'p',
            { className: 'text-sm font-medium text-gray-500' },
            'Daily Wallet Reward'
          ),
          React.createElement(
            'p',
            { className: 'text-2xl font-bold text-gray-900 mt-1' },
            '$',
            estimatedDailyReward.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          ),
          React.createElement(
            'p',
            { className: 'text-xs text-gray-500 mt-1' },
            '(2% of balance, max $',
            MAX_DAILY_REWARD_CAP.toLocaleString(),
            ')'
          )
        ),
        React.createElement(
          'div',
          { className: 'mt-4' },
          React.createElement(
            Button,
            {
              onClick: onClaimDailyReward,
              disabled: !canClaimDailyReward || isClaiming,
              loading: isClaiming,
              variant: 'success',
              className: 'w-full'
            },
            canClaimDailyReward ? 'Claim Daily Reward' : `Next Claim: ${nextClaimTime}`
          ),
          !canClaimDailyReward && (
            React.createElement(
              'p',
              { className: 'text-sm text-red-500 mt-2 text-center' },
              'You can claim your daily reward again after 24 hours.'
            )
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'bg-white p-6 rounded-lg shadow-md flex flex-col justify-between transform hover:scale-105 transition duration-300' },
        React.createElement(
          'div',
          null,
          React.createElement(
            'p',
            { className: 'text-sm font-medium text-gray-500' },
            'Quick Actions'
          ),
          React.createElement(
            'p',
            { className: 'text-2xl font-bold text-gray-900 mt-1' },
            'Get Started'
          )
        ),
        React.createElement(
          'div',
          { className: 'mt-4 space-y-2' },
          React.createElement(
            Button,
            { variant: 'primary', className: 'w-full' },
            'Make a Deposit'
          ),
          React.createElement(
            Button,
            { variant: 'secondary', className: 'w-full' },
            'Invite Friends'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'bg-white p-6 rounded-lg shadow-md' },
      React.createElement(
        'h3',
        { className: 'text-xl font-semibold text-gray-800 mb-4' },
        'Recent Activity'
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
                'Type'
              ),
              React.createElement(
                'th',
                { scope: 'col', className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
                'Amount'
              ),
              React.createElement(
                'th',
                { scope: 'col', className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
                'Date'
              ),
              React.createElement(
                'th',
                { scope: 'col', className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
                'Status / Details'
              )
            )
          ),
          React.createElement(
            'tbody',
            { className: 'bg-white divide-y divide-gray-200' },
            [...currentUser.depositHistory.map(d => ({ ...d, type: 'Deposit' })),
            ...currentUser.withdrawalHistory.map(w => ({ ...w, type: 'Withdrawal' }))]
              .sort((a, b) => b.timestamp - a.timestamp)
              .slice(0, 5) // Show last 5 activities
              .map((activity) => (
                React.createElement(
                  'tr',
                  { key: activity.id },
                  React.createElement(
                    'td',
                    { className: 'px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900' },
                    activity.type
                  ),
                  React.createElement(
                    'td',
                    { className: `px-6 py-4 whitespace-nowrap text-sm ${activity.type === 'Deposit' ? 'text-green-600' : 'text-red-600'}` },
                    activity.type === 'Deposit' ? '+' : '-',
                    '$',
                    activity.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                  ),
                  React.createElement(
                    'td',
                    { className: 'px-6 py-4 whitespace-nowrap text-sm text-gray-500' },
                    new Date(activity.timestamp).toLocaleDateString()
                  ),
                  React.createElement(
                    'td',
                    { className: 'px-6 py-4 whitespace-nowrap text-sm text-gray-500' },
                    'bonusAmount' in activity ? `Bonus: +$${activity.bonusAmount.toLocaleString()}` : activity.status
                  )
                )
              )),
            currentUser.depositHistory.length === 0 && currentUser.withdrawalHistory.length === 0 && (
              React.createElement(
                'tr',
                null,
                React.createElement(
                  'td',
                  { colSpan: 4, className: 'px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center' },
                  'No recent activity.'
                )
              )
            )
          )
        )
      )
    )
  );
};

export default Dashboard;