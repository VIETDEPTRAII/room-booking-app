'use client';
import { SLOT_HEIGHT, START_HOUR, END_HOUR } from './TimeGrid';
import EventBlock from './EventBlock';
import { formatDate, toMinutes } from '../../lib/dateUtils';
import { useRooms } from '../../context/RoomContext';

const TOTAL_SLOTS = (END_HOUR - START_HOUR) * 2;
const GRID_HEIGHT = TOTAL_SLOTS * SLOT_HEIGHT;
const GRID_START_MIN = START_HOUR * 60;

function layoutEvents(bookings) {
  const sorted = [...bookings].sort((a, b) => toMinutes(a.startTime) - toMinutes(b.startTime));
  const columns = [];

  sorted.forEach(b => {
    const bStart = toMinutes(b.startTime);
    const bEnd   = toMinutes(b.endTime);
    let placed = false;
    for (const col of columns) {
      const last = col[col.length - 1];
      if (toMinutes(last.endTime) <= bStart) {
        col.push(b);
        placed = true;
        break;
      }
    }
    if (!placed) columns.push([b]);
  });

  const result = [];
  columns.forEach((col, colIdx) => {
    col.forEach(b => {
      result.push({ booking: b, colIdx, totalCols: columns.length });
    });
  });
  return result;
}

export default function DayColumn({ date, bookings, onSlotClick, onEventClick, isToday }) {
  const { getRoomById } = useRooms();
  const dateStr = formatDate(date);
  const dayBookings = bookings.filter(b => b.date === dateStr);
  const laid = layoutEvents(dayBookings);

  const dayLabel = date.toLocaleDateString('en-US', { weekday: 'short' });
  const dayNum   = date.getDate();

  function handleSlotClick(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetY = e.clientY - rect.top;
    const slotIndex = Math.floor(offsetY / SLOT_HEIGHT);
    const minutesFromStart = slotIndex * 30;
    const totalMinutes = GRID_START_MIN + minutesFromStart;
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    const startTime = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    const endH = Math.floor((totalMinutes + 60) / 60);
    const endM = (totalMinutes + 60) % 60;
    const endTime = `${String(Math.min(endH, 17)).padStart(2, '0')}:${String(endM).padStart(2, '0')}`;
    onSlotClick({ date: dateStr, startTime, endTime });
  }

  return (
    <div className="flex-1 min-w-0 border-r border-gray-200 last:border-r-0">
      <div className={`h-10 border-b border-gray-200 flex items-center justify-center sticky top-0 bg-white z-10 ${isToday ? 'bg-blue-50' : ''}`}>
        <div className="text-center">
          <span className="text-xs text-gray-500 uppercase tracking-wide">{dayLabel}</span>
          <div className={`text-sm font-semibold leading-none mt-0.5 ${isToday ? 'bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center mx-auto' : 'text-gray-800'}`}>
            {dayNum}
          </div>
        </div>
      </div>

      <div
        className="relative cursor-pointer"
        style={{ height: GRID_HEIGHT }}
        onClick={handleSlotClick}
      >
        {Array.from({ length: TOTAL_SLOTS }).map((_, i) => (
          <div
            key={i}
            className={`absolute w-full border-b ${i % 2 === 0 ? 'border-gray-200' : 'border-gray-100'} hover:bg-blue-50/50 transition-colors`}
            style={{ top: i * SLOT_HEIGHT, height: SLOT_HEIGHT }}
          />
        ))}

        {laid.map(({ booking, colIdx, totalCols }) => {
          const startMin = toMinutes(booking.startTime);
          const endMin   = toMinutes(booking.endTime);
          const topPx    = ((startMin - GRID_START_MIN) / 30) * SLOT_HEIGHT;
          const heightPx = ((endMin - startMin) / 30) * SLOT_HEIGHT;
          const widthPct = 100 / totalCols;
          const leftPct  = colIdx * widthPct;
          return (
            <EventBlock
              key={booking.id}
              booking={booking}
              room={getRoomById(booking.roomId)}
              topPx={topPx}
              heightPx={heightPx}
              widthPct={widthPct}
              leftPct={leftPct}
              onClick={onEventClick}
            />
          );
        })}
      </div>
    </div>
  );
}
