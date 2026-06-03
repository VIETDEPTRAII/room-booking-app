'use client';
import { useState } from 'react';
import { useBookings } from '../../context/BookingContext';
import { formatDisplayDate, formatDisplayTime } from '../../lib/dateUtils';

export default function ApproveRejectDialog({ booking, room, action, onClose }) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const { updateBookingStatus } = useBookings();

  function handleConfirm() {
    const result = updateBookingStatus(
      booking.id,
      action,
      action === 'rejected' ? reason : null
    );
    if (!result.success) { setError(result.error); return; }
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6" onClick={e => e.stopPropagation()}>
        <h2 className="font-semibold text-gray-900 mb-1">
          {action === 'approved' ? 'Approve Booking' : 'Reject Booking'}
        </h2>
        <p className="text-sm text-gray-500 mb-4">
          {booking.title} · {room?.name} · {formatDisplayDate(booking.date)}{' '}
          {formatDisplayTime(booking.startTime)}–{formatDisplayTime(booking.endTime)}
        </p>

        {action === 'rejected' && (
          <div className="mb-4">
            <label className="block text-xs font-medium text-gray-700 mb-1">Rejection reason (optional)</label>
            <textarea
              value={reason}
              onChange={e => setReason(e.target.value)}
              rows={3}
              placeholder="Explain why this booking is rejected…"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 resize-none"
            />
          </div>
        )}

        {error && (
          <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2 mb-3">{error}</p>
        )}

        <div className="flex gap-2">
          <button onClick={onClose} className="flex-1 border border-gray-300 text-gray-700 rounded-lg py-2 text-sm hover:bg-gray-50">
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className={`flex-1 text-white rounded-lg py-2 text-sm font-medium transition-colors ${
              action === 'approved' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            {action === 'approved' ? 'Approve' : 'Reject'}
          </button>
        </div>
      </div>
    </div>
  );
}
