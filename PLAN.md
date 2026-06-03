# Room Booking App — MVP Build Plan

## Understanding

### Booking Flow
1. User clicks empty calendar slot → Quick Booking popup (title, room, start/end pre-filled)
2. User fills form + invites members → submits → status: **Pending**
3. Admin sees Pending in calendar + Pending Requests tab
4. Admin clicks event/card → Approve or Reject (with optional reason)
5. Status flips → notifications sent to organizer + members
6. Approved = solid color block; Pending = dashed/muted; Rejected = grey strikethrough

### Two Roles
| Role | Sees | Can Do |
|------|------|--------|
| **User** | Own calendar (organizer or invited), My Meetings, Notifications | Create booking, cancel own booking |
| **Admin** | ALL bookings across all rooms, Pending Requests, All Meetings | Approve / Reject bookings |

---

## Tech Stack

- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **State:** React Context + useState (in-memory, resets on refresh)
- **Auth:** Mock only — hardcoded users, localStorage session
- **Data:** Static JS files in `/mock` — no backend, no DB, no API routes

---

## Folder & File Structure

```
room-booking-app/
├── mock/
│   ├── users.js           # 1 admin + 3 users
│   ├── rooms.js           # 4 rooms with name, capacity, location
│   ├── bookings.js        # Seed: 1 approved, 1 pending, 1 rejected
│   └── notifications.js   # Seed notifications per user
│
├── src/
│   ├── app/
│   │   ├── layout.js                        # Server component — wraps <Providers>
│   │   ├── page.js                          # Redirect → /login or /dashboard
│   │   ├── login/page.js
│   │   └── dashboard/
│   │       ├── layout.js                    # Route guard + shell (Header + Sidebar)
│   │       ├── page.js                      # Redirect → /dashboard/calendar
│   │       ├── calendar/page.js             # User calendar
│   │       ├── my-meetings/page.js          # User My Meetings list
│   │       └── admin/
│   │           ├── pending/page.js          # Admin Pending Requests
│   │           └── all-meetings/page.js     # Admin All Meetings calendar + filters
│   │
│   ├── components/
│   │   ├── Providers.jsx                    # 'use client' — wraps all contexts
│   │   ├── auth/
│   │   │   └── LoginForm.jsx
│   │   ├── layout/
│   │   │   ├── Header.jsx                   # Logo, user name, bell icon, logout
│   │   │   ├── Sidebar.jsx                  # Nav links (role-aware)
│   │   │   └── NotificationPanel.jsx        # Slide-out from bell
│   │   ├── calendar/
│   │   │   ├── CalendarContainer.jsx        # Owns viewMode, currentDate, selectedSlot
│   │   │   ├── CalendarToolbar.jsx          # Nav arrows, Today, Week/Month toggle
│   │   │   ├── WeekView.jsx                 # 5-day time grid
│   │   │   ├── TimeGrid.jsx                 # 08:00–17:00 time labels (left column)
│   │   │   ├── DayColumn.jsx                # One day: background slots + EventBlocks
│   │   │   ├── EventBlock.jsx               # Single booking block (status-styled)
│   │   │   ├── MonthView.jsx                # 6-week × 7-day grid
│   │   │   └── MonthDayCell.jsx             # Day cell: up to 3 pills + "+N more"
│   │   ├── booking/
│   │   │   ├── QuickBookingPopup.jsx        # Floating popup on empty slot click
│   │   │   ├── BookingForm.jsx              # Shared form fields
│   │   │   ├── RoomSelector.jsx             # Room dropdown with color dot
│   │   │   ├── MemberSearch.jsx             # Search users by name/email
│   │   │   └── BookingDetailModal.jsx       # View details; admin sees Approve/Reject
│   │   ├── meetings/
│   │   │   ├── MeetingsList.jsx             # Tab wrapper (Upcoming/Pending/Past/Rejected)
│   │   │   ├── MeetingCard.jsx              # Card: room, time, title, badge, members
│   │   │   └── StatusBadge.jsx              # Pending / Approved / Rejected pill
│   │   ├── admin/
│   │   │   ├── PendingRequestsList.jsx
│   │   │   ├── PendingRequestCard.jsx       # Card + Approve/Reject buttons
│   │   │   ├── ApproveRejectDialog.jsx      # Modal with optional rejection reason
│   │   │   └── AdminCalendarFilters.jsx     # Room/status/organizer/date filter bar
│   │   └── ui/
│   │       ├── Modal.jsx
│   │       ├── Button.jsx
│   │       ├── Input.jsx
│   │       ├── Select.jsx
│   │       ├── Tabs.jsx
│   │       └── Badge.jsx
│   │
│   ├── context/
│   │   ├── AuthContext.jsx          # currentUser, login(), logout(), isLoading
│   │   ├── BookingContext.jsx       # bookings[], createBooking(), updateBookingStatus(), cancelBooking()
│   │   ├── NotificationContext.jsx  # notifications[], addNotification(), markAsRead(), unreadCount
│   │   └── RoomContext.jsx          # rooms[] (read-only), getRoomById()
│   │
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useBookings.js
│   │   ├── useNotifications.js
│   │   ├── useRooms.js
│   │   └── useCalendar.js           # getWeekDates(), date navigation helpers
│   │
│   └── lib/
│       ├── auth.js                  # authenticateUser(), localStorage read/write
│       ├── availability.js          # isSlotAvailable() — only approved bookings block slots
│       ├── dateUtils.js             # getWeekDates(), getMonthGrid(), formatTime(), toMinutes()
│       ├── colorMap.js              # roomId → Tailwind color class set
│       └── notificationFactory.js  # createApprovedNotif(), createRejectedNotif(), createInvitedNotif()
```

