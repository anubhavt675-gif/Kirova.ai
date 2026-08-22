// KIROVA.AI — Remaining Services (Forecast, Reports, DataSources, Upload, Notifications, Automations)

import { forecastData, reportsData, dataSourcesData, notificationsData, inventoryAlerts } from '../data/demo';

function delay(ms = 600) { return new Promise(res => setTimeout(res, ms)); }

// ─── Forecast Service ────────────────────────────────────────────────────────
export const forecastService = {
  async getRevenueForecast() { await delay(700); return forecastData.revenue; },
  async getOrderForecast()   { await delay(600); return forecastData.orders;  },
  async getCustomerForecast() {
    await delay(600);
    // Derive from revenue forecast
    return forecastData.revenue.map(d => ({
      ...d,
      actual:   d.actual   ? Math.round(d.actual / 200) : null,
      forecast: d.forecast ? Math.round(d.forecast / 195) : null,
      lower:    d.lower    ? Math.round(d.lower / 210) : null,
      upper:    d.upper    ? Math.round(d.upper / 185) : null,
    }));
  },
  async getInventoryForecast() {
    await delay(600);
    return inventoryAlerts;
  },
};

// ─── Reports Service ─────────────────────────────────────────────────────────
export const reportsService = {
  async getReports() { await delay(500); return reportsData; },
  async generateReport(type) {
    await delay(2000);
    return { id: Date.now(), name: `${type} Report`, status: 'generating' };
  },
  async downloadReport(id, format = 'pdf') {
    await delay(1000);
    return { url: '#', format };
  },
  async scheduleReport(config) {
    await delay(800);
    return { success: true, scheduleId: `sched_${Date.now()}` };
  },
};

// ─── Data Sources Service ────────────────────────────────────────────────────
export const dataSourceService = {
  async getDataSources() { await delay(400); return dataSourcesData; },
  async connectDataSource(id, config = {}) {
    await delay(1500);
    return { success: true, message: `${id} connected successfully.` };
  },
  async syncDataSource(id) {
    await delay(1200);
    return { success: true, message: 'Sync complete.', records: Math.floor(Math.random() * 5000 + 1000) };
  },
  async deleteDataSource(id) {
    await delay(600);
    return { success: true };
  },
};

// ─── Upload Service ──────────────────────────────────────────────────────────
export const uploadService = {
  async uploadFile(file, onProgress) {
    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress = Math.min(progress + Math.random() * 15, 95);
      onProgress?.(Math.round(progress));
    }, 200);

    await delay(2500);
    clearInterval(interval);
    onProgress?.(100);

    await delay(500);

    // Simulate validation results
    return {
      id: `upload_${Date.now()}`,
      fileName: file.name,
      status: 'ready',
      rows: Math.floor(Math.random() * 4000 + 500),
      columns: Math.floor(Math.random() * 12 + 4),
      missingValues: Math.floor(Math.random() * 50),
      duplicateRecords: Math.floor(Math.random() * 20),
      invalidFields: Math.floor(Math.random() * 5),
    };
  },
};

// ─── Notifications Service ────────────────────────────────────────────────────
export const notificationsService = {
  async getNotifications() { await delay(300); return notificationsData; },
  async markAsRead(id) {
    await delay(200);
    return { success: true };
  },
  async markAllAsRead() {
    await delay(400);
    return { success: true };
  },
  getUnreadCount() {
    return notificationsData.filter(n => !n.read).length;
  },
};

// ─── Automations Service ─────────────────────────────────────────────────────
const MOCK_AUTOMATIONS = [
  { id: 1, name: 'Low Stock Alert',         trigger: 'inventory < threshold',   action: 'Send notification',        status: 'active',   lastRun: '30m ago' },
  { id: 2, name: 'Weekly Revenue Report',   trigger: 'Every Monday 9:00 AM',    action: 'Generate & email report',  status: 'active',   lastRun: '5d ago'  },
  { id: 3, name: 'Revenue Anomaly Alert',   trigger: 'Revenue drops > 15%',     action: 'Send critical alert',      status: 'active',   lastRun: '3d ago'  },
  { id: 4, name: 'Monthly Executive Report',trigger: '1st of every month',      action: 'Generate AI summary',      status: 'paused',   lastRun: '22d ago' },
  { id: 5, name: 'Customer Churn Alert',    trigger: 'Customer inactive > 45d', action: 'Tag & send re-engagement', status: 'active',   lastRun: '1d ago'  },
];

export const automationsService = {
  async getAutomations() { await delay(500); return MOCK_AUTOMATIONS; },
  async createAutomation(data) {
    await delay(800);
    return { ...data, id: Date.now(), status: 'active', lastRun: 'Never' };
  },
  async updateAutomation(id, data) {
    await delay(600);
    return { id, ...data };
  },
  async deleteAutomation(id) {
    await delay(500);
    return { success: true };
  },
};
