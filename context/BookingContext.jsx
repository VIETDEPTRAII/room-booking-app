'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { INITIAL_BOOKINGS } from '../mock/bookings';
import { isSlotAvailable } from '../lib/availability';
import { generateId } from '../lib/dateUtils';
import {
  createApprovedNotif,
  createRejectedNotif,
  createInvitedNotif,
} from '../lib/notificationFactory';

const BookingContext = createContext(null);

export function BookingProvider({ children, rooms, addNotifications }) {
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);

  const pendingBookings = useMemo(
    () => bookings.filter(b => b.status === 'pending'),
    [bookings]
  );

  function getBookingsForUser(userId) {
    return bookings.filter(
      b => b.organizerId === userId || b.members.includes(userId)
    );
  }

  function createBooking(data) {
    const newBooking = {
      id: generateId(),
      ...data,
      status: 'pending',
      rejectionReason: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setBookings(prev => [newBooking, ...prev]);

    const room = rooms.find(r => r.id === data.roomId);
    if (room && data.members?.length) {
      const notifs = data.members.map(memberId =>
        createInvitedNotif(newBooking, room, memberId)
      );
      addNotifications(notifs);
    }
    return newBooking;
  }

  function updateBookingStatus(bookingId, status, rejectionReason = null) {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return { success: false, error: 'Booking not found' };

    if (status === 'approved') {
      const available = isSlotAvailable(
        booking.roomId,
        booking.date,
        booking.startTime,
        booking.endTime,
        bookings,
        bookingId
      );
      if (!available) {
        return { success: false, error: 'This room is already booked for that time slot' };
      }
    }

    const updated = {
      ...booking,
      status,
      rejectionReason: status === 'rejected' ? rejectionReason : null,
      updatedAt: new Date().toISOString(),
    };

    setBookings(prev => prev.map(b => b.id === bookingId ? updated : b));

    const room = rooms.find(r => r.id === booking.roomId);
    if (room) {
      const notifs = [];
      if (status === 'approved') {
        notifs.push(createApprovedNotif(updated, room, booking.organizerId));
        booking.members.forEach(memberId => {
          notifs.push(createInvitedNotif(updated, room, memberId));
        });
      } else if (status === 'rejected') {
        notifs.push(createRejectedNotif(updated, room, rejectionReason, booking.organizerId));
      }
      if (notifs.length) addNotifications(notifs);
    }

    return { success: true };
  }

  function cancelBooking(bookingId) {
    setBookings(prev => prev.filter(b => b.id !== bookingId));
  }

  return (
    <BookingContext.Provider value={{
      bookings,
      pendingBookings,
      getBookingsForUser,
      createBooking,
      updateBookingStatus,
      cancelBooking,
    }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  return useContext(BookingContext);
}
