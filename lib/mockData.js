import productsFromCsv from '@/data/products.json';

export const stores = [
  { id: 'chamblee', name: 'Chamblee', address: '3289 Chamblee Dunwoody Rd', color: 'chamblee' },
  { id: 'duluth', name: 'Duluth', address: '4440 Satellite Blvd Suite C', color: 'duluth' }
];

export const users = [
  { id: 'u-tere', name: 'Tere', username: 'tere', password: 'Tere123!', role: 'owner', stores: ['chamblee', 'duluth'], active: true, mustChangePassword: true },
  { id: 'u-ryan', name: 'Ryan', username: 'ryan', password: 'Ryan123!', role: 'admin', stores: ['chamblee', 'duluth'], active: true, mustChangePassword: true },
  { id: 'u-martha', name: 'Martha', username: 'martha', password: 'Martha123!', role: 'employee', stores: ['chamblee'], active: true, mustChangePassword: true },
  { id: 'u-dicarlis', name: 'Dicarlis', username: 'dicarlis', password: 'Dicarlis123!', role: 'employee', stores: ['chamblee'], active: true, mustChangePassword: true },
  { id: 'u-beverly', name: 'Beverly', username: 'beverly', password: 'Beverly123!', role: 'employee', stores: ['duluth'], active: true, mustChangePassword: true },
  { id: 'u-rosy', name: 'Rosy', username: 'rosy', password: 'Rosy123!', role: 'employee', stores: ['duluth'], active: true, mustChangePassword: true },
  { id: 'u-maria', name: 'Maria', username: 'maria', password: 'Maria123!', role: 'employee', stores: ['chamblee', 'duluth'], active: true, mustChangePassword: true },
  { id: 'u-arbelia', name: 'Arbelia', username: 'arbelia', password: 'Arbelia123!', role: 'employee', stores: ['duluth'], active: true, mustChangePassword: true }
];

export const products = productsFromCsv;

export const shifts = [
  { id: 's-1', employeeId: 'u-martha', employeeName: 'Martha', day: 'Monday', date: '2026-06-01', start: '10:00', end: '18:00', storeId: 'chamblee', role: 'Sales Associate', notes: 'Boot wall + register' },
  { id: 's-2', employeeId: 'u-dicarlis', employeeName: 'Dicarlis', day: 'Tuesday', date: '2026-06-02', start: '11:00', end: '19:00', storeId: 'chamblee', role: 'Sales Associate', notes: 'Inventory photos' },
  { id: 's-3', employeeId: 'u-beverly', employeeName: 'Beverly', day: 'Wednesday', date: '2026-06-03', start: '10:00', end: '18:00', storeId: 'duluth', role: 'Sales Associate', notes: '' },
  { id: 's-4', employeeId: 'u-rosy', employeeName: 'Rosy', day: 'Friday', date: '2026-06-05', start: '12:00', end: '20:00', storeId: 'duluth', role: 'Sales Associate', notes: '' }
];

export const announcements = [
  { id: 'a-1', title: 'Welcome to Tere Team Portal', body: 'Use the portal to find products, view schedules, and submit availability.', storeTarget: 'all', createdAt: '2026-05-08' }
];

export const timeOffRequests = [
  { id: 't-1', employeeId: 'u-martha', employeeName: 'Martha', start: '2026-06-15', end: '2026-06-16', reason: 'Family event', status: 'pending', managerNote: '' }
];
