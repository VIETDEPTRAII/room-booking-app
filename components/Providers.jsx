'use client';
import { AuthProvider } from '../context/AuthContext';
import { RoomProvider, useRooms } from '../context/RoomContext';
import { NotificationProvider, useNotifications } from '../context/NotificationContext';
import { BookingProvider } from '../context/BookingContext';

function InnerProviders({ children }) {
  const { rooms } = useRooms();
  const { addNotifications } = useNotifications();
  return (
    <BookingProvider rooms={rooms} addNotifications={addNotifications}>
      {children}
    </BookingProvider>
  );
}

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <RoomProvider>
        <NotificationProvider>
          <InnerProviders>
            {children}
          </InnerProviders>
        </NotificationProvider>
      </RoomProvider>
    </AuthProvider>
  );
}
