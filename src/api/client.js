// KIROVA.AI — API Client
// Future: Replace BASE_URL with real backend. Add auth headers, interceptors, error handling.

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

class ApiClient {
  constructor(baseURL) {
    this.baseURL = baseURL;
    this.headers = {
      'Content-Type': 'application/json',
    };
  }

  setAuthToken(token) {
    this.headers['Authorization'] = `Bearer ${token}`;
  }

  clearAuthToken() {
    delete this.headers['Authorization'];
  }

  async request(method, endpoint, data = null, options = {}) {
    // NOTE: Currently returns mock data. In production, use:
    // const response = await fetch(`${this.baseURL}${endpoint}`, { ... });
    console.debug(`[API] ${method} ${endpoint}`, data);
    throw new Error('Real API not connected. Using mock service layer.');
  }

  get(endpoint, options)          { return this.request('GET',    endpoint, null, options); }
  post(endpoint, data, options)   { return this.request('POST',   endpoint, data, options); }
  put(endpoint, data, options)    { return this.request('PUT',    endpoint, data, options); }
  patch(endpoint, data, options)  { return this.request('PATCH',  endpoint, data, options); }
  delete(endpoint, options)       { return this.request('DELETE', endpoint, null, options); }
}

export const apiClient = new ApiClient(BASE_URL);

// API Endpoint Constants
export const ENDPOINTS = {
  // Auth
  AUTH_LOGIN:       '/auth/login',
  AUTH_SIGNUP:      '/auth/signup',
  AUTH_LOGOUT:      '/auth/logout',
  AUTH_ME:          '/auth/me',
  AUTH_REFRESH:     '/auth/refresh',

  // Analytics
  ANALYTICS_OVERVIEW:  '/analytics/overview',
  ANALYTICS_REVENUE:   '/analytics/revenue',
  ANALYTICS_ORDERS:    '/analytics/orders',
  ANALYTICS_CUSTOMERS: '/analytics/customers',
  ANALYTICS_PRODUCTS:  '/analytics/products',
  ANALYTICS_REGIONS:   '/analytics/regions',

  // AI Insights
  INSIGHTS_LIST:    '/insights',
  INSIGHTS_BY_ID:   (id) => `/insights/${id}`,
  INSIGHTS_ANALYZE: '/insights/analyze',

  // AI Copilot
  COPILOT_CHAT:     '/copilot/chat',
  COPILOT_HISTORY:  '/copilot/history',

  // Forecasting
  FORECAST_REVENUE:  '/forecast/revenue',
  FORECAST_ORDERS:   '/forecast/orders',
  FORECAST_CUSTOMERS:'/forecast/customers',
  FORECAST_INVENTORY:'/forecast/inventory',

  // Reports
  REPORTS_LIST:      '/reports',
  REPORTS_GENERATE:  '/reports/generate',
  REPORTS_DOWNLOAD:  (id, format) => `/reports/${id}/download?format=${format}`,

  // Data Sources
  DATASOURCES_LIST:    '/datasources',
  DATASOURCES_CONNECT: '/datasources/connect',
  DATASOURCES_SYNC:    (id) => `/datasources/${id}/sync`,
  DATASOURCES_DELETE:  (id) => `/datasources/${id}`,

  // Upload
  UPLOAD_FILE:       '/upload',
  UPLOAD_STATUS:     (id) => `/upload/${id}/status`,

  // Notifications
  NOTIFICATIONS_LIST: '/notifications',
  NOTIFICATIONS_READ: (id) => `/notifications/${id}/read`,
  NOTIFICATIONS_ALL_READ: '/notifications/read-all',

  // Automations
  AUTOMATIONS_LIST:   '/automations',
  AUTOMATIONS_CREATE: '/automations',
  AUTOMATIONS_UPDATE: (id) => `/automations/${id}`,
  AUTOMATIONS_DELETE: (id) => `/automations/${id}`,
};
