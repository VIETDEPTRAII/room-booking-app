'use client';
import { useState } from 'react';
import { formatDisplayDate, formatDisplayTime } from '../../lib/dateUtils';
import ApproveRejectDialog from './ApproveRejectDialog';
import { USERS } from '../../mock/users';

export default function PendingRequestCard({ booking, room }) {
  const [dialog, setDialog] = useState(null);
  const organizer = USERS.find(u => u.id === booking.organizerId);
  const members = booking.members.map(id => USERS.find(u => u.id === id)).filter(Boolean);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-gray-900 text-sm">{booking.title}</h3>
        <span className="text-xs bg-yellow-100 text-yellow-800 rounded-full px-2 py-0.5 flex-shrink-0">Pending</span>
      </div>

      <div className="space-y-1 text-xs text-gray-500 mb-3">
        <div className="flex items-center gap-1.5">
          <span>📍</span><span>{room?.name} · {room?.location}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span>📅</span><span>{formatDisplayDate(booking.date)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span>🕐</span><span>{formatDisplayTime(booking.startTime)} – {formatDisplayTime(booking.endTime)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span>👤</span><span>Organizer: {organizer?.name}</span>
        </div>
      </div>

      {members.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {members.map(m => (
            <span key={m.id} className="bg-gray-100 text-gray-600 text-xs rounded-full px-2 py-0.5">{m.name}</span>
          ))}
        </div>
      )}

      {booking.description && (
        <p className="text-xs text-gray-500 bg-gray-50 rounded px-2 py-1.5 mb-3">{booking.description}</p>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => setDialog('approved')}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-lg py-1.5 text-xs font-medium transition-colors"
        >
          ✅ Approve
        </button>
        <button
          onClick={() => setDialog('rejected')}
          className="flex-1 border border-red-300 text-red-600 hover:bg-red-50 rounded-lg py-1.5 text-xs font-medium transition-colors"
        >
          ❌ Reject
        </button>
      </div>

      {dialog && (
        <ApproveRejectDialog
          booking={booking}
          room={room}
          action={dialog}
          onClose={() => setDialog(null)}
        />
      )}
    </div>
  );
}
