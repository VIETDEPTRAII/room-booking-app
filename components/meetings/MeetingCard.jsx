'use client';
import StatusBadge from './StatusBadge';
import { formatDisplayDate, formatDisplayTime } from '../../lib/dateUtils';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../context/BookingContext';
import { USERS } from '../../mock/users';

export default function MeetingCard({ booking, room }) {
  const { currentUser } = useAuth();
  const { cancelBooking } = useBookings();
  const isOrganizer = booking.organizerId === currentUser?.id;
  const canCancel = isOrganizer && (booking.status === 'pending' || booking.status === 'approved');

  const members = booking.members
    .map(id => USERS.find(u => u.id === id))
    .filter(Boolean);

  const organizer = USERS.find(u => u.id === booking.organizerId);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-gray-900 text-sm leading-tight">{booking.title}</h3>
        <StatusBadge status={booking.status} />
      </div>

      <div className="space-y-1 text-xs text-gray-500 mb-3">
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          <span>{room?.name ?? 'Unknown Room'} · {room?.location}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{formatDisplayDate(booking.date)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{formatDisplayTime(booking.startTime)} – {formatDisplayTime(booking.endTime)}</span>
        </div>
        {!isOrganizer && (
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>Organizer: {organizer?.name}</span>
          </div>
        )}
      </div>

      {booking.rejectionReason && (
        <p className="text-xs text-red-600 bg-red-50 rounded px-2 py-1 mb-3">
          Reason: {booking.rejectionReason}
        </p>
      )}

      {members.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {members.map(m => (
            <span key={m.id} className="bg-gray-100 text-gray-600 text-xs rounded-full px-2 py-0.5">
              {m.name}
            </span>
          ))}
        </div>
      )}

      {canCancel && (
        <button
          onClick={() => cancelBooking(booking.id)}
          className="text-xs text-red-600 hover:text-red-800 hover:underline"
        >
          Cancel booking
        </button>
      )}
    </div>
  );
}
