# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server (http://localhost:3000)
npm run build     # production build — run this to verify no compile errors
npm run lint      # ESLint check
```

No test suite exists yet.

## Architecture

### Constraints (MVP)
This is a **client-side-only** app. No backend, no API routes, no database, no real auth. All data lives in React state (resets on refresh). Do not add server actions, API routes, or any server-side logic.

### Data flow
All state originates from the static seed files in `/mock/*.js` and is lifted into four React contexts. The context provider tree (in `components/Providers.jsx`) is:

```
AuthProvider → RoomProvider → NotificationProvider → BookingProvider → app
```

`BookingProvider` receives `rooms` and `addNotifications` as props (injected by an inner `InnerProviders` wrapper inside `Providers.jsx`) to avoid circular context dependencies — `BookingContext` needs to fire notifications when bookings change, but `NotificationContext` must already be mounted above it.

### Contexts (`/context`)
| Context | Owns | Key actions |
|---------|------|-------------|
| `AuthContext` | `currentUser`, `isLoading` | `login()`, `logout()` — reads/writes `RBA_CURRENT_USER` in localStorage |
| `RoomContext` | `rooms[]` (read-only) | `getRoomById(id)` |
| `NotificationContext` | `notifications[]` filtered to current user | `addNotification()`, `addNotifications()`, `markAsRead()`, `markAllRead()` |
| `BookingContext` | `bookings[]` | `createBooking()`, `updateBookingStatus()`, `cancelBooking()` |

Each context exports its own `use*` hook (e.g. `useAuth()`, `useBookings()`).

### Business rules enforced in code
- **Only `approved` bookings block a room.** Pending bookings do not conflict with each other. `isSlotAvailable()` in `lib/availability.js` only checks approved bookings.
- `updateBookingStatus()` calls `isSlotAvailable()` before approving and returns `{ success: false, error }` if a conflict exists — callers must handle this.
- Working hours 08:00–17:00, weekdays only, minimum 30 min duration — enforced by `validateBookingTimes()` in `lib/availability.js`.

### Calendar rendering (`/components/calendar`)
The week view uses absolute pixel positioning for event blocks. Constants are defined in `TimeGrid.jsx` and imported by `DayColumn.jsx`:
- `SLOT_HEIGHT = 56px` per 30-minute slot
- Grid runs 08:00–17:00 = 18 slots = 1008px total height
- Event top/height: `topPx = ((startMin - 480) / 30) * 56`, `heightPx = (durationMin / 30) * 56`
- Overlapping events within the same day are laid out into side-by-side columns by `layoutEvents()` in `DayColumn.jsx`

`CalendarContainer.jsx` is the single entry point for both user and admin calendar views — it accepts a `bookings` prop so the parent page controls filtering (user sees own bookings; admin sees all).

### Room colors
Room colors are defined as hex values in `lib/colorMap.js` (`getRoomColor(roomId)`) and applied as inline styles — **not** Tailwind classes — to avoid purge issues with Tailwind v4's CSS-based config (no `tailwind.config.js`).

### Styling
Tailwind CSS v4. Global CSS at `app/globals.css` uses `@import "tailwindcss"`. No `tailwind.config.js` — configuration is CSS-based. PostCSS plugin is `@tailwindcss/postcss`.

### Routing & auth guard
- `app/dashboard/layout.js` — route guard for all dashboard routes; redirects to `/login` if no session
- Admin-only pages (`/dashboard/admin/*`) do their own `role !== 'admin'` redirect check inline
- `app/layout.js` is a server component that imports `components/Providers.jsx` (a client component boundary)

### Mock data & demo accounts
Seed data is in `/mock/*.js`. Dates in `bookings.js` are hardcoded near the current date — update them if they become stale.

| Email | Password | Role |
|-------|----------|------|
| admin@company.com | admin123 | admin |
| bob@company.com | bob123 | user |
| carol@company.com | carol123 | user |
| dan@company.com | dan123 | user |
