import React, { useState } from 'react';
// Removed User, Withdrawal, WithdrawalMethod type imports as they are not valid JavaScript.
import Button from './Button.js';
import Input from './Input.js';
import { MIN_WITHDRAWAL_THRESHOLD, KYC_WITHDRAWAL_THRESHOLD, WITHDRAWAL_METHODS } from '../constants.js';

const WithdrawalForm = ({ currentUser, onWithdrawal, isProcessing }) => {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState(WITHDRAWAL_METHODS[0]); // Default to first method
  const [accountDetails, setAccountDetails] = useState('');
  const [error, setError] = useState('');

  const handleAmountChange = (e) => {
    const value = e.target.value;
    if (value === '') {
      setAmount('');
      setError('');
      return;
    }
    const num = parseFloat(value);
    if (isNaN(num) || num < 0) {
      setError('Please enter a valid positive number.');
      setAmount(value);
    } else {
      setAmount(num);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (typeof amount !== 'number' || amount <= 0) {
      setError('Please enter a valid positive withdrawal amount.');
      return;
    }
    if (amount < MIN_WITHDRAWAL_THRESHOLD) {
      setError(`Minimum withdrawal amount is $${MIN_WITHDRAWAL_THRESHOLD.toLocaleString()}.`);
      return;
    }
    if (amount > currentUser.walletBalance) {
      setError('Insufficient wallet balance.');
      return;
    }
    if (!accountDetails.trim()) {
      setError('Account details are required.');
      return;
    }

    await onWithdrawal({ amount, method, accountDetails });
    setAmount('');
    setAccountDetails('');
  };

  const kycRequired = typeof amount === 'number' && amount >= KYC_WITHDRAWAL_THRESHOLD;

  return React.createElement(
    'div',
    { className: 'container mx-auto p-4 sm:p-6 lg:p-8' },
    React.createElement(
      'h2',
      { className: 'text-3xl font-bold text-gray-800 mb-6' },
      'Withdraw Funds'
    ),
    React.createElement(
      'div',
      { className: 'bg-white p-6 rounded-lg shadow-md max-w-lg mx-auto' },
      React.createElement(
        'form',
        { onSubmit: handleSubmit },
        React.createElement(
          'div',
          { className: 'mb-4' },
          React.createElement(
            'p',
            { className: 'block text-sm font-medium text-gray-700 mb-2' },
            'Current Wallet Balance:'
          ),
          React.createElement(
            'p',
            { className: 'text-2xl font-bold text-indigo-600' },
            '$',
            currentUser.walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          )
        ),
        React.createElement(Input, {
          label: 'Withdrawal Amount ($)',
          type: 'number',
          step: '0.01',
          value: amount,
          onChange: handleAmountChange,
          placeholder: `Minimum $${MIN_WITHDRAWAL_THRESHOLD}`,
          error: error,
          disabled: isProcessing
        }),
        React.createElement(
          'div',
          { className: 'mb-4' },
          React.createElement(
            'label',
            { htmlFor: 'withdrawal-method', className: 'block text-sm font-medium text-gray-700' },
            'Withdrawal Method'
          ),
          React.createElement(
            'select',
            {
              id: 'withdrawal-method',
              className: 'mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm',
              value: method,
              onChange: (e) => setMethod(e.target.value),
              disabled: isProcessing
            },
            WITHDRAWAL_METHODS.map((m) => (
              React.createElement(
                'option',
                { key: m, value: m },
                m
              )
            ))
          )
        ),
        React.createElement(Input, {
          label: 'Account Details (e.g., Bank Account No., EasyPaisa/JazzCash No., Crypto Wallet Address)',
          type: 'text',
          value: accountDetails,
          onChange: (e) => setAccountDetails(e.target.value),
          placeholder: 'Enter your account details',
          required: true,
          disabled: isProcessing
        }),
        kycRequired && (
          React.createElement(
            'p',
            { className: 'text-yellow-600 text-sm mb-4' },
            'Withdrawals of $',
            KYC_WITHDRAWAL_THRESHOLD.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
            'or more require KYC verification.'
          )
        ),
        React.createElement(
          Button,
          {
            type: 'submit',
            variant: 'primary',
            className: 'w-full',
            loading: isProcessing,
            disabled: isProcessing || typeof amount !== 'number' || amount <= 0 || !!error || amount > currentUser.walletBalance
          },
          'Withdraw Now'
        )
      )
    )
  );
};

export default WithdrawalForm;