import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Change this to your deployed server URL
const API_BASE_URL = 'https://nawabisafar.in';

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
client.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error reading token:', error);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response errors
client.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('authToken');
    }
    return Promise.reject(error);
  }
);

export const bookingApi = {
  getAvailableCars: () => client.get('/api/bookings/cars'),
  createBooking: (data: any) => client.post('/api/bookings', data),
  getBookings: () => client.get('/api/bookings'),
};

export const contactApi = {
  sendMessage: (data: any) => client.post('/api/contact', data),
};

export const adminApi = {
  login: (email: string, password: string) =>
    client.post('/api/admin/login', { email, password }),
  getBookings: () => client.get('/api/bookings'),
  updateBookingStatus: (id: string, status: string) =>
    client.put(`/api/bookings/${id}/status`, { status }),
  getDashboard: () => client.get('/api/admin/dashboard'),
};

export const healthApi = {
  check: () => client.get('/api/health'),
};

export default client;
