'use client';
import { getRoomColor } from '../../lib/colorMap';
import { formatDisplayTime } from '../../lib/dateUtils';

export default function EventBlock({ booking, room, topPx, heightPx, widthPct, leftPct, onClick }) {
  const color = getRoomColor(booking.roomId);
  const isRejected = booking.status === 'rejected';
  const isPending  = booking.status === 'pending';

  const style = {
    position: 'absolute',
    top: `${topPx}px`,
    height: `${Math.max(heightPx, 24)}px`,
    width: `calc(${widthPct}% - 4px)`,
    left: `calc(${leftPct}% + 2px)`,
    backgroundColor: isRejected ? '#e5e7eb' : isPending ? color.light : color.bg,
    borderColor: isRejected ? '#d1d5db' : color.border,
    borderWidth: '1px',
    borderStyle: isPending ? 'dashed' : 'solid',
    opacity: isPending ? 0.85 : 1,
    borderRadius: '6px',
    overflow: 'hidden',
    cursor: 'pointer',
    zIndex: 10,
  };

  const textColor = isRejected
    ? '#9ca3af'
    : isPending
    ? color.text
    : 'white';

  return (
    <div style={style} onClick={e => { e.stopPropagation(); onClick(booking); }}>
      <div className="px-1.5 py-1 h-full overflow-hidden">
        <p
          className="text-xs font-semibold leading-tight truncate"
          style={{ color: textColor, textDecoration: isRejected ? 'line-through' : 'none' }}
        >
          {booking.title}
        </p>
        {heightPx >= 40 && (
          <p className="text-xs leading-tight mt-0.5 truncate" style={{ color: textColor, opacity: 0.8 }}>
            {formatDisplayTime(booking.startTime)}
          </p>
        )}
        {heightPx >= 56 && room && (
          <p className="text-xs leading-tight truncate" style={{ color: textColor, opacity: 0.7 }}>
            {room.name}
          </p>
        )}
      </div>
    </div>
  );
}
