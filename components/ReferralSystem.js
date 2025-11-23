import React, { useState } from 'react';
// Removed User, Referral type imports as they are not valid JavaScript.
import Button from './Button.js'; // Button component is already imported
import Input from './Input.js'; // Input component is already imported

const ReferralSystem = ({ currentUser, referrals }) => {
  const [copySuccess, setCopySuccess] = useState('');

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentUser.referralCode).then(
      () => {
        setCopySuccess('Copied!');
        setTimeout(() => setCopySuccess(''), 2000);
      },
      (err) => {
        setCopySuccess('Failed to copy!');
        console.error('Could not copy text: ', err);
      }
    );
  };

  return React.createElement(
    'div',
    { className: 'container mx-auto p-4 sm:p-6 lg:p-8' },
    React.createElement(
      'h2',
      { className: 'text-3xl font-bold text-gray-800 mb-6' },
      'Referral System'
    ),
    React.createElement(
      'div',
      { className: 'bg-white p-6 rounded-lg shadow-md mb-8' },
      React.createElement(
        'h3',
        { className: 'text-xl font-semibold text-gray-800 mb-4' },
        'Your Referral Code'
      ),
      React.createElement(
        'p',
        { className: 'text-gray-600 mb-3' },
        'Share this code with your friends to earn bonuses!'
      ),
      React.createElement(
        'div',
        { className: 'flex items-center space-x-4' },
        React.createElement(Input, {
          type: 'text',
          readOnly: true,
          value: currentUser.referralCode,
          className: 'flex-grow bg-gray-50 border border-gray-300 text-gray-900 text-lg rounded-lg focus:ring-indigo-500 focus:border-indigo-500 p-2.5 font-mono',
          'aria-label': 'Your referral code'
        }),
        React.createElement(
          Button,
          { onClick: handleCopyCode, variant: 'secondary' },
          copySuccess || 'Copy'
        )
      ),
      copySuccess && React.createElement(
        'p',
        { className: 'mt-2 text-sm text-green-600' },
        copySuccess
      )
    ),
    React.createElement(
      'div',
      { className: 'bg-white p-6 rounded-lg shadow-md' },
      React.createElement(
        'h3',
        { className: 'text-xl font-semibold text-gray-800 mb-4' },
        'Your Referred Users (',
        referrals.length,
        ')'
      ),
      referrals.length > 0 ? (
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
                  'Referred User ID'
                ),
                React.createElement(
                  'th',
                  { scope: 'col', className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
                  'Join Date'
                ),
                React.createElement(
                  'th',
                  { scope: 'col', className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
                  'First Deposit Made'
                ),
                React.createElement(
                  'th',
                  { scope: 'col', className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' },
                  'Bonus Awarded'
                )
              )
            ),
            React.createElement(
              'tbody',
              { className: 'bg-white divide-y divide-gray-200' },
              referrals.map((referral) => (
                React.createElement(
                  'tr',
                  { key: referral.referredUserId },
                  React.createElement(
                    'td',
                    { className: 'px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900' },
                    referral.referredUserId
                  ),
                  React.createElement(
                    'td',
                    { className: 'px-6 py-4 whitespace-nowrap text-sm text-gray-500' },
                    new Date(referral.timestamp).toLocaleDateString()
                  ),
                  React.createElement(
                    'td',
                    { className: 'px-6 py-4 whitespace-nowrap text-sm' },
                    React.createElement(
                      'span',
                      {
                        className: `px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          referral.firstDepositMade ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`
                      },
                      referral.firstDepositMade ? 'Yes' : 'No'
                    )
                  ),
                  React.createElement(
                    'td',
                    { className: 'px-6 py-4 whitespace-nowrap text-sm' },
                    React.createElement(
                      'span',
                      {
                        className: `px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          referral.bonusAwarded ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`
                      },
                      referral.bonusAwarded ? 'Yes' : 'Pending'
                    )
                  )
                )
              ))
            )
          )
        ) : (
          React.createElement(
            'p',
            { className: 'text-gray-500' },
            'You haven\'t referred any users yet. Share your code!'
          )
        )
      )
    )
  );
};

export default ReferralSystem;