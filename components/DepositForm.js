import React, { useState } from 'react';
// Removed User, Deposit type imports as they are not valid JavaScript.
import Button from './Button.js';
import Input from './Input.js';
import { FIRST_DEPOSIT_BONUS_PERCENTAGE, MIN_DEPOSIT_AMOUNT } from '../constants.js';

const DepositForm = ({ currentUser, onDeposit, isProcessing }) => {
  const [amount, setAmount] = useState('');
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

  const calculateBonus = () => {
    if (typeof amount !== 'number' || amount <= 0) {
      return 0;
    }
    let bonus = 0;
    if (!currentUser.isFirstDepositMade) {
      bonus += amount * FIRST_DEPOSIT_BONUS_PERCENTAGE;
    }
    // Tiered bonuses could be added here
    return bonus;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (typeof amount !== 'number' || amount <= 0) {
      setError('Please enter a valid positive deposit amount.');
      return;
    }
    if (amount < MIN_DEPOSIT_AMOUNT) {
      setError(`Minimum deposit amount is $${MIN_DEPOSIT_AMOUNT.toLocaleString()}.`);
      return;
    }

    const bonusAmount = calculateBonus();
    await onDeposit({ amount, bonusAmount });
    setAmount('');
  };

  const totalReceive = typeof amount === 'number' && amount > 0 ? amount + calculateBonus() : 0;

  return React.createElement(
    'div',
    { className: 'container mx-auto p-4 sm:p-6 lg:p-8' },
    React.createElement(
      'h2',
      { className: 'text-3xl font-bold text-gray-800 mb-6' },
      'Deposit Funds'
    ),
    React.createElement(
      'div',
      { className: 'bg-white p-6 rounded-lg shadow-md max-w-lg mx-auto' },
      React.createElement(
        'form',
        { onSubmit: handleSubmit },
        React.createElement(Input, {
          label: 'Deposit Amount ($)',
          type: 'number',
          step: '0.01',
          value: amount,
          onChange: handleAmountChange,
          placeholder: `Minimum $${MIN_DEPOSIT_AMOUNT}`,
          error: error,
          disabled: isProcessing
        }),
        React.createElement(
          'div',
          { className: 'bg-gray-50 p-4 rounded-md mb-4 text-sm text-gray-700' },
          !currentUser.isFirstDepositMade && (
            React.createElement(
              'p',
              { className: 'mb-2' },
              React.createElement(
                'span',
                { className: 'font-semibold' },
                'First Deposit Bonus:'
              ),
              ' ',
              FIRST_DEPOSIT_BONUS_PERCENTAGE * 100,
              '%'
            )
          ),
          React.createElement(
            'p',
            { className: 'mb-2' },
            React.createElement(
              'span',
              { className: 'font-semibold' },
              'Deposit Bonus:'
            ),
            ' $',
            calculateBonus().toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          ),
          React.createElement(
            'p',
            { className: 'text-lg font-bold text-indigo-700' },
            React.createElement(
              'span',
              { className: 'font-semibold' },
              'Total to Receive:'
            ),
            ' $',
            totalReceive.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
          )
        ),
        React.createElement(
          Button,
          {
            type: 'submit',
            variant: 'primary',
            className: 'w-full',
            loading: isProcessing,
            disabled: isProcessing || typeof amount !== 'number' || amount <= 0 || !!error
          },
          'Deposit Now'
        )
      )
    )
  );
};

export default DepositForm;