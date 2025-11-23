import React, { useEffect, useState } from 'react';
// Removed Notification type import as it's not valid JavaScript.

const NotificationToast = ({ notification, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onDismiss(notification.id), 500); // Allow fade-out animation
    }, 5000); // Dismiss after 5 seconds

    return () => clearTimeout(timer);
  }, [notification.id, onDismiss]);

  const typeStyles = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-yellow-500',
  };

  const animationClasses = isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2';

  return React.createElement(
    'div',
    {
      className: `max-w-sm w-full shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden transition-all duration-300 transform ${animationClasses} ${typeStyles[notification.type]} text-white p-4 mb-2`,
      role: 'alert'
    },
    React.createElement(
      'div',
      { className: 'flex items-center' },
      React.createElement(
        'div',
        { className: 'flex-1 w-0 p-0' },
        React.createElement(
          'p',
          { className: 'text-sm font-medium' },
          notification.message
        )
      ),
      React.createElement(
        'div',
        { className: 'ml-4 flex-shrink-0 flex' },
        React.createElement(
          'button',
          {
            onClick: () => {
              setIsVisible(false);
              setTimeout(() => onDismiss(notification.id), 300);
            },
            className: 'inline-flex text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-opacity-50'
          },
          React.createElement(
            'span',
            { className: 'sr-only' },
            'Dismiss'
          ),
          React.createElement(
            'svg',
            { className: 'h-5 w-5', xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 20 20', fill: 'currentColor', 'aria-hidden': 'true' },
            React.createElement('path', { fillRule: 'evenodd', d: 'M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z', clipRule: 'evenodd' })
          )
        )
      )
    )
  );
};

export default NotificationToast;