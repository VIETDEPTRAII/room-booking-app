'use client';
import { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../context/BookingContext';
import { useRooms } from '../../context/RoomContext';
import MeetingCard from './MeetingCard';
import { isPast, isFuture } from '../../lib/dateUtils';

const TABS = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'pending',  label: 'Pending'  },
  { id: 'past',     label: 'Past'     },
  { id: 'rejected', label: 'Rejected' },
];

export default function MeetingsList() {
  const [activeTab, setActiveTab] = useState('upcoming');
  const { currentUser } = useAuth();
  const { getBookingsForUser } = useBookings();
  const { getRoomById } = useRooms();

  const myBookings = useMemo(
    () => getBookingsForUser(currentUser?.id),
    [currentUser, getBookingsForUser]
  );

  const groups = useMemo(() => ({
    upcoming: myBookings.filter(b => b.status === 'approved' && isFuture(b.date, b.startTime)),
    pending:  myBookings.filter(b => b.status === 'pending'),
    past:     myBookings.filter(b => b.status === 'approved' && isPast(b.date, b.endTime)),
    rejected: myBookings.filter(b => b.status === 'rejected'),
  }), [myBookings]);

  const displayed = groups[activeTab] ?? [];

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-xl font-bold text-gray-900 mb-6">My Meetings</h1>

      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-6">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
            {groups[tab.id]?.length > 0 && (
              <span className={`rounded-full px-1.5 py-0.5 text-xs ${
                activeTab === tab.id ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-500'
              }`}>
                {groups[tab.id].length}
              </span>
            )}
          </button>
        ))}
      </div>

      {displayed.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <svg className="w-12 h-12 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-sm">No {activeTab} meetings</p>
        </div>
      ) : (
        <div className="space-y-3">
          {displayed.map(b => (
            <MeetingCard key={b.id} booking={b} room={getRoomById(b.roomId)} />
          ))}
        </div>
      )}
    </div>
  );
}
