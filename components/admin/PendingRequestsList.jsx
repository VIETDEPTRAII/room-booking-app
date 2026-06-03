'use client';
import { useBookings } from '../../context/BookingContext';
import { useRooms } from '../../context/RoomContext';
import PendingRequestCard from './PendingRequestCard';

export default function PendingRequestsList() {
  const { pendingBookings } = useBookings();
  const { getRoomById } = useRooms();

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-xl font-bold text-gray-900">Pending Requests</h1>
        {pendingBookings.length > 0 && (
          <span className="bg-yellow-100 text-yellow-800 text-sm font-semibold rounded-full px-3 py-0.5">
            {pendingBookings.length}
          </span>
        )}
      </div>

      {pendingBookings.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <svg className="w-14 h-14 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm">All caught up! No pending requests.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {pendingBookings.map(b => (
            <PendingRequestCard key={b.id} booking={b} room={getRoomById(b.roomId)} />
          ))}
        </div>
      )}
    </div>
  );
}
