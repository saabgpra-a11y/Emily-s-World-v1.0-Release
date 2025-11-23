import React from 'react';
// Removed Notification type import as it's not valid JavaScript.
import NotificationToast from './NotificationToast.js';

const Notifications = ({ notifications, onDismissNotification }) => {
  return React.createElement(
    'div',
    { className: 'fixed bottom-4 right-4 z-50 flex flex-col items-end space-y-2' },
    notifications.map((notification) => (
      React.createElement(NotificationToast, {
        key: notification.id,
        notification: notification,
        onDismiss: onDismissNotification
      })
    ))
  );
};

export default Notifications;