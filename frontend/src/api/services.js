import api from './axiosConfig';

// ---------- Auth ----------
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);

// ---------- Rooms ----------
export const getAllRooms = () => api.get('/rooms');
export const getRoomById = (id) => api.get(`/rooms/${id}`);
export const searchRooms = (params) => api.get('/rooms/search', { params });
export const checkAvailability = (id, checkIn, checkOut) =>
  api.get(`/rooms/${id}/availability`, { params: { checkIn, checkOut } });
export const addRoom = (data) => api.post('/rooms', data);
export const updateRoom = (id, data) => api.put(`/rooms/${id}`, data);
export const deleteRoom = (id) => api.delete(`/rooms/${id}`);

// ---------- Bookings ----------
export const createBooking = (data) => api.post('/bookings', data);
export const getMyBookings = () => api.get('/bookings/my');
export const getAllBookings = () => api.get('/bookings/all');
export const cancelBooking = (id) => api.put(`/bookings/${id}/cancel`);
export const setBookingStatus = (id, status) => api.put(`/bookings/${id}/status`, { status });

// ---------- Wishlist ----------
export const getWishlist = () => api.get('/wishlist');
export const addToWishlist = (roomId) => api.post(`/wishlist/${roomId}`);
export const removeFromWishlist = (roomId) => api.delete(`/wishlist/${roomId}`);

// ---------- Dashboard ----------
export const getDashboardStats = () => api.get('/dashboard');
