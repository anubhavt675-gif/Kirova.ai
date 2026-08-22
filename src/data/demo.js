// KIROVA.AI — Demo / Sample Data
// All data here is clearly marked as SAMPLE DATA for UI demonstration only.
// Will be replaced by real API responses once the backend is connected.

import { generateDateRange, randBetween } from '../utils';

// ─── KPI Overview Data ────────────────────────────────────────────────────────
export const kpiData = {
  revenue: {
    label: 'Revenue',
    value: 2480000,
    formatted: '₹24.8L',
    growth: 12.4,
    period: 'vs last month',
    sparkline: [18, 22, 19, 25, 23, 27, 24, 28, 26, 30, 28, 31],
  },
  orders: {
    label: 'Orders',
    value: 3842,
    formatted: '3,842',
    growth: 8.7,
    period: 'vs last month',
    sparkline: [320, 340, 310, 380, 360, 400, 380, 420, 400, 440, 410, 450],
  },
  customers: {
    label: 'Customers',
    value: 12450,
    formatted: '12,450',
    growth: 5.2,
    period: 'vs last month',
    sparkline: [1100, 1150, 1120, 1200, 1180, 1250, 1220, 1300, 1280, 1350, 1330, 1400],
  },
  aov: {
    label: 'Avg. Order Value',
    value: 2184,
    formatted: '₹2,184',
    growth: 4.1,
    period: 'vs last month',
    sparkline: [190, 195, 188, 202, 198, 210, 205, 215, 210, 218, 214, 220],
  },
};

// ─── Revenue Timeseries ───────────────────────────────────────────────────────
function generateRevenueSeries(days) {
  const dates = generateDateRange(days);
  let base = 65000;
  return dates.map((date, i) => {
    const trend = 1 + (i / days) * 0.2;
    const noise = 0.85 + Math.random() * 0.3;
    base = base * 0.9 + 65000 * trend * noise * 0.1 + 2000;
    return { date, revenue: Math.round(base), orders: Math.round(base / 650) };
  });
}

export const revenueData = {
  '7d':  generateRevenueSeries(7),
  '30d': generateRevenueSeries(30),
  '90d': generateRevenueSeries(90),
  '1y':  generateRevenueSeries(365),
};

// ─── Sales by Category ────────────────────────────────────────────────────────
export const salesByCategory = [
  { category: 'Electronics',  revenue: 820000, orders: 1240, growth: 14.2 },
  { category: 'Apparel',      revenue: 540000, orders: 2100, growth: 8.7  },
  { category: 'Home & Living',revenue: 380000, orders: 890,  growth: 22.1 },
  { category: 'Health',       revenue: 310000, orders: 760,  growth: 5.3  },
  { category: 'Sports',       revenue: 220000, orders: 540,  growth: -3.2 },
  { category: 'Books',        revenue: 110000, orders: 1800, growth: 31.4 },
  { category: 'Other',        revenue: 100000, orders: 512,  growth: 2.8  },
];

// ─── Sales by Region ─────────────────────────────────────────────────────────
export const salesByRegion = [
  { region: 'Maharashtra',  revenue: 680000, share: 27.4 },
  { region: 'Karnataka',    revenue: 520000, share: 21.0 },
  { region: 'Delhi NCR',    revenue: 490000, share: 19.8 },
  { region: 'Tamil Nadu',   revenue: 320000, share: 12.9 },
  { region: 'Gujarat',      revenue: 260000, share: 10.5 },
  { region: 'Others',       revenue: 210000, share:  8.5 },
];

// ─── Customer Segments ────────────────────────────────────────────────────────
export const customerSegments = [
  { segment: 'New',      count: 2840, percentage: 22.8, color: 'var(--color-info)' },
  { segment: 'Returning',count: 5210, percentage: 41.9, color: 'var(--brand)' },
  { segment: 'Loyal',    count: 3120, percentage: 25.1, color: 'var(--brand-dark)' },
  { segment: 'At Risk',  count:  680, percentage:  5.5, color: 'var(--color-warning)' },
  { segment: 'Churned',  count:  600, percentage:  4.8, color: 'var(--color-danger)' },
];

