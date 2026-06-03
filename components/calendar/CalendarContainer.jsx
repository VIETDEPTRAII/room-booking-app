'use client';
import { useState, useMemo } from 'react';
import CalendarToolbar from './CalendarToolbar';
import WeekView from './WeekView';
import MonthView from './MonthView';
import QuickBookingPopup from '../booking/QuickBookingPopup';
import BookingDetailModal from '../booking/BookingDetailModal';
import { getWeekDates, addWeeks, addMonths } from '../../lib/dateUtils';
import { useRooms } from '../../context/RoomContext';
import { useAuth } from '../../context/AuthContext';

export default function CalendarContainer({ bookings, showAllRooms = false }) {
  const [viewMode, setViewMode] = useState('week');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const { getRoomById } = useRooms();
  const { currentUser } = useAuth();

  const weekDates = useMemo(() => getWeekDates(currentDate), [currentDate]);

  function handleNavigate(dir) {
    if (dir === 'today') { setCurrentDate(new Date()); return; }
    if (viewMode === 'week') {
      setCurrentDate(prev => addWeeks(prev, dir === 'next' ? 1 : -1));
    } else {
      setCurrentDate(prev => addMonths(prev, dir === 'next' ? 1 : -1));
    }
  }

  function handleDayClick(date) {
    setCurrentDate(date);
    setViewMode('week');
  }

  return (
    <div className="flex flex-col h-full">
      <CalendarToolbar
        viewMode={viewMode}
        onViewChange={setViewMode}
        currentDate={currentDate}
        weekDates={weekDates}
        onNavigate={handleNavigate}
      />

      <div className="flex-1 overflow-hidden">
        {viewMode === 'week' ? (
          <div className="h-full overflow-y-auto">
            <WeekView
              dates={weekDates}
              bookings={bookings}
              onSlotClick={currentUser?.role !== 'admin' ? setSelectedSlot : undefined}
              onEventClick={setSelectedBooking}
            />
          </div>
        ) : (
          <MonthView
            currentDate={currentDate}
            bookings={bookings}
            onEventClick={setSelectedBooking}
            onDayClick={handleDayClick}
          />
        )}
      </div>

      {selectedSlot && (
        <QuickBookingPopup
          slot={selectedSlot}
          onClose={() => setSelectedSlot(null)}
        />
      )}

      {selectedBooking && (
        <BookingDetailModal
          booking={selectedBooking}
          room={getRoomById(selectedBooking.roomId)}
          onClose={() => setSelectedBooking(null)}
        />
      )}
    </div>
  );
}
