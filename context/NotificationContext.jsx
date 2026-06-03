'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_NOTIFICATIONS } from '../mock/notifications';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [currentUserId, setCurrentUserId] = useState(null);

  const userNotifications = useMemo(
    () => notifications
      .filter(n => n.userId === currentUserId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [notifications, currentUserId]
  );

  const unreadCount = useMemo(
    () => userNotifications.filter(n => !n.isRead).length,
    [userNotifications]
  );

  function setUser(userId) {
    setCurrentUserId(userId);
  }

  function addNotification(notif) {
    setNotifications(prev => [notif, ...prev]);
  }

  function addNotifications(notifs) {
    setNotifications(prev => [...notifs, ...prev]);
  }

  function markAsRead(notifId) {
    setNotifications(prev =>
      prev.map(n => n.id === notifId ? { ...n, isRead: true } : n)
    );
  }

  function markAllRead() {
    setNotifications(prev =>
      prev.map(n => n.userId === currentUserId ? { ...n, isRead: true } : n)
    );
  }

  return (
    <NotificationContext.Provider value={{
      notifications: userNotifications,
      unreadCount,
      setUser,
      addNotification,
      addNotifications,
      markAsRead,
      markAllRead,
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationContext);
}
