import React from 'react';
import ReactDOM from 'react-dom';
import Button from './Button.js';

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md',
}) => {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
  };

  return ReactDOM.createPortal(
    React.createElement(
      'div',
      { className: 'fixed inset-0 z-50 overflow-y-auto', 'aria-labelledby': 'modal-title', role: 'dialog', 'aria-modal': 'true' },
      React.createElement(
        'div',
        { className: 'flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0' },
        React.createElement(
          'div',
          {
            className: 'fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity',
            'aria-hidden': 'true',
            onClick: onClose
          }
        ),
        React.createElement(
          'span',
          { className: 'hidden sm:inline-block sm:align-middle sm:h-screen', 'aria-hidden': 'true' },
          '​'
        ),
        React.createElement(
          'div',
          {
            className: `inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle w-full ${sizeClasses[size]}`
          },
          React.createElement(
            'div',
            { className: 'bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4' },
            React.createElement(
              'div',
              { className: 'sm:flex sm:items-start' },
              React.createElement(
                'div',
                { className: 'mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full' },
                React.createElement(
                  'h3',
                  { className: 'text-lg leading-6 font-medium text-gray-900', id: 'modal-title' },
                  title
                ),
                React.createElement(
                  'div',
                  { className: 'mt-2' },
                  children
                )
              )
            )
          ),
          React.createElement(
            'div',
            { className: 'bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse' },
            footer || (
              React.createElement(
                Button,
                { type: 'button', onClick: onClose, variant: 'secondary' },
                'Close'
              )
            )
          )
        )
      )
    ),
    document.body
  );
};

export default Modal;