---

## Context Provider Order

```
AuthProvider
  RoomProvider
    NotificationProvider      ← above BookingProvider so bookings can call addNotification()
      BookingProvider
        {children}
```

---

## Key Design Decisions

### Calendar Time Grid
- Grid: 08:00–17:00 = 540 min = 18 half-hour slots
- `SLOT_HEIGHT_PX = 56` → full column = 1008px, vertically scrollable
- Event positioning (absolute inside DayColumn):
  ```
  topPx    = ((startH*60 + startM) - 480) / 30 * SLOT_HEIGHT_PX
  heightPx = (durationMinutes / 30) * SLOT_HEIGHT_PX
  ```
- `e.stopPropagation()` inside EventBlock prevents slot-click from firing

### EventBlock Visual Variants
| Status | Style |
|--------|-------|
| Approved | Solid room-color bg, white text |
| Pending | Light room-color bg + dashed border + 80% opacity |
| Rejected | `bg-gray-200`, `text-gray-400`, `line-through` |

### Availability Rule
Only **approved** bookings block a room. Two pending bookings may overlap — admin resolves at approval time. `updateBookingStatus()` calls `isSlotAvailable()` before approving and shows an error if conflict exists.

### Color Coding
Each room gets a Tailwind color set (blue/green/purple/orange). Safelist these in `tailwind.config.js` to prevent purging of dynamically applied classes.

### localStorage Session
- Key: `RBA_CURRENT_USER` — stores `{ id, name, email, role }` (no passwordHash)
- AuthContext hydrates from localStorage on mount; shows spinner during `isLoading`
- Dashboard layout redirects to `/login` if no session; admin routes redirect non-admins to `/dashboard/calendar`

---

## Build Order

### Step 1 — Project Scaffold + Mock Data
- `npx create-next-app@latest . --app --tailwind --eslint`
- Create all `/mock/*.js` seed files
- Scaffold folder structure
- Configure `tailwind.config.js` safelist for room colors

### Step 2 — Auth Flow
- `AuthContext` + `useAuth` + `lib/auth.js`
- `LoginForm` + `/app/login/page.js`
- Dashboard route guard in `/app/dashboard/layout.js`

### Step 3 — My Meetings View (User)
- `BookingContext` (read + filter; createBooking stubbed)
- `MeetingsList`, `MeetingCard`, `StatusBadge`, `Tabs` UI
- `/app/dashboard/my-meetings/page.js`

### Step 4 — Calendar + Create Booking
- `lib/dateUtils.js`, `lib/availability.js`, `lib/colorMap.js`
- `WeekView`, `TimeGrid`, `DayColumn`, `EventBlock`
- `MonthView`, `MonthDayCell`
- `CalendarToolbar`, `CalendarContainer`
- `QuickBookingPopup`, `BookingForm`, `RoomSelector`, `MemberSearch`
- `createBooking()` in BookingContext
- `/app/dashboard/calendar/page.js`

### Step 5 — Notification Panel
- `NotificationContext` + `notificationFactory.js`
- `NotificationPanel` + bell icon/badge in `Header`
- Wire `addNotification` into `createBooking` (INVITED for each member)

### Step 6 — Admin Pending Requests
- `PendingRequestsList`, `PendingRequestCard`, `ApproveRejectDialog`
- `updateBookingStatus()` in BookingContext (availability guard + notifications)
- `/app/dashboard/admin/pending/page.js`

### Step 7 — Admin All Meetings Calendar
- `BookingDetailModal` (with approve/reject for admin)
- `AdminCalendarFilters`
- `/app/dashboard/admin/all-meetings/page.js`
- Reuse `CalendarContainer` with all bookings + filter state

---

## Verification Checklist

- [ ] `npm run dev` — no compile errors
- [ ] Login as `bob@company.com` (user) → `/dashboard/calendar`
- [ ] Login as `admin@company.com` (admin) → `/dashboard/admin/pending`
- [ ] User: click empty slot → popup with pre-filled room/time
- [ ] User: submit booking → event appears as Pending (dashed)
- [ ] User: My Meetings tab shows new pending booking
- [ ] Admin: Pending Requests shows the booking
- [ ] Admin: approve → booking turns solid; organizer notification unread count +1
- [ ] Admin: reject with reason → organizer notification includes reason
- [ ] Double-booking guard: admin blocked from approving a conflicting booking
- [ ] Notification panel: bell badge shows unread count; clicking marks as read
- [ ] Logout → session cleared → login page
- [ ] Admin routes inaccessible to user role
