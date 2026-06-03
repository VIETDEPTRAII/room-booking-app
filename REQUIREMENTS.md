# Internal Meeting Room Booking System — Product Requirements

## 1. Product Overview

An internal web-based meeting room booking system for company staff. Users can request meeting rooms, invite colleagues, and track booking status. Admins review and approve or reject booking requests, and have full visibility over all scheduled meetings.

Company working hours: **08:00 – 17:00**, Monday to Friday.
All meeting bookings must fall within this window.

---

## 2. Roles

| Role | Description |
|---|---|
| **User** | Regular employee. Can book rooms, invite members, view own meetings and notifications. |
| **Admin** | Company administrator. Can approve/reject booking requests and view all meetings. |

---

## 3. Core Features

### 3.1 Authentication
- Users and admins log in via email and password
- Role-based access: User vs Admin
- Session persists until logout

---

### 3.2 User — Room Booking

#### Create a Booking Request
- Select a meeting room (from available rooms)
- Select date, start time, and end time
  - Time must be within working hours: 08:00 – 17:00
  - Minimum booking duration: 30 minutes
- Add a meeting title and optional description
- Invite internal members by searching name or email
- Submit request → status becomes **Pending**

#### Booking Status
Each booking request has one of 3 statuses:

| Status | Description |
|---|---|
| 🟡 **Pending** | Submitted, waiting for admin approval |
| ✅ **Approved** | Admin has approved the booking |
| ❌ **Rejected** | Admin has rejected the booking |

---

### 3.3 User — My Meetings View

A personal dashboard showing all meetings the user is involved in (as organizer or invited member), grouped by status:

- **Upcoming meetings** — approved bookings scheduled in the future
- **Pending requests** — submitted but not yet reviewed
- **Past meetings** — meetings that have already ended
- **Rejected requests** — bookings that were declined

Each meeting card shows:
- Room name
- Date and time
- Meeting title
- Status badge
- List of invited members

---

### 3.4 User — Notifications

Users receive in-app notifications for:

| Event | Notification |
|---|---|
| Invited to a meeting | "You have been invited to [Meeting Title] on [Date]" |
| Booking approved | "Your booking for [Room] on [Date] has been approved" |
| Booking rejected | "Your booking for [Room] on [Date] has been rejected" |
| Meeting starting soon | "Reminder: [Meeting Title] starts in 30 minutes" |
| Meeting ended | "[Meeting Title] has ended" |

Notification panel accessible via a bell icon in the header.
Unread count badge shown on the icon.

---

### 3.5 Admin — Booking Approval

Admin sees a list of all **Pending** booking requests:
- Meeting title, room, date/time, organizer name
- List of invited members
- Actions: **Approve** or **Reject** (with optional rejection reason)

On approval:
- Status changes to Approved
- All invited members and organizer receive a notification

On rejection:
- Status changes to Rejected
- Organizer receives a notification with rejection reason (if provided)

---

### 3.6 Admin — All Meetings View

Admin can view all meetings across all rooms and statuses:
- Filter by: date range, room, status, organizer
- Calendar view (week/month) and list view
- Each entry shows: room, time, organizer, members, status

---

## 4. Data Models

### User
```json
{
  "id": "uuid",
  "name": "string",
  "email": "string",
  "passwordHash": "string",
  "role": "user | admin",
  "createdAt": "datetime"
}
```

### Room
```json
{
  "id": "uuid",
  "name": "string",
  "capacity": "number",
  "location": "string",
  "description": "string",
  "isActive": "boolean"
}
```

