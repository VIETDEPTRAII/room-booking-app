'use client';
import { getMonthGrid, formatDate } from '../../lib/dateUtils';
import MonthDayCell from './MonthDayCell';

const DAY_HEADERS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function MonthView({ currentDate, bookings, onEventClick, onDayClick }) {
  const grid = getMonthGrid(currentDate);

  return (
    <div className="flex-1 overflow-auto">
      <div className="grid grid-cols-7 border-l border-t border-gray-200">
        {DAY_HEADERS.map(d => (
          <div key={d} className="text-xs font-medium text-gray-500 text-center py-2 border-r border-b border-gray-200 bg-gray-50">
            {d}
          </div>
        ))}
        {grid.map((week, wi) =>
          week.map((cell, di) => {
            const dateStr = formatDate(cell.date);
            const dayBookings = bookings.filter(b => b.date === dateStr);
            return (
              <MonthDayCell
                key={`${wi}-${di}`}
                cell={cell}
                bookings={dayBookings}
                onEventClick={onEventClick}
                onDayClick={onDayClick}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
