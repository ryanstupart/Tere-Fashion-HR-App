import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { users as seedUsers, products as seedProducts, shifts as seedShifts, announcements as seedAnnouncements, timeOffRequests as seedTimeOff, stores } from '@/lib/mockData';

const AppContext = createContext(null);
const STORAGE_KEY = 'tere-team-portal-dev-v1';

function loadInitial() {
  if (typeof window === 'undefined') {
    return { users: seedUsers, products: seedProducts, shifts: seedShifts, announcements: seedAnnouncements, timeOffRequests: seedTimeOff };
  }
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return { users: seedUsers, products: seedProducts, shifts: seedShifts, announcements: seedAnnouncements, timeOffRequests: seedTimeOff };
  try { return JSON.parse(raw); } catch { return { users: seedUsers, products: seedProducts, shifts: seedShifts, announcements: seedAnnouncements, timeOffRequests: seedTimeOff }; }
}

export function AppProvider({ children }) {
  const [data, setData] = useState({ users: seedUsers, products: seedProducts, shifts: seedShifts, announcements: seedAnnouncements, timeOffRequests: seedTimeOff });
  const [currentUser, setCurrentUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setData(loadInitial());
    const savedUser = localStorage.getItem('tere-current-user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data, ready]);

  function login(username, password) {
    const user = data.users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.active);
    if (!user || user.password !== password) throw new Error('Invalid username or password');
    setCurrentUser(user);
    localStorage.setItem('tere-current-user', JSON.stringify(user));
    return user;
  }

  function logout() {
    setCurrentUser(null);
    localStorage.removeItem('tere-current-user');
  }

  function updateUser(userId, updates) {
    setData(prev => ({ ...prev, users: prev.users.map(u => u.id === userId ? { ...u, ...updates } : u) }));
    if (currentUser?.id === userId) {
      const updated = { ...currentUser, ...updates };
      setCurrentUser(updated);
      localStorage.setItem('tere-current-user', JSON.stringify(updated));
    }
  }

  function addImportedProducts(newProducts) {
    setData(prev => {
      const bySku = new Map(prev.products.map(p => [p.sku || p.styleNumber || p.id, p]));
      newProducts.forEach(p => bySku.set(p.sku || p.styleNumber || p.id, p));
      return { ...prev, products: Array.from(bySku.values()) };
    });
  }

  function updateShift(shiftId, updates) {
    setData(prev => ({ ...prev, shifts: prev.shifts.map(s => s.id === shiftId ? { ...s, ...updates } : s) }));
  }

  function addShift(shift) {
    setData(prev => ({ ...prev, shifts: [...prev.shifts, { id: `s-${Date.now()}`, ...shift }] }));
  }

  function deleteShift(shiftId) {
    setData(prev => ({ ...prev, shifts: prev.shifts.filter(s => s.id !== shiftId) }));
  }

  function addAnnouncement(announcement) {
    setData(prev => ({ ...prev, announcements: [{ id: `a-${Date.now()}`, createdAt: new Date().toISOString().slice(0,10), ...announcement }, ...prev.announcements] }));
  }

  function updateTimeOff(id, updates) {
    setData(prev => ({ ...prev, timeOffRequests: prev.timeOffRequests.map(r => r.id === id ? { ...r, ...updates } : r) }));
  }

  const value = useMemo(() => ({
    ready, currentUser, login, logout, updateUser, stores,
    users: data.users, products: data.products, shifts: data.shifts, announcements: data.announcements, timeOffRequests: data.timeOffRequests,
    addImportedProducts, updateShift, addShift, deleteShift, addAnnouncement, updateTimeOff
  }), [ready, currentUser, data]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}

export function roleCanManage(user) {
  return ['owner','admin','manager'].includes(user?.role);
}

export function roleCanAdmin(user) {
  return ['owner','admin'].includes(user?.role);
}
