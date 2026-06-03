'use client';
import { getRoomColor } from '../../lib/colorMap';
import { useRooms } from '../../context/RoomContext';

export default function MonthDayCell({ cell, bookings, onEventClick, onDayClick }) {
  const { getRoomById } = useRooms();
  const MAX_VISIBLE = 3;
  const visible = bookings.slice(0, MAX_VISIBLE);
  const overflow = bookings.length - MAX_VISIBLE;

  return (
    <div
      className={`min-h-24 p-1 border-b border-r border-gray-200 ${!cell.isCurrentMonth ? 'bg-gray-50' : 'bg-white'} cursor-pointer hover:bg-blue-50/30 transition-colors`}
      onClick={() => onDayClick(cell.date)}
    >
      <div className="flex justify-end mb-1">
        <span className={`text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full ${
          cell.isToday ? 'bg-blue-600 text-white' :
          cell.isCurrentMonth ? 'text-gray-800' : 'text-gray-400'
        }`}>
          {cell.date.getDate()}
        </span>
      </div>

      <div className="space-y-0.5">
        {visible.map(b => {
          const color = getRoomColor(b.roomId);
          const room  = getRoomById(b.roomId);
          const isRejected = b.status === 'rejected';
          const isPending  = b.status === 'pending';
          return (
            <button
              key={b.id}
              onClick={e => { e.stopPropagation(); onEventClick(b); }}
              className="w-full text-left rounded px-1 py-0.5 text-xs truncate"
              style={{
                backgroundColor: isRejected ? '#e5e7eb' : isPending ? color.light : color.bg,
                color: isRejected ? '#9ca3af' : isPending ? color.text : 'white',
                borderLeft: `2px solid ${isRejected ? '#d1d5db' : color.border}`,
                textDecoration: isRejected ? 'line-through' : 'none',
                opacity: isPending ? 0.85 : 1,
              }}
            >
              {b.startTime} {b.title}
            </button>
          );
        })}
        {overflow > 0 && (
          <button
            onClick={e => { e.stopPropagation(); onDayClick(cell.date); }}
            className="text-xs text-blue-600 hover:underline pl-1"
          >
            +{overflow} more
          </button>
        )}
      </div>
    </div>
  );
}
