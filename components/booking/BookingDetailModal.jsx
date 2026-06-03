'use client';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../context/BookingContext';
import StatusBadge from '../meetings/StatusBadge';
import { formatDisplayDate, formatDisplayTime } from '../../lib/dateUtils';
import { USERS } from '../../mock/users';

export default function BookingDetailModal({ booking, room, onClose }) {
  const { currentUser } = useAuth();
  const { updateBookingStatus } = useBookings();
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  const isAdmin = currentUser?.role === 'admin';
  const organizer = USERS.find(u => u.id === booking.organizerId);
  const members = booking.members.map(id => USERS.find(u => u.id === id)).filter(Boolean);

  function handleApprove() {
    const result = updateBookingStatus(booking.id, 'approved');
    if (!result.success) { setError(result.error); return; }
    onClose();
  }

  function handleReject() {
    if (!rejecting) { setRejecting(true); return; }
    const result = updateBookingStatus(booking.id, 'rejected', reason);
    if (!result.success) { setError(result.error); return; }
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="font-semibold text-gray-900">{booking.title}</h2>
            <div className="mt-1"><StatusBadge status={booking.status} /></div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-gray-400">📍</span>
            <span>{room?.name} · {room?.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">📅</span>
            <span>{formatDisplayDate(booking.date)}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">🕐</span>
            <span>{formatDisplayTime(booking.startTime)} – {formatDisplayTime(booking.endTime)}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">👤</span>
            <span>Organizer: {organizer?.name}</span>
          </div>
        </div>

        {booking.description && (
          <p className="text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2 mb-4">{booking.description}</p>
        )}

        {booking.rejectionReason && (
          <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2 mb-4">
            Rejection reason: {booking.rejectionReason}
          </p>
        )}

        {members.length > 0 && (
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-500 mb-1.5">Invited members</p>
            <div className="flex flex-wrap gap-1">
              {members.map(m => (
                <span key={m.id} className="bg-gray-100 text-gray-600 text-xs rounded-full px-2 py-0.5">{m.name}</span>
              ))}
            </div>
          </div>
        )}

        {error && (
          <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2 mb-3">{error}</p>
        )}

        {isAdmin && booking.status === 'pending' && (
          <div className="space-y-2 border-t pt-4">
            {rejecting && (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Rejection reason (optional)</label>
                <textarea
                  value={reason}
                  onChange={e => setReason(e.target.value)}
                  rows={2}
                  placeholder="Explain why the booking is rejected…"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
                />
              </div>
            )}
            <div className="flex gap-2">
              {!rejecting && (
                <button
                  onClick={handleApprove}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-lg py-2 text-sm font-medium transition-colors"
                >
                  ✅ Approve
                </button>
              )}
              <button
                onClick={handleReject}
                className={`flex-1 ${rejecting ? 'bg-red-600 hover:bg-red-700' : 'border border-red-300 text-red-600 hover:bg-red-50'} rounded-lg py-2 text-sm font-medium transition-colors`}
              >
                {rejecting ? 'Confirm Reject' : '❌ Reject'}
              </button>
              {rejecting && (
                <button
                  onClick={() => setRejecting(false)}
                  className="px-3 border border-gray-300 text-gray-600 rounded-lg py-2 text-sm hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
