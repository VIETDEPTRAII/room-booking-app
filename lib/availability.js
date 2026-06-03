import { toMinutes } from './dateUtils';

export function isSlotAvailable(roomId, date, startTime, endTime, bookings, excludeBookingId = null) {
  const newStart = toMinutes(startTime);
  const newEnd = toMinutes(endTime);

  return !bookings.some(b =>
    b.id !== excludeBookingId &&
    b.roomId === roomId &&
    b.date === date &&
    b.status === 'approved' &&
    toMinutes(b.startTime) < newEnd &&
    toMinutes(b.endTime) > newStart
  );
}

export function validateBookingTimes(date, startTime, endTime) {
  const errors = [];
  const start = toMinutes(startTime);
  const end = toMinutes(endTime);

  if (start < toMinutes('08:00')) errors.push('Start time must be 08:00 or later');
  if (end > toMinutes('17:00')) errors.push('End time must be 17:00 or earlier');
  if (end <= start) errors.push('End time must be after start time');
  if (end - start < 30) errors.push('Minimum booking duration is 30 minutes');

  const d = new Date(date + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (d < today) errors.push('Booking date cannot be in the past');

  const dow = d.getDay();
  if (dow === 0 || dow === 6) errors.push('Bookings must be on weekdays (Mon–Fri)');

  return errors;
}
