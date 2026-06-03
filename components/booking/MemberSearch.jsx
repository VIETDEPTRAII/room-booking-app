'use client';
import { useState } from 'react';
import { USERS } from '../../mock/users';
import { useAuth } from '../../context/AuthContext';

export default function MemberSearch({ selected, onChange }) {
  const [query, setQuery] = useState('');
  const { currentUser } = useAuth();

  const results = query.length > 0
    ? USERS.filter(u =>
        u.id !== currentUser?.id &&
        !selected.includes(u.id) &&
        (u.name.toLowerCase().includes(query.toLowerCase()) ||
         u.email.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  const selectedUsers = USERS.filter(u => selected.includes(u.id));

  return (
    <div>
      <div className="flex flex-wrap gap-1 mb-1.5">
        {selectedUsers.map(u => (
          <span key={u.id} className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 text-xs rounded-full px-2 py-0.5">
            {u.name}
            <button onClick={() => onChange(selected.filter(id => id !== u.id))} className="hover:text-blue-900 ml-0.5">×</button>
          </span>
        ))}
      </div>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search by name or email…"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {results.length > 0 && (
          <div className="absolute z-10 w-full bg-white border border-gray-200 rounded-lg shadow-lg mt-1 overflow-hidden">
            {results.map(u => (
              <button
                key={u.id}
                type="button"
                onClick={() => { onChange([...selected, u.id]); setQuery(''); }}
                className="w-full text-left px-3 py-2 text-sm hover:bg-blue-50 flex flex-col"
              >
                <span className="font-medium text-gray-800">{u.name}</span>
                <span className="text-xs text-gray-500">{u.email}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
