import React, { useState } from 'react';
// Removed User type import as it's not valid JavaScript.
import Button from './Button.js';
import Input from './Input.js';

const AuthScreen = ({ onLogin, onRegister, users }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState(''); // For display purposes, no actual storage
  const [referralCode, setReferralCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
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

  return React.createElement(
    'div',
    { className: 'flex items-center justify-center min-h-screen bg-gray-100 p-4' },
    React.createElement(
      'div',
      { className: 'w-full max-w-md bg-white rounded-lg shadow-xl p-8 space-y-6' },
      React.createElement(
        'h2',
        { className: 'text-3xl font-bold text-center text-gray-800' },
        'Welcome to Emily World'
      ),
      React.createElement(
        'p',
        { className: 'text-center text-gray-600' },
        isLogin ? 'Sign in to your account' : 'Create a new account'
      ),
      React.createElement(
        'form',
        { onSubmit: handleSubmit, className: 'space-y-4' },
        React.createElement(Input, {
          label: 'Username',
          type: 'text',
          value: username,
          onChange: (e) => setUsername(e.target.value),
          placeholder: 'Enter your username',
          required: true,
          disabled: loading
        }),
        React.createElement(Input, {
          label: 'Password',
          type: 'password',
          value: password,
          onChange: (e) => setPassword(e.target.value),
          placeholder: 'Enter your password',
          required: true,
          disabled: loading
        }),
        !isLogin && (
          React.createElement(Input, {
            label: 'Referral Code (Optional)',
            type: 'text',
            value: referralCode,
            onChange: (e) => setReferralCode(e.target.value),
            placeholder: 'Enter a referral code',
            disabled: loading
          })
        ),
        error && React.createElement(
          'p',
          { className: 'text-red-600 text-sm text-center' },
          error
        ),
        React.createElement(
          Button,
          { type: 'submit', className: 'w-full', loading: loading, disabled: loading },
          isLogin ? 'Login' : 'Register'
        )
      ),
      React.createElement(
        'div',
        { className: 'text-center text-sm' },
        React.createElement(
          'span',
          { className: 'text-gray-600' },
          isLogin ? "Don't have an account?" : 'Already have an account?'
        ),
        ' ',
        React.createElement(
          'button',
          {
            onClick: () => {
              setIsLogin(!isLogin);
              setError('');
              setUsername('');
              setPassword('');
              setReferralCode('');
            },
            className: 'text-indigo-600 hover:text-indigo-800 font-medium focus:outline-none',
            disabled: loading
          },
          isLogin ? 'Register here' : 'Login here'
        )
      )
    )
  );
};

export default AuthScreen;