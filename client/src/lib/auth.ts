// Mock Firebase-style authentication storage
// TODO: Replace with real authentication service in production

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'rider' | 'driver';
}

const USERS_KEY = 'ridenow_users';
const CURRENT_USER_KEY = 'ridenow_current_user';

export function getUsers(): User[] {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
}

function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getCurrentUser(): User | null {
  const user = sessionStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
}

function setCurrentUser(user: User) {
  sessionStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

export function logout() {
  sessionStorage.removeItem(CURRENT_USER_KEY);
}

export function signup(data: { name: string; email: string; password: string; phone: string; role: 'rider' | 'driver' }): { success: boolean; error?: string; user?: User } {
  const users = getUsers();
  
  if (users.find(u => u.email === data.email)) {
    return { success: false, error: 'Email already exists' };
  }

  const newUser: User = {
    id: Math.random().toString(36).substr(2, 9),
    name: data.name,
    email: data.email,
    phone: data.phone,
    role: data.role,
  };

  users.push(newUser);
  saveUsers(users);
  setCurrentUser(newUser);

  return { success: true, user: newUser };
}

export function login(email: string, password: string, role: 'rider' | 'driver'): { success: boolean; error?: string; user?: User } {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.role === role);

  if (!user) {
    return { success: false, error: 'Invalid credentials or wrong role' };
  }

  setCurrentUser(user);
  return { success: true, user };
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null;
}
