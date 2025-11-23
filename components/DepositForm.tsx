import React, { useState } from 'react';
import { User, Deposit } from '../types';
import Button from './Button';
import Input from './Input';
import { FIRST_DEPOSIT_BONUS_PERCENTAGE, MIN_DEPOSIT_AMOUNT } from '../constants';

interface DepositFormProps {
  currentUser: User;
  onDeposit: (deposit: Omit<Deposit, 'id' | 'userId' | 'timestamp'>) => Promise<void>;
  isProcessing: boolean;
}

const DepositForm: React.FC<DepositFormProps> = ({ currentUser, onDeposit, isProcessing }) => {
  const [amount, setAmount] = useState<number | ''>('');
  const [error, setError] = useState<string>('');

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const calculateBonus = (): number => {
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Deposit Funds</h2>

      <div className="bg-white p-6 rounded-lg shadow-md max-w-lg mx-auto">
        <form onSubmit={handleSubmit}>
          <Input
            label="Deposit Amount ($)"
            type="number"
            step="0.01"
            value={amount}
            onChange={handleAmountChange}
            placeholder={`Minimum $${MIN_DEPOSIT_AMOUNT}`}
            error={error}
            disabled={isProcessing}
          />

          <div className="bg-gray-50 p-4 rounded-md mb-4 text-sm text-gray-700">
            {!currentUser.isFirstDepositMade && (
              <p className="mb-2">
                <span className="font-semibold">First Deposit Bonus:</span> {FIRST_DEPOSIT_BONUS_PERCENTAGE * 100}%
              </p>
            )}
            <p className="mb-2">
              <span className="font-semibold">Deposit Bonus:</span> ${calculateBonus().toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-lg font-bold text-indigo-700">
              <span className="font-semibold">Total to Receive:</span> ${totalReceive.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            loading={isProcessing}
            disabled={isProcessing || typeof amount !== 'number' || amount <= 0 || !!error}
          >
            Deposit Now
          </Button>
        </form>
      </div>
    </div>
  );
};

export default DepositForm;