// ─── Top Products ─────────────────────────────────────────────────────────────
export const topProducts = [
  { id: 1, name: 'Wireless Earbuds Pro X',  sku: 'WEP-001', sales: 842, revenue: 336800, stock: 142, growth: 18.4 },
  { id: 2, name: 'Smart Fitness Band 3',    sku: 'SFB-003', sales: 731, revenue: 219300, stock: 88,  growth: 12.1 },
  { id: 3, name: 'Premium Yoga Mat',        sku: 'PYM-007', sales: 618, revenue: 123600, stock: 234, growth: 28.7 },
  { id: 4, name: 'Portable Charger 20K',    sku: 'PC-020',  sales: 595, revenue: 178500, stock: 56,  growth: -4.2 },
  { id: 5, name: 'Bamboo Desk Organizer',   sku: 'BDO-012', sales: 512, revenue: 76800,  stock: 389, growth: 41.3 },
  { id: 6, name: 'Noise-Cancel Headphone',  sku: 'NCH-005', sales: 480, revenue: 432000, stock: 22,  growth: 6.9  },
];

// ─── Inventory Alerts ─────────────────────────────────────────────────────────
export const inventoryAlerts = [
  { id: 1, product: 'Noise-Cancel Headphone', sku: 'NCH-005', stock: 22,  threshold: 50,  severity: 'critical', daysLeft: 4  },
  { id: 2, product: 'Portable Charger 20K',   sku: 'PC-020',  stock: 56,  threshold: 100, severity: 'warning',  daysLeft: 9  },
  { id: 3, product: 'Smart Fitness Band 3',   sku: 'SFB-003', stock: 88,  threshold: 150, severity: 'warning',  daysLeft: 12 },
  { id: 4, product: 'Gaming Mouse X500',      sku: 'GM-500',  stock: 11,  threshold: 40,  severity: 'critical', daysLeft: 2  },
  { id: 5, product: 'USB-C Hub 7-in-1',       sku: 'USB-007', stock: 138, threshold: 200, severity: 'info',     daysLeft: 21 },
];

// ─── AI Insights ──────────────────────────────────────────────────────────────
export const aiInsights = [
  {
    id: 1,
    type: 'opportunity',
    severity: 'success',
    title: 'Revenue Opportunity Detected',
    summary: 'Electronics category revenue increased 18.4% over the last 30 days — significantly outperforming other categories.',
    metric: '+18.4% Revenue',
    metricLabel: 'Electronics, last 30d',
    confidence: 94,
    details: 'This surge is driven by Wireless Earbuds and Smart Fitness Bands. The trend correlates with a seasonal demand spike and a competitor stock shortage.',
    actions: ['Increase inventory for top SKUs', 'Launch targeted campaign', 'Expand Electronics catalog'],
    timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
  },
  {
    id: 2,
    type: 'risk',
    severity: 'critical',
    title: 'Critical Stock-Out Risk',
    summary: '4 products are projected to run out of stock within the next 5 days at current sales velocity.',
    metric: '4 Products',
    metricLabel: 'Projected stock-out',
    confidence: 97,
    details: 'Gaming Mouse X500 (2 days), Noise-Cancel Headphone (4 days), are most at risk. Reorder lead time is typically 7–10 days.',
    actions: ['Place emergency reorder', 'Temporarily limit daily orders', 'Notify supply chain team'],
    timestamp: new Date(Date.now() - 1 * 3600000).toISOString(),
  },
  {
    id: 3,
    type: 'trend',
    severity: 'info',
    title: 'Customer Loyalty Improving',
    summary: 'Repeat purchase rate increased by 9.4% month-over-month. Loyal customer segment grew by 340 users.',
    metric: '+9.4%',
    metricLabel: 'Repeat purchase rate',
    confidence: 88,
    details: 'Customers who purchased 3+ times in Q2 are returning faster in Q3. Average days between purchases dropped from 18 to 15.',
    actions: ['Launch loyalty rewards program', 'Send personalized re-engagement emails', 'Analyze top repeat products'],
    timestamp: new Date(Date.now() - 5 * 3600000).toISOString(),
  },
  {
    id: 4,
    type: 'anomaly',
    severity: 'warning',
    title: 'Regional Sales Anomaly',
    summary: 'Sales in the North region dropped 23% compared to the same period last month, despite stable national trends.',
    metric: '-23% Sales',
    metricLabel: 'North region, MoM',
    confidence: 91,
    details: 'Delhi NCR shows a concentrated drop across Sports and Apparel categories. Pattern may indicate a fulfillment delay or local competitor activity.',
    actions: ['Investigate Delhi NCR fulfillment SLAs', 'Check regional competitor activity', 'Run targeted regional promotion'],
    timestamp: new Date(Date.now() - 3 * 3600000).toISOString(),
  },
  {
    id: 5,
    type: 'forecast',
    severity: 'info',
    title: 'Next Month Revenue Forecast',
    summary: 'KIROVA forecasts ₹27.2L–₹29.8L revenue next month based on current trajectory and seasonal factors.',
    metric: '₹28.5L',
    metricLabel: 'Expected next month',
    confidence: 82,
    details: 'Forecast range: ₹27.2L (conservative) to ₹29.8L (optimistic). Key driver: Electronics demand + holiday season uplift.',
    actions: ['Prepare inventory for increased demand', 'Allocate marketing budget to top categories', 'Review logistics capacity'],
    timestamp: new Date(Date.now() - 8 * 3600000).toISOString(),
  },
];