### Booking
```json
{
  "id": "uuid",
  "roomId": "uuid",
  "organizerId": "uuid",
  "title": "string",
  "description": "string",
  "date": "YYYY-MM-DD",
  "startTime": "HH:MM",
  "endTime": "HH:MM",
  "status": "pending | approved | rejected",
  "rejectionReason": "string | null",
  "members": ["userId", "userId"],
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### Notification
```json
{
  "id": "uuid",
  "userId": "uuid",
  "type": "INVITED | APPROVED | REJECTED | REMINDER | ENDED",
  "message": "string",
  "bookingId": "uuid",
  "isRead": "boolean",
  "createdAt": "datetime"
}
```

---

## 5. Business Rules

- Bookings can only be made within **08:00 – 17:00**
- A room cannot be double-booked (no overlapping approved bookings for the same room and time)
- Only the **organizer** can cancel a pending or approved booking
- Admin cannot book rooms themselves (admin role is management only) ← clarify if needed
- Notifications are in-app only for MVP (no email)

---

## 6. UI/UX Expectations

### Visual Reference
- Overall style: **Google Calendar** — clean grid layout, time slots, color-coded events
- Reference: https://calendar.google.com

### User Side
- Login page
- **Calendar View** (main screen) — Google Calendar style:
  - Toggle between **Week view** and **Month view**
  - Week view: vertical time grid (08:00–17:00), each room shown as a column or color-coded lane
  - Month view: compact event blocks per day
  - Approved bookings shown as colored event blocks on the calendar
  - Pending bookings shown with a distinct style (e.g. dashed border or muted color)
- **Quick Booking via Click:**
  - User clicks on an empty time slot on the calendar
  - A small popup appears (like Google Calendar's quick event creator) with:
    - Meeting title (required)
    - Room selector (pre-filled based on column if week view)
    - Start time / End time (pre-filled based on clicked slot)
    - Invite members (search by name/email)
  - "Submit for Approval" button → closes popup, slot appears as Pending on calendar
- **My Meetings sidebar or tab** — list view grouped by: upcoming, pending, past
- Notification panel (bell icon, unread count)

### Admin Side
- Login page (shared with user, role-based redirect)
- **Calendar View** — same Google Calendar style, shows ALL rooms and ALL bookings
  - Toggle between Week view and Month view
  - Filter by room, status, organizer
  - Click on any event block → see booking details + Approve / Reject actions
- **Pending Requests list** — separate tab for quick batch review

### Visual Style
- Clean, minimal, Google Calendar aesthetic
- Color coding per room (each room gets its own color, like Google Calendar's calendar colors)
- Status reflected via visual style:
  - 🟡 Semi-transparent / dashed border = Pending
  - 🟢 Solid block = Approved
  - 🔴 Strikethrough or greyed out = Rejected
- Responsive: desktop-first

---

## 7. Technical Constraints

### MVP Phase (Current)
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Data & State:** Mock data via static JSON files or hardcoded fixtures — no real database
- **Auth:** Mock login only (hardcoded users with role: user | admin) — no real JWT
- **Storage:** React state + localStorage for session persistence (e.g. current logged-in user)
- **Notifications:** In-app only, driven by mock data
- **No backend, no API calls** — everything runs client-side

### Why Next.js over plain React
- When backend is added later, use Next.js API Routes (no need to set up a separate Express server)
- Built-in support for NextAuth when real auth is needed
- Easy deployment to Vercel

### Future Phase (Post-MVP)
- **Backend:** Next.js API Routes (replacing mock data layer)
- **Database:** PostgreSQL
- **Auth:** NextAuth or JWT
- **Notifications:** Real-time via polling or WebSocket

---

## 8. MVP Scope

| Feature | Priority |
|---|---|
| Login (user + admin, role-based) | ✅ Must have |
| Calendar view — Week view (Google Calendar style) | ✅ Must have |
| Calendar view — Month view | ✅ Must have |
| Toggle between Week / Month view | ✅ Must have |
| Click empty slot → quick booking popup | ✅ Must have |
| Booking status visual on calendar (pending/approved/rejected) | ✅ Must have |
| My Meetings list view (upcoming, pending, past) | ✅ Must have |
| In-app notifications (invited, approved, rejected) | ✅ Must have |
| Admin: click event on calendar → approve / reject | ✅ Must have |
| Admin: pending requests list tab | ✅ Must have |
| Room availability check (no double booking) | ✅ Must have |
| Color coding per room | ✅ Must have |
| Admin: filter calendar by room / status / organizer | 🟡 Nice to have |
| Cancellation by organizer | 🟡 Nice to have |
| Meeting reminder notification (30 min before) | 🟡 Nice to have |
| Drag to resize/move booking on calendar | ❌ Out of scope for MVP |
| Email notifications | ❌ Out of scope for MVP |
| Recurring meetings | ❌ Out of scope for MVP |
| Room resource management (projector, whiteboard) | ❌ Out of scope for MVP |
| Audit log | ❌ Out of scope for MVP |

---

## 9. Instructions for Claude Code

### Context
This is a **frontend-only MVP** built with Next.js (App Router) and Tailwind CSS.
There is no backend, no database, and no real authentication.
All data is mocked. Do NOT create API routes, server actions, or any backend logic.

### Before Writing Any Code
1. Read this file fully
2. Confirm your understanding of:
   - The booking flow (create → pending → approved/rejected)
   - The two roles (User vs Admin) and what each can see
3. Propose a folder and component structure
4. Wait for confirmation before writing code

### Mock Data Strategy
- Create a `/mock` folder with static JSON or JS files:
  - `users.js` — list of users with roles (at least 1 admin, 2–3 regular users)
  - `rooms.js` — list of meeting rooms
  - `bookings.js` — sample bookings in various statuses
  - `notifications.js` — sample notifications per user
- Use localStorage to simulate the "logged-in user" session
- Use React state (useState / useContext) to manage data changes during the session
- Data resets on page refresh — this is acceptable for MVP

### Build Order
- Step 1: Mock data files + folder structure
- Step 2: Auth flow (mock login page, role-based redirect, localStorage session)
- Step 3: User dashboard — My Meetings view (upcoming, pending, past)
- Step 4: Create Booking form (room picker, date/time, member invite)
- Step 5: Notification panel (bell icon, unread count, list)
- Step 6: Admin panel — Pending Requests with Approve / Reject actions
- Step 7: Admin panel — All Meetings view with filters

### Rules
- Do NOT create any backend code, API routes, or server-side logic
- Do NOT use any database or ORM
- Do NOT use real authentication libraries (no NextAuth for MVP)
- Keep components small and readable
- Use Tailwind CSS for all styling — no custom CSS files
- MVP only — do not add features not listed in Section 8
