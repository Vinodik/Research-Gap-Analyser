import { apiClient } from './api';
import { User, UserProfile, UserPreference } from '../types';

export interface OTPResponse {
  message: string;
  otp_sent: boolean;
  email: string;
  demo_otp?: string;
}

export const authService = {
  async sendOtp(email: string, purpose: 'login' | 'registration', password?: string, full_name?: string): Promise<OTPResponse> {
    const res = await apiClient.post('/auth/send-otp', {
      email,
      purpose,
      password,
      full_name
    });
    return res.data;
  },

  async verifyOtp(email: string, otp_code: string, purpose: 'login' | 'registration') {
    const res = await apiClient.post('/auth/verify-otp', {
      email,
      otp_code,
      purpose
    });
    if (res.data.access_token) {
      localStorage.setItem('token', res.data.access_token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
    }
    return res.data;
  },

  async register(full_name: string, email: string, password: string) {
    const res = await apiClient.post('/auth/register', { full_name, email, password });
    if (res.data.access_token) {
      localStorage.setItem('token', res.data.access_token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
    }
    return res.data;
  },

  async login(email: string, password: string) {
    const res = await apiClient.post('/auth/login', { email, password });
    if (res.data.access_token) {
      localStorage.setItem('token', res.data.access_token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
    }
    return res.data;
  },

  async getMe(): Promise<User> {
    const res = await apiClient.get('/auth/me');
    return res.data;
  },

  async getProfile(): Promise<UserProfile> {
    const res = await apiClient.get('/users/profile');
    return res.data;
  },

  async updateProfile(data: Partial<UserProfile>): Promise<UserProfile> {
    const res = await apiClient.put('/users/profile', data);
    return res.data;
  },

  async getPreferences(): Promise<UserPreference> {
    const res = await apiClient.get('/users/preferences');
    return res.data;
  },

  async updatePreferences(data: Partial<UserPreference>): Promise<UserPreference> {
    const res = await apiClient.put('/users/preferences', data);
    return res.data;
  },

  async logout() {
    try {
      await apiClient.post('/auth/logout');
    } catch (e) {
      // Ignore network errors on logout
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  }
};
