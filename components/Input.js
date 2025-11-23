import React from 'react';

const Input = ({ label, error, className = '', ...props }) => {
  const baseStyles = 'mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm';
  const errorStyles = error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : '';

  return React.createElement(
    'div',
    { className: 'mb-4' },
    label && (
      React.createElement(
        'label',
        { htmlFor: props.id || props.name, className: 'block text-sm font-medium text-gray-700' },
        label
      )
    ),
    React.createElement('input', {
      className: `${baseStyles} ${errorStyles} ${className}`,
      ...props
    }),
    error && (
      React.createElement(
        'p',
        { className: 'mt-1 text-sm text-red-600' },
        error
      )
    )
  );
};

export default Input;