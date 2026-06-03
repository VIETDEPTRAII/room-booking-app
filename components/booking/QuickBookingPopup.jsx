'use client';
import { useState } from 'react';
import { useBookings } from '../../context/BookingContext';
import { useRooms } from '../../context/RoomContext';
import { useAuth } from '../../context/AuthContext';
import { validateBookingTimes, isSlotAvailable } from '../../lib/availability';
import { formatDate } from '../../lib/dateUtils';
import MemberSearch from './MemberSearch';

export default function QuickBookingPopup({ slot, onClose }) {
  const { rooms } = useRooms();
  const { bookings, createBooking } = useBookings();
  const { currentUser } = useAuth();

  const activeRooms = rooms.filter(r => r.isActive);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [roomId, setRoomId] = useState(slot?.roomId ?? activeRooms[0]?.id ?? '');
  const [date, setDate] = useState(slot?.date ?? formatDate(new Date()));
  const [startTime, setStartTime] = useState(slot?.startTime ?? '09:00');
  const [endTime, setEndTime] = useState(slot?.endTime ?? '10:00');
  const [members, setMembers] = useState([]);
  const [errors, setErrors] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    const timeErrors = validateBookingTimes(date, startTime, endTime);
    if (!isSlotAvailable(roomId, date, startTime, endTime, bookings)) {
      timeErrors.push('This room is already booked for that time');
    }
    if (!title.trim()) timeErrors.unshift('Meeting title is required');
    if (timeErrors.length) { setErrors(timeErrors); return; }

    createBooking({
      roomId,
      organizerId: currentUser.id,
      title: title.trim(),
      description: description.trim(),
      date,
      startTime,
      endTime,
      members,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">New Booking</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Meeting Title *</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Sprint Planning"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Room</label>
            <select
              value={roomId}
              onChange={e => setRoomId(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {activeRooms.map(r => (
                <option key={r.id} value={r.id}>{r.name} (cap. {r.capacity})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Start Time</label>
              <input
                type="time"
                value={startTime}
                min="08:00"
                max="17:00"
                onChange={e => setStartTime(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">End Time</label>
              <input
                type="time"
                value={endTime}
                min="08:00"
                max="17:00"
                onChange={e => setEndTime(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Invite Members</label>
            <MemberSearch selected={members} onChange={setMembers} />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Description (optional)</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={2}
              placeholder="Meeting agenda or notes…"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          {errors.length > 0 && (
            <ul className="bg-red-50 rounded-lg px-3 py-2 space-y-1">
              {errors.map((e, i) => (
                <li key={i} className="text-xs text-red-600">• {e}</li>
              ))}
            </ul>
          )}

          <div className="flex gap-2 pt-1">
            <button type="button" onClick={onClose} className="flex-1 border border-gray-300 text-gray-700 rounded-lg py-2 text-sm hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-blue-700 transition-colors">
              Submit for Approval
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
