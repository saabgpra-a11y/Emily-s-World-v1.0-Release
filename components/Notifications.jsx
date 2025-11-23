import React from 'react';
// Removed Notification type import as it's not valid JavaScript.
import NotificationToast from './NotificationToast.jsx';

// Removed interface NotificationsProps as it's not valid JavaScript.
// Props are now implicitly typed.

const Notifications = ({ notifications, onDismissNotification }) => {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end space-y-2">
      {notifications.map((notification) => (
        <NotificationToast
          key={notification.id}
          notification={notification}
          onDismiss={onDismissNotification}
        />
      ))}
    </div>
  );
};

export default Notifications;