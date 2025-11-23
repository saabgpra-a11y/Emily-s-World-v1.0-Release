import React, { useState } from 'react';
import { User, Withdrawal, WithdrawalMethod } from '../types';
import Button from './Button';
import Input from './Input';
import { MIN_WITHDRAWAL_THRESHOLD, KYC_WITHDRAWAL_THRESHOLD, WITHDRAWAL_METHODS } from '../constants';

interface WithdrawalFormProps {
  currentUser: User;
  onWithdrawal: (withdrawal: Omit<Withdrawal, 'id' | 'userId' | 'status' | 'timestamp' | 'kycRequired' | 'kycStatus'>) => Promise<void>;
  isProcessing: boolean;
}

const WithdrawalForm: React.FC<WithdrawalFormProps> = ({ currentUser, onWithdrawal, isProcessing }) => {
  const [amount, setAmount] = useState<number | ''>('');
  const [method, setMethod] = useState<WithdrawalMethod>(WithdrawalMethod.BANK);
  const [accountDetails, setAccountDetails] = useState<string>('');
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Withdraw Funds</h2>

      <div className="bg-white p-6 rounded-lg shadow-md max-w-lg mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <p className="block text-sm font-medium text-gray-700 mb-2">Current Wallet Balance:</p>
            <p className="text-2xl font-bold text-indigo-600">
              ${currentUser.walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>

          <Input
            label="Withdrawal Amount ($)"
            type="number"
            step="0.01"
            value={amount}
            onChange={handleAmountChange}
            placeholder={`Minimum $${MIN_WITHDRAWAL_THRESHOLD}`}
            error={error}
            disabled={isProcessing}
          />

          <div className="mb-4">
            <label htmlFor="withdrawal-method" className="block text-sm font-medium text-gray-700">
              Withdrawal Method
            </label>
            <select
              id="withdrawal-method"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              value={method}
              onChange={(e) => setMethod(e.target.value as WithdrawalMethod)}
              disabled={isProcessing}
            >
              {WITHDRAWAL_METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Account Details (e.g., Bank Account No., EasyPaisa/JazzCash No., Crypto Wallet Address)"
            type="text"
            value={accountDetails}
            onChange={(e) => setAccountDetails(e.target.value)}
            placeholder="Enter your account details"
            required
            disabled={isProcessing}
          />

          {kycRequired && (
            <p className="text-yellow-600 text-sm mb-4">
              Withdrawals of $
              {KYC_WITHDRAWAL_THRESHOLD.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              or more require KYC verification.
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            loading={isProcessing}
            disabled={isProcessing || typeof amount !== 'number' || amount <= 0 || !!error || amount > currentUser.walletBalance}
          >
            Withdraw Now
          </Button>
        </form>
      </div>
    </div>
  );
};

export default WithdrawalForm;