// ─── Copilot Message History ───────────────────────────────────────────────────
export const copilotHistory = [
  {
    id: 1,
    role: 'user',
    content: 'Why did revenue decrease last week?',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 2,
    role: 'assistant',
    content: 'I analyzed your revenue data for last week. While overall revenue for the month is up 12.4%, there was a 3-day dip from Tuesday to Thursday.',
    metrics: [
      { label: 'Tue Revenue', value: '₹42K', change: -18 },
      { label: 'Wed Revenue', value: '₹38K', change: -24 },
      { label: 'Thu Revenue', value: '₹51K', change: -8 },
    ],
    causes: [
      'Delayed shipments from warehouse affected 142 orders',
      'Temporary payment gateway timeout (3.2hr window)',
      'Sports category had zero stock on 3 top SKUs',
    ],
    actions: ['Review logistics SLA with warehouse', 'Set up payment gateway redundancy', 'Prioritize Sports restock'],
    timestamp: new Date(Date.now() - 86300000).toISOString(),
  },
];

// ─── Forecast Data ────────────────────────────────────────────────────────────
function generateForecastSeries(days, forecastDays) {
  const dates = generateDateRange(days + forecastDays);
  let base = 70000;
  return dates.map((date, i) => {
    const isHistorical = i < days;
    const trend = 1 + (i / (days + forecastDays)) * 0.25;
    const noise = isHistorical ? (0.88 + Math.random() * 0.24) : 1;
    base = base * 0.92 + 68000 * trend * noise * 0.08 + 1500;
    const value = Math.round(base);
    return {
      date,
      actual:    isHistorical ? value : null,
      forecast:  !isHistorical ? value : null,
      lower:     !isHistorical ? Math.round(value * 0.88) : null,
      upper:     !isHistorical ? Math.round(value * 1.12) : null,
    };
  });
}

export const forecastData = {
  revenue: generateForecastSeries(60, 30),
  orders:  generateForecastSeries(60, 30).map(d => ({
    ...d,
    actual:   d.actual   ? Math.round(d.actual / 650) : null,
    forecast: d.forecast ? Math.round(d.forecast / 650) : null,
    lower:    d.lower    ? Math.round(d.lower / 650) : null,
    upper:    d.upper    ? Math.round(d.upper / 650) : null,
  })),
};

