// KIROVA.AI — Authentication Service
// Currently: mock implementation with localStorage persistence
// Future: Connect to Supabase or custom Auth API

import { apiClient, ENDPOINTS } from '../api/client';

const STORAGE_KEY = 'kirova_auth';

// Mock user for demo
const MOCK_USER = {
  id: 'usr_anubhav_001',
  name: 'Anubhav',
  email: 'anubhav@kirova.ai',
  businessName: 'Kirova Ventures Pvt Ltd',
  role: 'owner',
  avatar: null,
  plan: 'pro',
  createdAt: '2026-01-15T00:00:00Z',
};

function delay(ms = 800) {
  return new Promise(res => setTimeout(res, ms));
}

export const authService = {
  async login({ email, password }) {
    await delay(900);
    // Future: return apiClient.post(ENDPOINTS.AUTH_LOGIN, { email, password });
    if (!email || !password) throw new Error('Email and password are required.');
    const session = { user: MOCK_USER, token: 'mock_token_kirova_2026', expiresAt: Date.now() + 7 * 24 * 3600 * 1000 };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    return session;
  },

  async signup({ name, businessName, email, password }) {
    await delay(1100);
    // Future: return apiClient.post(ENDPOINTS.AUTH_SIGNUP, { name, businessName, email, password });
    if (!name || !email || !password) throw new Error('All fields are required.');
    const session = { user: { ...MOCK_USER, name, email, businessName }, token: 'mock_token_kirova_2026', expiresAt: Date.now() + 7 * 24 * 3600 * 1000 };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    return session;
  },

  async logout() {
    await delay(300);
    // Future: await apiClient.post(ENDPOINTS.AUTH_LOGOUT);
    localStorage.removeItem(STORAGE_KEY);
  },

  async getCurrentUser() {
    await delay(100);
    // Future: return apiClient.get(ENDPOINTS.AUTH_ME);
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (session.expiresAt < Date.now()) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return session.user;
  },

  isAuthenticated() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const session = JSON.parse(raw);
    return session.expiresAt > Date.now();
  },
};
