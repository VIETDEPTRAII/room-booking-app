# Room Booking App

An internal meeting room booking system for company staff. Users request rooms, invite colleagues, and track booking status. Admins review and approve or reject requests.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo Accounts

| Email | Password | Role |
|-------|----------|------|
| admin@company.com | admin123 | Admin |
| bob@company.com | bob123 | User |
| carol@company.com | carol123 | User |
| dan@company.com | dan123 | User |

## Features

**Users**
- Google Calendar–style week and month views
- Click any empty time slot to create a booking
- Invite colleagues by name or email
- Track bookings by status: Pending, Approved, Rejected
- In-app notifications (bell icon) for invites, approvals, and rejections

**Admins**
- View all bookings across all rooms on a shared calendar
- Approve or reject pending requests (with optional rejection reason)
- Filter the calendar by room, status, or organizer

## Business Rules

- Bookings must fall within **08:00–17:00, Monday–Friday**
- Minimum booking duration is **30 minutes**
- A room cannot be double-booked — only approved bookings block a slot
- Only the organizer can cancel a booking

## Tech Stack

- **Next.js 16** (App Router) — client-side only for MVP; no API routes
- **Tailwind CSS v4**
- **React Context** for state — resets on page refresh (no database)
- Mock auth via localStorage — no real JWT or NextAuth

## Scripts

```bash
npm run dev      # development server
npm run build    # production build
npm run lint     # ESLint
```

## Roadmap (Post-MVP)

- [ ] Next.js API Routes replacing the mock data layer
- [ ] PostgreSQL database
- [ ] NextAuth for real authentication
- [ ] Real-time notifications via polling or WebSocket
- [ ] Booking cancellation notifications
- [ ] Meeting reminder (30 min before)
