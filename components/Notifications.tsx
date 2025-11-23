import React from 'react';
import { Notification } from '../types';
import NotificationToast from './NotificationToast';

interface NotificationsProps {
  notifications: Notification[];
  onDismissNotification: (id: string) => void;
}

const Notifications: React.FC<NotificationsProps> = ({ notifications, onDismissNotification }) => {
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
