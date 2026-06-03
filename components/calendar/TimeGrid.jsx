const SLOT_HEIGHT = 56;
const START_HOUR = 8;
const END_HOUR = 17;

export { SLOT_HEIGHT, START_HOUR, END_HOUR };

export default function TimeGrid() {
  const slots = [];
  for (let h = START_HOUR; h < END_HOUR; h++) {
    slots.push(`${String(h).padStart(2, '0')}:00`);
    slots.push(`${String(h).padStart(2, '0')}:30`);
  }

  return (
    <div className="w-14 flex-shrink-0 border-r border-gray-200 bg-white">
      <div className="h-10 border-b border-gray-200" />
      {slots.map((label, i) => (
        <div
          key={label}
          className="flex items-start justify-end pr-2 text-xs text-gray-400"
          style={{ height: SLOT_HEIGHT }}
        >
          {i % 2 === 0 && <span className="-mt-2">{label}</span>}
        </div>
      ))}
    </div>
  );
}
