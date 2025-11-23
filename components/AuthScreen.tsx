import React, { useState } from 'react';
import { User } from '../types';
import Button from './Button';
import Input from './Input';

interface AuthScreenProps {
  onLogin: (user: User) => void;
  onRegister: (username: string, referralCode: string | null) => void;
  users: User[]; // Simulate existing users for login
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin, onRegister, users }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState(''); // For display purposes, no actual storage
  const [referralCode, setReferralCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (username.length < 3) {
      setError('Username must be at least 3 characters long.');
      setLoading(false);
      return;
    }
    // Simple password validation for demo
    if (password.length < 6 && !isLogin) {
      setError('Password must be at least 6 characters long.');
      setLoading(false);
      return;
    }

    // Simulate async operation
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (isLogin) {
      const user = users.find((u) => u.username === username);
      if (user) {
        // In a real app, you'd verify password here
        onLogin(user);
      } else {
        setError('Invalid username or password.');
      }
    } else {
      if (users.some((u) => u.username === username)) {
        setError('Username already taken.');
      } else {
        onRegister(username, referralCode || null);
      }
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-8 space-y-6">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Welcome to Emily World
        </h2>
        <p className="text-center text-gray-600">
          {isLogin ? 'Sign in to your account' : 'Create a new account'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            required
            disabled={loading}
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            disabled={loading}
          />
          {!isLogin && (
            <Input
              label="Referral Code (Optional)"
              type="text"
              value={referralCode}
              onChange={(e) => setReferralCode(e.target.value)}
              placeholder="Enter a referral code"
              disabled={loading}
            />
          )}

          {error && <p className="text-red-600 text-sm text-center">{error}</p>}

          <Button type="submit" className="w-full" loading={loading} disabled={loading}>
            {isLogin ? 'Login' : 'Register'}
          </Button>
        </form>

        <div className="text-center text-sm">
          <span className="text-gray-600">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
          </span>{' '}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setUsername('');
              setPassword('');
              setReferralCode('');
            }}
            className="text-indigo-600 hover:text-indigo-800 font-medium focus:outline-none"
            disabled={loading}
          >
            {isLogin ? 'Register here' : 'Login here'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;