const ROOM_COLORS = {
  r1: { bg: '#3b82f6', light: '#eff6ff', border: '#3b82f6', text: '#1d4ed8' },
  r2: { bg: '#22c55e', light: '#f0fdf4', border: '#22c55e', text: '#15803d' },
  r3: { bg: '#a855f7', light: '#faf5ff', border: '#a855f7', text: '#7e22ce' },
  r4: { bg: '#f97316', light: '#fff7ed', border: '#f97316', text: '#c2410c' },
};

const FALLBACK = { bg: '#6b7280', light: '#f9fafb', border: '#6b7280', text: '#374151' };

export function getRoomColor(roomId) {
  return ROOM_COLORS[roomId] ?? FALLBACK;
}
