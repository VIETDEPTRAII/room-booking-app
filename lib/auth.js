import { USERS } from '../mock/users';

const SESSION_KEY = 'RBA_CURRENT_USER';

export function authenticateUser(email, password) {
  const user = USERS.find(u => u.email === email && u.password === password);
  if (!user) return { success: false, error: 'Invalid email or password' };
  const session = { id: user.id, name: user.name, email: user.email, role: user.role };
  return { success: true, user: session };
}

export function saveSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
