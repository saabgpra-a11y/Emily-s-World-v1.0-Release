import React from 'react';
// Removed User, Achievement type imports as they are not valid JavaScript.
import BadgeDisplay from './BadgeDisplay.js';

const Profile = ({ currentUser, earnedBadges }) => {
  return React.createElement(
    'div',
    { className: 'container mx-auto p-4 sm:p-6 lg:p-8' },
    React.createElement(
      'h2',
      { className: 'text-3xl font-bold text-gray-800 mb-6' },
      'User Profile'
    ),
    React.createElement(
      'div',
      { className: 'bg-white p-6 rounded-lg shadow-md mb-8' },
      React.createElement(
        'div',
        { className: 'flex items-center space-x-4 mb-6' },
        React.createElement(
          'div',
          { className: 'flex-shrink-0' },
          React.createElement(
            'svg',
            { className: 'h-16 w-16 text-indigo-500', fill: 'currentColor', viewBox: '0 0 24 24' },
            React.createElement('path', { d: 'M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z' })
          )
        ),
        React.createElement(
          'div',
          null,
          React.createElement(
            'h3',
            { className: 'text-2xl font-semibold text-gray-900' },
            currentUser.username
          ),
          React.createElement(
            'p',
            { className: 'text-gray-600' },
            'User ID: ',
            currentUser.id
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 mb-6' },
        React.createElement(
          'div',
          null,
          React.createElement(
            'p',
            { className: 'font-medium' },
            'Wallet Balance:'
          ),
          React.createElement(
            'p',
            { className: 'text-xl font-bold text-indigo-600' },
            '$',
            currentUser.walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          )
        ),
        React.createElement(
          'div',
          null,
          React.createElement(
            'p',
            { className: 'font-medium' },
            'Your Referral Code:'
          ),
          React.createElement(
            'p',
            { className: 'text-xl font-bold text-green-600' },
            currentUser.referralCode
          ),
          currentUser.referredBy && (
            React.createElement(
              'p',
              { className: 'text-sm text-gray-500' },
              'Referred by: ',
              currentUser.referredBy
            )
          )
        ),
        React.createElement(
          'div',
          null,
          React.createElement(
            'p',
            { className: 'font-medium' },
            'Total Deposits:'
          ),
          React.createElement(
            'p',
            null,
            '$',
            currentUser.totalDeposits.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          )
        ),
        React.createElement(
          'div',
          null,
          React.createElement(
            'p',
            { className: 'font-medium' },
            'Deposits Made:'
          ),
          React.createElement(
            'p',
            null,
            currentUser.depositHistory.length
          )
        ),
        React.createElement(
          'div',
          null,
          React.createElement(
            'p',
            { className: 'font-medium' },
            'Withdrawals Made:'
          ),
          React.createElement(
            'p',
            null,
            currentUser.withdrawalHistory.length
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'bg-white p-6 rounded-lg shadow-md mb-8' },
      React.createElement(
        'h3',
        { className: 'text-xl font-semibold text-gray-800 mb-4' },
        'Your Achievements'
      ),
      earnedBadges.length > 0 ? (
        React.createElement(
          'div',
          { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' },
          earnedBadges.map((badge) => (
            React.createElement(BadgeDisplay, { key: badge.id, badge: badge })
          ))
        )
      ) : (
        React.createElement(
          'p',
          { className: 'text-gray-500' },
          'No achievements unlocked yet. Keep playing!'
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'grid grid-cols-1 md:grid-cols-2 gap-8' },
      React.createElement(
        'div',
        { className: 'bg-white p-6 rounded-lg shadow-md' },
        React.createElement(
          'h3',
          { className: 'text-xl font-semibold text-gray-800 mb-4' },
          'Deposit History'
        ),
        currentUser.depositHistory.length > 0 ? (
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
                    { className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
                    'Date'
                  ),
                  React.createElement(
                    'th',
                    { className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
                    'Amount'
                  ),
                  React.createElement(
                    'th',
                    { className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
                    'Bonus'
                  )
                )
              ),
              React.createElement(
                'tbody',
                { className: 'bg-white divide-y divide-gray-200' },
                currentUser.depositHistory.slice(-5).reverse().map((deposit) => (
                  React.createElement(
                    'tr',
                    { key: deposit.id },
                    React.createElement(
                      'td',
                      { className: 'px-6 py-4 whitespace-nowrap text-sm text-gray-900' },
                      new Date(deposit.timestamp).toLocaleDateString()
                    ),
                    React.createElement(
                      'td',
                      { className: 'px-6 py-4 whitespace-nowrap text-sm text-green-600' },
                      '+$',
                      deposit.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                    ),
                    React.createElement(
                      'td',
                      { className: 'px-6 py-4 whitespace-nowrap text-sm text-blue-600' },
                      '+$',
                      deposit.bonusAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                    )
                  )
                ))
              )
            )
          )
        ) : (
          React.createElement(
            'p',
            { className: 'text-gray-500' },
            'No deposits made yet.'
          )
        )
      ),
      React.createElement(
        'div',
        { className: 'bg-white p-6 rounded-lg shadow-md' },
        React.createElement(
          'h3',
          { className: 'text-xl font-semibold text-gray-800 mb-4' },
          'Withdrawal History'
        ),
        currentUser.withdrawalHistory.length > 0 ? (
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
                    { className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
                    'Date'
                  ),
                  React.createElement(
                    'th',
                    { className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
                    'Amount'
                  ),
                  React.createElement(
                    'th',
                    { className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
                    'Status'
                  ),
                  React.createElement(
                    'th',
                    { className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
                    'Method'
                  )
                )
              ),
              React.createElement(
                'tbody',
                { className: 'bg-white divide-y divide-gray-200' },
                currentUser.withdrawalHistory.slice(-5).reverse().map((withdrawal) => (
                  React.createElement(
                    'tr',
                    { key: withdrawal.id },
                    React.createElement(
                      'td',
                      { className: 'px-6 py-4 whitespace-nowrap text-sm text-gray-900' },
                      new Date(withdrawal.timestamp).toLocaleDateString()
                    ),
                    React.createElement(
                      'td',
                      { className: 'px-6 py-4 whitespace-nowrap text-sm text-red-600' },
                      '-$',
                      withdrawal.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                    ),
                    React.createElement(
                      'td',
                      { className: 'px-6 py-4 whitespace-nowrap text-sm' },
                      React.createElement(
                        'span',
                        {
                          className: `px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            withdrawal.status === 'completed'
                              ? 'bg-green-100 text-green-800'
                              : withdrawal.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`
                        },
                        withdrawal.status
                      ),
                      withdrawal.kycRequired && withdrawal.status === 'pending' && withdrawal.kycStatus && (
                        React.createElement(
                          'span',
                          { className: 'ml-2 text-xs text-yellow-700' },
                          '(KYC: ',
                          withdrawal.kycStatus.replace('_', ' '),
                          ')'
                        )
                      )
                    ),
                    React.createElement(
                      'td',
                      { className: 'px-6 py-4 whitespace-nowrap text-sm text-gray-900' },
                      withdrawal.method
                    )
                  )
                ))
              )
            )
          )
        ) : (
          React.createElement(
            'p',
            { className: 'text-gray-500' },
            'No withdrawals made yet.'
          )
        )
      )
    )
  );
};

export default Profile;