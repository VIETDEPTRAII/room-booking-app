'use client';
import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../../context/AuthContext';
import { useBookings } from '../../../../context/BookingContext';
import CalendarContainer from '../../../../components/calendar/CalendarContainer';
import AdminCalendarFilters from '../../../../components/admin/AdminCalendarFilters';

export default function AdminAllMeetingsPage() {
  const { currentUser } = useAuth();
  const { bookings } = useBookings();
  const router = useRouter();
  const [filters, setFilters] = useState({ roomId: '', status: '', organizerId: '' });

  useEffect(() => {
    if (currentUser && currentUser.role !== 'admin') {
      router.replace('/dashboard/calendar');
    }
  }, [currentUser, router]);

  const filtered = useMemo(() => {
    return bookings.filter(b => {
      if (filters.roomId && b.roomId !== filters.roomId) return false;
      if (filters.status && b.status !== filters.status) return false;
      if (filters.organizerId && b.organizerId !== filters.organizerId) return false;
      return true;
    });
  }, [bookings, filters]);

  if (!currentUser || currentUser.role !== 'admin') return null;

  return (
    <div className="h-full flex flex-col">
      <AdminCalendarFilters filters={filters} onChange={setFilters} />
      <div className="flex-1 overflow-hidden">
        <CalendarContainer bookings={filtered} showAllRooms />
      </div>
    </div>
  );
}
