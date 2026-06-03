import { generateId, formatDisplayDate } from './dateUtils';

export function createApprovedNotif(booking, room, userId) {
  return {
    id: generateId(),
    userId,
    type: 'APPROVED',
    message: `Your booking for ${room.name} on ${formatDisplayDate(booking.date)} has been approved`,
    bookingId: booking.id,
    isRead: false,
    createdAt: new Date().toISOString(),
  };
}

export function createRejectedNotif(booking, room, reason, userId) {
  const reasonSuffix = reason ? `. Reason: ${reason}` : '';
  return {
    id: generateId(),
    userId,
    type: 'REJECTED',
    message: `Your booking for ${room.name} on ${formatDisplayDate(booking.date)} has been rejected${reasonSuffix}`,
    bookingId: booking.id,
    isRead: false,
    createdAt: new Date().toISOString(),
  };
}

export function createInvitedNotif(booking, room, userId) {
  return {
    id: generateId(),
    userId,
    type: 'INVITED',
    message: `You have been invited to ${booking.title} on ${formatDisplayDate(booking.date)}`,
    bookingId: booking.id,
    isRead: false,
    createdAt: new Date().toISOString(),
  };
}
