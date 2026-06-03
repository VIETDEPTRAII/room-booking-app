'use client';
import { useMemo } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useBookings } from '../../../context/BookingContext';
import CalendarContainer from '../../../components/calendar/CalendarContainer';

export default function CalendarPage() {
  const { currentUser } = useAuth();
  const { getBookingsForUser } = useBookings();

  const myBookings = useMemo(
    () => getBookingsForUser(currentUser?.id),
    [currentUser, getBookingsForUser]
  );

  return <CalendarContainer bookings={myBookings} />;
}
