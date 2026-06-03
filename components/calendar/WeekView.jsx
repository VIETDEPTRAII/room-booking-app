'use client';
import TimeGrid from './TimeGrid';
import DayColumn from './DayColumn';
import { formatDate } from '../../lib/dateUtils';

export default function WeekView({ dates, bookings, onSlotClick, onEventClick }) {
  const todayStr = formatDate(new Date());

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-1 overflow-hidden">
        <div className="flex flex-col overflow-y-auto flex-1">
          <div className="flex flex-1">
            <TimeGrid />
            {dates.map(date => (
              <DayColumn
                key={date.toISOString()}
                date={date}
                bookings={bookings}
                onSlotClick={onSlotClick}
                onEventClick={onEventClick}
                isToday={formatDate(date) === todayStr}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
