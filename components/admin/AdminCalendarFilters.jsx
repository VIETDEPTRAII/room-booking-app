'use client';
import { useRooms } from '../../context/RoomContext';
import { USERS } from '../../mock/users';

export default function AdminCalendarFilters({ filters, onChange }) {
  const { rooms } = useRooms();
  const organizers = USERS.filter(u => u.role === 'user');

  function update(key, value) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="flex flex-wrap items-center gap-3 px-4 py-2 bg-white border-b border-gray-200">
      <span className="text-xs font-medium text-gray-500 flex-shrink-0">Filter:</span>

      <select
        value={filters.roomId}
        onChange={e => update('roomId', e.target.value)}
        className="border border-gray-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Rooms</option>
        {rooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
      </select>

      <select
        value={filters.status}
        onChange={e => update('status', e.target.value)}
        className="border border-gray-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Statuses</option>
        <option value="pending">Pending</option>
        <option value="approved">Approved</option>
        <option value="rejected">Rejected</option>
      </select>

      <select
        value={filters.organizerId}
        onChange={e => update('organizerId', e.target.value)}
        className="border border-gray-300 rounded-lg px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Organizers</option>
        {organizers.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
      </select>

      {(filters.roomId || filters.status || filters.organizerId) && (
        <button
          onClick={() => onChange({ roomId: '', status: '', organizerId: '' })}
          className="text-xs text-blue-600 hover:underline"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