// ─── Notifications ────────────────────────────────────────────────────────────
export const notificationsData = [
  {
    id: 1,
    type: 'critical',
    title: 'Stock-Out Alert',
    message: 'Gaming Mouse X500 will run out in ~2 days at current velocity.',
    read: false,
    timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
    action: 'View Inventory',
    actionPath: '/dashboard/inventory',
  },
  {
    id: 2,
    type: 'warning',
    title: 'Revenue Anomaly',
    message: 'Sales in North region dropped 23% versus last month.',
    read: false,
    timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
    action: 'View Insight',
    actionPath: '/dashboard/insights',
  },
  {
    id: 3,
    type: 'success',
    title: 'Data Upload Complete',
    message: 'sales_q3_2026.csv processed successfully — 4,218 rows imported.',
    read: true,
    timestamp: new Date(Date.now() - 5 * 3600000).toISOString(),
    action: 'View Analytics',
    actionPath: '/dashboard/analytics',
  },
  {
    id: 4,
    type: 'info',
    title: 'AI Forecast Updated',
    message: 'Next month revenue forecast updated to ₹28.5L based on latest data.',
    read: true,
    timestamp: new Date(Date.now() - 8 * 3600000).toISOString(),
    action: 'View Forecast',
    actionPath: '/dashboard/forecasting',
  },
  {
    id: 5,
    type: 'success',
    title: 'Monthly Report Ready',
    message: 'Your August 2026 business summary report is ready to download.',
    read: true,
    timestamp: new Date(Date.now() - 24 * 3600000).toISOString(),
    action: 'View Reports',
    actionPath: '/dashboard/reports',
  },
];

// ─── Data Sources ─────────────────────────────────────────────────────────────
export const dataSourcesData = [
  { id: 'csv',        name: 'CSV File',       icon: 'file-text',    category: 'files',    connected: true,  records: '4,218',   lastSync: '2h ago' },
  { id: 'excel',      name: 'Excel',          icon: 'table-2',      category: 'files',    connected: false, records: null,      lastSync: null     },
  { id: 'gsheets',    name: 'Google Sheets',  icon: 'layout-grid',  category: 'files',    connected: false, records: null,      lastSync: null     },
  { id: 'json',       name: 'JSON',           icon: 'code-2',       category: 'files',    connected: false, records: null,      lastSync: null     },
  { id: 'mysql',      name: 'MySQL',          icon: 'database',     category: 'database', connected: false, records: null,      lastSync: null     },
  { id: 'postgres',   name: 'PostgreSQL',     icon: 'database',     category: 'database', connected: false, records: null,      lastSync: null     },
  { id: 'shopify',    name: 'Shopify',        icon: 'shopping-bag', category: 'ecommerce',connected: false, records: null,      lastSync: null     },
  { id: 'rest_api',   name: 'REST API',       icon: 'globe',        category: 'api',      connected: false, records: null,      lastSync: null     },
  { id: 'erp',        name: 'ERP System',     icon: 'building-2',   category: 'erp',      connected: false, records: null,      lastSync: null     },
];

// ─── Reports ──────────────────────────────────────────────────────────────────
export const reportsData = [
  { id: 1, name: 'August 2026 Executive Summary', type: 'monthly',   status: 'ready',      size: '2.4 MB', createdAt: new Date(Date.now() - 86400000).toISOString() },
  { id: 2, name: 'Q2 2026 Sales Analysis',        type: 'quarterly', status: 'ready',      size: '5.1 MB', createdAt: new Date(Date.now() - 7 * 86400000).toISOString() },
  { id: 3, name: 'Weekly Report — 18 Aug 2026',   type: 'weekly',    status: 'ready',      size: '1.1 MB', createdAt: new Date(Date.now() - 4 * 86400000).toISOString() },
  { id: 4, name: 'Inventory Risk Report',          type: 'inventory', status: 'ready',      size: '0.9 MB', createdAt: new Date(Date.now() - 2 * 86400000).toISOString() },
  { id: 5, name: 'September 2026 Forecast',        type: 'forecast',  status: 'generating', size: null,     createdAt: new Date().toISOString() },
];
